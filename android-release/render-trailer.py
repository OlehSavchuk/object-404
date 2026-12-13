#!/usr/bin/env python3
"""
Render high-stakes 53-second 1920x1080 30fps H.264+AAC Official Trailer
for OBJECT-404: Winter of Warm Hearts / Зима теплих сердець — featuring
NKVD Censorship redaction bars, live climbing NKVD Suspicion -> 100% Kolyma Gulag
danger meter, 2:00 AM Article 58 interrogation, synced rubber-stamp / iron-bar
impact SFX + Geiger clicks mixed over Mykola Lysenko's Zaporozhian Cossack March.
"""
import math
import os
import random
import shutil
import struct
import subprocess
import tempfile
import wave
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

W, H = 1920, 1080
FPS = 30
CLIP_SEC = 4.9
XFADE_SEC = 0.55

ROOT = "/home/olehs/Documents/GAMEDEV"
MUSIC_PATH = f"{ROOT}/sharashka-noir/assets/music/cossack_march.mp3"
OUT_ANDROID = f"{ROOT}/android-release/store-assets/OBJECT-404-Official-Trailer-1080p.mp4"
OUT_STEAM = f"{ROOT}/steam-release/OBJECT-404-Official-Trailer-1080p.mp4"

FONT_SERIF_BOLD = "/usr/share/fonts/noto/NotoSerif-Bold.ttf"
FONT_SANS_BOLD = "/usr/share/fonts/TTF/FiraSans-Bold.ttf"
FONT_SANS_MED = "/usr/share/fonts/TTF/FiraSans-Medium.ttf"
FONT_MONO = "/usr/share/fonts/TTF/MesloLGLNerdFontMono-Regular.ttf"
FONT_MONO_BOLD = "/usr/share/fonts/TTF/FantasqueSansMNerdFontMono-Bold.ttf"

