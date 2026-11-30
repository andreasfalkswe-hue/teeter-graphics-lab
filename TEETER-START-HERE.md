# TEETER – START HÄR / senaste arbetsläge

**AKTUELLT:** Menu Lab 0.03 byggd; CI 46369468951 pågår vid senaste kontroll. Läs senaste checkpoint nedan före äldre historik. Kandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/003.html, reserv 0.02. Nästa steg visuell bedömning, ⚡ Direkt för feedback / ⚖️ Balanserad för avgränsad finputs. Inget nytt bygge godkänt.


## Levande utvecklingslista – obligatorisk påminnelserutin (2026-11-30)
Läs [TEETER-BACKLOG.md](docs/TEETER-BACKLOG.md) vid varje nytt arbetspass och efter större bygge/feedback. Ge en kort påminnelse om 1–3 relevanta öppna eller vilande uppgifter, särskilt godkända labbfunktioner som inte integrerats i spelet. Samlad genomgång efter cirka 5–10 utvecklingsmoment och före chattbyte. Master Lab 0.14:s individuella benmotorik är godkänd men inte integrerad i Arena 0.50; prioritera en separat integration när användaren ger klartecken. Menu Lab 0.02 är aktuellt menyutkast, separat från huvudspel; CI 46366791539 senast pågår. Ultra Lab 0.03 CI 46361986362 success; kvinnans skakiga armar i Shibuya rapporterade, ej isolerade. Läs även designbesluten från 2026-11-30. Ingen ny spelkod eller integration godkänd i denna genomgång.

Uppdaterad 2026-11-30. Detta är den korta levande överlämningsfilen, inte historikarkivet. Läs denna först i varje ny TEETER-chatt och varje nytt arbetspass. Kontrollera sedan faktisk åtkomst, aktuella filer och testresultat; fortsätt inte från gamla statusuppgifter om senare arbete finns.

## Obligatorisk läsordning
1. Denna fil (TEETER-START-HERE.md).
2. [Arbetsmanual](docs/TEETER-ARBETSMANUAL.md): intelligensnivåer, färgstatus, verktyg, självständiga arbetspaket, versionssäkring och chattbyte.
3. [Projektlogg](TEETER-PROJECT-STATE.md): startprocedur och senaste checkpoints, historiska beslut.
4. Vid planering: [21-punkters roadmap](docs/3D-ROADMAP-0.47.md), [projektkarta](docs/PROJECT-MAP-2026-11-29.md). Äldre versionsstatus där ersätts av denna fil och nyare verifierade resultat.

## Senaste avslut
- 🟡 Senaste arbete: Ultra Realism Lab 0.01 och 0.02 båda 9/9 WebGL2 verifierade, 0.02 slutlig CI 46359877691 success och bilder granskade. MP4-jobb 46360320176 pågår; användarens visuella test återstår. Master Lab 0.14 godkänd; menylabbets mjukare övergångar kvar. Ingen spelintegration.
- 🟢 Senaste bygge i huvudspåret: Arena 0.50, commit 7fc90ac53ff86c65d483efe0294a9ae9a9d0b294, blob 21f9ba72db0a631d3d9dfcd73f255fa4df0af3f9.
- 🟢 Huvudspårets senaste CI: Arena 0.50, run 46311711633, success, workflow head 4b391e4100d17e04ffea5985cd8b35062ebff557. Menykamera låst, titel/logga/credit, extra entréväntan, spelregression, tre krascher, porträttvy, inga pageerrors. Numeriska svikttester godkända. Se test-status/arena-050.json och test-status/arena-050-results.json.
- 🟡 Arena 0.50: användaren uttryckt stor nöjdhet med utvecklingen, men separat uttryckligt visuellt slutbesked för 0.50 saknas i loggen. Kontrollera endast kvarvarande meny, T-animation och brädsvikt vid behov. Ingen anledning att återtesta redan godkänd motorik från början.
- 🔒 Arena 0.49: godkänd spelmotorik, kontroll inklusive framåtrotation, krascher, kläder och hår. Svikt var knappt synlig; 0.50 adresserar detta. Blob c2b2be576a5adaaa38e0ef0ee0b54addc5a26a0f.
- 🔒 Master Lab 0.13: godkänd motorik/karaktärsreferens, 14 hopp och 8 krascher; blob c66747f57454a25eab23303294cbaaf7fea626c1.

