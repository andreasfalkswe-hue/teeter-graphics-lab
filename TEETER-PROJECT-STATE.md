# TEETER – projektstatus och överlämning
Uppdaterad 2026-11-29. Läs denna fil först när en ny TEETER-chatt startas. Kontrollera därefter senaste commits, tester och användarens senaste feedback. Denna logg är en levande källa, inte bevis på att senare arbete är slutfört.

## OBLIGATORISK STARTPROCEDUR – läs före varje nytt arbetspass eller chatt
Senast bekräftad 2026-11-29. Detta avsnitt gäller före äldre checkpoints. Vid ny chatt eller byte av modell/assistent: börja här, läs därefter senaste checkpoint längst ned och verifiera faktisk åtkomst. Tidigare tillstånd och verktygsnamn är dokumentation, inte en garanti för att varje ny session har samma verktyg eller behörigheter.

### 1. Åtkomst och samarbete
- Primär projektlogg (råtext): https://raw.githubusercontent.com/andreasfalkswe-hue/teeter-graphics-lab/main/TEETER-PROJECT-STATE.md
- Projektlogg i GitHub: https://github.com/andreasfalkswe-hue/teeter-graphics-lab/blob/main/TEETER-PROJECT-STATE.md
- Repo: https://github.com/andreasfalkswe-hue/teeter-graphics-lab ; branch main. Pages: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/
- GitHub-anslutningen har i denna session bevisligen tillåtit läsning av råfiler och träd, skapande och uppdatering av filer, arbetsflödesfiler, Actions-jobb och artifact-metadata. Använd anslutna GitHub-verktyg i aktuell session; upptäck deras aktuella schema vid behov. Verifiera med ett faktiskt läsanrop innan något påstående om saknad åtkomst. Vid misslyckande: prova stödda alternativ; skilj ett blockerat endpoint-anrop från saknad repoåtkomst. Begär inte omkonfiguration eller chattbyte utan belägg.
- Råfiler: https://raw.githubusercontent.com/andreasfalkswe-hue/teeter-graphics-lab/main/<filnamn> . Träd: https://api.github.com/repos/andreasfalkswe-hue/teeter-graphics-lab/git/trees/main (även recursive=1 har fungerat). För filuppdatering: hämta aktuell blob-SHA; använd rätt repository_full_name, path, sha, content, message enligt aktuellt verktygsschema. Skapa nya versionsfiler i stället för att skriva över godkänd kod.
- Actions: https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions . Direkt listning via vissa Actions-API-adresser nekades; den fungerande metoden är att workflow publicerar run_id, head_sha och status i test-status/<version>.json samt resultatfil. Läs råfiler och använd run_id för jobb/artifacts. Exempel: test-status/master-lab-008.json och test-status/master-lab-008-results.json; verifierad körning https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46296783750. Tom commit-status är inte ett bevis för att körningen saknas.
- Vid större förändringar: använd Codex/oberoende kodgranskning och webbläsartester där de faktiskt finns tillgängliga. Överlämna denna logg, versionsfil, commit och testkriterier till eventuella medhjälpare. Påstå aldrig att en partner är ansluten, har åtkomst eller har testat om detta inte är bekräftat. Spara inga tokens, lösenord eller andra privata uppgifter i det publika repot. Behörigheter styrs av anslutningen, inte av texten här.

### 2. Arbetskontrakt
- Ett redan godkänt bygguppdrag gäller genom hela arbetsfasen; användaren behöver inte upprepa "varsågod och bygg". Fortsätt med nästa oberoende uppgift under väntetid på verifiering, förbered regressionstester och återvänd till resultatet. Avsluta normalt med samlat visuellt sluttest eller ett verkligt hinder som kräver användarens beslut; redovisa om teknisk exekvering inte kan fortsätta. Lova aldrig arbete i bakgrunden efter avslutat svar utan en faktiskt tillgänglig funktion.
- Användaren är visuell kvalitetsansvarig; assistenten ansvarar för teknisk problemlösning, tester och versionshantering. Gör inte användaren till testoperatör för varje liten ändring. Kostnadsram 0 EUR.
- Spara och verifiera föregående godkänd version före varje bygge; rapportera alltid reservversion (med kopierbar Safari-URL) och ny kandidat. Arena 0.48 skyddad; ingen integration utan uttryckligt godkännande.
- Uppdatera projektloggen vid varje bygge, återkoppling, större beslut och inför chattbyte. Ge kort status, faktiskt utförda tester, begränsningar och nästa steg. Källkodskontroll, numerisk kontroll, webbläsartest och visuellt godkännande är olika saker.

### 3. Rekommendera lämplig intelligensnivå inför uppgifter
- Direkt/Instant: kort status, länkar, enkel feedback och mindre text-/UI-justeringar.
- Balanserad/Medium: normalt kodarbete, avgränsade funktioner, felsökning och testplaner.
- Tung/High (eller Extra High där tillgängligt): komplicerad fysik/rotation, ragdoll, flerpaketsbyggen, större integrationer och svåra regressioner. Nämn rekommendationen kort inför större uppdrag, utan att kräva att användaren byter nivå i onödan. I röstläget kan benämningarna skilja sig; kontrollera aktuell tillgänglighet i stället för att anta.
- Användaren vill få denna påminnelse och en tydlig versionssäkring i byggrapporten.

