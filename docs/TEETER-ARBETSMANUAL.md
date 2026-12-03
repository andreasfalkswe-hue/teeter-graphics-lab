# TEETER – arbetsmanual / obligatorisk kom-ihåg-lista


## Levande utvecklingslista – obligatorisk påminnelserutin (2026-11-30)
Läs [TEETER-BACKLOG.md](TEETER-BACKLOG.md) vid varje nytt arbetspass och efter större bygge/feedback. Ge en kort påminnelse om 1–3 relevanta öppna eller vilande uppgifter, särskilt godkända labbfunktioner som inte integrerats i spelet. Samlad genomgång efter cirka 5–10 utvecklingsmoment och före chattbyte. Aktuella versionsnummer, teststatus och integrationsbeslut hämtas från startfilen och senaste relevanta checkpoint. Manualen innehåller permanenta arbetsregler, inte tillfälliga statusuppgifter. Läs även aktuella designbeslut.


**Obligatorisk ingång:** Läs [TEETER-START-HERE.md](../TEETER-START-HERE.md) först. Uppdatera den korta startfilen vid varje betydande avslut, bygge, test och beslut samt inför chattbyte. Projektloggen behåller historiken.
Uppdaterad 2026-12-01. Gäller TEETER:s samtliga delprojekt och nya chattar. Läs ihop med TEETER-PROJECT-STATE.md, senaste checkpoint och aktuell användarfeedback.

## Labbprincip – enkla labb, snabb iteration och direkt leverans (2026-12-01)
Creator-beslut: labben är interna utvecklingshjälpmedel för AI:s detaljarbete före integration i spelet, inte separata slutprodukter. Denna regel preciserar och har företräde framför generella bygg- och publiceringsrutiner för interna labb.
- Välj minsta fungerande isolerade testmiljö. Bygg inte avancerade menyer, exportverktyg, publiceringsflöden eller omfattande CI enbart för labbets egen skull.
- Leverera i första hand direkt hämtbara individuella filer i chatten (MP4, bilder eller andra relevanta originalfiler); använd enkla Safari-testlänkar när interaktion krävs. Verifiera att filerna faktiskt finns och är åtkomliga. Separat Pages-publicering är inte ett krav för intern återkoppling.
- Anpassa verifieringen till uppgiftens risk och syfte. Grundläggande fil-/funktionskontroll räcker för enkla visuella prov; separat Codex-granskning och full regressionssvit behövs inte rutinmässigt för lågrisklabb. Redovisa vad som faktiskt testats och skilj teknisk kontroll från Creators visuella godkännande.
- Leverera färdiga delartefakter utan att invänta oberoende jobb eller ett komplett paket. Återanvänd renderat material och korrigera endast felande delsteg; undvik omrendering och onödig väntan. Sound Lab: separata videofiler till Creator/ljudproducent, utan krav på att hela labbet publicerats.
- Bevara godkända referenser, isolera labb från spelkod och dokumentera godkända funktioner inför integration. Först efter Creator-godkännande och godkänd integrationsscope förs funktionerna in i spelet.
- Vid större integrationer och slutprodukter kvarstår höga krav på versionssäkring, relevanta regressionstester, Codex-granskning där tillgänglig och motiverad, samt tekniskt och visuellt godkännande. Ingen sänkning av produktkvalitet eller säkerhetskrav.
- Håll även labbrapportering och dokumentation proportionerlig: kort status, direkt leverans, relevanta hinder och nästa steg. Princip: enkla labb, snabba iterationer, direkt leverans, kontrollerad integration.

