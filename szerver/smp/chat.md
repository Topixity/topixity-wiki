{% import "/_lib/tx.md" as tx %}

# Chat kódok

<p class="tx-lead">A chatben pár <strong>rövid kódot</strong> beírva extra dolgokat oszthatsz meg a többiekkel — megmutathatod a kezedben tartott tárgyat, a tárhelyedet, a pozíciódat, vagy épp egy kattintható linket dobhatsz be.</p>

Csak írd bele a kódot az üzenetedbe, a rendszer automatikusan átalakítja.

## Tárgy- és tárhely-megosztás

Ezek a kódok egy **kattintható jelölővé** alakulnak a chatben. Aki rákattint (vagy fölé viszi az egeret), egy ablakban megnézheti, mit osztottál meg — anélkül, hogy bármit odaadnál vagy elvennél. Tisztán **megtekintés**, a tárgyaid végig nálad maradnak.

{{ tx.table(["Kód", "Másképp is írhatod", "Mit oszt meg"], [
  ["`[item]`", "`[i]`, `[hand]`",              "A **kezedben tartott tárgyat** — a neve, az enchantjai és minden tulajdonsága látszik."],
  ["`[inv]`",  "`[inventory]`",                "A **teljes tárhelyedet** — a többiek egy ablakban végignézhetik."],
  ["`[ec]`",   "`[enderchest]`, `[ender]`",    "Az **enderládád** tartalmát."]
]) }}

**Példa:** ha azt írod a chatbe, hogy `Nézd mit találtam! [item]`, a `[item]` helyére egy színes, kattintható jelölő kerül a tárgyad nevével. A többiek rákattintva pontosan látják, mit tartasz a kezedben.

{{ tx.note("tipp", "Kereskedésnél jól jön",
   "Gyorsan megmutathatod a portékádat anélkül, hogy oda kéne dobnod vagy trade-et nyitnod.") }}

{{ tx.note("info", "Csak megtekintés",
   "Senki nem tud belenyúlni a tárhelyedbe vagy az enderládádba, csak látja a tartalmát.") }}

## Infó megosztása

Ezek a kódok a **saját adataidat** szúrják be a chatbe — hasznos, ha gyorsan meg akarsz osztani valamit.

{{ tx.table(["Kód", "Másképp is írhatod", "Mit oszt meg"], [
  ["`[pos]`",      "`[hol]`, `[xyz]`, `[coords]`", 'A **jelenlegi koordinátáidat** (X, Y, Z) — fölé húzva a világ neve is látszik. *(„Gyere ide: `[pos]`")*'],
  ["`[rang]`",     "`[rank]`",                     "A **rangod** a saját színeivel, ahogy a tabban is látszik."],
  ["`[playtime]`", "`[pt]`, `[ido]`, `[idő]`",              "Mennyi **játékidőd** van összesen a szerveren."],
  ["`[deaths]`",   "`[halal]`",                    "Hányszor **haltál meg** összesen."],
  ["`[kills]`",    "`[oles]`",                     "Hány **játékost öltél** meg."],
  ["`[koth]`",     "—",                            "Mennyi idő van **hátra a következő KOTH eseményig**."],
  ["`[xp]`",       "—",                            "Az **összegyűjtött tapasztalati pontod (XP)** és mellette a **szinted**."]
]) }}

## Hangulatjelek

Pár egyszerű kódból **szimbólum** lesz a chatben:

{{ tx.table(["Beírod", "Megjelenik"], [
  ["`<3`",      "❤"],
  ["`*star*`",  "★"],
  ["`*yep*`",   "✌"],
  ["`*clock*`", "⌚"]
]) }}

## Kattintható parancs

Ha az üzenetedbe `[/parancs]` formában beírsz egy parancsot, az a chatben **kattinthatóvá** válik — aki rákattint, egy gombnyomással lefuttatja.

{{ tx.table(["Beírod", "Eredmény"], [
  ["`[/spawn]`", "Kattintható `[/spawn]` jelölő — aki rányom, lefuttatja a `/spawn` parancsot."]
]) }}

> Hasznos, ha gyors gombot akarsz adni valakinek: pl. *„Gyere a spawnra: `[/spawn]`”*.

{{ tx.note("figyelem", "A kattintható parancs a te nevedben fut le",
   "Sosem hajt végre olyat, amihez egyébként nincs jogod, de ne kattints gyanús parancsokra, amit más küld — pl. egy [/pay …] a saját pénzedet utalná el. Mindig nézd meg a parancsot (fölé húzva látszik a teljes szöveg), mielőtt rákattintasz.") }}

## Linkek és gombok

{{ tx.table(["Kód", "Másképp is írhatod", "Eredmény"], [
  ["`[discord]`", "`[dc]`",   "A Topixity **Discord kattintható linkje**."],
  ["`[wiki]`",    "—",        "Kattintható gomb a **wikire** (ahol most is vagy)."],
  ["`[shop]`",    "`[bolt]`", "Kattintható gomb — lefuttatja a `/bolt`-ot, ami a **Coinboltot** nyitja meg."],
  ["`[bal]`",     "—",        "Beszúrja az **aktuális egyenleged** a chatbe."]
]) }}

## Megemlítés

Ha a chatben `@név` formában írsz egy játékosnevet, az illető **hangjelzést** és egy **„Megemlítettek!”** feliratot kap a képernyőjén.

## Színes chat

A chatüzeneteidben színkódokat is használhatsz (pl. `&a` zöld, `&c` piros).

