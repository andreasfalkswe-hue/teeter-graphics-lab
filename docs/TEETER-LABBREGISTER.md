# TEETER – labböversikt och snabbstart (förslag 01)

**Granskningskandidat 2026-12-02.** Organisationsvy, inte byggorder eller ny sanningskälla. Utgångspunkt: `fd45ef43dd9a42e5442c49e2074ed079622f2c36`. Inga labb slås ihop tekniskt. Statuskolumnen är en dokumenterad ögonblicksbild, inte live-CI eller nytt godkännande. Läs senaste main innan beslut.

## Snabbstart – samma etablerade startfras

> Starta TEETER-projektet via GitHub. Läs TEETER-START-HERE.md i andreasfalkswe-hue/teeter-graphics-lab (main) och följ läsordningen.

1. Läs alltid [START-HERE](../TEETER-START-HERE.md), [arbetsmanualen](TEETER-ARBETSMANUAL.md), [samarbetsprofilen](TEETER-SAMARBETSPROFIL.md), [backloggen](TEETER-BACKLOG.md), [huvudversionsregistret](TEETER-HUVUDVERSIONER.md) och senaste relevanta [checkpoint](../TEETER-PROJECT-STATE.md). Kontrollera aktuella GitHub-commits, PR och CI för arbetsområdet. Denna snabbvy ersätter inget av detta.
2. Välj ett uttryckligt arbetsområde. Kontrollera om en annan chatt redan driver samma scope, och återuppta bara godkänt arbete. Om oklart: fråga om just arbetsområdet. Startfras är inte bygggodkännande.
3. Rapportera kort: aktuell kandidat/referens, verifierat läge, hinder, nästa steg och eventuell Creator-åtgärd. Håll status för bygg, CI och Creator-godkännande åtskilda.
4. Vid checkpoint: läs aktuell main och blob-SHA, bevara parallella ändringar, uppdatera rätt källdokument och läs tillbaka. Vid konflikt harmonisera, aldrig skriva över. Uppdatera bara relevanta delar; historik till projektloggen, öppna uppgifter till backloggen, permanenta regler till manualen, godkända produkter till registret.

## Säkerhetsgränser

- Skydda samtliga tidigare godkända versioner och deras transitiva beroenden; kontrollera SHA före/efter bygge enligt arbetsmanualen. Separata versionsfiler och befintliga URL:er bevaras. Ingen radering, force-push, omdöpning eller ändring av spelkod, CI, Firebase eller godkända referenser i organisationsarbetet.
- Aktivt, vilande, kandidat, skyddad referens och öppet integrationsarbete är olika dimensioner. Vilande labb återöppnas inte automatiskt. En skyddad referens är inte samma sak som ett aktivt labb.
- Grupperna nedan är navigation. Labbens isolering, namn, testmetodik, egna repositories och godkännandeflöden kvarstår. Gemensam QA (inklusive Character Integrity QA005) är tvärgående, inte ett krav att göra alla experiment till full CI-produkter.
- Huvudspel, Original 2D, trailer och teaser är produktlinjer, inte labb. Replay Studio/Editor är ett utvecklingsspår i huvudspelet och framtida separat labb nämns i källorna; räknas inte som verifierat självständigt labb här. VR Capture/Speed är också koncept tills separat labb verifierats. Western Stunt har eget repo; dess tekniska beroenden av TEETER är inte verifierade.

## Inventering

