{% import "/_lib/tx.md" as tx %}

# Alap parancsok

{{ tx.pills([
  ["brand", "SMP"]
]) }}

<p class="tx-lead">A leggyakrabban használt játékos-parancsok az SMP-n — teleport, gazdaság, biztonság, és pár fun extra (animációk, skin).</p>

## Teleport

{{ tx.cmdtable([
  ["/sethome [név]", "Beállítja a jelenlegi helyedet otthonként. Rang nélkül **1**, Bronze **2**, Golden **3**, Ultimate **5** otthonod lehet."],
  ["/home [név]",    "Visszateleportál az otthonodhoz *(5 percenként, 15 mp bemelegítéssel)*."],
  ["/homes",         "Az otthonaid listája."],
  ["/delhome <név>", "Otthon törlése."],
  ["/spawn",         "Elteleportál a spawnra *(3 mp bemelegítés, 5 perc 15 mp cooldown)*."],
  ["/rtp",           "Véletlenszerű helyre teleportál az Overworldben *(alapból 5 percenként)*."],
  ["/tutorial",      "Elvisz a tutorial részlegre *(óránként egyszer)*."]
]) }}

{{ tx.note("info", "Harc közben nincs teleport",
   "Ha harcban vagy (30 mp az utolsó ütés után), nem teleportálhatsz. A /spawn az utolsó ütés után 8 mp-ig nem indul.") }}

### /rtp rang szerint

Az `/rtp` 3 mp bemelegítéssel indul. A rang rövidíti a várakozást, messzebbre visz, és új világokat nyit.

{{ tx.table(["Rang", "Overworld", "Nether", "End"], [
  ["Rang nélkül", "5 perc · 1 000–5 000 blokk",  "—", "—"],
  ["**Bronze**",   "3 perc · 1 000–10 000 blokk", "—", "—"],
  ["**Golden**",   "1 perc · 1 000–15 000 blokk", "10 perc · 250–5 000 blokk", "—"],
  ["**Ultimate**", "nincs cooldown · 2 000–25 000 blokk", "5 perc · 500–10 000 blokk", "30 perc · 2 000–25 000 blokk"]
]) }}

## Teleport másik játékoshoz

A `/tpa` és a hozzá tartozó parancsok **mindenkinek elérhetők az SMP-n**, bérlés nélkül, és **ingyenesek**.

{{ tx.cmdtable([
  ["/tpa <név>",     "Teleport-kérés egy játékoshoz."],
    ["/tpaccept",      "Bejövő teleport-kérés elfogadása."],
  ["/tpdeny",        "Bejövő teleport-kérés elutasítása."],
  ["/tpacancel",     "Saját, még el nem fogadott kérésed visszavonása."]
]) }}

{{ tx.note("info", "Teleport-cooldown",
   "Két teleport között 5 perc várakozás van, és a teleport 15 másodperces bemelegítéssel indul.") }}

## Kommunikáció

{{ tx.cmdtable([
  ["/m <név> <üzenet>",     "Privát üzenet egy játékosnak."],
  ["/r <üzenet>",           "Válasz a legutóbb neked író játékosnak — nem kell újra beírni a nevét."],
  ["/ignore <név>",         "Egy játékos privát üzeneteinek elrejtése — nem kapsz tőle privát üzenetet. *(Csak a privát üzenetekre vonatkozik, a publikus chatre nem.)*"],
  ["/unignore <név>",       "Egy játékos letiltásának feloldása."],
  ["/ignoreall",            "Mindenki privát üzeneteinek elrejtése — senkitől nem kapsz privát üzenetet. *(Csak a privát üzenetekre vonatkozik, a publikus chatre nem.)*"],
  ["/unignoreall",          "Mindenki privát üzenetét újra látod."],
  ["/msgtoggle",            "Privát üzenetek fogadásának ki-/bekapcsolása."],
  ["/mail send <név> <üzenet>", "Levél egy (akár offline) játékosnak — belépéskor megkapja. `/mail read` a sajátjaid."]
]) }}

<!-- KIVÉVE 2026-09-02: ["/report <név> <indok>", "Játékos bejelentése a staffnak."]
     Ok: a `report` a PROD SMP CommandWhitelistjében egyetlen csoportnál sem
     szerepel (`plugins/CommandWhitelist/config.yml`), tehát sima játékosnál
     nagy valószínűséggel "Ismeretlen parancs." a válasz. Nem teszteltük
     játékos-fiókkal. A user szerint hamarosan rendezve lesz — ha a parancs
     működik vagy bekerül a whitelistbe, ez a sor visszatehető ide. -->