### 4. Aktuellt startläge
- Master Lab 0.07: visuellt godkänd reserv https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-007.html
- Master Lab 0.08: tekniskt verifierad kandidat, användaren säger att det ser bra ut hittills https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-008.html
- Arena 0.48: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-048.html
- Master Lab 0.09: byggd separat kandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-009.html med 14 ordinarie hopp + åtta kraschfall, webbläsarverifierad och redo för visuellt test; se senaste checkpoint. 0.08 och 0.07 bevarade.
- Master Lab 0.10: separat kandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-010.html ; kraschkontakt, huvud/nackreaktion, kläder, svikt. CI verifierad efter kontaktkorrigering; redo för samlat visuellt test. Arena-integration först efter visuellt godkännande av 0.10.
- Master Lab 0.11: tekniskt verifierad grafik-kandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-011.html ; väntar på visuell kläd- och ansiktsbedömning. Arena 0.49 integrationsunderlag finns i docs/ARENA-049-INTEGRATION.md; ingen ny Arena-fil byggd ännu.
- Master Lab 0.12: tekniskt verifierad fitted-klädkandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-012.html ; 0.11-kläder underkända, alla hopp och krascher visuellt godkända. Väntar på bedömning av 0.12-kläder, Arena 0.48 skyddad.
- Master Lab 0.13: sista klädkandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-013.html ; närbilder granskade, tröjfåll förbättrad, mindre visuella artefakter kvar. CI-status kontrolleras. 0.12 reserv; efter visuell bedömning vidare till Arena 0.49.
- Förslag på enkel öppningsfras i ny chatt: "Fortsätt TEETER enligt projektloggen." Om loggen inte går att hitta, använd råtextlänken ovan. 

## Arbetsflöde
- Svenska i dialogen. Användaren är artistisk/visuell beslutsfattare; assistenten ansvarar för kod, teknisk analys och testning.
- Bygg efter klartecken; undersökning och planering får inte förväxlas med publicering. Bevara godkända versioner och gör nya versionsfiler.
- Vid större förändringar: Codex-granskning där tillgänglig, automatiska regressionstester och visuell kontroll. Redovisa faktiskt utförda tester, blockerare och ej verifierade resultat.
- Arbeta vidare på oberoende godkända uppgifter under väntan på GitHub-verifiering när verktygen tillåter det; inget påstående om bakgrundsarbete mellan meddelanden.
- Kostnadsram 0 EUR; inga betalda tjänster utan uttryckligt godkännande.
- Varna om riskabla ändringar, skydda Arena, separera experiment i labbet. Användaren vill undvika upprepade klartecken i redan godkända arbetsfaser.
- Uppdatera denna logg efter större steg och inför chattbyte. Ge tidig förvarning när chatten verkar lång; exakt återstående chattkapacitet är inte synlig.
- Vid ny chatt: användaren kan skriva "Fortsätt TEETER enligt projektloggen". Läs loggen, kontrollera GitHub, fortsätt från nästa punkt utan att fråga om redan kända beslut.

## Versioner och källor
- Arena 0.48: arena-048.html, tidigare godkänd enligt projektets samtalshistorik.
- Official Trailer: teeter-official-trailer.html, tidigare godkänd enligt samtalshistorik.
- Master Lab 0.02: master-lab-002.html, bevarad.
- Master Lab 0.03: master-lab-003.html, commit c7a9064f13f7c009e9a140960d6db9f425b9e2f1. Publicerad i repository; källkod verifierad, fullständiga regressionstester och iPhone-rendering ännu ej verifierade.
- Testlänk: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-003.html
- Repository: https://github.com/andreasfalkswe-hue/teeter-graphics-lab

## Aktuell fas: Master Lab / Character Dynamics
Master Lab utvecklas separat innan integration i Arena. 0.02 har integrerade testsektioner för tricksekvenser, artister/poser, landning/fotkontakt, motorik/balans, kraschtest, brädtest och yteffekter. Natural är preliminär landningsprofil enligt tidigare samtal.
Användarens visuella feedback på 0.02: rörelserna är betydligt mer följsamma; kvinnans hästsvans sitter fel vid kinden. Prioritera testmiljön före korrigering av karaktärerna.

### 0.03 ändringar
- Gradin/publik och arenadekorationer dolda; neutral mörk studio och smal golvreferens.
- Fast orbitcentrum (0,0,0) mitt i brädans bas i visuella testlägen; pan av; zoomintervall utökat.
- Halvtransparent infällbar kontrollpanel, stående/liggande mobilanpassning, kameraåterställning.
- Karaktärer, hästsvans, rörelsemotorik och hoppfysik avsedda att vara oförändrade.
- Källkodskontroller genomförda: ny version, orbitcentrum, pan, dold arena, transparens, kameraknapp, vissa oförändrade funktionsrader och bevarad 0.02. Detta är inte fullständiga regressionstester.

### Nästa steg
1. Ta emot användarens visuella test av 0.03: 360-graders orbit, zoom, infällning under hoppserie, stående/liggande skärm.
2. Verifiera fullständiga regressionstester och vid behov korrigera testmiljön i ny version.
3. Korrigera kvinnans hästsvans (fäste vid huvudet, inte kinden) och verifiera dynamik vid paus/slowmotion.
4. Fortsätt Character Dynamics med visuell feedback, därefter integration först när godkänt.

## Bestående designbeslut
- Två artister i jeans och T-shirt; realistisk brädflex, avstamp, kroppsmotorik och kraftupptagning.
- Ljushopp med armar upp till apex; djup tuck med knän mot bröstet och händer vid smalbenen; öppen tuck för skruv, knän cirka 90 grader, utan att hålla knäna; tåsträckning; realistiska landningar och eventuell återhämtningssteg.
- Framåtvolt kräver tydlig swipe; vertikal swipe bakåtvolt. Senast godkänd känslighet bevaras.
- Mollis: bakåtvolt med framåtriktad förflyttning till motsatt brädände, där andra artisten lämnar plats.
- Äldre 2D-spår: Firebase 5.19 Experience Stars-regeltillägg (TEETER-5.19-firebase-tillagg.txt) tidigare uppskjutet; kontrollera aktuell status innan ändring. Ersätt inte hela regelverket. Separat från Master Lab.

