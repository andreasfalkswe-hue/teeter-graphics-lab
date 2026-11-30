# TEETER – Levande utvecklingslista
Uppdaterad 2026-11-30. Sammanfattning av dokumenterade öppna uppgifter, inte nytt bygggodkännande. Läs ihop med [projektloggen](../TEETER-PROJECT-STATE.md), [designbesluten](DESIGN-DECISIONS-2026-11-30.md) och [historiska roadmap](3D-ROADMAP-0.47.md). Äldre planeringspunkter ersätts av senare verifierade statusar.
## Statusnyckel
🟢 Godkänt i angiven version; 🟠 godkänt i labb men ej integrerat / förbättring kvar; 🟡 användartest väntar; 🟣 teknisk verifiering; ⚪ planerat; 🔒 skyddad referens. Flytta inte en punkt till färdig i huvudspel bara för att ett labb är godkänt.
## Aktuellt
- 🟡 M01 Menu Design Lab 0.02: första menyutkastet byggt; användarens visuella test återstår. CI 46366791539 senast in_progress. Testlänk https://andreasfalkswe-hue.github.io/teeter-graphics-lab/menu-lab/002.html. Settings endast UI, ingen spelstart. Mjukare miljörotation/laddningspaus tidigare önskad; 0.02 återanvänder 0.01:s övergång, därför fortfarande öppen.
- 🟠 A01 Individuell artistmotorik: Master Lab 0.14 byggd, 14 hopp/8 krascher och individuella mätningar passerade CI 46324890551, helkroppsgranskning 46325172551; användaren godkände båda rörelserna. Kvinnans samlade ben och mannens vänsterknälyft cirka vart femte hopp (balansgest på brädan, fot åter före belastning). Endast ordinarie labbsekvenser; INTE integrerat i Arena 0.50 eller de spelbara miljöerna. Ultra Lab använder fångad 0.14-animation, vilket inte innebär spelintegration. Nästa: separat integrationskandidat, bevara fotkontakt, fysik, styrning och krascher, verifiera mot 0.50 och 0.14. Kräver bygggodkännande.
- 🟠 A02 Kvinnans armar skakiga i Ultra Lab/Shibuya enligt senaste feedback. Reproducera i samma motor och andra miljöer, jämför samma animationstid, utred interpolation/rigg/FPS. Orsak ännu okänd. Ingen ändring godkänd.
- 🟡 G01 Ultra Lab 0.03: 28 s (3 meny + 10 normal + 15 repris), kamera innanför gradäng. CI 46361986362 success; visuell feedback generellt bra flyt, armfråga ovan. WebGL2; verklig WebGPU ännu ej visuellt verifierad. MP4-status ej kontrollerad här. Välj premiummotor först efter jämförelse. Skydda befintliga spel.
## Vilande och framtida
- 🟠 A03 Klädernas passform, hår och mer realistiska modeller: Master Lab 0.13 provisoriskt godkänd; mer realistisk anatomi/kläder senare. Undvik att riva upp godkända rörelser.
- 🟠 E01 Castaway Island 0.02 godkänd; varierade riktningar, banor, tempo och pauser för krabbor/papegoja kvar.
- ⚪ E02 Shibuya: diskret svart Falkfire-reklam på byggnad; bättre miljödetaljer, animerad trafik/folk i Ultra Lab där de ännu är statiska.
- ⚪ E03 Miljöpolering: realistiskt ljus/reflektioner/material/vatten, dag/natt och väder; UI i 0.02 men rendering ej ansluten. Miljöspecifik entré och kamera.
- ⚪ C01 Globala spelkameror och replaykameror: stabil standard, orbit och dynamisk/cinematic. Skydda styrsidor vid rotation. Island har orbit-prototyp, inte global integration.
- ⚪ R01 Replay Studio: kompakt hoppdata, ingen fast sessionsgräns i Free, valfri del av tillgänglig historik, max 60 s färdig film, tre kamerastilar, slow motion, ren bild, framtida ljus/miljöbyte; export och minnesbudget ej verifierade.
- ⚪ S01 Competition 60 s / Free utan poäng eller timer; verklig spellogik ej kopplad till meny. Trickidentifiering, execution, variation, upprepningsavdrag med återhämtning, progression, karriär och upplåsning. Exakta poängvärden öppna.
- ⚪ T01 Tutorial med transparenta fingrar, träningsläge, fler trickkombinationer och förfinade Mollis-övergångar enligt roadmap; kontrollera vad som redan fungerar före ändring.
- ⚪ S02 Showcase vidareutveckling, jämför senaste kandidater mot godkänd referens innan nytt bygge.
- ⚪ L01 Ljuddesign, spelmusik och ljudreglagens faktiska koppling.
- ⚪ P01 Prestanda: verkliga mobilmätningar av FPS, laddtid, minne och batteri; WebGPU ej godkänt visuellt.
- ⚪ O01 Originalspelet separat 5-serie: Firebase 5.19 Experience Stars-tillägg TEETER-5.19-firebase-tillagg.txt kvar enligt arbetsmanualen. Infoga på rätt ställe, ersätt inte hela reglerna. Kontrollera aktuell status innan ändring. Multiplayer/highscore/chatt och senare release separat.
- ⚪ F01 Framtida apprelease iOS/Android, VR och agentlabb enligt roadmap; inte krav för nuvarande menytest.
## Stängda eller skyddade punkter
- 🟢 Master Lab 0.14 individuella rörelser godkända i labbet; se A01 för kvarstående integration.
- 🟢 Arena 0.49 framåtgest fungerar enligt användaren, ska inte ändras. Arena 0.50 ökade synlig brädsvikt och tekniska tester passerade 46311711633; punktvis visuellt slutbesked ej dokumenterat. 🔒 Arena 0.50, 0.49, Master Lab 0.13/0.14, Shibuya 0.04, Island 0.02, Menu 0.01 bevaras.
## Påminnelserutin
Vid varje nytt TEETER-arbetspass och efter större bygge/feedback: läs denna lista, jämför med senaste projektlogg, och ge kort påminnelse om 1–3 relevanta öppna punkter när det passar (särskilt labbklart men ej integrerat). Gör samlad översikt efter cirka 5–10 utvecklingsmoment eller före chattbyte. Lägg till nya önskemål med status och nästa verifieringspunkt; stäng först med bevis i rätt version. Påminn inte om alla punkter i varje svar. Ingen bakgrundsbevakning eller schemalagd notis påstås. Ingen ny spelkod godkänd i detta dokumentationspass.