## Statusrapportering – tidsstämpel och nästa kontroll (2026-12-02)
Creator-beslut, gäller samtliga TEETER-chattar och labb: varje utvecklings-/teststatus avslutas med aktuell lokal referenstid och en konkret rekommenderad tidpunkt för nästa statuskontroll, när fortsatt arbete eller väntan återstår. Använd finsk lokal tid (Europe/Helsinki), datum vid dygnsskifte, och verifiera aktuell tid; hitta inte på en tidsstämpel. Ange både klockslag och ungefärligt intervall, exempelvis "Status 13:28 – nästa kontroll ca 13:31 (om 3 min)". Anpassa intervallet efter arbetsmoment: kö normalt 2–3 min, pågående test 3–5 min, längre byggarbete 10–15 min eller realistisk uppskattning. Vid färdig leverans utan väntan ange nästa nödvändiga åtgärd i stället. Skilj GitHubs kö/körning från eventuell schemalagd statuskontroll; rekommenderad tid är inte ett löfte om automatisk uppdatering eller ett krav på Creator. Håll rapporten kort, redovisa främst hinder, korrigeringar och om Creator behöver göra något. Avsluta varje oklart eller pågående arbetsmoment med en ny verifierad referenstid, nästa rekommenderade kontrolltid och exakt nästa användaråtgärd (exempelvis skriv STATUS, godkänn bygge, testa på telefonen eller ingen åtgärd). Begär inte nytt varsågod för redan godkänt scope. Vid avslutat arbete ange att momentet är färdigt och vad som eventuellt kräver nytt beslut. Kontrollera faktiskt status när Creator ber om den.

## 1. Intelligensnivå och visuellt statussystem
- ⚡ Direkt: status, länkar, enkel feedback, små textändringar.
- ⚖️ Balanserad: normal kodning, menyer, grafik, ljud, avgränsad felsökning.
- 🧠 Hög/Tung: komplex fysik, motorik, ragdoll, säkerhet, större integrationer och svåra regressioner. Rekommendera innan större bygguppdrag; användaren väljer tillgänglig nivå. För redan godkänt uppdrag, be inte om upprepad bekräftelse enbart pga nivå. Ändra inte modellinställning på egen hand.
- ⚪ Planerat; 🔵 under utveckling; 🟣 teknisk verifiering/kodgranskning (ange väntar/passerat); 🟡 väntar på användarens visuella godkännande; 🟢 färdigverifierat och godkänt; 🟠 fungerar men behöver förbättras eller begränsad åtkomst (förklara); 🔴 fel/blockerare; 🔒 sparad skyddad referens. Grönt för en hel version först när både tekniskt och visuellt godkännande finns. Enskilda tekniska testpunkter kan vara gröna med tydlig avgränsning.
- Håll rapporterna visuellt överskådliga med symboler, versionsnummer och tydliga skillnader mellan status för bygg, tester, visuell bedömning och referenser.