## Gazdaság

{{ tx.cmdtable([
  ["/bal",                "Az aktuális egyenleged megnézése."],
  ["/baltop",             "A leggazdagabb játékosok ranglistája."],
  ["/pay <név> <összeg>", "Pénz utalása másik játékosnak."],
  ["/paytoggle",          "Kikapcsolja, hogy mások pénzt küldhessenek neked."]
]) }}

Új játékosként **4 000 $**-ral indulsz.

## Biztonság és PvP

{{ tx.cmdtable([
  ["/newbie disable", "Kezdővédelem kikapcsolása *(visszafordíthatatlan)*. Az első belépés után **5 percig** nem támadhatnak."],
  ["/pvptoggle",      "PvP ki- / bekapcsolása. Ingyenes."],
  ["/suicide",        "A karaktered öngyilkossága *(a felszerelésed angyalládába kerül)*."]
]) }}

{{ tx.note("figyelem", "Harcban vagy",
   "Ha megütnek, <strong>30 mp-ig harcban vagy</strong>: nincs teleport, és a privát üzenet kivételével nincs parancs. Ha harc közben kilépsz, a karaktered meghal, és a cuccod a földre esik. Harc közben a véggyöngynek 5 mp, az enchantolt aranyalmának 30 mp a cooldownja.") }}

## Egyéb

{{ tx.table(["Parancs", "Mit csinál"], [
  ["`/help`",                   "Szerver-infó menü: első lépések, pénz, bolt, terület, otthon, skillek, eventek, rangok."],
  ["`/shop` *(alias: `/bolt`, `/coinshop`)*", "A **Coinbolt** — Coinért vehető tojások, spawnerek, chunkloader, perkek. Lásd [Egyéb funkciók](egyeb.md)."],
  ["`/kits starter`",           "Kezdőcsomag: vas kard, csákány, lapát, 32 kenyér, Protection I bőrpáncél *(naponta egyszer)*."],
  ["`/playtime`",               "Mennyi időt töltöttél a szerveren."],
  ["`/ping`",                   "A pinged."],
  ["`/ptime <idő>`",            "Csak magadnak állítod a napszakot (pl. `/ptime day`). `/ptime reset` visszaállítja."],
  ["`/dc`",                     "A Topixity Discord szerver linkje."],
  ["`/linkaccount`",            "Java és Bedrock fiók összekötése."]
]) }}

## Automatizmus

Plugin-toggle parancsok — ezek **be- vagy kikapcsolnak** egy automatikus viselkedést.

{{ tx.table(["Parancs", "Mit csinál"], [
  ["`/atc` *(vagy `/autotreechop`)*", "Be-/kikapcsolja az automatikus fakivágást: egy rönk kivágásakor a teljes fa kidől, a levelek eltűnnek. Alapból ki van kapcsolva. Naponta legfeljebb 50 fa és 10 000 blokk, két kivágás között 5 mp."]
]) }}

## Pózok és ülés (GSit)

A **GSit** plugin teszi lehetővé hogy leülj, lefeküdj vagy más játékosra ülj — pusztán hangulati / fun funkciók.

{{ tx.table(["Parancs", "Mit csinál"], [
  ["`/sit` *(alias: `/gsit`)*",                    "Leülsz a földre, vagy a megcélzott ülőfelületre (pl. lépcső, lap, szőnyeg)."],
  ["`/gsit toggle` *(vagy `/sit toggle`)*",        "Be-/kikapcsolja a **kattintós ülést** — alapból jobbklikkel le tudsz ülni lépcsőre/szőnyegre; ezzel kikapcsolhatod, hogy ne ülj le véletlenül."],
  ["`/gsit playertoggle` *(vagy `/sit playertoggle`)*", "Be-/kikapcsolja, hogy **más játékosok rád ülhetnek-e**. Lásd lentebb."]
]) }}

### `/gsit playertoggle` (vagy `/sit playertoggle`) — játékosra ülés engedélyezése

Alapból ha egy másik játékos **üres kézzel rád jobbklikkel**, **rád tud ülni** — a válladra/hátadra, és akár több játékos egymásra is tornyozhat ("emberpiramis"). Amíg rajtad ülnek, mozoghatsz és viheted is őket; a felül lévő **`Shift`**-tel száll le.

