# Replay Atmosphere Lab 001 — 2026-12-04
Status: isolated development candidate, NOT release approved.
Baseline: published 0.72B sources at c47ec95034f0f649cf23e6ade7b8a43ab3c9cb24. Branch lab/replay-atmosphere-001.
Entry point: arena-replay-atmosphere-001.html. Five outdoor candidate files in environment-lab; Arena remains the frozen original control.
## Findings and changes
- Shibuya: cityFrame resets fog colour/density and tone-mapping exposure after weatherFrame in replay. In live gameplay cityFrame precedes weatherFrame. Restore that ordering; reset base lights and disable intro beams/haze in replay, then apply recorded weather and premium graphics. Diagnostics are exposed by replayAtmosphere001.inspect().
- Castaway and bonus-world children: islandUpdate also resets base fog/exposure/light state and may override recorded camera. In replay, preserve the replay camera, apply the recorded weather for environment motion, then apply final weather after islandUpdate. Existing live path remains unchanged.
- Wrapper: route all five outdoor scenes to isolated candidates. Namespace wrapper profile/replay storage keys so production saves are not used by the lab. Existing editor, replay schema, legacy routing and physics remain unchanged; old production replay library is not presented in the lab. Do not migrate or overwrite it.
## Verification
- Static source anchors checked during patch creation, and inverse diffs for five child files verified. GitHub Actions workflow checks frozen hashes and JS syntax, then launches each of six scenes and compares live/replay render-state samples at matching times, including backwards seek. Shibuya additionally checks wetness, asphalt, reflections, lights and city time. Results and screenshots are retained as artifacts.
- No browser result, physical iPhone test, export decode/parity, editor interaction or legacy replay compatibility is certified at this checkpoint.
- Known open issue: stateful wildlife/particles and bonus-world environment intensity/clock/RNG are not yet captured in a seek-independent timeline. Need optional versioned environment snapshot/interpolation without changing existing schema or legacy fallback, plus measured performance and storage overhead.
- Run full editor record/pause/resume/finish/share/save regression, compare decoded movie against matching live/replay frames, verify existing 070 clips via safe copies and check all six worlds on target phone before integration. No release or production merge until gate passes.
## Integration
Review source-only differences against frozen 0.72B; keep wrapper test storage namespace out of production migration. Keep existing IndexedDB and localStorage keys for production, retain schema compatibility, and port only verified render changes. Update START-HERE/project log on the appropriate integration branch.