SLIDES = [
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cover_art.jpg",
        "kicker": "NKVD 4TH SPECIAL DEPT • PRISON SHARASHKA #0404 • 1943",
        "uk": "ТИ — В'ЯЗЕНЬ-ФІЗИК ЗА КОЛЮЧИМ ДРОТОМ ШАРАШКИ",
        "en": "PRISONER-PHYSICIST BEHIND BARBED WIRE: OBJECT-404",
        "sub": "Збудуєш бомбу — озброїш тирана. Провалиш строк — усіх відправлять у ГУЛАГ.",
        "zoom": (1.02, 1.12),
        "pan": (0.0, -0.02),
        "susp": (15, 26),
    },
    {
        "img": f"{ROOT}/android-release/store-assets/play-phone-screenshot-2-ingame.png",
        "kicker": "LIFE-OR-DEATH DECEPTION • 28 WEEKS • 904 SCENES",
        "uk": "ЄДИНИЙ ШАНС ВИЖИТИ — ТРИМАТИ «БІМБУ-1» НА 99%",
        "en": "ONE WAY OUT: STALL REACTOR BIMBA-1 AT 99.2% READINESS",
        "sub": "Вигравай час, ховай київський математичний ключ і рятуй друзів від етапу",
        "zoom": (1.00, 1.08),
        "pan": (0.01, 0.0),
        "susp": (26, 40),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/items/samizdat_book.jpg",
        "kicker": "GLAVLIT CENSORSHIP • WIRETAPPED WALLS • CONTRABAND",
        "uk": "ТОТАЛЬНА ЦЕНЗУРА Й ПРОСЛУШКА: СТІНИ МАЮТЬ ВУХА",
        "en": "RUTHLESS CENSORSHIP & WIRETAPS — WATCH EVERY WORD",
        "sub": "Ховай самвидав на цигарковому папері та лови BBC і «Голос Америки» крізь глушилки",
        "zoom": (1.03, 1.14),
        "pan": (0.02, -0.01),
        "susp": (40, 58),
        "censor_dossier": True,
        "stamp": ("ЦЕНЗУРА НКВС • ЗАБОРОНЕНО", "CENSORED • ARTICLE 58-10"),
        "stamp_time": 0.85,
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_heroine_clash.jpg",
        "kicker": "HIDDEN INFORMANT 'SOVA' • LIBERTY VS. CONTROL",
        "uk": "НЕОБЕРЕЖНЕ СЛОВО — ДОНОС. СЕРЕД ВАС Є АГЕНТ «СОВА»",
        "en": "ONE CARELESS OPINION TRIGGERS AN INFORMANT REPORT",
        "sub": "Кожна суперечка й кожен жарт можуть опинитися на столі слідчого вже до ранку",
        "zoom": (1.02, 1.11),
        "pan": (-0.015, 0.01),
        "susp": (58, 73),
        "stamp": ("ПРОСЛУХОВУВАННЯ АКТИВНЕ", "WIRETAP TRANSCRIPT LOGGED"),
        "stamp_time": 0.90,
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_krutov_showdown.jpg",
        "kicker": "MOSCOW INSPECTION • SABOTAGE, BLACKMAIL & ARREST ORDERS",
        "uk": "РЕВІЗОР ІЗ МОСКВИ ГОТУЄ САБОТАЖ І ОРДЕР НА АРЕШТ",
        "en": "MOSCOW'S INSPECTOR ARRIVES TO BREAK YOUR TEAM",
        "sub": "Постав кар'єриста Крутова на місце — навіть якщо підозра НКВС злетить до межі!",
        "zoom": (1.02, 1.13),
        "pan": (0.02, -0.015),
        "susp": (73, 86),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_nkvd_interrogation.jpg",
        "kicker": "2:00 AM BOOTS IN THE CORRIDOR • BASEMENT SUMMONS",
        "uk": "НІЧНИЙ ДОПИТ У ПІДВАЛІ НКВС О ДРУГІЙ ГОДИНІ НОЧІ",
        "en": "2:00 AM CELLAR INTERROGATION UNDER GLARING LAMPS",
        "sub": "Витримай психологічний тиск за Статтею 58 і не зрадь жодної близької людини",
        "zoom": (1.03, 1.15),
        "pan": (-0.02, -0.01),
        "susp": (86, 98),
        "red_alarm": 0.55,
        "stamp": ("ДОПИТ О 02:00 • СТАТТЯ 58", "2:00 AM INTERROGATION"),
        "stamp_time": 0.75,
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_kolyma_gulag.jpg",
        "kicker": "FATAL 100% NKVD SUSPICION • NO APPEAL • 25 YEARS KOLYMA",
        "uk": "100% ПІДОЗРИ = ЧОРНИЙ «ВОРОНОК» І ГУЛАГ НА КОЛИМІ",
        "en": "HIT 100% SUSPICION: STOLYPIN TRAIN TO THE KOLYMA GULAG",
        "sub": "Одна фатальна помилка — і колючий дріт та крижаний етап поглинуть усе назавжди",
        "zoom": (1.02, 1.15),
        "pan": (0.02, -0.01),
        "susp": (100, 100),
        "red_alarm": 1.0,
        "blizzard": True,
        "stamp": ("ВИРОК: 25 РОКІВ ГУЛАГУ • КОЛИМА", "SENTENCED: KOLYMA GULAG CAMP"),
        "stamp_time": 0.65,
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_theater_national_dress_ensemble.jpg",
        "kicker": "UNDERGROUND SPEAKEASY DEFIANCE • +20% NKVD SUSPICION RISK",
        "uk": "РИЗИКНИ СВОБОДОЮ ЗАРАДИ ГІДНОСТІ: НІЧ СТРОЇВ",
        "en": "DARE +20% NKVD SUSPICION FOR FORBIDDEN HERITAGE NIGHT",
        "sub": "Підпільний нуар-бар Клави за залізними дверима • Заборонені вишиванки й музика",
        "zoom": (1.01, 1.11),
        "pan": (-0.015, -0.015),
        "stamp": ("ПІДПІЛЛЯ • +20% ПІДОЗРА НКВС", "BANNED HERITAGE • +20% RISK"),
        "stamp_time": 0.85,
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_krutov_noir.jpg",
        "kicker": "1775 COSSACK CATACOMBS • WINTER NOIR DETECTIVE ARC",
        "uk": "ТАЄМНА КЛЯТВА В КРИПТІ 1775 РОКУ ТА ПОЛЮВАННЯ НА «СОВУ»",
        "en": "SEAL SECRET PACTS IN THE CRYPT & UNMASK THE MOLE",
        "sub": "Збери таємні докази, переграй Луб'янку й врятуй зламаного інформатора від страху",
        "zoom": (1.11, 1.02),
        "pan": (0.0, 0.015),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_christmas.jpg",
        "kicker": "FRAGILE SANCTUARY • HUMAN DIGNITY AGAINST TOTAL TERROR",
        "uk": "БО ТЕПЛО СЕРДЕЦЬ ЗА ЗАЧИНЕНИМИ ДВЕРИМА — ЦЕ СПРОТИВ",
        "en": "WHEN TERROR RULES OUTSIDE, SHARED WARMTH IS REBELLION",
        "sub": "Таємний Святвечір при свічках, «Щедрик», вірні друзі та незламна пам'ять",
        "zoom": (1.09, 1.01),
        "pan": (-0.02, 0.01),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_kupala.jpg",
        "kicker": "8 DEEP ROMANCE ROUTES • 12 ENDINGS • ~555,000 WORDS",
        "uk": "ВРЯТУЙ КОХАННЯ ВІД ТАБОРІВ ДО ВОГНИЩ ІВАНА КУПАЛА",
        "en": "PROTECT 8 HEARTS THROUGH THE ABYSS TO 12 ENDINGS",
        "sub": "Пройди всі 28 тижнів без жодного провалу — до зухвалої втечі, волі або тріумфу!",
        "zoom": (1.01, 1.12),
        "pan": (0.0, -0.02),
    },
    {
        "img": f"{ROOT}/android-release/store-assets/play-phone-screenshot-1-portal.png",
        "kicker": "STEAM (PC / STEAM DECK) • GOOGLE PLAY (ANDROID) • WEB",
        "uk": "OBJECT-404: ЗИМА ТЕПЛИХ СЕРДЕЦЬ — ЗВАЖУЙ КОЖНЕ СЛОВО",
        "en": "OBJECT-404: WINTER OF WARM HEARTS — OUTWIT THE GULAG",
        "sub": "Високі ставки, шпигунський нуар, гумор і кохання • Українська та English • Грайте зараз!",
        "zoom": (1.00, 1.06),
        "pan": (0.0, 0.0),
    },
]