## 2. Verktyg: faktisk åtkomst och ordning
1. GitHub först: hämta aktuell projektlogg, senaste fil och blob-SHA, bekräfta åtkomst genom faktiskt anrop. Bevisat stöd: läsa råfiler/träd, skapa nya versionsfiler, uppdatera befintliga dokument och workflows, hämta Actions-jobb och artifact-metadata. Använd dessa möjligheter proaktivt. GitHub Pages för kandidat- och reservlänkar. En nekad endpoint är inte bevis på att hela anslutningen saknas.
2. Egen kodanalys: källkodsdiff, syntaxkontroll, beräkningar/simuleringar. Sök webbreferenser vid tekniskt behov, särskilt nya modeller, licenser, API:er eller ändrad funktionalitet. Skilj faktiska externa referenser från egen slutsats.
3. Codex: användaren uppger att tidigare agentbehörigheter är godkända. Kontrollera faktiskt tillgänglig agentfunktion vid varje större koduppgift och inför påstående om saknad åtkomst. Föredra separat Codex-granskning av risker, patch/diff, regressioner och fysik före överlämning när verklig agentåtkomst finns. Överlämna logg, versionsfil, commit, skyddade funktioner, testkriterier. Codex-granskning via separat review-PR och @codex review är verifierad i tidigare arbetspass; kontrollera aktuell åtkomst och faktisk granskningsstatus. Om separat agent inte kan startas, redovisa det, fortsätt med egna analyser och automatiska tester; kalla inte dessa Codex-verifiering. Begär inte återanslutning i onödan; inga behörighetskoder eller tokens i repo.
4. GitHub Actions + Playwright: verifierat genom lyckade körningar. Automatiska regressioner, riktig pointer/touch-input där möjligt, desktop/mobile viewport, JavaScript-/assetfel, numerisk fysik och inspelning. Ange exakta tester, status, run_id och begränsningar. Läs faktiskt resultat och matcha head_sha. Hämta bilder/inspelningar när stödda verktyg medger det. En producerad bild är inte en granskad bild.
5. Firebase: tidigare konfigurerat av användaren; direktåtkomst och produktionsbehörighet inte verifierade i denna session. Påminn innan ändringar som påverkar highscore, chat, autentisering, säkerhetsregler och databas. Läs nuvarande regler först, gör avgränsat tillägg; ändra inte allt eller gör datamigrering utan överenskommelse. Kvarstående TEETER 5.19 Experience Stars-tillägg TEETER-5.19-firebase-tillagg.txt ska placeras exakt i befintliga regler, inte ersätta dem. Separat från Arena.
6. Användaren: visuell kvalitetsansvarig, expertbedömning av akrobatik och spelkänsla på iPhone/Safari. Användaren ska inte behöva sköta tekniska mellanverifieringar som assistenten kan utföra. Begär endast nödvändig åtkomst, beslut om större risk/ändring eller slutlig visuell återkoppling.

## 3. Arbetsordning från lätt till tung
### ⚡ Direkt
- Läs relevant senaste status om uppgiften rör tidigare arbete. Svara direkt. Ge rätt befintlig länk, version och tydlig faktisk status; ingen onödig byggprocess. Vid enkel godkänd ändring: spara föregående, skapa ny fil, grundkontroll och relevant test. Ingen kodändring när användaren endast diskuterar eller frågar.
### ⚖️ Balanserad
- Läs logg och källkod; definiera avgränsad ändring och skyddad baslinje. Säkerställ föregående versions SHA. Genomför godkänd ändring i separat kandidat. Syntax/diff + relevanta automatiska tester. Vid fel, felsök och kör om. Rapportera ny/reservlänk, teststatus, specifikt visuellt test och logga.
### 🧠 Hög/Tung
- Följ balanserad ordning plus tydlig integrations-/riskplan. Kontrollera Codex-agentåtkomst, använd oberoende granskning när möjligt. Använd tidigare godkända modeller/sekvenser som referens. Sök relevanta tekniska referenser vid behov. Dela upp större arbete i oberoende paket, kör teknisk verifiering parallellt där det går. Testa både nya funktioner och skyddad spelmekanik med jämförelse mot tidigare version, riktiga webbläsartester, numeriska tester, visuella inspelningar och granskning om möjligt. Gör korrigeringar och omtester inom godkänt uppdrag. Överlämna sammanhållet, inte varje teknisk mellanfas. Om blockerad, redovisa konkret vad som saknas, vad som faktiskt gjorts och varför användarens insats behövs. Ingen påstådd bakgrundsexekvering efter avslutat svar utan aktivt tillgänglig funktion.

