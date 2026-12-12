# My Billionaire Empire: Android app (React Native)

Created by **Trust Muhau Mwendabai**, Lusaka, Zambia.

A React Native app that runs the full My Billionaire Empire game offline. The game ships inside the APK (`android/app/src/main/assets/game`) and runs in a WebView. Progress is saved on the phone, and earnings keep growing while the app is closed.

## Get the APK

Every push to `main` builds a new APK on GitHub Actions and publishes it under **Releases**:

1. Open the repo's **Releases** page on your phone.
2. Download `MyBillionaireEmpire.apk`.
3. Open it. If Android asks, allow installs from your browser or file manager ("Install unknown apps").

## Update the game

Replace `android/app/src/main/assets/game/index.html` with the new game file, then push. A new APK appears under Releases in about 10 minutes.

## Online play

To turn on sync and the leaderboard, set `window.TE_API` in `android/app/src/main/assets/game/config.js` to your server's address, then push.

## Build on your own computer

```
npm install
cd android && ./gradlew assembleRelease
```

The APK is written to `android/app/build/outputs/apk/release/app-release.apk`.

Note: this build is signed with the template's debug key, which is fine for installing directly on phones. Before publishing on Google Play, create your own release key.
