# TEETER – Levande utvecklingslista
Aktuell 2026-12-01 efter praktiskt godkänd Arena 0.62 Audio B, avslutad Sound Lab-fas och slutgodkänd Moon 005. Historiska checkpoints bevaras i projektloggen och Git-historiken. Ingen ny byggorder.

## Avslutad ljudkorrigering
- 🟢 2026-12-01: Creator godkände Arena 0.65 efter praktiskt iPhone/Safari-snabbtest: ljud av/på upprepade gånger, växling mellan fönster, flikar och appar, därefter fungerande ljudknapp. Ny stabil speltestreferens, skyddas med nya versionsfiler framöver; 0.64 reserv, 0.61/0.62 Audio B bevaras. Automatisk CI 46704757219 verify/browser success, PR33 merge daca583140c045849caf132bae8172f43deed656. Ingen ny byggorder. https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-065-audio.html

## Nästa prioriteringar (Creator 2026-12-01)

- 🟡 Controller Lab 002 – Castaway Day (Creator 2026-12-01): Creator önskar praktiskt handkontrollstest i ljus dagsmiljö. Separat kopia av island-play-065-audio med samma adapter som 001, identisk touchparser, klart väder och klassisk kamera. [Safari-test](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/controller-island-002.html). Commit 0cd213ccf82a56884081b8d3c8f829217ce504ff. 001 Arena kvar som reserv. Fysisk DualSense/Safari och publicering ej verifierade. Ingen ändring av skyddad 0.65.

- 🟡 Controller Lab 001 (Creator 2026-12-01): separat minimal spelbar Arena 0.65-kopia med standard Gamepad API, två analoga spakar via befintlig touchparser, dödzon 0.14 och neutral återanslutning. [Safari-test](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/controller-lab-001.html). Commit 51ef403b92ef413086b1a5a0555fc9b51d9384f6. Skyddad Arena 0.65 oförändrad. Fysisk DualSense/Safari och spelkänsla återstår; Pages ej verifierad. Inga nya avancerade labbgränssnitt; Creator vill enbart ha praktiskt sluttest.
- 🟠 A06 Modell- och animationsintegritet (Creator 2026-12-01): kvinnans huvud försvinner efter några sekunder i de två senast Instagram-publicerade teasrarna enligt Creator. Gemensam renderkälla i Teaser 007 och Moon 005: hype-arena-005.html (Moon 005 återanvänder Moon 004-rendering). Orsak ej fastställd; ej observerat i spelet, men ej uteslutet. Obligatorisk kontroll inför nästa trailer/teaser: granska båda modellerna visuellt i färdig video genom hela sekvensen, inklusive huvud, hår, lemmar och kroppsform; komplettera med bildrutevisa kontroller av synlighet, skelettkoppling, ändliga transformvärden och avvikande deformation. För spelet: inventera befintliga rigg-/animationstester och komplettera luckor med längre stabilitets- och regressionstest i alla tre miljöer, båda artister, relevanta grafiknivåer, hopp, volter, skruvar, Mollis, landningar och krascher. Visuell kontroll utöver numerisk. Aktuella 0.64-tester saknar specifik långtidskontroll av modellintegritet. Inga ändringar i spelmotor eller publicerade filmer; ingen ny trailer eller byggorder. Testimplementation och exakt rotorsak återstår.
- 🟢 P01 Arena 0.63 Optimization (historisk checkpoint; ersatt av 0.65): PR31 mergead till main 3d005ad97b5d900f190c310ae768110cf2cde67c efter Codex completed utan fynd på 65fb0127d4f540991fb5d6bda9573c6a5b942aa5 och Actions 46683900207 verify + browser success. Efter merge jämfördes alla 552 ursprungliga blobbar: endast tre projektdokument ändrade, 8 nya kandidatfiler. Ingen Firebase-ändring. Pages 46685268468 publicering startad, slutstatus ännu ej verifierad. Testlänk https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-063-opt.html; direkt webbläsaråtkomst ej verifierbar via verktyget. Två CI-test: Continue→meny 7285→5729 ms respektive 7246→6692 ms; Enter→spel 4942→6915 ms respektive 8145→11157 ms. Mätningarna är headless Chromium med få bildtidsprover (6–10), inte fysisk iPhone; ingen bevisad FPS-vinst och inträde i Arena långsammare i båda körningarna. WebKit verifierade ljudaktivering före Continue, Chromium testade start/Retry/Exit och SFX-kontext i tre miljöer. Bildtider för city/island saknas i loggen. Ingen påvisad hörbarhet på fysisk iPhone. Historisk testplan; 0.65 är nu godkänd stabil referens.
- 🔵 R01 Replay Studio och S01 Career/Performance: planerade efter P01. Arena 0.62 Audio B praktiskt godkänd; Career/Performance förenas i senare separat godkänt bygge.
- 🟠 Player Name: sista visuella finishen.
- ⚪ Premiumgrafik: jämför motorer innan val och faktisk motorväxling; bevara befintlig grafikslider och spelmekanik.
- ⚪ Extern speltestfeedback på 0.61.

