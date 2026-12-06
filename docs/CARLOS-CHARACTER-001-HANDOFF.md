# CARLOS — Character Lab 001 / transfer handoff
2026-12-06. Creator authorized a new tribute character based on one photo and two video clips, named Carlos (with C). Separate future FALKFIRE DEVELOPMENT cigar-box juggling game, not a TEETER feature.
 
## Character candidate
- `menu-lab/carlos-character-001.html`, commit c5e36a2802a443e1f696b2784e164fcbcfc57f45, blob e052f5d86c83c46f21f6c5865d060e3c7d9b324f.
- Existing Tribute 003 male rig/viewer source, unchanged blob f9fecc66222ac86ddf3090bc72ef4542bc0b8597.
- New close-fitting side-swept hair, moustache material, ivory high-waist band and straps, broad green/ivory striped trousers, raised brass buttons; original face geometry. Alternate dark vest/red scarf from first clip is a future option, not built.
- Three individually named 3D rectangular cigar-box props; hand pose/center flip demonstration is authored approximate choreography, not captured motion or collision simulation. Full-body/face, manual rotation and zoom, box visibility.
- Source read-back and JS parse (imports stripped for parsing) verified. Browser/physical iPhone appearance, shader compile, precise hand/box contact and Pages deployment not verified. QA and Pages queued at checkpoint. No shared source edits or TEETER 075 branch edits.
- Original uploaded reference media retained in chat only; no raw reference video or photo uploaded to GitHub.

## Independent game workspace
Suggested new private repository: `andreasfalkswe-hue/carlos-cigar-box`. No repository creation capability exposed to this chat; Creator creates it and grants existing GitHub integration access. Character candidate is temporary development source in TEETER lab, not a dependency of the future game.
Transfer the model/viewer and transitive dependencies (`characters/male-base.gltf` including its referenced assets, `menu-lab/artist-system-009.js`, `artist-system-013.js`, `shape-007.js`, and their actual imports) with independent paths, pinned versions and license/asset checks; do not copy all of TEETER or link the new game runtime to TEETER's changing files.
Suggested first game prototype: three-box squeeze/hold, middle flip, timing-based catch, drop/reset, mobile touch input; no Firebase or shared persistence. Gameplay controls/scoring, alternative outfit and physical animation tuning require Creator feedback. Before public release, confirm tribute/likeness permissions and asset rights.

## Creator clarification — character first (2026-12-06)
No game development or juggling mechanics yet. Focus on likeness, costume, full-body and facial inspection, manual/automatic 360-degree rotation, zoom and subtle natural motion. Candidate `menu-lab/carlos-character-002.html`, commit 259b3db62079cd3ba4f0820e9162ce18390312ff, blob 5ec100d0467b18496fdf47c2f7d0b62e7a9a8c9a. 001 preserved. Boxes hidden; demonstration replaced with gentle idle movement and static presentation poses. Face/body rotation and zoom retained. Syntax parsed and source read back; browser appearance, Pages deployment, likeness and physical phone testing outstanding. No new repository required until character approval; future gameplay planning is deferred.

## Reminder gate
Creator requests a reminder to create the separate private `carlos-cigar-box` repository when the character is accepted and we move to independent game development. Do not start game mechanics before that gate. Continue character-only iteration in the existing lab.
Pages deployment succeeded at https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/47633539520 (head 25ce469d6c52004876fd64f6e0b4da5f183aa86d, includes 002). General TEETER character QA run 47633511301 failed at preflight HTTP-server step; integrity job skipped. This is not a Carlos browser/visual validation. Creator feedback on 002 remains next.