## Separat Environment Lab – senaste nya bygge
- 🔒 Shibuya 0.01 sparad; användarens video visade ~60 FPS i Medium. 0.02/0.03/0.04 nya separata filer; max tre iterationer enligt godkännande, inga fler byggen utan nytt beslut.
- 🟢 0.03 teknisk verifiering CI 46320136234 success. 🟢 0.04 tekniskt verifierad kandidat, commit 68da5ec7d784a45a35d53a16ddbcd35932fb8ac3, blob 8bd887c672ba35d0bca8303e4cb68edfdae30164, syntax/diff, numeriskt trafiktest och CI 46320205264 success. Bildgranskning Medium/Heavy genomförd. Förbättrad gång, bilar, stad, trafikfaser, instansiering. Se senaste projektlogg och environment-lab/README.md.
- 🟢 Användartest godkänt. Exakt FPS och separat Heavy-mätning saknas. ⚪ Framtida miljöförfining och miljöspecifik huvudmeny (inga manegespotlights i Shibuya); även Arena behöver grafisk förfining. Inget ytterligare bygge godkänt.
- Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/shibuya-004.html
- Reserv: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/shibuya-001.html
- Launcher: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/

- Castaway Island 0.02: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/island-002.html (🟢 CI och användartest godkända)
- Island 0.01 reserv: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/island-001.html

## Nya labbkandidater
- Ultra Realism Lab 0.02: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/ultra-lab/002.html?backend=webgl (9/9 WebGL2 verifierade, användartest kvar)
- Ultra Realism Lab 0.01: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/ultra-lab/?backend=webgl (9/9 WebGL2 verifierade)
- Läs ultra-lab/README.md. WebGPU smoke inte visuellt godkänd; WebGL2 första test.
- https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/ (Menu Design Lab 0.01, CI godkänd, mjukare övergångar återstår)
- https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-014.html (Master Lab 0.14, CI och användartest godkända)

## Testlänkar (Safari)
Kandidat: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-050.html
Reserv: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/arena-049.html
Master Lab: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/master-lab-013.html
CI: https://github.com/andreasfalkswe-hue/teeter-graphics-lab/actions/runs/46311711633

## Nästa steg / väntande beslut
- ⚪ Användaren läser igenom roadmap och väljer nästa prioritering. Föreslagen ordning: tutorial (transparenta fingrar, ⚖️), trickidentifiering/poäng (🧠), träningsläge, Showcase/replay, progression och multiplayer. Inget ytterligare Arena-bygge godkänt; separat Environment Lab godkänt och byggt enligt ovan.
- 🔄 Föreslå längre sammanhängande arbetspaket och oberoende parallella delprojekt. Inom godkänt uppdrag: sköt tekniska tester och korrigeringar utan upprepade klartecken. Be om samlad visuell återkoppling, inte varje tekniskt steg. Inga påståenden om aktivt bakgrundsarbete utan faktisk funktion.
- 🟠 Showcase 0.06 separat tidigare godkänd referens; nästa 0.07 planerad, ej godkänd för bygge. Original 5-serien separat; kontrollera aktuell DEV/Public Beta innan ändring. Firebase Experience Stars 5.19-regeltillägg kvar; läs befintliga regler och infoga exakt tillägg, ersätt inte regelverket. Ingen Firebase-ändring gjord här.
- ⚪ Lång sikt: apprelease, VR Meta Quest, Falkfire AI Studio. Inget av dessa är ett pågående bygge.