def generate_sfx_wav(wav_path: str, total_sec: float, stride: float):
    """Synthesize dramatic stamp/iron-door slams, heartbeat pulses & Geiger ticks."""
    sr = 44100
    n_samples = int(round(total_sec * sr))
    buf = [0.0] * n_samples
    rng = random.Random(1943)

    def add_slam(t_sec: float, intensity: float = 1.0, metallic: bool = False):
        start = int(t_sec * sr)
        dur = int(0.48 * sr)
        for i in range(dur):
            idx = start + i
            if 0 <= idx < n_samples:
                dt = i / sr
                # Deep sub-bass thump + sharp desk/iron transient
                sub = math.sin(math.tau * (78.0 * math.exp(-dt * 7.5)) * dt) * math.exp(-dt * 9.0)
                crack = (rng.uniform(-1.0, 1.0)) * math.exp(-dt * 42.0) * 0.75
                clang = (
                    (
                        0.45 * math.sin(math.tau * 312.0 * dt)
                        + 0.35 * math.sin(math.tau * 587.0 * dt)
                        + 0.25 * math.sin(math.tau * 934.0 * dt)
                    )
                    * math.exp(-dt * 11.0)
                    if metallic
                    else 0.0
                )
                buf[idx] += intensity * (0.72 * sub + 0.55 * crack + 0.45 * clang)

    def add_geiger_click(t_sec: float, amp: float = 0.24):
        start = int(t_sec * sr)
        dur = int(0.008 * sr)
        for i in range(dur):
            idx = start + i
            if 0 <= idx < n_samples:
                dt = i / sr
                buf[idx] += amp * rng.uniform(-1.0, 1.0) * math.exp(-dt * 450.0)

    for s_idx, sl in enumerate(SLIDES):
        t0 = s_idx * stride
        if "stamp" in sl:
            st_t = t0 + sl.get("stamp_time", 0.8)
            is_gulag = s_idx in (5, 6)
            add_slam(st_t, intensity=0.95 if is_gulag else 0.78, metallic=is_gulag)

        # Geiger & wiretap tension clicks during high-suspicion sequence (slides 2..6)
        if "susp" in sl:
            s_lo, s_hi = sl["susp"]
            avg_s = 0.5 * (s_lo + s_hi)
            clicks = int(4 + (avg_s / 100.0) * 22)
            for _ in range(clicks):
                ct = t0 + rng.uniform(0.15, CLIP_SEC - 0.3)
                add_geiger_click(ct, amp=0.14 + 0.16 * (avg_s / 100.0))

        # Redaction bar typewriter strikes on slide 2 (censor_dossier)
        if sl.get("censor_dossier"):
            for r_i in range(4):
                add_slam(t0 + 0.55 + r_i * 0.72, intensity=0.38, metallic=False)

    with wave.open(wav_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        raw = bytearray()
        for v in buf:
            clamped = max(-0.96, min(0.96, v))
            s16 = int(clamped * 32767.0)
            raw += struct.pack("<hh", s16, s16)
        wf.writeframes(raw)


def load_cover_canvas(path: str, target_w: int = 2304, target_h: int = 1296) -> Image.Image:
    im = Image.open(path).convert("RGB")
    iw, ih = im.size
    scale = max(target_w / iw, target_h / ih)
    nw, nh = int(round(iw * scale)), int(round(ih * scale))
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - target_w) // 2
    top = (nh - target_h) // 2
    im = im.crop((left, top, left + target_w, top + target_h))
    return ImageEnhance.Contrast(im).enhance(1.06)


