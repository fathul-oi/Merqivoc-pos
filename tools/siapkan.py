# Dijalankan setelah "cap add android": pasang plugin, izin, ikon, splash, dan versi
import glob, os, re, shutil, sys
from PIL import Image, ImageDraw
app = 'android/app/src/main'
# Alamat repo diambil otomatis dari GitHub Actions, jadi pindah repo tidak perlu ubah kode
open('www/versi.js', 'w').write("window.VERSI='%s';window.REPO='%s';" % (sys.argv[1], os.environ.get('GITHUB_REPOSITORY', '')))
for f in glob.glob('native/*.java'):
    shutil.copy(f, app + '/java/id/merqivoc/cashier/')
m = open(app + '/AndroidManifest.xml').read()
izin = '''    <uses-permission android:name="android.permission.CAMERA" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
    <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
</manifest>'''
open(app + '/AndroidManifest.xml', 'w').write(m.replace('</manifest>', izin))
ikon = Image.open('www/icon-512.png').convert('RGBA')
topeng = Image.new('L', ikon.size, 0)
ImageDraw.Draw(topeng).rounded_rectangle((0, 0, 511, 511), 110, fill=255)
ikon.putalpha(topeng)
for f in glob.glob(app + '/res/mipmap-*/ic_launcher*.png'):
    ikon.resize(Image.open(f).size).save(f)
shutil.rmtree(app + '/res/mipmap-anydpi-v26', ignore_errors=True)
# Splash Android: warna sama dengan ikon, logo agak di atas tengah
for f in glob.glob(app + '/res/drawable*/splash.png'):
    w, h = Image.open(f).size
    kanvas = Image.new('RGB', (w, h), '#6A2931')
    sisi = int(min(w, h) * .5)
    l = ikon.resize((sisi, sisi))
    kanvas.paste(l, ((w - sisi) // 2, int(h * .4) - sisi // 2), l)
    kanvas.save(f)
gaya = app + '/res/values/styles.xml'
x = open(gaya).read()
x = x.replace('<item name="android:background">@drawable/splash</item>', '<item name="android:background">@drawable/splash</item>\n        <item name="windowSplashScreenBackground">#6A2931</item>')
open(gaya, 'w').write(x)
open(app + '/res/values/colors.xml', 'w').write('''<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#6A2931</color>
    <color name="colorPrimaryDark">#4f1f25</color>
    <color name="colorAccent">#C6B7A2</color>
</resources>''')
g = open('android/app/build.gradle').read()
g = re.sub(r'versionCode \d+', 'versionCode ' + sys.argv[2], g)
g = re.sub(r'versionName "[^"]*"', 'versionName "%s"' % sys.argv[1], g)
open('android/app/build.gradle', 'w').write(g)
