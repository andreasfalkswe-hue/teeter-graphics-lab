# Performance scoring 0.01 — designcheckpoint 2026-12-01
Avsett för Performance Lab 0.03. Creator har godkänt progressionen som riktvärden, inte slutbalans eller byggstart. 0.02 och Arena 0.61 bevaras.

## Grundvärden
| Kroppsposition | Enkelvolt | Dubbelvolt |
|---|---:|---:|
| Grupperad (inkl. öppen grupperad, böjda knän) | 0.25 | 0.70 |
| Pik | 0.30 | 0.80 |
| Sträckt | 0.35 | 0.90 |

Ljushopp = 0, lyckad landning registreras ändå. Skruv utan volt: 0.05 per halvvarv, 0.10 per helvarv. Skruv med volt: 0.10 per halvvarv, 0.20 per helvarv, samma för enkel- och dubbelvolt och alla tre positioner. Dubbelvolt = 2 * enkelvärde + 0.20 svårighetsbonus. Öppen grupperad får inte felklassas som pik/sträckt. Exempel: sträckt enkel med tre skruvar 0.95, grupperad enkel med tre skruvar 0.85, grupperad dubbel med tre skruvar 1.30. Beräkna automatiskt från trickparametrar; använd heltalsenheter (hundradelar) för grundvärden. Avrunda endast presentation, inte varje bonus/avdrag.

## Multiplier
Gemensam för båda artister. Fem lyckade trick (inte rena ljushopp) per nivå. Nivå 0–5, faktor 1.0, 1.5, 2.0, 2.5, 3.0, 3.5. Maxnivån hålls vid liv med fortsatt trickserie. Ett valfritt ljushopp efter varje fem lyckade trick; två ljushopp avslutar serien. Tidigt enstaka ljushopp före femgränsen: tidigare regel sade bryt, senaste formulering betonade två ljushopp; bekräfta exakt regel före implementation. Skruvljushopp räknas preliminärt som trick enligt diskussionen. Inget krav på olika trick ännu. Högsta uppnådda faktor gäller retroaktivt för hela aktuella serien, även första fem. Grundpoäng kan visas som gradvis ökning i indikatorn, bonus hålls separat tills serieavslut; aldrig dubbelbokföring. Vid avslut bokförs bonus exakt en gång och serien nollställs. Ny serie kan börja direkt. Slut vid krasch, två ljushopp eller 60 s; vid tidsslut bokförs bonus innan slutnivå/PB. Ingen numerisk poäng eller faktorsiffra under spel; MULTIPLIER-text ökar i visuell intensitet per nivå, försvinner vid avslut. Performance-bar stiger mjukt när bonus bokförs. Färger/effekter och nivågränser ej fastställda.

## Krasch
Alla får alltid 60 sekunder, timer fortsätter under återhämtning. Krasch bryter endast aktuell serie, inte omgången. Bokför eventuell bonus först, dra sedan 7.5 % av ALL samlad Performance-poäng oavsett aktuell aktivitet; golv 0. Testreglage 0–20 %, jämför 5/7.5/10 %. Visuell kort röd puls och nedgång. Redan bokförda poäng ingår i avdragsbasen. Äldre design om krasch som avslutar Performance-omgången är ersatt.

## Godkänt räkneexempel
Ljushopp 0 + grupperad 0.25 + sträckt 0.35 + sträckt med tre skruvar 0.95 + grupperad dubbel med tre skruvar 1.30 = 2.85 (fyra trick, ingen multiplier). Lägg till grupperad 0.25: fem trick, 3.10 grundpoäng, faktor 1.5, vilande bonus 1.55. Vid serieavslut utan krasch 4.65. Vid krasch och ingen tidigare poäng: 4.65 * 0.925 = 4.30125 (visat 4.30). Fortsätt omgången. Flera serier ackumuleras.

## Nästa steg / öppet
- Trippelvolter, Mollis, överhopp, framåt/bakåt eventuell skillnad, blandade kroppspositioner, fristående multipla skruvar och variation/upprepning: inte beslutade.
- Automatiskt 60 s ljushoppstest i riktig Arena-fysik, höjduppbyggnad och mål 70 % genomsnittlig maxhöjd; räkna båda artisternas faktiska landningar. 40–60 hopp var endast grov uppskattning, inte verifierad. Jämför 5/10 hopp och 60 s.
- Performance-nivågränser, slutstatistik och visuell kalibrering efter test. Invänta Creator innan bygge 0.03; inga spel- eller Firebase-ändringar.
