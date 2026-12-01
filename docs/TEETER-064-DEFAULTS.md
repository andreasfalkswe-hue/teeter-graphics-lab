# Arena 0.64 — session defaults (phase A)

Creator approved 2026-12-01: clean startup every time, nickname and achievements persist locally; Dynamic all scenes, quality 25%, sound enabled 75% both channels, bodies 50%, heights 60/40, defaults face/style, arena Dark Show, Shibuya Storm/Day, Castaway Clear/Day. No physics advantage at any artist level. Artist level starts at 0, Career reads earned visual-only level per nickname; earning and visual animation progression are deferred. Free level experimentation remains future work (existing artist level control hidden). Records migrate once to stable v1 keys; previous builds untouched. Settings persist only in memory through Retry and environment changes. Preview and launch use same climate preferences. Audio gate remains unchanged for this isolated first phase; global sound toggle and simplified startup are subsequent phases. Replay storage/playback not implemented by this phase. CI and physical Safari validation required before promotion.

## Phase B
Global session-only mute controls parent music/SFX buses and active child SFX. No restore/restart on healthy toggles; if suspended, unmute uses existing unlock/recover. Individual channel preferences and volume retained. Existing sound-first diagnostic start remains in phase B; phase C removes it. Physical audible validation still required.

## Phase C
Single Start Game tap invokes original Web Audio unlock before concurrent loading and original intro. Removed Audio B diagnostic UI and second gate. If browser rejects unlock, intro proceeds muted; the note can unmute through an explicit tap. Original engine and scenes remain byte-identical. CI verifies source and browser integration, not audible iPhone output. No replay implementation or new animations in this release.

## Audio diagnostic follow-up
Run 46693177951: real touch registered, parent music and gameplay child SFX reach zero, idle parent SFX gain reported stale .75 despite target zero. Candidate-only root audio-064.js derived from audio-054.js; change only bus gain assignment and guard SFX generation when disabled. Old adapter/scene files untouched. Browser test still demands both parent buses and child gain actually reach zero, no assertion weakened. Re-run required.