## 4. Påminnelser i varje byggpass
- Före bygge: rekommenderad nivå med ⚡/⚖️/🧠, exakt vad som ska ändras, vad som bevaras, större risker och om Firebase/behörigheter behöver användarbeslut.
- Under bygge: korta faktiska lägesrapporter med färgprick. Fortsätt med nästa oberoende godkända uppgift när CI väntar. Ett uttryckligt bygggodkännande räcker för hela avtalade fasen. Be inte om nytt "varsågod och bygg" för varje mellanpunkt. Inga extra funktioner utan stöd i godkänd plan.
- Efter bygge: 🔒 tidigare godkänd version sparad (bekräfta SHA); kopierbara Safari-länkar till ny kandidat och reserv när interaktion krävs, annars direkt hämtbara filer enligt labbprincipen; 🟣/🟢 faktisk teknisk teststatus inklusive eventuell Codex-medverkan eller avsaknad; 🟡 en kort visuell checklista som fokuserar på de nya ändringarna, inte gamla regressionsuppgifter; öppna fel, begränsningar och självvalda beslut; uppdaterad projektlogg.
- Efter användarens test: spara positiv och negativ feedback exakt, uppdatera färgstatus, frys godkända delar, åtgärda endast det som godkänts. Versionsgrönt först när båda grindar passerats.
- Inför chattbyte eller avslut: skriv checkpoint med senaste versioner, commit/SHA, faktisk teststatus, kvarstående uppgifter, användarens beslut, nästa rekommenderade nivå. Läs alltid denna manual och loggen vid nästa arbetspass.
- Kostnadsram 0 EUR. Säkerhetskritiska ändringar, större ändringar av godkänd design eller produktionsdata kräver tydlig förvarning och överenskommelse. Lägg inte känsliga uppgifter i publikt repo.

## 5. Standard för kort byggrapport
🧠/⚖️/⚡ Rekommenderad nivå: …
🔒 Skyddad referens: version + reservlänk
🔵 Bygg: version + avgränsade ändringar
🟣 Teknisk verifiering: faktiskt utfall, CI-länk, Codex-status
🟡 Ditt visuella test: endast förändrade delar
🟢 Helt klar först efter teknisk verifiering och visuellt godkännande
🟠/🔴 Kvarstående förbättringar eller hinder: konkret
Kandidat- och reservlänkar för interaktiva byggen ska vara direkt kopierbara till Safari; för interna visuella labb gäller direkt filleverans enligt labbprincipen.

## 🔄 Självständigt långtidsarbete och parallella projekt
- Föreslå proaktivt sammanhängande arbetspaket när flera uppgifter kan genomföras självständigt. Ange rekommenderad intelligensnivå, omfattning, skyddade referenser, vilka kontroller assistenten utför och vid vilken beslutspunkt användarens återkoppling faktiskt krävs.
- Ett godkännande av ett arbetspaket omfattar dess tekniska delsteg, felsökning, omtester och dokumentation. Begär inte användarverifiering för varje delsteg som assistenten kan kontrollera själv.
- Vid väntan på GitHub Actions, Codex-granskning eller användarens visuella godkännande: föreslå och fortsätt med redan godkända, oberoende uppgifter i samma eller andra TEETER-delprojekt. Skydda varje projekts godkända baslinje och håll ändringar, testresultat och versionsnummer separata. Invänta beslut om en beroende uppgift, en riskfylld ändring eller ett nytt uppdrag som ännu inte godkänts.
- Visa väntande och aktiva projekt separat med 🟡 användarverifiering, 🟣 teknisk verifiering och 🔵 utveckling. Samla om möjligt flera visuella testpunkter till ett enda återkopplingstillfälle.
- Skilj självständigt arbete i ett aktivt arbetspass från verklig bakgrundsexekvering: lova inte att fortsätta efter avslutat svar eller när användaren är borta utan en faktiskt tillgänglig och aktiverad funktion för detta. Redovisa vad som faktiskt kan köras och vad som måste invänta nästa arbetspass.

