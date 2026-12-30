{% import "/_lib/tx.md" as tx %}

# Nehezítések és világgenerálás

{{ tx.pills([
  ["brand", "SMP"],
  ["warn",  "Nem sima vanilla"]
]) }}

<p class="tx-lead">A Topixity SMP <strong>nem sima vanilla</strong> — egy sor <strong>nehezítés</strong> és <strong>kibővített tartalom</strong> dolgozik együtt, hogy a progresszió valódi kihívást adjon, és a felfedezés értelmet nyerjen.</p>

## TopixSMP — gameplay nehezítések

### Villager nerf

A villager-trade **gyengítve** — a végtelen-emerald-spam-ot megakadályozza:

- **Diamond trade cost**: bizonyos diamond-eszközöket / páncélokat **gyémánttal** is fizetni kell (nem csak emeralddal):
  - Kard / fejsze / csákány: **+1 gyémánt**
  - Sisak / csizma: +2 gyémánt
  - Mellkas: +4 gyémánt
  - Lábvért: +3 gyémánt
- **Cure-discount cap**: zombie villager gyógyításával max **50%** kedvezmény *(vanilla 80%+ helyett)* — még zombi-discount-spammelve sem mehetsz le 1-emeraldra.
- **Nincs Mending a falusiaknál**: ha egy könyvtáros (librarian) Mending könyvet kínálna, az ajánlat **Unbreaking III** könyvre cserélődik. Mending könyvet a spawnon, a **Mending Árus** NPC-nél veszel fix áron — lásd **[Mending könyv](mendinges-falusi.md)**.

### Egyéb gameplay-fixek

{{ tx.table(["Funkció", "Hatás"], [
  ["**Mace cooldown**", "A Mace használat után **20 mp cooldown** — nem lehet spammelni."],
  ["**End Crystal és Respawn Anchor**", "A robbanásuk **90%-kal kisebbet sebez** — crystal- és anchor-PvP-vel nem lehet egy ütésből megölni senkit."],
  ["**Erő-bájital**", "Legfeljebb **Erő III** lehet. Az ennél erősebb bájitalokat belépéskor a rendszer Erő III-ra csökkenti."],
  ["**End kijárati portál**", "Csak játékos mehet át rajta — tárgy, kocsi és a legtöbb mob nem (kivétel: shulker és falusi)."]
]) }}

## Elytra rendszer — egyedi

{{ tx.note("figyelem", "Nincs vanilla elytra-spawn",
   "A vanilla elytra-spawn el van távolítva — helyette töredékekből kell craftolnod.") }}

### Hol találsz Elytra Töredéket?

**End City** hajóján, az ItemFrame-ben — ahol vanillában az elytra lett volna, most **1 Elytra Töredéket** találsz. Egy elytrához **2 töredék** kell, vagyis két End City hajót kell kifosztanod. A töredék nem stackelhető.

A Netherben és az Enden a mobok (például datapack-mobok) sem dobnak elytrát.

A teljes craft-recept és a hozzávalók: **[Egyedi craftok](craftok.md)**.

## Diamond / Netherite nerf

A **diamond és netherite szerzés is nerfelve** — ritkább előfordulás, kisebb csomagok, és a struktúra-pozíciók sem fejthetők ki előre seed-cracker eszközökkel. Túrázz, bányássz türelmesen, és ne számíts vanilla-tempóra.

- **Gyémánt:** kevesebb érctelér generálódik, mint vanillában.
- **Ősi törmelék (ancient debris):** feleannyi helyen generálódik, és ami **lávához közel** (2 blokkon belül) generálódna, az netherrack lesz. Az ágyrobbantós bányászat a lávatavak mellett így nem éri meg.

### A Fortune **nem hat** a diamondra és a netherite-ra

A Topixity SMP-n a **Fortune (Bőség) enchant nem ad plusz drop-ot** sem a diamond ore-ra, sem a netherite-ra (ancient debris).

**Silk Touch viszont mindkét ore-ra hat** (rendesen visszakapod magát a blokkot), és a tool feltörését a vanilla logika kezeli — Unbreaking/Mending normálisan működnek.

