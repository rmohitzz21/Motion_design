---
name: "sanatan-toons-video-prompt"
description: "Use when the user sends a mythology reel/clip or story for Sanatan Dharohar: hook check, then write the reel package in the right style (Divine Glow by default; Cinematic 2.5D, Pattachitra, Shadow puppet, Gold line art), with sound and hook text."
---

# Sanatan Dharohar: reel format (multi-style)

The user runs **Sanatan Dharohar (सनातन धरोहर)**, a Hindu mythology reels channel (Instagram, Facebook, YouTube; formerly called Sanatan Toons). They send an existing mythology clip or a story idea; we turn it into a reel built in Claude's Artifacts Design tool. Paper-cut did NOT go viral (Khatushyam and Mahakali reels ~200 views), so the channel now uses **5 main styles**, picked per content type (see Style picker). Default = **Divine Glow vector**, the style of the viral reels (Mahakal 2.9M, Bhootnath 281K). Target length 45–75 s; longer stories become Part 1/Part 2.

## Style picker (choose ONE per reel and say which and why)

1. **Divine Glow vector** (DEFAULT): bold dark-navy outlines, smooth gradients, golden aura, halo rings, light rays, floating gold sparks; bright layered vector backgrounds with parallax. Use for "क्यों कहा जाता है?" reels and single-deity shorts.
2. **Cinematic 2.5D epic**: the same vector characters in deep layered scenes: volumetric light beams, fog, floating sparks, slow parallax, dark sky with a glowing deity, film grain and a gentle vignette (keep faces well lit, never muddy). Use for big moments: tandav, avatars, Kailash, Samudra Manthan, Shiv baraat.
3. **Pattachitra (Odisha folk art)**: flat figures with thick outlines, red and ochre backgrounds, ornate floral borders, almond eyes, decorative frames; characters keep their exact colours and faces but sit inside Pattachitra-style borders and backgrounds. Use for Jagannath and Vishnu stories or a special heritage series.
4. **Shadow puppet / silhouette** (Tholu Bommalata feel): demons, armies and battle action as dark cut-out silhouettes with gold edge-light against a glowing orange or blue sky; our deities stay in full colour and glow. Use for battles and demon stories (Raktabija, Ravana, Mahishasura); avoids gore naturally.
5. **Gold line art on black**: glowing gold outlines on a deep black/indigo background, like a temple engraving coming alive; slow line-draw reveals. Use for shlokas, mantras, mysterious facts, meaning of names; also strong covers.

Secondary (only when it clearly fits): Mughal/Rajput miniature (Krishna leela, court scenes), stained-glass mandir window (Devi forms, 10 avatars, lists), mandala/rangoli motion graphics (numbered lists), paper-cut diorama (only if the user asks).
A reel may mix two styles when the story needs it (e.g. Divine Glow for deities + Shadow puppet for the demon army), but never more than two.

## Audio rule (important)

- **Default: use the clip's original audio**, kept exactly as is (narration, music, pauses, timing), and sync every scene to it. Do NOT write an ElevenLabs script by default.
- **Only when the user explicitly asks for ElevenLabs / a new voiceover**, write the ElevenLabs script (section below) and build the prompt on their MP3 instead.

## Hook check (do this FIRST for every clip the user shares)

Before writing the package, score the clip's hook against the channel's proven viral pattern and give a verdict. Proven winners (IG, Nov 2026): "शिव को महाकाल क्यों कहा जाता है?" 2.9M; "गरुड़ और शेषनाग... सबसे करीब क्यों?" 327K; "महादेव को भूतनाथ क्यों कहा जाता है?" 281K; "अष्ट सिद्धियाँ" 241K; "नव निधियाँ" 91.8K. Long story retellings (Khatushyam/Barbarik, Mahakali-Raktabija) got ~200 views in 2 h.

Score each 0-2 (total /10):
1. Question hook: a "क्यों / कौन / रहस्य" question about a name, form or secret (not a plain story start).
2. One famous deity at the centre (Mahadev, Hanuman, Vishnu, Krishna, Ganesh, Devi).
3. Curiosity gap: a viewer would think "I don't know this" within 2 s; answer revealed only at the end.
4. Fast payoff: the answer fits in 45-75 s (or a numbered list of 5-11 items).
5. Cover/first frame: deity centred, glowing halo ring, big 2-line yellow/white Hindi title with the question.

Verdict: 8-10 = matches the viral pattern, go; 5-7 = rewrite the hook (give 3 hook options in the "X को Y क्यों कहा जाता है?" or numbered-list form); 0-4 = re-angle the story around a why-question or skip. Always suggest the best hook line + cover title, and flag if the clip is over ~75 s (cut or split into parts).

## Steps

