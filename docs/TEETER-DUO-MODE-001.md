# TEETER – Duo Mode 001: Creator-beslut och framtida integrationsunderlag

Datum: 2026-12-03, Finland. Status: ⚪ planerat / koncept godkänt för dokumentation. Ingen byggorder, ingen prioriteringsändring för pågående 0.72-arbete eller pausat Rust-spår.

## Beslut från Creator
- Tre huvudlägen sida vid sida: Free Mode, Career Mode, Duo Mode.
- Duo Mode är en självständig meny/lobby med egna inställningar. Spelaren ska inte behöva återvända till Master Settings för att konfigurera en Duo-session.
- Två partneralternativ: Duo Online (två människor, en artist var) och Duo AI (en människa och en datorstyrd artist/NPC). Samma grundläggande spelmekanik. Återanvänd i möjligaste mån det tidigare fungerande originalspelets Invite/Accept-flöde; verifiera legacy-källkod och anslutningsmodell före portering.
- I båda Duo-alternativen styr spelaren en artist. Personlig Preferred Thumb: Left / Right, oberoende av brädände/artist. Två mänskliga spelare kan välja olika dominant tumme; värden får inte skriva över partnerns kontrollval. Kontrollmappning måste följa artistidentiteten även vid sidbyte/transfer utan att påverka fysik eller poäng.
- Värden ansvarar för sessionens inställningar före Invite: vald bana/location, väderförhållanden, grafik och övriga relevanta settings (inklusive artistval där tillämpligt). Allt ska kunna ställas in i Duo-lobbyn. Samma lobby kan användas med AI utan Invite.
- Värden väljer Free (utan tidsgräns) eller en poängbaserad 60-sekundersrunda.
- Online: Invite → kompisen Accept → lobbyn visar att kompisen har anslutit (namn/status) → värden startar via t.ex. Enter Arena/Enter Castaway → gemensam tresekunders nedräkning → spel. Nedräkningen ska vara synkroniserad efter att båda klienterna är klara.
- Duo AI får träna, utföra trick och samla höga poäng, men får ALDRIG registrera officiell highscore eller Global Leaderboard-resultat. AI-träningsresultat hålls åtskilda från tävlingsresultat.
- Duo Online får konkurrera på den gemensamma globala highscorelistan tillsammans med övriga tävlingsberättigade mänskliga spelvarianter. Ingen separat obligatorisk Duo-lista och ingen styrmetodskompensering. Ikoner/märkning visar faktisk kontrollmetod (Touch, DualSense/gamepad, VR etc.), spelläge och vid Duo båda spelarnas identiteter och individuella styrmetoder enligt diskussionen. Vid blandad/okänd input: använd korrekta befintliga fallbackregler, gissa inte. Detta kompletterar och uppdaterar tidigare leaderboard-koncept; Free utan poäng förblir icke-rankat om inte Creator senare beslutar annat.

## Förslag och öppna tekniska frågor (inte låsta designbeslut)
- Ärv gemensamma ljud/grafikstandarder som startvärden, men låt lobbyn konfigurera sessionen. Värden väljer grafikprofil; utred om gästens lokala renderkvalitet behöver en säker prestandaanpassning utan förändring av delade spelvillkor. Spara personligt tumval om lämpligt; flera rundor utan ny invite föreslaget.
- Inventera äldre fungerande Duo-kod, Firebase-konfiguration/datamodell, Invite/Accept, anslutning och synk. Ingen verifiering av legacy-källkod genomförd i detta dokumentationspass.
- NPC:s tajming, trickval, svårighetsgrad och eventuella träningsnivåer återstår att definiera. Duo AI:s XP/progression och lokal träningshistorik är inte beslutade. Inga officiella AI-rekord oavsett framtida NPC-nivå.
- Definiera nätverkssynk, auktoritativt matchresultat, gemensam timer, latency/avbrott/återanslutning, gästernas readiness, retry, sessionsidentitet, gemensam scoring-version och skydd mot manipulation. En AI-assisterad runda eller AI-ersättare får inte av misstag bli officiell highscore.
- Exakt menyutseende, artistvalsfördelning, eventuella miljöupplåsningsregler, leaderboard-data och Firebase-regler beslutas i kommande integrationsfas. Behåll tidigare gemensamma rankingprinciper och verifiera jämförbarhet; inga backendändringar nu.

## Framtida integrationsordning och acceptans
1. Läs detta protokoll och backlog före Duo-planering. Inventera legacy-referensen och aktuell godkänd huvudspelsversion; inga gamla filer skrivs över.
2. Efter uttryckligt bygggodkännande: separat Duo Lab för lobby, tumval och NPC, därefter två mänskliga klienter med Invite/Accept, delade inställningar och synk.
3. Verifiera båda tumvalen på båda brädändarna, inklusive transfer; Free och 60 s; host/guest/AI; anslutning, nedräkning, verkliga hopp, krasch, tid, poäng, avbrott och återstart. Testa olika styrmetoder och fysisk mobil.
4. Leaderboard-grind: verifiera att mänskligt Duo Online kan registreras korrekt tillsammans med övriga godkända tävlingsresultat, medan AI alltid avvisas från officiella rekord både i klient och framtida backend. Verifiera ikoner, gemensam scoring och befintlig Career/Free-regression.
5. Ingen ändring av skyddade spelversioner, aktivt 0.72-bygge, Rust, Firebase eller officiella highscoredata innan separat godkännande. Ingen kostnad eller releaseplan beslutad.
