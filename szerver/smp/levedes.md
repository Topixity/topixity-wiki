{% import "/_lib/tx.md" as tx %}

# Levédés

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "Lands plugin"]
]) }}

<p class="tx-lead">A szerveren egy fejlett területvédelmi rendszer működik, amely garantálja, hogy a felépített bázisod, farmjaid és értékeid biztonságban maradjanak.</p>

{{ tx.note("info", "/land és /lands ugyanaz",
   "A parancsok mindkét előtaggal működnek — ez az oldal hol az egyiket, hol a másikat használja, de nincs köztük különbség.") }}

A rendszer 16x16 blokkos területegységekben (chunkokban) számol, amelyeket saját birtokoddá alakíthatsz.

## 1. Alapvető szabályok és korlátok

* **Birtok limit:** A létrehozható saját birtokok száma a rangodtól függ — **alap 5**, **Bronze 6**, **Golden 7**, **Ultimate 10**. Részletek lent a táblázatban.
* **Összefüggő területek (Claiming):** A birtokod bővítésekor az új chunkoknak mindig **összefüggőnek** (egymással szomszédosnak) kell lenniük egy már levédett saját területeddel.
* **Távolság más birtokától:** idegen birtok mellé **1 chunk hézagot** kell hagynod. *(A spawn körüli shop-területen ez nem kell — lásd [Shoprendszer](shop.md).)*
* **Inaktivitás:** ha nem lépsz be, a birtokod egy idő után **automatikusan törlődik**, és a terület újra szabaddá válik. Az, hogy mennyi idő után, attól függ, összesen mennyit játszottál:

{{ tx.table(["Összes játékidőd", "Ennyi inaktivitás után törlődik"], [
  ["2 óránál kevesebb",  "7 nap"],
  ["2 – 12 óra",         "14 nap"],
  ["12 óra – 2 nap",     "30 nap"],
  ["2 – 7 nap",          "45 nap"],
  ["7 – 30 nap",         "60 nap"],
  ["30 napnál több",     "120 nap"]
]) }}

* **Visszatérítés (Unclaim):** Amikor feloldod egy terület védelmét, a levédés eredeti árának **50%-át kapod vissza**.

{{ tx.note("figyelem", "Fontos",
   "Az unclaimelt chunkokból visszajáró pénz nem a karaktered zsebébe, hanem automatikusan a birtok egyenlegéhez (Land Balance) kerül!") }}

## 2. Területi korlátok rangok szerint

A területi limitek rangok szerint:

- **Saját birtok** — hány külön földterületet (`/land create`) tudsz létrehozni.
- **Trust-ok más birtokokon** — hány idegen birtok tagja lehetsz egyszerre (mások mennyi helyre tudnak `/trust`-olni téged).
- **Összes chunk** — az összes saját birtokod chunkjainak együttes maximuma.
- **Egy birtok max chunkja** — egyetlen földterület mérethatára (még ha kevesebb birtokod is van).
- **Tagok birtokonként** — hány játékost trustolhatsz egy saját birtokodra.

| Rang | Saját birtok (db) | Trust-ok más birtokokon | Összes chunk | Egy birtok max chunkja | Tagok birtokonként |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Default** (Alap) | 5 | 10 | 200 | 200 | 20 |
| **Bronze** | 6 | 15 | 300 | 300 | 30 |
| **Golden** | 7 | 20 | 500 | 500 | 60 |
| **Ultimate** | 10 | 25 | 1000 | 1000 | 100 |

## 3. Költségek és visszatérítések

{{ tx.table(["Művelet", "Költség"], [
  ["`/lands create` (új birtok létrehozása)",                     "**4 000 $** *(az első chunk auto-claim is ebben van)*"],
  ["`/lands rename <név>` (átnevezés)",                           "**1 000 $** *(naponta egyszer)*"],
  ["`/lands claim` (chunk levédés)",                              "**300 $ / chunk**"],
  ["`/lands unclaim` (visszatérítés a birtok kasszájába)",        "**50 %** *(az eredeti claim-ár fele)*"],
  ["Mainblock áthelyezés *(a birtok közepe)*",                    "ingyenes"],
  ["Tulajdonos-csere *(`/lands setowner <játékos>`)*",           "**1 500 $**"],
  ["Birtok-spawn-ra teleport",                                    "10 000 $"],
  ["Birtok-spawn áthelyezése",                                    "2 000 $"],
  ["Boltbérlet warp-ra teleport",                                 "10 000 $"]
]) }}