A `/gsit playertoggle` paranccsal ezt a kattintós interakciót kapcsolod ki/be **saját magadon**:

- **Bekapcsolva** *(alapértelmezett)*: mások rád ülhetnek.
- **Kikapcsolva**: senki nem tud rád ülni — ha valaki rád kattint, nem történik semmi.

A parancs egy egyszerű **kapcsoló**: nincs külön `on`/`off` argumentuma, minden beíráskor átvált a két állapot között, és a chatben visszajelzi az új állapotot:

- *Bekapcsoltad a játékosra ülés kattintós interakciókat.*
- *Kikapcsoltad a játékosra ülés kattintós interakciókat.*

{{ tx.note("tipp", "Ha zavar, kapcsold ki",
   "Ha zavar hogy mások folyton rád ülnek (pl. a spawnon), írd be /gsit playertoggle — kikapcsol. Újra beírva visszakapcsol.") }}

## Házasság

A MarriageMaster plugin teszi lehetővé hogy két játékos egymással "összeházasodjon" — privát csat, ölelés, csók, PvP-védelem stb.

### Alap parancsok

{{ tx.cmdtable([
  ["/marry <játékos>",             "Megkéred a választott játékos kezét. A másik fél elfogadja vagy elutasítja a chat-ben lévő gombbal."],
  ["/marry <játékos1> <játékos2>", "Két játékos összeadása egymással *(bárki megteheti)*."],
  ["/marry divorce",               "Elválsz a partneredtől."],
  ["/marry list",                  "Az aktív házaspárok listája."]
]) }}

### Partneri funkciók (csak ha házas vagy)

{{ tx.cmdtable([
  ["/marry kiss",       "Megcsókolod a partneredet *(szív-particle)*."],
  ["/marry hug",        "Megöleled a partneredet *(particle + bónusz)*."],
  ["/marry chat",       "Privát csat-mód a partnerrel *(csak ti ketten látjátok az üzeneteket)*."],
  ["/marry chattoggle", "A privát csat-mód be-/kikapcsolása."],
  ["/marry pvpon",      "Bekapcsolod a PvP-t a pároddal *(megüthetitek egymást)*."],
  ["/marry pvpoff",     "Kikapcsolod a PvP-t a pároddal *(védve egymástól)*."],
  ["/marry seen",       "Mutatja mikor volt utoljára online a pár."],
  ["/marry info",       "Részletes házasság-info *(partner név, dátum stb.)*."],
  ["/marry setcolor",   "A házasság szív-színének testreszabása."]
]) }}

### Bónuszok (csak ha házas vagy)

- **Közös élmény**: amikor a partner közel van, gyakran kaptok bónusz tapasztalatot is.
- **PvP védelem**: a partnered alapból nem tud megütni *(blokkolódik a támadás)*. A `/marry pvpon` paranccsal feloldhatod ha akarjátok edzeni egymást.
- **Heart particle**: amikor egymás közelében vagytok, szív részecskék jelennek meg.

> **Megj.**: a házasság csak a fő SMP szerveren működik. A `/marry help` paranccsal megnézheted a teljes listát.

## Skin

{{ tx.cmdtable([
  ["/skin set <név>",  "Egy másik játékos nevének megfelelő skin beállítása."],
  ["/skin update",     "A saját skined frissítése (a Mojang / megjegyzett forrás alapján)."],
  ["/skin clear",      "Skin törlése — visszaáll a vanilla / alapértelmezett."],
  ["/skin url <link>", "Külső (internetes) képből skin beállítás."]
]) }}

