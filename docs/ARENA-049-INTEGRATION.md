# Arena 0.49 – integrationsunderlag
## Grind före bygge
0.10 är användarens godkända referens för 14 hopp och 8 krascher. 0.11 är kandidat för kläder/ansikte och behöver verifieringsresultat och visuellt godkännande innan dessa förs över. Användaren har gett klartecken att förbereda nästa fas på tung nivå. Arena 0.48 och Master Lab 0.10/0.11 får inte skrivas över.

## Källkodsanalys
- arena-048.html använder artist.glb; Master Lab använder två separata riggade GLTF-modeller. Bytet kräver kontroll av riggmappning, fotkontakt, hår, skinnade plagg och identitet vid Mollis.
- playFrame-funktionen i 0.48 och 0.11 har samma kodrader utom failure-grenen (förändrad kraschpose). Kontrollera även touch/release, kontaktfönster, game-energi, rotation, twist, kamera och audio utanför playFrame. Oförändrad playFrame utanför failure betyder inte att presentationens landningsfysik är identisk.
- Labbet har neutral studio, testpaneler, bench- och sekvensfunktioner; Arena har separat originalmiljö och förspel. Portera avgränsade funktioner, inte hela labbfilen. Undvik att ta in automatiska demohopp eller testreglage i spelets användargränssnitt.

## Föreslagen arbetsordning
1. Skapa separat Arena 0.49-kandidat utifrån Arena 0.48, kontrollera arena, ljus, intro, kamera och swipe. Baslinjeprov innan ändringar.
2. Portera godkända karaktärs-/hår- och klädfunktioner efter godkännande. Bevara spelaridentitet och återställning.
3. Portera brädans elastiska geometri med kontroll av golvkontakt, start/landning och padnormaler.
4. Portera presentationens motorik, balans, landning och kraschkontakt/huvudreaktion med separata regressionsprov. Reviewpose är sekvensspecifik; överför inte den som ny manuell rotationsalgoritm.
5. Kontrollera manuell spelmekanik: båda sidor, höjduppbyggnad, vertikal bakåtvolt, tydlig framåtswipe, skruv, Mollis, misslyckad timing, korrekt krasch och återstart. Jämför spelenergi och input mot 0.48.
6. Webbläsartester i liggande och stående mobilvy, fel-/assetkontroll, skärmbilder/video och statusfil. Användaren får en ny separat Safari-länk först efter tekniska kontroller. Original 0.48 kvar som reserv.
## Testgrind
Automatiska tester är inte visuellt godkännande. Rapportera faktisk status och begränsningar; särskilt klädgenomstick, FPS på iPhone, kroppskontakt och Arena-miljön. Inga betalda tjänster.