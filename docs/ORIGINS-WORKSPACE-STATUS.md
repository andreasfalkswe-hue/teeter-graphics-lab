# TEETER – THE ORIGINS | Shared workspace
Checkpoint: 2026-12-04. Creator requests a recurring compact three-track project tree in this conversation.

## 01 – Korea Environment Lab 001
- 🟠 Origins 002 browser/real touch QA passed; 003 incorporates F drape follow-up, visual/technical and mobile acceptance pending. 001 reserve protected.
- Uses original 001 artists, not later costume designs. No main integration.
- https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-001.html

## 02 – Yeon & Hana Character Lab
- 🟠 005E seat and leg probe results positive; actual tuck image still too spiky, hand proxy overlaps. 005F refined drape candidate built; technical/visual acceptance pending. 003C style accepted, 004D/E kept.
- https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/origins-character-004d.html

## 03 – Documentary & Trailer
- 🟢 English third-person narration direction accepted. Roderic preferred among three HeyGen audition clips. Existing synthesized game theme from audio-065.js to open strongly, duck under narration and rise at the end.
- 🟠 HeyGen full narration failed because free monthly allowance insufficient. No purchase. Budget €0.
- 🟢 Creator approved Kokoro George full narration and default music mix in Voice Lab 003 on 2026-12-04; no remarks. George replaces Roderic as chosen production voice; Roderic remains a reference. Creator reports successful listening. Preserve approved build and settings: bm_george, speed 1.0, q8 WASM model, original synthesized theme, music under voice 13%, intro/outro 3 s each; paragraph gap 0.28 s (0.65 s near ending). No subscription.
- https://andreasfalkswe-hue.github.io/teeter-graphics-lab/audio-lab/origins-kokoro-003-full.html
- ○ Archive the approved generated WAV (not yet received/verified independently), picture edit and final trailer export. Preserve accepted audio direction for future Opening Cinematic.
- All tracks independent until explicitly approved. No main game integration. Show this tree at major milestones or on request for status.

## English master narration – third-person working version
Imagine that a simple wooden board, balanced on a single pivot, can make a human being fly.

Two acrobats stand at opposite ends of the board. As one lands, the other is launched into the air.

For centuries, people in Korea have practised Neolttwigi, a tradition in which women, in particular, jumped together in this way.

In contemporary circus, the teeterboard has evolved into a spectacular art form.

The word teeter means to wobble, to balance on the verge of falling. And that is where the game gets its name.

Behind TEETER lies nearly 25 years of experience in the world of teeterboard acrobatics.

Its creator has travelled the journey from beginner to professional circus artist, touring the world and spending countless hours coaching the next generation of acrobats.

That experience has shaped the very foundations of the game.

The timing, the tucks, the rotations and the different body positions are inspired by the movements of real acrobats.

Even the journey from beginner to professional artist reflects the development of an actual performer.

Movements once performed with the entire body are now recreated using just two thumbs.

The ambition is not to replace reality, but to share the fascination of this extraordinary art form through a new medium.

And with the future possibilities of virtual reality, perhaps we can come even closer to the real sensation of flying.

TEETER.

From tradition to art form.

From reality to virtual reality.

## Future concept — Opening Cinematic / in-game lore intro (2026-12-04)
Creator proposes reusing the accepted documentary narration in a longer cinematic intro inside TEETER, distinct from the external Official Trailer. Include a spectacular opening video, lore, Origins/Korea and selected gameplay footage, original music and narration. Skip Intro must be available. Suggested (not yet approved) flow: first launch after user audio/start gesture shows cinematic, skip or completion leads to main menu; subsequent launches bypass it; optional replay from menu. Respect iOS/Safari autoplay restrictions, loading and existing menu/gameplay. Treat as a separate future subtrack under 03 Documentary & Trailer; do not build or integrate yet. No additional generation or purchase authorized.

## Build checkpoint — 005E / Origins 002 / family cinematic 001 (2026-12-04)
Creator authorized final cloth refinement, integration into Origins environment (not the main game), wildlife and an eight-artist trailer family shot. New isolated files: menu-lab/artist-neolttwigi-005e.js blob 893b25b1df3dbd7d87e87f4e2f7a3be35a4ce941; menu-lab/origins-character-005e.html blob 3a5288af58c224e279c0b0d8915bee275b6bd006; environment-lab/neolttwigi-002.html blob 346ee0adba8263d4c9a2624a1dfe1c6d6417325d. E samples actual skinned seat reference in 48 angular/height bins, expands overlapping radial clearance envelopes, adds a broad hip ease and lowers sway/flare. Sampled approximation, not guaranteed collision-free. Existing cloth design, scalp/hair and scarf preserved. 002 includes five koi and three birds with reduced counts at low quality, no chickens by design; visual-only, no hitboxes. Family mode (?family=1) is a separate camera/render mode without gameplay, using actual locked six 013 artists and two E artists, Yeon/Hana on bridge, dreads tilted near tree, others around foreground court; no video export yet. Static JS syntax passed; technical CI [cloth/scene 47330162354](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/47330162354) and [gameplay 47330375913](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/47330375913) in progress at checkpoint. Both browser engines, sampled pose clearance, wildlife/family load and real touch hop in Chromium, WebKit start/stop, localStorage integrity checks requested. No physical iPhone test, visual inspection or independent Codex review confirmed. No new changes to locked soundtrack, old 004D/001 or main-game code. Candidate links: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/origins-character-005e.html ; https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-002.html ; https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-002.html?family=1 . Confirm CI and Pages before declaring ready, then creator evaluates cloth, wildlife, family framing. Approved George narration and music mix remain locked; WAV not yet archived.

## E/002 verification and F/003 follow-up (2026-12-04)
E pose/scene CI 47330162354 SUCCESS Chromium and WebKit, 12 pose cases each, original hashes, koi/birds, unique eight-artist family mode. 002 gameplay CI 47330375913 SUCCESS static/Chromium/WebKit; actual Chromium touch hop + landing and both engine start/exit/store checks. Retrieved and visually inspected actual Chromium family, Yeon stand and Hana tuck screenshots (artifact 15838267962). Seat probe min 0.047 m and leg probe min 0.012 m in E; hand proxy conflicts persist (worst -0.064 m), skirt looks excessively spread/jagged in tuck. Family comp visually renders all eight; bridge pair distant and foreground poses static, intended as first composition test not finished film. New isolated 005F module dad817561a9ec67ded29f9fa4224ea0e7e67c90b and viewer 543544e9e7387c2f02f5eaf8e852da60e036bee4, Origins 003 c59c3d3c27b9aa643e0d21c981ebdfecf08faf6b: clamp skirt direction downward, shorter/less flared deep bend, four constrained neighboring radius smoothing passes, smaller hand probe and conservative padding compression under conflicts. Probe changes prevent direct hand metric comparison; not collision-free proof. F/003 syntax passed; QA [47331214312](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/47331214312) queued at checkpoint. New links https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/origins-character-005f.html and https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-003.html ; family ?family=1. Preserve E/002 as browser-tested comparison, 004D/001 and main code untouched. Physical FPS, actual F appearance, F gameplay regression and publication not yet verified; no claim complete. George narration locked.
