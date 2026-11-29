# TEETER_3D_utvecklingsplan_0.47.pdf

Historiskt källdokument, 29 november 2026. Textutdrag, inte original-PDF. Äldre statusuppgifter ersätts av aktuell projektlogg där de skiljer sig.

<PARSED TEXT FOR PAGE: 1 / 2>

FALKFIRE / TEETER 3D


Utvecklingsplan
Föreslagen ordning • Godkänd utgångspunkt: Arena 0.47




01 Kortsiktig utveckling – Arena 0.48 och framåt

 01   Naturligare artister
      Blickriktning, huvudrörelser, balans, kroppshållning och mindre robotaktiga rörelser.

 02   Realistisk fotkontakt
      Tåspetsar, fotleder, knäarbete och viktfördelning på brädan.

 03   Förfinad Mollis
      Snabbare och naturligare steg för artisten som går under.

 04   Utökad trickrepertoar
      Fler kombinationer av volter, skruvar och kroppspositioner.

 05   Förfinad brädfysik
      Kraftöverföring, svikt och individuell timing.

 06   Kamerautveckling
      Dynamiska kameravinklar och spektakulära drönarperspektiv.

 07   Grafiska effekter
      Ljussättning, skuggor, rörelseeffekter och arenans atmosfär.

02 Medellång utveckling – ett komplett spel

 08   Poängsystem och trickidentifiering
      Svårighetsgrad, utförande, landningskvalitet och kombinationer.

 09   Träningsläge
      Möjlighet att öva specifika trick.

 10   Interaktiv tutorial
      Transparenta fingrar som demonstrerar swipetekniken.

 11   AI Showcase
      Automatiska uppvisningar med varierande trickserier och kameravinklar.




Referens • 29 november 2026 • Arena 0.47                                                      1/2

<PARSED TEXT FOR PAGE: 2 / 2>

FALKFIRE / TEETER 3D


Utvecklingsplan
Fortsättning • Prioritering beslutas tillsammans




02 Medellång utveckling – fortsättning

 12   Artistdesign
      Individuella utseenden, kläder och kroppstyper.

 13   Ljuddesign
      Brädljud, landningar, musik och publikreaktioner.

 14   Menyer och spelarprogression
      Upplåsbara arenor, artister och belöningar.

 15   Multiplayer och global highscore

03 Parallell teknisk utveckling

 16   TEETER Master Lab
      Samla alla våra rörelselabb i ett gemensamt gränssnitt.

 17   Falkfire Agent Lab
      Vidareutveckla samarbetet med Codex.

 18   Prestandaoptimering
      Stabil bildfrekvens, batteriförbrukning och laddningstider.

 19   Versionsarkiv
      Permanent dokumentation och säker återställning.

04 Långsiktig utveckling

 20   Officiell lansering på iOS och Android

 21   VR-version för Meta Quest


  Rekommenderad start: punkt 1–4
  Utvecklingsordningen är inte låst. Arena 0.47 bevaras som godkänd grund; nya idéer kan provas
  separat. Nästa prioritering avgörs efter användarens feedback.




Referens • 29 november 2026 • Arena 0.47                                                          2/2
## ⚪ Medellång sikt – Replay & Cinematic Camera
Användarens önskemål 2026-11-30: replay av spelarens egen hoppserie med möjlighet att själv styra kameran samt förinställda filmiska kameraanimationer/åkningar för snygga bilder. Kameran ska kunna ändras oberoende av inspelad prestation. Förslag från assistenten, ej beslutade detaljkrav: orbit, tracking, drone, slowmotion och automatiskt Director Mode. Exakt inspelningsformat, kamerakontroller, exportmöjligheter och prestandabudget utreds senare. Miljöspecifika kameravinklar kan övervägas. 🧠 Rekommenderad nivå hög vid implementation. Ingen ny kod eller byggstart godkänd.

