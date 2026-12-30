{% import "/_lib/tx.md" as tx %}

# Pénzszerzési lehetőségek

{{ tx.pills([
  ["brand", "SMP"]
]) }}

<p class="tx-lead">A Topixity-n több módon is <strong>gazdagodhatsz</strong> — nem kell csak a barikádokat építeni, vagy órákig farmolni. Az alábbi rendszerekből szerezhetsz pénzt napi rendszerességgel, vagy a saját termésed értékesítésével.</p>

A pénzszerzési rendszerek nagy részét **a spawnon elhelyezett NPC-kkel** is el tudod intézni — egyszerűen menj oda és kattints rájuk.

## 1. Óránkénti passzív bevétel *(óradíj)*

Minden egész órában (:00-kor) **automatikusan kapsz pénzt**, ha éppen fent vagy a szerveren — AFK-ként is.

- **Rang nélkül** az **első belépésedtől számított 14 napig** óránként **200 $** jár. A 14 nap letelte után rang nélkül **nincs óradíj**.
- **Ranggal** a rang óradíja jár, **időkorlát nélkül**.
- A **webshopban vásárolt rangokhoz egyszeri pénzösszeg-bónusz** is jár (rang-vásárlás után azonnal jóváírjuk).

### Óradíj rang szerint

{{ tx.table(["Rang", "Óradíj", "Meddig"], [
  ["Rang nélkül",  "**200 $**", "az első belépéstől 14 napig"],
  ["**Bronze**",   "**20 $**",  "amíg a rangod él"],
  ["**Golden**",   "**35 $**",  "amíg a rangod él"],
  ["**Ultimate**", "**50 $**",  "amíg a rangod él"]
]) }}

{{ tx.note("tipp", "Ez csak az alap passzív kereset",
   "A többi rendszerrel (küldetés, jutalom, chat-játék, aukciósház, ládabolt) együtt naponta ennek <strong>többszöröse</strong> is összejöhet.") }}

