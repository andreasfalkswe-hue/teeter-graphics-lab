# TEETER – Levande utvecklingslista
Aktuell efter Arena 0.61 och Teaser 007. Historiska checkpoints bevaras i projektloggen och Git-historiken. Ingen ny byggorder.

## Nästa prioriteringar (Creator 2026-12-01)
- 🔵 R01 Replay Studio och S01 Performance Mode: dagens prioriterade utvecklingsspår; Arena 0.62 är ny separat kandidat; Replay Studio återstår.
- 🟠 Player Name: sista visuella finishen.
- ⚪ Premiumgrafik: jämför motorer innan val och faktisk motorväxling; bevara befintlig grafikslider och spelmekanik.
- ⚪ Extern speltestfeedback på 0.61.

## Öppna eller vilande uppgifter
- 🟡 Labs / Performance Lab 0.03 bygggodkänd av Creator 2026-12-01, kandidat [003](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/performance-lab/003.html), source 4492e419f0fa818ebac387726be9896fcfdffbcf, blob a9b378a5397a5f929b7e16d9beb6c3c48f18b2ee. CI ba9463c8fdbe0b7181c778f1d77f94f7cc2809b0, [review PR24](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/24) @codex review begärd; Actions PR-run [46627971343](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46627971343) success (numerik och mobil Chromium); Pages/Safari ej verifierade. Återläst syntax och modelltester passerade: godkänd serie 4.65 före variation, krasch 4.30125, poängkonservering för fem scenarier, maxnivå 5. Exakt Arena 061 playFrame kopierad till huvudlös adapter, syntetisk styrning, 120 Hz, ingen grafik; 27 landningar (A14/B13), genomsnitt 69.4674 % relativ ballistisk maxhöjd; 5/10 landningar vid 9.2833/21.7083 s. Tidigare grov uppskattning 40–60 ersätts av denna villkorade mätning. Trickscenarier använder ljushoppstestets tider med 3.8 s tillägg per krasch, inte verklig trickfysik. 0.03 förblir isolerat labb; separat Arena 0.62-integration nu kandidat. Ingen Firebase-integration. 0.02 reserv; Arena-061, arena-play-061 och 002 SHA oförändrade. Nästa: visuellt labbtest, verklig Safari/3D verifiering, kalibrera variation och repetition, bekräfta ljushoppsregel och nivågränser. [Poängprotokoll](PERFORMANCE-SCORING-002.md). [Öppna labbet](../performance-lab/003.html).
- 🟡 Labs / Performance Lab 0.02: förenklad kandidat med 26 trick (nya förslag märkta), grundpoäng först, lokal sparning och kopierbar JSON till chatten, egna trick, 5/10 hopp eller 60 s simulering, separat 3D-referens. Multiplier är frivilligt experiment avstängt som standard, slutregler och nivågränser återstår. Källkod återläst; JS-syntax och numeriska modelltester passerade. Codex PR 21: running vid kontroll. Ingen PR-utlöst Actions-körning hittad. Pages/Safari ej verifierat. [Öppna labbet](../performance-lab/002.html). Reserv 0.01 bevarad.
- ⚪ Teaser 007: samla och loggför konkret extern Instagram-feedback när den kommer; positiva kommentarer hittills, ingen detaljerad feedback. Separat från speltest.
- 🟠 A04 Artist Design Lab: två verkliga modeller, Body Shape 0–100 med 50% grundgeometri, gemensamma reglage och touchrotation i 0.01. Tre artist-/stylevarianter via paletter; sex olika anatomier, klädsnitt, ansikte och hår kvar. Inga ändrade hoppmodeller.
- ⚪ A05 Level Beginner–Professional: nuvarande godkända motorik är referens 100%, mindre kontrollerad armföring/balans/hållning på lägre nivåer. Framtida Master/Artist Lab, ingen implementation eller poängpåverkan godkänd.
- 🟠 A02 Kvinnans armar skakiga i Ultra Lab/Shibuya enligt senaste feedback. Reproducera i samma motor och andra miljöer, jämför samma animationstid, utred interpolation/rigg/FPS. Orsak ännu okänd. Ingen ändring godkänd.
- 🟠 A03 Klädernas passform, hår och mer realistiska modeller: Master Lab 0.13 provisoriskt godkänd; mer realistisk anatomi/kläder senare. Undvik att riva upp godkända rörelser.
- 🟠 E01 Castaway Island 0.02 godkänd; varierade riktningar, banor, tempo och pauser för krabbor/papegoja kvar.
- 🔵 R01 Replay Studio: rörelsedata i stället för video; Free med begränsad rullande historik, Performance hela 60 s även vid krasch; Career-regel återstår. Play/Pause, tidslinje, spolning, slow motion, statisk/Orbit/Dynamic kamera. Minnesbudget och filformat öppna.
- 🟡 S01 Performance Mode: Arena 0.62 kandidat integrerar verkliga landningar, 60 s utan paus, multiplier och variation, kraschavdrag, Retry/Exit, sista hoppet med landningshjälp och resultat. Ingen höjdbonus eller Beginner–Professional i Performance. [Poängmodell](PERFORMANCE-SCORING-002.md).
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
- 🟡 S01 Performance End Menu: 0.62 kandidat – automatisk avstanning, glasmeny med Performance-bar, seriebonus och Variation Bonus, Personal Best, Retry, Statistics och Advanced Statistics, Main Menu. Watch Replay väntar på R01.
- ⚪ Playable Beta: definiera obligatoriska delmål och verifiera dem före godkännande; inga datum.
- ⚪ Labs: samla alla labb separat i Development Tree; inventering och exakta länkar återstår. Skilj verktygets tillgänglighet från utvecklingsstatus.