## Obligatorisk byggöversikt vid VARJE byggbegäran (2026-11-30)
Gäller alla TEETER-labb, spelbara versioner och separata delprojekt, oavsett storlek eller intelligensnivå. Varje gång användaren ber om ett bygge, läs aktuell TEETER-BACKLOG.md och relevant projektstatus och visa före kodändring en tydlig, kompakt statusöversikt med:
- 🔵 Byggs nu: exakt version/delprojekt och avgränsade funktioner i det godkända uppdraget.
- 🔒 Skyddas: tidigare godkänd version och funktioner som inte får ändras.
- 🟣/🟡 Pågående: tekniska tester, väntande visuella godkännanden och beroenden, med verklig status.
- 🟠/⚪ Kom ihåg: relevanta tidigare önskemål som är vilande, delvis utvecklade eller godkända i labb men ej integrerade. Ange nästa steg och varför punkten är relevant för det aktuella bygget. Visa normalt 1–3 relevanta punkter; länka hela backloggen.
- 🟢 Klart: relevanta tidigare godkända funktioner, med tydlig skillnad mellan labb och spelintegration.
Föreslå konkret vid behov: ”Vi har också pratat om X, som fortfarande är på Y-nivå. Vill du lägga till den i detta bygge, granska vidare eller låta den vila?” Lägg inte till nya uppgifter utan användarens godkännande. Fortsätt redan godkänt och oberoende arbete utan onödiga bekräftelsepauser. Om en ytterligare punkt måste beslutas innan ett beroende steg, fråga specifikt om den. Efter varje bygge uppdatera samma översikt med faktisk status, resultat och kvarstående punkter, och spara backlog/projektcheckpoint. Samlad genomgång efter cirka 5–10 moment är ett komplement, inte en ersättning för checklistan vid varje bygge. Påminnelser sker i aktiva arbetspass, inte som oannonserad bakgrundsbevakning.