## Verktyg och arbetssätt
GitHub läsning/skrivning och Actions/Playwright faktiskt verifierade. Codex tidigare auktoriserad enligt användaren, men direkt agentdelegering hittades inte vid senaste kontroll; kontrollera på nytt inför tung kodning och redovisa faktisk användning. Firebase-administration ej verifierad. Spara inga hemligheter. Följ ⚡ Direkt / ⚖️ Balanserad / 🧠 Hög och statusprickarna. Bevara godkända filer och ge kopierbara kandidat-/reservlänkar. Ingen ny kod utan användarens bygggodkännande.

## Underhåll av denna fil
Uppdatera denna korta fil vid varje avslutat bygge, betydande tekniskt test, användarbeslut, avslutat arbetspaket och före chattbyte, även om ingen ny kod skrivits. Ersätt föråldrad status i stället för att ackumulera hela historiken här; historiken ligger i projektloggen. Ange senaste faktiska uppgift separat från senaste kodbygge. Markera eventuella pågående tester, ej slutförda uppgifter, hinder och uttryckliga godkännanden. Läs tillbaka och verifiera uppdateringen. Vid inkonsekvens, kontrollera faktiska källfiler, senaste loggcheckpoint och CI innan statusbesked.

Startfras i ny chatt: "Starta TEETER-projektet via GitHub. Läs TEETER-START-HERE.md i andreasfalkswe-hue/teeter-graphics-lab (main) och följ dess läsordning."


## Framtida huvudmeny – tre tydligt olika miljöstilar (2026-11-30)
- Användarens designbeslut: sikta på tre miljöstilar som är mycket olika varandra. Den befintliga Arena/manegen är alltid standardmiljön vid spelstart. Shibuya är en av testmiljöerna; tredje miljöprototypen är Castaway Island 0.01.
- Gemensamt miljövalsreglage: spelaren ska kunna svepa mellan miljöerna direkt i huvudmenyn. Vid val ska även hela huvudmenyn byta miljö, komposition, ljussättning och atmosfär, inte enbart bakgrund. Miljöspecifik entré, gemensam TEETER/Falkfire-identitet; ingen återanvändning av manegespotlights i Shibuya. Exakt reglage, övergångsanimation, kameraval och tredje miljö beslutas senare. Undvik att miljösvep stör spelgester; val sker i menyn. 
- ⚪ Planerad funktion i Environment Lab/huvudmenyns utvecklingschecklista. 🔒 Arena 0.50 och Shibuya 0.04 bevaras. Ingen implementation godkänd eller utförd i detta steg.

## ⚪ Medellång sikt – Replay & Cinematic Camera
Användarens önskemål 2026-11-30: replay av spelarens egen hoppserie med möjlighet att själv styra kameran samt förinställda filmiska kameraanimationer/åkningar för snygga bilder. Kameran ska kunna ändras oberoende av inspelad prestation. Förslag från assistenten, ej beslutade detaljkrav: orbit, tracking, drone, slowmotion och automatiskt Director Mode. Exakt inspelningsformat, kamerakontroller, exportmöjligheter och prestandabudget utreds senare. Miljöspecifika kameravinklar kan övervägas. 🧠 Rekommenderad nivå hög vid implementation. Ingen ny kod eller byggstart godkänd.