- 🟡 S01 Live Performance Indicator: 0.62 kandidat – nickname, diskret bar, timer och MULTIPLIER med fem intensiteter; ingen karriärnivå eller poängsiffra i normal Performance. Diagnostik via Advanced Settings av som standard. Kalibrera barens skala efter praktiska tester.
- 🟡 S01 Performance Statistics: 0.62 kandidat – totalt hopp, lyckade/unika trick, ljushopp, krascher, multiplier, trickfördelning, variation, exakt poäng och landningshistorik. Verifiera verklig trickklassificering, särskilt kroppspositioner och Gainer. Komplettera artistfördelning/längsta serie vid senare kalibrering.
- 🟡 S01 Player Profile: 0.62 lokalt personbästa per nickname, spelläge och miljö; Player ID, fullständig profil och Replay Library återstår. Inga Firebase-ändringar.
- 🟡 S01 Career Mode: grundversion i Arena 0.62 med eget spelläge, 60 s prestationsrunda, lokal Beginner-profil och antal avslutade rundor. Inga nivåtrösklar, upplåsningar eller ändrade animationer ännu.
- 🔵 Career Mode / Prioriterad ändring inför nästa Arena-version efter 0.62: slå ihop Performance Mode och Career Mode till ett enda Career Mode. Huvudmenyn får Free Mode och Career Mode. Behåll hela Performance-poängmotorn, 60 s, statistik, personbästa och framtida globala leaderboards inom Career, så prestationer även bidrar till framtida karriärprogression. Planeringsbeslut, ingen kodändring i 0.62; progressionströsklar kalibreras senare.
- 🔵 Career Mode / Framtida progression: Beginner → Intermediate → Advanced → Professional endast i Career. Kalibrera poängkrav, nivåövergångar, Player ID och profilpersistens efter Performance-test. Ingen fri manuell karriärnivå i artistinställningar.
- 🔵 Career Mode / Rörelsestil: Beginner visuellt mindre elegant (spretigare ben, armar, kroppshållning), stegvis mer kontrollerat till Professional. Nuvarande 0.61/0.62 artistanimationer är nära Professional och skyddad referens. Endast visuellt uttryck; samma styrning, landningstolerans, kraschrisk och poäng, inte svårare för nybörjare. Ingen animationsändring i 0.62.
- 🔵 Career Mode / Miljöupplåsningar inför Official Release: börja i Arena, prestationsgräns låser upp Shibuya, därefter Castaway Island. Delas mellan lägen, låst miljö i gråskala med stort lås och Locked – Unlock in Career Mode. Vid första upplåsning: lås öppnas, färger återkommer, New Location Unlocked. Trösklar och ljud öppna; ingen fanfar beslutad.
- 🔵 Playable Beta / Local Leaderboard: tidiga betaversioner lokal personlig high score per Player ID och miljö. Förbered data med miljö, läge, spelversion och poängmodellens version; ingen global synk ännu. Separat global testdatabas i sen beta är förslag.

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

- 🟡 S01 Arena 0.62: Creator godkände byggstart 2026-12-01. [Kandidat](../arena-062.html). Skyddad 0.61 + backup/arena-061-before-performance-062 vid 91cac3bb24e7b86d32da3e6b41e2fa65e3879587. Kandidatcommit 6dee61b6af4b9871635be251a58aaad77f23d9da. Huvudlös syntetisk fysiktest i Arena passerade: 26 landningar före deadline, 27 efter assisterad slutlandning, ingen extra launch, bräda stilla; Career 27, Free fortsatt 30. Syntaxkontroll passerad för kandidatkoden. [PR25](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/25) Codex completed, P2 poseklassificering öppet, [Actions 46631971168](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46631971168) success, [CI workflow](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/workflows/arena-062.yml) skapad; Chromium godkänt, Safari ännu ej verifierad. Vid dold flik avbryts tidsrunda utan rekord (testbeslut för att undvika pausmissbruk). Klassificering av pose från rotationsviktad tuck/hip/knee-proxy är preliminär. Slutlandningens assist rundar mot full volt/halvskruv. Performance-bar exponentiell skala preliminär. Inga höjdpoäng. Ingen Replay eller Firebase.


- 🔵 L01 Framtida extern ljuddesigner: originalmusik och SFX, separat ljudmaterial från aktiveringslogik. [TEETER ljudhistorik](TEETER-AUDIO-HISTORY.md).

- 🔒 Sound Lab 0.01 – Creator 2026-12-01 17:23 EET: nöjd för nuvarande behov, har alla fem filmklipp; utvecklingsfas avslutad, vilande tills nytt uppdrag. [Labb](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/sound-lab/001.html). [Actions 46650334872](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46650334872): verify och fyra renderjobb success, paketpublicering failure vid pixelformat/fps/frame-count-assertion (exakt felande värde ej verifierat här). Fem MP4 levererade separat i chatten, ingen ny rendering behövs. Artefakter: intro 15487418354 (run 46645791656), menu 15492660326, arena 15491972321, Shibuya 15493424646, island 15491628770 (run 46650334872). Artefakter tidsbegränsade, inte permanent MP4-arkiv; Creator har egna kopior. PR30 ej slutverifierad här; ingen fortsatt korrigering eller publicering utan nytt uppdrag. Godkännande av nuvarande behov, inte full teknisk slutverifiering eller spelintegration. Labbprincip i arbetsmanualen commit f58a65e3eef660911a7caf60cfaaa6ed1d3f961a. Ingen ändring av spelkod eller huvudversionsregister.
- ⚪ L01 Sound Lab framtida (vilande tills nytt uppdrag): varaktig ljudbibliotekspersistens, event triggers, mixbussar, miljöprofiler, dynamiska ljud, byte av spelmaterial utan att ändra ljudaktivering.
