# TEETER – Levande utvecklingslista
Aktuell efter Arena 0.61 och Teaser 007. Historiska checkpoints bevaras i projektloggen och Git-historiken. Ingen ny byggorder.

## Nästa prioriteringar (Creator 2026-12-01)
- 🔵 R01 Replay Studio och S01 Performance Mode: dagens prioriterade utvecklingsspår; kontrollera Arena 0.61 före byggorder.
- 🟠 Player Name: sista visuella finishen.
- ⚪ Premiumgrafik: jämför motorer innan val och faktisk motorväxling; bevara befintlig grafikslider och spelmekanik.
- ⚪ Extern speltestfeedback på 0.61.

## Öppna eller vilande uppgifter
- ⚪ Teaser 007: samla och loggför konkret extern Instagram-feedback när den kommer; positiva kommentarer hittills, ingen detaljerad feedback. Separat från speltest.
- 🟠 A04 Artist Design Lab: två verkliga modeller, Body Shape 0–100 med 50% grundgeometri, gemensamma reglage och touchrotation i 0.01. Tre artist-/stylevarianter via paletter; sex olika anatomier, klädsnitt, ansikte och hår kvar. Inga ändrade hoppmodeller.
- ⚪ A05 Level Beginner–Professional: nuvarande godkända motorik är referens 100%, mindre kontrollerad armföring/balans/hållning på lägre nivåer. Framtida Master/Artist Lab, ingen implementation eller poängpåverkan godkänd.
- 🟠 A02 Kvinnans armar skakiga i Ultra Lab/Shibuya enligt senaste feedback. Reproducera i samma motor och andra miljöer, jämför samma animationstid, utred interpolation/rigg/FPS. Orsak ännu okänd. Ingen ändring godkänd.
- 🟠 A03 Klädernas passform, hår och mer realistiska modeller: Master Lab 0.13 provisoriskt godkänd; mer realistisk anatomi/kläder senare. Undvik att riva upp godkända rörelser.
- 🟠 E01 Castaway Island 0.02 godkänd; varierade riktningar, banor, tempo och pauser för krabbor/papegoja kvar.
- ⚪ R01 Replay Studio: kompakt hoppdata, ingen fast sessionsgräns i Free, valfri del av tillgänglig historik, max 60 s färdig film, tre kamerastilar, slow motion, ren bild, framtida ljus/miljöbyte; export och minnesbudget ej verifierade.
- ⚪ S01 Competition 60 s / Free utan poäng eller timer; verklig spellogik ej kopplad till meny. Trickidentifiering, execution, variation, upprepningsavdrag med återhämtning, progression, karriär och upplåsning. Exakta poängvärden öppna.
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
- 🔵 Duo Mode i 3D: idéstadium, ej påbörjad implementation enligt Creator; äldre 2D-förebild, teknisk status ej verifierad.
- 🔵 R01: automatisk inspelning utan notiser under Performance; visa replayval först efter 60 s eller avslutande krasch. Free: begränsad historik utan fast sessionsgräns. Kameror statisk/Orbit/Dynamic; sparfunktion och Replay Library under Player Name i Settings. Datum, namn, poäng, radering och export/delning är förslag, ej fastställda krav.
- 🔵 S01: Performance Mode, 60 s; Crash & Recovery Menu vid avslutande krasch: Retry (samma inställningar), Watch Replay (även kort serie), Main Menu. Retry som primär knapp är förslag. Poängregler öppna. Ingen ny spelkod godkänd.
- ⚪ Playable Beta: definiera obligatoriska delmål och verifiera dem före godkännande; inga datum.
- ⚪ Labs: samla alla labb separat i Development Tree; inventering och exakta länkar återstår. Skilj verktygets tillgänglighet från utvecklingsstatus.

## Långsiktiga mål (Creator 2026-12-01)
- 🔵 Official Release: färdig produkt efter beta, datum ej beslutat.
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
