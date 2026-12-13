#!/usr/bin/env python3
"""
Render official 52-second 1920x1080 30fps H.264+AAC Gameplay & Story Trailer
for OBJECT-404: Winter of Warm Hearts / Зима теплих сердець.
"""
import math
import os
import random
import shutil
import subprocess
from PIL import Image, ImageDraw, ImageEnhance, ImageFont

W, H = 1920, 1080
FPS = 30
CLIP_SEC = 5.2
XFADE_SEC = 0.65

ROOT = "/home/olehs/Documents/GAMEDEV"
MUSIC_PATH = f"{ROOT}/sharashka-noir/assets/music/cossack_march.mp3"
OUT_ANDROID = f"{ROOT}/android-release/store-assets/OBJECT-404-Official-Trailer-1080p.mp4"
OUT_STEAM = f"{ROOT}/steam-release/OBJECT-404-Official-Trailer-1080p.mp4"

FONT_SERIF_BOLD = "/usr/share/fonts/noto/NotoSerif-Bold.ttf"
FONT_SANS_BOLD = "/usr/share/fonts/TTF/FiraSans-Bold.ttf"
FONT_SANS_MED = "/usr/share/fonts/TTF/FiraSans-Medium.ttf"
FONT_MONO = "/usr/share/fonts/TTF/MesloLGLNerdFontMono-Regular.ttf"