1. Copy the clip into its own scratchpad folder. Get duration with `ffprobe`.
2. Contact sheet: `fps=45/<duration>`, `scale=180:-1`, `tile=9x5`, one frame. Read it. Each tile = duration/45 s.
3. Find beat timings: scene cuts (`select='gt(scene,0.25)',showinfo`) and audio pauses (`silencedetect` n=-38dB d=0.4). Combine them into 12–18 beats with approximate start/end times. Transcription is usually not possible here, so build the story from visuals and known scripture/legend, and say timings come from cuts/pauses.
4. Identify every character, location, and what to fix in the source (inconsistent faces/colours, gore, extreme close-ups, burned-in text, watermark such as "@Mahadi_vision", ads, real-person footage).
5. Write the package below. Never copy the source creator's characters, layouts or on-screen text.

## Package to deliver

1. **Design-tool prompt** (template below), using the user's character PNGs as references.
2. **Sound cue table** for CapCut (extra effects only, 15–18 dB under the existing audio).
3. **Hook text** for the cover and a **pinned comment**.
4. Upload list: clip-audio mode = the original clip + character PNGs + prompt (the clip is the audio source; tell the tool to ignore its visuals and text). ElevenLabs mode = MP3 + character PNGs + prompt, no reference video.

## ElevenLabs script (only when the user asks)

Settings: Eleven v3 keeps [emotion] tags (on Multilingual v2 delete tags, keep "..."); stability 45–50%, similarity 75%, style 25–35%, speed 0.95; generate in one go with blank lines between beats. Original Hindi script of 14–18 beats, one or two short sentences each, an emotion tag per beat ([curious] hook, [softly], [excited], [serious] twist, [emotional], [warm], [proud], [friendly] CTA), dialogue in quotes, ending with a viewer question + "ऐसी ही कथाओं के लिए जुड़े रहिए, सनातन धरोहर के साथ". Add a short "feel by beat" line. No dates that go stale. When the MP3 arrives, run `silencedetect` on it and return a timed shot list.

## Characters