> **Megjegyzés:** Az unclaim-ből visszajáró 50 % **a birtok kasszájába kerül** (`/lands balance`), nem a karaktered zsebébe — onnan kell utána felvenni `/lands withdraw`-rel.

## 4. A Főmenü (GUI)

A birtokod menedzselésének legfontosabb eszköze a grafikus felület, amelyet a `/land` paranccsal nyithatsz meg. Itt az alábbi ikonokkal (menüpontokkal) találkozhatsz:

* **Tölgyfa Kerítés:** **Al-területek (Areas).** Kisebb, egyedi zónák létrehozása a birtokon belül eltérő szabályokkal (például egy különálló farm vagy raktár, ahova csak bizonyos tagok léphetnek be).
* **Játékos Fejek:** **Tagok és Rangok (Members & Roles).** Itt kezelheted a birtokhoz tartozó játékosokat, oszthatsz ki rangokat, és szabhatod testre a hozzájuk tartozó jogokat (pl. ládák nyitása, építés, PvP).
* **Zöld Zászló (Banner):** **Megjelenés és Spawn beállítások.** A birtok ikonjának, nevének módosítása, illetve a teleportálási pont (spawn) pontos helyének beállítása.
* **Postaláda / Boríték:** **Beérkező üzenetek (Inbox).** Csatlakozási kérelmek és meghívók kezelése.
* **Sárga "i" betűs blokk:** **Információ (Info).** Részletes statisztikák a birtokról: alapítás dátuma, jelenlegi méret (chunkok száma), tagok száma, és a birtok egyenlege.
* **Fűblokk (Grass Block):** **Területkezelés és Beállítások (Settings/Flags).** Globális szabályok beállítása (pl. szörnyek éledése, tűz terjedése, robbanások, idegenek belépése).
* **Jelzőtűz (Beacon):** **Fejlesztések és Szintek (Upgrades).** A birtok szintjének növelése extra funkciókért (perkekért).
* **Harang:** **Gazdaság és Adózás (Taxes).** Tagok adóztatásának és a birtok fenntartási költségeinek beállítása.
* **Piros Üveglap:** **Bezárás.** Kilépés a menüből.

<p align="center"><img src="assets/levedes_gui.png" alt="Levédés Főmenü" width="500"></p>

## 5. Parancsok és Kezelés

Bár a legtöbb funkció elérhető a főmenüből, a parancsok gyorsabb alternatívát nyújtanak.

### Alap és Területkezelő Parancsok

{{ tx.cmdtable([
  ["/land",                   "Megnyitja a főmenüt, ahol megnézheted és kezelheted a birtokodat."],
  ["/land create [név]",      "Létrehoz egy új birtokot és levédi azt a chunkot, amin állsz."],
  ["/land claim",             "Levédi azt a chunkot a birtokodhoz, amelyiken éppen állsz."],
  ["/lands claimlist",        "Egy GUI-ban kilistázza a birtokod összes levédett chunkját (világ + X/Z koordinátákkal)."],
  ["/land edit [név]",        "Kiválasztja, hogy melyik területhez akarsz claimelni vagy hozzáadni valakit."],
  ["/rename [név]",           "Átnevezheted a birtokod nevét."],
  ["/unclaim",                "Törli a chunkot az adott birtokról, amin éppen állsz."],
  ["/unclaimall",             "Törli az összes levédést a birtokon belül."],
  ["/lands setowner <játékos>", "Átadja a birtok teljes tulajdonjogát egy másik játékosnak. Az új tulajdonosnak már trustolt tagnak kell lennie a birtokon."],
  ["/land unstuck",           "Kiszabadít és biztonságos helyre teleportál, ha beragadtál valahova *(óránként egyszer)*."]
], ["Parancs", "Leírás"]) }}

### Vizuális Segítség

{{ tx.cmdtable([
  ["/view",     "Megmutatja az adott birtok információit és láthatóvá teszi a határait (border)."],
  ["/land map", "ASCII térképet mutat a környezetről a chaten."]
], ["Parancs", "Leírás"]) }}

### Tagok és Kommunikáció

{{ tx.cmdtable([
  ["/trust [név]",   "Hozzáadja a játékost a birtokhoz (építési, rombolási jogok)."],
  ["/untrust [név]", "Eltávolítja a játékost a birtokról."],
  ["/land chat",     "Privát csevegőcsatorna a birtokhoz hozzáadott játékosokkal."]
], ["Parancs", "Leírás"]) }}

