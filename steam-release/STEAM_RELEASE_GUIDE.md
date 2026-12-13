# 🚀 Steam Release Kit — OBJECT-404: Winter of Warm Hearts

## 1. Steam Store Page Copy (English & Ukrainian)

### Short Description (EN — 284 chars)
> Survive a long Ural winter with warmth, wit, and dignity. Lead a multicultural team inside a secret 1943 monastery lab—navigate Liberty vs. Control, watch every word around the NKVD, spot math blunders, redeem a coerced informant, and find love across 904 scenes, 8 routes & 12 endings.

### Short Description (UK — 282 chars)
> Переживіть довгу уральську зиму з теплом, гумором і гідністю. Очольте неповторну команду в таємній монастирській лабораторії 1943 року: Свобода чи Контроль, пильність перед НКВС, міні-ігри, таємниця «Сови», 8 романтичних маршрутів із 100💗 артами, 904 сцени та 12 фіналів.

### Recommended Steam Tags
`Visual Novel`, `Dating Sim`, `Choices Matter`, `Historical`, `Cozy`, `Comedy`, `Multiple Endings`, `Story Rich`, `Romance`, `2D`, `LGBT/Multicultural Cast`, `Indie`

---

## 2. Steamworks Achievements (Exact API Names Wired in `js/steam_bridge.js`)
Configure these 16 Achievement API IDs in Steamworks Partner -> *Stats & Achievements*:

| API Name | English Title | Ukrainian Title |
| :--- | :--- | :--- |
| `ACH_ZUBOV_PUMPKIN` | Soviet Pumpkin Atom | Гарбузовий атом |
| `ACH_SAMOVAR_DEBATE` | Between Liberty & Order | Між Свободою й Порядком |
| `ACH_SVIATYI_VECHIR` | First Star of Sviatyi Vechir | Перша зірка Святвечора |
| `ACH_KRUTOV_AUDIT` | Loyal Hearts of Object-404 | Вірні серця Об'єкта-404 |
| `ACH_SOVA_REDEEMED` | Kindness Over Fear ('Sova') | Людяність сильніша за страх |
| `ACH_GENA_MATH` | The Chalk Was Damp! | Крейда була мокра! |
| `ACH_BIMBA_99` | Perfect 99.2% Resonance | Ідеальні 99.2% |
| `ACH_KLAVA_RADIO` | Midnight Bone-Music Radio | Джаз на ребрах |
| `ACH_MAX_LOVE` | 100💗 Heart-Bond Unlocked | 100💗 Тепло двох сердець |
| `ACH_ENDING_ANY` | Through the Long Winter | Крізь довгу зиму |
| `ACH_SYNDICATE` | Grand Syndicate of Bimba | Великий Синдикат Бімби |
| `ACH_CODEX_8` | Keeper of Samizdat | Хранитель Самвидаву |
| `ACH_NO_INTERROGATION` | Uninterrogated Shadow (0 NKVD Cellar Summons) | Тінь поза підозрою (0 допитів у підвалі) |
| `ACH_NOIR_NATIONAL_DRESS` | Velvet Speakeasy: Night of Forbidden Heritage | Оксамитовий льох: Ніч забороненої спадщини |
| `ACH_KRUTOV_HUMILIATED` | Put Krutov in His Place! | На місце, академіку! (Відсіч Крутову) |
| `ACH_ENSEMBLE_CHAINS` | Unbroken Winter Circle (Interconnected Fates) | Тепло спільного кола (Переплетені долі) |

---

## 3. Mandatory Steam AI Content Disclosure (Copy-Paste)
> **Pre-Generated AI Content:** Character portraits, backgrounds, and Event CG illustrations were produced using pre-generated AI art tools with manual curation, consistency checks, and custom visual editing. All code, dialogue, branching design, UI, and audio integration were manually authored and reviewed. No live/runtime AI generation occurs during gameplay.

---

## 4. Pricing & Festival Launch Strategy
- **Base Price:** `$8.99 USD` (Launch Week Discount `-15%` -> `$7.64 USD`; Ukraine Regional Price `~₴189 UAH`).
- **Free 4-Week Demo (`?demo=1` / `STEAM_DEMO=1`):** Covers Weeks 1–4 through the First Samovar Debate and General Zubov's Inspection (~35–45 mins). Submit to **Steam Next Fest** and the **Ukrainian Games Festival** on Steam!
- **Ready-to-Upload 1080p30 High-Stakes Official Gameplay & Story Trailer (`.mp4`):**
  - Rendered and ready at `steam-release/OBJECT-404-Official-Trailer-1080p.mp4` (`1920×1080`, `30 fps`, `52.8s`, H.264 `yuv420p` + AAC `192 kbps`, scored with Mykola Lysenko's *Zaporozhian Cossack March* + synced NKVD rubber-stamp slams, iron-bar impacts & Geiger counter SFX) — drag and drop directly into **Steamworks → Edit Store Page → Trailers**!
- **High-Stakes Trailer Beat Sheet:**
  - `0:00–0:09`: **The Sharashka Trap & 99% Gambit** — Prisoner-physicist behind barbed wire: finish the bomb and arm a tyrant, or fail and vanish into the Gulag; stalling `Bimba-1` at `99.2%` readiness.
  - `0:09–0:22`: **State Censorship, Wiretaps & Informant "Sova"** — Live black Glavlit censorship redaction bars slashing across intercepted samizdat & 1942 VOA/BBC transcripts (`[CENSORED • ARTICLE 58-10]`), climbing `ПІДОЗРА НКВС / SUSPICION` gauge, and Academician Krutov's Moscow raid.
  - `0:22–0:31`: **2:00 AM Cellar Interrogation & 100% Kolyma Gulag Climax** — Glaring basement lamp interrogation under Article 58 (`96%`) escalating to `100% [ГУЛАГ • KOLYMA!]` with the 3:00 AM *Voronok* van, barred *Stolypin* prisoner railcar, and Siberian watchtower blizzard (`cg_kolyma_gulag.jpg`).
  - `0:31–0:48`: **Defiance, 1775 Crypt Pact & Fragile Human Warmth** — Risking `+20%` NKVD Suspicion for Forbidden National Dress Night, secret pacts in the 1775 Cossack catacombs, candlelit *Sviatyi Vechir* resistance, and guarding 8 romance routes to *Ivana Kupala* & 12 distinct endings.
  - `0:48–0:53`: **Call to Action** — *"OBJECT-404: Winter of Warm Hearts — Watch Every Word. Outwit the Gulag."*

---

## 5. Building Your Standalone Executables
1. **Via GitHub Actions (Easiest — Zero Local Setup):** Open your repo on GitHub -> **Actions** -> **Build Standalone Steam Desktop Apps** -> click **Run workflow** -> download ready-to-run Windows `.exe` and Linux `.AppImage` builds!
2. **Locally (with Node.js 20+):**
   ```bash
   cd steam-app
   npm install
   npm start          # Launch full standalone desktop app
   npm run start:demo # Launch Free 4-Week Steam Demo
   npm run build:win  # Build Windows .exe + unpacked SteamPipe depot
   npm run build:linux
   ```
3. Replace `480` in `steam-app/steam_appid.txt` with your assigned Steamworks AppID before uploading `steam-app/dist/win-unpacked/` via `SteamPipe` (`steamcmd`).