def build_vignette_and_plate(slide: dict, fonts: dict) -> Image.Image:
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    is_danger = slide.get("red_alarm", 0) > 0 or (slide.get("susp", (0, 0))[1] >= 70)

    # Top subtle cinematic bar & bottom gradient shadow
    for y in range(118):
        alpha = int(150 * (1.0 - y / 118.0))
        draw.line([(0, y), (W, y)], fill=(12 if is_danger else 8, 8, 14, alpha))
    for y in range(H - 335, H):
        t = (y - (H - 335)) / 335.0
        alpha = int(232 * (t ** 1.3))
        draw.line([(0, y), (W, y)], fill=(10, 8, 14, alpha))

    # Top-left classified stamp pill
    kicker_border = (235, 68, 78, 220) if is_danger else (216, 178, 110, 195)
    kicker_txt_col = (255, 150, 156, 255) if is_danger else (56, 217, 245, 255)
    kw = min(1040, max(560, 74 + len(slide["kicker"]) * 12))
    draw.rounded_rectangle(
        [(48, 32), (48 + kw, 74)],
        radius=8,
        fill=(20, 14, 22, 218) if is_danger else (16, 16, 26, 210),
        outline=kicker_border,
        width=2,
    )
    draw.text((66, 43), slide["kicker"], font=fonts["kicker"], fill=kicker_txt_col)

    # Lower-third noir dossier title card
    card_x1, card_y1, card_x2, card_y2 = 64, H - 238, W - 64, H - 42
    card_outline = (235, 68, 78, 235) if is_danger else (216, 178, 110, 218)
    draw.rounded_rectangle(
        [(card_x1, card_y1), (card_x2, card_y2)],
        radius=14,
        fill=(18, 12, 20, 226) if is_danger else (16, 14, 24, 220),
        outline=card_outline,
        width=2,
    )
    draw.rounded_rectangle(
        [(card_x1 + 16, card_y1 + 18), (card_x1 + 25, card_y2 - 18)],
        radius=4,
        fill=(235, 52, 62, 255),
    )

    tx = card_x1 + 44
    uk_col = (255, 196, 188, 255) if slide.get("red_alarm", 0) >= 0.9 else (255, 224, 150, 255)
    draw.text((tx, card_y1 + 20), slide["uk"], font=fonts["uk"], fill=uk_col)
    draw.text((tx, card_y1 + 78), slide["en"], font=fonts["en"], fill=(246, 242, 235, 255))
    draw.line([(tx, card_y1 + 128), (card_x2 - 40, card_y1 + 128)], fill=(216, 178, 110, 115), width=1)
    draw.text((tx, card_y1 + 142), slide["sub"], font=fonts["sub"], fill=(198, 218, 232, 248))

    return overlay