### Bank és Gazdaság (Balance)

{{ tx.cmdtable([
  ["/land balance",           "Megnézheted a birtok aktuális egyenlegét."],
  ["/land deposit [összeg]",  "Beteszed a megadott pénzt a saját zsebedből a birtok kasszájába."],
  ["/land withdraw [összeg]", "Kiveszed a megadott pénzt a birtok kasszájából a saját zsebedbe."]
], ["Parancs", "Leírás"]) }}

### Ban / Unban — Látogatók kitiltása

> *Csak a **Birtok Tulajdonos** használhatja, és csak a saját birtokán. Más role (Member, Co-Owner stb.) **nem** kaphatja meg a ban-jogot.*

{{ tx.cmdtable([
  ["/lands ban <játékos>",   "Kitiltja a játékost a birtokodról — nem tud belépni, ha bent volt, automatikusan kirepül."],
  ["/lands unban <játékos>", "Visszavonja a kitiltást, a játékos újra beléphet."]
], ["Parancs", "Leírás"]) }}

## 6. Területi Beállítások (Flagek) részletesen

A birtokod működését a `/land` menü **Beállítások** és **Szerepkörök** almenüiben szabályozhatod. A flagek (területi szabályok) két fő kategóriába sorolhatók: környezeti hatások és játékos interakciók.

### Környezeti és Természeti Szabályok (Fűblokk ikon)

Ezek a beállítások a terület fizikai működésére és a szerver eseményeire vonatkoznak.

{{ tx.table(["Beállítás", "Leírás"], [
  ["**Szörnyek spawnolása**",          "Engedélyezi a szörnyek (zombi, csontváz, creeper, stb.) természetes megjelenését."],
  ["**Állatok spawnolása**",           "Engedélyezi a békés állatok (tehén, disznó, birka, stb.) természetes megjelenését."],
  ["**Fantomok spawnolása**",          "Engedélyezi a phantom-ok megjelenését (alvás-mentes játékosokra vadásznak)."],
  ["**Tűzterjedés**",                  "Engedélyezi, hogy a tűz továbbterjedjen és blokkokat égessen el."],
  ["**Víz és Láva Folyás**",           "Engedélyezi a víz és a láva áramlását."],
  ["**Hóolvadás**",                    "Engedélyezi, hogy a hóréteg elolvadjon (fény / meleg hatására)."],
  ["**Levél Eltűnés**",                "A fák leveleinek automatikus eltűnése a törzs kivágása után."],
  ["**Növények növekedése**",          "Növények (búza, fa, nád, stb.) növekedésének engedélyezése."],
  ["**TNT Robbanások**",               "TNT robbanás okozta blokk- és entitás-sebzés engedélyezése."],
  ["**Entitás Rongálás (Griefing)**",  "Mobok okozta rombolás (creeper-robbanás, enderman-blokklopás, stb.)."]
]) }}

<p align="center"><img src="assets/levedes_termeszetflag.png" alt="Játékos interakciók" width="500"></p>

### Játékos és Interakciós Szabályok (Játékosfej ikon)

Ezek a beállítások határozzák meg, hogy a birtokon tartózkodó tagok vagy látogatók mit csinálhatnak. Rangonként (pl. Látogató, Tag, Admin) külön testreszabhatók.