SLIDES = [
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cover_art.jpg",
        "kicker": "OBJECT-404 • URAL MONASTERY SHARASHKA • 1943–1944",
        "uk": "МОЯ ЯДЕРНА БІМБА: ЗИМА ТЕПЛИХ СЕРДЕЦЬ",
        "en": "OBJECT-404: WINTER OF WARM HEARTS — DIRECTOR'S CUT",
        "sub": "Історична візуальна новела про гідність, гумор і кохання • Bilingual UK / EN Visual Novel",
        "zoom": (1.02, 1.12),
        "pan": (0.0, -0.02),
    },
    {
        "img": f"{ROOT}/android-release/store-assets/play-phone-screenshot-2-ingame.png",
        "kicker": "28 FOUR-SEASON WEEKS • 904 SCENES • ~555,000 BILINGUAL WORDS",
        "uk": "ТРИМАЙТЕ «БІМБУ-1» НА 99% ГОТОВНОСТІ",
        "en": "HOLD REACTOR BIMBA-1 AT 99% TO SAVE YOUR FRIENDS",
        "sub": "10–15+ годин сюжету • Живі емоції персонажів • Interactive Lab Drills & Choices",
        "zoom": (1.00, 1.07),
        "pan": (0.01, 0.0),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_christmas.jpg",
        "kicker": "DECEMBER 1943 • SECRET CANDLELIGHT & SHCHEDRYK",
        "uk": "ТЕПЛО ТА ГІДНІСТЬ СЕРЕД ДОВГОЇ ЗИМИ",
        "en": "HUMAN WARMTH & SHARED DIGNITY AGAINST THE FROST",
        "sub": "Таємний Святвечір із кутею, Масниця, українські страви й пам'ять • Seasonal Festivals",
        "zoom": (1.10, 1.01),
        "pan": (-0.02, 0.01),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_krutov_showdown.jpg",
        "kicker": "LIBERTY VS. CONTROL • ARTICLE 58 NKVD SUSPICION",
        "uk": "СВОБОДА ПРОТИ КОНТРОЛЮ • ВІДСІЧ РЕВІЗОРАМ ІЗ МОСКВИ",
        "en": "DEFY ACADEMICIAN KRUTOV — WATCH EVERY WORD YOU SPEAK",
        "sub": "Кожен вибір змінює світогляд і підозру НКВС • Avoid the 2:00 AM Cellar Interrogation",
        "zoom": (1.02, 1.13),
        "pan": (0.02, -0.01),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_theater_national_dress_ensemble.jpg",
        "kicker": "23 UKRAINIAN, CARPATHIAN, CLASSICAL & YAREMCHUK TRACKS",
        "uk": "ПІДПІЛЬНИЙ НУАР-БАР: НІЧ ЗАБОРОНЕНИХ СТРОЇВ",
        "en": "THE VELVET SPEAKEASY: NIGHT OF FORBIDDEN HERITAGE",
        "sub": "Музика Лисенка, Леонтовича, Скорика та Яремчука • Bone-Music Jazz & Shortwave Radio",
        "zoom": (1.01, 1.11),
        "pan": (-0.015, -0.015),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_catacombs_ghost.jpg",
        "kicker": "WINTER NOIR DETECTIVE ARC • ILLUSTRATED SAMIZDAT WIKI",
        "uk": "ТАЄМНИЦЯ ШПИГУНА «СОВИ» ТА КОЗАЦЬКА КРИПТА 1775 РОКУ",
        "en": "UNMASK THE MOLE 'SOVA' & EXPLORE THE 1775 CATACOMBS",
        "sub": "22 ілюстровані історичні довідки в Самвидав-кодексі • Western Academic Consensus Wiki",
        "zoom": (1.12, 1.02),
        "pan": (0.0, 0.02),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/bg/overworld_map_spring.jpg",
        "kicker": "23 INTERACTIVE PINS • 11 SUNDAY TOWN VENUES • 14 SATURDAY QUESTS",
        "uk": "ІНТЕРАКТИВНА КАРТА МОНАСТИРЯ ТА ЗАРІЧНОГО-404",
        "en": "EXPLORE ST. NICHOLAS MONASTERY, ZARECHNY-404 & RIVER",
        "sub": "Кафе «Морозиво», Кедрова баня, Трамвай №4, Фотоательє та Калиновий берег",
        "zoom": (1.02, 1.12),
        "pan": (0.02, 0.01),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_river_swim_ensemble.jpg",
        "kicker": "8 FULL ROMANCE ROUTES • INTERCONNECTED ENSEMBLE STORIES",
        "uk": "ВЕСНЯНИЙ ПОХІД В УРАЛ ТА ЛІТНЯ РІЧКА ЧУСОВА",
        "en": "8 DEEP ROMANCE ROUTES & INTERCONNECTED ENSEMBLE FATES",
        "sub": "Валерія • Софія • Дар'я • Марта • Клава • Ніно • Аспірант Гена • Д-р Раджеш",
        "zoom": (1.09, 1.01),
        "pan": (-0.02, 0.0),
    },
    {
        "img": f"{ROOT}/sharashka-noir/assets/cg/cg_kupala.jpg",
        "kicker": "MIDSUMMER BONFIRES & FERN BLOSSOM • 16 ACHIEVEMENTS",
        "uk": "НІЧ НА ІВАНА КУПАЛА • 12 НЕЗАЛЕЖНИХ ФІНАЛІВ",
        "en": "MIDSUMMER IVANA KUPALA FINALE • 12 DISTINCT ENDINGS",
        "sub": "Сезонні контрольні точки та дерево хроніки для легкого відкриття всіх гілок",
        "zoom": (1.01, 1.12),
        "pan": (0.0, -0.02),
    },
    {
        "img": f"{ROOT}/android-release/store-assets/play-phone-screenshot-1-portal.png",
        "kicker": "STEAM (PC / STEAM DECK) • GOOGLE PLAY (ANDROID) • WEB",
        "uk": "OBJECT-404: ЗИМА ТЕПЛИХ СЕРДЕЦЬ — ГРАЙТЕ ВЖЕ ЗАРАЗ",
        "en": "OBJECT-404: WINTER OF WARM HEARTS — PLAY NOW",
        "sub": "Повна українська та англійська локалізація • 100% Offline Playable • Cloud Save Ready",
        "zoom": (1.00, 1.06),
        "pan": (0.0, 0.0),
    },
]


def load_cover_canvas(path: str, target_w: int = 2304, target_h: int = 1296) -> Image.Image:
    im = Image.open(path).convert("RGB")
    iw, ih = im.size
    scale = max(target_w / iw, target_h / ih)
    nw, nh = int(round(iw * scale)), int(round(ih * scale))
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - target_w) // 2
    top = (nh - target_h) // 2
    im = im.crop((left, top, left + target_w, top + target_h))
    return ImageEnhance.Contrast(im).enhance(1.04)


