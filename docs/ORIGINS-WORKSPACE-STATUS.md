# TEETER – THE ORIGINS | Shared workspace
Checkpoint: 2026-12-04. Creator requests a recurring compact three-track project tree in this conversation.

## 01 – Korea Environment Lab 001
- 🟢 Origins 004 approved/protected; 🟠 005 integrates approved blossoms, pending technical and visual confirmation.
- Current 004 uses G artists, koi and birds; family mode separate. No main-game integration.
- https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-004.html (001–003 retained)

## 02 – Yeon & Hana Character Lab
- 🟢 005G creator approved and technical browser QA passed. Locked character reference; preserve earlier versions.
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

## Creator feedback and G/004 build checkpoint (2026-12-04)
Creator physically tested the previous Origins/character candidate, reports smooth flow and general satisfaction; remaining defect is skirt slipping below buttocks during tuck, as distinct from earlier seat penetration. Approved 005G waist lock + two-zone skirt and a lighter integrated overview. 005F/003 browser QA 47331214312 completed SUCCESS both engines. Earlier chat build status was premature: G files did not exist before this active turn. Now created isolated module menu-lab/artist-neolttwigi-005g.js (e4d4e0d2865d6a03f56abdb26f76ce95b4730672), viewer menu-lab/origins-character-005g.html (535ba6e13dda5e52506f0324ba284021bd3e8e19), environment-lab/neolttwigi-004.html (0861f05f201e1ae76e9e2c55b5915d2850105bb2). G raises pelvis-attached anchor by 0.02 canonical body height, keeps top ring horizontal in pelvis-local coordinates, fitted upper three rings blend progressively into free skirt, prioritizes seat envelope at upper rings, reuses geometry workspace. Still approximate cloth, no claim of visual fix or physical FPS. 004 uses G for gameplay and eight-artist family mode, preserves wildlife and existing quality controls, physics and original protected files; no new low-poly assets or main-game integration. Tests [47335492833](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/47335492833) and [47335512840](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/47335512840) started; actual outcome pending. Added waist plane/drift/parent assertions in poses and motion; these measure local top-ring fixation, not full surface clipping. Next physical review tuck and hip coverage, then complete light integrated acceptance and family composition. Links https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/origins-character-005g.html ; https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-004.html ; family ?family=1. George narration, manuscript and original music remain approved/locked; WAV and final film editing outstanding.

## G/004 technical gate (2026-12-04 15:47 EET)
Verified Actions job results: 47335492833 both Chromium/WebKit SUCCESS (waist parent, plane/drift assertions, poses and motion, wildlife and eight artists); 47335512840 static, Chromium and WebKit SUCCESS (real Chromium touch hop/landing, entry/exit and storage checks). Physical visual acceptance of skirt during tuck and mobile FPS remain open. No claim of full collision-free cloth. Pages deployment not independently checked. Next Creator review: 004 integrated scene, G tuck/hip, family composition. No new code changes or main-game integration.

## CHARACTER LOCK — 005G (2026-12-04)
Creator explicitly approved the characters after G/004 technical gates passed. Lock Yeon and Hana 005G visual design, garments, hair and motion as the accepted character reference. Protected module menu-lab/artist-neolttwigi-005g.js blob e4d4e0d2865d6a03f56abdb26f76ce95b4730672; viewer menu-lab/origins-character-005g.html blob 535ba6e13dda5e52506f0324ba284021bd3e8e19. Technical QA 47335492833 and gameplay QA 47335512840 passed. Do not modify the approved versions; future changes in separate candidates only. This approval is for characters, not an independent FPS, entire Origins 004, family scene, trailer, or main-game release approval. Next: integrated graphics review and family scene composition, with George narration/music locked.

