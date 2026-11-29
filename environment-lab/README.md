# TEETER Environment Lab
Separat grafik- och prestandalabb. Ingen ersättning för Arena 0.50, ingen ändring av huvudversionens spelkod.

## Shibuya 0.01
https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/shibuya-001.html

Fiktiv Shibuya-inspirerad korsning vid kväll/natt, proceduralt byggda fasader, neonskyltar, trafikljus, animerade lågpolygona fotgängare och bilar/taxibilar. Språngbräda, godkända artistmodeller, spelkamera, fysik och touchstyrning från Arena 0.50. Stadsmiljön är inte en exakt geografisk återgivning; trafik och gångcykler är förenklade, inte kollisionssimulering.

| Nivå | Fotgängare | Bilar | Max renderpixelratio |
| --- | ---: | ---: | ---: |
| Lite | 20 | 8 | 0.85 |
| Medium | 64 | 16 | 1.15 |
| Heavy | 180 | 32 | 1.7 |

OPTIONS: slå av/på fotgängare, trafik, skyltar, extra byggnader, skuggor och rörelse; Reset FPS nollställer mätningen. FPS = senaste upp till 240 bildrutor, p95 = 95:e percentilen bildrutetid i ms. Långsamma bildrutor ingår; mätningen nollställs när fliken byter synlighet. Draws/triangles = Three.js renderer.info för hela scenen; objects = synliga stadsmiljöobjekt inklusive instanser (inte exakt antal draw calls eller människor). Renderpixelratio påverkar upplösning och jämförbarhet; nivåerna ändrar både grafikdensitet och upplösning. Faktisk FPS på iPhone måste mätas där; CI:s headless Chromium/SwiftShader är funktionstest, inte mobilbenchmark.

## Första visuella test
1. Öppna i Safari, helst liggande. ENTER SHIBUYA, vänta tills entrén är klar.
2. Prova samma hopp i Lite, Medium och Heavy. Vänta 10–15 s på varje nivå, notera FPS/p95 samt spelkänsla.
3. Slå av trafik, folk, skuggor separat i OPTIONS; notera skillnader.
4. Rapportera stadskänsla, läsbarhet, synliga fel och var prestandan börjar sjunka. Ingen automatisk skalning av kvalitet.

## Skyddade referenser
Arena 0.50: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-050.html
Arena 0.49: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-049.html
Master Lab 0.13: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-013.html

## Three-iteration improvement package, 2026-11-30
User approved a maximum of three new candidate builds after iPhone feedback on 0.01 (Medium ~60 FPS, p95 ~17 ms in the supplied video). Preserve 0.01 and Arena 0.50. No game-core changes. All candidates retained:
- [0.02](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/shibuya-002.html): rounded silhouettes, vehicle details, storefronts, longer skyline, colored ground reflections. Initial CI motion assertion failed during red light; three load tiers rendered with no pageerrors. Visual review showed disconnected-looking walking legs and overly simple city. Numeric collision approximation found vehicle/pedestrian intersections.
- [0.03](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/shibuya-003.html): separate red clearance periods and 5 m car spacing, larger pedestrians, corrected lights/plates and static instancing. Medium draw calls fell from 560 to 198 in the first CI sample (same viewport). Initial CI inherited incorrect red-light assertion; corrected workflow tests motion in green phase via temporary QA page; rerun 46320136234 passed all tests. Visual review still showed unsatisfactory limb attachment.
- [0.04](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/shibuya-004.html): anchored thigh/shin/knee and arm endpoints, spaced sidewalk waiting positions, longer all-red clearance, extra streetlights/road markings. Three numeric Heavy simulations of the actual movement code with alternate seeds (380 s each) found zero vehicle-vehicle or pedestrian-vehicle AABB overlaps, minimum 5 m same-lane spacing and >=3.1 m between car bounding boxes and performance zone. This is a simplified model, not full collision detection or crowd physics. Browser CI 46320205264 passed all checks; Medium/Heavy screenshots inspected. Selected candidate 0.04, approved by user on iPhone (subjective smoothness; no exact FPS or separate Heavy measurement supplied). Medium 1890 objects, 200 draws, 153112 triangles; Heavy 3718, 200, 314584. No fourth candidate.

All versions have the same Lite/Medium/Heavy counts (20/64/180 pedestrians, 8/16/32 vehicles). Later candidates have more triangles; phone FPS must be measured again, not inferred from headless SwiftShader. The quality presets also alter render resolution. Test 0.04 Medium first, then Heavy, then 0.01 as baseline; let the meter settle and observe a full signal cycle if possible. No fourth candidate in this approved package.

## Future environment design checklist
Every environment requires its own coherent main menu, lighting, composition and entry sequence. Shibuya must not reuse circus spotlights. Keep shared TEETER/Falkfire branding; exact presentation pending design approval. Further environment polish is planned for both Shibuya and Arena. User accepted 0.04 as retained prototype; no new build authorized.

## Framtida huvudmeny – tre tydligt olika miljöstilar (2026-11-30)
- Användarens designbeslut: sikta på tre miljöstilar som är mycket olika varandra. Den befintliga Arena/manegen är alltid standardmiljön vid spelstart. Shibuya är en av testmiljöerna; tredje miljön är ännu inte vald.
- Gemensamt miljövalsreglage: spelaren ska kunna svepa mellan miljöerna direkt i huvudmenyn. Vid val ska även hela huvudmenyn byta miljö, komposition, ljussättning och atmosfär, inte enbart bakgrund. Miljöspecifik entré, gemensam TEETER/Falkfire-identitet; ingen återanvändning av manegespotlights i Shibuya. Exakt reglage, övergångsanimation, kameraval och tredje miljö beslutas senare. Undvik att miljösvep stör spelgester; val sker i menyn. 
- ⚪ Planerad funktion i Environment Lab/huvudmenyns utvecklingschecklista. 🔒 Arena 0.50 och Shibuya 0.04 bevaras. Ingen implementation godkänd eller utförd i detta steg.