def build_vignette_and_plate(slide: dict, fonts: dict) -> Image.Image:
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Top subtle cinematic bar & bottom gradient shadow
    for y in range(110):
        alpha = int(135 * (1.0 - y / 110.0))
        draw.line([(0, y), (W, y)], fill=(8, 9, 15, alpha))
    for y in range(H - 320, H):
        t = (y - (H - 320)) / 320.0
        alpha = int(225 * (t ** 1.35))
        draw.line([(0, y), (W, y)], fill=(8, 9, 15, alpha))

    # Top-left classified stamp pill
    draw.rounded_rectangle(
        [(48, 34), (820, 74)],
        radius=8,
        fill=(18, 16, 26, 205),
        outline=(216, 178, 110, 185),
        width=2,
    )
    draw.text((66, 44), slide["kicker"], font=fonts["kicker"], fill=(56, 217, 245, 255))

    # Lower-third noir dossier title card
    card_x1, card_y1, card_x2, card_y2 = 64, H - 238, W - 64, H - 44
    draw.rounded_rectangle(
        [(card_x1, card_y1), (card_x2, card_y2)],
        radius=14,
        fill=(16, 14, 24, 218),
        outline=(216, 178, 110, 215),
        width=2,
    )
    # Crimson & gold left accent bar
    draw.rounded_rectangle(
        [(card_x1 + 16, card_y1 + 18), (card_x1 + 24, card_y2 - 18)],
        radius=4,
        fill=(214, 54, 64, 245),
    )

    tx = card_x1 + 44
    draw.text((tx, card_y1 + 20), slide["uk"], font=fonts["uk"], fill=(255, 224, 150, 255))
    draw.text((tx, card_y1 + 78), slide["en"], font=fonts["en"], fill=(244, 240, 232, 255))
    draw.line([(tx, card_y1 + 128), (card_x2 - 40, card_y1 + 128)], fill=(216, 178, 110, 110), width=1)
    draw.text((tx, card_y1 + 142), slide["sub"], font=fonts["sub"], fill=(192, 214, 228, 245))

    return overlay


def render_slide_frame(canvas: Image.Image, slide: dict, t_norm: float) -> Image.Image:
    # Smooth cosine ease for Ken Burns zoom & pan
    ease = 0.5 - 0.5 * math.cos(math.pi * max(0.0, min(1.0, t_norm)))
    z0, z1 = slide["zoom"]
    zoom = z0 + (z1 - z0) * ease
    px, py = slide["pan"]
    shift_x = px * ease
    shift_y = py * ease

    cw, ch = canvas.size
    crop_w = cw / zoom
    crop_h = ch / zoom
    cx = cw * (0.5 + shift_x)
    cy = ch * (0.5 + shift_y)
    x1 = max(0.0, min(cw - crop_w, cx - crop_w / 2.0))
    y1 = max(0.0, min(ch - crop_h, cy - crop_h / 2.0))
    return canvas.crop((x1, y1, x1 + crop_w, y1 + crop_h)).resize((W, H), Image.Resampling.BILINEAR)