A rangokról bővebben: [Rangok](rangok.md) és [center.topixity.hu](https://center.topixity.hu).

## 2. Napi küldetések

Minden napra kapsz **5 véletlen küldetést**, három nehézségi szinten. A küldetések minden nap **éjfélkor** megújulnak.

**Megnyitása**: `/quests` parancs **vagy** a spawnon álló **küldetés-NPC** — mindkét opció ugyanazt a menüt nyitja.

{{ tx.table(["Kategória", "Napi küldetés", "Teljesítés-bónusz"], [
  ["**Könnyű**",  "2", "**+200 $**"],
  ["**Közepes**", "2", "**+375 $**"],
  ["**Nehéz**",   "1", "**+750 $**"]
]) }}

A bónusz akkor jár, ha az adott **kategória összes küldetését teljesíted aznap**. Ha **mind az 5** küldetést teljesíted, a három kategória-bónusz (1 325 $) mellé még **+1 500 $** jár, összesen **+2 825 $** — a küldetésenként kapott saját jutalmakon felül.

A küldetések a vanilla-tevékenységekhez vannak kötve: **bányászás, szörnyölés, fa kivágás, blokk lerakás, halászás**, stb. — vagyis a normál játékidő alatt automatikusan haladsz velük.

{{ tx.note("tipp", "A küldetés-menü",
   "Négy fül van benne (Globális · Könnyű · Közepes · Nehéz) — bal oldalt a haladásod, jobb oldalt a leírás.") }}

<p align="center"><img src="assets/dailyquests.png" alt="Napi küldetések menü" width="500"></p>

## 3. Napi jutalmak

24 óránként **ingyen napi jutalmat** vehetsz át a spawnon álló **napi jutalom NPC-nél** vagy a `/axreward` paranccsal. Minden rangnak saját jutalma van, és a magasabb rang a **lejjebbi szinteket is** felveheti — mindegyiket naponta egyszer.

{{ tx.table(["Jutalom", "Mit ad"], [
  ["**Default Daily**",  "250 $ · 2 XP-üveg"],
  ["**Bronze Daily**",   "250 $ · 1 vasrúd · 4 XP-üveg"],
  ["**Golden Daily**",   "250 $ · 2 vasrúd · 1 gyémánt · 6 XP-üveg"],
  ["**Ultimate Daily**", "250 $ · 2 vasrúd · 1 gyémánt · 8 XP-üveg"]
]) }}

Egy Ultimate rangú játékos így naponta **mind a négyet** felveheti (összesen 1 000 $ + itemek) — érdemes naponta benézni.

A rang-rendszerről és a rangok megszerzéséről bővebben: [center.topixity.hu](https://center.topixity.hu).

<p align="center"><img src="assets/dailyrewards.png" alt="Napi jutalmak menü" width="500"></p>

## 4. Aukciósház

A játékosok közötti értékesítés csatornája: **fix áron** teszed fel a tárgyat, és bárki **azonnal megveheti**. Licit nincs.

**Elérés**: kizárólag a spawnon elhelyezett **aukciósház NPC-vel** — más helyről nem nyitható meg.

- **Lejárat**: 24 óra. A lejárt tárgy **nem kerül vissza magától** — az aukciósház menüjéből **neked kell kivenned**, mert 90 nap után törlődik.
- **Ár / tárgy**: legalább **2 500 $**, legfeljebb **2 000 000 $**. Coinért (TC) is árulhatsz.
- **Jutalék**: a pénzes eladásokból **15%**, a Coinos eladásokból 2% levonás jár.
- **Napi limit**: naponta legfeljebb **10** tárgyat tehetsz fel.
- A **rangod** határozza meg, hány aktív listingod lehet egyszerre:

{{ tx.table(["Rang", "Egyszerre listing"], [
  ["**Default**",  "1"],
  ["**Bronze**",   "2"],
  ["**Golden**",   "3"],
  ["**Ultimate**", "5"]
]) }}

### Hasznos parancsok

{{ tx.cmdtable([
  ["/ah sell <ár>", "Kézben tartott tárgy feltétele az aukciósházba a megadott áron."],
  ["/ah history",   "Eladott / lejárt tárgyaid listája (előzmények)."]
]) }}

{{ tx.note("figyelem", "A menüt csak az NPC nyitja meg",
   "A <strong>menüt</strong> továbbra is <strong>a spawnon álló aukciósház NPC-vel</strong> kell megnyitni — vásárolni / licitálni csak ott lehet.") }}

<p align="center"><img src="assets/ah.png" alt="Aukciósház menü" width="500"></p>

## 5. Shoprendszer

Folyamatos, **passzív bevételi forma** — saját boltot építhetsz, ahol más játékosok tőled függetlenül vásárolnak. A bolt helye a **spawn körüli shop-terület**: ott foglalsz chunkot (**1 000 $ / chunk**, napi **100 $ / chunk** fenntartással), és arra rakod a **ládaboltjaidat**. A ládabolt akkor is kiszolgál, amikor offline vagy.

A pontos működés, parancsok és limitek: lásd a **[Shoprendszer](shop.md)** oldalt.

## 6. Chat-játékok

Kb. **15 percenként** egy gyors chat-játék indul (ha legalább 3 játékos fent van): szókirakó, gépelés, matek, kvíz, számkitalálás, mondatkiegészítés. Aki **elsőként** írja be a helyes választ a chatbe, nyer — játéktól és nehézségtől függően **150 – 1 500 $**-t.

## 7. Tippek a hatékony pénzszerzéshez

- **A nap kezdéséhez**: nézd meg a küldetéseidet (`/quests` vagy NPC) — gyakran egy session alatt teljesítheted mindet, és mind az ötért +1 500 $ extra jár.
- **A nap végén**: ne felejtsd el felvenni a napi jutalmat a spawnon az NPC-nél — minden nap ingyen pénz.
- A **nehéz küldetés (+750 $)** a legnagyobb single-reward — ha közel vagy hozzá, érdemes befejezni.
- A **ritka tárgyakat** az aukciósházba tedd (magasabb ár, mert játékosok licitálnak); a **gyakori felesleget** pedig a ládaboltodba — ott is folyamatos passzív bevétel.
- Hosszú távra **foglalj chunkot a shop-területen és építs rá ládaboltot** — az 0–24 nyitva van, tehát akkor is termel, amikor kiléptél. Számolj a napi 100 $/chunk fenntartással: egy üresen álló bolt-chunk hosszú távon veszteség.

<!-- MEGOLDVA 2026-12-01: AxRewards menus/default.yml — négy tier, mindegyik saját 24 órás cooldownnal (axrewards.tier.default/bronze/golden/ultimate); a rangok öröklik az alsó tier-jogot, tehát az Ultimate mind a négyet felveheti naponta. Óradíj: TopixSMP payout (default-amount 200, default-grace-days 14; topixsmp.payout.20/35/50 a bronze/golden/ultimate csoporton). -->