def draw_suspicion_hud(img: Image.Image, susp_val: float, t_global: float, fonts: dict):
    """Draw animated high-stakes NKVD Suspicion gauge in top-right corner."""
    draw = ImageDraw.Draw(img, "RGBA")
    pct = int(round(max(0.0, min(100.0, susp_val))))
    bx1, by1, bx2, by2 = W - 624, 30, W - 48, 108

    is_crit = pct >= 85
    is_warn = pct >= 58
    pulse = 0.5 + 0.5 * math.sin(t_global * 11.0) if is_warn else 0.0

    border_col = (
        (255, int(60 + 70 * pulse), int(65 + 50 * pulse), 245)
        if is_crit
        else (255, 154, 62, 230)
        if is_warn
        else (216, 178, 110, 200)
    )
    bg_col = (34, 10, 16, 228) if is_crit else (18, 15, 24, 215)
    draw.rounded_rectangle([(bx1, by1), (bx2, by2)], radius=10, fill=bg_col, outline=border_col, width=2)

    status_lbl = (
        "[ГУЛАГ • KOLYMA!]"
        if pct >= 100
        else "[ДОПИТ СТ. 58!]"
        if pct >= 80
        else "[СТЕЖЕННЯ / WATCHED]"
        if pct >= 55
        else "[ПІД НАГЛЯДОМ]"
    )
    lbl = f"ПІДОЗРА НКВС / SUSPICION: {pct}%"
    txt_col = (255, 112, 118, 255) if is_crit else (255, 212, 130, 255)
    draw.text((bx1 + 18, by1 + 11), lbl, font=fonts["hud"], fill=txt_col)
    st_w = draw.textlength(status_lbl, font=fonts["hud_sm"])
    draw.text((bx2 - 18 - st_w, by1 + 13), status_lbl, font=fonts["hud_sm"], fill=(255, 185, 185, 255) if is_warn else (180, 220, 235, 235))

    # Progress bar track
    bar_x1, bar_y1, bar_x2, bar_y2 = bx1 + 18, by1 + 48, bx2 - 18, by1 + 66
    draw.rounded_rectangle([(bar_x1, bar_y1), (bar_x2, bar_y2)], radius=6, fill=(8, 8, 12, 230), outline=(90, 80, 95, 160), width=1)
    fill_w = int((bar_x2 - bar_x1) * (pct / 100.0))
    if fill_w > 4:
        fill_col = (238, 42, 54, 255) if is_crit else (240, 132, 42, 255) if is_warn else (56, 205, 235, 245)
        draw.rounded_rectangle([(bar_x1, bar_y1), (bar_x1 + fill_w, bar_y2)], radius=6, fill=fill_col)


def draw_censorship_intercept(img: Image.Image, local_t: float, fonts: dict):
    """Draw intercepted dissident transcript with black Glavlit censorship bars slashing across forbidden lines."""
    draw = ImageDraw.Draw(img, "RGBA")
    cx1, cy1, cx2, cy2 = 64, 112, 880, 442
    draw.rounded_rectangle(
        [(cx1, cy1), (cx2, cy2)],
        radius=10,
        fill=(236, 226, 204, 236),
        outline=(140, 40, 40, 230),
        width=3,
    )
    draw.rectangle([(cx1, cy1), (cx2, cy1 + 42)], fill=(42, 18, 22, 245))
    draw.text(
        (cx1 + 18, cy1 + 10),
        "ПЕРЕХОПЛЕННЯ ЦЕНЗУРИ №0404 • INTERCEPTED DOSSIER",
        font=fonts["hud"],
        fill=(255, 208, 122, 255),
    )

    lines = [
        ("1. Поезія будинку «Слово» — Розстріляне відродження (1937)", 0.45),
        ("2. Правда про Голодомор 1932–33 та блокаду Києва", 1.15),
        ("3. Радіоперехоплення 1942: Voice of America & BBC London", 1.85),
        ("4. Таємний ключ «Бімби-1» — не дати Москві ядерну зброю", 2.55),
    ]
    for idx, (txt, redact_start) in enumerate(lines):
        ly = cy1 + 64 + idx * 64
        draw.text((cx1 + 22, ly), txt, font=fonts["dossier"], fill=(28, 24, 24, 245))
        if local_t >= redact_start:
            prog = min(1.0, (local_t - redact_start) / 0.28)
            rx1 = cx1 + 46
            rx2 = rx1 + int(744 * prog)
            draw.rectangle([(rx1, ly - 3), (rx2, ly + 31)], fill=(12, 11, 14, 250))
            if prog >= 0.95:
                draw.text((rx1 + 14, ly + 1), "[ВИЛУЧЕНО ЦЕНЗУРОЮ НКВС / REDACTED]", font=fonts["hud_sm"], fill=(238, 72, 78, 245))