## ⚪ Kamerautveckling – Live Camera & Replay Camera (2026-11-30)
Användaren vill behålla nuvarande stabila spelkamera med små rörelser som standard och erbjuda alternativa kameraval under aktivt spel, inte bara replay. Andra val: kontinuerlig 360-graders kameraåkning snett ovanifrån under hela hoppserien, inspirerad av tidigare trailer. Tredje kameravariant ännu ej vald; assistentens förslag är dynamiska mjuka åkningar med varierande höjd, avstånd och vinkel. Replay ska erbjuda fri kamerastyrning och förinställda animationer/åkningar; återanvänd kamerabanor där lämpligt. Kameran ska inte påverka inspelad prestation eller hoppfysik. Viktigt regressionstest: roterande kamera och visuell sidväxling får inte förvirra eller förändra avsedd touchstyrning; lösning behöver utredas och visuellt godkännas. Kopplas till roadmap punkt 06 samt medellångsiktig Replay & Cinematic Camera. 🧠 Hög vid implementation, separat Camera/Replay Lab kan föreslås. Ingen byggstart godkänd, inga spelfiler ändrade.

## Castaway Island 0.01 – checkpoint 2026-11-30
- Tredje miljöprototyp: liten öde sandö, två palmer, solnedgång, animerat hav och strandnära skum, moln och fåglar; separat meny utan manegespotlights. Classic och Cinematic 360° som testval, fasta styrsidor A/B; vidvinkel snarare än verklig fisheye. Fil environment-lab/island-001.html, senaste kodcommit 14b045e466145e88396551c0a5bf955caac566d4, blob b08a9d7f6fae7f133e80224d03b90ba333049c0a.
- 🟢 CI 46322037406 success, head 47e9f85f4a6f00bb6e045ce3704f9eac97d0c480: skyddad spelkod, orbit, classic, vågor av/på, pointerstart och porträttvy, inga pageerrors. Användaren godkänner första prototypen visuellt och funktionellt; exakta mobil-FPS ej uppgivna. 🔒 Bevara 0.01.
- ⚪ Framtida ödetaljer: två små röda krabbor som lekfullt jagar varandra i sanden och en papegoja som flyger mellan palmerna, eventuellt vilar kort. Ska inte störa spelet. Ingen ny byggstart godkänd.
- Test: https://andreasfalkswe-hue.github.io/teeter-graphics-lab/environment-lab/island-001.html
- ⚪ Shibuya: diskret svart Falkfire-logga på byggnad som reklamteaser; inte dominerande. Ingen implementation godkänd.

## ⚪ Global Camera Modes – medellång sikt (beslut 2026-11-30)
Kameraval är en global spelarinställning, oberoende av miljö: Arena, Shibuya och Castaway Island ska alla erbjuda Classic (stabil vy med små följerörelser, standard) samt Cinematic Orbit (långsam 360°-rotation snett ovanifrån med filmisk vidvinkel). Användaren har provat rotationen i Island 0.01 och uppskattar spelkänslan; den är en prototyp, inte exklusiv för ön. Eventuell tredje Dynamic-kamera återstår att besluta. Live Camera och Replay Camera är separata funktioner med gemensamma kamerabanor där lämpligt; replay ska även erbjuda fri styrning. Skydda spelmekanik och touchstyrning vid visuell sidväxling. Ingen ny implementation godkänd nu.


## Checkpoint – Island 0.02 godkänd / individuell artistmotorik (2026-11-30)
- Användaren godkänner Castaway Island 0.02 visuellt: mycket snyggt, annars väldigt bra. Önskar framtida variation i djurens rörelsemönster: krabbor och papegoja ska inte alltid gå/flyga åt samma håll. Förslag: varierande banor, riktning, tempo och pauser. Ingen ny kod godkänd i detta steg. Exakta mobil-FPS ej uppgivna. 🔒 Island 0.02 (blob 923ada94e537c890baef7bc162eeb8924e7fe177), 0.01 och övriga miljöer bevaras. CI 46322936881 success.
- ⚪ Nästa möjliga Master Lab-test (föreslaget versionsnummer 0.14, ej bygggodkänt): individuell artistmotorik. Kvinnlig artist ska aktivt samla/spänna benen under flykt så att mellanrum mellan fötter, knän och lår försvinner eller minimeras; elegantare kroppslinje. Manlig artist behåller nuvarande benposition i luften, men gör ibland ett diskret lyft av vänster knä för balans på brädan, cirka vart femte hopp. Balansgest, inte trick; återställ fotkontakt före belastning. Testa utan att ändra hoppfysik, befintliga godkända trick, kroppspositioner eller landningar. Skydda Master Lab 0.13 som referens. Exakt timing, rörelseamplitud och säkert övergångsfönster utreds vid bygge. Användarens godkännande behövs före implementation.

