# TEETER – START HÄR
Aktuell överlämning 2026-12-01. Endast nuläge; historik i projektloggen. Ingen ny byggorder.

## Obligatorisk uppstart
1. Bekräfta faktisk GitHub-åtkomst till `andreasfalkswe-hue/teeter-graphics-lab`, main, genom att läsa en fil. En nekad endpoint betyder inte att all åtkomst saknas.
2. Läs [arbetsmanualen](docs/TEETER-ARBETSMANUAL.md), [samarbetsprofilen](docs/TEETER-SAMARBETSPROFIL.md), [backloggen](docs/TEETER-BACKLOG.md), [huvudversionsregistret](docs/TEETER-HUVUDVERSIONER.md) och senaste relevanta checkpoint i [projektloggen](TEETER-PROJECT-STATE.md). Kontrollera [Development Tree](development-tree.html).
3. Sök tillgänglig tidigare TEETER-kontext enligt samarbetsprofilen. Kontrollera senaste relevanta commits, källkod, PR, Actions och artefakter. Skilj historik från aktuella fakta; fråga endast om verkliga luckor.
4. Rapportera kort åtkomst, skyddade referenser, senaste beslut, väntande tester och 1–3 relevanta nästa uppgifter. Fortsätt redan godkänt arbete inom scope; uppstart i sig är inte bygggodkännande.

## Aktuell stabil referens – Arena 0.65
2026-12-01: Creator godkände Arena 0.65 efter praktiskt iPhone/Safari-snabbtest: ljud av/på upprepade gånger, växling mellan fönster, flikar och appar, därefter fungerande ljudknapp. Ny stabil speltestreferens, skyddas med nya versionsfiler framöver; 0.64 reserv, 0.61/0.62 Audio B bevaras. Automatisk CI 46704757219 verify/browser success, PR33 merge daca583140c045849caf132bae8172f43deed656. Ingen ny byggorder. https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-065-audio.html

## Aktuella referenser
- 🔒 Arena 0.61: skyddad huvudprodukt enligt registret. [Spela](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-061.html).
- 🔒 Arena 0.62 Audio B: tidigare praktiskt Creator-godkända speltestreferens, [Spela](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-062-audio-b.html). Ljud, poäng, statistik och spelarnamn fungerar på iPhone. Inte formellt uppflyttad i huvudversionsregistret; ursprunglig 062 och Audio Fix A är inte fungerande ljudreferenser. Ljudregressionens exakta rotorsak okänd. Läs [ljudhistoriken](docs/TEETER-AUDIO-HISTORY.md) före ljudarbete.
- 🔒 Performance Lab 0.03, Menu Lab 0.11, Master Lab 0.14 bevarade referenser. [Poängprotokoll](docs/PERFORMANCE-SCORING-002.md).
- 🔒 Official Trailer 1.0, Teaser 007 (Instagram publicerad enligt Creator) och Moon Teaser 005 (slutgodkänd, social publicering ej bekräftad) är tre separata produkter. Länkar i huvudversionsregistret. Moon 004 reserv. Inget ytterligare filmbygge godkänt.
- 🔒 Sound Lab 0.01: fas avslutad, vilande. Creator har fem individuella MP4 och är nöjd. Intro + fyra renderjobb success; [Actions 46650334872](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46650334872) paketpublicering failure vid kombinerad pixelformat/fps/frame-count-assertion, exakt värde okänt. [PR30](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/30) senaste Codex-granskning bbd92c8 completed utan nya fynd. Artefakt-ID och detaljer i ljudhistoriken; tidsbegränsade Actions-artefakter, inte permanent exportarkiv. Ingen omrendering, paketfix eller integration utan nytt uppdrag. [Labb](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/sound-lab/001.html).

## Versionsspärr – obligatorisk före bygge
Läs arbetsmanualens versionsspärr för 061/062 och ljudhistoriken. Skydda båda spelversionerna och deras delade beroenden; nya kandidater utgår från Audio B i nya filer. Backup `backup/protected-061-062-2026-12-01`. Verifiera SHA före/efter, fysisk iPhone-ljudtest före godkännande. Ingen överskrivning av gamla filer.

## Historiskt arbete – P01 Arena 0.63
- 🟡 Arena 0.63 Optimization: PR31 mergead till main 3d005ad97b5d900f190c310ae768110cf2cde67c efter Codex completed utan fynd på 65fb0127d4f540991fb5d6bda9573c6a5b942aa5 och Actions 46683900207 verify + browser success. Efter merge jämfördes alla 552 ursprungliga blobbar: endast tre projektdokument ändrade, 8 nya kandidatfiler. Ingen Firebase-ändring. Pages 46685268468 publicering startad, slutstatus ännu ej verifierad. Testlänk https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-063-opt.html; direkt webbläsaråtkomst ej verifierbar via verktyget. Två CI-test: Continue→meny 7285→5729 ms respektive 7246→6692 ms; Enter→spel 4942→6915 ms respektive 8145→11157 ms. Mätningarna är headless Chromium med få bildtidsprover (6–10), inte fysisk iPhone; ingen bevisad FPS-vinst och inträde i Arena långsammare i båda körningarna. WebKit verifierade ljudaktivering före Continue, Chromium testade start/Retry/Exit och SFX-kontext i tre miljöer. Bildtider för city/island saknas i loggen. Ingen påvisad hörbarhet på fysisk iPhone. Nästa: Creator A/B vid 25% grafik i 061/062 Audio B/063, kontroll musik före/efter Continue, SFX, input, starttid och FPS, Retry/Exit/appväxling; bevara referenser, ingen promotion eller nya funktioner före beslut.
- S01 Career/Performance, PR25 posefix, R01 Replay Studio och förenklad ljudstart väntar. Balanserad nivå för Creator-test, hög för eventuell ytterligare optimering.

## Arbetskontrakt
0 EUR. Creator styr vision och visuellt slutgodkännande; AI leder teknik, test och versionssäkring. Codex review-PR och Actions verifieras faktiskt. ⚡ Direkt / ⚖️ Balanserad / 🧠 Hög. Enkla interna labb, direkt hämtbara delartefakter, proportionerliga tester; full kontroll vid spelintegration och slutprodukter. Skydda godkända filer, inga nya byggen utan scopegodkännande. Firebase-administration och direkt agentdelegering måste verifieras separat. Ingen garanti för alla tidigare chattar eller framtida verktygsbehörigheter.

## Dokumentunderhåll
Startfilen ersätts vid checkpoint (1–2 sidor), projektloggen behåller historik, manualen permanenta regler, profilen samarbete, backlog öppna/vilande uppgifter, huvudversionsregistret slutgodkända produkter. Vid konflikt kontrollera senaste faktiska Creator-beslut och källor innan uppdatering. Läs tillbaka. [Backup före harmonisering](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/tree/backup/docs-before-harmonization-2026-12-01).

Startfras: ”Starta TEETER-projektet via GitHub. Läs TEETER-START-HERE.md i andreasfalkswe-hue/teeter-graphics-lab (main) och följ läsordningen.”