## Öppna eller vilande uppgifter
- 🔒 Performance Lab 0.03: bevarad poängreferens, integrerad i 0.62; CI 46627971343 success. Kalibrering av verkliga trick, variation och repetition kvar under S01. [Labb](../performance-lab/003.html), [poängprotokoll](PERFORMANCE-SCORING-002.md). 0.02/0.01 historiska reserver.
- ⚪ Teaser 007: samla och loggför konkret extern Instagram-feedback när den kommer; positiva kommentarer hittills, ingen detaljerad feedback. Separat från speltest.
- 🟠 A04 Artist Design Lab: två verkliga modeller, Body Shape 0–100 med 50% grundgeometri, gemensamma reglage och touchrotation i 0.01. Tre artist-/stylevarianter via paletter; sex olika anatomier, klädsnitt, ansikte och hår kvar. Inga ändrade hoppmodeller.
- ⚪ A05 Level Beginner–Professional: nuvarande godkända motorik är referens 100%, mindre kontrollerad armföring/balans/hållning på lägre nivåer. Framtida Master/Artist Lab, ingen implementation eller poängpåverkan godkänd.
- 🟠 A02 Kvinnans armar skakiga i Ultra Lab/Shibuya enligt senaste feedback. Reproducera i samma motor och andra miljöer, jämför samma animationstid, utred interpolation/rigg/FPS. Orsak ännu okänd. Ingen ändring godkänd.
- 🟠 A03 Klädernas passform, hår och mer realistiska modeller: Master Lab 0.13 provisoriskt godkänd; mer realistisk anatomi/kläder senare. Undvik att riva upp godkända rörelser.
- 🟠 E01 Castaway Island 0.02 godkänd; varierade riktningar, banor, tempo och pauser för krabbor/papegoja kvar.
- 🔵 R01 Replay Studio: rörelsedata i stället för video; Free med begränsad rullande historik, Performance hela 60 s även vid krasch; Career ska överta Performance-rundan enligt sammanslagningsbeslut; detaljregel för replay kvar. Play/Pause, tidslinje, spolning, slow motion, statisk/Orbit/Dynamic kamera. Minnesbudget och filformat öppna.
- 🟡 S01 Performance Mode: Arena 0.62 Audio B praktiskt godkänd; integrerar verkliga landningar, 60 s utan paus, multiplier och variation, kraschavdrag, Retry/Exit, sista hoppet med landningshjälp och resultat. Ingen höjdbonus eller Beginner–Professional i Performance. [Poängmodell](PERFORMANCE-SCORING-002.md).
- ⚪ T01 Tutorial med transparenta fingrar, träningsläge, fler trickkombinationer och förfinade Mollis-övergångar enligt roadmap; kontrollera vad som redan fungerar före ändring.
- ⚪ S02 Showcase vidareutveckling, jämför senaste kandidater mot godkänd referens innan nytt bygge.
- 🟢 L01 Audio B: 2026-12-01 – Creator godkänner Arena 0.62 Audio B i praktiskt iPhone-test: START WITH SOUND fungerar, musik fortsätter efter CONTINUE TO GAME, SFX fungerar under spel, poängsystem/spelkänsla, resultatstatistik och spelarnamn fungerar. Ljudregression löst i praktiskt test, exakt rotorsak ej fastställd. Behåll Audio B som fungerande referens; senare städa startsidans Enable/Restore Sound och extra startsteg utan att riskera ljudet. Ingen spelkod ändras. Kvar separat: PR25 poseklassificering P2 och Career/Performance-sammanslagning inför 0.63. [Godkänd testversion](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-062-audio-b.html).
- 🔵 L01 UI: förenkla Enable/Restore Sound och startflöde senare, bevara fungerande ljud.
- ⚪ P01 Prestanda: verkliga mobilmätningar av FPS, laddtid, minne och batteri; WebGPU ej godkänt visuellt.
- ⚪ O01 Originalspelet separat 5-serie: Firebase 5.19 Experience Stars-tillägg TEETER-5.19-firebase-tillagg.txt kvar enligt arbetsmanualen. Infoga på rätt ställe, ersätt inte hela reglerna. Kontrollera aktuell status innan ändring. Multiplayer/highscore/chatt och senare release separat.
- ⚪ F01 Framtida apprelease iOS/Android, VR och agentlabb enligt roadmap; inte krav för nuvarande menytest.
- 🟠 A02/C01/E01–E03: kontrollera endast eventuella kvarvarande miljö-, kamera- och armproblem mot 0.61 innan ny byggorder; äldre labbstatus är inte aktuell spelstatus.
- ⚪ Falkfire webbplattform och 3D Public Beta; inga datum beslutade.

