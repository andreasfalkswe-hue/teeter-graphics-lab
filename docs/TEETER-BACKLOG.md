# TEETER – Levande utvecklingslista
Aktuell efter Arena 0.61 och Teaser 007. Historiska checkpoints bevaras i projektloggen och Git-historiken. Ingen ny byggorder.

## Nästa prioriteringar (Creator 2026-12-01)
- 🔵 R01 Replay Studio och S01 Performance Mode: dagens prioriterade utvecklingsspår; kontrollera Arena 0.61 före byggorder.
- 🟠 Player Name: sista visuella finishen.
- ⚪ Premiumgrafik: jämför motorer innan val och faktisk motorväxling; bevara befintlig grafikslider och spelmekanik.
- ⚪ Extern speltestfeedback på 0.61.

## Öppna eller vilande uppgifter
- 🟡 Labs / Performance Lab 0.03 bygggodkänd av Creator 2026-12-01, kandidat [003](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/performance-lab/003.html), source 4492e419f0fa818ebac387726be9896fcfdffbcf, blob a9b378a5397a5f929b7e16d9beb6c3c48f18b2ee. CI ba9463c8fdbe0b7181c778f1d77f94f7cc2809b0, [review PR24](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/pull/24) @codex review begärd; Actions PR-run [46627971343](https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46627971343) success (numerik och mobil Chromium); Pages/Safari ej verifierade. Återläst syntax och modelltester passerade: godkänd serie 4.65 före variation, krasch 4.30125, poängkonservering för fem scenarier, maxnivå 5. Exakt Arena 061 playFrame kopierad till huvudlös adapter, syntetisk styrning, 120 Hz, ingen grafik; 27 landningar (A14/B13), genomsnitt 69.4674 % relativ ballistisk maxhöjd; 5/10 landningar vid 9.2833/21.7083 s. Tidigare grov uppskattning 40–60 ersätts av denna villkorade mätning. Trickscenarier använder ljushoppstestets tider med 3.8 s tillägg per krasch, inte verklig trickfysik. Ingen Arena/Firebase-integration. 0.02 reserv; Arena-061, arena-play-061 och 002 SHA oförändrade. Nästa: visuellt labbtest, verklig Safari/3D verifiering, kalibrera variation och repetition, bekräfta ljushoppsregel och nivågränser. [Poängprotokoll](PERFORMANCE-SCORING-002.md). [Öppna labbet](../performance-lab/003.html).
- 🟡 Labs / Performance Lab 0.02: förenklad kandidat med 26 trick (nya förslag märkta), grundpoäng först, lokal sparning och kopierbar JSON till chatten, egna trick, 5/10 hopp eller 60 s simulering, separat 3D-referens. Multiplier är frivilligt experiment avstängt som standard, slutregler och nivågränser återstår. Källkod återläst; JS-syntax och numeriska modelltester passerade. Codex PR 21: running vid kontroll. Ingen PR-utlöst Actions-körning hittad. Pages/Safari ej verifierat. [Öppna labbet](../performance-lab/002.html). Reserv 0.01 bevarad.
- 🟡 Trailer & Teaser / Moon Teaser 001: Moon 001 första körningen misslyckades efter 22m32s: logo/Arena-rendering passerade 21m12s, JFK 228 MB hämtad, FFmpeg afade d=.06/.08 ogiltig. Inga artefakter laddades upp. Retry-kandidat 2137075fdd9415738240f1262148548f68644df5: d=0.06/0.08 och övriga fade-durationer rättade; lokalt FFmpeg ljudfiltertest passerat. Återanvänder verifierat existerande 007 intro-artefakt 15432516615 (run 46526910803), inte ny logorendering. Tre jobb prepare (verklig JFK-klippning, tyst logo 0.01 original 15.3 s + snabb 6 s), render (endast Cinematic Arena), edit. Mellanartefakter före nästa jobb; kan köra om misslyckat jobb utan omrendering. Arkiv publiceras i media/teeter-logo/ efter verifierad slutfilm. PR23 @codex review begärd, ej färdigverifierad. Main push-run ID/status ej tillgänglig via connector, PR-run-sökning tom. Hörbar/visuell verifiering kvar; Arena 061 och 007 blobar kontrollerade oförändrade. [Kandidat](https://andreasfalkswe-hue.github.io/teeter-graphics-lab/teeter-moon-001.html). Teaser 007 förblir huvudprodukt.
- ⚪ Teaser 007: samla och loggför konkret extern Instagram-feedback när den kommer; positiva kommentarer hittills, ingen detaljerad feedback. Separat från speltest.
- 🟠 A04 Artist Design Lab: två verkliga modeller, Body Shape 0–100 med 50% grundgeometri, gemensamma reglage och touchrotation i 0.01. Tre artist-/stylevarianter via paletter; sex olika anatomier, klädsnitt, ansikte och hår kvar. Inga ändrade hoppmodeller.
- ⚪ A05 Level Beginner–Professional: nuvarande godkända motorik är referens 100%, mindre kontrollerad armföring/balans/hållning på lägre nivåer. Framtida Master/Artist Lab, ingen implementation eller poängpåverkan godkänd.
- 🟠 A02 Kvinnans armar skakiga i Ultra Lab/Shibuya enligt senaste feedback. Reproducera i samma motor och andra miljöer, jämför samma animationstid, utred interpolation/rigg/FPS. Orsak ännu okänd. Ingen ändring godkänd.
- 🟠 A03 Klädernas passform, hår och mer realistiska modeller: Master Lab 0.13 provisoriskt godkänd; mer realistisk anatomi/kläder senare. Undvik att riva upp godkända rörelser.
- 🟠 E01 Castaway Island 0.02 godkänd; varierade riktningar, banor, tempo och pauser för krabbor/papegoja kvar.
- 🔵 R01 Replay Studio: rörelsedata i stället för video; Free med begränsad rullande historik, Performance hela 60 s även vid krasch; Career-regel återstår. Play/Pause, tidslinje, spolning, slow motion, statisk/Orbit/Dynamic kamera. Minnesbudget och filformat öppna.
- 🔵 S01 Performance Mode och Career Mode: 60 s; Free utan timer eller bedömning. Intern poängmodell med variation, kontinuitet, svårighet och båda artisterna; upprepningar ska inte dominera. Exakta trickvärden öppna.
- ⚪ T01 Tutorial med transparenta fingrar, träningsläge, fler trickkombinationer och förfinade Mollis-övergångar enligt roadmap; kontrollera vad som redan fungerar före ändring.
- ⚪ S02 Showcase vidareutveckling, jämför senaste kandidater mot godkänd referens innan nytt bygge.
- ⚪ L01 Ljuddesign, spelmusik och ljudreglagens faktiska koppling.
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
- 🔵 S01 Performance End Menu: efter 60 s, Settings-liknande glasdesign, slutnivå och eventuellt New Personal Best; Retry, Watch Replay, Statistics (undermeny), Main Menu. Krasch i Performance avslutar endast trickserien; ingen slutmeny förrän 60 s. Replayreglage och export i separat undermeny; bevara resultat vid navigering. Career använder samma struktur med progression/upplåsning.
- ⚪ Playable Beta: definiera obligatoriska delmål och verifiera dem före godkännande; inga datum.
- ⚪ Labs: samla alla labb separat i Development Tree; inventering och exakta länkar återstår. Skilj verktygets tillgänglighet från utvecklingsstatus.

- 🔵 S01 Live Performance Indicator: nickname och diskret bar med nivåtext i realtid under Performance/Career; inga numeriska poäng under hoppning, ingen nivåindikator i Free. Nivånamn, färger och placering öppna.
- 🔵 S01 Performance Statistics: gemensam statistikmotor för intern bedömning och slutstatistik; hopp, lyckade/unika trick, längsta obrutna serie, Mollis/överhopp, krascher och fördelning mellan artister är föreslagna mätvärden. Statistik skiljs från viktad bedömning.
- 🔵 S01 Player Profile: Player ID, nickname, personbästa per Arena/Shibuya/Castaway Island, progression och Replay Library. Automatisk uppdatering av personbästa; New Personal Best föreslagen text.
- 🔵 S01 Career Mode: tredje spelläget. Vid Official Release startar alla tre lägen med endast Arena upplåst; uppnå prestationsgräns i Arena för Shibuya, sedan i Shibuya för Castaway Island. Delade upplåsningar mellan lägen; profilbaserad persistens föreslagen. Låsta miljöer kan bläddras fram i huvudmenyn, gråskala, stort lås, Locked – Unlock in Career Mode. Vid lyckad upplåsning direkt efter rundan: låset öppnas, färger återkommer, New Location Unlocked, endast en gång per spelare/miljö. Ljudeffekt öppen, ingen fanfar beslutad. Trösklar öppna.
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
Arena 0.61, Teaser 007, Official Trailer separat, Menu Lab 0.11, Master Lab 0.14. Individuell benmotorik integrerad i 051/052; inte ny uppgift. Väder och meny redan utvecklade; verifiera specifika kvarstående behov, bygg inte om på grund av äldre status. Instagram 007 nedladdning bekräftad av användaren.

## Arbetsrutin
Följ TEETER-ARBETSMANUAL.md och START-HERE. Kontrollera aktuell spelkod och senaste test innan en osäker punkt behandlas som öppen. Påminn om 1–3 relevanta uppgifter. Inga nya byggen utan godkännande.
