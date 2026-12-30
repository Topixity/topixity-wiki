{% import "/_lib/tx.md" as tx %}

# Shoprendszer

{{ tx.pills([
  ["brand", "SMP"],
  ["warn",  "Bolt csak a shop-területen"]
]) }}

<p class="tx-lead">A boltod a <strong>spawn körüli shop-területre</strong> kerül: ott foglalsz chunkot, oda rakod a <strong>ládaboltot</strong>, és onnantól a bolt akkor is kiszolgálja a vevőt, amikor te éppen offline vagy. Az Overworld többi részén ládaboltot nem tudsz létrehozni.</p>

{{ tx.note("figyelem", "A privát shop-világ és a boltpiac megszűnt",
   "A régi <code>/shop create</code>, <code>/shop warp</code>, <code>/shop rent</code> és <code>/shop home</code> parancsok kikerültek, saját shop-világot és bérelhető boltpiac-plotot már nem lehet létrehozni. Az árulás helye a spawn körüli shop-terület. A <code>/shop</code> parancs ma a <strong>Coinboltot</strong> nyitja meg.") }}

## 1. Shop-terület

A `/spawn` köré rajzolt négyzet: **12 chunk sugarú**, azaz **25 × 25 chunk** — a spawntól minden irányba nagyjából **200 blokk**. Ezen belül van a szerver boltnegyede.

Három szabály, ami csak itt érvényes:

- **Ládaboltot az Overworldön kizárólag itt rakhatsz le**, és csak olyan chunkon, ami a tiéd, vagy ahol egy birtokon trustolt tag vagy. A területen kívül a bolt-lerakás visszautasít.
- **Idegen birtok mellé is foglalhatsz.** A szerveren egyébként 1 chunk hézagot kell hagyni más játékos birtokától — a shop-területen ez a szabály nem él, itt közvetlenül egymás mellé lehet építkezni.
- **A chunkjaidnak napi fenntartási díjuk van.** Ez a szerver többi részén nincs így.

### Így foglalsz helyet

{{ tx.steps([
  ["Menj a shop-területre",
   "<code>/spawn</code>, onnan legfeljebb ~200 blokk bármelyik irányba. Ha nem vagy a területen belül, a bolt-lerakás <em>„Boltot csak a spawn shop-területén rakhatsz”</em> üzenettel elutasít."],
  ["Foglald le a chunkot: <code>/land claim</code>",
   "Ha még nincs birtokod, a foglalás egyben létre is hozza — a shop-területen az új birtok <strong>1 chunkkal</strong> indul, nem a szokásos 3×3-as kezdőblokkal."],
  ["Építs, és rakd le a ládaboltot",
   "A saját chunkodon a <code>/cshop create</code> már működik. A részleteket lásd lentebb, a <a href='#ladabolt'>Ládabolt</a> szakaszban."]
]) }}

### Keret rang szerint

Hány chunkod lehet **a shop-területen belül**. Ez a keret független a `/land` normál chunk-limitedtől — lásd [Levédés](levedes.md).

{{ tx.table(["Rang", "Zóna-chunk keret"], [
  ["Default",  "4"],
  ["Bronze",   "6"],
  ["Golden",   "8"],
  ["Ultimate", "12"]
]) }}

### Árak

{{ tx.table(["Tétel", "Ár"], [
  ["Első chunk *(egyben új birtok is)*", "**4 000 $**"],
  ["További chunk",                      "**1 000 $ / chunk**"],
  ["Napi fenntartás",                    "**100 $ / chunk / nap**"]
]) }}

{{ tx.note("figyelem", "A fenntartás elmaradása chunkot vesz el",
   "A napi díjat minden nap hajnali <strong>4-kor</strong> vonjuk le. Ha nincs rá fedezet, tartozás lesz belőle, és kapsz róla üzenetet. <strong>7 nap türelmi idő</strong> után a <strong>legutóbb foglalt</strong> zóna-chunkod szabadul fel — a rajta álló boltokkal együtt. A tartozás a kijelentkezést is túléli.") }}

{{ tx.note("info", "A régi chunkokra nincs fenntartás",
   "Ami a shop-terület élesítése <strong>előtt</strong> volt már levédve, arra nem számlázunk fenntartást, és el sem vesszük.") }}

<h2 id="ladabolt">2. Ládabolt</h2>

A shop-területen lévő chunkodon **ládából automata boltot** építhetsz — más játékosok kattintással vásárolnak tőled vagy adnak el neked, anélkül hogy neked bármit csinálnod kellene. A bolt **akkor is kiszolgál, amikor offline vagy**.

### Létrehozás

