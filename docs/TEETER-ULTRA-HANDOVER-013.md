# TEETER – Ultra Lab 013: avslut och integrationsunderlag
2026-12-02 — Creator har godkänt avslut av experimentfasen och dokumentation/integrationsuppgift. Ultra Lab är vilande, inte en godkänd produktrelease. Ingen ny spelkod eller integration beställd i detta steg.

## Beslut
- Spelbarhet, kontroll, fysik och kompatibilitet före maximal grafik. En Three.js/WebGL-renderare per aktiv miljö; kvalitet ändras i samma renderer utan omstart. 25% preliminär standard, inte en låst siffra. Nära 60 FPS på moderna mobiler och stabila 30 FPS på äldre är mål, inte verifierade garantier.
- För in den verifierade principen om en ägare för renderingsupplösning (012 B) och live kvalitetsändring (011) som en avgränsad framtida huvudspelskandidat. Portera mot den då aktuella källan; kopiera inte gamla 065-spelfiler över nyare versioner.
- Behåll shadercache och ordinarie resurshantering tills ett konkret problem är bevisat. 012 C frigjorde fem texturer, men ingen tillräckligt tydlig prestandavinst för att införa städningen. Ingen bred cachepurge, 010 B shaderuppvärmning eller alternativ motor nu. 009B Arena-ljusstabilisering och 010 A är referenser, inte godkända integrationsändringar.

## Verifierade resultat
- [010 retry](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46830888311): fyra Arena/Shibuya-pass klarade minst 90 s; Castaway A/B i [ursprungskörning](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46825382310) klarade också sina pass trots att hela ursprungskörningen föll på skärmbildstimeout. Uppvärmning B längre start utan tydlig gameplayvinst.
- [011](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46837296996) success: tre miljöer, 25→0→50→75→100→25, minst 15 s/nivå; samma canvas/WebGL-kontext, oförändrade count/phase/t/energy i setter, inga pageerrors/kontextförluster. Lägre DPR-budget ger färre pixlar men skärpa/visuell kvalitet ej bedömd. FPS vid återgång till 25% sjönk i alla tre i detta test.
- [012](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46855742200) success: Shibuya fyra 80 s-pass. Vid 75% A/B/C 36/1/1 DPR-skrivningar; samma pixelbudget. 25% FPS före/efter A 4.550/3.040, B 5.025/2.905, C 5.046/3.209, konstant 25% D 4.862/5.272. C 29→24 texturer, B 29 kvar, ursprung 23. Ingen bevisad minnesläcka eller återhämtningsfix. SwiftShader, olika faktisk spelprogression.
- [013](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46870808404) success, job 143424163746: Shibuya B/C/D, samma renderer och identiska före/efter spel-/kamera-/artistpositioner, inga pageerrors eller kontextförluster. Sex renderanrop per steg, median av sista fem, gl.finish wall-clock (inte hårdvaru-GPU-timer eller gameplay-FPS).

| 013 variant | Median ms vid steg 1–5 | Första Ultra: övergång / första render ms | Texturer sista 25% | Shaderprogram sista 25% |
|---|---|---|---|---|
| B (en DPR-ägare, behåll cache) | 2.9 / 5.7 / 2.0 / 1.4 / 1.2 | 2741.1 / 1783.9 | 29 | 33 |
| C (B + frigör premiumägda resurser) | 1.3 / 2.5 / 2.2 / 2.2 / 2.1 | 273.4 / 1103.7 | 24 | 33 |
| D (konstant 25%) | 3.7 / 1.3 / 3.4 / 1.2 / 1.3 | ej tillämpligt | 23 | 20 |

B:s 25%-median återhämtade sig i fryst scen trots kvarvarande cache; C inte tydligt bättre. Första Ultra-aktivering kan vara dyr; skillnaden mellan separata kontexter och små urval innebär att tiderna inte kan rangordnas robust. 013 mäter inte rörligt gameplay, Safari eller värme, och bevisar inte att 011/012:s gameplayregression är löst. Ingen fortsatt syntetisk optimeringsloop utan konkret produktproblem.

