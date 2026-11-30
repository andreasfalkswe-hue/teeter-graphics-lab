# TEETER – Designbeslut 2026-11-30
## Spelidentitet
Realistisk språngbrädeakrobatik, tävlingsutveckling och kreativt filmskapande. Miljöer och replay är en del av spelets kärna.
## Grafik och miljö
Sikta på högst två grafikmotorer: originalmotorn (Three.js) för Low/Medium och en alternativ premiummotor för High/Ultra om testerna motiverar det. Spelaren ser kvalitetsnivån, inte motorvalet. Samma fysik, animation, reglage och poänglogik. Premiummotor ej utsedd. Dag/natt och väder oberoende av grafiknivå. Arena behålls som originalidentitet; Shibuya och Castaway Island som alternativa miljöer.
Feedback Ultra Lab 0.03: generellt bra flyt på telefonen. Kvinnliga artistens armar verkar skakigare i Shibuya; användaren ska dubbelkontrollera, ännu inte isolerat till motor eller miljö. Kontrollera utan att ändra referensanimationer i onödan.
## Spellägen
Competition: 60 sekunder, execution, svårighetsgrad, variation och progression. Upprepade identiska trick ger avtagande poäng; avdrag kan återhämta sig vid variation. Karriärstege kan låsa upp miljöer. Poängvärden inte beslutade.
Free Mode: ingen nedräkning eller poängsättning, ingen fast sessionsgräns. Fritt experimenterande och filmskapande.
## Replay Studio
Båda lägen. Spara kompakt hoppdata, inte video medan man spelar. Ambition att kunna välja valfri sammanhängande del ur en lång session; ingen låst 15-minutersgräns. Verklig historiklängd avgörs genom lagrings- och prestandatester. Exporterad film högst 60 sekunder även med slow motion; val av Static, Orbit, Cinematic. Regler och UI kan döljas. Miljö/ljus/väder och högre kvalitet i efterhand är mål, ännu ej verifierad funktion. Exakt exportteknik ej beslutad.
## Huvudmeny och Menu Design Lab 0.02
Bygg vidare på 0.01 och skydda Arena 0.50. Filmisk, stilren, stor levande 3D-bakgrund, tydlig lätt transparent TEETER och Falkfire-credit. Behåll pilar/svep och miljöval samt Enter Arena / Enter Shibuya / Enter Island. Competition och Free synliga direkt på huvudmenyn. Diskret Settings-knapp, elegant popup med Graphics Quality (4 fasta nivåer), Weather (0–100), sol/måne (dag/natt) och ljudreglage. Spelaren kan ändra och spara val; ingen effekt på bakomliggande rendering, ljud, ljus eller väder än. Miljöbyten är riktiga, som i 0.01. Enter ska stanna i prototypen. Ingen start av spel. Sol/måne som snabbval inne i framtida spelmiljö är förslag, inte implementerat. Replay Studio, karriär och leaderboard inte integrerade i detta menyutkast.
## Versioner
- Referens: menu-lab/index.html (0.01), oförändrad.
- Utkast: menu-lab/002.html. Default Competition, Medium, Clear, Day och ljudval på; designval som kan ändras efter feedback. Inställningar lokalt sparade där webbläsaren tillåter det; miljöval återgår till Arena vid omladdning.
- Test: .github/workflows/menu-lab-002.yml; kontroll av 3 miljöer, settings, bibehållen menynavigering, persistens, skärmstorlekar samt referenshashar. Testresultat och faktisk Safari-vy återstår vid detta dokumenttillfälle.