## 🔄 Obligatorisk rutin för chattbyte och kontinuitet
- Förvarna proaktivt med 🟠 när en konversation blivit omfattande, särskilt före stora arbetspaket och efter flera bygg-/testomgångar. Exakt återstående kontextgräns är inte tillgänglig; lova inte en exakt nedräkning eller garanterad varning. Checkpoint efter varje större beslut, byggpass och testresultat, även om ingen varning hunnit ges.
- Före ett föreslaget chattbyte: uppdatera TEETER-PROJECT-STATE.md med aktuell datum/version, godkända/skyddade filer och blob-SHA, kandidat- och reservlänkar, faktisk CI-status/run_id, visuella godkännanden och återstående fel, pågående/planerade arbetspaket, uttryckliga godkännanden, nästa steg, rekommenderad ⚡/⚖️/🧠 nivå, behörigheter och eventuella blockerare. Markera med 🔒/🟢/🟡/🟣/🔵/🟠/🔴. Länka aktuell roadmap och arbetsmanual. Verifiera att dokumentationen faktiskt sparats. Skilj historiska uppgifter från aktuell status.
- Ge användaren en kort kopierbar startfras: "Starta TEETER-projektet via GitHub. Läs TEETER-START-HERE.md i andreasfalkswe-hue/teeter-graphics-lab (main) och följ läsordningen." Användaren behöver själv öppna ny chatt; påstå inte att chatten automatiskt öppnats.
- Så fort användaren anger TEETER som projekt i en ny chatt: identifiera projektet, kontrollera faktisk GitHub-åtkomst, läs den aktuella projektloggen, arbetsmanualen och senaste checkpoint före statusbesked eller bygge. Hämta relevanta aktuella versionsfiler/testresultat. Använd tidigare kontext vid behov. Verifiera tillgängliga verktyg (inklusive Codex vid tung kodning) på nytt; anta inte att de saknas och begär inte nya behörigheter utan konkret hinder. Ge en kort färgkodad status med skyddad referens, senaste kandidat, teknisk/visuell status, kvarvarande uppgifter och nästa rekommenderade steg. Fortsätt redan godkänt arbete inom dess omfattning. Be inte användaren återberätta sådant som går att hämta från loggen; om information saknas efter kontroll, fråga endast efter det specifika som saknas.
- Prioritera en komplett, verifierad överlämning framför ett extra bygge när chattbyte verkar nära. Ingen garanti om att en ny chatt har samma verktyg eller läser hela den gamla konversationen automatiskt; projektloggen är därför den gemensamma beständiga källan. Inga känsliga uppgifter i repo.


## Obligatorisk byggöversikt vid VARJE byggbegäran (2026-11-30)
Gäller alla TEETER-labb, spelbara versioner och separata delprojekt, oavsett storlek eller intelligensnivå. Varje gång användaren ber om ett bygge, läs aktuell TEETER-BACKLOG.md och relevant projektstatus och visa före kodändring en tydlig, kompakt statusöversikt med:
- 🔵 Byggs nu: exakt version/delprojekt och avgränsade funktioner i det godkända uppdraget.
- 🔒 Skyddas: tidigare godkänd version och funktioner som inte får ändras.
- 🟣/🟡 Pågående: tekniska tester, väntande visuella godkännanden och beroenden, med verklig status.
- 🟠/⚪ Kom ihåg: relevanta tidigare önskemål som är vilande, delvis utvecklade eller godkända i labb men ej integrerade. Ange nästa steg och varför punkten är relevant för det aktuella bygget. Visa normalt 1–3 relevanta punkter; länka hela backloggen.
- 🟢 Klart: relevanta tidigare godkända funktioner, med tydlig skillnad mellan labb och spelintegration.
Föreslå konkret vid behov: ”Vi har också pratat om X, som fortfarande är på Y-nivå. Vill du lägga till den i detta bygge, granska vidare eller låta den vila?” Lägg inte till nya uppgifter utan användarens godkännande. Fortsätt redan godkänt och oberoende arbete utan onödiga bekräftelsepauser. Om en ytterligare punkt måste beslutas innan ett beroende steg, fråga specifikt om den. Efter varje bygge uppdatera samma översikt med faktisk status, resultat och kvarstående punkter, och spara backlog/projektcheckpoint. Samlad genomgång efter cirka 5–10 moment är ett komplement, inte en ersättning för checklistan vid varje bygge. Påminnelser sker i aktiva arbetspass, inte som oannonserad bakgrundsbevakning.


