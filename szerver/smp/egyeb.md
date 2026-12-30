{% import "/_lib/tx.md" as tx %}

# Egyéb funkciók

{{ tx.pills([
  ["brand", "SMP"],
  ["",      "Apróságok, amik megkönnyítik a játékot"]
]) }}

<p class="tx-lead">Pár kisebb rendszer, ami nem kapott külön oldalt, de érdemes tudni róla: Coinbolt, naptár, alvás, kuka, shulker-nyitás, címkék, kozmetika, parkour és a többi.</p>

## Coinbolt (`/shop`)

A **Coin (TC)** a Topixity második pénzneme: a **[center.topixity.hu](https://center.topixity.hu)** oldalon veszed, és a Coinboltban költheted el. Megnyitás: `/shop` *(vagy `/bolt`, `/coinshop`)*.

{{ tx.table(["Fül", "Mit találsz benne"], [
  ["**Tojások**",       "Zombi ló, allay, teve, falusi, macska, papagáj, panda, axolotl, róka, teknős."],
  ["**Spawnerek**",     "Blaze, magma, csontváz, pók, zombi. A Coinboltból vett spawner **24 óráig** termel."],
  ["**Chunkloaderek**", "24 órás, 48 órás és 7 napos chunkloader — lásd lent."],
  ["**Kozmetika**",     "Kozmetikai tételek."],
  ["**SMP perkek**",    "Extra ládabolt-hely, +1 otthon 30 napra, becenév 30 napra."]
]) }}

A Coint az aukciósházban is használhatod pénznemként.

### Chunkloader

A chunkloader egy lerakható blokk: amíg ideje van, a körülötte lévő területet **betöltve tartja** — a farmjaid akkor is mennek, ha nem vagy ott. A lejárat előtt figyelmeztetést kapsz. A KOTH-világban, a duel-arénában és a parkour pályán nem működik.

## Naptár (`/calendar`)

A `/calendar` *(vagy `/naptar`)* a **quest-naptárt** nyitja meg: minden napra jut egy feladat, amit teljesítve jutalmat kapsz. Jeles napokon (például adventkor) külön naptár is fut. Napváltáskor a chatben kattintható üzenet jelzi az új feladatot, a haladásod pedig pár másodpercig bossbaron látszik.

## Alvás (`/sleep`)

Az éjszaka átugrásához elég, ha az online játékosok **20%-a** alszik — az AFK-játékosok nem számítanak. Átugráskor a vihar is elmúlik. A chat mutatja, hányan alszanak és hány fő kell még.

## Kuka (`/kuka`)

Amire nincs szükséged, dobd a `/kuka` ablakba. A bedobott tárgyak **adományba** kerülnek, amit más játékosok a spawnon böngészhetnek és elvihetnek. Az adomány **7 nap** után törlődik.

## Shulker-nyitás

A shulker dobozt **nem kell leraknod**: a kezedben tartva jobb klikkel kinyithatod, és az inventorydból vagy az enderládádból is megnyithatod. Amíg nyitva van, parancsot nem írhatsz.

## Címkék és prefixek

{{ tx.cmdtable([
  ["/tags",    "Címke (tag) választása a neved mellé. Van alap, eseményes és Coinos kategória."],
  ["/customs", "A saját, egyedi prefixeid listája — itt veheted fel vagy le őket."]
]) }}

## Kozmetika (`/cosmetics`)

A `/cosmetics` menüben a megszerzett kozmetikai tárgyaidat veheted fel. Harci előnyt nem adnak.

## Parkour (`/parkour`)

A parkour pálya bármikor nyitva: `/parkour`. Időnként **parkour-verseny** is indul — az első három helyezett **7 500 / 5 000 / 3 750 $**-t kap. A pályán nem működik a `/home`, `/spawn`, `/tpa` és a többi teleport-parancs.

## Szerver-infó és tutorial

{{ tx.cmdtable([
  ["/help",     "Szerver-infó menü: első lépések, pénz, bolt, terület, otthon, skillek, eventek, rangok."],
  ["/tutorial", "Elvisz a tutorial részlegre *(óránként egyszer)*."]
]) }}

## Hovering Inferno

Az **Incendium** Netherben található **pokoli oltárnál** (Infernal Altar) egy **Nether-csillag** feláldozásával megidézheted a **Hovering Inferno** bosst. Erős ellenfél, csapattal érdemes nekimenni. A harc legfeljebb 15 percig tart.

## Hangchat

A szerveren **Simple Voice Chat** működik: a közeledben (48 blokkon belül) lévők hallanak. Beállítás és letöltés: **[Voice chat](../../voice-chat.md)**.