## Projektcentral – historiska referenser
- [Fem sidor projektkarta (textarkiv)](docs/PROJECT-MAP-2026-11-29.md), original TEETER_projektkarta_2026-11-29_v3.pdf i ChatGPT-filbiblioteket.
- [21-punkters 3D-utvecklingsplan (textarkiv)](docs/3D-ROADMAP-0.47.md), original TEETER_3D_utvecklingsplan_0.47.pdf i filbiblioteket.
- Läs båda vid ny chatt tillsammans med aktuell projektstatus. Bevara historiska uppgifter som referens, inte aktuell status.
- Repositories: [Teeter](https://github.com/andreasfalkswe-hue/Teeter), [teeter-dev](https://github.com/andreasfalkswe-hue/teeter-dev), [teeter-graphics-lab](https://github.com/andreasfalkswe-hue/teeter-graphics-lab), [teeter-visual-reports](https://github.com/andreasfalkswe-hue/teeter-visual-reports).
- Falkfire Agent Lab och virtuell AI-studio är framtida utvecklingsspår; inga självständiga agenter påstås vara etablerade.
- GitHub-repot är publikt. Arkivera endast projektinformation avsedd för publicering; inga nycklar eller privata data.

## Senaste checkpoint – Master Lab 0.04
- Användaren bad före visuellt test om större text och större tryckytor, eftersom små knappar är svåra att läsa och trycka på. Infällbar panel kvar.
- Ny separat fil master-lab-004.html, commit 2bbcd2b099f8d32baea1e9300aa7dbabfe16133c. 0.03 bevarad. Paneltext 16 px, rubrik 19 px, knappar/select minst 44 px höga, större kryssrutor och reglage, responsiv panelbredd. Endast CSS och versionsetikett ändrade; modulens text jämförd oförändrad bortsett från versionen. Ingen visuell iPhone-verifiering eller full regression ännu.
- Aktuell testlänk: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-004.html. Ersätter 0.03 som nästa visuella test, inte som godkänd version.
- Nästa steg: användarens visuella test av läsbarhet, tryckytor, kameran och panelen; därefter hästsvans och övrig Character Dynamics enligt tidigare plan.
- Återkommande dokumentationsrutin: efter varje bygge, visuell feedback och större beslut; sammanfattning efter cirka 5–10 utvecklingsmoment, vid sessionsslut och inför chattbyte. Vid ny chatt läs loggen och kontrollera GitHub. Ingen exakt mätare för chattgräns eller automatisk uppdatering vid stängning.

## Checkpoint 0.05 – visuellt feedbackpass
- 0.04: kamera, zoom, kontrollpanel, kroppsmotorik, avstamp, knäarbete, balans, landningsdämpning, fotkontakt och prestanda goda enligt användaren. Krasch ej bedömd. Landningsarmar för nära lodrätt nedåt. Mer brädsvikt önskas. Brädans proportioner upplevs långa endast i labbet; användaren vill skjuta upp måttändring, Arena ser bra ut.
- Stillbild bekräftar kvinnans kala hjässa och sidoplacerade hästsvans. Manliga axlar för breda, kläder behöver förbättras. Dubbelgrupperad har återkommen hammareffekt enligt användarens video-feedback; videon ej analyserad bildruta för bildruta.
- 0.05 (b81ce8c3213a005348d8899a60d8327ad425806c): separat kandidat, hårfäste orienterat i artistens lokala riktning, större hårkappa, smalare manlig axelrigg, preliminära klädfärger och ärm/torsotäckning, återanvänder naturlig tuck i grupperade demohopp (tidigare enbart i Arena-läge), landningsarmar framåt i sekvenser. Brädmått och svikt oförändrade; Arena-fil orörd. Ingen full regression eller visuell verifiering ännu. Kläder är fortfarande vertexfärg, inte färdig klädmodell.
- Nästa test: hår från flera vinklar, dubbelgrupperad i slowmotion, axlar och landningsarmar. Senare separat klädpass, svikt och kraschtest.
- Alltid ge kopierbar fullständig Safari-URL till varje bygge. Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-005.html

## Checkpoint 0.06 – grupperad rotation och hår
- Användarens 0.05-feedback: landningsarmar godkända. Hammareffekt kvar, särskilt andra volten i dubbelgrupperad (litet uppsving, avvikande bana). Båda frisyrer upplevs som pottfrisyr/hjälm; hästsvansen behöver vara tjockare i proportion till håret. Axelproportioner ej uttryckligen bedömda. Brädmått och svikt uppskjutna.
- 0.06 kandidat: master-lab-006.html, commit 439cbc5576085fd669f3461b5cdf15d25eb0221b. Approximerat masscentrum från skelettsegment, mjuk korrigering av grupperade automatiska hopp i labbet (inte Arena-spelmekanik); äldre manuella modellförskjutningar används inte längre i dessa demohopp. Vinkelkurvan och gravitation oförändrade. Procedurmässig hårgeometri med ojämnheter och tonvariation, differentierad höjd och tjockare hästsvans. Landningsarmar och bräda bevarade. Visuell effekt ej verifierad; ingen full regression eller Codex-granskning genomförd i detta pass.
- Nästa test: dubbelgrupperad, särskilt andra volten i slowmotion; båda frisyrerna och hästsvansens volym. Kontrollera avstamp och landning efter masscentrumkorrigering. Testa krasch och senare brädsvikt/kläder separat.
- Testlänk: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-006.html (alltid kopierbar URL till Safari).

## Checkpoint – visuell feedback 0.06 och integrationssäkerhet
- Hammareffekten minskade i dubbelgrupperad men kvarstår. Användaren upptäckte även effekten i dubbel pikévolt; trippelgrupperad misstänks men ej verifierad. Effekten märks mindre i spelbar Arena enligt användaren.
- Viktigt: jämför automatisk sekvens i Master Lab med manuell Arena-rotation innan fler kompensationer införs. Undersök rotationscentrum, flygbana och vinkelkurvor var för sig. 0.06-korrigeringen är en kandidat, inte godkänd för Arena. Den gäller naturlig tuck, inte piké.
- Skydda Arena 0.48: inga överföringar av hela rörelsemotorn eller enskilda ändringar utan isolerade jämförelsetester och användarens godkännande. Bevara 0.05, 0.06 och Arena 0.48. Rapportera alltid föregående reservversion och kopierbar Safari-URL vid nya byggen.
- Ingen ny spelkod ändrad i detta feedbackpass. Nästa steg: jämförande teknisk undersökning; hårfeedback återstår.

## Checkpoint – godkända visuella delar i Master Lab 0.06
- Användaren godkänner båda frisyrerna och hästsvansens tjocklek och rörelse; behåll dessa. Landningarna ser bra ut, inklusive tidigare godkända landningsarmar. Bevara godkända förbättringar i kommande labbkandidater.
- 0.06 är visuell referens för hår och landningar, inte ett fullständigt godkännande av rotationsmotorn. Hammareffekt kvar enligt tidigare checkpoint. Arena 0.48 fortsatt skyddad; ingen automatisk integration.
- Ingen spelkod ändrad i detta feedbackpass. Nästa tekniska fokus är jämförelse av labbets automatiska rotation med Arena. Brädmått uppskjutna, svikt och kläder kvar som separata utvecklingspunkter.

## Checkpoint – återfunnet Rotation Lab 0.02
- rotation-lab.html finns kvar. Reglage för axel fram/bak (-45..45 cm, default -23), upp/ner (-45..45 cm, default -8), höft, knä, rygg, grupperingsstart/längd/öppning, tidslinje, 1–3 volter, slowmotion och stationärt/flygning. Gul axelmarkör. Äldre artist.glb. Saknar dedikerat pikéläge.
- Källkod jämförd: Rotation Lab använder separat smooth-kurva och manuella axeloffset; Master Lab automatiska sekvenser använder normaliserad viktad vinkelkurva; Arena spelrotation integrerar filtrerad vinkelhastighet baserad på tuck och momentum. Master Lab 0.06 masscentrumkorrigering gäller grupperad demo, inte piké. Skillnaderna är hypoteser för hammareffekt, inte visuellt verifierad grundorsak.
- Föreslaget nästa steg: separat Rotation Lab-kandidat med grupperad/piké, 1–3 volter, jämförbara vinkelkurvor och axelmetoder, masscentrumspår och mätning av avvikelse från parabola. Bevara originalet, Arena 0.48 och Master Lab 0.06. Ingen spelkod ändrad i undersökningen, inga webbläsartester utförda.

## Checkpoint – Rotation Review 0.03
- Användaren vill minimera mellanliggande godkännanden; leverera sammanhängande visuellt sluttest efter eget tekniskt arbete.
- Separat kandidat rotation-review-003.html, commit af62294b74405f12b8ccdcc9303bcdc0440a1c0f. Grupperad och piké, uppskattat masscentrum, viktad monoton rotationskurva, knapp som spelar båda dubbelvolterna i följd. Äldre artist.glb. Beräknad vinkelkurva testad numeriskt för båda stilar: två hela volter, monotont och ändliga värden. Inte visuellt webbläsarverifierad; inte faktisk exporterad film eller fullständig kontroll av masscentrumbana. Arena 0.48, Master Lab 0.06 och rotation-lab.html oförändrade. Kandidat endast för isolerad utvärdering.
- Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/rotation-review-003.html

## Checkpoint – Rotation Review 0.03 visuellt godkänd
- Användaren bedömer dubbelgrupperad och dubbel piké bakåt som perfekta i isolerade Rotation Review 0.03. Bevara denna version som godkänd rotationsreferens.
- Önskad detalj: piké ska öppna tidigare och mer explosivt. Befintligt open-reglage tidigarelägger öppningen men förlänger samtidigt öppningsfasen; separat öppningsduration behövs för oberoende explosivitet. Ingen kodändring ännu.
- Arena 0.48 och Master Lab 0.06 fortsatt orörda. Isolerad visuell godkännande innebär inte automatiskt godkännande för Arena-integration.

## Checkpoint – Master Lab 0.07
- Användaren godkände överföring av Rotation Review 0.03 till Master Labs hela voltserie. Ny separat kandidat master-lab-007.html, commit 33573155b21c937ff2e7b6232cc849cacb15af99. Grupperade och pikévolter utan skruv i automatiska sekvensläget använder review-posens ledmål, masscentrum i modellens lokala koordinater och viktad rotationskurva. Piké öppnar från 70% och är öppen vid 84% (tidigare review 78–100%); valda testvärden. Grupperad behåller review-timing. Skruvar och övriga stilar behåller tidigare motorik, godkänt hår och landningsarmar bevarade. Arena-fil orörd. Ingen automatisk överföring till spelmotor.
- Numerisk kontroll: rotationsvikter positiva, två hela rotationer normaliserat för båda stilar. Källkodskontroller genomförda, inte full webbläsarregression eller visuell verifiering. Nya karaktärsriggar och full serie behöver visuellt godkännande. 0.06 och rotation-review-003.html bevarade som referenser.
- Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-007.html

## Checkpoint – Master Lab 0.07 visuellt godkänd
- Användaren är mycket nöjd med Master Lab 0.07 efter visuellt test av den integrerade voltserien. Bevara 0.07 som godkänd visuell referensversion. Tidigare godkända hår- och landningsdetaljer bevaras.
- Arbetsflöde: isolerad utveckling och egna tekniska kontroller före samlat visuellt godkännande; minimera mellanliggande användartester. Rapportera reservversion och kopierbar Safari-URL.
- Arena 0.48 fortsatt orörd. Ingen automatisk integration; kräver separat test och godkännande. Master Lab 0.06 och Rotation Review 0.03 bevarade. Inga nya kodändringar vid detta godkännande. Kläder, brädsvikt och kraschtest kvar som separata punkter; brädmått uppskjutna.

## Checkpoint – Master Lab 0.08 och självständigt arbetsflöde
- Kandidat master-lab-008.html (2da51551ceb33d7d49577f1a9e1ef6fdf55123d7): asymmetrisk svikt och dämpad ringning, utökade kraschfaser och preliminära kläddetaljer med vertexfärg. 0.07 och Arena 0.48 bevarade. Webbläsarverifiering/video konfigurerade i .github/workflows/master-lab-008.yml (35d0acf2f0edbc8a8c79b16ef43f31a435f3876e). Resultat ej bekräftade vid byggtillfället.
- Användarens uttryckliga arbetsregel: fortsätt inom aktivt arbetspass med nästa oberoende punkt eller alternativa verifieringsvägar vid väntetid. Begär inte nytt byggkommando mellan delsteg. Återkom först vid verkligt behörighets-/beslutshinder eller färdigt visuellt sluttest. Skydda godkänd bas. Ett API-fel är inte i sig skäl att avbryta. Ingen påstådd bakgrundsexekvering efter avslutat svar.

- Verifieringsväg åtgärdad: 60d8b83cc693ee2d713632bef8de77dab32fb960 lägger till publicering av run_id och resultat i test-status/master-lab-008*.json enligt tidigare etablerat mönster. Direkta Actions-listningsadresser nekas av GitHub-anslutningen; kombinerad commit-status saknar poster och PR-filtrerad körningslista saknar träffar. Lokal Chromium kan inte nå GitHub Pages (DNS). Statusfiler har ännu inte publicerats vid kontroll.
- Separat numerisk kontroll (replikerad benchmodell, 240 Hz, 3 s, båda sidor, styrka .15/.65/1): fri maxsvikt 2.99/9.13/13.43 cm, belastad maxsvikt 0.60/0.60/0.63 cm, minsta golvavstånd 7.51 cm, dämpad ringning till nära noll. Ej full webbläsarverifiering eller validering av integrerad spelkontakt. Källkod jämförd: 0.07:s hår och godkända review-pos och timing samt bräddimensioner bevarade. Kandidat 0.08 ej slutgodkänd.

## Checkpoint – Master Lab 0.08 verifierad i GitHub Actions
- Workflow run 46296783750, attempt 1, head 60d8b83cc693ee2d713632bef8de77dab32fb960: success. Status och resultat publicerade i test-status/master-lab-008.json och test-status/master-lab-008-results.json. Inga pageerrors. Båda separata brädtester passerade: fri sida större utslag än belastad, positivt golvavstånd vid mätpunkterna. Tre kraschfall (bak, fram, sida) passerade segmentlängds- och ändlighetskontroller vid sekundärkontakt; fyra kedjor, max längdavvikelse 1.55e-7 m. Noll registrerade kontakter vid de samplade mätpunkterna; verklig kontaktrespons och realism kräver visuell bedömning. Kläd- och sekvensskärmbilder skapade enligt arbetsflödet, inte visuellt granskade av assistenten. Artifact 15324327035 (master-lab-008-review), innehåller webbläsarinspelning och testmaterial; ej inspekterad. Ingen fullständig sekvensregression eller iPhone-verifiering.
- 0.08 redo för användarens samlade visuella test; 0.07 kvar som godkänd reserv, Arena 0.48 orörd. Testlänk https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-008.html

## Checkpoint – Master Lab 0.09, automatisk kraschserie
- Bygguppdrag godkänt av användaren; 0.09 skapad i separat fil master-lab-009.html, commit 29a3f984a325e41772256a52e4909221e6aed173. Åtta tillagda fall: dubbelgrupperad under/överrotation, dubbel piké under/överrotation, sidokrasch, ofullständig skruv, framåt-/bakåtförskjuten felkontakt. Hela serien 22 moment (71.81 s vid 100%), endast ordinarie 14 (27.98 s), endast krascher 8 (44.31 s), eller individuellt. Felkontakt föregås av animerad flygning. Sekvensen använder 0.08:s kraschpose, kontakt- och lemlösare i separat demotillstånd; normal Arena-spelmekanik och isolerade kraschtester avsedda att vara kvar. Kraschduration 3.8 s oförändrad.
- Faktiskt utfört: JS-syntaxkontroll av modulen efter borttagna importdeklarationer, jämförelse av de 14 ursprungliga trickposterna, hår, reviewpose/timing och bräddimensioner. Numeriskt: alla 8 slutvinklar utanför 45° (60.2–97.4°); rotations- och skruvvinklar kontinuerliga modulo 2π mellan flygning och krasch. Ingen full browser-/kontakt- eller visuell verifiering ännu.
- Workflow .github/workflows/master-lab-009.yml, commit e8aa4d89abd22523058a6e4b641d2ead21a44db6. Testar 22/14/8 val, övergång till första krasch, samtliga 8 individuella animerade flygningar och krascher inklusive återhämtning, lemlängder, JS-fel, skärmbilder/video. Publicerar test-status/master-lab-009.json och master-lab-009-results.json. Kontrollera live status. Vid skapandet ännu inga statusfiler.
- Versionssäkring bekräftad mot Git-träd: 0.08 blob fb9b4bc922a85a3f030a77d1e9526731e7487627, 0.07 blob 3bf956c470c975a5b15facdbe739fd6a72461c73, Arena 0.48 blob 48d7a1a90d686bab3f4bf218fd560a887cb13a7c. Inga ändringar på dessa. Ingen extern Codex-granskning bekräftad.

## Checkpoint – Master Lab 0.09 verifierad
- Actions run 46298197660, första försöket, head e8aa4d89abd22523058a6e4b641d2ead21a44db6: success. Status och resultat publicerade i test-status/master-lab-009.json samt master-lab-009-results.json. Alla 8 individuella crashsekvenser completed:true, inga pageerrors. Testet validerar även 22/14/8 val och tidslinjeövergång till första krasch. Kontakter vid samplad tid: 0 i sex fall, 16 i ofullständig skruv, 88 i bakåtförskjuten felkontakt (solver-constraints, inte antal faktiska kroppskollisioner). Visuell kontaktrealism återstår.
- Separat numeriskt test av faktiska demoCrashFrame med förenklad vektormiljö, 120 Hz, 456 steg per fall: alla värden ändliga, slutrotation och slutskruv noll, slutpositionsavvikelse noll. Förenklad golvbegränsning, inte full kontaktfysik. Ingen självständig visuell granskning av inspelningen. 0.09 överlämnad för visuellt godkännande. 0.08 reserv, 0.07 godkänd referens och Arena 0.48 orörda.
- Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-009.html ; CI: https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46298197660

## Checkpoint – Master Lab 0.10
- Användarfeedback på 0.09: ordinarie hopp godkända; första 4–5 krascher ser bra ut, sista 3–4 svävar ibland. Önskar tydligare faktisk kroppskontakt, rikare huvud-/nackrespons vid rygg, mage och snedkrasch. Lägg till kläder, se över brädsvikt. Nästa fas: ny separat Arena-testversion först efter visuellt godkännande av 0.10.
- 0.10 kandidat skapad 7f5ac7dab5faf176f8f91b6baf4d1ceb6d15af42 och färdigställd b6cc069b16d298505f128a212608db57f438133f, blob aeb47b72fdee542490159bd2c97943bca8b19196. Kraschkontakt mäts med samplade vertexpositioner från skinnad kroppsyta mot plankans och padens aktuella geometri; tidsviktad vertikal korrigering, golvskydd, senare lateral avvikelse och riktad dämpad huvud-/nackreaktion. Detta är inte full mesh-kollision eller medicinskt exakt fysik. Jeans och T-shirt är separata extruderade skinnade ytor som delar skelettet med kroppen, inte helt fristående specialmodeller. Justerad asymmetrisk svikt (belastad 16%, fri 120% med tak 14.5 cm) och svag ringning, brädans dimensioner kvar. Hela biblioteket 22 moment, hår, reviewpose/timing bevarade. Syntaxkontroll OK. Ingen separat Codex-granskning bekräftad.
- Sex numeriska svikttest på faktiska funktioner: båda sidor, belastningsamplitud 5/10/14.5 cm, fri topp 6/12/14.5 cm, belastad 0.8/1.6/2.3 cm, efterringning 0.3/0.7/0.9 cm, mittpunkt 0, symmetrisk vänster/höger. Inte visuell/fullständig kontaktverifiering.
- Workflow .github/workflows/master-lab-010.yml commit 64c3475acc65e614feb94d58abdd03b52d7321c0. Testar båda artisters klädytor/samplingspunkter, brädlabb, alla 14 hopp via tidslinjesampling, åtta individuella fulla kraschförlopp, lemlängder och faktisk samplad meshkontakt (minsta absolut gap <6 cm under tidiga kraschprover), huvudreaktion, JavaScript-fel, skärmbilder/video. Status publiceras i test-status/master-lab-010.json och master-lab-010-results.json. Kontrollera live status. Vid byggtillfället ännu ej publicerad.
- Reserv 0.09 blob 6ac49a2a98da0b81765327a893305da55558cdaa, 0.08 fb9b4bc922a85a3f030a77d1e9526731e7487627, 0.07 3bf956c470c975a5b15facdbe739fd6a72461c73, Arena 0.48 48d7a1a90d686bab3f4bf218fd560a887cb13a7c bekräftat oförändrade. Inget Arena-bygge ännu. Tung nivå rekommenderad för senare integration.

- Första verifiering 46299613928 misslyckades på det nya kontaktkravet: båda klädskal per artist, 544 mätpunkter vardera, båda brädtest och 14 ordinarie tidslinjeprov passerade. Underrotation grupp närmaste samplade gap 4.0 cm; överrotation grupp 9.2 cm (krav <6 cm). Mätningen uppvisade ungefär dubbel förflyttning relativt korrigeringen. Kandidat reviderad i commit 8d9330488b7599297015c01d7d624bf79db0c867, blob ff84282da934a1923333166cdd39d380f084d1ec: uppdaterar skinnade meshars bind-matriser med updateMatrixWorld, förfinad kontaktjustering med extra pass, och framåtriktad huvudreaktion vid magkontakt. Ny CI krävs, tidigare misslyckade körning är inte ett godkännande. 0.09 och Arena är skyddade.

## Checkpoint – Master Lab 0.10 verifierad och redo för visuellt test
- Korrigerad kandidat commit 8d9330488b7599297015c01d7d624bf79db0c867 passerade Actions run 46299776582, status success; inga JavaScript-fel. Båda artister har 2 separata skinnade klädytor och 544 kroppsmätpunkter vardera. Båda brädtest, tidslinjeprov av 14 ordinarie hopp och samtliga 8 fulla kraschsekvenser passerade. Alla åtta hade vid minst ett samplat tidigt kraschögonblick minsta meshgap nära numerisk noll; huvudrespons uppmätt. Det är inte bevis på kontinuerlig kontakt, specifik pannkontakt, fullständig fysik eller visuell realism. Ingen självständig videogranskning eller iPhone-verifiering utförd. Separat numeriskt test av geometrisk plank-/padprojektion: 65 punkter, största avvikelse 1.26e-8 m mot den matematiska ytan. 
- Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-010.html ; CI: https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46299776582. Reserv 0.09 https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-009.html. Arena 0.48 samt 0.07–0.09 oförändrade. Nästa beslut: användarens visuella godkännande av kraschkontakt/huvud/nacke, kläder och svikt, därefter separat Arena-kandidat och fullständigare regression. Ingen Arena-integration utan godkännande.

## Checkpoint – visuell feedback Master Lab 0.10
- Användaren godkänner samtliga hoppsekvenser och kraschsekvenser i 0.10. Frys dessa som visuellt godkänd motorikreferens. Brädsvikt ej separat uttryckligen bedömd i detta feedbackpass.
- Två skärmbilder bakifrån visar att kläderna fortfarande ser kroppsmålade ut: hud synlig vid axlar och ärmar, ojämna polygonkanter, överdel följer säte och kropp för tätt. Användaren rapporterar dessutom brunt/hårliknande runt kvinnans ögon; det syns inte i de två bakifrånbilderna och behöver undersökas från framsidan. Önskar verkligt klädsnitt med separata silhuetter, täckta axlar, tydlig halsringning, ärmslut, tröjfåll och jeansmidja. Bevara godkänd frisyr/hästsvans så långt möjligt.
- Nästa kandidat 0.11: isolerat kläd- och ansiktspass, inga förändringar i hopp, krascher, kontroll eller brädmekanik. Undersök skinnade plagg med egen geometri och kontinuerliga kanter i stället för extruderade kroppstrianglar; testa front/bak/sida och rörelse för genomstick. Arena 0.48 fortsatt skyddad; 0.10 sparas som motorikreferens. Ingen ny kod byggd i detta feedbackpass.

## Checkpoint – Master Lab 0.11 verifierad; Arena-fas förberedd
- GitHub-åtkomst åter verifierad genom faktiska läs-/skrivanrop; tidigare påstående om saknad åtkomst var felaktigt. 0.11 skapad commit 6bde2b61b0f3df74ae528a9296f1c2524583e3ad, blob 03753d191b29a627b93e4532d5d6e8d0816cd045. Kläder konstruerade som separata ringbaserade skinnade ytor (torso, ärmar, midja, byxben), interpolerade skinweights från originalrigg; främre kvinnliga hårpartiet upplyft och bakåtflyttat. Ingen bekräftad visuell lösning på ögonproblemet eller genomstick. Motorik- och kraschsektioner jämförda oförändrade. 0.10 blob ff84282da934a1923333166cdd39d380f084d1ec, Arena 0.48 blob 48d7a1a90d686bab3f4bf218fd560a887cb13a7c bevarade.
- Actions run 46301944227, första försöket, head b501887da88daa53d2fc1c14fbf0c4ee9ae64172: success. Två skinnade plagg per artist, 544 mätpunkter vardera, båda brädtest, 14 ordinarie tidslinjeprov, alla åtta fulla kraschsekvenser och kontakt-/huvudreaktionskrav passerade, inga pageerrors. Stående-, sido- och tuckskärmbilder skapade enligt arbetsflödet, inte visuellt inspekterade. Test verifierar inte plaggens passform eller ansiktets visuella kvalitet. Testlänk https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-011.html ; CI https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46301944227.
- Användaren gav klartecken att fortsätta nästa fas på tung nivå. Under CI-väntan jämfördes Arena 0.48 och Lab 0.11: playFrame identisk förutom failure-gren, andra integrationsrisker i rendering, karaktärsrigg, kontroll och miljö. Integrations- och regressionsunderlag docs/ARENA-049-INTEGRATION.md commit 4d5fa9ad2a43df72b17d191aefc9df502367c1e2. Arena 0.49 är föreslaget kandidatnamn, ingen Arena-kod ändrad. Bevara tidigare överenskommen grind: visuellt godkännande av 0.11 innan kläder/ansikte överförs. Därefter fortsätt redan godkänd integrationsfas utan upprepade tekniska klartecken.

## Checkpoint – Master Lab 0.12, forskningsbaserat fitted-klädpass
- Användarens 0.11-feedback: alla volt- och kraschsekvenser godkända, finlir senare. Kläder underkända: stora öppningar vid axlar, puffiga och deformerade överdelar. Välj enklare åtsittande kläder utan kroppsmålad känsla. Användaren godkände research följt av bygge på tung nivå. Ansiktet/håret justeras inte ytterligare i detta klädpass.
- Referenser kontrollerade före bygge: Quaternius Universal Base Characters https://quaternius.com/packs/universalbasecharacters.html (CC0, humanoidrigg), Modular Character Outfits Fantasy https://quaternius.com/packs/modularcharacteroutfitsfantasy.html (kompatibla riggade plagg, fantasy snarare än jeans/T-shirt; endast del av paketet gratis), MakeHuman https://github.com/makehumancommunity/mpfb2/blob/master/docs/services/clothesservice.md och https://www.makehumancommunity.org/assets/creatingassets/makeclothes/introduction.html (dölj hud under täckande plagg, överför skinweights). Ingen ny extern modell importerad eller binärmodell visuellt inspekterad. Inga kostnader.
- Master Lab 0.12 master-lab-012.html commit 38ed0ee710643522d9439ff9d48c5d7285508704, blob aa5547a63567ad6b9740f852855a8a32c4b163cf. Åtsittande geometriska plagg skapas genom kontinuerlig klippning av originaltrianglar vid hals, ärmslut, midja och anklar; interpolerade skinweights vid skärningspunkter; separat ytgeometri 6–8 mm grundoffset, små veck och tjockare kant, stängande kantremsor. Synlig hud är separat klippt mesh, originalkroppens material döljs men originalmesh bevaras för fysiksampling. Ingen puffig ringmodell, ingen färg-only lösning. Fortfarande procedurmässig temporär klädmodell, inte professionellt modellerade jeans.
- Kontroller: modulsyntax passerar, motoriksektion identisk förutom versionsetikett, hår och kraschsektion identiska, originalkropp kvar som kontakt-/fotprov. Fotprov ignorerar nya synliga hudmeshen för att bevara referensen. 0.10 blob ff84282da934a1923333166cdd39d380f084d1ec, 0.11 blob 03753d191b29a627b93e4532d5d6e8d0816cd045, Arena 0.48 blob 48d7a1a90d686bab3f4bf218fd560a887cb13a7c bevarade. Workflow .github/workflows/master-lab-012.yml commit 22608093d662cdb78d860b1ad8c36df169926e8d verifierar mask, plaggkanter, båda brädtest, 14 ordinarie hopp via sampling och åtta fulla kraschsekvenser; posebilder/video. Resultat inväntas vid byggtillfället. Testlänk https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-012.html. Arena 0.49 först efter visuell klädbedömning, integrationsunderlag finns.

- 0.12 CI run 46303033852, head 22608093d662cdb78d860b1ad8c36df169926e8d, första försöket success. Båda artister 544 kontaktmätpunkter, två skinnade plagg och en synlig hudmesh; en dold referenskropp vardera. Plagg/kanttrianglar man 2430/456 T-shirt, 2070/220 jeans; kvinna 2806/448 T-shirt, 1928/144 jeans. Båda brädtest, 14 ordinarie tidslinjeprov, åtta fulla kraschsekvenser samt kontakt och huvudrespons godkända, inga pageerrors. Inte bevis på plaggens visuella passform. Separat closeup workflow .github/workflows/master-lab-012-closeup.yml commit 763ac0a1f48a1757b52cb13fb87d5b61d601f6ac, skapar tillfällig instrumenterad kamera lokalt i CI och små base64-JPEG för front/bak/sida/tuck; ej spelkod. Resultat ännu ej tillgängliga vid kontroll. Ingen självständig visuell kontroll påstådd.

## Checkpoint – Master Lab 0.13, sista klädpass före Arena
- 0.12 visuell feedback: kläder förbättrade men fortfarande kroppsmålade, särskilt kvinnans rygg och tröjans nederkant över sätet. Användaren godkände ett sista avgränsat försök. Stoppregel: om 0.13 inte är tydligt bättre, frys 0.12 som provisorisk klädnivå och gå vidare till Arena 0.49 efter visuell bedömning. Ingen ytterligare stor klädutvecklingsloop. Motorik godkänd och skyddad.
- GitHub-åtkomst åter verifierad genom faktiska läs- och skrivoperationer. Föregående påstående om saknad åtkomst var felaktigt. 0.13 byggd separat commit 64517a137555b4dbf3cf6efefb8a1cf2c1d90dbf, blob c66747f57454a25eab23303294cbaaf7fea626c1. Tröjans nederkant höjd från .535 till .578 av modellhöjd; jeans fortsätter till .600, överlappande under tröjan. Måttligt draperad nederdel utifrån uppmätt kroppstvärsnitt, utåtbegränsning 34 mm kvinna/24 mm man per axel före viktning. Liten fåll, halsringning justerad, ärmar kortade något, subtila tygveck och sömdetaljer. Ingen ny rigg, materialmask eller extern modell. Originalkroppen för fysik oförändrad.
- Syntaxkontroll godkänd. Jämförelse 0.12/0.13 visar att hela källkoden utanför installOutfit är identisk efter versionsetikett. 0.12 blob aa5547a63567ad6b9740f852855a8a32c4b163cf, 0.10 ff84282da934a1923333166cdd39d380f084d1ec och Arena 0.48 48d7a1a90d686bab3f4bf218fd560a887cb13a7c bevarade. Workflow master-lab-013.yml commit ae75334816f431e17defb6ed00546c654650b057 kör fulla kraschregressioner och 14 ordinarie tidslinjeprov. Separat jämförbar närbildsworkflow master-lab-013-closeup.yml commit ba8dd948404c7e7e0793e7072fc7ba884f27babb. 0.12:s kvinnliga bakifrån-bild kunde nu faktiskt hämtas och granskas; kroppsnära tröja över sätet bekräftad. 0.13-resultat inväntas. Testlänk https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-013.html.

- Egna visuella närbildskontroller genomförda på publicerade base64-JPEG för 0.13 kvinnans front, bak och tuck samt mannens bak. Jämförelse med 0.12 kvinnans bak visar tydligt kortare tröja över sätet, synlig separat fåll och något friare nederdel. Frontbild visar små hudfärgade märken på kvinnans lår (kan vara hand-/klädgenomstick, orsak ej verifierad). Plaggen är fortfarande tajta, och hästsvansen når nära ansiktet i tuck. Inte perfekt; stoppregel gäller. Användarens godkännande återstår. Ordinarie CI-statusfil ännu inte publicerad vid denna kontroll. Ingen Arena-kod ändrad.