{{ tx.steps([
  ["Helyezz le egy ládát",
   "Tölts bele tárgyat — azt, amit árulni szeretnél, vagy amiből venni akarsz."],
  ["Nézz a ládára és írd be: <code>/cshop create &lt;eladási&gt; &lt;vételi&gt;</code>",
   "Mindkét ár a <strong>te szemszögedből</strong> értendő. Példa: <code>/cshop create 10 5</code> → mások <strong>10 $/db</strong>-ért vásárolnak tőled (ez a te eladási árad), és <strong>5 $/db</strong>-ért te veszel meg tőlük (ez a te vételi árad)."],
  ["A láda fölé virtuális kijelző jelenik meg",
   "A játékosok <strong>bal-klikkel vásárolnak</strong> (1 db egységáron), <strong>jobb-klikkel eladnak</strong> (1 db egységáron), és az <strong>F gomb</strong> lenyomásával a kezükben lévő összes egyszerre eladható."]
]) }}

{{ tx.note("figyelem", "Az ár 1 darabra vonatkozik",
   "Tehát <code>/cshop create 10 5</code> esetén a vásárló minden bal-klikkre <strong>1 db-ot vesz 10 $-ért</strong>. Stack-szintű árazás nincs.") }}

{{ tx.note("tipp", "Csak az egyik irány",
   "Ha csak az egyik irányt akarod (csak vásároltatás vagy csak felvásárlás), írj be <code>0</code>-t a másik értéknek.") }}

### Parancsok

{{ tx.cmdtable([
  ["/cshop create <eladási> <vételi>", "Új ládabolt létrehozása a nézett ládából. Mindkét ár a te szemszögedből."],
  ["/cshop remove",                    "A nézett ládabolt törlése."],
  ["/cshop list",                      "Saját ládaboltjaid listája (helyszín, készlet, bevétel)."],
  ["/cshop browse",                    "Összes ládabolt böngészője (árak, eladók, itemek)."],
  ["/cshop player search <játékos>",   "Egy adott játékos ládaboltjainak keresése."],
  ["/cshop bank",                      "Az eladásokból befolyt pénz felvétele."],
  ["/cshop mirror link",               "Több ládabolt **összekötése közös készletre** (a nézett láda + cél)."],
  ["/cshop mirror list",               "A tükrözött ládaboltjaid listája."],
  ["/cshop mirror unlink",             "Tükrözés feloldása."]
]) }}

### Parancs aliasok

`/cshop`, `/chestshop`, `/playershop`, `/pshop` — mind ugyanazt a parancsot futtatja.

## 3. Hány ládaboltod lehet

Az alap keretet a rangod adja, és **legfeljebb 5 extra helyet** vehetsz hozzá: pénzért a `/bolthely slot` paranccsal, vagy Coinért a Coinbolt perkjei között (`/coinperk`).

{{ tx.table(["Rang", "Alap ládabolt-keret", "Maximum vásárolt hellyel"], [
  ["Default",  "5",  "10"],
  ["Bronze",   "10", "15"],
  ["Golden",   "15", "20"],
  ["Ultimate", "25", "30"]
]) }}

### Extra bolthely vásárlása

A hely ára a **sorszámával** nő — az első extra a legolcsóbb, az ötödik a legdrágább:

{{ tx.table(["Hányadik extra hely", "Ár"], [
  ["1.", "**20 000 $**"],
  ["2.", "**30 000 $**"],
  ["3.", "**40 000 $**"],
  ["4.", "**50 000 $**"],
  ["5.", "**60 000 $**"]
]) }}

Mind az öt megvétele összesen **200 000 $**.

{{ tx.cmdtable([
  ["/bolthely slot",     "Megmutatja, hány boltod van, mennyi a kereted (alap + vásárolt bontásban), és mennyibe kerül a következő hely."],
  ["/bolthely slot buy", "Extra hely vásárlása — megerősítést kér, mielőtt levonná a pénzt."]
]) }}

Coinért is vehetsz extra helyet: sorban **2 990 / 3 990 / 4 990 / 5 990 / 6 990 TC** a Coinbolt **SMP perkek** fülén (`/coinperk`). A pénzért és a Coinért vett helyek együtt legfeljebb 5-öt adnak.

{{ tx.note("info", "A megvett hely megmarad",
   "A vásárolt bolthelyek akkor is a tieid maradnak, ha a rangod lejár — csak az alap keret esik vissza.") }}

## 4. Shop parancsok

{{ tx.cmdtable([
  ["/bolthely slot", "Extra ládabolt-helyek vásárlása pénzért (max +5). Másképp is írhatod: `/shopslot`, `/smpshop`."],
  ["/bolthely help", "A parancslista a chatben."],
  ["/shop",          "A **Coinbolt** megnyitása (Coinért vehető tételek) — nem a ládaboltod."]
]) }}

<!-- AUDIT 2026-12-01: TopixSMP plugin.yml — 2026-09-19 óta a /shop nevet a txCoins coin-bolt viszi
     (txCoins config shop.command-aliases: shop, bolt, coinshop), a bolthely-ág /bolthely néven fut
     (alias smpshop, shopslot; alparancsok: slot [buy], help). /shop home nincs többé.
     Zóna-fenntartás: TopixSMP config shop.zone.upkeep.cost-per-chunk-per-day = 100. Coinos
     slot-árak: coin-shop.chestshop-slot.prices. -->