def draw_rubber_stamp(img: Image.Image, stamp_tuple: tuple, dt_since_slam: float, fonts: dict):
    """Draw tilted crimson Soviet NKVD rubber stamp with slam scale-in."""
    if dt_since_slam < 0:
        return img
    uk_txt, en_txt = stamp_tuple
    scale = 1.0 + 0.42 * math.exp(-dt_since_slam * 16.0)
    alpha = int(min(242, 242 * min(1.0, dt_since_slam / 0.08)))

    sw, sh = 720, 146
    stamp_layer = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stamp_layer)
    col = (225, 36, 46, alpha)
    fill_bg = (30, 8, 12, int(alpha * 0.78))
    sd.rounded_rectangle([(6, 6), (sw - 6, sh - 6)], radius=10, fill=fill_bg, outline=col, width=5)
    sd.rounded_rectangle([(16, 16), (sw - 16, sh - 16)], radius=6, outline=col, width=2)
    sd.text((34, 26), uk_txt, font=fonts["stamp_uk"], fill=(255, 92, 98, alpha))
    sd.text((36, 82), en_txt, font=fonts["stamp_en"], fill=(255, 216, 210, alpha))

    if abs(scale - 1.0) > 0.01:
        nw, nh = int(sw * scale), int(sh * scale)
        stamp_layer = stamp_layer.resize((nw, nh), Image.Resampling.BILINEAR)

    rotated = stamp_layer.rotate(7.5, expand=True, resample=Image.Resampling.BICUBIC)
    px = W - rotated.width - 78
    py = H - 238 - rotated.height - 22
    out = img.copy()
    out.alpha_composite(rotated, (max(20, px), max(112, py)))
    return out


def render_slide_frame(canvas: Image.Image, slide: dict, t_norm: float, shake_px: tuple = (0.0, 0.0)) -> Image.Image:
    ease = 0.5 - 0.5 * math.cos(math.pi * max(0.0, min(1.0, t_norm)))
    z0, z1 = slide["zoom"]
    zoom = z0 + (z1 - z0) * ease
    px, py = slide["pan"]
    shift_x = px * ease
    shift_y = py * ease

    cw, ch = canvas.size
    crop_w = cw / zoom
    crop_h = ch / zoom
    cx = cw * (0.5 + shift_x) + shake_px[0]
    cy = ch * (0.5 + shift_y) + shake_px[1]
    x1 = max(0.0, min(cw - crop_w, cx - crop_w / 2.0))
    y1 = max(0.0, min(ch - crop_h, cy - crop_h / 2.0))
    return canvas.crop((x1, y1, x1 + crop_w, y1 + crop_h)).resize((W, H), Image.Resampling.BILINEAR)


