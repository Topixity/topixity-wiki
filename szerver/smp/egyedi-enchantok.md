{% import "/_lib/tx.md" as tx %}

# Egyedi enchantok

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "Dungeons and Taverns"],
  ["aqua",  "Incendium"]
]) }}

<p class="tx-lead">A Topixity SMP-n két fő datapack hoz egyedi tartalmat:</p>

- **[Dungeons and Taverns](https://modrinth.com/datapack/dungeons-and-taverns)** — **17 új enchant** + nagyon sok új struktúra. Az enchantok **valódi, vanilla-szabványú varázslatok**: anvil-kompatibilisek, megjelennek az enchanted book GUI-ban, és a Folia szerver tooltipben magyarázza is őket.
- **[Incendium](https://modrinth.com/datapack/incendium)** — Nether-átalakítás, új struktúrák és **mágikus egyedi tárgyak** (nem új enchantok, hanem teljesen saját, mcfunction-vezérelt itemek, mint a *Ragnarok* vagy az *Infernal Wings*).

A *Dungeons and Taverns* enchantokat elsősorban **a custom struktúrák loot-ládáiban** találod meg — sima enchanting table-ből nem jönnek. Emellett a struktúrákban élő, **témába illő könyvkereskedő (librarian) falusiaktól** is megvásárolhatók enchant-könyv formájában, ha felfejleszted őket **Mester** szintre (lásd lentebb a *Struktúra-falusiak enchant-könyvei* szekciót). Egy részük új mechanikákat ad (`Outreach`, `Wax Wings`, `Photosynthesis`), másik részük a meglévő enchantokat váltja ki / bővíti ki (pl. íjon `Tri-Shot` és `Blowthrough`, ami eddig csak crossbow-n volt).

Az *Incendium* tárgyak nem enchantok — Nether struktúrákban (Castle, Sanctum, Reactor stb.) találhatóak meg loot-ként, és saját varázslatos képességeik vannak (lásd a lap alján külön szekcióban).

## Dungeons and Taverns enchantok

### Közelharci enchantok *(kard / fejsze / lándzsa / mace / trident)*

#### Spiteful — Bosszúálló

> *„Alacsony életnél megnő a sebzésed, és néha Erő (Strength) effektet is kapsz.”*

- **Max szint:** III
- **Eszközök:** kard, fejsze, lándzsa, trident, mace
- **Slot:** mainhand
- **Anvil költség:** 2
- **Hol találod:** Pale Residence, Shrine Ominous

#### Illager's Bane — Illagerek átka

> *„Megnövelt sebzés Illager-féléken és Boszorkányokon.”*

- **Max szint:** V
- **Eszközök:** közelharci fegyverek
- **Slot:** mainhand
- **Anvil költség:** 2
- **Exclusive set:** `#minecraft:exclusive_set/damage` — *nem kombinálható Sharpness / Smite / Bane of Arthropods enchantokkal*
- **Hol találod:** Illager Outpost, Pale Residence, általános Overworld illager loot

#### Aerial's Bane — Légi átok

> *„Megnövelt sebzés a levegőben tartózkodó mobokon.”*

- **Max szint:** V
- **Eszközök:** *combat tools* (kard, fejsze, lándzsa, trident, mace, **íj, számszeríj**)
- **Slot:** mainhand
- **Anvil költség:** 2
- **Exclusive set:** `Powah` — nem kombinálható a **Sharpness / Smite / Bane of Arthropods** (és a többi sebzés-enchant) egyikével sem, sem a **Might**-tal, sem a vanilla **Power**-ral
- **Hol találod:** Lone Citadel

#### Wither Coated — Wither bevonat

> *„Wither effektet okoz a célpontnak, durability-cserébe.”*

- **Max szint:** III
- **Eszközök:** közelharci fegyverek (primary: kard)
- **Slot:** mainhand
- **Anvil költség:** 5
- **Exclusive set:** `Weapon Aspect` — **kiváltja a Fire Aspect-et** (nem fér meg vele)
- **Hol találod:** Nether Keep, Sealing Halls (ghasted variáns)

#### Ellenszer — Wither-Immunitás főzet

A **Wither Coated** sebzése ellen a custom **Wither-Immunitás** főzet véd: amíg aktív, nem kapsz tőle withert — egy **bossbar** mutatja a hátralévő időt. **Halálkor** és **tej** ivásakor megszűnik, viszont relog/restart után is megmarad.

Főzőállványon készül, alapanyaga a **Nether Star**:

{{ tx.table(["Lépés", "Recept", "Eredmény"], [
  ["1.", "Esetlen bájital (Awkward) **+ Nether Star**", "iható főzet — **3:00**"],
  ["2.", "iható főzet **+ Redstone**",                   "meghosszabbított — **8:00**"],
  ["3.", "iható főzet **+ Puskapor**",                   "**Dobható** (Splash) — a drink-idő **75%-a**"],
  ["4.", "iható főzet **+ Sárkánylehelet**",             "**Elnyúló** (Lingering) — a drink-idő **75%-a**"]
]) }}

### Íj enchantok *(bow)*

#### Tri-Shot — Háromlövés *(multishot íjon)*

> *„Egy lövéssel három nyilat lősz ki íjjal — ahogy a számszeríjon a Multishot.”*

- **Max szint:** I
- **Eszközök:** bow
- **Slot:** mainhand
- **Anvil költség:** 4
- **Exclusive set:** `Structure Bow` — nem fér meg az **Infinity**-vel, a vanilla **Power**-ral és a `Blowthrough`-val
- **Hol találod:** Toxic Lair

#### Blowthrough — Átfúró *(piercing íjon)*

> *„Az íjjal kilőtt nyilak több célpontot is áthatolnak — ahogy a Piercing számszeríjon.”*

- **Max szint:** IV
- **Eszközök:** bow
- **Slot:** mainhand
- **Anvil költség:** 1
- **Exclusive set:** `Structure Bow` — nem fér meg az **Infinity**-vel, a vanilla **Power**-ral és a `Tri-Shot`-tal
- **Hol találod:** Toxic Lair

### Számszeríj enchantok *(crossbow)*

#### Might — Hatalom *(crossbow Power)*

> *„A számszeríj-nyíl sebzését növeli — vanilla Power-jellegű, csak crossbow-ra.”*

- **Max szint:** V
- **Eszközök:** crossbow
- **Slot:** mainhand
- **Anvil költség:** 1
- **Exclusive set:** `Might` — ütközik a `Gravity`, `Ghasted`, valamint a vanilla Multishot / Piercing enchantokkal
- **Hol találod:** Lone Citadel

#### Gravity — Gravitáció

> *„A kilőtt nyíl magához vonzza a környező entitásokat.”*

A becsapódás körül szinttől függően **6 / 8 / 10 blokkos** körben húzza be az élőlényeket, blokkokat nem mozgat. Más claimjéről (ahol nem vagy trusted) senkit nem tudsz kihúzni vele.

- **Max szint:** III
- **Eszközök:** crossbow
- **Slot:** mainhand
- **Anvil költség:** 1
- **Exclusive set:** vanilla `#minecraft:exclusive_set/crossbow` + `Might` set
- **Hol találod:** End City / The End-beli struktúrák

#### Ghasted — Megghastolva

> *„A kilőtt nyíl ghast tűzgolyóvá alakul — megnövelt erővel.”*

- **Max szint:** III
- **Eszközök:** crossbow
- **Slot:** mainhand
- **Anvil költség:** 4
- **Hatás:** módosítja a `crossbow_charge_time`-ot is — lassabb töltés. A tűzgolyó robbanása a szintjével nő, de **blokkot nem tör és tüzet nem gyújt**, csak entitásokat sebez.
- **Exclusive set:** `Ghasted` — kizárja a vanilla Multishot / Piercing, a `Might`, valamint az `Aerial's Bane` enchantokat
- **Hol találod:** Sealing Halls (ghasted variáns)

### Páncél enchantok

#### Antidote — Ellenméreg

> *„A mellvért magába szívja a Méreg (Poison) sebzést.”*

- **Max szint:** I
- **Eszközök:** mellvért (chest armor)
- **Slot:** armor
- **Anvil költség:** 8
- **Exclusive set:** vanilla `#minecraft:exclusive_set/armor` — nem fér meg a **Protection**, **Fire / Blast / Projectile Protection** enchantokkal
- **Hol találod:** Toxic Lair

#### Outreach — Hosszú kar

> *„A blokkokat távolabbról is el lehet érni (interakció / bányászás).”*

- **Max szint:** IV
- **Eszközök:** mellvért
- **Slot:** chest
- **Anvil költség:** 3
- **Hatás:** `block_interaction_range` attribútumot növeli — szinten kb. +1 blokk
- **Hol találod:** **Desert Ruins** *(sivatagi rom)* — a templom-, ház-, sír- és kincses ládákban, díszedényekben, a **régészeti lelőhelyeken** (gyanús homok kefélése), illetve a *desert librarian* falusinál

#### Traveler — Vándor

> *„Gyorsabb sprintelés és automatikus blokkra-lépés (step-up).”*

- **Max szint:** III
- **Eszközök:** csizma
- **Slot:** feet
- **Anvil költség:** 8
- **Exclusive set:** `Boots` — **kizárja a Soul Speed-et**
- **Hol találod:** Shrine

#### Curse of Conductivity — Vezetőképesség átka *(ÁTOK)*

> *„Vihar (thunderstorm) idején vonzza rád a villámot.”*

- **Max szint:** I
- **Eszközök:** fém eszközök/páncél (vas, arany, netherite, copper, chainmail; eszközöknél: trident, shield, mace, shears stb.)
- **Slot:** any
- **Anvil költség:** 8
- **Megjegyzés:** bármely slotban hat (kézben és páncélon is), és **átok**, vagyis grindstone-nal nem lekapható
- **Hol találod:** **Witch Villa** *(boszorkány-villa, mocsár)* — a könyvtár (library) ládáiban és díszedényeiben, illetve a *witch librarian* falusinál

### Univerzális enchant *(bármilyen durability-s eszközre)*

#### Photosynthesis — Fotoszintézis

> *„A Nap erejével javítja az eszközt — XP nélkül, csak napsütést kell látnia.”*

- **Max szint:** I
- **Eszközök:** bármi, aminek van durability-je (eszköz, fegyver, páncél)
- **Slot:** any
- **Anvil költség:** 8
- **Exclusive set:** `Longevity` — **kizárja a Mending-et és az Infinity-t**
- **Megjegyzés:** ára `0 / 0` — enchanting table-ből **nem** szerezhető, csak loot útján
- **Hol találod:** **Jungle Ruins** *(dzsungel-rom)* — a fő templom ládáiban és díszedényeiben (suspicious pot), illetve a *jungle librarian* falusi árulja könyvként

### Elytra enchant

#### Wax Wings — Viaszszárny

> *„Az elytra **nem veszít tartósságot, ha lassan vitorlázol** vele.”*

- **Max szint:** I
- **Eszközök:** elytra (kizárólag)
- **Slot:** chest
- **Anvil költség:** 2
- **Exclusive set:** `Elytra` — **nem fér meg az Unbreaking-gel**
- **Hol találod:** End City / End-struktúrák

{{ tx.note("info", "SMP-specifikus megjegyzés",
   "A Topixity SMP-n az elytra csak craftolható (lásd <a href='craftok.html'>Egyedi craftok</a>) — a Wax Wings enchantot viszont továbbra is loot-ból vagy End-struktúrabeli könyvtárostól szerzed.") }}

### Happy Ghast hámja *(harness)*

*Az 1.21.6 frissítésben érkezett Happy Ghast hámjára (`harness`) működő enchantok.*

#### Hydro Veil — Vízhártya

> *„A Happy Ghast tűz- és robbanás-védelmet, valamint gyorsabb gyógyulást kap.”*

- **Max szint:** IV
- **Eszközök:** harness
- **Slot:** body
- **Anvil költség:** 2
- **Hatás:** tűz- és robbanásvédelem, plusz gyógyulás: a Happy Ghast Regeneration-t kap (magasabb szinten gyakrabban). A gyógyulás csak tiszta időben működik, a Netherben nem.
- **Hol találod:** Nether Keep, Sealing Halls

#### Swift Soar — Sebes szárnyalás

> *„Növeli a Happy Ghast repülési sebességét, ha a lovasa sprintel.”*

- **Max szint:** III
- **Eszközök:** harness
- **Slot:** body
- **Anvil költség:** 4
- **Hol találod:** Nether Keep, Nether Port, Sealing Halls

### Mégis hol találom ezeket?

A Dungeons and Taverns új struktúrákat dob a világba, és ezek loot-ládáiba kerülnek az új enchantok. A főbb forrás-struktúrák:

{{ tx.table(["Struktúra", "Biome", "Új enchantok itt"], [
  ["**Toxic Lair**",       "mocsár",       "Antidote, Tri-Shot, Blowthrough"],
  ["**Desert Ruins**",     "sivatag",      "Outreach"],
  ["**Jungle Ruins**",     "dzsungel",     "Photosynthesis"],
  ["**Witch Villa**",      "mocsár",       "Curse of Conductivity"],
  ["**Illager Outpost**",  "overworld",    "Illager's Bane"],
  ["**Pale Residence**",   "pale garden",  "Illager's Bane, Spiteful"],
  ["**Lone Citadel**",     "hideg / hegyi", "Might, Aerial's Bane"],
  ["**Shrine**",           "overworld",    "Traveler"],
  ["**Shrine (Ominous)**", "overworld",    "Spiteful"],
  ["**Creeping Crypt**",   "overworld",    "*(vanilla loot pool)*"],
  ["**Nether Keep**",      "nether",       "Hydro Veil, Swift Soar, Wither Coated"],
  ["**Nether Port**",      "nether",       "Swift Soar"],
  ["**Sealing Halls**",    "nether",       "Hydro Veil, Swift Soar (+ ghasted: Wither Coated, Ghasted)"],
  ["**End-struktúrák**",   "the end",      "Gravity, Wax Wings"]
]) }}

### Struktúra-falusiak enchant-könyvei *(Mester librarian trade)*

A struktúra-loot mellett van egy **kereskedési** megszerzési mód is. A Dungeons and Taverns a struktúráiba **könyvkereskedő (librarian) falusiakat** is telepít, akik a struktúra témájához illő **egyedi enchant-könyvet** árulnak. Ez az ajánlat csak akkor jelenik meg, ha:

- a falusi **Mester (5.) szintre** van felfejlesztve — addig zárolva van, így valódi jutalomként működik;
- a falusi a D&T struktúra **területén belül** van (innen ismeri fel a rendszer a téma típusát).

Ekkor a kereskedési lista **legelső (0.) helyén** megjelenik:

{{ tx.table(["Kapsz", "Ár"], [
  ["1× témába illő **egyedi enchant-könyv** *(véletlen enchant a téma poolból, véletlen szinten)*", "**13–64× Smaragd** *(témánként eltérő)* + **1× Könyv**"]
]) }}

A téma a struktúrához kötődik. A könyvtárosok kínálata **nem mindig egyezik** a láda-loottal:

{{ tx.table(["Struktúra (téma)", "Könyv a Mester könyvtárostól", "Ár (smaragd)"], [
  ["**Nether Port**",                   "Swift Soar",                   "13–24"],
  ["**Witch Villa**",                   "Curse of Conductivity",        "13–24"],
  ["**Vándor (traveler)**",             "Traveler",                     "13–24"],
  ["**Toxic Lair** (mocsár)",           "Antidote",                     "25–36"],
  ["**Desert Ruins**",                  "Outreach",                     "25–36"],
  ["**Jungle Ruins**",                  "Photosynthesis",               "25–36"],
  ["**Pale Residence**",                "Spiteful",                     "25–36"],
  ["**Nether Keep**",                   "Hydro Veil",                   "37–48"],
  ["**Lone Citadel** (havas)",          "Might",                        "37–48"],
  ["**Sculk-struktúra**",               "Tri-Shot, Blowthrough",        "37–48"],
  ["**End-struktúra**",                 "Gravity, Aerial's Bane, Wax Wings", "49–64"],
  ["**Illager-struktúra**",             "Illager's Bane",               "49–64"],
  ["**Sealing Halls**",                 "Aerial's Bane",                "49–64"],
  ["**Piglin Donjon**",                 "Ghasted, Wither Coated",       "49–64"]
]) }}

Egyszerre **1 könyv** szerezhető be, utána a falusi a munkahelyénél frissíti a készletét.

{{ tx.note("info", "Miért működik ez Folián?",
   "Ez a D&T datapack eredeti mechanikája, amely a Folia szerveren önmagában nem működne — a Topixity TxDungeonsFix kompatibilitási réteg állítja helyre. Mivel a könyv enchantja és szintje véletlenszerű, érdemes több ajánlatot is megnézni, mire a kívánt szintet megkapod.") }}

### Technikai *„enchantok”* *(nem játékosnak)*

A datapack ezen felül több **funkcionális** enchantot is regisztrál — ezeket *nem lehet megszerezni*, csak a struktúrák belső mechanikáit szolgálják. Ha mégis bekerülnének az inventory-dba, a datapack automatikusan **Bane of Arthropods**-re cseréli (lásd „How Did That Get There?” advancement):

- `boss_behaviour`, `boss_nether` — boss-mob viselkedés-trigger
- `shulker_boss`, `shulker_miniboss` — shulker boss-mechanika
- `librarian_level_checker`, `tavern_level_checker` — a könyvtáros- és taverna-kereskedők szintjét figyelik
- 9 db `jockey/spawn_*` + 1 konverzió — különleges jockey-spawn (chicken / zombie / skeleton / stray / bogged / camel-husk / hoglin / ravager / zautilus, + drowned-into-jockey)

### Vanilla-eltérések, amikre figyelj

1. **Az íjon is van Tri-Shot és Blowthrough**, ami eddig csak crossbow-on volt. Vigyázz: ezek **nem férnek meg az Infinity-vel és a Power-rel**.
2. **A Wither Coated kiváltja a Fire Aspect-et** — egy fegyveren nem lehet egyszerre. Tűzgyújtás helyett wither sebzés.
3. **Az Aerial's Bane konflikál a Sharpness / Smite / Bane of Arthropods / Power / Might enchantokkal** (`Powah` exclusive set). Vagy az egyik, vagy a másik.
4. **A Traveler kiváltja a Soul Speed-et** — egy csizmán nem lehet egyszerre.
5. **A Photosynthesis konflikál a Mending és Infinity enchantokkal** (`Longevity` exclusive set).
6. **A Wax Wings nem fér meg az Unbreaking-gel** — egy elytrán vagy az egyik, vagy a másik.

## Incendium — egyedi mágikus tárgyak

> *Az Incendium **nem regisztrál saját enchantokat** vanilla-szabványú módon* — nincs anvilra rakható „Incendium-enchant". Ehelyett **teljesen egyedi, mcfunction-vezérelt tárgyakat** ad, amelyek varázslatos képességekkel rendelkeznek. Ezek a Nether új struktúráiban (Castle, Pipeline, Sanctum, Reactor) loot-ként, vagy boss-drop-okból craftolhatóak.
>
> Mivel ezek **nem enchantok**, anvilon nem kombinálhatóak, nem cserélhetőek át más tárgyra, és nem jelennek meg az enchanted book GUI-ban. **Maguk az itemek hordozzák a képességeket** (custom_data + custom_model_data jelöléssel).

### Infernal Wings — Pokoli szárnyak

> *„A Hovering Inferno boss pajzsainak maradványaiból kovácsolt, páncélos szárnyak."*

- **Alap:** elytra + **Infernal Feather**, Smithing Table-ben
- **Az Infernal Feather forrása:** a **Hovering Inferno** boss megöléséért járó jutalom (Inferno struktúra, infernal dunes biome)
- **Achievement:** *Forged in Flames* — *„Use the Infernal Feather to upgrade your elytra in a Smithing Table"*
- **Hatás:** páncélos elytra: **+3 páncél**, **+1 páncél-szívósság**, cserébe **5%-kal lassabban** mozogsz
- **Hol találod:** Inferno boss-fight Nether-i homokdűnék biome-jában

### Ragnarok — Ítéletnyíl

> *„Villám-szerű energia-sugarat lövő egyedi íj — közvetlen energialánc-támadással."*

- **Alap:** custom íj (`bow` + `custom_model_data` jelöléssel, `incendium:ragnarok` custom_data)
- **Mechanika:** villám-sugár (ray) effekt, többszörös elágazó villámlással (`lightning/branch`, `lightning/hit_entity_chain` mcfunction-okkal), hit_entity-re ráadásként láncreakciót indít
- **Cooldown:** unstable mechanika — minden lövés után „unstable" állapotba kerül, ami fail-elhet (`fail.mcfunction`)
- **Hol találod:** ritka Nether loot (Castle / Sanctum bossroom)

### Trailblazer — Tűznyíl

> *„Másik egyedi íj — útvonalat hagyó, sebző lövésekkel."*

- **Alap:** custom íj (`bow` + `custom_model_data` jelöléssel, `incendium:trailblazer` custom_data)
- **Mechanika:** custom shot-funkciókkal, a Ragnarok-hoz hasonló mcfunction-struktúrával működik, de más viselkedéssel
- **Hol találod:** Nether loot, Castle / Pipeline területek

### Sentry's Wrath — Őr haragja

> *„Turns spectral arrows into a slow, powerful attack. Beware the cooldown."*

- **Alap:** egyedi **számszeríj** — **Mending** + **Piercing VI** enchanttal érkezik
- **Hatás:** a spektrális nyilakat lassú, de erős támadássá alakítja — utána cooldown jön
- **Üllőn nem javítható / nem bővíthető** (az ára túl magas, „Too Expensive”)
- **Achievementek:**
  - *Ceci n'est pas un blaze* — extinguish a Pipeline Sentry *(megöld egy Sentry-t)*
  - *UNLIMITED POWER!!!* — get hit by a Sentry's lightning attack
- **Hol találod:** Pipeline struktúra, Sentry boss megölésével

### Scout's Battle Helm — Felderítő harci sisak

> *„Mozgékony, jól pajzsolt egyedi sisak — gyorsabb mozgás + extra védelem."*

- **Alap:** egyedi **netherite sisak** (smaragd *sentry* díszítéssel)
- **Attribute-ok:**
  - `knockback_resistance` **+0.1**
  - `armor` **+3**
  - `armor_toughness` **+3**
  - `movement_speed` — **score-vezérelt szorzó** (`$speed` × 0.04, multiplied_base)
- **Hol találod:** Nether struktúra loot (Castle, Pipeline)

### További Incendium-tárgyak

Az Incendium ezeken kívül még sok egyedi tárgyat ad (Nether-loot, bossok):

{{ tx.table(["Tárgy", "Mi ez?"], [
  ["**Firestorm**, **Holy Wrath**, **Multiplex**", "Egyedi számszeríjak: villám-, tűzgolyó-spirál, illetve közeli tűznyíl-sorozat."],
  ["**Blazing Hatchet**, **Chilling Blade**, **Withersbane**", "Egyedi fejsze és kardok (tüzes, fagyasztó, Nether-ellenes)."],
  ["**Daybreaker**", "Netherite kard — mob ölésekor néha aranyat dob."],
  ["**Scarlet Dagger**, **Greatsword of Sacrifice**", "Életszívó fegyverek (az áldozaté, illetve a sajátodé)."],
  ["**Warping Witherblade**", "Netherite kard. A szerveren nerfelve: <strong>+2 sebzés</strong>, cserébe 20%-kal lassabb mozgás kézben."],
  ["**Voltaic Trident**", "Loyalty-s szigony, +3–4 extra sebzéssel."],
  ["**Necrotic / Prismatic / Radiation Shield**", "Pajzsok, amik blokkoláskor visszaütnek (robbanás, fénycsapás, sugárzás)."],
  ["**Hefty Pickaxe**", "Nether-bányászatra kihegyezett netherite csákány."],
  ["**Hazmat** páncél", "Bőrpáncél-szett a Toxic Heap sugárzása ellen."],
  ["**Torch of Lunacy**", "Lélekfáklya — ha nálad van, megvakítja a közeli sivatagi blaze-eket."],
  ["**Scroll of Returning**", "Térkép, ami visszavisz az Overworldbe."],
  ["**Suspicious Brew**", "Bájital: Lassúság, Hányinger, Ellenállás II és <strong>Erő III</strong> (a szerveren IV-ről csökkentve)."],
  ["**Elixir of Undying**, **Miner's Ale**, **Death potion** stb.", "Egyedi bájitalok, változó hatással."]
]) }}

### Az Incendium-tárgyak korlátai

Mivel ezek **datapack-vezérelt egyedi tárgyak**, az alábbi figyelmeztetésekre érdemes odafigyelni:

1. **Anvilon nem kombinálhatóak** más enchantokkal vagy könyvekkel — a custom_data jelölés elveszhet, és az item visszaesik vanilla viselkedésre.
2. **Inventory-átadás máskor (auction, kraft) általában OK** — a custom_data PDC megmarad, de bizonyos plugin-műveletek (item-clean, dupe-check) ronthatják.
3. **Resource pack** ezeket az itemeket egyedi textúrával jeleníti meg — ha valaki kikapcsolja a server resource pack-et, a Ragnarok és Trailblazer egyszerű íjnak fog tűnni (a mechanikák azonban működnek).

> *Ha nem találod ezeket: az **Infernal Dunes** Nether-biome-ban érdemes keresni, az új Castle / Pipeline / Sanctum / Reactor struktúrákban. Az [SMP — Nehezítések és világgenerálás](nehezitesek.md) oldal bemutatja a Nether-struktúrákat és loot kategóriákat.*

