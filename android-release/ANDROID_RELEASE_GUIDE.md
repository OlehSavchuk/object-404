# 📱 Android APK & Complete Google Play Store Publishing Guide — OBJECT-404: Winter of Warm Hearts

## 1. Where Your Ready-to-Use `.apk` & Google Play `.aab` Files Are Located

All three signed release packages (`v1.0.0`, `versionCode 1`, `targetSdk 35` / Android 15) are already compiled on your computer inside `/home/olehs/Documents/GAMEDEV/android-release/builds/`:

| File | Size | What to Use It For |
| :--- | :--- | :--- |
| **`OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-full.apk`** | `66 MB` | **Install directly on any Android phone/tablet** (USB / Google Drive / Telegram) or upload to **itch.io (Android)** |
| **`OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore.aab`** | `66 MB` | **Upload to Google Play Console** (Google Play requires `.aab` App Bundles instead of `.apk`) |
| **`OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-demo.apk`** | `66 MB` | **Free 4-Week Demo APK** (`com.olehsavchuk.object404.winter.demo` — installs alongside the Full app!) |

### How to Install the `.apk` Directly on Your Own Android Phone Today
1. Copy `OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-full.apk` to your phone (via USB cable, Google Drive, or sending it to your own Saved Messages in Telegram).
2. Tap the `.apk` file in your phone's **Files** app → tap **Install** (if prompted by Play Protect for an app outside Play Store, tap *More details → Install anyway*).
3. Or, if your phone is plugged into this computer via USB with *USB Debugging* enabled:
   ```bash
   ~/Android/Sdk/platform-tools/adb install -r /home/olehs/Documents/GAMEDEV/android-release/builds/OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-full.apk
   ```

> [!CAUTION]
> **Back Up Your Signing Keystore Before Uploading to Google Play!**
> Both the `.apk` and `.aab` were signed with `/home/olehs/Documents/GAMEDEV/android-app/release-keystore.jks` (configured in `android-app/keystore.properties`). Once you upload your first `.aab` to Google Play Console, Google locks that **Upload Key** forever for future updates (`versionCode 2, 3...`). Copy `android-app/release-keystore.jks` and `android-app/keystore.properties` to a safe private backup folder (or generate a custom-password keystore first—see Section 7).

---

## 2. Step-by-Step Guide: Adding Your Game to Google Play Store

### Phase A — Create Your Google Play Developer Account
1. Go to **https://play.google.com/console/signup** and sign in with the Google account you want to own the game.
2. Choose account type:
   - **Personal Account** (for solo indie developers): requires government ID verification + a **14-day / 12-tester Closed Test** before your first Production release unlocks (full instructions in Phase E below).
   - **Organization Account** (if registering under a business / LLC / ФОП with a free D-U-N-S number): **skips** the 12-tester requirement and lets you publish directly to Production after identity verification.
3. Pay the **one-time $25 USD** registration fee and complete identity verification (usually approved in 1–3 business days).
4. **If selling the game as Paid (`$4.99 USD` / `₴119 UAH`)**: Before creating a Paid app, go to **Play Console → Settings → Payments profile → Create payments profile** and link your bank payout details. *(Note: On Google Play, a Free app can never be switched to Paid later, whereas a Paid app can run free sales—or you can publish `com.olehsavchuk.object404.winter` as Paid `$4.99` and `com.olehsavchuk.object404.winter.demo` as a separate Free Demo!)*

---

### Phase B — Create the App in Play Console
1. Click **Create app** (top right in Google Play Console):
   - **App name**: `OBJECT-404: Winter of Warm Hearts` *(you will also add the Ukrainian localized listing `OBJECT-404: Зима теплих сердець` in Phase D)*
   - **Default language**: `English (United States) – en-US` *(or `Ukrainian – uk`)*
   - **App or game**: Select **`Game`**
   - **Free or paid**: Select **`Paid`** *(recommended `$4.99 USD` / `₴119 UAH`)* or **`Free`**
2. Check the **Developer Program Policies** and **US export laws** boxes → click **Create app**.

---