def main():
    os.makedirs(os.path.dirname(OUT_ANDROID), exist_ok=True)
    os.makedirs(os.path.dirname(OUT_STEAM), exist_ok=True)

    fonts = {
        "kicker": ImageFont.truetype(FONT_MONO, 19),
        "uk": ImageFont.truetype(FONT_SERIF_BOLD, 40),
        "en": ImageFont.truetype(FONT_SANS_BOLD, 30),
        "sub": ImageFont.truetype(FONT_SANS_MED, 23),
    }

    print("[TRAILER] Preloading 10 high-res artwork slides & bilingual title cards...")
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
    total_sec = n_slides * CLIP_SEC - (n_slides - 1) * XFADE_SEC
    total_frames = int(round(total_sec * FPS))
    print(f"[TRAILER] Streaming {total_frames} frames ({total_sec:.2f}s @ {FPS}fps) to ffmpeg...")

    rng = random.Random(404)
    embers = [
        {
            "x": rng.uniform(0, W),
            "y": rng.uniform(0, H),
            "r": rng.uniform(1.6, 3.8),
            "vx": rng.uniform(-18.0, 24.0),
            "vy": rng.uniform(-42.0, -16.0),
            "phase": rng.uniform(0, math.tau),
            "cyan": (i % 3 == 0),
        }
        for i in range(42)
    ]

    fade_out_start = max(0.0, total_sec - 2.6)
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
        "-t",
        f"{total_sec:.2f}",
        "-af",
        f"afade=t=in:st=0:d=1.2,afade=t=out:st={fade_out_start:.2f}:d=2.5",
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

    stride = CLIP_SEC - XFADE_SEC
    for f_idx in range(total_frames):
        t = f_idx / FPS

        # Determine primary slide & optional crossfade partner
        idx = min(n_slides - 1, int(t // stride))
        local_t = t - idx * stride
        p_norm = min(1.0, max(0.0, local_t / CLIP_SEC))

        base_img = render_slide_frame(prepared[idx]["canvas"], prepared[idx]["meta"], p_norm).convert("RGBA")
        plate_alpha = 1.0
        if local_t < 0.45:
            plate_alpha = local_t / 0.45
        elif local_t > CLIP_SEC - XFADE_SEC - 0.25 and idx < n_slides - 1:
            plate_alpha = max(0.0, (CLIP_SEC - XFADE_SEC - local_t) / 0.25)

        if plate_alpha >= 0.99:
            base_img = Image.alpha_composite(base_img, prepared[idx]["plate"])
        elif plate_alpha > 0.02:
            faded_plate = prepared[idx]["plate"].copy()
            a_chan = faded_plate.getchannel("A").point(lambda p: int(p * plate_alpha))
            faded_plate.putalpha(a_chan)
            base_img = Image.alpha_composite(base_img, faded_plate)

        # Crossfade into next slide during overlap window
        if idx < n_slides - 1 and local_t > stride:
            xf = min(1.0, max(0.0, (local_t - stride) / XFADE_SEC))
            next_t = local_t - stride
            next_norm = min(1.0, max(0.0, next_t / CLIP_SEC))
            next_img = render_slide_frame(prepared[idx + 1]["canvas"], prepared[idx + 1]["meta"], next_norm).convert("RGBA")
            n_plate_alpha = min(1.0, next_t / 0.45)
            if n_plate_alpha > 0.02:
                np = prepared[idx + 1]["plate"].copy()
                np.putalpha(np.getchannel("A").point(lambda p: int(p * n_plate_alpha)))
                next_img = Image.alpha_composite(next_img, np)
            base_img = Image.blend(base_img, next_img, xf)

        # Draw subtle floating golden embers & cyan Cherenkov sparks
        p_draw = ImageDraw.Draw(base_img, "RGBA")
        for em in embers:
            ex = (em["x"] + em["vx"] * t + math.sin(t * 2.1 + em["phase"]) * 18.0) % W
            ey = (em["y"] + em["vy"] * t) % H
            pulse = 0.55 + 0.45 * math.sin(t * 3.4 + em["phase"])
            al = int(135 * pulse)
            r = em["r"]
            col = (56, 217, 245, al) if em["cyan"] else (255, 205, 112, al)
            p_draw.ellipse([(ex - r, ey - r), (ex + r, ey + r)], fill=col)

        # Global fade-in from black (first 0.7s) & fade-out to black (last 1.1s)
        rgb = base_img.convert("RGB")
        if t < 0.7:
            rgb = ImageEnhance.Brightness(rgb).enhance(t / 0.7)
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
    print(f"✓ Rendered 1080p30 trailer: {OUT_ANDROID} ({size_mb:.2f} MB)")
    print(f"✓ Copied to Steam release:  {OUT_STEAM}")


if __name__ == "__main__":
    main()
