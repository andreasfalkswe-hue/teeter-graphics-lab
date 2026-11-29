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
- Användarens designbeslut: sikta på tre miljöstilar som är mycket olika varandra. Den befintliga Arena/manegen är alltid standardmiljön vid spelstart. Shibuya är en av testmiljöerna; tredje miljöprototypen är Castaway Island 0.01.
- Gemensamt miljövalsreglage: spelaren ska kunna svepa mellan miljöerna direkt i huvudmenyn. Vid val ska även hela huvudmenyn byta miljö, komposition, ljussättning och atmosfär, inte enbart bakgrund. Miljöspecifik entré, gemensam TEETER/Falkfire-identitet; ingen återanvändning av manegespotlights i Shibuya. Exakt reglage, övergångsanimation, kameraval och tredje miljö beslutas senare. Undvik att miljösvep stör spelgester; val sker i menyn. 
- ⚪ Planerad funktion i Environment Lab/huvudmenyns utvecklingschecklista. 🔒 Arena 0.50 och Shibuya 0.04 bevaras. Ingen implementation godkänd eller utförd i detta steg.

## Castaway Island 0.01 – checkpoint 2026-11-30
- Tredje miljöprototyp: liten öde sandö, två palmer, solnedgång, animerat hav och strandnära skum, moln och fåglar; separat meny utan manegespotlights. Classic och Cinematic 360° som testval, fasta styrsidor A/B; vidvinkel snarare än verklig fisheye. Fil environment-lab/island-001.html, senaste kodcommit 14b045e466145e88396551c0a5bf955caac566d4, blob b08a9d7f6fae7f133e80224d03b90ba333049c0a.
- 🟢 CI 46322037406 success, head 47e9f85f4a6f00bb6e045ce3704f9eac97d0c480: skyddad spelkod, orbit, classic, vågor av/på, pointerstart och porträttvy, inga pageerrors. Användaren godkänner första prototypen visuellt och funktionellt; exakta mobil-FPS ej uppgivna. 🔒 Bevara 0.01.
- ⚪ Framtida ödetaljer: två små röda krabbor som lekfullt jagar varandra i sanden och en papegoja som flyger mellan palmerna, eventuellt vilar kort. Ska inte störa spelet. Ingen ny byggstart godkänd.
- Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/island-001.html
- ⚪ Shibuya: diskret svart Falkfire-logga på byggnad som reklamteaser; inte dominerande. Ingen implementation godkänd.

## ⚪ Global Camera Modes – medellång sikt (beslut 2026-11-30)
Kameraval är en global spelarinställning, oberoende av miljö: Arena, Shibuya och Castaway Island ska alla erbjuda Classic (stabil vy med små följerörelser, standard) samt Cinematic Orbit (långsam 360°-rotation snett ovanifrån med filmisk vidvinkel). Användaren har provat rotationen i Island 0.01 och uppskattar spelkänslan; den är en prototyp, inte exklusiv för ön. Eventuell tredje Dynamic-kamera återstår att besluta. Live Camera och Replay Camera är separata funktioner med gemensamma kamerabanor där lämpligt; replay ska även erbjuda fri styrning. Skydda spelmekanik och touchstyrning vid visuell sidväxling. Ingen ny implementation godkänd nu.

## Castaway Island 0.02 – byggcheckpoint (2026-11-30)
- Användaren godkände version två: två lekfulla röda krabbor i sanden, en papegoja mellan palmerna och vit stor TEETER-titel mot havet i huvudmenyn. Bevara 0.01 och all godkänd spelfysik/kameraval.
- Ny fil environment-lab/island-002.html, commit 527cd52646b76f96f163469d1e06bc04bcdb4560, blob 923ada94e537c890baef7bc162eeb8924e7fe177. Två små procedurmodeller med ledade ben, klor, ögon och skugga; följer samma sandbana med eftersläpning som lekfull jakt. Röd/gul/blå ara med vingflax och sittpauser på palmerna, 17 s cykel. Grafikdetaljer enbart, ingen kollision med spelare. Menykamera flyttad upp/bakåt och blickpunkt justerad för vatten bakom rubriken, titel ren vit med diskret skugga, ingen ändring av spelkamerans kod. Syntax och jämförelse av playFrame, contactWindow/touch, frame core godkänd. Workflow 48d60815e87edb1a77c51e40064f712e28c2797d, CI för senaste revision inväntas vid detta checkpoint. Ingen direkt Codex-agent hittad.
- 🔒 Island 0.01 b08a9d7f6fae7f133e80224d03b90ba333049c0a; Shibuya 0.04 8bd887c672ba35d0bca8303e4cb68edfdae30164; Arena 0.50 21f9ba72db0a631d3d9dfcd73f255fa4df0af3f9, oförändrade. Kandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/island-002.html ; reserv https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/island-001.html . 🟡 Nästa test: vit titel läsbar med havet bakom, krabbor och papegoja, bibehållet flyt. Mobil-FPS ännu ej mätt.

