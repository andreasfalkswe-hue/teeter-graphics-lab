# Arena 0.63 Optimization candidate (2026-12-01)
Creator approval: optimize 0.62 Audio B before feature integration. Not promoted.
Base commit 1fdea9bc02a0f4bc1ccf24b359eff133c7bcf65b; protected snapshot backup/protected-061-062-2026-12-01 at bb4e924eba39e2fb6852b0b259e38a7c7c00c8fc. Preflight compared all 587 tree entries: only three documentation blobs differed; protected 15 checksums match.
## Scope
Separate menu + three gameplay HTML files, separate preference/PB/career write keys. Preferences migrated from Audio B; existing personal best and career records copied into separate candidate keys once, never written back to legacy keys. No existing game/asset/audio/scoring file modified. Original soundtrack, audio unlock order, Continue gate and synthesis remain intact. No Firebase changes.
- Load score module concurrently with scene after Continue, skip repeat scene configuration, avoid unused loader/export modules, skip temporary procedural rig creation in embedded preview (standalone fallback retained).
- HUD lightweight state and event-count cache, unchanged DOM writes avoided, diagnostic text only when enabled.
- Preserve exact board flex values; skip redundant geometry updates when unchanged, invalidate after bench geometry. Avoid repeated whole-model traversal in aim (world getters update ancestors), reuse pad inverse matrices, suppress unused embedded lab diagnostics.
- Same frame-time measurement in every environment; 062 B Shibuya and Castaway state referenced an undefined frameTiming.
## Tests and limits
At first candidate commit 7a385e8cc5542ef58674aff1d911444ed31c16b9: all three deterministic baseline comparisons identical (27 Performance, 27 Career, 30 Free jumps, assisted final landing as before); JS syntax parsed; scoring example 4.65 verified. New tests include source invariants and cache behavior, Playwright WebKit audio-first and Chromium integrated sessions; headless timings are not physical iPhone performance. Full browser run and Codex review required before publication; physical iPhone A/B audio + responsiveness after publication. No promised FPS gain or root cause without measurement.
## Shared dependency inventory
Direct and weather/character resource group below; full snapshot protects every other repository asset as well. External Three.js import map pins 0.180.0; CDN availability is not covered by Git backup. No changes to those dependencies.
- `characters/female-base.gltf` `bb74557beedaf61edc417841bb8cf5df58883482`
- `characters/male-base.gltf` `26d2cfc978415e956fa363dc6bb04c7867a2fa0d`
- `menu-lab/artist-062.html` `bc3fde716e8fc0e74da371a2480eba6b00dd3b2e`
- `menu-lab/audio-054.js` `830f662297623ccbad13f59e35ccdc946c92869a`
- `menu-lab/climate-008.js` `e9e2fcd647b31e90e6405c74fd811857574ce847`
- `menu-lab/island-dusk-056.js` `0270d58075f1a6de88b1ee019660a2530bdae7d6`
- `menu-lab/premium-055.js` `d0ea4c0a2600e83cc65df8cc6c479a0d241bbb1c`
- `menu-lab/shape-007.js` `351d5c65d87238d77c6e01d5def2180f14f6f42e`
- `menu-lab/shark-057.js` `e1dd9cd195ab60493f99691b4d9660d611156f6e`
- `performance-062.js` `35047e484b9f7134bd0516778df746d1eb6a7fb7`
- `teeter-official-trailer.html` `41b3c0760be2a07c7b4af89033a6a1415e1f395d`
- `weather-lab/001.html` `9d1586f4238fa1daf2bbbd05d7473206dd795d6d`
- `weather-lab/002.html` `4f49f89f18a26cc2c4b60487459ca1415d82a12f`
- `weather-lab/weather-001.js` `8e7e7497a6c7ac1b4029db30d85c62f3ff37d6f3`
- `weather-lab/weather-002.js` `73ba4b3f5299be961df9c7c96308a12a8787450e`