## Designbeslut och utvecklingsgrenar 2026-12-01
- 🟡 Spelfysik: kontinuerlig förfining av etablerad grund.
- 🟡 Artister och animation: kontinuerlig förfining av etablerad grund.
- 🟡 Grafik och miljöer: kontinuerlig förfining av etablerad grund.
- 🔵 Duo Mode i 3D: koncept, ingen implementation. Legacy Duo – Technical Reference: inventera senaste fungerande äldre kod, Firebase-konfiguration/datamodell, Invite/Accept, anslutning, synk och tidigare arbetsprotokoll. Äldre funktion fungerade enligt Creator; källkod ännu ej verifierad. Anpassa senare till 3D-motorn, inte direkt till Arena 0.61.
- 🔵 R01 Replay Library: automatisk inspelning, inga notiser under spel; bibliotek under Player Profile/Player Name i Settings, max tre sparade repriser per Player ID. Save Replay, Download Replay; Export Video för sociala medier är förslag. Namnge/radera och välj ersättning när fullt (förslag), ingen automatisk radering. Externa filer räknas enligt föreslagen modell inte mot gränsen.
- 🟡 S01 Performance End Menu: 0.62 Audio B praktiskt testad – automatisk avstanning, glasmeny med Performance-bar, seriebonus och Variation Bonus, Personal Best, Retry, Statistics och Advanced Statistics, Main Menu. Watch Replay väntar på R01.
- ⚪ Playable Beta: definiera obligatoriska delmål och verifiera dem före godkännande; inga datum.
- ⚪ Labs: samla alla labb separat i Development Tree; inventering och exakta länkar återstår. Skilj verktygets tillgänglighet från utvecklingsstatus.

