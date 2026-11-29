# TEETER_projektkarta_2026-11-29_v3.pdf

Historiskt källdokument, 29 november 2026. Textutdrag, inte original-PDF. Äldre statusuppgifter ersätts av aktuell projektlogg där de skiljer sig.

<PARSED TEXT FOR PAGE: 1 / 5>

 FALKFIRE / TEETER • PROJEKTKARTA / 29 NOVEMBER 2026 / REV 02


 01 / Läget just nu
 3D Arena — godkänd huvudversion GL 0.46
  • Spelbar 3D-version: två artister, språngbräda, höjduppbyggnad, volter, skruvar, landningar och
    överhopp.
  • Mollis = bakåtvolt med framåtförflyttning till motsatt sida. Överhopp, gång längs brädan och
    vändning efter landning godkända. Behåll trög känslighet för framåtvolt.
  • Spela Arena 0.46 — arena-046.html (82,1 kB).

 Showcase — godkänd referens 0.06
  • Automatisk uppvisning med stigande svårighetsgrad, inklusive Mollis och skruvar. Manuell
    övertagning genom beröring av styrningen.
  • Användaren klarade hela uppvisningen utan krasch. Planen i koden har 25 hopp; exakt utförande av
    varje trick är inte verifierat.
  • Landningskontroll och öppningshjälp förbättrade. Felaktig landning ska fortfarande ge krasch. Nästa
     variant blir 0.07, endast efter godkännande.
  • Spela Showcase 0.06 — showcase-006.html (87,3 kB).

 Originalspelet — separat 5-serie
  • 5.28 är senast dokumenterade Public Beta; menygrafiken godkänd. 5.33 är senast dokumenterade
     DEV-version. Exakt publicerad version ej verifierad i dagens filkontroll.
  • 5.18 är en äldre referens i samma spelserie; exakt filplats ej verifierad. Behåll originalspelet separat
     från 3D.

 Arbetssätt
  • Godkända versioner lämnas orörda. Nya testfiler skapas efter uttryckligt byggbesked. Testa på
    iPhone före godkännande. Ingen kod ändrades vid denna PDF-uppdatering.




TEETER / Levande projektöversikt                                                                               1

<PARSED TEXT FOR PAGE: 2 / 5>

 FALKFIRE / TEETER • PROJEKTKARTA / 29 NOVEMBER 2026 / REV 02


 02 / GitHub — vart går jag?
 Fyra repositories hittades. Alla har main som standardgren. Klicka på namnet för kod eller på
 spellänken för att öppna spelet.

 Teeter
 Originalspelet / Public Beta i 5-serien. Gå hit för den äldre publika spelversionen.
 index.html • Öppna public beta (versionsnummer ej verifierat)

 teeter-dev
 Utvecklingsplats för originalspelet. Gå hit för multiplayer, highscore och funktioner innan publicering.
 index.html och index 2.html • DEV-sida (publicering ej kontrollerad)

 teeter-graphics-lab
 Nya 3D-spelet, Arena, Showcase och isolerade grafik-/rörelsetester. Gå hit för dagens 3D-utveckling.
 arena-046.html och showcase-006.html är godkända referenser. index.html är GL 0.44, inte senaste
 Arena. friends/039/index.html är GL 0.39.

 teeter-visual-reports
 Plats för visuella testrapporter, inte själva spelet.
 README.md och probe.svg finns; komplett visuell återrapportering är inte verifierad.

 Behörigheter och kontroll
  • GitHub rapporterar läs-, skriv-, underhålls- och administratörsrättigheter för kontot i alla fyra. Direkt
    filskapande och läsning är bekräftade i Graphics Lab. Alla administrativa åtgärder är inte testade;
    anslutningen kan ha snävare rättigheter än kontot.
  • Ingen separat Showcase-repository behövs. 3D/TEETER 6.0 är ett framtida spår, inte en ny
     verifierad repository.
  • Automatiska integrationstester NEXT, continuous och height har sparade success-resultat. De
    gäller sina respektive testversioner, inte ett fullständigt godkännande av Showcase.




TEETER / Levande projektöversikt                                                                                2