## ⚪ Kamerautveckling – Live Camera & Replay Camera (2026-11-30)
Användaren vill behålla nuvarande stabila spelkamera med små rörelser som standard och erbjuda alternativa kameraval under aktivt spel, inte bara replay. Andra val: kontinuerlig 360-graders kameraåkning snett ovanifrån under hela hoppserien, inspirerad av tidigare trailer. Tredje kameravariant ännu ej vald; assistentens förslag är dynamiska mjuka åkningar med varierande höjd, avstånd och vinkel. Replay ska erbjuda fri kamerastyrning och förinställda animationer/åkningar; återanvänd kamerabanor där lämpligt. Kameran ska inte påverka inspelad prestation eller hoppfysik. Viktigt regressionstest: roterande kamera och visuell sidväxling får inte förvirra eller förändra avsedd touchstyrning; lösning behöver utredas och visuellt godkännas. Kopplas till roadmap punkt 06 samt medellångsiktig Replay & Cinematic Camera. 🧠 Hög vid implementation, separat Camera/Replay Lab kan föreslås. Ingen byggstart godkänd, inga spelfiler ändrade.

## ⚪ Global Camera Modes – medellång sikt (beslut 2026-11-30)
Kameraval är en global spelarinställning, oberoende av miljö: Arena, Shibuya och Castaway Island ska alla erbjuda Classic (stabil vy med små följerörelser, standard) samt Cinematic Orbit (långsam 360°-rotation snett ovanifrån med filmisk vidvinkel). Användaren har provat rotationen i Island 0.01 och uppskattar spelkänslan; den är en prototyp, inte exklusiv för ön. Eventuell tredje Dynamic-kamera återstår att besluta. Live Camera och Replay Camera är separata funktioner med gemensamma kamerabanor där lämpligt; replay ska även erbjuda fri styrning. Skydda spelmekanik och touchstyrning vid visuell sidväxling. Ingen ny implementation godkänd nu.

## ⚪ Individuell artistmotorik – Master Lab (punkt 01/12)
Kvinnlig artist: aktivt samla lår, knän och fötter under flykt för elegant kroppslinje. Manlig artist: behåll nuvarande luftposition, diskret vänster knälyft som balansgest på brädan ungefär vart femte hopp. Testa separat med skyddad Master Lab 0.13, utan fysikförändring eller försämrad fotkontakt. Föreslagen 0.14, ej bygggodkänd.

## ⚪ Menu Design Lab – miljöval i huvudmenyn (2026-11-30)
Användaren vill utveckla ett snyggt subtilt reglage/knappar för tre miljöer i huvudmenyn. Arena är alltid startmiljö; Shibuya och Castaway Island är alternativen. Förslag: diskreta vänster/höger-pilar, aktivt miljönamn, tre små lägesindikatorer, svep mellan miljöerna. Behåll stor TEETER-titel, Falkfire-identitet och separat startknapp. Vid miljöbyte ska menyns scenografi och ljussättning följa vald miljö. Börja med separat visuell menyprototyp baserad på Arena 0.50; visa användaren och få godkännande före integration i spelversion. Inga ändringar av Arena 0.50, Shibuya 0.04, Island 0.02 eller spelgeststyrning. Exakt placering och övergångar utvärderas visuellt. ⚖️ Balanserad för prototyp, 🧠 hög för integration. Ingen spelintegration godkänd nu.

## Checkpoint – användargodkännande inför nästa arbetsdag (2026-11-30)
- 🟢 Master Lab 0.14: användaren godkänner individuell benmotorik visuellt. Kvinnans samlade ben och mannens diskreta vänsterknälyft godkända i labbet. CI 46324890551 success, helkroppsgranskning 46325172551 success. Skydda 0.14 (blob 36db08413983abbc288272a2c0f54798f2183e78) och 0.13. Ingen integration i huvudspel godkänd ännu.
- 🟠 Menu Design Lab 0.01: användaren tycker upplägg och funktionalitet är snygga, men miljöbytet behöver bli mer följsamt med mjukare rotation. CI 46324941410 success. Behåll reglage, tre miljöer och Arena som start. Nästa separata menytest kan jämföra olika mjuka övergångar; exempelvis långsammare easing, kortare rotationsvinkel eller mjuk överlappning. Undersök också laddningspausen, som kan påverka upplevt flyt. Alternativen är förslag, inte beslutade. Spara 0.01 som referens innan ny version; ingen ny byggstart nu.
- 🔒 Arena 0.50, Shibuya 0.04, Castaway Island 0.02 och båda Master Lab-referenserna oförändrade. Nästa arbetspass: fortsätt i separata labb efter nytt klartecken. Användaren avslutar för kvällen. Inget bakgrundsarbete påstås.
