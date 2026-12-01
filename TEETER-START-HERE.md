# TEETER – START HÄR
Uppdaterad 2026-12-01. Detta är en kort aktuell överlämning, inte historik. Ersätt innehållet vid varje checkpoint; lägg aldrig till historiska checkpoints här.

## Uppstart (obligatorisk)
1. Kontrollera faktisk GitHub-åtkomst till andreasfalkswe-hue/teeter-graphics-lab, main.
2. Läs [arbetsmanualen](docs/TEETER-ARBETSMANUAL.md) för permanenta regler.
3. Läs [samarbetsprofilen](docs/TEETER-SAMARBETSPROFIL.md) och följ dess kontinuitetskontroll: sök tillgänglig tidigare TEETER-kontext efter pågående arbete och senaste feedback utan att be användaren kopiera chatten.
4. Läs senaste relevanta checkpoint i [projektloggen](TEETER-PROJECT-STATE.md) (slutet av filen; äldre avsnitt är historik).
5. Läs relevanta öppna punkter i [backloggen](docs/TEETER-BACKLOG.md). Kontrollera senaste commits, aktuella filer och CI innan statusbesked. Vid planering: [roadmap](docs/3D-ROADMAP-0.47.md), [projektkarta](docs/PROJECT-MAP-2026-11-29.md), [designbeslut](docs/DESIGN-DECISIONS-2026-11-30.md).
6. Läs [Development Tree](development-tree.html), kontrollera dess källor och harmonisera senaste beslut med backlog, huvudversionsregister och projektlogg. Kontrollera faktisk åtkomst och rapportera eventuella avvikelser.
7. Rapportera kort åtkomst, skyddade referenser, senaste kandidat, väntande tester och nästa steg. Påminn om 1–3 relevanta öppna uppgifter. Fråga inte efter information som finns i dokumenten.

## Aktuella huvudprodukter
Läs [huvudversionsregistret](docs/TEETER-HUVUDVERSIONER.md) för senaste färdiga huvudprodukter. Uppdatera registret vid slutgiltigt produktgodkännande; ersätt föregående rad, inga labb eller kandidater.

## Senaste dokumenterade läge
- 🔒 Arena 0.61 skyddad; blob 6111d66579c94e6b7d3065b7c35df9fc6aa5be9a. [Spel](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-061.html). Ingen ny speländring godkänd i senaste trailerpasset.
- 🔒 Menu Lab 0.11 och Arena 0.52 tidigare visuellt godkända referenser; Menu 0.11 CI 46435794583 success.
- 🟡 Logo Lab 0.07 byggd, större utvecklingstext och mjukare kamera; slutlig visuell bedömning kvar. [Kandidat](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/logo-lab/007.html), [reserv 006](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/logo-lab/006.html).
- 🔒 Hype Teaser 006: render 46523591141 success, manifest verified. [Reserv](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/teeter-hype-006.html). Användaren såg fortfarande inte skylten; 007 korrigerar också Codex P2 (felaktiga frikopplade kolliderare).
- 🔒 **Teaser 007** tekniskt och visuellt godkänd. Teaser 007: användaren (Game Director & Creator) gav uttryckligt visuellt godkännande: 'Jag har tittat på videon och jag är jättenöjd.' Codex PR 19 completed, inga findings, source ebcedc9d3d16c5ac12b1002dc97c42fb3fe6039b. Actions 46526910803 success, alla fem jobb. Manifest fba4bf11ff0529820c9157b88936a5a557427b2d verifierat; web MP4 0ad63790eed447144e8c4fea0003cc7cc84f7bc2, Instagram MP4 122c138af674ab8d87903df68db7980ce4b52432 finns i main. Skyddad huvudprodukt. Instagram-nedladdning därefter bekräftad av användaren via separat nedladdningssida. Official Trailer separat, oförändrad. 005/006 reserver. [Webbfilm](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/teeter-teaser-007.html). [Instagram](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/teeter-teaser-007-instagram.mp4).

