# TEETER – START HÄR / senaste arbetsläge
Uppdaterad 2026-11-29. Detta är den korta levande överlämningsfilen, inte historikarkivet. Läs denna först i varje ny TEETER-chatt och varje nytt arbetspass. Kontrollera sedan faktisk åtkomst, aktuella filer och testresultat; fortsätt inte från gamla statusuppgifter om senare arbete finns.

## Obligatorisk läsordning
1. Denna fil (TEETER-START-HERE.md).
2. [Arbetsmanual](docs/TEETER-ARBETSMANUAL.md): intelligensnivåer, färgstatus, verktyg, självständiga arbetspaket, versionssäkring och chattbyte.
3. [Projektlogg](TEETER-PROJECT-STATE.md): startprocedur och senaste checkpoints, historiska beslut.
4. Vid planering: [21-punkters roadmap](docs/3D-ROADMAP-0.47.md), [projektkarta](docs/PROJECT-MAP-2026-11-29.md). Äldre versionsstatus där ersätts av denna fil och nyare verifierade resultat.

## Senaste avslut
- 🟢 Dokumentationsarbete: arbetsmanual, självständiga arbetspaket/parallella projekt och kontinuitetsrutin sparade. Senaste dokumentationsuppgift: skapa denna startfil och länka den från manual och logg. Ingen spelkod ändrad i detta steg.
- 🟢 Senaste kodbygge: Arena 0.50, commit 7fc90ac53ff86c65d483efe0294a9ae9a9d0b294, blob 21f9ba72db0a631d3d9dfcd73f255fa4df0af3f9.
- 🟢 Senaste CI: Arena 0.50, run 46311711633, success, workflow head 4b391e4100d17e04ffea5985cd8b35062ebff557. Menykamera låst, titel/logga/credit, extra entréväntan, spelregression, tre krascher, porträttvy, inga pageerrors. Numeriska svikttester godkända. Se test-status/arena-050.json och test-status/arena-050-results.json.
- 🟡 Arena 0.50: användaren uttryckt stor nöjdhet med utvecklingen, men separat uttryckligt visuellt slutbesked för 0.50 saknas i loggen. Kontrollera endast kvarvarande meny, T-animation och brädsvikt vid behov. Ingen anledning att återtesta redan godkänd motorik från början.
- 🔒 Arena 0.49: godkänd spelmotorik, kontroll inklusive framåtrotation, krascher, kläder och hår. Svikt var knappt synlig; 0.50 adresserar detta. Blob c2b2be576a5adaaa38e0ef0ee0b54addc5a26a0f.
- 🔒 Master Lab 0.13: godkänd motorik/karaktärsreferens, 14 hopp och 8 krascher; blob c66747f57454a25eab23303294cbaaf7fea626c1.

## Testlänkar (Safari)
Kandidat: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-050.html
Reserv: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-049.html
Master Lab: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-013.html
CI: https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46311711633

## Nästa steg / väntande beslut
- ⚪ Användaren läser igenom roadmap och väljer nästa prioritering. Föreslagen ordning: tutorial (transparenta fingrar, ⚖️), trickidentifiering/poäng (🧠), träningsläge, Showcase/replay, progression och multiplayer. Inget nytt bygge godkänt ännu.
- 🔄 Föreslå längre sammanhängande arbetspaket och oberoende parallella delprojekt. Inom godkänt uppdrag: sköt tekniska tester och korrigeringar utan upprepade klartecken. Be om samlad visuell återkoppling, inte varje tekniskt steg. Inga påståenden om aktivt bakgrundsarbete utan faktisk funktion.
- 🟠 Showcase 0.06 separat tidigare godkänd referens; nästa 0.07 planerad, ej godkänd för bygge. Original 5-serien separat; kontrollera aktuell DEV/Public Beta innan ändring. Firebase Experience Stars 5.19-regeltillägg kvar; läs befintliga regler och infoga exakt tillägg, ersätt inte regelverket. Ingen Firebase-ändring gjord här.
- ⚪ Lång sikt: apprelease, VR Meta Quest, Falkfire AI Studio. Inget av dessa är ett pågående bygge.

## Verktyg och arbetssätt
GitHub läsning/skrivning och Actions/Playwright faktiskt verifierade. Codex tidigare auktoriserad enligt användaren, men direkt agentdelegering hittades inte vid senaste kontroll; kontrollera på nytt inför tung kodning och redovisa faktisk användning. Firebase-administration ej verifierad. Spara inga hemligheter. Följ ⚡ Direkt / ⚖️ Balanserad / 🧠 Hög och statusprickarna. Bevara godkända filer och ge kopierbara kandidat-/reservlänkar. Ingen ny kod utan användarens bygggodkännande.

## Underhåll av denna fil
Uppdatera denna korta fil vid varje avslutat bygge, betydande tekniskt test, användarbeslut, avslutat arbetspaket och före chattbyte, även om ingen ny kod skrivits. Ersätt föråldrad status i stället för att ackumulera hela historiken här; historiken ligger i projektloggen. Ange senaste faktiska uppgift separat från senaste kodbygge. Markera eventuella pågående tester, ej slutförda uppgifter, hinder och uttryckliga godkännanden. Läs tillbaka och verifiera uppdateringen. Vid inkonsekvens, kontrollera faktiska källfiler, senaste loggcheckpoint och CI innan statusbesked.

Startfras i ny chatt: "Starta TEETER-projektet via GitHub. Läs TEETER-START-HERE.md i andreasfalkswe-hue/teeter-graphics-lab (main) och följ dess läsordning."
