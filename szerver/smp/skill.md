{% import "/_lib/tx.md" as tx %}

# Skillrendszer

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "11 skill"],
  ["",      "Max szint 100"]
]) }}

<p class="tx-lead">A Topixity-n a mindennapi tevékenységeidért — <strong>bányászásért, építésért, harcért, halászatért</strong> és társaiért — <strong>tapasztalati pontokat (XP)</strong> kapsz, és szintet lépsz.</p>

A magasabb szint passzívan növeli a statisztikáidat (élet, sebzés, szerencse, stb.), és **különleges aktív képességeket** (Mana ability) is feloldhatsz.

A jelenlegi szintedet és XP-d a `/skills` menüben láthatod.

## 1. A Skillek

{{ tx.table(["Skill", "Mit csinál", "Hogyan szerzel XP-t"], [
  ["**Bányászás** *(Mining)*",      "Erősebb bányászat, ritkább ércdrop.",              "Kő, érc bányászása."],
  ["**Erdőjárás** *(Foraging)*",    "Fa-bónuszok, dupla fa esélye.",                    "Fa kivágás, leveles blokkok."],
  ["**Földművelés** *(Farming)*",   "Bónusz termés, gyorsabb növekedés.",               "Növények ültetése, betakarítása."],
  ["**Ásás** *(Excavation)*",       "Föld, homok, sóder bónuszok.",                     "Ásás lapáttal."],
  ["**Horgászás** *(Fishing)*",     "Ritkább zsákmány, kincses ládák.",                 "Horgászás."],
  ["**Íjászat** *(Archery)*",       "Több sebzés, nyíl-visszanyerés.",                  "Íj és számszeríj használat."],
  ["**Védekezés** *(Defense)*",     "Csökkentett bejövő sebzés.",                       "Sebzés elszenvedése."],
  ["**Harc** *(Fighting)*",         "Erősebb közelharci sebzés.",                       "Közelharci fegyverek."],
  ["**Mozgékonyság** *(Agility)*",  "Csökkentett esési sebzés, futás-bónuszok.",        "Esés, parkour."],
  ["**Alkímia** *(Alchemy)*",       "Erősebb és hosszabb bájitalok.",                   "Bájital készítés főzőállványon."],
  ["**Varázslás** *(Enchanting)*",  "Jobb varázs eredmények, olcsóbb üllő.",            "Tárgy enchant és üllő használat."]
]) }}

Minden skill maximum szintje **100**.

<p align="center"><img src="assets/skill_gui.png" alt="Skillek menü" width="500"></p>

## 2. Statisztikák (Stats)

A skillszintek passzívan növelik az alapstatisztikáidat. Ezeket a `/stats` parancs mutatja meg részletesen.

{{ tx.table(["Statisztika", "Hatása"], [
  ["**Élet** *(Health)*",            "Növeli a maximális életerőpontok számát (több szív)."],
  ["**Erő** *(Strength)*",           "Növeli a támadási sebzést különböző fegyverekkel."],
  ["**Keménység** *(Toughness)*",    "Csökkenti az ellenséges támadásokból kapott sebzést."],
  ["**Regeneráció** *(Regeneration)*", "Gyorsítja az élet és a Mana visszatöltődését."],
  ["**Szerencse** *(Luck)*",         "Növeli a ritka tárgyak és extra dropok esélyét gyűjtögető skilleknél."],
  ["**Bölcsesség** *(Wisdom)*",      "Növeli a max manát és a tapasztalatszerzést, csökkenti az üllő költséget."]
]) }}

## 3. Mana és Aktív Képességek

A **Mana** egy folyamatosan újratöltődő erőforrás (az Action Bar-on jelenik meg), amellyel speciális, aktív képességeket (**Mana Abilities**) tudsz elsütni. Egy képesség a hozzá tartozó skill **6. szintjén** oldódik fel. Az alábbi **hét** képesség érhető el.

### Használat menete

{{ tx.steps([
  ["Élesítés",   "Vedd a kezedbe a megfelelő szerszámot, és kattints <strong>jobb egérgombbal a levegőbe</strong>."],
  ["Aktiválás",  "Végezd el a hozzá tartozó cselekvést (pl. üss ki egy blokkot) — a képesség elsül és Mana-t fogyaszt."]
]) }}

### Aktív Mana Képességek

{{ tx.table(["Képesség", "Skill", "Hatás"], [
  ["**Fadöntő** *(Treecapitator)*",     "Erdőjárás",   "Egyetlen rönk kiütésével a teljes fa kidől, a levelek elpusztulnak."],
  ["**Gyors Bányászás** *(Speed Mine)*", "Bányászás",  "Rövid ideig tartó, rendkívül gyors bányászat (Haste)."],
  ["**Újratelepítés** *(Replenish)*",   "Földművelés", "Aratás pillanatában automatikusan újraveti a magokat a területen."],
  ["**Tereprendezés** *(Terraform)*",   "Ásás",        "Egyetlen ütéssel egy nagyobb területet ás ki egyszerre."],
  ["**Éles Horog** *(Sharp Hook)*",     "Horgászás",   "A kifogott entitásnak/halnak extra sebzést okoz."],
  ["**Töltött Lövés** *(Charged Shot)*", "Íjászat",    "Aktiválás után a következő lövés bónusz sebzést okoz."],
  ["**Abszorpció** *(Absorption)*",     "Védekezés",   "Aktiválás után rövid ideig extra abszorpció-páncél."]
]) }}

