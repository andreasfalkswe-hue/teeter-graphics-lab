# TEETER Ultra Realism Lab 0.01
2026-11-30 — fristående grafikexperiment; ingen integration i spelet.
## Godkänt uppdrag
Jämför Three.js WebGPU, Babylon.js och PlayCanvas på Arena, Shibuya och Castaway Island. Visa korta filmiska sekvenser från respektive huvudmeny in i tio sekunder hoppning och förslag på reglage. Använd redan godkänt material; försök bygga modeller själv innan ytterligare material efterfrågas. Kostnad 0 EUR.
## Bygge och rättvis jämförelse
- Gemensam 10-sekunders animation från Master Lab 0.14, 24 Hz, 241 prover, 54 glTF-kanaler, båda originalriggar, fitted T-shirts/jeans med ny tygtextur, hår och bräda med morph targets. Ingen ny anatomisk skulptering; nya material är en prototyp. Ingen spelinput i filmerna; A/B-zoner är UI-koncept.
- Ny procedural PBR-scengeometri: manegen med trä, stolsrader och rigg; Shibuya med fönster, skyltar, trafik och människor (statiska i 0.01); Castaway med sand, skum, vågform, två detaljerade palmer och solnedgång. Vatten har subtil rörelse men inte verklig vågsimulering/reflektion; djurliv från gamla Island är inte portat till den nya scenen.
- 3 s meny + 10 s hopp. Samma portabla GLB, kamera, tidslinje och jämförbar ljusdesign. Backend anges faktiskt; software-CI är inte mobilbenchmark. Mobile 1x och Ultra upp till 1.7x pixel ratio/2048 skuggkarta. Varje motor laddas separat (sidbyte), inget dubbelt GPU-minne avsiktligt. Endast första materialsats, inte utlovad fotorealism.
- https://andreasfalkswe-hue.github.io/teeter-graphics-lab/ultra-lab/
- Three.js r180 WebGPURenderer med WebGL2 fallback, Babylon 8.0.0, PlayCanvas 2.24.3. Testparametern backend=webgl väljer fallback. Faktisk WebGPU måste verifieras på kompatibel enhet.
## Källor / grafikforskning
- Three.js: https://threejs.org/manual/pages/webgpurenderer och https://threejs.org/docs/pages/ShaderMaterial — befintlig GLSL ShaderMaterial fungerar inte direkt i nya renderern; TSL behövs för egen shader. GLB standardmaterial fungerar som gemensam grund.
- Babylon: https://doc.babylonjs.com/setup/support/webGPU — WebGPU + WebGL, fallback väljs före resursbygge.
- PlayCanvas: https://developer.playcanvas.com/user-manual/engine/standalone/ och https://developer.playcanvas.com/user-manual/animation/playing-animations/ — standalone WebGPU/WebGL2 och GLB-animation.
- MakeHuman/MPFB kärnassets CC0: https://static.makehumancommunity.org/about/license.html . Nästa artistspår: separata högre detaljerade basmesh, anatomisk modell, riktiga jeans/T-shirts, hud/ögon/hår; retargeta godkända rörelser och testa fotkontakt, ingen ändring av mekanik. Kontrollera varje extra assets licens.
- Poly Haven CC0: https://polyhaven.com/license . Kandidater för nästa PBR-studie: https://polyhaven.com/a/wood_floor , https://polyhaven.com/a/clean_asphalt , https://polyhaven.com/a/sand_03 , https://polyhaven.com/a/noordhoek_sunset . Inte importerade ännu. 1–2K material först, IBL (HDRI) separat från backdrop, skuggning, komprimering/LOD, realistiska vattenreflektioner och palm-/stadstillgångar. Licens och faktisk visuell kvalitet kontrolleras före inkludering.
## Verifiering
Asset-CI 46358703818 success, head 98f341db6a3428fe1665dfd64e8bdc426563f3b1. Första körning 46358273696 failed pga GLTFExporter animation root; löst via gemensam scene. Asset report i assets/report.json (6,617,332 byte artister; 1,878,404 Arena; 2,902,356 Shibuya; 2,099,036 Island; inga pageerrors). Engine-CI 46358819934 pågår vid första checkpoint; tre motorer × tre miljöer, poseförflyttning, skärmbilder, tidslinje och porträttvy. Filmworkflow producerar tre 13 s MP4 (12 fps offline, 854×480) först efter godkänd engine-CI. Liveviewer har alla 9 val. Inga påståenden om färdig film förrän faktiska filer verifierats.
## Skyddade referenser
Arena 0.50, Shibuya 0.04, Castaway 0.02, Master Lab 0.14 och Menu Design Lab 0.01 ändras inte. Ingen separat Codex-agent hittad. 