## Castaway Island 0.02 – tekniskt verifierad
- CI 46322936881 success, head 527cd52646b76f96f163469d1e06bc04bcdb4560. Källkodsjämförelse, vit titel, två rörliga krabbor, ara i flykt/landning på andra palmen, Classic/Orbit, vågor av/på, verklig pointerstart och porträttvy godkända; inga pageerrors. Granskad slutlig menybild: hela stora vita TEETER-titeln över havet, ön nedanför till höger; mindre credit kan delvis överlappa palm. Djurmodeller stiliserade. Mobil-FPS ej mätt. 🟡 Väntar på användarens visuella test. 0.01 och övriga miljöer sparade; inget nytt bygge godkänt.

## Island 0.02 – användarfeedback
🟢 Godkänd visuellt. ⚪ Framtida förbättring: varierande riktning, rörelsebana, tempo och pauser för krabbor och papegoja; undvik identiska slingor. Ingen ny byggstart godkänd.

## ⚪ Menu Design Lab – miljöval i huvudmenyn (2026-11-30)
Användaren vill utveckla ett snyggt subtilt reglage/knappar för tre miljöer i huvudmenyn. Arena är alltid startmiljö; Shibuya och Castaway Island är alternativen. Förslag: diskreta vänster/höger-pilar, aktivt miljönamn, tre små lägesindikatorer, svep mellan miljöerna. Behåll stor TEETER-titel, Falkfire-identitet och separat startknapp. Vid miljöbyte ska menyns scenografi och ljussättning följa vald miljö. Börja med separat visuell menyprototyp baserad på Arena 0.50; visa användaren och få godkännande före integration i spelversion. Inga ändringar av Arena 0.50, Shibuya 0.04, Island 0.02 eller spelgeststyrning. Exakt placering och övergångar utvärderas visuellt. ⚖️ Balanserad för prototyp, 🧠 hög för integration. Ingen spelintegration godkänd nu.


## Checkpoint – två parallella labbtester (2026-11-30)
Användaren gav klartecken att bygga båda fristående labben, uttryckligen ingen integration i befintliga spelversioner. Menu Design Lab 0.01 (menu-lab/index.html, commit 2300b4809dec50e963b9327e66e901e4a6ad2100, blob 21a0b4181d53d649e95c5a60107c3fa670e030ea) använder riktiga levande 3D-förhandsvisningar från de tre sparade sidorna via same-origin iframe; en aktiv efter övergång, två kortvarigt under laddning/animation. Start alltid Arena, diskreta pilar, miljönamn, tre lägesprickar, svep, tangentbord, 720 ms perspektiv/rotateY-övergång i riktning mot nästa miljö; reducerad rörelse 150 ms. ENTER länkar till respektive befintliga separata spel, inte integrerad meny. CI workflow 2059e37a11b2a7b3c539d27ef397eada538f338f inväntas.
Master Lab 0.14 (master-lab-014.html, commit 4e7cbfe156de6806b97e75f8037d4d1d31cef33f, blob 36db08413983abbc288272a2c0f54798f2183e78) jämförbar artiststil med checkbox Individual artist style, 14 hopp-knapp. Endast ordinarie labbsekvenser, inte spelläge eller krasch. Kvinnlig artist minskar benens laterala avstånd, mål knäcentra ca 9,2 cm, fotledscentra ca 8,6 cm, mjuk fas 4–94%, bevarar sagittal riktning och fotrotation; faktiska meshgap kräver visuell kontroll. Manlig artist vänsterknä/foot lift ca 5,5 cm med tvåbens-IK under hopp 6 och 10, höger stödben oförändrat, återgång före nästa belastning. Syntax och playFrame/installOutfit jämförelse godkända. Workflow b2fbb1a2242dfe42badc40a64f604790e5be21f9 inväntas; full 14+8 regression samt individuella mätningar. Codex direkt agent ej hittad. Skyddade blobs verifierade: arena-050.html 21f9ba72db0a631d3d9dfcd73f255fa4df0af3f9; environment-lab/island-002.html 923ada94e537c890baef7bc162eeb8924e7fe177; environment-lab/shibuya-004.html 8bd887c672ba35d0bca8303e4cb68edfdae30164; master-lab-013.html c66747f57454a25eab23303294cbaaf7fea626c1.
Testlänkar: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/ och https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-014.html ; reserv Master Lab 0.13. Inga ändringar i spelversionerna. 🟣 CI pågår vid checkpoint.