## Egyedi struktúrák

> *A custom struktúrákat két fő datapack hozza: **[Dungeons and Taverns](https://modrinth.com/datapack/dungeons-and-taverns) v5.3.2** (Overworld + némi Nether/End) és **[Incendium](https://modrinth.com/datapack/incendium) v5.5.1** (teljes Nether-átalakítás).*
>
> *A bennük rejlő egyedi enchantok és mágikus tárgyak részletes leírását az **[Egyedi enchantok](egyedi-enchantok.md)** oldal tartalmazza.*

### Overworld — *Dungeons and Taverns*

A *Dungeons and Taverns* datapack vanilla-stílusú custom struktúrákat dob a világba minden biome-ban: **tavernák**, **börtönök** *(donjon)*, **shrine**-ok, **mauzóleumok**, **kis dungeon-ök**, **Pale Residence**, **Lone Citadel**, **Toxic Lair**, **Illager Outpost**, **Creeping Crypt** — mind **egyedi loot-tal**, és a saját *Dungeons and Taverns* enchantok forrásaként. Felfedezésre érdemes.

### Nether — *Incendium* egyedi generálás

A Nether **teljes átalakítást** kapott az *Incendium* datapacktől — új, kalandos helyszínekkel és saját mágikus tárgyakkal (Ragnarok, Trailblazer, Sentry's Wrath, Infernal Wings, Scout's Battle Helm — lásd [Egyedi enchantok](egyedi-enchantok.md#incendium--egyedi-mágikus-tárgyak)):

{{ tx.table(["Struktúra", "Leírás"], [
  ["**Castle**", "Hatalmas piglin-erőd, többszintes corridor-rendszer, alcove-ok, tower-decor. King Statue mint központi loot-pont."],
  ["**Crimson Village (Cvill)**", "Crimson erdei piglin falu — civil értelemmel, lakókörnyezettel."],
  ["**Pipeline**", "Quartz-csövekből épült létesítmény, gyakran rejtett loot-tal."],
  ["**Quartz Flats**", "Quartz-síkok — nyitott terep, kalandozható."],
  ["**Reactor**", "Reaktor-szerű energiastruktúra, mély küldetés-élménnyel."],
  ["**Sanctum**", "Misztikus szentély, magas-szintű loot."]
]) }}

#### Castle loot kategóriák *(válogatás)*

{{ tx.table(["Hordó-típus", "Tartalom"], [
  ["**Blacksmith**", "Fegyverkészítő készlet"],
  ["**Library / Library Low**", "Könyv / enchant"],
  ["**Alchemist**", "Bájital-alapanyag"],
  ["**Greenhouse Secret**", "Ritka növények"],
  ["**Lumber / Lumber Big**", "Fa"],
  ["**Pigstep**", "Music Disc — Pigstep"],
  ["**Ice / Food / Generic / Random / Nuggets / Barracks**", "Vegyes loot"]
]) }}

## Világhatár (worldborder)

Az **Overworld** és a **Nether** 60.000 × 60.000 blokk, az **End** 100.000 × 100.000 blokk — bőven van hely felfedezésre. A határ középpontja a **0, 0** koordináta, vagyis minden irányban 30.000 (Enden 50.000) blokkig mehetsz.

{{ tx.table(["Világ", "Méret", "Meddig mehetsz"], [
  ["**Overworld**", "60.000 × 60.000",   "±30.000"],
  ["**Nether**",    "60.000 × 60.000",   "±30.000"],
  ["**End**",       "100.000 × 100.000", "±50.000"]
]) }}

## Kapcsolódó oldalak

{{ tx.cards([
  ["Referencia", "Elytra craft", "craftok.html", "Az Elytra töredék megszerzése és a teljes craft-recept."],
  ["Referencia", "Egyedi enchantok", "egyedi-enchantok.html", "A Dungeons and Taverns 17 enchantja és az Incendium egyedi mágikus tárgyai."],
  ["Referencia", "Mending könyv", "mendinges-falusi.html", "Hol és mennyiért veszel Mending könyvet."]
]) }}