## ⚪ Menu Design Lab – miljöval i huvudmenyn (2026-11-30)
Användaren vill utveckla ett snyggt subtilt reglage/knappar för tre miljöer i huvudmenyn. Arena är alltid startmiljö; Shibuya och Castaway Island är alternativen. Förslag: diskreta vänster/höger-pilar, aktivt miljönamn, tre små lägesindikatorer, svep mellan miljöerna. Behåll stor TEETER-titel, Falkfire-identitet och separat startknapp. Vid miljöbyte ska menyns scenografi och ljussättning följa vald miljö. Börja med separat visuell menyprototyp baserad på Arena 0.50; visa användaren och få godkännande före integration i spelversion. Inga ändringar av Arena 0.50, Shibuya 0.04, Island 0.02 eller spelgeststyrning. Exakt placering och övergångar utvärderas visuellt. ⚖️ Balanserad för prototyp, 🧠 hög för integration. Ingen spelintegration godkänd nu.


## Obligatorisk byggöversikt – uppdaterad arbetsregel
Vid VARJE byggbegäran, oavsett labb eller spelversion, följ arbetsmanualens nya avsnitt om byggöversikt: visa vad byggs nu, vad skyddas, pågående tester, godkända delar och relevanta vilande/delvis genomförda önskemål. Föreslå tillägg eller vidare granskning utan att utöka uppdraget på eget initiativ. Uppdatera status efter bygget. Detta ersätter tidigare formuleringar som enbart kräver påminnelser vid större moment. Ingen spelkod ändrad.


## Checkpoint – Menu Design Lab 0.02 användarfeedback (2026-11-30 08:44 Finland)
- 🟢 Användaren godkänner miljöpilar och miljöbyte tills vidare, TEETER-titel tills vidare, Enter-knapp, Settings-knapp, ljudreglage och upplevt flyt/prestanda. Competition/Free-funktion och placering i princip rätt; grafisk stil ska förfinas. Inga uppmätta FPS angivna. Dag/natt ej särskilt bedömt. Skärmutrymme utvärderas efterhand. Väderreglagets sliderprincip används som referens.
- 🟠 Nästa menyutkast 0.03: mer minimalistisk, enhetlig och halvtransparent design genom hela UI, särskilt Competition/Free och popup. Undvik platt ogenomskinlig ruta; levande 3D-bakgrund ska synas igenom med bibehållen läsbarhet. Behåll fungerande miljöbyten, Enter (fortfarande ingen spelstart), Settings och ljudfunktioner. Förslag från användaren: Falkfire Presents visas vid öppning och tonas sedan bort; användaren ännu inte helt säker. Rekommenderat prov i separat kandidat, inte låst slutbeslut.
- 🟠 Graphics Quality ändras från fyra fasta steg till kontinuerlig slider 0–100 som väder. Intern motortröskel omkring 50% föreslagen av användaren: under tröskeln originalmotor, från tröskeln eventuell premiummotor; faktisk gräns och motorval ej fastställda. Spelaren ska inte se motorbyte som separat val. I menyutkastet ändras endast UI och sparat värde, inga motor-/renderings-/väder-/ljudändringar. Förslag: diskreta ändpunkter och ev. procentindikator, undvik fyra låsta lägen. Hantera tidigare sparad kvalitet 0–3 vid framtida implementation.
- 🔒 Menu Lab 0.02 (blob 094adca6ad2ceaaa881534865e0d6d397cddfd43), 0.01 och Arena 0.50/övriga spelreferenser skyddas. Feedbackpass, inget explicit nytt byggkommando; ingen spelkod ändrad. Vid nästa bygge visa obligatorisk byggöversikt inklusive tidigare önskemål (labbgodkänd benmotorik ej integrerad, Shibuya-armar, tidigare mjukare övergångar nu behålls tills vidare). CI-status måste kontrolleras separat.