def compose_single_slide(prepared_item: dict, local_t: float, global_t: float, fonts: dict, rng_shake: random.Random) -> Image.Image:
    sl = prepared_item["meta"]
    p_norm = min(1.0, max(0.0, local_t / CLIP_SEC))

    # Camera shake when rubber stamp slams or at 100% Gulag alarm
    shake_x, shake_y = 0.0, 0.0
    if "stamp" in sl:
        dt_s = local_t - sl.get("stamp_time", 0.8)
        if 0.0 <= dt_s < 0.32:
            mag = 22.0 * math.exp(-dt_s * 12.0)
            shake_x = math.sin(dt_s * 95.0) * mag
            shake_y = math.cos(dt_s * 110.0) * mag
    if sl.get("red_alarm", 0) >= 0.9:
        shake_x += rng_shake.uniform(-2.2, 2.2)
        shake_y += rng_shake.uniform(-2.2, 2.2)

    img = render_slide_frame(prepared_item["canvas"], sl, p_norm, (shake_x, shake_y)).convert("RGBA")

    # Pulsing red NKVD emergency border glow on interrogation & Gulag shots
    alarm_lvl = sl.get("red_alarm", 0.0)
    if alarm_lvl > 0:
        pulse = 0.45 + 0.55 * (0.5 + 0.5 * math.sin(global_t * 8.5))
        al = int(115 * alarm_lvl * pulse)
        adraw = ImageDraw.Draw(img, "RGBA")
        adraw.rectangle([(0, 0), (W - 1, H - 1)], outline=(235, 28, 38, min(240, al * 2)), width=10)
        adraw.rectangle([(10, 10), (W - 11, H - 11)], outline=(235, 28, 38, al), width=14)

    # Censorship dossier overlay
    if sl.get("censor_dossier"):
        draw_censorship_intercept(img, local_t, fonts)

    # Live climbing NKVD Suspicion HUD meter
    if "susp" in sl:
        s0, s1 = sl["susp"]
        cur_s = s0 + (s1 - s0) * min(1.0, local_t / (CLIP_SEC * 0.78))
        draw_suspicion_hud(img, cur_s, global_t, fonts)

    # Rubber stamp slam
    if "stamp" in sl:
        dt_s = local_t - sl.get("stamp_time", 0.8)
        if dt_s >= 0:
            img = draw_rubber_stamp(img, sl["stamp"], dt_s, fonts)

    # Title card plate
    plate_alpha = 1.0
    if local_t < 0.35:
        plate_alpha = local_t / 0.35
    elif local_t > CLIP_SEC - XFADE_SEC - 0.22:
        plate_alpha = max(0.0, (CLIP_SEC - XFADE_SEC - local_t) / 0.22)

    if plate_alpha >= 0.99:
        img = Image.alpha_composite(img, prepared_item["plate"])
    elif plate_alpha > 0.02:
        fp = prepared_item["plate"].copy()
        fp.putalpha(fp.getchannel("A").point(lambda p: int(p * plate_alpha)))
        img = Image.alpha_composite(img, fp)

    return img


