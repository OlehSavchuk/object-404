# 📱 Android & Google Play Release Kit — OBJECT-404: Winter of Warm Hearts

You now have **three** ready-to-ship ways for Android players to install and play **OBJECT-404: Winter of Warm Hearts (Зима теплих сердець)**:

1. **Google Play Store (`.aab` Android App Bundle, API 35 / Android 15 compliant)**
2. **Direct Standalone `.apk` (for itch.io Android, direct download, or tester sideloading — both Full Edition & Free 4-Week Demo)**
3. **Instant Android Chrome WebAPK / Offline PWA** (`📲 Install App on Android` button live on your GitHub Pages portal)

---

## 1. Build Signed `.apk` & Google Play `.aab` in 1 Click (Zero Local Setup)

1. Open your repository on GitHub: `https://github.com/OlehSavchuk/object-404`
2. Click **Actions** → **Build Android APK & Google Play App Bundle (.aab)** → **Run workflow**.
3. Download the `object404-android-release` zip artifact containing:
   - `OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-full.apk` — Ready to install directly on any Android 7.0–15 phone/tablet or sell on **itch.io (Android)**!
   - `OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore.aab` — Ready to upload to **Google Play Console**!
   - `OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-demo.apk` — Free 4-Week Demo APK (`com.olehsavchuk.object404.winter.demo`, can be installed side-by-side with the Full Edition!).
   - `play-store-icon-512.png` & `play-feature-graphic-1024x500.png` — Pre-sized Google Play Store graphics.

### Using Your Own Permanent Google Play Upload Keystore (Recommended Before First Play Store Upload)
Generate an upload keystore once on any machine with Java (`keytool`):
```bash
keytool -genkeypair -v -keystore upload-keystore.jks -storetype PKCS12 \
  -keyalg RSA -keysize 2048 -validity 10000 -alias object404
base64 -w 0 upload-keystore.jks > upload-keystore.b64
```
Save `upload-keystore.jks` safely offline, and add these 4 Secrets in GitHub → **Settings → Secrets and variables → Actions**:
- `ANDROID_KEYSTORE_BASE64` (contents of `upload-keystore.b64`)
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS` (`object404`)
- `ANDROID_KEY_PASSWORD`

### Building Locally (Android Studio or CLI)
- Open `/home/olehs/Documents/GAMEDEV/android-app` directly in **Android Studio** (Ladybug / Meerkat+) and click **Build → Generate Signed App Bundle or APK**, or run:
  ```bash
  cd android-app
  chmod +x build-local.sh
  ./build-local.sh
  ```
- Because `android-app/app/build.gradle.kts` mounts `../sharashka-noir` directly into the Android `assets` sourceSet, every story, art, UI, or music update in `sharashka-noir/` is automatically included in your next Android build without copying files!

---

## 2. Mobile & Android-Native Features Built In

- **Immersive Cutout Fullscreen (`sensorLandscape`)**: Fills modern 20:9 punch-hole Android displays edge-to-edge (`shortEdges` cutout mode + safe-area CSS insets) and keeps the screen awake during Auto-Read.
- **Thumb-Friendly Touch Gestures**:
  - **Tap** dialogue box or stage → Advance line
  - **Hold (0.5s)** on dialogue box → Fast-Skip dialogue while held
  - **Swipe Right** → Step Back / Rollback 1 line
  - **Swipe Up** → Open Wiretap Dialogue Log
  - **Two-Finger Tap** → Hide UI to admire full-screen Event CG artwork
  - **Android Edge-Swipe / Back Button** → Closes open modals/drawers first, or opens the Save/Archive menu in-game so progress is never accidentally lost!
- **Haptic Feedback**: Subtle native vibration pulses on branching choices, NKVD stamps, and unlocked achievements.
- **Native `.json` Save Backup & Cross-Platform Sync**:
  - **Download Saves (`.json`)** opens Android's native Share Sheet (`FileProvider`) so players can save `.json` backups to Google Drive, Files, or Telegram—100% compatible with the Steam PC and Web editions!
  - **Import Save (`.json`)** opens Android's native system file picker (`onShowFileChooser`).
- **Automatic Audio Lifecycle Compliance**: Music and timers pause immediately when switching apps or taking a phone call (`onPause`), meeting Google Play review requirements.

---

## 3. Publishing on Google Play Console (Step-by-Step Checklist)

1. **Developer Account**: Register at `https://play.google.com/console` ($25 one-time fee).
2. **Create App**:
   - **App Name (EN)**: `OBJECT-404: Winter of Warm Hearts`
   - **App Name (UK)**: `OBJECT-404: Зима теплих сердець`
   - **Default Language**: Ukrainian (`uk-UA`) or English (`en-US`) — add both translations under *Store Listing*!
   - **App or Game**: `Game` → Category: `Adventure` (or `Role Playing` / `Simulation`)
   - **Free or Paid**:
     - Recommended: Publish **Paid Full Edition** at **`$4.99 USD`** (`₴119 UAH` in Ukraine) alongside the **Free 4-Week Demo** (`com.olehsavchuk.object404.winter.demo`, `Free`), OR publish on **itch.io Android** simultaneously with zero review wait!
3. **Store Listing Copy (Ready to Paste)**:
   - **Short Description (EN — 79 chars max 80)**:
     `1943 monastery lab visual novel: warmth, wit, 8 romances, 904 scenes & 12 ends!`
   - **Short Description (UK — 78 chars max 80)**:
     `Візуальна новела 1943 р.: тепло, гумор, 8 романів, 904 сцени, 12 кінцівок, УКР!`
   - **Store Graphics** (in `android-release/store-assets/`):
     - App Icon (`512×512` 32-bit PNG): `play-store-icon-512.png`
     - Feature Graphic (`1024×500` PNG): `play-feature-graphic-1024x500.png`
     - Phone / 7" / 10" Tablet Screenshots (`16:9` / `1280×896`): upload 4–8 CGs from `sharashka-noir/assets/cg/` (`cover_art.jpg`, `cg_sviatyi_vechir.jpg`, `cg_theater_national_dress_ensemble.jpg`, `cg_kupala.jpg`, `cg_river_fishing_cozy.jpg`, `cg_ural_courage_trail.jpg`).
4. **Mandatory Policy Declarations (Fast Approval Answers)**:
   - **Privacy Policy URL**: `https://olehsavchuk.github.io/object-404/sharashka-noir/privacy.html`
   - **Ads**: `No, my app does not contain ads.`
   - **Data Safety**: `No, my app does not collect or share any of the required user data types.` (The app requests zero network, location, contact, or account permissions—only `VIBRATE`.)
   - **Content Rating (IARC)**: Select *Game*; disclose mild historical wartime themes, alcohol/tobacco references (wine, samohon, makhorka), and romantic suggestive themes (100💗 romance CGs without nudity) → typically rates **Teen / PEGI 12–16**.
   - **Target Audience**: Select **16–17** and **18 and over** (do *not* select under-13 so Families Policy restrictions do not apply).
5. **Upload `.aab` & Roll Out**:
   - Go to **Test and release → Production** (note: personal developer accounts created after Nov 2023 run a 14-day / 12-tester Closed Test track first before unlocking Production; organization accounts or itch.io Android can publish immediately).
   - Upload `OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore.aab` and click **Start rollout**!