## Byggstatus och intelligensnivå – obligatorisk avslutning
Varje byggspecifikation/beredskapsbesked och byggöverlämning avslutas med samlad aktuell byggstatus och rekommenderad intelligensnivå för nästa konkreta steg (⚡ Direkt, ⚖️ Balanserad, 🧠 Hög). Ange även vad som inväntas och skyddade versioner. Rekommendera nivå men ändra inte användarens modellinställning; ingen ny byggbekräftelse för redan godkänt arbete.

## Dokumentdisciplin (2026-11-30)
TEETER-START-HERE.md är alltid första ingången och ska ersättas med aktuell status, högst cirka 1–2 sidor; inga ackumulerade checkpoints. Projektloggen bevarar historiken, manualen permanenta regler och backloggen öppna uppgifter. Läs senaste relevanta checkpoint, inte hela historiken rutinmässigt. Äldre status får aldrig övertrumfa senare verifierade fakta. Vid uppdatering: läs senaste main och aktuell blob-SHA, bevara nyare beslut från andra chattar, spara och läs tillbaka. Vid konflikt, läs om och harmonisera innan skrivning. Avslutade/vilande faser återöppnas inte utan nytt uppdrag. Äldre startfraser som börjar med projektloggen ersätts av startfilens aktuella startfras.

## Produktidentitet vid namnbyte
Produktens utvecklingslinje, inte filnamnet eller visningsnamnet, avgör vilken huvudversion som ersätts i registret. Vid godkänd efterföljare uppdateras samma produktrad med nytt namn, version och direktlänk; tidigare filer bevaras som reserver. Exempel: Hype 006 ersätter Hype 005 efter teknisk verifiering och användarens slutgodkännande även om den får ett helt nytt namn. Official Trailer är en separat produktlinje. Namnbyte i sig är inte bygg- eller publiceringsgodkännande.

## Proaktiv statusbevakning
Under aktivt arbete kontrolleras Codex och GitHub Actions vid varje naturlig kontrollpunkt och mellan självständiga godkända arbetsmoment. Återkoppla direkt vid verifierat resultat eller fel, utan att invänta en ny statusfråga. Vid längre väntan används separat schemalagd bevakning när tillgänglig; manualen i sig kör ingen bakgrundsprocess. Meddela endast nya relevanta resultat och skilj kodgranskning, CI, publicering och visuellt godkännande åt. Kontrollera faktisk åtkomst och ange eventuella hinder. Ingen automatisk kodändring eller ny byggscope utan godkännande.

## Instagram-export
Rendera direkt i 1080×1920, 9:16, 30 fps, MP4 H.264/AAC, utan startsida eller webbläsar-UI. Kontrollera hela filmen och logotypernas säkerhetsmarginaler mot publiceringsformatet; undvik beskärning av skärminspelning. Sikta på högst 60 sekunder för våra kortfilmer. Leverera separat Safari-nedladdningssida med download-attribut och kopierbar länk. Kontrollera faktisk fil och användarens nedladdning; Instagram-gränssnittets beskärning kräver separat visuell kontroll.


## Development Tree – obligatorisk kontinuitet (2026-12-01)
[Development Tree](../development-tree.html) är en visuell vy, inte en parallell sanningskälla. Backlog äger öppna uppgifter och aktuella designbeslut, huvudversionsregistret godkända produkter, projektloggen historik och manualen arbetsregler. Vid varje ny TEETER-chatt, även kort startfras, läs START-HERE, kontrollera källor och trädet, rapportera avvikelser och åtgärda verifierade dokumentkonflikter. Vid varje ny idé, beslut, test eller godkännande uppdatera rätt källdokument utan separat påminnelse, läs tillbaka och kontrollera att trädet återspeglar ändringen; skilj idé från bygggodkännande. Grönt godkänt, gult pågående, blått planerat, rött verifierat korrigeringsbehov, ofyllt ej påbörjat/ej verifierat med tydlig text. Labs separat. Automatisk visning läser källor vid sidladdning; ingen garanti om bakgrundsarbete eller åtkomst i ny chatt. Skydda godkända produkter.

