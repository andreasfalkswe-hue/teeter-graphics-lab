# TEETER – filmarkiv och bevarande
Beslut 2026-12-03 EET: Creator vill att alla slutprodukter sparas utanför tidsbegränsad GitHub Actions-lagring. Ingen ny publicering eller exponering av privata filmer. Befintligt spelrepo är publikt. Separat privat GitHub-repo är önskvärd långsiktig lösning men inget sådant repo finns tillgängligt i anslutningen och skapande av repo/binary release saknas i aktuell verktygsuppsättning. Därför används tills vidare befintligt privat ChatGPT-filbibliotek för opublicerade filmoriginal och Git-versionerade MP4 för redan publicerade filmer.

## Aktuella slutprodukter
| Produkt | Beständig kopia utanför Actions | Kontroll |
| --- | --- | --- |
| Cinematic Reveal 002 | ChatGPT Library: TEETER Filmarkiv/Slutgodkända/TEETER-Cinematic-Reveal-002.mp4; Creator har även originalet i iPhone Bilder | 30 470 467 byte, original-SHA256 c156cdd006b3a484cd0fe76f9ebeb00f9b862a612f63d19442f81803ad319802; tidigare export verifierad, Library metadata matchar storlek. |
| Teaser 007 | [MP4 i GitHub](../teeter-teaser-007-instagram.mp4) | Faktisk Git-blob 122c138af674ab8d87903df68db7980ce4b52432 läst 2026-12-03, inte Actions-länk. |
| Moon Teaser 005 | [MP4 i GitHub](../teeter-moon-005-instagram.mp4) | Faktisk Git-blob c4a1cffbeb5847350f87011e13d4e5e0def645bc läst 2026-12-03, inte Actions-länk. |
| Official Trailer 1.0 | [Godkänd webbfilm](../teeter-official-trailer.html) i GitHub; ChatGPT Library: TEETER Filmarkiv/Slutgodkända/TEETER_Official_Trailer_Instagram.mp4 | Webbfil blob 41b3c0760be2a07c7b4af89033a6a1415e1f395d; befintlig MP4-kopia 40 262 810 byte bevarad, inte självständigt verifierad mot slutgodkänd Instagram-export. |

## Övrigt bevarat filmmaterial
Privata Library-mappen TEETER Filmarkiv/Reserver och referenser innehåller Cinematic Reveal 001 samt Artist Showcase Arena/Shibuya/Castaway 003D (fyra MP4). TEETER Filmarkiv/Sound Lab 001 innehåller fem tidigare levererade MP4 (intro, menu, arena, shibuya, island). Samtliga ursprungliga elva filer i arkivet verifierade som befintliga Library-poster med förväntade namn och storlekar. Flytt inom Library, inte omrendering, ingen borttagning eller ny publik uppladdning. Inga nya checksummor för Library-filerna beräknade i detta moment.

## Komplett kopia av godkända exporter (2026-12-03)
Även Teaser 007 och Moon 005 har kopierats byte-oförändrade från sina verifierade Actions-ZIP till Library-mappen Slutgodkända; befintliga Git-versionerade MP4 kvarstår. 15 MP4 totalt i privata arkivet. Följande fyra original extraherades utan omkodning, SHA256 beräknades och ffprobe bekräftade H.264, 30 fps:
- teeter-moon-005.mp4: 6 281 616 byte, 540×960, 49 s, SHA256 b51e104f784b4389936acdcabe2c60b783ad084b43f7bead76898ae1156a98bd
- teeter-moon-005-instagram.mp4: 18 594 451 byte, 1080×1920, 49 s, SHA256 9bdfd574cf071a676e15936f528fe660cda19221c48e61c888b86e3fca1514db
- teeter-teaser-007.mp4: 7 364 626 byte, 540×960, 42,4 s, SHA256 27518f4c58578c9349e9c6a6cdc90f78bc6233803273aaa8f114340df18bf7ae
- teeter-teaser-007-instagram.mp4: 23 816 649 byte, 1080×1920, 42,4 s, SHA256 ae0831c17c7580ebf86bd59cd352f785566e9793fa15793e3c251788033880ec

Källartefakter 15498956848, 15496817719, 15432377071. Uppladdningar bekräftade; bibliotekets filstorlekar kontrollerade, inte separat SHA256 av återhämtade Library-kopior. Official Trailer befintlig MP4-kopia fortfarande ej oberoende matchad mot slutgodkänd Instagram-export. [Privat filmarkiv](https://chatgpt.com/library/d/6b1194cbb9148191850aae85c69f273e).

## Permanent arbetsregel för varje framtida slutleverans
- Spel, labb, miljöer, modeller och källkod sparas som vanliga versionsfiler i GitHub. Actions-artifacts är tillfälliga mellanprodukter; retention kan variera (t.ex. 7 eller 30 dagar). De är inte enda arkivet för godkända filmer eller unika värdefulla labbexporter.
- Vid Creator-godkännande: spara exakt godkänd MP4 och vid behov separat manifest, utan omkodning, i privat filarkiv eller privat repository. Redan publicerade Git-versionerade MP4 kan ligga kvar. Verifiera att kopian finns, filstorlek och SHA256 när åtkomligt; registrera stabil plats och godkännande i huvudversionsregistret. Skilj source, artifact och sparad originalfil. Inga offentliga uppladdningar utan separat publiceringsbeslut.
- Spara unika godkända eller viktiga levererade labbexporter och reserver, inte alla PNG/FFV1-mellanfiler och diagnostik. Skapa inga stora duplicerade filer i spelrepo eller återkommande kostnader utan beslut.
- Radera inte källgrenar, godkända versioner eller unika exporter vid städning. Verifiera ersättningskopia först. Repo-/Library-lagring är inte absolut garanti mot konto- eller manuell radering; Creator bör behålla egen oberoende backup.
- Vid behov av privat GitHub-arkiv: upprätta separat privat repo, inte publicera via befintligt publikt repo/Pages; migrera verifierade original först när sådan åtkomst finns.