def main():
    os.makedirs(os.path.dirname(OUT_ANDROID), exist_ok=True)
    os.makedirs(os.path.dirname(OUT_STEAM), exist_ok=True)

    fonts = {
        "kicker": ImageFont.truetype(FONT_MONO, 19),
        "uk": ImageFont.truetype(FONT_SERIF_BOLD, 37),
        "en": ImageFont.truetype(FONT_SANS_BOLD, 28),
        "sub": ImageFont.truetype(FONT_SANS_MED, 22),
        "hud": ImageFont.truetype(FONT_MONO_BOLD, 21),
        "hud_sm": ImageFont.truetype(FONT_MONO, 16),
        "dossier": ImageFont.truetype(FONT_SANS_BOLD, 21),
        "stamp_uk": ImageFont.truetype(FONT_SANS_BOLD, 36),
        "stamp_en": ImageFont.truetype(FONT_MONO_BOLD, 25),
    }

    print("[TRAILER] Preloading 12 high-stakes artwork slides & bilingual noir plates...")
    prepared = []
    for sl in SLIDES:
        prepared.append(
            {
                "meta": sl,
                "canvas": load_cover_canvas(sl["img"]),
                "plate": build_vignette_and_plate(sl, fonts),
            }
        )

    n_slides = len(prepared)
    stride = CLIP_SEC - XFADE_SEC
    total_sec = n_slides * CLIP_SEC - (n_slides - 1) * XFADE_SEC
    total_frames = int(round(total_sec * FPS))

    sfx_fd, sfx_wav = tempfile.mkstemp(suffix="_trailer_sfx.wav")
    os.close(sfx_fd)
    try:
        print("[TRAILER] Synthesizing NKVD stamp slams, iron-bar impacts & Geiger counter SFX...")
        generate_sfx_wav(sfx_wav, total_sec + 1.0, stride)

        print(f"[TRAILER] Streaming {total_frames} frames ({total_sec:.2f}s @ {FPS}fps) to ffmpeg...")
        rng = random.Random(404)
        rng_shake = random.Random(5810)
        particles = [
            {
                "x": rng.uniform(0, W),
                "y": rng.uniform(0, H),
                "r": rng.uniform(1.6, 3.8),
                "vx": rng.uniform(-22.0, 26.0),
                "vy": rng.uniform(-44.0, -16.0),
                "phase": rng.uniform(0, math.tau),
                "kind": i % 3,
            }
            for i in range(48)
        ]

        fade_out_start = max(0.0, total_sec - 2.6)
        filter_complex = (
            f"[1:a]atrim=0:{total_sec:.2f},volume=0.88[mus];"
            f"[2:a]atrim=0:{total_sec:.2f},volume=0.95[sfx];"
            f"[mus][sfx]amix=inputs=2:duration=first:dropout_transition=0,"
            f"afade=t=in:st=0:d=1.0,afade=t=out:st={fade_out_start:.2f}:d=2.5[aout]"
        )

        cmd = [
            "ffmpeg",
            "-y",
            "-f",
            "rawvideo",
            "-vcodec",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{W}x{H}",
            "-r",
            str(FPS),
            "-i",
            "-",
            "-i",
            MUSIC_PATH,
            "-i",
            sfx_wav,
            "-filter_complex",
            filter_complex,
            "-map",
            "0:v",
            "-map",
            "[aout]",
            "-t",
            f"{total_sec:.2f}",
            "-c:v",
            "libx264",
            "-preset",
            "medium",
            "-crf",
            "21",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "+faststart",
            OUT_ANDROID,
        ]

        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        assert proc.stdin is not None

        for f_idx in range(total_frames):
            t = f_idx / FPS
            idx = min(n_slides - 1, int(t // stride))
            local_t = t - idx * stride

            base_img = compose_single_slide(prepared[idx], local_t, t, fonts, rng_shake)

            if idx < n_slides - 1 and local_t > stride:
                xf = min(1.0, max(0.0, (local_t - stride) / XFADE_SEC))
                next_img = compose_single_slide(prepared[idx + 1], local_t - stride, t, fonts, rng_shake)
                base_img = Image.blend(base_img, next_img, xf)

            # Atmospheric particles (driving Siberian blizzard streaks on Gulag shot, embers/Cherenkov elsewhere)
            is_blizzard = prepared[idx]["meta"].get("blizzard", False)
            p_draw = ImageDraw.Draw(base_img, "RGBA")
            for pt in particles:
                if is_blizzard:
                    bx = (pt["x"] - 360.0 * t) % W
                    by = (pt["y"] + 210.0 * t) % H
                    p_draw.line([(bx, by), (bx + 22, by - 11)], fill=(225, 240, 255, 165), width=2)
                else:
                    ex = (pt["x"] + pt["vx"] * t + math.sin(t * 2.1 + pt["phase"]) * 18.0) % W
                    ey = (pt["y"] + pt["vy"] * t) % H
                    pulse = 0.55 + 0.45 * math.sin(t * 3.4 + pt["phase"])
                    al = int(135 * pulse)
                    r = pt["r"]
                    col = (
                        (245, 68, 78, al)
                        if prepared[idx]["meta"].get("red_alarm", 0) > 0 and pt["kind"] == 0
                        else (56, 217, 245, al)
                        if pt["kind"] == 1
                        else (255, 205, 112, al)
                    )
                    p_draw.ellipse([(ex - r, ey - r), (ex + r, ey + r)], fill=col)

            rgb = base_img.convert("RGB")
            if t < 0.65:
                rgb = ImageEnhance.Brightness(rgb).enhance(t / 0.65)
            elif t > total_sec - 1.1:
                rgb = ImageEnhance.Brightness(rgb).enhance(max(0.0, (total_sec - t) / 1.1))

            proc.stdin.write(rgb.tobytes())

        proc.stdin.close()
        stderr_bytes = proc.stderr.read() if proc.stderr else b""
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"ffmpeg exited with {ret}:\n{stderr_bytes.decode('utf-8', 'replace')}")

        shutil.copy2(OUT_ANDROID, OUT_STEAM)
        size_mb = os.path.getsize(OUT_ANDROID) / (1024 * 1024)
        print(f"✓ Rendered High-Stakes 1080p30 Trailer: {OUT_ANDROID} ({size_mb:.2f} MB)")
        print(f"✓ Copied to Steam release:              {OUT_STEAM}")
    finally:
        if os.path.exists(sfx_wav):
            os.remove(sfx_wav)


if __name__ == "__main__":
    main()
