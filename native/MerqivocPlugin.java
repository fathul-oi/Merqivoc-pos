package id.merqivoc.cashier;

import android.Manifest;
import android.app.Activity;
import android.bluetooth.*;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.util.Base64;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.*;
import com.getcapacitor.annotation.*;
import java.io.OutputStream;
import java.util.UUID;

@CapacitorPlugin(name = "Merqivoc", permissions = { @Permission(alias = "bt", strings = { Manifest.permission.BLUETOOTH_CONNECT }) })
public class MerqivocPlugin extends Plugin {
    private BluetoothAdapter adapter() {
        return ((BluetoothManager) getContext().getSystemService(Context.BLUETOOTH_SERVICE)).getAdapter();
    }

    @PluginMethod
    public void daftar(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 31 && getPermissionState("bt") != PermissionState.GRANTED) {
            requestPermissionForAlias("bt", call, "izinBt");
            return;
        }
        BluetoothAdapter a = adapter();
        if (a == null || !a.isEnabled()) { call.reject("Nyalakan Bluetooth dulu."); return; }
        JSArray list = new JSArray();
        for (BluetoothDevice d : a.getBondedDevices()) {
            JSObject o = new JSObject();
            o.put("nama", d.getName());
            o.put("alamat", d.getAddress());
            list.put(o);
        }
        JSObject hasil = new JSObject();
        hasil.put("perangkat", list);
        call.resolve(hasil);
    }

    @PermissionCallback
    private void izinBt(PluginCall call) {
        if (getPermissionState("bt") == PermissionState.GRANTED) daftar(call);
        else call.reject("Izin Bluetooth ditolak.");
    }

    @PluginMethod
    public void cetak(PluginCall call) {
        String alamat = call.getString("alamat");
        byte[] data = Base64.decode(call.getString("data", ""), Base64.DEFAULT);
        new Thread(() -> {
            UUID spp = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB");
            try (BluetoothSocket s = adapter().getRemoteDevice(alamat).createRfcommSocketToServiceRecord(spp)) {
                s.connect();
                OutputStream out = s.getOutputStream();
                for (int i = 0; i < data.length; i += 512) {
                    out.write(data, i, Math.min(512, data.length - i));
                    Thread.sleep(20);
                }
                out.flush();
                Thread.sleep(800);
                call.resolve();
            } catch (Exception e) {
                call.reject("Printer tidak tersambung. Pastikan menyala dan sudah disandingkan.");
            }
        }).start();
    }

    private LayarServer layar;

    @PluginMethod
    public void layarMulai(PluginCall call) {
        try {
            if (layar == null) {
                try (java.io.InputStream in = getContext().getAssets().open("public/layar.html")) {
                    java.util.Scanner sc = new java.util.Scanner(in, "UTF-8").useDelimiter("\\A");
                    layar = new LayarServer(sc.next());
                }
            }
            int port = layar.mulai(call.getString("pin", ""));
            JSArray list = new JSArray();
            for (String ip : LayarServer.alamat()) list.put("http://" + ip + ":" + port);
            JSObject hasil = new JSObject();
            hasil.put("alamat", list);
            call.resolve(hasil);
        } catch (Exception e) {
            call.reject("Layar toko tidak bisa dinyalakan. Coba tutup lalu buka lagi aplikasi.");
        }
    }

    @PluginMethod
    public void layarKirim(PluginCall call) {
        if (layar != null) layar.isi(call.getString("data", "{}"));
        call.resolve();
    }

    @PluginMethod
    public void buka(PluginCall call) {
        String url = call.getString("url", "");
        if (!url.startsWith("https://github.com/")) { call.reject("Alamat tidak diizinkan."); return; }
        try {
            getActivity().startActivity(new Intent(Intent.ACTION_VIEW, android.net.Uri.parse(url)));
            call.resolve();
        } catch (Exception e) {
            call.reject("Tidak ada browser.");
        }
    }

    @PluginMethod
    public void simpan(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType(call.getString("mime"));
        i.putExtra(Intent.EXTRA_TITLE, call.getString("nama"));
        startActivityForResult(call, i, "hasilSimpan");
    }

    @ActivityCallback
    private void hasilSimpan(PluginCall call, ActivityResult r) {
        if (call == null) return;
        if (r.getResultCode() != Activity.RESULT_OK || r.getData() == null) { call.reject("Dibatalkan."); return; }
        try (OutputStream out = getContext().getContentResolver().openOutputStream(r.getData().getData())) {
            out.write(Base64.decode(call.getString("data"), Base64.DEFAULT));
            call.resolve();
        } catch (Exception e) {
            call.reject("Gagal menulis file.");
        }
    }
}