- 🟡 S01 Live Performance Indicator: 0.62 Audio B praktiskt testad – nickname, diskret bar, timer och MULTIPLIER med fem intensiteter; ingen karriärnivå eller poängsiffra i normal Performance. Diagnostik via Advanced Settings av som standard. Kalibrera barens skala efter praktiska tester.
- 🟡 S01 Performance Statistics: 0.62 Audio B praktiskt testad – totalt hopp, lyckade/unika trick, ljushopp, krascher, multiplier, trickfördelning, variation, exakt poäng och landningshistorik. Verifiera verklig trickklassificering, särskilt kroppspositioner och Gainer. Komplettera artistfördelning/längsta serie vid senare kalibrering.
- 🟡 S01 Player Profile: 0.62 lokalt personbästa per nickname, spelläge och miljö; Player ID, fullständig profil och Replay Library återstår. Inga Firebase-ändringar.
- 🟡 S01 Career Mode: grundversion i Arena 0.62 med eget spelläge, 60 s prestationsrunda, lokal Beginner-profil och antal avslutade rundor. Inga nivåtrösklar, upplåsningar eller ändrade animationer ännu.
- 🔵 Career Mode / Prioriterad ändring inför nästa Arena-version efter 0.62: slå ihop Performance Mode och Career Mode till ett enda Career Mode. Huvudmenyn får Free Mode och Career Mode. Behåll hela Performance-poängmotorn, 60 s, statistik, personbästa och framtida globala leaderboards inom Career, så prestationer även bidrar till framtida karriärprogression. Planeringsbeslut, ingen kodändring i 0.62; progressionströsklar kalibreras senare.
- 🔵 Career Mode / Framtida progression: Beginner → Intermediate → Advanced → Professional endast i Career. Kalibrera poängkrav, nivåövergångar, Player ID och profilpersistens efter Performance-test. Ingen fri manuell karriärnivå i artistinställningar.
- 🔵 Career Mode / Rörelsestil: Beginner visuellt mindre elegant (spretigare ben, armar, kroppshållning), stegvis mer kontrollerat till Professional. Nuvarande 0.61/0.62 artistanimationer är nära Professional och skyddad referens. Endast visuellt uttryck; samma styrning, landningstolerans, kraschrisk och poäng, inte svårare för nybörjare. Ingen animationsändring i 0.62.
- 🔵 Career Mode / Miljöupplåsningar inför Official Release: börja i Arena, prestationsgräns låser upp Shibuya, därefter Castaway Island. Delas mellan lägen, låst miljö i gråskala med stort lås och Locked – Unlock in Career Mode. Vid första upplåsning: lås öppnas, färger återkommer, New Location Unlocked. Trösklar och ljud öppna; ingen fanfar beslutad.
- 🔵 Playable Beta / Local Leaderboard: tidiga betaversioner lokal personlig high score per Player ID och miljö. Förbered data med miljö, läge, spelversion och poängmodellens version; ingen global synk ännu. Separat global testdatabas i sen beta är förslag.


- 🔵 Replay Studio / Cinematic Replay – Enhanced Graphics (Creator 2026-12-01): När replay utvecklas, utred separat högkvalitativ grafikprofil med bättre ljus, skuggor, material, reflektioner och filmiska kameror. Använd de fem Sound Lab 0.01 MP4-sekvenserna som visuell målbild. Utred även långsammare/offline-rendering vid eventuell videoexport, separat från realtidsreplay. Gameplay behåller prioritet på respons och stabila 60 FPS; ändra inte fysik, trick eller score. Påminn Creator vid start av Replay Studio. Utredningspunkt, ingen implementation eller kvalitetsgaranti ännu.

## Långsiktiga mål (Creator 2026-12-01)
- 🔵 Official Release: färdig produkt efter flera betaversioner, datum ej beslutat.
- 🔵 Official Release / Global Leaderboard: ny global lista vid lansering, tävlingsresultat nollställs; gemensam poängmodell, identitet, synk och skydd mot manipulation. Firebase-lösning utreds senare. Bevara sparade repriser om möjligt (förslag).
- 🔵 App Store: publicering för iOS, krav och distributionsplan återstår.
- 🔵 Android: publicering för Android, distributionskanal och krav återstår.
- ⚪ VR: tidigare roadmap-idé, separat framtidsspår, inte releasekrav.

## Releaseberedskap – lång sikt (Creator 2026-12-01)
- 🔵 Official Release / Teknik: utred paketering av befintligt webbspel för iOS och Android, native-integration, signering, byggkedja, enhetstestning, prestanda, offline och uppdateringar.
- 🔵 App Store / Google Play: utred företagskonton, avgifter, verifiering, testkrav, butiksmaterial, åldersklassning, granskningsregler och publiceringsprocess.
- 🔵 Official Release / Juridik: utred Finland/EU och målmarknader; GDPR, integritetspolicy, dataminimering, barn och åldersgränser, konsumentskydd, licenser för kod/musik/grafik, varumärke, eventuella köp och annonser. Kontrollera faktiska krav mot officiella källor innan release; juridisk rådgivning vid behov.
- 🔵 Official Release / Lanseringschecklista: dokumentera ansvar, kostnader, beslut, verifieringsbevis och blockerare; ingen publicering eller betalning utan Creator-godkännande. Inga datum eller affärsmodell beslutade.

