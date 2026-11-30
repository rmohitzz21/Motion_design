---
description: Sanatan Dharohar devotional 2D animation workflow — prompts, locked characters, style, camera, captions, copyright, ElevenLabs, render pipeline and upload plan
globs:
alwaysApply: true
---

# Sanatan Dharohar (सनातन धरोहर) — Video Production Memory

Channel: Hindu mythology 2D devotional animation for Instagram Reels, YouTube Shorts and YouTube (16:9).
Audience: Hindi-speaking, India. Tone: divine, respectful, cinematic — never comic, goofy or chibi.

---

## 1. Workflow (always in this order)

1. **Receive a reference clip** → use it ONLY for story order, locations and scene list. Never reuse its audio, frames, text, logos or watermark.
2. **Copyright check first.** Flag anything risky before building (another creator's voice/music, copied script, copied artwork).
3. **Write a fresh Hindi script** in our own words that follows the scene map (target 2:30–3:15) — only when going the ElevenLabs route (4A). In route 4B the reference narration is the script.
4. **Choose the audio (master clock):**
   - **A — ElevenLabs MP3 provided (preferred, copyright-safe):** use it (see §8).
   - **B — No ElevenLabs MP3 provided → use the reference video's original audio** (see §7b): extract it unchanged and build every scene to it.
   Whichever audio is used is the master clock — never cut, speed up, re-time or re-voice it. Total video length = that audio's length.
5. **Time the scenes** from the master audio: `ffmpeg silencedetect` for pauses + Whisper (sherpa-onnx `whisper-small`, language `hi`) per phrase. Cut shots on phrase breaks.
6. **Shot list**: 20–30 shots, each with ONE camera move (see §5) and the scene it belongs to.
7. **Build** with the engine (§10). Locked characters only (§3). New characters → make a character sheet first (§4).
8. **QA**: render test frames from every shot into contact sheets, check faces, crowns, weapons, captions, framing, character consistency. Fix, then full render.
9. **Deliver**: 9:16 Reel/Short MP4, 16:9 YouTube MP4, IG cover (1080×1920), YouTube thumbnail (1280×720), captions + title + description + tags (IG and YouTube), upload schedule.

---

## 2. Master prompt template (for external AI video tools)

When the user wants a prompt instead of a render, always write the **10/10 master version** with these sections, in this order:

1. **Intro** — "Turn this uploaded clip into a premium 2D devotional animation for our channel… use the uploaded clip ONLY as story reference; use the attached voiceover MP3 as master audio (do not change/cut/re-time). Total length = voiceover length."
2. **OUTPUT** — 9:16, 1080×1920, 24 fps; smooth, no flicker, no morphing faces, no style changes between shots.
3. **ART STYLE** — clean premium 2D vector illustration exactly like our character PNGs: bold dark navy outlines, smooth gradient fills, soft highlights, warm yellow divine glow outline around deities, detailed gold jewellery and fabric folds; every character in the same style ("one family"); backgrounds in the same style with parallax depth.
4. **COLOUR PALETTE** — per location (e.g. night: indigo-purple + warm diya orange; divine: white-gold light; battle: red-orange sky).
5. **CHARACTERS (keep identical in every shot)** — paste the locked descriptions from §3 verbatim, plus any new characters.
6. **SCENE-BY-SCENE MAP** — numbered scenes with timestamps matching the voiceover phrase breaks.
7. **CAMERA (strict)** — rules from §5.
8. **KEY-MOMENT CAPTIONS** — exact Hindi text per scene + styles from §6.
9. **VFX** — clean, max 2 layers at a time.
10. **PERFORMANCE AND MOTION** — nobody lip-syncs (narrator tells the story); constant subtle life (breathing, blinks, hair/cloth, cobra tongue, flickering lamps).
11. **TEXT AND BRANDING** — remove all original text, subtitles, watermarks, logos. Only our captions.
12. **DO NOT** list — no audio changes; no design changes to locked characters; no extreme close-ups; no cropped crowns/jata/feathers/weapons; no gore/blood; no sensual content; no misspelt Hindi; no realistic 3D/anime/mixed styles; no distorted hands or extra limbs.
13. **Closing line** — "Generate the full animation in one go. Do not create a separate character sheet or stop for approval."

Also give: fix-lines for common problems, an optional part split (Part 1/Part 2 with a cliff-hanger end card), a hook line for the first 2 seconds, and a suitable shlok (added in editing, kept clean in the video).

---

## 3. LOCKED CHARACTERS (never redesign — only refine)

### Shri Krishna ji (approved Nov 2026 — `assets/characters/Krishna_Character_Sheet.png`)
- Deep blue skin `#3460C0`; refined calm face — almond kajal eyes with warm brown irises, tapered brows, gentle smile, soft cheek blush.
- Curly black hair: spiral curls framing the forehead under the crown, curls past the ears, full curly mass to the shoulders.
- White-yellow U tilak with red centre line and dot.
- Tall gold mukut with leaf-shaped side ornaments, ruby centre, peacock feather.
- Gold drop earrings with ruby and pearl; gold choker + long gold chain; sacred thread; gold armlets with ruby.
- Long jasmine-and-red-rose garland to the thighs.
- Red kamarband with front flap and gold borders; yellow pitambar dhoti `#FFC93A` with red-and-gold hems; saffron uttariya `#F59A1A` draped over the forearms.
- Bansuri with red tassel in the left hand; golden glow outline.
- Poses: abhaya mudra (main), playing flute, relaxed with flute, namaste.

### Vishnu ji (derived from the Krishna rig)
- Same face, blue skin, curly hair, crown, garland, pitambar, red belt.
- NO peacock feather, NO flute. Glowing golden Sudarshan chakra spinning above the raised right hand.
- Shown seated (e.g. on Sheshnag) when resting — never reclining/sleeping.
- When receiving creation: soft four-armed golden glow behind (conch, chakra, gada, lotus), face/costume unchanged.

### Mahadev ji (approved Nov 2026 — `assets/characters/Mahadev_Character_Sheet.png`)
- Ash-blue skin `#6A82AA` with white bhasma stripes on arms and chest.
- White tripundra with glowing orange third eye `#FF8A1A`; calm-intense face, lowered lids, firm brows.
- Long black matted jata coiled into a high bun with rudraksha band, BRIGHT silver crescent moon, thin Ganga stream from the top; long matted locks to the shoulders.
- Large gold kundal hoop earrings.
- Green cobra `#4E9A34` coiled around the neck, hood rising over his left shoulder.
- Rudraksha malas + a long mala with small skulls; rudraksha bands on arms, wrists, ankles.
- Saffron sash `#F08A26` across the chest; red-gold belt; leopard-skin wrap `#D8A24A` (jagged hem + tail) over a saffron dhoti to mid-calf with red-gold hems; bare feet.
- Tall silver trishul with CLEARLY visible damru and red thread; golden glow outline.
- **2-arm Mahadev** (most stories): right hand abhaya, left holds trishul.
- **4-arm Mahakal** (Mahakal stories only): flame upper right, abhaya lower right, damru upper left, trishul lower left. Arms attach naturally at the shoulders.

### Hanuman ji
- CREAMY-IVORY fur with soft golden glow — NEVER brown, dark or grey. Lighter peach muzzle.
- Muscular divine vanara (never a cartoon monkey mascot); black hair in a top knot under a gold crown; long creamy tail.
- Red-saffron dhoti with gold border, sacred thread, rudraksha, gold armbands, large gold gada.
- Keep the existing channel design consistent; refine only.

### Ayyappa story cast (`assets/characters/Ayyappa_Characters_Sheet.png`)
- **Young Ayyappa**: warm golden skin, long curly black hair (no crown), red-orange dhoti, red sash, gold armbands, rudraksha, golden bell (mani) at the neck, golden spear.
- **Bal Ayyappa (~6)**: same face with bigger head proportion, small top knot, cream-gold dhoti, rudraksha, golden bell.
- **Mohini**: golden-fair skin, long flowing black hair, peach-pink saree with gold borders, gold jewellery and small crown, Vishnu ji's calm eyes. Divine and dignified, never sensual.
- **Brahma ji**: four faces (three visible), white beards, tall gold crowns, saffron-red robe, seated on a giant pink lotus, glowing blessing palm, Vedas in the other hand.
- **Mahishi**: buffalo head with large curved horns, dark blue-black skin, glowing red eyes, long black hair, FULL dark armour (fully covered) with gold trims, heavy spiked mace, red aura. Menacing, never gory or vulgar.
- **Devas**: gold crowns, white-and-gold dhotis, folded hands.
- **Murtis** (Sabarimala Ayyappa, Gopal ji, Mahakal mukhauta, Shivling): drawn with full reverence and NEVER animated.

---

## 4. New characters — always the same "perfected" way

Every new character gets an HD 2D character sheet before (or with) the video:
- refined detailed face (shaped eyes with lids/lashes, brows, nose highlight, lips, cheek shading), accurate anatomy and costume;
- golden glow outline (deities);
- multiple poses + a face close-up + a colour palette with hex codes;
- transparent-background PNG per pose (1080×1920).
Build new characters by reusing the rigs: Krishna rig (`krishnaHD` + `KOPT` + `reskin`) for male devas/heroes, `MOHINI` for female figures, `mahadevHD` for Shiva forms.

---

## 5. Camera rules (strict)

- Each shot uses ONE planned move: locked-off, slow push-in or pull-out (max 3–5% total scale), slow pan, or slow crane. Steady speed with ease-in/ease-out. No random zooms, speed ramps, spins.
- ≥40% of shots locked-off. Never chain zooms across cuts.
- Wide establishing shots for locations; low-angle hero shots for deities; high angle on frightened/defeated characters; ¾ angles for conversations.
- Tightest shot = medium (crown to mid-chest) with 8–10% headroom. NEVER crop the jata bun, crescent moon, crowns, peacock feather, horns, trishul tip, chakra or palki canopy. When unsure, frame wider.
- In shared shots Mahadev ji always LEFT, Vishnu/Krishna ji (or Mohini) always RIGHT.
- Parallax depth in every shot (sky, mid, foreground). Soft cross-dissolves of 6–8 frames between locations.
- Light camera shake ONLY on big impacts (wave, final strike).

---

## 6. Captions and text

- Only key-moment captions (and dialogue lines when requested) — never full narration subtitles.
- **Titles**: font "Yatra One", 96–120 px, gold `#F5C542`, 4 px dark outline (navy `#14183A` or brown `#3A1E06`), soft glow, subtle dark gradient band behind; upper third. Left-to-right reveal over 12 frames, hold ≥2 s, fade over 8 frames.
- **Second lines / captions**: "Mukta" weight 800, 56–70 px, white with 4–5 px black outline + soft shadow; key words in gold `#FFD866`.
- **Dialogue** (if used): speaker tag Mukta 600 40 px gold above the line; line in quotes; karaoke highlight (spoken word gold + scale 106%); chunk pop-in fade + scale 92→100% over 6 frames, fade-out 4 frames, synced within 2 frames.
- One caption at a time. Reels safe zone: below top 12%, above bottom 20%. Never cover faces, the murti, the Shivling or key props.
- Exact Hindi text only — no invented words, no broken Devanagari.

---

## 7. Copyright rules (every video)

- Audio: preferred = the user's ElevenLabs voiceover + royalty-free music (YouTube Audio Library). If no ElevenLabs MP3 is given, use the reference audio per §7b and warn the user once about the claim risk.
- Script: fresh words (stories are public; other creators' scripts are not).
- Visuals: our own designs; no frames, watermarks, logos or text from the source; never trace other artists' work (reference images = style guide only).
- ElevenLabs must be a paid plan (Starter+) for monetised use.
- Upload as Private → wait for YouTube "Checks" = "No issues found" → publish.

---

## 7b. Fallback: reference-video audio (when no ElevenLabs MP3 is given)

Use this automatically whenever the user has not supplied an ElevenLabs MP3.

1. **Extract unchanged:** `ffmpeg -i ref.mp4 -vn -c:a copy ref_audio.m4a` (or `-c:a aac -b:a 192k` if the codec can't be copied). Never trim, speed-change, pitch-shift, denoise or re-voice. Video length = audio length exactly.
2. **Analyse the reference** (internally, no approval stop):
   - shot cuts: `ffmpeg -i ref.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null -` → `pts_time` list;
   - pauses: `ffmpeg -i ref.mp4 -af silencedetect=n=-35dB:d=0.3 -f null -`;
   - words: `python3 tools/transcribe.py ref.mp4 "<boundaries>"` (Whisper, Hindi) → what is said in each phrase;
   - a contact sheet of the reference (`fps=N/duration,tile=9x5`) to see the story order and locations.
3. **Sync scenes perfectly:**
   - cut OUR shots on the reference's own cuts when they land on a phrase break; otherwise move the cut to the nearest pause (never mid-word);
   - each shot shows exactly what the narration is saying at that moment (name spoken → that character on screen; action described → that action happens on the line);
   - big beats (lightning, strike, transformation, reveal) land on the matching word or music hit, within 2 frames;
   - titles/captions appear when the name/phrase is first spoken; caption text = exactly the words heard (from the transcription), never invented.
4. **Visuals stay 100% ours:** our locked characters, our backgrounds and compositions; remove/never copy the reference's frames, subtitles, burned-in text, logos or watermark.
5. **Copyright warning (always tell the user once):** the reference audio belongs to another creator, so YouTube Content ID may claim, mute or block the video and it can't be monetised. Offer the ElevenLabs script as the safe alternative, but proceed with the reference audio as instructed.
6. Deliver as usual (9:16, 16:9, covers, captions, tags, schedule).

## 8. ElevenLabs voiceover setup

- Voice: **Viraj – Rich, Confident and Expressive** (channel voice). Alternative Voice Design prompt: "A deep, warm Indian male narrator in his 40s with a rich baritone voice. Calm, devotional and powerful, like a cinematic Hindu mythology storyteller. Clear, pure Hindi pronunciation with soft Sanskrit diction. Slow, dramatic pacing with emotional pauses — gentle and reverent on devotional lines, rising with intensity during battle moments, and soft and peaceful at the end. Studio quality, close-mic, no background noise."
- Model **Eleven v4**: Stability ~45%, Similarity ~75%, Clone strength default, Language = Hindi, Speed 0.9.
- v4 uses audio tags in square brackets, NOT `<break>` tags: `[calm, reverent]`, `[storytelling]`, `[serious]`, `[rising intensity]`, `[dramatically]`, `[soft, peaceful]`, `[short pause]`, `[long pause]`, plus "..." for small pauses. (Multilingual v2 uses `<break time="0.6s" />` instead.)
- Give the script as ONE block. Fiercer villain lines: regenerate alone with lower stability / higher style.

---

## 9. Social copy (give with every video)

- IG/FB caption: hook line + 3–5 story lines with emojis + moral line + CTA ("कमेंट में लिखें…") + "Follow for daily Sanatan stories 🙏" + ~25 hashtags (mix of deity, story, festival, broad reach, #sanatandharohar).
- YouTube: Hindi title with emoji + "| English keywords #shorts" (<100 chars); 3-paragraph Hindi description + 1 English paragraph + subscribe line + 6–8 hashtags; ~25 comma-separated tags.
- Hook text for the first 2 seconds.

---

## 10. Engine (this repo)

**Stack**: each frame is an SVG string built in JS → rendered in headless Chromium (Playwright) → JPEG frames piped to ffmpeg (libx264, CRF 17–18, veryfast, yuv420p, 24 fps) → voiceover muxed with `-shortest`.

**Files** (`engine/`):
- `lib.js` — utilities (`clamp/lerp/seg/ease/rng`, `limb`, `glow`, `particles`, `sparkle`, `petals`, `defs()` gradients, `faceHuman`, `hand`, `crownTall`, `garland`, `mala`). Global `T` = current time, `FPS = 24`.
- `chars_basic.js` — older simple figures (bearers, priests, devotees, palki helpers).
- `world.js` — skies, Ujjain city, Mahakal temple, river + diyas, yantra, chakra disc, palki, Gopal Mandir, fireworks, lotus seat.
- `krishna.js` — HD Krishna rig `krishnaHD(t,{pose,look,smile})`, poses `abhaya|flute|relaxed|namaste`; `kdefs()`; `KOPT` options: `feather, flute, chakra, spear, crown, topknot, garland, shawl, tilak, headScale, extraChest`. Run `tools/patch_krishna.py` once if `KOPT` is missing.
- `headK.js` — curly-hair head used by the patch.
- `mahadev.js` — `mahadevHD(t,{four,look})`, `mdefs()`.
- `cast.js` — multi-skin system (`SKINS`, `skinDefs()`, `reskin(svg, set, clothMap)`), wrappers `MAHADEV, VISHNU, AYYAPPA, BALAYYAPPA, DEVA, MOHINI, BRAHMA, MAHISHI, MURTI`, `rim()` glow.
- `scenes.js` — the current video: `SH` (shot start times), `SHOTS` (functions `t => svg`), `TITLES`, `overlay(t)`, `frameSVG(t)`, `window.renderAt`.

**Coordinate conventions**: canvas 1080×1920. Characters are drawn with feet at y=0, centre x=0, head centre ≈ y −900 (crown/feather up to ≈ −1250, trishul ≈ −1300). Place with `place(x, y, scale, svg)`. Camera with `cam(svg, zoom, cx, cy, dx, dy)` and eased progress `mv(t, a, b)`.

**Several characters in one frame**: always go through the cast wrappers (they call `reskin` so gradient/clip IDs don't collide). Never put two raw `krishnaHD` outputs in one SVG.

**Commands**:
```bash
npm install                                   # playwright
node snap.js 3 12.5 40                        # test frames → snaps/*.jpg
bash ../tools/contact_sheet.sh m1 3 12 ...    # 8 frames → one sheet for QA
node render.js 0 2000 p1.mp4 & node render.js 2000 3994 p2.mp4 & wait   # parallel halves
bash ../tools/finish.sh vo.mp3 Output_Name    # concat + mux voiceover + 16:9 version
python3 ../tools/transcribe.py vo.mp3 "0 4.9 15.2 ..."   # phrase-by-phrase Hindi ASR
```

---

## 11. Output specs

| Item | Spec |
|---|---|
| Reel / Short | 1080×1920, 24 fps, H.264 CRF 17–18, AAC 192k |
| YouTube 16:9 | 1920×1080 — blurred-fill version (`finish.sh`) or a true full-width re-layout |
| IG cover | 1080×1920; title + subtitle + red pill + "सनातन धरोहर"; all text inside the centre 4:5 crop (y 285–1635) |
| YouTube thumbnail | 1280×720; big gold title, 1–2 large characters, keep the bottom-right corner clear |
| Character sheet | 2400–2600 × 1500–1600; poses, face close-up, hex palette |

---

## 12. Upload plan (IST)

- IG Reel: 7–9 PM (or 12–2 PM). YouTube Shorts: 6–8 AM or 7–9 PM. YouTube 16:9: weekdays 5–7 PM, weekends 10 AM–12 PM.
- Daily routine: 6:30 AM Short → 7:30 PM Reel → 16:9 a day or two later (new title + thumbnail; set it as the Short's "Related video").
- Deity days: Monday Mahadev; Tuesday/Saturday Hanuman (Saturday also Ayyappa); Thursday Vishnu/Krishna. Festival day and the day before = biggest opportunity.
- Posting the same story as Short, Reel and 16:9 on our own channel is fine (not "reused content").