{{ tx.note("info", "A Harc skillnek nincs aktív képessége",
   "A Villámpenge (Lightning Blade) a szerveren ki van kapcsolva.") }}

## 4. Parancsok

{{ tx.cmdtable([
  ["/skills", "Megnyitja a fő menüt — skill-szintek, XP, unlock-olt képességek áttekintése. Rövidítése: `/sk`."],
  ["/stats",  "Részletes lista az aktuális statisztikáidról."],
  ["/skilltop [skill]", "Toplista — skill nélkül az összesített, skill-lel az adott skill legjobbjai."]
]) }}

<!-- KIHAGYVA 2026-09-02 (user-döntés): /skillrank.
     Az AuraSkills tudja (messages_hu.yml → commands.rank: "#{rank} / {total}"),
     de a PROD SMP CommandWhitelistjében NINCS benne — sem `skillrank` root
     parancsként, sem `skill rank` alparancsként (a `skill` alatt csak help,
     toggle, claimitems és lang engedélyezett). Sima játékosnál tehát
     "Ismeretlen parancs." lenne. Ha egyszer bekerül a whitelistbe, ide
     felvehető. -->

A menüben láthatod a jelenlegi XP-d, a következő szinthez szükséges XP-t, és az adott skillhez tartozó passzív + aktív képességeket.

## 5. PvP-balance értékek

A Topixity SMP-n a passzív stat bonusok **PvP-balansz miatt nerfeltek** — ezzel előzve meg hogy a max szintes játékosok kettő-három csapással levertenek bárkit.

### Élet (HP)

Az **Élet** stat minden pontja a szerveren **1 HP**-t ad (vanilla AuraSkills-arány). Fix szív-plafon nincs beállítva.

<!-- AUDIT 2026-12-01: AuraSkills stats.yml auraskills/health -> auraskills/hp modifier: 1 (nem 0.405);
     config.yml auraskills/hp health_scaling: false, így a hearts-táblázat (20 szív) nem él.
     A valós max HP-t játékban kell lemérni (max skill-szintű fiókon). -->

### Egyéb nerfek (per skill-stat-point)

{{ tx.table(["Stat → Trait", "Régi modifier", "Új modifier", "Hatás"], [
  ["Erő → Sebzés",                 "0.4",  "**0.05**",   "8× kevesebb extra sebzés"],
  ["Keménység → DMG csökkentés",   "0.3",  "**0.05**",   "6× kevesebb dmg-csökkentés"],
  ["Regen → Telítettség",          "0.02", "**0.0015**", "~13× kevesebb"],
  ["Regen → Éhség",                "0.02", "**0.002**",  "10× kevesebb"],
  ["Regen → Mana",                 "0.02", "**0.003**",  "~6.7× kevesebb"],
  ["**Krit esély**",               "1.0",  "**0.1**",    "**10× kevesebb krit-chance**"],
  ["**Krit sebzés**",              "1.0",  "**0.1**",    "**10× kevesebb krit-damage**"],
  ["**Sebesség**",                 "1.0",  "**0.2**",    "**5× kevesebb mozgás-bónusz**"],
  ["Sebesség max",                 "300",  "**100**",    "felső sapka 1/3-ára"],
  ["Szerencse (5×)",               "0.5",  "**0.3**",    "1.7× kevesebb gyűjtögetésnél"],
  ["Bölcsesség / XP-bónusz",       "0.4",  "**0.3**",    "enyhe"],
  ["Bölcsesség / Üllő-kedvezmény", "0.1",  "**0.08**",   "enyhe"],
  ["Bölcsesség / Max mana",        "2.0",  "**1.5**",    "enyhe"],
  ["Mana regen base",              "0.1",  "**0.2**",    "**2× nagyobb kezdő mana-regen** ↑"],
  ["Max mana base",                "20",   "**25**",     "**+5 kezdő mana** ↑"]
]) }}

### Mit jelent ez a PvP-ben?

- **Max szint sem ad "isten-státuszt"** — egy max-skill player kb. 2× erősebb mint egy újonnan érkező, nem 10×.
- **Krit-spam és gyorsasággal való rohanás** nehezebb — a krit / sebesség 10× / 5× nerfelve.
- **Tank-build kevésbé működik** — a sebzés-csökkentés 6× kevesebb.
- **Mana-rendszer enyhén buffolt** — a kezdő mana-regen + max mana magasabb, így az aktív Mana abilityk gyakrabban használhatók.

## 6. Tippek

- A **magas szintű skillek erős bónuszokat adnak** — érdemes szakosodni egy-két skillre, nem szétosztani az időt mindre egyenletesen.
- A **Bölcsesség** stat növeli a tapasztalatszerzést — ha XP-t farmolsz, érdemes Bölcsesség-fókuszú felszerelést / skillt tartani.
- A Mana ability-k nem azonnal töltődnek vissza — figyeld az Action Bar-t mielőtt aktiválod.

<!-- TISZTÁZANDÓ: az 5. szakasz nerf-táblája szerint a Szerencse modifier 0.5 → 0.3, ami „1.7× kevesebb"; a sor címkéjében szereplő „(5×)" jelentése nincs magyarázva a forrásban. -->
