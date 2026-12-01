# TEETER – START HÄR
Aktuell överlämning 2026-12-01. Endast nuläge; historik i projektloggen. Ingen ny byggorder.

## Obligatorisk uppstart
1. Bekräfta faktisk GitHub-åtkomst till `andreasfalkswe-hue/teeter-graphics-lab`, main, genom att läsa en fil. En nekad endpoint betyder inte att all åtkomst saknas.
2. Läs [arbetsmanualen](docs/TEETER-ARBETSMANUAL.md), [samarbetsprofilen](docs/TEETER-SAMARBETSPROFIL.md), [backloggen](docs/TEETER-BACKLOG.md), [huvudversionsregistret](docs/TEETER-HUVUDVERSIONER.md) och senaste relevanta checkpoint i [projektloggen](TEETER-PROJECT-STATE.md). Kontrollera [Development Tree](development-tree.html).
3. Sök tillgänglig tidigare TEETER-kontext enligt samarbetsprofilen. Kontrollera senaste relevanta commits, källkod, PR, Actions och artefakter. Skilj historik från aktuella fakta; fråga endast om verkliga luckor.
4. Rapportera kort åtkomst, skyddade referenser, senaste beslut, väntande tester och 1–3 relevanta nästa uppgifter. Fortsätt redan godkänt arbete inom scope; uppstart i sig är inte bygggodkännande.

## Aktuella referenser
- 🔒 Arena 0.61: skyddad huvudprodukt enligt registret. [Spela](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-061.html).
- 🔒 Arena 0.62 Audio B: senaste praktiskt Creator-godkända speltestreferens, [Spela](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-062-audio-b.html). Ljud, poäng, statistik och spelarnamn fungerar på iPhone. Inte formellt uppflyttad i huvudversionsregistret; ursprunglig 062 och Audio Fix A är inte fungerande ljudreferenser. Ljudregressionens exakta rotorsak okänd. Läs [ljudhistoriken](docs/TEETER-AUDIO-HISTORY.md) före ljudarbete.
- 🔒 Performance Lab 0.03, Menu Lab 0.11, Master Lab 0.14 bevarade referenser. [Poängprotokoll](docs/PERFORMANCE-SCORING-002.md).
- 🔒 Official Trailer 1.0, Teaser 007 (Instagram publicerad enligt Creator) och Moon Teaser 005 (slutgodkänd, social publicering ej bekräftad) är tre separata produkter. Länkar i huvudversionsregistret. Moon 004 reserv. Inget ytterligare filmbygge godkänt.
- 🔒 Sound Lab 0.01: fas avslutad, vilande. Creator har fem individuella MP4 och är nöjd. Intro + fyra renderjobb success; [Actions 46650334872](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46650334872) paketpublicering failure vid kombinerad pixelformat/fps/frame-count-assertion, exakt värde okänt. [PR30](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/30) senaste Codex-granskning bbd92c8 completed utan nya fynd. Artefakt-ID och detaljer i ljudhistoriken; tidsbegränsade Actions-artefakter, inte permanent exportarkiv. Ingen omrendering, paketfix eller integration utan nytt uppdrag. [Labb](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/sound-lab/001.html).

## Versionsspärr – obligatorisk före bygge
Läs arbetsmanualens versionsspärr för 061/062 och ljudhistoriken. Skydda båda spelversionerna och deras delade beroenden; nya kandidater utgår från Audio B i nya filer. Backup `backup/protected-061-062-2026-12-01`. Verifiera SHA före/efter, fysisk iPhone-ljudtest före godkännande. Ingen överskrivning av gamla filer.

## Aktuellt godkänt arbete – P01 Arena 0.63
- 🟡 0.63 Optimization skapad i isolerad gren `arena-063-optimization`, [PR31](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/31), head `65fb0127d4f540991fb5d6bda9573c6a5b942aa5`. Första CI verify success (46683452717), senaste head [Actions 46683900207](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46683900207) in_progress. Codex begärd för senaste head, invänta verifierat resultat. Inte mergead/publicerad vid checkpoint. Kodsimulering identisk i alla tre miljöer (27 Performance/Career, 30 Free); poängcache 2 beräkningar/201 simulerade uppdateringar; separat PB/Career-migrering testad. Samtliga 552 befintliga Git-blobbar oförändrade på kandidatgrenen, 15 skyddade SHA och backupgren verifierade. Ljudmotor, aktivering och gameplaylogik bevarade. Inga Firebase-ändringar. Faktisk iPhone-prestanda och hörbarhet återstår.
- Nästa: kontrollera PR31:s senaste Codex och Actions, åtgärda eventuella fynd inom optimeringsscope, verifiera skyddade filer och först därefter publicera separat testkandidat. Creator jämför på fysisk iPhone innan godkännande. Hög intelligensnivå vid korrigering, balanserad vid teståterkoppling.
- S01 Career/Performance-sammanslagning och PR25 posefix, R01 Replay Studio samt förenklad ljudstart väntar tills optimeringen är godkänd; ingen ny byggorder för dem. Sound Lab och Moon vilande.

## Arbetskontrakt
0 EUR. Creator styr vision och visuellt slutgodkännande; AI leder teknik, test och versionssäkring. Codex review-PR och Actions verifieras faktiskt. ⚡ Direkt / ⚖️ Balanserad / 🧠 Hög. Enkla interna labb, direkt hämtbara delartefakter, proportionerliga tester; full kontroll vid spelintegration och slutprodukter. Skydda godkända filer, inga nya byggen utan scopegodkännande. Firebase-administration och direkt agentdelegering måste verifieras separat. Ingen garanti för alla tidigare chattar eller framtida verktygsbehörigheter.

## Dokumentunderhåll
Startfilen ersätts vid checkpoint (1–2 sidor), projektloggen behåller historik, manualen permanenta regler, profilen samarbete, backlog öppna/vilande uppgifter, huvudversionsregistret slutgodkända produkter. Vid konflikt kontrollera senaste faktiska Creator-beslut och källor innan uppdatering. Läs tillbaka. [Backup före harmonisering](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/tree/backup/docs-before-harmonization-2026-12-01).

Startfras: ”Starta TEETER-projektet via GitHub. Läs TEETER-START-HERE.md i andreasfalkswe-hue/teeter-graphics-lab (main) och följ läsordningen.”