- 2026-12-01: Game Director & Creator bekräftar visuellt godkännande av Instagram-versionen av Teaser 007 samt att den publicerats på Instagram. Positiva kommentarer rapporterade, men ännu ingen konkret feedback; invänta och loggför sådan separat från speltestfeedback.

## Nästa steg
🟡 Creator testade Performance Lab 0.01 och önskade enklare arbetsordning. [Performance Lab 0.02](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/performance-lab/002.html), källkod 78ec4013d03bc5b41a9a87845b817a0b929b7952. Källkod återläst; JS-syntax och numeriska modelltester passerade. Codex PR 21: running vid kontroll. Ingen PR-utlöst Actions-körning hittad. Pages/Safari ej verifierat. [Codex PR 21](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/21). Creator bedömer 0.02 positivt. Aktuell poängmodell sparad i [Performance scoring 0.01](docs/PERFORMANCE-SCORING-001.md); läs före fortsatt diskussion eller 0.03. Nästa: trippelvolter, Mollis, överhopp; bekräfta ljushoppsregel. Invänta bygggodkännande. Krasch avslutar endast serie, inte 60 s. 0.01 reserv; Arena 0.61 oförändrad. Ingen spelintegration eller Firebase-ändring.

🟣 Moon 001 första körningen misslyckades efter 22m32s: logo/Arena-rendering passerade 21m12s, JFK 228 MB hämtad, FFmpeg afade d=.06/.08 ogiltig. Inga artefakter laddades upp. Retry-kandidat 2137075fdd9415738240f1262148548f68644df5: d=0.06/0.08 och övriga fade-durationer rättade; lokalt FFmpeg ljudfiltertest passerat. Återanvänder verifierat existerande 007 intro-artefakt 15432516615 (run 46526910803), inte ny logorendering. Tre jobb prepare (verklig JFK-klippning, tyst logo 0.01 original 15.3 s + snabb 6 s), render (endast Cinematic Arena), edit. Mellanartefakter före nästa jobb; kan köra om misslyckat jobb utan omrendering. Arkiv publiceras i media/teeter-logo/ efter verifierad slutfilm. PR23 @codex review begärd, ej färdigverifierad. Main push-run ID/status ej tillgänglig via connector, PR-run-sökning tom. Hörbar/visuell verifiering kvar; Arena 061 och 007 blobar kontrollerade oförändrade. [Workflow](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/workflows/moon-teaser-001.yml), [PR23](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/23), [kandidat](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/teeter-moon-001.html).

## Arbetskontrakt i korthet
0 EUR. Användaren styr vision och visuellt godkännande; AI ansvarar för teknik, tester och versionssäkring. ⚡ Direkt / ⚖️ Balanserad / 🧠 Hög. Skydda godkända versioner, ge kandidat- och reservlänkar, skilj tekniska tester från visuellt godkännande. Fortsätt redan godkänt oberoende arbete utan onödiga bekräftelser. Verifiera verktyg och behörigheter i varje session; tidigare åtkomst är inte garanti. Firebase-administration och direkt Codex-delegering ej verifierade. Ingen påstådd bakgrundsexekvering utan faktisk funktion.

## Underhåll
Startfilen ska vara högst cirka 1–2 sidor. Ersätt föråldrad status, uppdatera efter större beslut, bygge, test och före chattbyte. Historik och tekniska detaljer hör i projektloggen; permanenta regler i manualen; samarbetsmönster i samarbetsprofilen; öppna uppgifter i backloggen. Läs tillbaka och verifiera. Tidigare fullständig startfil finns i [säkerhetskopian](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/tree/backup/docs-before-cleanup-2026-11-30).

Startfras: ”Starta TEETER-projektet via GitHub. Läs TEETER-START-HERE.md i andreasfalkswe-hue/teeter-graphics-lab (main) och följ läsordningen.”
