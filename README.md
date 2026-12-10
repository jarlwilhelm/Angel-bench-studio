# AB Studios

An offline Android app: the illustrated control room, outboard rack, mix console, rhythm station, keyboard with mic tuner, listening lab, and the mini DAW with vocal tuning, harmonies, mastering chain and LUFS meter.

## Install on your phone

1. Open **Releases → Latest** in this repository on your phone.
2. Tap **ABStudios.apk** to download it.
3. Open the download. If Android asks, allow installs from your browser or Files app ("Install unknown apps"), then tap **Install**.
4. The first time you record or use the tuner, allow microphone access.

Exports (MP3, WAV, project files) are saved to **Documents/AB Studios** on the phone, and the share menu opens so you can send them to a music app, Drive or anywhere else.

## Updating the app

When the app opens with internet, it checks for a newer build and shows **Update ready · Install**. Tap it, open the download, and tap Install.

Every change pushed to `main` builds a new APK automatically (Actions tab, about 5 minutes) and replaces the file in **Releases → Latest**. Install it over the old app; your songs stay.

The whole studio lives in one file: `www/index.html`. Edit that file to change the app.

## How it's built

- [Capacitor](https://capacitorjs.com) wraps `www/index.html` in a native Android app.
- `scripts/prepare.js` bundles the fonts and the MP3 encoder so nothing loads from the internet.
- `scripts/patch-android.js` adds the microphone permission, the icon, the splash screen and the version number.
- `signing/debug.keystore` is a development signing key. It only exists so each build installs over the previous one. It's fine for your own phone; for the Play Store you would make a private release key instead.

Piano: Salamander Grand Piano by Alexander Holm, CC BY 3.0.