## Integrationsuppgift ULTRA-INT-01 (mål 0.71, öppen, ej påbörjad)
**Creator-beslut 2026-12-02 – 0.71:** ULTRA-INT-01 ska uttryckligen stå på listan i nästa utvecklingsförklaring och planering för Arena 0.71, med prioritet efter verifierad stabilisering av 0.70. Creator vill se grafikoptimeringen redan i 0.71-kandidaten om regressionstesterna tillåter det. Planera portering av 012 B (en upplösningsägare) och 011 (live kvalitetsreglage utan reset), med målet snyggare grafik och bibehållen spelbarhet. Ingen garanti om visuell vinst/FPS före fysisk verifiering; ingen motorväxling eller automatisk release. AI i huvudspelschatt ansvarar för att läsa detta och ta upp uppgiften i 0.71-listan utan att Creator behöver påminna. Om blockerad, redovisa orsaken och behåll uppgiften öppen. Detta är prioriteringsbeslut, inte start av kodbygge i Ultra Lab.

Prioritet: efter stabilisering av 0.70 och separat Creator-godkännande av kandidatens omfattning. Stör inte pågående 0.70 QA eller film-/karaktärs-QA.
1. Läs aktuell huvudspelkandidat, dess faktiska miljökällor, renderings- och grafikreglagekod, befintliga QA och skyddade referenser. Skapa separat versionskandidat; behåll gamla filer och gemensamma beroenden.
2. En central upplösningsägare per aktiv renderer. Ändra bara vid faktisk kvalitets-/viewportändring; undvik dubbelt setPixelRatio/setSize. Portera 011 live setter utan att återställa spelstatus eller profil. Behåll nuvarande standardutseende tills lägre DPR och visuella avvägningar godkänts. 011:s DPR .75/1.15/1.43/1.72/2 är endast labbvärden; inte automatisk produktstandard.
3. Automatisk regression i Arena/Shibuya/Castaway och eventuella nyare inkluderade miljöer: 25→0→50→75→100→25 under spel, återgång till samma pixelbudget, samma renderer/canvas/context, oförändrat spelstate vid setter, ingen reset av poäng/timer/energi, karaktärs-QA, ljud, replay, kamera, respons och befintlig progression. Kontrollera att skuggor/material återställs och att resize-skrivningar inte upprepas per frame. Mät första Ultra-övergång separat från stabilt spel. Ingen dyr shaderkompilering mitt i kritiskt hopp om det kan undvikas; eventuell ändrad tidpunkt för kvalitetsskifte kräver separat verifiering.
4. Fysisk testgrind när en kandidat finns: modern och äldre stödd mobil, Safari och relevant Android-browser om möjligt, porträtt/landskap, längre pass/värme, FPS/frame-time, kontroll, läsbarhet och kvalitetsväxling båda riktningarna. Dokumentera faktiskt testade modeller och resultat. Ingen garanti om 30/60 FPS eller lägsta stödd modell utan bevis. Creator behöver inte testa nu.
5. Ingen uppflyttning eller integration i stabil huvudprodukt utan tekniskt och visuellt godkännande. Bevara rollback. Om förbättringen inte håller i faktisk spelmiljö, avstå från den. Ny labbfas bara vid konkret blockerare.

## Skyddade labbreferenser
011 HTML 5156de4a46a0d50361c6ee846e4a94b50c52ac65; 012 HTML 934e599ea9168d6264c4392a639f44c364aaa479; premium-012 ae9c1c8e30de94afde4e9fb9c52e7cd55c102bda; 013 HTML b210b6bf869da70b4f032c0d46e6b1e8d8ac656f. Alla resultat i Actions och projektloggen; inget nytt labbbygge behövs nu.
