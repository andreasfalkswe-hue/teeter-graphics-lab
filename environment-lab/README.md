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