<PARSED TEXT FOR PAGE: 3 / 5>

 FALKFIRE / TEETER • PROJEKTKARTA / 29 NOVEMBER 2026 / REV 02


 03 / Utvecklingsplan
 Föreslagen ordningsföljd utan låsta datum. Nästa bygge kräver godkännande.

 Kort sikt — nästa utvecklingspass
  • Graphics Lab: naturligare rörelser, blick, armföring, balans, knä-/höftdämpning och mjukare
    övergångar. Bevara godkänd fysik och styrning.
  • Showcase: finjustera rotation med tidig start, släpp och eventuell ny gruppering; kontrollera
    trickdiagnostik, landningar och prestanda. Behåll 0.06 som referens.
  • Original DEV: säkerhetskopiera 5.33; kontrollera host-sessioner, guest-landning och upprepade
    multiplayer-matcher. Planerat 5.34, därefter eventuell 5.34.1 och Public Beta.
  • Firebase: kontrollera Experience Stars-reglerna innan ändring. Se nästa sida.

 Medellång sikt — sammanhängande spel
  • 3D: förbättra artistmodeller, miljö, kamera, animation, ljud, menyer, poäng och tricknamn. Integrera
     först när separata tester fungerar.
  • Highscore: globala topplistor, användarnamn, Experience Stars, upplåsta arenor, historik och
    replays. Bevara befintliga data så långt möjligt; planera migrering och backup.
  • Multiplayer: stabila sessioner, synkronisering, ommatcher och rättvis poängräkning. Chatt med egna
    redigerings-/raderingsrättigheter och adminmoderering.
  • Testa olika telefoner, webbläsare, FPS, batteri, laddningstid och återhämtning efter avbrott.
    Automatisera test och visuell rapportering där möjligt.

 Lång sikt — officiell release
  • Besluta vilken version som blir releasegrund; stabilisera spel, innehåll, onboarding och
    tillgänglighet. Stäng kritiska buggar och genomför extern beta.
  • Välj appteknik för iOS/Android, ordna utvecklarkonton, signering, integritetspolicy, åldersklassning,
    butiksmaterial och testdistribution.
  • Publicera efter godkänd releasekontroll i App Store och Google Play; behåll webblänk och planera
    support, uppdateringar och återställning. Inget releasedatum fastställt.




TEETER / Levande projektöversikt                                                                            3

<PARSED TEXT FOR PAGE: 4 / 5>

 FALKFIRE / TEETER • PROJEKTKARTA / 29 NOVEMBER 2026 / REV 02


 04 / Firebase, VR och samordning
 Firebase — data och onlinetjänster
  • Öppna Firebase Console — projektets exakta ID och aktuella regler behöver kontrolleras i
    konsolen.
  • Firebase är backend för bland annat topplistor och spelarrelaterade data. Direkt administrativ
    åtkomst för ChatGPT är inte etablerad; Firebase-plugin finns men är inte installerad.
  • Viktigt: komplettera 5.19 Experience Stars med TEETER-5.19-firebase-tillagg.txt. Kontrollera
    befintliga regler och exakt infogningsplats; ersätt inte hela regelverket. Ingen ändring är gjord här.
  • Inför release: backup, autentisering, säkerhetsregler, datamigrering, skydd mot manipulerade poäng
     och kostnadskontroll. Undvik att exponera privata nycklar i publika repositories.

 VR — Meta Quest 3 (framtida undersökning)
  • Undersök WebXR först, därefter Meta Horizon Worlds, återanvändning av kod och VR-anpassad
    styrning. Separat prototyp; ändra inte godkänd Arena för detta.
  • Bedöm komfort, rörelsesjuka, prestanda och interaktion innan beslut om VR-release. VR är ett
    parallellt framtidsspår, inte ett krav för första mobilreleasen.

 Vad kan ChatGPT göra själv?
  • Bygga nya GitHub-testfiler på uttryckligt besked, läsa kod och granska tillgängliga testresultat.
    Användaren godkänner spelkänsla och större ändringar.
  • Firebase-administration, full visuell testning och appbutikspublicering är ännu inte bekräftade som
    självständigt möjliga. Användarens medverkan kan krävas.

 Gemensam projektkarta mellan chattar
  • Arena: spelmekanik. Graphics Lab: isolerade grafik- och rörelsetester. Showcase: automatisk
    uppvisning. Original/DEV: 5-serien. VR och highscore: egna diskussionsspår.
  • Uppdatera PDF på begäran. Underlag: tidigare projektchattar, användarens speltest och
    GitHub-kontroll 29 november. Alla tidigare chattdetaljer och exakta äldre versioner är inte
    fullständigt verifierade.




TEETER / Levande projektöversikt                                                                             4

<PARSED TEXT FOR PAGE: 5 / 5>

 FALKFIRE / TEETER • PROJEKTKARTA / 29 NOVEMBER 2026 / REV 03



 05 / Framtida AI-studio
 Konceptskiss: ett team av specialiserade AI-agenter.


                              Du / Falkfire
                              Vision, prioriteringar och slutligt godkännande.




                              Projektledare / ChatGPT
                              Fördelar uppdrag, samordnar och rapporterar.
                              Flaggar risker och beslut som kräver ditt besked.




    Programmerare                                              Grafiker
    Spelmekanik, fysik, styrning och kod.                      3D-modeller, miljöer och animationer.
    Bygger separata testversioner i GitHub.                    Utvecklar naturligare artiströrelser.




    Testare                                                    Researcher
    Speltest, prestanda och felrapporter.                      Ny teknik, VR och andra spel.
    Kontrollerar landningar och regressioner.                  Undersöker alternativ och möjligheter.




 Visuell kontrollcentral
 En virtuell studio där små figurer visar verkliga arbetsuppgifter, status och
 testresultat. Uppdrag kan köras parallellt med separata testfiler och tydliga
 behörigheter. GitHub och testloggar kan bli underlag för statusvisningen.


 Status: framtida idé, inte påbörjad
 Kräver ett separat system för agentstyrning, loggning och åtkomst.
 Inga nya agenter eller behörigheter har skapats. Du behåller beslutsrätten.
 Godkända spelversioner skyddas; nya byggen kräver ditt godkännande.




TEETER / Levande projektöversikt                                                                        5