## Checkpoint – Menu Design Lab 0.03 (2026-11-30)
- Användaren godkände byggspec och bygge. Ny separat menu-lab/003.html, commit adae43661c4471884a4472fd858facb6d51ecc4e, blob c9a5ea48945bee1168c74cdc1d14236a41593303. 0.02 CI 46366791539 success. Skyddade referenser: 0.02 094adca6ad2ceaaa881534865e0d6d397cddfd43, 0.01 58c76c638abc8a1efe42fa01b190b6403344742e, Arena 0.50 21f9ba72db0a631d3d9dfcd73f255fa4df0af3f9, Shibuya 0.04 8bd887c672ba35d0bca8303e4cb68edfdae30164, Island 0.02 923ada94e537c890baef7bc162eeb8924e7fe177, Master Lab 0.14 36db08413983abbc288272a2c0f54798f2183e78; inga av dessa filer skrivna i bygget.
- Intro med svart täcklager, en gemensam fast TEETER-logotyp och FALKFIRE PRESENTS. Efter 0,8 s startar originalets -12° T-rotation (0,65 s, original easing), efter 2,2 s eller när scenen är redo börjar 1,2 s övertoning; nominellt 3,4 s, längre vid långsam laddning. T behåller lutningen i meny som designförslag. Underliggande sceners rubriker/header döljs i preview, inte i originalfilerna; samma DOM-logotyp genom alla faser och miljöbyten. Intro körs en gång per sidöppning, inte vid miljöbyte/Enter. Reducerad rörelse respekteras. Vid laddfel visas felstatus efter intro.
- Transparentare mode-väljare och glaslikt settingsfönster, animerad stängning, matchande reglage. Grafik 0–100 heltalssteg, 33 % default och migrering av 0.02:s fyra steg till 0/33/67/100 %. Provisorisk intern gräns 50 % endast diagnostik; ingen motorväxling eller grafik-/ljud-/väderändring. Enter stannar i menylabbet. Miljöpilar och rotationstider bevarade. Ingen spelintegration.
- 🟣 CI workflow 3342e148a836ce56717620b15cf0444d87b737e7, run 46369468951 in_progress vid checkpoint. Testar långsam laddning, svart intro, T-vinkel, oförändrad logotypgeometri, dolda dubbla titlar, reglage/migrering, miljöbyten, mobilvyer och skyddade hashvärden. Pages 46369468889 in_progress vid kontroll, senare docs-commit kan ersätta deployment. Ingen Safari-visuell verifiering eller separat Codex-agent tillgänglig. Kandidat https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/003.html ; reserv /menu-lab/002.html. 🟡 Användartest efter publicering: intro/timing/T, logotyp/övergång, transparens/läsbarhet, slider, prestanda.
- Vilande: A01 individuell benmotorik godkänd i Master Lab men ej integrerad, A02 Shibuya-armar, C01 kameror, tidigare mjukare miljörotation (behåll nu), R01 Replay. Ingen ny byggstart efter 0.03 utan besked.


## Byggstatus och intelligensnivå – obligatorisk avslutning
Varje byggspecifikation/beredskapsbesked och byggöverlämning avslutas med samlad aktuell byggstatus och rekommenderad intelligensnivå för nästa konkreta steg (⚡ Direkt, ⚖️ Balanserad, 🧠 Hög). Ange även vad som inväntas och skyddade versioner. Rekommendera nivå men ändra inte användarens modellinställning; ingen ny byggbekräftelse för redan godkänt arbete.
