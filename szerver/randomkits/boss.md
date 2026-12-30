{% import "/_lib/tx.md" as tx %}

# Napi boss

{{ tx.pills([["brand", "RandomKits"], ["aqua", "9 boss"], ["warn", "Naponta egy"]]) }}

<p class="tx-lead">Naponta egyszer egy <strong>világ-boss</strong> jelenik meg az Aréna-2 közepén. Az egész szerver üzenetet kap róla; aki a legtöbb sebzést okozza, a legjobb jutalmat viszi.</p>

## Hogyan működik?

- A boss **naponta egyszer** spawnol, az Aréna-2 boss-arénájában. A megjelenéskor a chatben bannert látsz a boss nevével, **erejével** (★☆☆ / ★★☆ / ★★★) és a koordinátáival.
- **Legalább 2 játékos** kell online. Ha kevesen vannak, vagy épp KOTH megy, a rendszer **15 perccel később** újra próbálja.
- Ugyanaz a boss **3 napon belül nem ismétlődik**.
- A boss életereje a **boss bar**-on látszik, ha a közelében vagy.
- Egy ütéssel a boss életének legfeljebb **5%-át** sebezheted, így nem lehet egy kiugró fegyverrel lenyomni.
- **Minionok**: több boss kisebb segédeket is idéz; egyszerre legfeljebb 6 van.
- **Düh**: ha **10 perc** alatt nem esik el, a boss feldühödik (gyorsabb / erősebb lesz).
- **Idő**: **12 perc** után eltűnik, jutalom nélkül, ha nem ölték meg.
- Ha az aréna üres, a boss gyorsan regenerál — ne hagyd magára.

## A kilenc boss

A boss ereje három szint: **★☆☆** (kezdő), **★★☆** (haladó), **★★★** (nehéz). A szint határozza meg, milyen **kulcsot** kapsz.

{{ tx.table(["Boss", "Erő", "Élet", "Mit csinál a harcban"], [
  ["**Rust Colossus**", "★☆☆", "2 500", "Lassú, nagyot üt. Időnként páncélt növeszt (kevesebb sebzést kap), majd egy rövid időre védtelen."],
  ["**Tunnel Stalker**", "★☆☆", "2 000", "Gyors. Rád ugrik, és 12 blokkról mérgező köpetet lő."],
  ["**Powder Imp**", "★☆☆", "2 200", "Gyors. A közelben begyújtott robbanás: 5 blokk sugarú, hátralök."],
  ["**Hollow Miner**", "★★☆", "4 000", "Beomlást idéz: négy zónában leomlik a plafon, pár másodperc késleltetéssel."],
  ["**Ash Phantom**", "★★☆", "3 800", "Zuhanórepüléssel támad, tűzcsíkot hagy maga után, és meggyújt."],
  ["**Gloom Weaver**", "★★☆", "3 600", "Átkos zónákat hint a földre; aki beleáll, megátkozott."],
  ["**Void Warden**", "★★★", "7 500", "20 blokkról magához húz. 25% élet alatt dühöng, és gyorsabb lesz."],
  ["**Magma Titan**", "★★★", "7 000", "Kitöréseket idéz (sebez és éget), és magma-kockákat szór."],
  ["**Crystal Sovereign**", "★★★", "8 000", "12 másodpercre kristálypajzsot húz, és kristály-szellemeket idéz."]
]) }}

## Jutalmak

A jutalmat a **sebzésed** határozza meg — legalább a boss életének **5%-át** kell okoznod, hogy résztvevő légy.

{{ tx.table(["Mit kapsz", "Ki kapja"], [
  ["**Pénzes zsák III.** (nagy pénzeszsák)", "minden résztvevő"],
  ["**Kulcs a boss erejének megfelelően**: ★☆☆ Újonc kulcs, ★★☆ Veterán kulcs, ★★★ Legendás kulcs", "minden résztvevő"],
  ["**60 / 40 / 20 TC** (Topix Coin)", "a legtöbb sebzést okozó 1. / 2. / 3. játékos"],
  ["**Netherit szett** (Védelem IV, Törhetetlenség III)", "az első három játékos"],
  ["**A boss saját tárgya** (20 használat)", "az 1. játékos — heti limit: lásd lent"]
]) }}

{{ tx.note("figyelem", "Heti limit", "Egy játékos hetente legfeljebb <strong>2</strong> alkalommal kapja meg az 1. helyért járó jutalmat; utána a következő játékos kapja. A hét hétfőn kezdődik.") }}

## Boss-tárgyak

Mind a kilenc bossnak van egy saját tárgya, amit az 1. helyezett kap. Jobb klikkre működnek, **20 használat** után elhasználódnak:

{{ tx.table(["Tárgy", "A bosstól", "Jobb klikk"], [
  ["**Rozsdakesztyű**", "Rust Colossus", "A következő 3 ütésed Gyengeséget (5 mp) ad."],
  ["**Méregfog**", "Tunnel Stalker", "A következő ütésed Mérget (8 mp) ad."],
  ["**Kanóc-amulett**", "Powder Imp", "Lökéshullám, 3 blokk hatósugárban."],
  ["**Tárnalámpa**", "Hollow Miner", "Kiemeli a közelieket (12 blokk, 8 mp)."],
  ["**Parázsszárny**", "Ash Phantom", "5 mp lebegés, tűzcsík körülötted."],
  ["**Ellenszer**", "Gloom Weaver", "Leszedi a rossz effekteket, 5 mp immunitás."],
  ["**Űrhorgony**", "Void Warden", "6 mp-ig nem lehet ellökni."],
  ["**Olvadt mag**", "Magma Titan", "Tűzgyűrű 4 blokk sugarban, 8 mp tűzállóság."],
  ["**Prizmaszilánk**", "Crystal Sovereign", "6 mp-ig a sebzés 20%-át visszaveri."]
]) }}

## Heti boss-toplista

A boss-sebzés és a boss-ölések számát a toplisták mutatják:

{{ tx.cmdtable([
  ["/rktop boss-damage", "Boss-sebzés toplista."],
  ["/rktop boss-kills", "Boss-ölés toplista."]
]) }}

## Admin: a boss kezelése

A <code>/rkboss</code> (spawn, stop, info) csak adminoknak jár.