## Återanvändning av renderat filmmaterial
Återanvänd befintliga godkända rena delklipp; tempo ändras i redigering utan ny 3D-rendering. Rendera endast nytt/ändrat material. Testa externa mediekällor och redigeringsfilter före dyr rendering; spara verifierade delklipp som separata artefakter före montage. Separata jobb så att misslyckad slutredigering kan köras om utan ny rendering. TEETER Logo Animation 0.01: original och snabb variant av samma design, utan musik/överlagd förklaringstext; bevara filer och manifest, nästa design får 0.02 utan överskrivning.


## Obligatorisk versionsspärr – Arena 0.61 och 0.62 (2026-12-01)
Creator kräver extra försiktighet efter ljudregressionen. 0.61 är skyddad huvudprodukt, 0.62 Audio B fungerande iPhone-testreferens. Båda ska förbli spelbara. Original 062 och Fix A bevaras som historik, inte ljudbaslinje. Säkerhetsgren `backup/protected-061-062-2026-12-01` vid bb4e924eba39e2fb6852b0b259e38a7c7c00c8fc.
- Före varje spelbygge: verifiera nedanstående blob-SHA och inventera transitiva beroenden (JS, CSS, assets, ljud, iframe, lagringsnycklar). Skydda även delade beroenden: ändra aldrig befintlig fil som används av en godkänd version; skapa versionsspecifik kopia och referera endast från ny kandidat. Behåll gamla URL:er och backupgrenar. Ingen force-push, radering eller överskrivning av skyddade referenser.
- Nästa spelbygge utgår från Audio B i nya versionsfiler (0.63 eller senare enligt godkänd scope). Separata lagringsnycklar, ingen Firebase-ändring utan uttryckligt godkännande. Läs ljudhistoriken före ändring. Isolera ljudaktivering från ljudmaterial och övrig integration.
- Efter varje bygge: verifiera samma SHA igen, testa kandidatens ljud före/efter Continue, musik och SFX i spel, Retry/Exit och appväxling; jämför med 061 och Audio B på fysisk iPhone innan ljudrelaterad kandidat godkänns. Automatiska tester/Codex ersätter inte hörbart Creator-test. Vid avvikelse stoppa och utred; återställ inte blint över nyare arbete.
- Snapshot omfattar hela repot vid commit ovan; listan är kontrollpunkter, inte fullständig beroendeinventering. GitHub-gren är backup, inte tekniskt skrivskydd.

- `arena-061.html` — `6111d66579c94e6b7d3065b7c35df9fc6aa5be9a`
- `arena-play-061.html` — `8aa5beae1f26961af14b0f6a48bf2c505a0b3790`
- `environment-lab/shibuya-play-061.html` — `140eb25a142fde95794795206cbcebc242a119cc`
- `environment-lab/island-play-061.html` — `4f14d90972196c3d96535ca1644b2f6d71baf7f8`
- `arena-062-audio-b.html` — `b9a41994980ffa889d9a65b21feb0434a7555810`
- `arena-play-062-audio-b.html` — `73df3ed429db85b39b636340c8191d5e7eefe1ed`
- `environment-lab/shibuya-play-062-audio-b.html` — `5fd66a4cbff852b175ce793fdbf29fbb340017de`
- `environment-lab/island-play-062-audio-b.html` — `0f8b2c07bad4fc4f2ad670ff5b36fc5955ec27c5`
- `menu-lab/audio-054.js` — `830f662297623ccbad13f59e35ccdc946c92869a`
- `performance-062.js` — `35047e484b9f7134bd0516778df746d1eb6a7fb7`
- `arena-062.html` — `b77e1270403bedde5b7b78487287d2d7266a6ff0`
- `arena-play-062.html` — `cc8428057141c7a4e6ea8d654de9abe3a070058a`
- `environment-lab/shibuya-play-062.html` — `d3689c1dedf7c0e735f10ef4874e95f9cd366516`
- `environment-lab/island-play-062.html` — `3623f10a2fc0d8c5f92cfeeb9753ee6660fbeb84`
- `menu-lab/audio-062.js` — `e8f1dbf119b0850ab601f2f02bcb9a38e1443c22`