### Phase C — Complete the 11 "App Content" Policy Declarations (Exact Answers)
On your app's **Dashboard** (or left sidebar → **Monitor and improve → Policy and programs → App content**), complete each card using these exact answers:

1. **Privacy policy**:
   - Paste your live URL: `https://olehsavchuk.github.io/object-404/sharashka-noir/privacy.html` → **Save**.
2. **App access**:
   - Select **`All functionality in my app is available without any restrictions`** *(even though the title screen has a fictional stylized "NKVD Specialist Callsign" box, any player just taps "Enter Object-404 (New Game)" with zero real login required!)* → **Save**.
3. **Ads**:
   - Select **`No, my app does not contain ads`** → **Save**.
4. **Content rating (IARC Questionnaire)**:
   - Click **Start questionnaire** → Enter your contact email → Category: **`Game`**.
   - **Violence**: `No` realistic graphic violence *(textual historical war/arrest themes only)*.
   - **Sexuality / Nudity**: `No` nudity; select `Yes` only if asked about mild romantic/suggestive swimwear or bathhouse towel comedy scenes (`Suggestive Themes: Mild/Moderate`).
   - **Language**: Mild language (`Damn`, `Hell`) → `Mild`.
   - **Controlled Substances**: `Yes` — references to alcohol & tobacco in historical story context (Kakhetian wine, samohon, фронтова махорка).
   - **User Interaction / Shares Location / In-App Purchases**: `No` to all.
   - Submit → You will immediately receive an official **ESRB Teen / PEGI 12–16** certificate free of charge!