## Skyddade referenser
- 🔒 Moon Teaser 005 – slutgodkänd 2026-12-01; separat marknadsföringsprodukt. [Webbfilm](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/teeter-moon-005.html) / [Instagram-nedladdning](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/teeter-moon-005-download.html). Moon 004 reserv, ingen ytterligare uppgift. Se huvudversionsregistret.
Arena 0.61, Teaser 007, Official Trailer separat, Menu Lab 0.11, Master Lab 0.14. Individuell benmotorik integrerad i 051/052; inte ny uppgift. Väder och meny redan utvecklade; verifiera specifika kvarstående behov, bygg inte om på grund av äldre status. Instagram 007 nedladdning bekräftad av användaren.

## Arbetsrutin
Följ TEETER-ARBETSMANUAL.md och START-HERE. Kontrollera aktuell spelkod och senaste test innan en osäker punkt behandlas som öppen. Påminn om 1–3 relevanta uppgifter. Inga nya byggen utan godkännande.

- 🟠 S01 kvarstående teknik: PR25 P2 poseklassificering vid twist; rätta i nästa godkända bygge, kontrollera faktisk tricktelemetri. Preliminär barskala, repetition/variation och assistregel kalibreras. Ursprunglig 062 CI 46631971168 success men Audio B är fungerande iPhone-referens. Ingen Replay/Firebase ännu.


- 🔵 L01 Framtida extern ljuddesigner: originalmusik och SFX, separat ljudmaterial från aktiveringslogik. [TEETER ljudhistorik](TEETER-AUDIO-HISTORY.md).

- 🔒 Sound Lab 0.01: fas avslutad och vilande enligt Creator 17:23 EET; fem individuella MP4 mottagna. Actions 46650334872 verify och fyra renderjobb success; intro från 46645791656 success. Publish job 142691496110 failure i tools/package-sound-lab-001.py rad 26: kombinerad pix_fmt=='yuv420p', avg_frame_rate=='30/1', nb_frames==target assertion; loggen visar inte vilket värde som avvek. Ingen verifierad ZIP/manifestpublicering. Codex PR30 bbd92c88062bd6ad388c46cc952d110263a79b49 completed utan nya eller aktuella unresolved findings; ursprunglig P2-tråd outdated. Artefakter intro 15487418354, menu 15492660326, arena 15491972321, Shibuya 15493424646, island 15491628770. Tidsbegränsade Actions-artefakter, Creator har egna kopior. Ingen omrendering, paketfix eller integration utan nytt uppdrag. Vid framtida behov: återanvänd befintliga MP4, inspektera ffprobe-värden per film, korrigera endast felande delsteg; leverera individuellt först.
- ⚪ L01 Sound Lab framtida (vilande tills nytt uppdrag): varaktig ljudbibliotekspersistens, event triggers, mixbussar, miljöprofiler, dynamiska ljud, byte av spelmaterial utan att ändra ljudaktivering.

- 🟢 Creator 2026-12-01: Controller Lab 002 godkänt på fysisk iPhone/DualSense, upplevs enklare än touch. AirPlay TV-spegling + DualSense lyckad. Meta Quest 3 Browser platt skärm med Quest-pekare/dragstyrning lyckad. Arena 0.66 integration föreslagen, ej byggd.
- 🟡 VR Lab 001: Creator godkände separat minimalt first-person WebXR-test i Castaway Day. [Quest Browser](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/vr-island-001.html). Commit 77224e47737a8b9b4a2059279e441c9c7ee57efc. Samma spelmekanik, XR stereo-loop och Quest vänster/höger spakar, följer artist A:s position utan påtvingad volt/skruvrotation av kamera; lokal avatar döljs i renderingen. Syntax och simulerad XR-axelmappning kontrollerade; fysisk immersive VR, bildfrekvens, perspektiv och Pages-publicering ej verifierade. 002 och 0.65 bevarade. Test sittande, kort, avbryt vid obehag.