## ENVIRONMENT LOCK — Origins 004 (2026-12-04)
Creator explicitly approved the Origins environment and artists, praised the scene with the two Korean artists and camera sweeps. Freeze environment-lab/neolttwigi-004.html blob 0861f05f201e1ae76e9e2c55b5915d2850105bb2 and the previously locked 005G artists. Existing visual direction and scene composition accepted; technical G/004 gates passed. No measured physical iPhone FPS or separate eight-artist family finale/main-game release acceptance inferred. Creator asks whether tree blossoms can be more distinct than existing pink spherical clusters. Source confirms instanced IcosahedronGeometry(1,1) blossom clusters. Proposed separate optional blossom-only lab: recognizable five-petal maehwa forms in close foreground, soft pink/white variation on twigs; retain simple distant clusters and instanced rendering/quality scaling; compare actual visual quality and performance against locked 004. No change or build authorized by this question; preserve approved environment, lighting, camera, artists, wildlife and physics. Next: family composition and trailer, optional blossom refinement after explicit build approval.

## Blossom Lab 001 (2026-12-04)
Creator authorized a single-tree visual test only, conditional approval if result looks good. Isolated A/B viewer uses same branch-generation recipe as locked 004, one tree at origin; original 336 spherical clusters versus 1,344 instanced curved five-petal flowers with warm centers and pink/white variation. Rotate and close-up controls. No integration into 004 or main game, no distance LOD implemented in this one-tree lab. Blob 0e732b142ee4be59e520f8f3b8a59144aaf7e6b0; [viewer](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/origins-blossom-001.html). JS syntax passed; Chromium A/B screenshot workflow commit a2e6c61dbbb578e209ed3ee9bf83c38cec3f5ca4 started, result/publication and physical FPS not verified at checkpoint. Compare appearance first; if accepted, integrate a separate low-cost LOD candidate and verify performance without modifying protected 004/005G.

## Blossom integration — Origins 005 (2026-12-04)
Creator explicitly authorized integrating the approved single-tree flower design before further trailer work. Blossom Lab 001 Chromium QA 47348461665 SUCCESS. New separate environment-lab/neolttwigi-005.html blob c513b62aafd144019ee851a0e47c5793803c8ad5, commit 966263963263f6b5c98a210aea801ec850aad2dc. Uses exact approved five-petal high geometry and pink/white palette, two simplified flower levels, all six trees, capped number of high-detail trees (1 at quality 25, 2 at 45–74, 3 at 75+), distance-based selection with threshold hysteresis. At q25 theoretical blossom-only triangle cap 147840 vs 161280 original 004 blossoms, six active blossom draw calls vs one original; no measured full scene FPS guarantee. Separate RNG preserves branch/stone/petal generation; existing G artists, wildlife, camera/gameplay rules and 004 protected. Syntax checked. CI workflow commit a9ad873585b9ea7f13c4c7742d5eff3369284ebf tests static, Chromium real touch hop/landing, WebKit start/stop, storage and family scene, flower counts and caps; actual results and Pages publication pending. [005](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-005.html) · [family](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/neolttwigi-005.html?family=1). Creator visual and physical FPS review still needed; no main game change.

## Trailer direction — Origins → Academy → Arena → Origins (Creator 2026-12-04)
The Origins is the emotional and visual heart, warm, affectionate atmosphere, scrolling text and approved George narration/music. Academy supports modern training, skill/professional development when that separate location is ready; short selected footage from earlier Arena trailer shows actual performance context, audience/stage lights and progression from rehearsal to performance. Return to Origins with eight-artist family tableau for the ending. Creator will describe detailed artistic direction before edit; no exact shot timing, selected Arena master, Academy readiness, new video rendering or script revision approved yet. Archive actual approved WAV and timing cues; synchronize edit to locked narration. Opening Cinematic separate. No film or main-game integration authorized now, only blossom integration.

## ORIGINS 005 — creator visual approval (2026-12-04)
Creator says Origins is approved immediately following the 005 blossom integration review (voice transcription “Origins November godkänt”, interpreted in context as 005). Preserve environment-lab/neolttwigi-005.html blob c513b62aafd144019ee851a0e47c5793803c8ad5 as creator-approved visual candidate, alongside locked 004 and 005G. CI 47350264836: verify (webkit) completed success; verify (chromium) completed success; verify (static) completed success. Technical gate passed. Physical measured FPS not separately documented. Family finale, official trailer, Academy/Arena footage and opening cinematic remain separate. No main-game integration authorized by this approval.