5. **Target audience and content**:
   - Check **`16–17`** and **`18 and over`** ONLY. *(Do **NOT** check under-13 age groups so you aren't enrolled in Google's restrictive "Designed for Families" children's program.)* → **Save**.
6. **Data safety**:
   - *Does your app collect or share any of the required user data types?* → Select **`No`**. *(Our `AndroidManifest.xml` doesn't even request `INTERNET`, `LOCATION`, or `AD_ID`—only `VIBRATE`, and all saves live locally on the device!)* → **Save**.
7. **Advertising ID**:
   - *Does your app use advertising ID?* → **`No`** → **Save**.
8. **Government apps**: **`No`** → **Save**.
9. **Financial features**: **`My app doesn't provide any financial features`** → **Save**.
10. **Health apps**: **`My app does not have any health features`** → **Save**.
11. **News apps**: **`No, my app is not a news app`** → **Save**.

---

### Phase D — Set Up Your Bilingual Store Listing & Upload Graphics
Go to **Grow users → Store presence → Main store listing** (and click **Manage translations → Add translations → Ukrainian** so Ukrainian players automatically see the Ukrainian title & description!):

#### 1. Copy-Paste English Store Listing (`en-US`)
- **App name (max 30 chars)**: `OBJECT-404: Warm Hearts` *(23 chars — fits Google Play's strict 30-char title limit!)*
- **Short description (max 80 chars)**:
  `1943 monastery lab visual novel: warmth, wit, 8 romances, 904 scenes & 12 ends!` *(79 chars)*
- **Full description (max 4000 chars)**:
  ```text
  Survive a long 1943–1944 Ural winter with warmth, wit, mutual dignity, and unforgettable companionship in OBJECT-404: Winter of Warm Hearts — a full-length bilingual (English & Ukrainian) historical romantic comedy-thriller visual novel!

  You play as Dr. Petro Bolbochan, a sharp-tongued, mustache-twirling theoretical physicist from Kyiv assigned to converted 18th-century St. Nicholas Monastery ("Object-404"). Tasked with calibrating the glowing cyan Cherenkov reactor "Bimba-1" while outwitting rival Moscow careerist Academician Krutov, you must navigate clashes of Liberty vs. Control, watch every word around NKVD informants, protect banned samizdat poetry, and discover how human kindness endures through the coldest night.

  KEY FEATURES:
  • Massive 10–15+ Hour Light Novel (~296,000 English / ~259,000 Ukrainian words across 904 interconnected scenes & 28 serialized weeks from Autumn 1943 to Ivana Kupala Summer 1944).
  • Instant Live Language Switching: Toggle seamlessly between English and Ukrainian mid-sentence at any moment.
  • 8 Full Romance Routes & 12 Endings: Build deep bonds across 6 personal chapters, 88 bespoke Sunday dates in Closed Town Zarechny-404 & Kalyna Shore, and unlockable Heart-Bond Event CGs with Major Valeria Voronova, Dr. Sofiya Vyshnevska, Sgt. Darya Gromova, Marta "Frau Blitz" Lindemann, Klava Zaitseva, Kakhetian chemist Nino Kipiani, Aspirant Gena Pyatakov, and Calcutta physicist Dr. Rajesh Chatterjee.
  • Living Interconnected Ensemble: 28 unique weekly Stolovaya feasts, multi-character Chain Arcs, 14 comedy & intrigue Saturday quests, Cedar Banya mishaps, 1775 Zaporozhian Cossack catacombs, Sviatyi Vechir by candlelight, and Klava's Underground Noir Bar National Dress Night.
  • Tactile Lab Mini-Games & Interactive Map: Spot Gena's chalkboard math blunders, hold Bimba-1 at 99.2% resonance, tune 1942 Voice of America & BBC shortwave broadcasts, and explore seasonal maps.
  • 26-Entry Illustrated Historical Wiki & 23 Musical Tracks: Featuring open-domain Ukrainian classical works by Mykola Lysenko and Mykola Leontovych's 1922 Shchedryk alongside Carpathian folk-estrada tributes.
  • 100% Offline, Zero Ads, Zero Microtransactions & Cross-Platform .json Save Backup.
  ```

#### 2. Copy-Paste Ukrainian Store Listing (`uk`)
- **Назва додатка (до 30 символів)**: `OBJECT-404: Зима сердець` *(24 символи)*
- **Короткий опис (до 80 символів)**:
  `Візуальна новела 1943 р.: тепло, гумор, 8 романів, 904 сцени, 12 кінцівок, УКР!` *(79 символів)*
- **Повний опис (до 4000 символів)**:
  ```text
  Переживіть довгу уральську зиму 1943–1944 років із людським теплом, іронією, взаємною гідністю та вірними друзями в «OBJECT-404: Зима теплих сердець» — великій двомовній (українською та англійською) історичній візуальній новелі!

  Ви граєте за д-ра Петра Болбочана — дотепного київського фізика-теоретика, учня Михайла Кравчука, якого направили до таємної лабораторії у стінах старовинного Свято-Миколаївського монастиря («Об'єкт-404»). Поки під склепінням блакитним черенковським сяйвом гуде реактор «Бімба-1», а кар'єрист академік Крутов плете московські інтриги, вам доведеться балансувати між Свободою та Контролем, зважувати кожне слово під наглядом стукачів НКВС, берегти український самвидав і рятувати одне одного теплом сердець.

  ОСОБЛИВОСТІ ГРИ:
  • Масштабна світла новела на 10–15+ годин (~259 тис. слів українською / ~296 тис. англійською, 904 переплетені сцени та 28 тижнів сюжету — від золотої осені до купальського вогнища).
  • Миттєве перемикання мови (УКР / ENG) просто посеред будь-якої репліки.
  • 8 повноцінних романтичних маршрутів і 12 фіналів: по 6 особистих розділів, 88 унікальних недільних побачень у Зарічному-404 і на Калиновому березі та особливі 100💗 арти близькості (майор Валерія Воронова, д-р Софія Вишневська, сержант Дар'я Громова, Марта «Фрау Бліц» Ліндеманн, Клава Зайцева, кахетинська хімікиня Ніно Кіпіані, аспірант Гена П'ятаков та фізик із Калькутти д-р Раджеш Чаттерджі).
  • Живий взаємопов'язаний світ: 28 неповторних п'ятничних вечорів у «Столовій №1», 8 командних сюжетних ланцюжків, 14 суботніх пригод, таємниця «Сови», козацькі катакомби 1775 року, Святвечір при свічках, похід в Уральські гори та Ніч національних строїв у підпільному нуар-барі Клави.
  • Інтерактивна карта й міні-ігри: шукайте помилки на дошці Гени, тримайте резонанс 99.2% і ловіть хвилі «Голосу Америки» та BBC 1942 року.
  • 26 ілюстрованих статей Самвидав-вікі та 23 музичні твори (Микола Лисенко, «Щедрик» Миколи Леонтовича 1922 р., карпатські мелодії).
  • Повністю офлайн, без реклами й донату, зі збереженням резервних копій (.json) між Android та ПК!
  ```

#### 3. Drag-and-Drop Store Graphics (Ready in `android-release/store-assets/`)
Upload directly from `/home/olehs/Documents/GAMEDEV/android-release/store-assets/`:
- **App icon (`512 × 512 px`)**: `play-store-icon-512.png`
- **Feature graphic (`1024 × 500 px`)**: `play-feature-graphic-1024x500.png`
- **Phone screenshots, 7-inch tablet screenshots & 10-inch tablet screenshots** *(upload all 4 PNGs to each section)*:
  1. `play-phone-screenshot-1-portal.png`
  2. `play-phone-screenshot-2-ingame.png`
  3. `play-phone-screenshot-3-sviatyi-vechir.png`
  4. `play-phone-screenshot-4-noir-bar.png`
- **Game Category & Tags**: Under **Store settings**, select Type = `Game`, Category = `Adventure` (or `Role Playing`), Tags = `Visual novel`, `Interactive story`, `Single player`, `Offline`, `Stylized`.

---

### Phase E — Upload Your `.aab` & Publish (Closed Test → Production)

1. **Set Countries & Pricing**:
   - If **Paid**: Go to **Monetize with Play → Products → App pricing**, click **Set price** → enter **`$4.99 USD`** (Google Play auto-converts regional prices across 170+ countries; verify Ukraine is ~`₴119–₴149 UAH`), and select **Countries / regions → Add countries → Select all**.
2. **If You Have a Personal Developer Account (12 Testers / 14 Days Step)**:
   - Go to **Test and release → Testing → Closed testing → Manage track (Alpha) → Create new release**.
   - Click **Continue** to let **Play App Signing** manage your distribution key.
   - Drag and drop **`OBJECT-404-Winter-of-Warm-Hearts-v1.0.0-playstore.aab`** from `android-release/builds/`.
   - Release notes: `<en-US> Initial v1.0.0 release of OBJECT-404: Winter of Warm Hearts (904 scenes, UK/EN). </en-US>`
   - Under the **Testers** tab, create an email list with **12–15 friends/testers' Gmail addresses**, save, and once Google reviews the Closed Test (usually 24–48 hours), copy the **Join on Android / Web opt-in link** and have all 12 testers opt in and keep the game installed for **14 continuous days** (opening it 2–3 times).
   - *(Tip: If your app is Paid, create 15 free **Promo Codes** under Monetize → Promo codes so your 12 closed testers install it for $0.00!)*
   - After 14 days, click **Dashboard → Apply for production** (3 short questions about how you tested → approved within 1–2 days!).
3. **Roll Out to Production**:
   - Go to **Test and release → Production → Create new release** (or promote your Closed Test release directly with 1 click: **Promote release → Production**).
   - Click **Next → Save → Go to publishing overview → Send changes for review**.
   - Once approved (typically 1–4 days), **OBJECT-404: Winter of Warm Hearts** goes live worldwide on the Google Play Store!

---

## 3. Rebuilding Future Updates (`v1.0.1`, `v1.1.0`...)
Whenever you update story scenes or artwork in `sharashka-noir/`:
1. Increment `versionCode` (e.g. `1` → `2`) and `versionName` (`"1.0.0"` → `"1.0.1"`) in `android-app/app/build.gradle.kts` *(Google Play requires every new `.aab` upload to have a strictly higher integer `versionCode`)*.
2. Run:
   ```bash
   ./android-app/build-local.sh
   ```
   *(or click **Run workflow** on GitHub Actions → `Build Android APK & Google Play App Bundle (.aab)`)*!