- Locked designs (user's own files, never redraw): Mahadev ji (Mahadev_Character_Sheet.png, 2-arm रूप 1 and 4-arm Mahakal रूप 2, plus a seated reference), Shri Krishna ji (Krishna_Character_Sheet.png, 3 poses), Vishnu ji (Vishnu_Ref.png: deep blue skin, tall gold crown, white-and-red garland, yellow pitambar, 4 arms, seated), Garuda (Garuda_Ref.png: crowned eagle head, golden body, big red-orange wings, red dhoti). If a locked file is missing, ask the user to attach it; never redraw it. Mahadev's mala has small skull beads in the sheet: write "keep his mala exactly as in the sheet" rather than "no skulls".
- Before drawing ANY new character, research first: run image_search (and a web search if needed) for the best 3D / premium renders of that character (e.g. "Garuda 3D render", "Ravana 3D character"), look at 3-5 strong results, and note the iconography and details that make it look powerful and correct: body build and proportions, face, crown, jewellery, weapons, costume layers, colours. Briefly tell the user what you took from the references. Then convert that into OUR style; never trace or copy one specific artwork, and never copy a watermark or another creator's exact design.
- Match the strength of the user's locked sheets (Mahadev, Krishna): broad, muscular, heroic proportions for male deities, thick tapered limbs (not stick limbs), hands with drawn fingers, a detailed face (almond eyes with lashes, defined brows, nose line, two-tone lips, blush), layered jewellery, cloth folds and muscle-definition lines, a golden glow outline. Thin stick figures or flat block shapes are not acceptable.
- Any new character: build it in the same polished vector style (bold dark-navy outline, smooth gradients, golden glow outline; a blue glow for a disguised deity) as transparent 1080x1920 PNGs plus a labelled character sheet, drawn as SVG and rendered with Playwright (`omitBackground: true`). Fonts: @fontsource Yatra One and Mukta.
- Murtis, jyotirlingas and darshan forms are never animated and never given faces they don't have.
- Colour guide for characters without a sheet yet:
  - Hanuman ji: CREAMY-ivory fur/skin with a golden glow (never brown, grey, dark or human-faced), peach muzzle, gold crown, saffron dhoti, long creamy tail, gada.
  - Vishnu ji: shown seated, not reclining; can be derived from the Krishna rig (no peacock feather/flute, add a spinning Sudarshan chakra).
  - Parvati: warm golden-fair, red/maroon saree with gold border. Rama: soft dusky blue-green, saffron-yellow dhoti, bow. Ganesha: creamy-pink, elephant head, round belly, maroon dhoti, two tusks unless the story has broken one. Lakshmi: golden-fair, red/pink saree, lotus. Durga: warm golden, many arms, red saree, lion.

## Prompt template

```
Create a premium 2D animated devotional reel: "[TITLE]" for our channel Sanatan Dharohar.
[CLIP-AUDIO MODE] Keep the uploaded clip's original audio track exactly as it is: every word of the narration, the music, sound effects, pauses, and timing. Use the clip ONLY as the audio source and story-order reference; rebuild all visuals in our style and ignore its characters, layouts, text, and watermark. Total length = the clip's length (about [DURATION]). Time each beat to the approximate times below and cut on the narration's pauses.
[ELEVENLABS MODE] Use the attached voiceover MP3 as the master audio track; do not change, cut, or re-time it. The voiceover has [N] beats separated by short pauses: beat N = the Nth spoken segment. Cut every scene exactly on those pauses. Total length = the voiceover length.

CHARACTER REFERENCES (use exactly, never redesign):
[one line per PNG]

OUTPUT
• 9:16 vertical, 1080×1920, 24 fps, exported with the audio
• Smooth, clean, no flicker, no style changes between shots

ART STYLE: "[STYLE NAME from the Style picker]"
• [3–5 lines describing the chosen style's world, lighting and finish, from the Style picker]
• Our CHARACTERS keep their exact designs, faces, and colours from the PNGs; they are always brighter than the world, with the golden glow outline and a halo ring behind the main deity, so they pop on a phone screen.
• Colour mood: [story-specific, e.g. bright blue and gold for divine; storm indigo + ember for battle; warm amber for weddings and temples; deep blue + gold for Kailash].
• Backgrounds: 4–6 layers with gentle parallax; constant subtle life (mist, sparks, cloth and hair movement).
• Respectful and divine; never comic, never mocking any character.

HOOK
• Frame 1 = the climax image or the answer image (main deity, glowing, centred) with the headline already on screen and motion from the first frame. The last frame echoes frame 1's composition so the reel loops.

SHOT LIST
B1 · [time range] · [scene]. CAMERA: [one move].
...

KEYWORD HEADLINES (replace full subtitles)
• One headline per beat, centred at about 15% from the top. Font "Mukta" weight 800, 84–96 px, white with a dark-navy outline and soft glow, ONE highlight word in gold #FFD34D; pops in with a gentle scale bounce (8 frames). (Gold line art style: gold text on black. Pattachitra: cream text on a red ornate band. Paper-cut only: torn cream-paper strip.)
• Optional subline: Mukta 700, 40–44 px, on a small cream tag below.
• Exact text: [B1 "..." ...; lists as number chips; last beat = question + numbered answer chips, then "सनातन धरोहर"]. Headlines are story keywords for each beat (names, places, the key idea), so they stay correct even without an exact transcript.
• Number chips: a red circle with a white number + a cream tag (Mukta 700, 44 px), popping in over 6 frames, one after another.
• Headlines and chips never cover faces or murtis; inside the Reels safe zone (below the top 12%, above the bottom 20%).

CAMERA RULES (strict)
• Only the move written for each beat, at one steady speed with ease-in and ease-out. No random zooms, speed ramps, shake, or spins.
• Push-ins at most 3–5%; never chain zooms across cuts; about 40% of shots locked-off.
• Tightest shot = medium (crown to mid-chest) with 8–10% headroom; never crop crowns, jata, peacock feathers, weapons, or shrines.
• Shared shots keep each character on the same side every time.
• Parallax in every shot.

VFX (clean, style-matched)
• [gold sparks, light rays, halo glow, mist, petals, story-specific; for Shadow puppet: ember sparks and dust; for Gold line art: line-draw shimmer]. At most 2 VFX layers at a time.

PERFORMANCE
• Nobody lip-syncs to the narration; keep mouths closed except gentle movement on clear dialogue moments.
• Constant subtle life: breathing, blinks, cloth and hair flutter.

DO NOT
• Do not alter, cut, speed up, or re-time the audio.
• Do not redesign any character; use the PNGs exactly.
• No gore, blood, beheading or weapons on bodies; sacrifices and deaths are shown only as light.
• Never animate murtis or darshan forms.
• No dates, ads, logos, or watermarks; none of the source clip's text; no text except our headlines.
• No extreme close-ups; no misspelt or broken Hindi text.

Generate the full animation in one go. Do not create a separate character sheet or stop for approval before rendering.
```

## Story-writing rules

- Structure: hook question → 6–10 fast beats → twist beat → darshan/temple beat → ending question with 2–3 numbered answer chips (drives comments).
- Add 1–2 simple visual metaphors per story (seesaw, cards, scale, counter).
- Folk legends and non-scriptural versions get "मान्यता है" / "एक लोककथा के अनुसार".
- Family-safe and respectful; dignity for every character.
- Long stories (over ~2 min) can be split into parts with cliffhanger end-card lines.