| Grupp | Labb | Funktion | Filreferens | Dokumenterat läge vid granskning | Sökterm i källor |
| --- | --- | --- | --- | --- | --- |
| Grafik | 3D Graphics Lab | Grafik och rendering; historiskt även rörelseprover | [Referens](../showcase.html) | Inventerad; aktuell fas ej fastställd | Graphics Lab |
| Grafik | Ultra Lab | Grafikskalning och renderingsprestanda | [Referens](../ultra-lab/013-play.html) | Vilande; ULTRA-INT-01 överlämnad till huvudspelet | Ultra Lab vilande |
| Rörelse & fysik | Motion Lab | Rörelseprover | [Referens](../motion-lab.html) | Inventerad; aktuell fas ej fastställd | Motion Lab |
| Rörelse & fysik | Rotation Lab | Rotation och skruv | [Referens](../rotation-lab.html) | Inventerad; aktuell fas ej fastställd | Rotation Lab |
| Rörelse & fysik | Motion Transfer Lab | Överföring av rörelser; transfer-test | [Referens](../transfer-lab.html) | Inventerad; aktuell fas ej fastställd | Motion Transfer Lab |
| Karaktärer | Artist Design Lab | Modeller, kroppsform och utseende | [Referens](../menu-lab/artist-062.html) | Öppet förbättringsarbete; ingen ny byggorder | A04 Artist Design Lab |
| Karaktärer | Western Stunt Lab | Separat stunt- och karaktärsexperiment | [Referens](https://github.com/andreasfalkswe-hue/western-stunt-lab) | Separat repo; aktuell fas ej fastställd | Western Stunt Lab |
| Spelmekanik & integration | Performance Lab | Poäng, trick, variation och repetition; inte FPS | [Referens](../performance-lab/003.html) | Skyddad 0.03; kalibrering kvar | Performance Lab 0.03 |
| Spelmekanik & integration | Master Lab | Samordnade artist-, motorik-, landnings- och kraschprov | [Referens](../master-lab-014.html) | Skyddad 0.14; ingen ny byggorder | Master Lab 0.14 |
| Spelmekanik & integration | Integration Lab | Isolerade integrationstester | [Referens](../integration-lab-005-auto.html) | Inventerad; aktuell fas ej fastställd | Integration Lab |
| Miljö | Environment Lab | Spelmiljöer och separat miljöbibliotek | [Referens](../environment-lab/library-002.html) | 002 kandidater; tekniska och visuella beslut separata | Environment 002 |
| Miljö | Weather Lab | Väder och atmosfär | [Referens](../weather-lab/002.html) | Inventerad; aktuell fas ej fastställd | Weather Lab |
| Gränssnitt & identitet | Menu Lab | Meny och spelinställningar | [Referens](../menu-lab/011.html) | Skyddad 0.11 | Menu Lab 0.11 |
| Gränssnitt & identitet | Logo Lab | Logotyp och identitet | [Referens](../logo-lab/007.html) | Kandidat enligt Development Tree 04 | Logo Lab |
| Gränssnitt & identitet | Tutorial Lab | How To Play och instruktioner | [Referens](../tutorial-lab/001.html) | 0.01 kandidat; slutgodkännande ej fastställt | Tutorial Lab 0.01 |
| Plattform & styrning | Controller Lab | Gamepad och styrning | [Referens](../environment-lab/controller-island-002.html) | 002 praktiskt godkänd; integration i 0.71-scope | Controller Lab 002 |
| Plattform & styrning | VR Lab | Immersive WebXR | [Referens](../environment-lab/vr-island-002.html) | 002 praktiskt godkänd referens | VR Lab 002 |
| Plattform & styrning | VR Motion Lab | Handspårning och VR-rörelsemappning | [Referens](../environment-lab/vr-motion-005.html) | 005 förbättringsbehov dokumenterat | VR Motion 005 |
| Ljud & film | Sound Lab | Musik, effekter och ljudreferenser | [Referens](../sound-lab/001.html) | Vilande; fem filmer levererade, ZIP ej verifierad | Sound Lab 0.01 |
| Ljud & film | Film Lab | Separat filmproduktion och QA | [Referens](../TEETER-START-HERE.md) | Pågående överlämnat filmscope; verifiera aktuell checkpoint | Film Lab |

## Överlämning till Main Game

Godkänt labbresultat → avgränsad integrationsuppgift i backlog → Creator-godkänt scope → separat spelkandidat → relevanta regressionstester och visuell kontroll → godkänd version. Exempel: [ULTRA-INT-01](TEETER-ULTRA-HANDOVER-013.md), Controller Lab 002 och permanent Character Integrity QA005. Ingen ny uppgift skapas av att den visas här. Master Lab har även egen motorikroll och blir inte en obligatorisk flaskhals för allt.

## Inför eventuell driftsättning

Jämför [Development Tree 04](../development-tree.html) med [kandidat 05](../development-tree-05.html). Kontrollera att ny vy inte tappar produktlinjer eller historik. Förkorta START-HERE först efter gemensam genomgång av aktuella checkpoint och flytta historik utan informationsförlust; gör inte detta medan parallella chattar skriver där. Behåll startfras och befintlig sökväg. Vid godkännande lägg en kort hänvisning till vyn i aktuell START-HERE och Development Tree 04 med aktuell blob-SHA; ingen automatisk omdirigering. Återställ endast organisationsändringarna (revert av specifik commit), aldrig hela main till backup.