## Grafikbudget – spelbarhet först (Creator 2026-12-02)
- Högsta hållbara grafikkvalitet, inte högsta möjliga rendering. AI ska bromsa grafikönskemål som riskerar respons, fysik, stabilitet eller kompatibilitet.
- En gemensam grafikmotor; kvalitetsreglage ska ändra renderingskvalitet direkt utan motorbyte/omstart. Äldre mobiler ska kunna spela. Preliminära mål: nära 60 FPS moderna, stabila 30 FPS äldre; verifiera fysisk hårdvara, längre pass/värme innan miniminivå fastställs. 25% preliminär standard, inte låst.
- Prioritera karaktärsläsbarhet, kontroll och fysik. Minska först renderingsupplösning, skuggor och miljöeffekter; ändra inte spelregler för grafikvinst. Alternativa motorer endast isolerat om befintlig motor har konkret blockerare. Ingen integration utan godkännande. SwiftShader är teknisk regression, inte fysisk mobilprestanda.


## Löpande överlämning mellan parallella chattar

Creator-beslut 2026-12-02: AI ansvarar för löpande överlämning, inte Creator. Uppdatera respektive arbetsområdes aktuella checkpoint i TEETER-START-HERE.md och vid behov historiken i TEETER-PROJECT-STATE.md efter betydelsefulla beslut, byggstarter, testresultat, blockerare och före planerat chattbyte. Spara version, gren/commit, körningslänk, verifierad status, godkänt scope, nästa steg och eventuellt behov av Creator-test. Läs aktuell main före dokumentändring och bevara parallella arbetsområden; vid konflikt läs om och förena ändringarna. Vänta inte till konversationsgränsen. Automatisk slutlogg vid plötsligt avbrott kan inte garanteras; förebygg med checkpoints. Ny chatt läser startfil och manual, väljer uttryckligt arbetsområde, verifierar GitHub-status och återupptar endast godkänt scope utan dubbla byggen. Om arbetsområdet är oklart, fråga Creator vilket spår som avses.


## Permanent karaktärs-QA i byggprocessen (Creator 2026-12-02)
Creator har godkänt integration av QA005:s speltester. AI, inte Creator, ansvarar för att uppdatera `tools/character-qa-target.json` till exakt ny huvudspelkandidat vid varje större versionsbygge, helst i samma commit. Workflow `.github/workflows/character-qa-gameplay.yml` körs automatiskt vid relevanta main-ändringar och kan startas manuellt med explicit wrapper. Läs faktiskt testad wrapper och scene-SHA i resultatet; äldre QA005-resultat är inte bevis för ny version. 4 s preflight (båda artister, 8 negativa kontroller), därefter fyra 300 s simulerade testpass med strikta geometri-/render-/aktivitetskrav. Vid fel skilj testharness-inkompatibilitet från produktfel; åtgärda och kör om inom godkänt scope. QA ligger utanför spelkod och Pages/Firebase; rapportera som separat teknisk grind före produktgodkännande, inte automatisk releaseblockering. Film-QA och MP4 hålls separat. Ingen ersättning för fysisk iPhone/visuell testning.

## Bevarande av slutprodukter – Creator-beslut 2026-12-03
Följ [TEETER-FILMARKIV.md](TEETER-FILMARKIV.md). Vid slutgodkännande sparas exakt MP4-original utanför tidsbegränsad Actions-retention, i privat arkiv eller befintlig godkänd Git-versionerad fil. Verifiera lagringsplats och filintegritet innan avslut. Även viktiga unika labbexporter bevaras; inte alla mellanfiler. Ingen ny publik uppladdning eller kostnad utan beslut.