## VR – framtida idéer (Creator 2026-12-01)
- Godkänt praktiskt: iPhone + DualSense, AirPlay till TV + DualSense (upplevs enklast), Quest 3 Browser på virtuell platt skärm med Quest-pekare/drag.
- VR Lab 001: första immersive WebXR-testet i Castaway Day. Prioritet: kontrollera förstapersonsperspektiv, huvudspårning, spakar, komfort, prestanda. Ingen ytterligare byggorder.
- VR Motion Mode: spelaren styr en artist, AI styr partnern. Knappfri geststyrning med Quest-kontrollernas 6DoF-position/orientering, hastighet och timing. Creator demonstrerar verkliga akrobatiska armsekvenser för ljushopp, bakåtvolt, skruv, öppning, landning; inga påhittade slutgester. Eventuell handspårning senare.
- Minimal kalibreringsmiljö: Creator i VR, assistent leder stegvis via telefonens röstchatt, muntlig feedback efter varje rörelse; lokal export av tidsstämplad rörelsedata för analys, ingen påstådd automatisk åtkomst till headsetet. Testa neutralposition, rörelseomfång, armsving, volt, skruv, landning, serie med AI-partner.
- VR Speed & Comfort: separat simuleringshastighet (preliminärt 25–100 %) och kamerarotation (stabil horisont / begränsad / full som opt-in); huvudspårning alltid realtid. Slow motion garanterar inte komfort. Kort sittande test, avbryt vid obehag; inga verkliga hopp/volter.
- VR Capture Mode: spela in Creator-rörelsereferenser för befintliga mobilriggar, retargeting/IK och tidskurvor; huvud och händer direkt mätbara, övriga leder endast skattade om extra tracking saknas. Validera visuellt före integration. Play Mode och Capture Mode separata.
- Bevara minimal labbprincip: bara praktiskt sluttest för Creator; Arena 0.65 och Controller Lab 002 skyddade. Arena 0.66 dual-control-integration fortsatt separat plan.

## VR – praktiskt test och spellägesbeslut (Creator 2026-12-01)
- 🟢 VR Lab 002 praktiskt godkänt i Meta Quest 3: immersive 3D, stabil stillastående vy, upprepade ljushopp utan upplevd yrsel under kort test. Creator beskriver närvaron som att styra sig själv. Båda Quest-spakarna fungerar; dubbelstyrning har en lärokurva men upplevs rolig och spelbar. Armrörelser behövs inte i nuvarande version. [Skyddad testreferens](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/vr-island-002.html). 001 hade odefinierad vrRig-referens, rättad till xrRig; 002 praktiskt laddad och fungerande.
- 🔵 Bevara tre alternativa VR-spellägen: (1) Solo – spelaren styr sin egen akrobat, AI styr partnern; framtida naturliga armrörelser som separat styralternativ. (2) Dual Control – spelaren styr båda akrobaterna via Quest-spakarna i first person, bevara den nu fungerande styrningen. (3) Multiplayer – två mänskliga spelare, en akrobat var; framtida nätverk/synk och kontrollmodell utreds separat. Solo och Multiplayer ännu ej implementerade. Inga ändringar i fungerande testfil eller Arena utan ny byggorder.


## Leaderboard och plattformsval – Creator 2026-12-01
- Registrera plattform/enhetstyp (mobil, PC, VR; TV-spegling behöver inte registreras), styrmetod (touch, gamepad, VR-joysticks, VR Motion), spelmiljö (Arena, Shibuya, Castaway Island) och kontroll-/spelläge (solo med AI, dual control, multiplayer) för framtida highscore-poster. Behåll även tidigare beslutade spel- och poängmodellversioner. Undvik onödiga enhetsidentifierare.
- Huvudmeny/inställningar: utred val av kompatibel styrmetod, VR-läge och miljö; automatisk identifiering där tillförlitligt, manuellt val där lämpligt. Leaderboard ska kunna filtreras på miljö, plattform och styrmetod; spellägesfilter föreslås. Gemensam lista kontra separata topplistor beslutas efter jämförande speltest och balansanalys. Faktisk aktiv styrmetod bör registreras, inte bara menyval. En ansluten spelkontroll (t.ex. DualSense) klassificeras som gamepad oavsett skärm; TV-spegling påverkar inte kategorin.
- Planeringsnotis under S01 Player Profile / Global Leaderboard samt huvudmeny och VR. Ingen kodändring, Firebase-ändring eller ny byggorder.