> **Tipp**: ha **saját skinedet, köpenyt vagy egyéb testreszabásokat** szeretnél feltölteni, használd a hivatalos generátort: **[skinsrestorer.net/generator](https://skinsrestorer.net/generator)**. Az ott készített / feltöltött skin URL-jét aztán a `/skin url <link>` paranccsal állíthatod be.

## Kényelmi parancsok

Hasznos parancsok a mindennapokra. Némelyiknek **cooldownja** van, némelyik **pénzbe is kerül**.

{{ tx.table(["Parancs", "Cooldown", "Ár", "Mire való"], [
  ["`/feed`",   "10 perc", "500 $",   "Éhségcsík visszatöltés."],
  ["`/repair`", "10 perc", "1 000 $", "A kezedben lévő tárgy javítása."],
  ["`/craft` *(vagy `/wb`)*", "—", "—", "Hordozható barkácsasztal."],
  ["`/ec`",     "—",       "—",       "Az enderládád megnyitása bárhol."],
  ["`/nick <név>`", "—",     "—",       "Becenév beállítása."],
  ["`/hat`",    "—",       "—",       "A kezedben lévő blokkot a fejedre teszed."],
  ["`/if create`", "—",      "—",       "Kép (akár animált) kirakása térképekre, képkeretbe."],
  ["`/heal`",   "10 perc", "1 500 $", "Élet visszatöltés."],
  ["`/back`",   "30 perc", "5 000 $", "Visszateleportál az utolsó halál vagy teleport helyére."],
  ["`/near`",   "—",       "—",       "A közeledben lévő játékosok listája."],
  ["`/grave`",  "—",       "1 500 $", "Teleport a sírládádhoz — lásd [Angyalláda](angelchest.md)."],
  ["`/kittycannon`", "—",  "—",       "Robbanó cica. Csak a móka kedvéért."]
]) }}

{{ tx.note("info", "Nagyobb enderláda",
   "A rang az enderláda méretét is növeli: rang nélkül 3, Bronze 4, Golden 5, Ultimate 6 sor. A nagyobb ládát a lerakott enderládából és a /ec paranccsal is eléred.") }}

> **A teljes rang-összesítő** (otthonok, terület, angyalláda, aukció, ládabolt, óradíj, napi jutalom): **[Rangok](rangok.md)**. A rangokat a [center.topixity.hu](https://center.topixity.hu) oldalon veheted meg.

## Extrák

### Hopper filter (FilteringHoppers)

A **szűrt tölcsér** (hopper filter) azt tudja, hogy a tölcsér **csak azokat az itemeket veszi be, amiket te megengedsz** — a többit átengedi, ott marad. **Minden játékosnak** elérhető.

{{ tx.note("info", "Beállítás nélkül vanilla",
   "Ha nem adsz meg semmit, a tölcsér egyszerűen úgy működik, mint a vanilla tölcsér: mindent beszív.") }}

#### Beállítás lépésről lépésre

{{ tx.steps([
  ["Tedd le a tölcsért",
   "Rakd le a tölcsért a megszokott helyére, a ládák közé vagy a farm alá."],
  ["Guggolva jobb klikk a tölcsérre",
   "Tartsd lenyomva a <strong>Shift</strong>-et, és közben <strong>jobb klikk</strong> a tölcsérre — <strong>üres kézzel</strong> (ha blokk van a kezedben, guggolva azt rakná le). A vanilla tölcsér-ablak helyett megnyílik a <strong>Filtering Hoppers: Filter Menu</strong> ablak. Guggolás nélkül a jobb klikk a sima, vanilla ablakot nyitja meg."],
  ["Add hozzá az itemeket a szűrőhöz",
   "Az ablak <strong>felső két sora</strong> (18 hely) a szűrő. Kattints egy itemre a <strong>saját inventorydban</strong> (az ablak alsó részén): bekerül a szűrőbe <strong>1 darab másolat</strong> belőle. A valódi itemed nem tűnik el, nem vesz el semmit."],
  ["Szedd ki, amit nem kell",
   "Ha rossz itemet raktál be, kattints rá a <strong>szűrőben</strong> (a felső két sorban): kikerül onnan. Ugyanazt az itemet kétszer nem lehet hozzáadni, és 18 itemnél megtelik a szűrő."],
  ["Zárd be az ablakot",
   "Az <strong>Esc</strong> vagy az <strong>E</strong> gombbal zárd be: ekkor ment a szűrő, és kapsz egy (angol nyelvű) visszajelzést. A beállítás a tölcsérhez tartozik, szerver-újraindítás után is megmarad."]
]) }}

#### A kapcsoló-gombok

Az ablak **alsó sorában** színes üveglapok vannak. Kattintással átváltod őket (mentés a bezáráskor).

{{ tx.table(["Gomb (alsó sor)", "Alapból", "Mit csinál"], [
  ["**Fehér / fekete üveglap** (jobbról a 2.)", "**fehér = Whitelist**", "**Whitelist (fehér):** a tölcsér **csak** a szűrőben lévő itemeket veszi be. **Blacklist (fekete):** a tölcsér **mindent** bevesz, **kivéve** a szűrőben lévőket."],
  ["**Zöld / piros üveglap** (jobbról a 3.)", "**zöld = Keep**", "**Keep (zöld):** ami nem fér át a szűrőn, az **érintetlen marad**. **Destroy (piros):** ami nem fér át, az **megsemmisül** — lásd lent."],
  ["**Zöld / piros üveglap** (balról a 2.)", "**zöld = Filter Type**", "**Zöld:** az item **fajtája** számít (vasrúd = vasrúd). **Piros (Ignore Type):** a fajta nem számít, csak a másik két kapcsoló."],
  ["**Zöld / piros üveglap** (balról a 3.)", "**piros = Ignore Metadata**", "**Zöld (Filter Metadata):** az item **egyedi adata** (átnevezés, lore) is egyezzen. **Piros:** ezt nem nézi."],
  ["**Zöld / piros üveglap** (balról a 4.)", "**piros = Ignore Enchanted**", "**Zöld (Filter Enchanted):** a **varázsolt** és a **nem varázsolt** item nem számít egyformának. **Piros:** ezt nem nézi."]
]) }}

Ha a gombra kattintasz, a hozzá tartozó szöveg (a lore) megmondja, mire vált át.

{{ tx.note("figyelem", "A Destroy (piros) gomb törli az itemeket",
   "Destroy módban a tölcsér a szűrőn <strong>át nem engedett itemeket megsemmisíti</strong>: a földön heverőket is, és a tölcsér fölötti ládából is, amit különben bevenne. Az itemek <strong>nem hullanak vissza</strong>. Csak akkor kapcsold be, ha tényleg szemetet akarsz törölni. Biztonságos az alap (Keep, zöld).") }}

#### Példák

{{ tx.table(["Mit szeretnél?", "Mit állíts be?"], [
  ["**Csak vasrúd** menjen a ládába.", "A szűrőbe tedd a **vasrudat**. A többi kapcsoló marad alapon (Whitelist, Keep, Filter Type)."],
  ["**Minden menjen, kivéve a kavics.**", "A szűrőbe tedd a **kavicsot**, és váltsd **Blacklist**-re (fekete)."],
  ["**A kavics tűnjön el**, a többi menjen a ládába (szemétgyűjtő).", "A szűrőbe tedd a **kavicsot**, **Blacklist** (fekete) + **Destroy** (piros)."],
  ["Csak a **varázsolt** gyémánt kard menjen.", "A szűrőbe tegyél egy **varázsolt gyémánt kardot**, és kapcsold be a **Filter Enchanted**-et (zöld)."]
]) }}

{{ tx.note("tipp", "AFK-farmoknál jól jön",
   "Így tisztán szét tudod válogatni a loot-ot külön ládákba: például a csont, a rohadt hús és a puskapor mehet saját sávba, mindegyik egy-egy szűrt tölcsér alatt.") }}

<!-- MEGOLDVA 2026-08-30 (mérve: Essentials teleport-cooldown 300, teleport-delay 15, txSpawn cooldown-seconds 315): a rang a PARANCS-cooldownokat (heal/feed/repair/back/ext/createmap) NEM kerüli meg, a TELEPORT-cooldownt viszont igen (Golden: essentials.teleport.cooldown.bypass), a bemelegítést az Ultimate (teleport.timer.bypass). A /spawn cooldownja senkinél nem kerülhető meg. Eredeti jelzés: a "Rang-specifikus parancsok" bevezetője szerint "a rang nem ad cooldown-bypass-t", a szakasz alatti megjegyzés viszont azt írja, hogy a teleport parancsoknál Ultimate rangon nincs cooldown. A két állítás külön parancskörre vonatkozhat, de a forrás ezt nem mondja ki. -->

<!-- AUDIT 2026-12-01 (PROD-config alapján): /tpa ingyenes (Essentials command-costs.tpa: 0;
     a játékon belüli /help menü még „500”-at ír). /tpahere nincs a CommandWhitelistben és
     az essentials.tpahere jogot egy rang sem adja -> kivéve. /atcplus helyett /atc (AutoTreeChop;
     az AutoTreeChopPlus nem fut). /pvptoggle: PvPManager „PvP Disabled Money Fee: 0”, a
     CommandWhitelist csak a bronze-slice csoportnak adja. A /heal a golden-slice whitelistjén
     szerepel, de az essentials.heal jogot csak az ultimate-pizza kapja -> Ultimate. -->