## Checkpoint – labbverifiering efter första iterationen
- Master Lab 0.14 CI 46324540145 failure: nya artistmätningar passerade men ärvt kraschhuvudprov peakHead>.025 underkändes; publicering misslyckades pga saknat PIL. Korrigerad workflow e32a53ce52be528e8fd35b33b84259e96f944584, tätare tidsprover .35–1.1 s, samma krav, direkt JPEG. CI 46324890551 success, 14 ordinarie stickprov och 8 fullständiga krascher med kontakt/huvudrörelser, två brädsidor, kläder, inga pageerrors. Sju kvinnliga flygprov vid u=.42: knäcentrum 21.3–24.1 cm→9.2 cm; fotledscentrum 21.3–25.4 cm→8.6 cm; mittlårcentrum 21.3–22.8 cm→14.7 cm. Ledcentrum, inte mätning av faktisk luftspalt. Vänster fot lyft 5.5 cm, höger stödben 0 förflyttning i stickprov vid hopp 6 och 10; återgång innan kontakt, av/på test godkänt. Ingen ändring av kraschmotorik. Första matchade närbilderna granskade (1-5 on/off, 0-5 on): tydligare samlade lår men nederben beskurna, därför QA-kameran justerad för helkropp, workflow fa374f87d46a9481b460acb3aa9b0a465b55c43a. Kandidaten oförändrad.
- Menu Design Lab 0.01 första CI 46324647794 success, 5 byten (pilar, swipe och prickar), endast en iframe efter varje byte, korrekt länk, Arena efter omladdning, porträttvy, inga pageerrors. Granskade Arena, Shibuya, Island och Arena porträtt. Shibuya-titeln för genomskinlig mot ljusa zebraränder; förbättrad lokal kontrast och gemensam credit, versionstext dold i labbpreview, commit fd7e2a35072360f82ca2d73be4a21a44e95ac92e, blob 58c76c638abc8a1efe42fa01b190b6403344742e. Slutligt omtest 46324941410 pågår vid checkpoint. Förhandsvisningarna använder separata iframe-sidor; två WebGL-scener kort under övergång och laddtid/mobilprestanda återstår att kontrollera. Ingen integrerad övergång till spel, ENTER öppnar godkänd separat spelsida. Inga ändringar av skyddade versioner.

## Checkpoint – Menu Design Lab 0.01 och Master Lab 0.14 överlämning
- 🟢 Menu Design Lab 0.01 slutlig CI 46324941410 success, head fd7e2a35072360f82ca2d73be4a21a44e95ac92e. Slutlig Shibuya-menybild granskad: tydligare vit titel och diskret central kontrasttoning, gemensam FALKFIRE PRESENTS. Första CI testade alla miljöbyten, senaste körning samma verifiering. Mobilens laddtid, animationens flyt och användarens estetiska godkännande återstår. 🟡 https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/
- 🟢 Master Lab 0.14 CI 46324890551 success; individuella rörelser och samtliga tidigare 14 hopp/8 krascher verifierade, inga pageerrors. Närbildsworkflow 46325031118 success, granskade före/efter lår; underben beskurna, helkropps-omtag 46325172551 pågår. Kandidaten oförändrad. 🟡 https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-014.html ; reserv https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-013.html .
- 🔒 Inga befintliga spelversioner ändrade: Arena 0.50, Shibuya 0.04, Castaway Island 0.02 och Master Lab 0.13. Inget ytterligare bygge eller integration godkänt. Nästa steg är samlad användarfeedback på två separata labb.

## Checkpoint – användargodkännande inför nästa arbetsdag (2026-11-30)
- 🟢 Master Lab 0.14: användaren godkänner individuell benmotorik visuellt. Kvinnans samlade ben och mannens diskreta vänsterknälyft godkända i labbet. CI 46324890551 success, helkroppsgranskning 46325172551 success. Skydda 0.14 (blob 36db08413983abbc288272a2c0f54798f2183e78) och 0.13. Ingen integration i huvudspel godkänd ännu.
- 🟠 Menu Design Lab 0.01: användaren tycker upplägg och funktionalitet är snygga, men miljöbytet behöver bli mer följsamt med mjukare rotation. CI 46324941410 success. Behåll reglage, tre miljöer och Arena som start. Nästa separata menytest kan jämföra olika mjuka övergångar; exempelvis långsammare easing, kortare rotationsvinkel eller mjuk överlappning. Undersök också laddningspausen, som kan påverka upplevt flyt. Alternativen är förslag, inte beslutade. Spara 0.01 som referens innan ny version; ingen ny byggstart nu.
- 🔒 Arena 0.50, Shibuya 0.04, Castaway Island 0.02 och båda Master Lab-referenserna oförändrade. Nästa arbetspass: fortsätt i separata labb efter nytt klartecken. Användaren avslutar för kvällen. Inget bakgrundsarbete påstås.