{{ tx.table(["Beállítás", "Leírás"], [
  ["**Blokkok Kiütése**",                  "Blokkok kiütése, bányászata."],
  ["**Blokkok Lerakása**",                 "Új blokkok lerakása, építkezés."],
  ["**Blokkok Meggyújtása**",              "Tűz gyújtása blokkokon (öngyújtó, tűzgolyó, stb.)."],
  ["**Általános Interakció**",             "Alapvető interakciók (gombok, kapuk, dobókfegyverek, stb.)."],
  ["**Ajtók Nyitása**",                    "Faajtók kinyitása és bezárása."],
  ["**Csapóajtók Nyitása**",               "Csapóajtók (trapdoor) használata."],
  ["**Vöröskő Használata**",               "Redstone-eszközök (gomb, kar, nyomólap, repeater) használata."],
  ["**Tárolók Nyitása**",                  "Ládák, hordók, kemencék, shulker doboz, stb. megnyitása."],
  ["**Kereskedés Falusiakkal**",           "Falusiakkal (villager) való kereskedés engedélyezése."],
  ["**Játékosok Támadása**",               "PvP — más játékosok megsebzése, megölése."],
  ["**Állatok Támadása**",                 "Békés állatok megütése, leölése."],
  ["**Szörnyek Támadása**",                "Ellenséges mobok elleni harc."],
  ["**Ültetés**",                          "Termények, fák, gombok, cukornád ültetése."],
  ["**Betakarítás**",                      "Termények, gombok, cukornád learatása."],
  ["**Termőföld Taposása**",               "Termőföldre lépés (ami eltapossa a vetést)."],
  ["**Állatok Nyírása**",                  "Bárány, mooshroom és sípkutya nyírása."],
  ["**Tárgyak Felvétele & Eldobása**",     "Földön lévő tárgyak felvétele és eldobása."],
  ["**Járművek Használata**",              "Csónak, csille, ló, malac, strider felülése és vezetése."],
  ["**Belépés a területre**",              "A védett területre való belépés engedélyezése."],
  ["**Repülés**",                          "Repülés engedélyezése a területen *(külön jogosultság kell hozzá)*."],
  ["**Elytra & Riptide Használat**",       "Elytrával és riptide szigonnyal való repülés."],
  ["**Véggyöngy Használat**",              "Ender pearl-lel való teleportálás a területre/területen."]
]) }}

<p align="center"><img src="assets/levedes_jatekosflag.png" alt="Játékos interakciók" width="500"></p>

## 7. Telkek közötti rések levédése (staff-kérelem)

A Lands plugin alapszabálya, hogy minden új levédett chunknak a **saját** birtokoddal kell összefüggőnek lennie — más játékos telke mellé közvetlenül nem tudsz csatlakozni. Néha viszont előfordul, hogy két szomszédos birtok között **1 chunk vagy 1 chunk széles sáv** marad üresen, amit a plugin szabályai miatt egyik szomszéd sem tud automatikusan magához venni. Ezeket az eseteket a staff manuálisan tudja kezelni.

### Mikor kérhető?

* **Saját telked melletti 1 chunk széles rés** — ha a te telked és egy szomszédos játékos telke között marad **1 chunk** (vagy **1 chunk széles sáv**), kérheted a stafftól MC chaten vagy ticketben, hogy az adott chunk(ok) hozzád kerüljenek levédésre.

### Mikor NEM kérhető?

* **Labirintus-szerű levédés tilos.** Ha pl. három telek van egymás mellett (A — B — C sorrendben), akkor a **C tulaj NEM kérheti** az A és B közötti rés levédését — csak a két közvetlenül érintett (szomszédos) telek tulajai jogosultak az adott résre vonatkozó kérelmet beadni. A cél az, hogy ne lehessen átnyúlva, idegen telkek "fölött" területeket szerezni.

* **Idegen játékos közbeékelődése — csak írásos beleegyezéssel.** Ha két szomszédos telek között egy **harmadik játékos** (aki egyik szomszédnak sem trustolt tagja) szeretne odavédetni egy chunkot, ahhoz **mindkét érintett telek tulajdonosától egyértelmű, írásos beleegyező nyilatkozat szükséges** — MC chaten **vagy** ticketben, **írásos formában**. Szóbeli megegyezés, Discord DM vagy hangbeszélgetés **nem elegendő**, mert a staffnak vissza kell tudni keresni a hozzájárulást.

{{ tx.note("tipp", "A leggyorsabb út a ticket",
   "Nyiss egy ticketet, amibe csatolsz egy screenshotot/koordinátákat a kérdéses chunk(ok)ról, és — ha a harmadik fél esete áll fenn — mindkét szomszéd írásos beleegyezését.") }}

## 8. Nether és End levédés (`/txclaim`)

A Nether és End világokban a hagyományos `/lands claim` **nem** működik — itt a `/txclaim` és `/txunclaim` parancsok intézik a chunk-foglalást. A levédett chunk ugyanúgy a saját birtokodhoz (Land) kerül, mint az Overworldön, csak speciális szabályokkal és árakkal.

### Előfeltételek

* **Birtok kiválasztása:** Előbb azt a saját birtokodat kell aktívnak állítanod, ahova a chunkot adni szeretnéd: `/lands edit <birtok>`. Enélkül a parancs hibát dob.
* **Távolság a középponttól:** Csak akkor működik, ha **mindkét** koordinátád abszolút értékben elég nagy — **Netherben** `|X| ≥ 2 000` **ÉS** `|Z| ≥ 2 000`, **Endben** `|X| ≥ 3 000` **ÉS** `|Z| ≥ 3 000`. A középpont körüli zóna **nem védhető**, hogy ott senki ne tudjon területet lezárni.

