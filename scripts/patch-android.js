// Runs after `npx cap add android`: mic permission, app icon, splash, version number.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), main = path.join(root, 'android', 'app', 'src', 'main'), res = path.join(main, 'res');

// permissions: microphone for recording and the tuner; storage only for very old Android versions
const mf = path.join(main, 'AndroidManifest.xml');
let m = fs.readFileSync(mf, 'utf8');
const add = ['<uses-permission android:name="android.permission.RECORD_AUDIO" />', '<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />', '<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />'];
for (const p of add) { const name = p.match(/name="([^"]+)"/)[1]; if (!m.includes(name)) m = m.replace('</manifest>', '    ' + p + '\n</manifest>'); }
fs.writeFileSync(mf, m);
console.log('Permissions added');

// icons
const icons = path.join(root, 'assets', 'android-res');
for (const d of fs.readdirSync(icons)) {
  fs.mkdirSync(path.join(res, d), { recursive: true });
  for (const f of fs.readdirSync(path.join(icons, d))) fs.copyFileSync(path.join(icons, d, f), path.join(res, d, f));
}
const bg = path.join(res, 'values', 'ic_launcher_background.xml');
fs.writeFileSync(bg, '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#141518</color>\n</resources>\n');
console.log('Icons installed');

// splash screens
let n = 0;
for (const d of fs.readdirSync(res)) if (d.startsWith('drawable')) { const f = path.join(res, d, 'splash.png'); if (fs.existsSync(f)) { fs.copyFileSync(path.join(root, 'assets', 'splash.png'), f); n++; } }
console.log('Splash replaced in', n, 'folders');

// version: every build gets a higher number so it installs over the last one
const run = parseInt(process.env.GITHUB_RUN_NUMBER || '1', 10);
const gf = path.join(root, 'android', 'app', 'build.gradle');
let g = fs.readFileSync(gf, 'utf8');
g = g.replace(/versionCode\s+\d+/, 'versionCode ' + run).replace(/versionName\s+"[^"]*"/, 'versionName "1.0.' + run + '"');
fs.writeFileSync(gf, g);
console.log('Version 1.0.' + run);