### Költségek

{{ tx.table(["Művelet", "Költség"], [
  ["`/txclaim` — chunk levédés **Netherben**", "**30 000 $**"],
  ["`/txclaim` — chunk levédés **Endben**",    "**50 000 $**"],
  ["`/txunclaim` — visszatérítés Netherben",   "**15 000 $** *(50 %)*"],
  ["`/txunclaim` — visszatérítés Endben",      "**25 000 $** *(50 %)*"]
]) }}

> **Eltérés az Overworldhöz képest:** A `/txclaim` költsége a saját zsebedből (`/bal`) megy le, és a `/txunclaim` refundja **szintén** a saját egyenlegedre kerül vissza — **nem** a birtok kasszájába, mint a sima `/lands unclaim` esetében.

### Parancsok

{{ tx.cmdtable([
  ["/lands edit <birtok>", "Kiválasztja, melyik saját birtokodhoz claimelsz."],
  ["/txclaim",             "Levédi azt a chunkot, amin éppen állsz (csak Nether / End)."],
  ["/txunclaim",           "Feloldja azt a chunkot, amin éppen állsz (csak Nether / End)."]
]) }}

> **Tipp:** A levédett Nether/End chunkok mindenben ugyanúgy viselkednek, mint az Overworld chunkok — flagek, trust-olt játékosok, area-k és upgrade-ek mind ugyanazok. Csak a *parancs* és az *ár* tér el.

## 9. A Birtok végleges törlése

`/lands delete <név>`

{{ tx.note("veszely", "Veszély!",
   "A törlés véglegesen feloldja az összes levédett chunkodat. A terület újra szabaddá válik, mások építhetnek vagy törhetnek rajta.") }}

## 10. Nemzetek (Nations)

Több birtok **nemzetté (nation)** állhat össze egy nagyobb, közös szövetség alatt. A nemzet mindig egy fő birtokra — a **fővárosra (capital)** — épül, és ehhez csatlakozhatnak további birtokok. A nemzeti parancsokat a `/nations` (rövidítve `/nation`) paranccsal éred el.

* **Nemzet létrehozása**: **20 000 $** — a birtok, amin éppen állsz, lesz a főváros. A fővárosnak legalább **5. szintű** birtoknak kell lennie.
* **Átnevezés**: **10 000 $**, és **1 nap cooldown** van két átnevezés között.

{{ tx.table(["Parancs", "Mit csinál"], [
  ["`/nations` *(vagy `/nations menu`)*", "A nemzet grafikai felülete (GUI)."],
  ["`/nations create <név>`",             "Új nemzet létrehozása (a jelenlegi birtokod lesz a főváros)."],
  ["`/nations rename <név>`",             "A nemzet átnevezése."],
  ["`/nations trust <birtok>`",           "Birtok meghívása / felvétele a nemzetbe."],
  ["`/nations untrust <birtok>`",         "Birtok eltávolítása a nemzetből."],
  ["`/nations accept`",                   "Nemzeti meghívó elfogadása."],
  ["`/nations deny`",                     "Nemzeti meghívó elutasítása."],
  ["`/nations leave`",                    "Kilépés a nemzetből."],
  ["`/nations setcapital`",               "A főváros (capital) birtok beállítása."],
  ["`/nations spawn`",                    "Teleport a nemzet fővárosának spawn-jára."],
  ["`/nations top`",                      "Nemzet-ranglista."],
  ["`/nations delete`",                   "A nemzet **végleges törlése**."]
]) }}

<!-- AUDIT 2026-12-01: Lands config.yml land.setowner.costs_6 = 1500 -> a /lands setowner ára 1 500 $. A claimlist-teleport a default csoporton tiltott (lands.teleport.chunk = false), rang sem adja. Nemzet-árak: Lands/Modules/Nations/nations.yml (a gyökérben lévő régi nations.yml nem él). TISZTÁZANDÓ (régi): a tulajdonos-csere a 3. szakasz költségtáblájában `/lands trust <új owner>` + transzfer néven szerepel 1 500 $-ért, az 5. szakaszban viszont `/lands setowner <játékos>` a tulajdonjog átadásának parancsa, ár említése nélkül. -->
