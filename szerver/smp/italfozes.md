{% import "/_lib/tx.md" as tx %}

# Italfőzés

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "Brewery"],
  ["",      "23 recept"]
]) }}

<p class="tx-lead">A Topixity SMP-n teljes értékű <strong>italfőzési rendszer</strong> működik: üstben főzhetsz alapanyagokat, párolhatsz desztilláló-állványon, és érlelheted a hordódban — ahogy az igazi pálinkás, sörös, vagy borász.</p>

A jól elkészített italok **íz- és minőség-szintet kapnak** (1–5 csillag), a rosszul elkészítettek pedig "tönkrement főzet" lesznek. A magas alkoholtartalmú italok hatása a játékosra: **botorkálás, látáshiba, torz chat**, és extrém esetben **kiütés**.

Az összes recept lent, a **Receptek** szakaszban van.

## 1. A főzés folyamata

Egy ital elkészítése **4 lépéses**:

### 1. lépés — Üstben főzés (Cauldron)

{{ tx.steps([
  ["Üst és víz",     "Helyezz le egy <strong>üstöt</strong> (cauldron) és tölts bele <strong>vizet</strong>."],
  ["Tűz alá",        "Alá rakj <strong>tűz / égő blokkot</strong> (campfire, soul campfire, magma block, vagy lit furnace)."],
  ["Forralás",       "Várd meg, hogy a víz <strong>felforrjon</strong> (kis részecskék jelennek meg fölötte)."],
  ["Hozzávalók",     "Dobd bele a recept hozzávalóit (pl. búza, alma, sárgarépa, cukornád, stb. — receptenként más)."],
  ["Főzési idő",     "Várj a <strong>megfelelő főzési ideig</strong> (perc) — ha túl sokáig vagy túl rövid ideig főzöd, a minőség romlik."],
  ["Palackozás",     "Üveggel kattints az üstre — kapsz egy <strong>alapfőzetet</strong> (basic brew)."]
]) }}

{{ tx.note("tipp", "Időzítés",
   "Az üst fölötti <strong>részecskék színe változik</strong> a főzési idővel — ez segít időzíteni.") }}

### 2. lépés — Desztilláció *(nem minden italhoz kell)*

- Egy **brewing stand**-en, **glowstone porral** desztillálhatod a főzetet.
- A receptek táblázatában a **Desztill.** oszlop mondja meg, **hányszor** kell végigfuttatni (pl. 3× a Darkbeerhez).
- Ha kihagyod / túl sokszor csinálod, a minőség romlik.
- A **Beer, Wheatbeer, Red Wine, Mead** **nem igényel** desztillációt — a Darkbeer viszont igen.

### 3. lépés — Hordóérlelés *(nem minden italhoz kell)*

- A **hordó típusa** (fafajta) számít: oak, birch, jungle, spruce, acacia, dark oak, crimson, warped, mangrove, cherry, bamboo, pale oak. Ahol a recept nem ír fát, ott **bármilyen** jó.
- Az **érlelési idő** "években" van megadva — **1 év = 20 perc** (valós idő).
- Vanilla **hordóban (barrel)** is érlelhetsz, de abban egyszerre legfeljebb **6** ital fér el.
- A rossz fafajtában érlelt ital **rosszabb minőségű**.
- Egyes italok (pl. **whiskey**, **rum**, **wine**, **mead**) sokat profitálnak az érlelésből.

### 4. lépés — Lezárás (Sealing Table)

- A kész italt **lezárhatod** a **Sealing Table**-ön, így megőrzi a minőségét hosszú távon, és tisztábban átadható másoknak.
- A Sealing Table a szerveren egy **füstölő (smoker)** kinézetű, craftolható blokk.

## 2. Receptek

A szerveren **23 recept** van. Az **Érlelés** oszlopban a hordó fája áll („bármilyen” = mindegy, milyen fa). Az **Alk.** a jó minőségű ital alkoholtartalma, a **Neh.** a nehézség (1–10).

### Sörök, borok, mézsörök

{{ tx.table(["Ital", "Hozzávaló", "Főzés", "Desztill.", "Érlelés", "Alk.", "Neh."], [
  ["**Wheatbeer**",   "3× búza",                              "8 perc", "–",  "2 év, nyír (birch)", "5",  "1"],
  ["**Beer**",        "6× búza",                              "8 perc", "–",  "3 év, bármilyen",    "6",  "1"],
  ["**Darkbeer**",    "6× búza",                              "8 perc", "3×", "–",                  "7",  "2"],
  ["**Red Wine**",    "5× édes bogyó",                        "5 perc", "–",  "20 év, bármilyen",   "8",  "4"],
  ["**Mead**",        "6× cukornád",                          "3 perc", "–",  "4 év, tölgy (oak)",  "9",  "2"],
  ["**Apple Mead**",  "6× cukornád + 2× alma",                "4 perc", "–",  "4 év, tölgy (oak)",  "11", "4"],
  ["**Apple Cider**", "14× alma",                             "7 perc", "–",  "3 év, bármilyen",    "7",  "4"],
  ["**Eggnog**",      "5× tojás + 2× cukor + 1× tejesvödör",  "2 perc", "–",  "3 év, bármilyen",    "10", "4"]
]) }}

### Erős párlatok

{{ tx.table(["Ital", "Hozzávaló", "Főzés", "Desztill.", "Érlelés", "Alk.", "Neh."], [
  ["**Whiskey**",        "10× búza",                                       "10 perc", "2×", "18 év, luc (spruce)", "26", "7"],
  ["**Fire Whiskey**",   "10× búza + 2× blaze por",                        "12 perc", "3×", "18 év, luc (spruce)", "28", "7"],
  ["**Rum**",            "18× cukornád",                                   "6 perc",  "2×", "14 év, tölgy (oak)",  "30", "6"],
  ["**Vodka**",          "10× krumpli",                                    "15 perc", "3×", "–",                   "20", "4"],
  ["**Golden Vodka**",   "10× krumpli + 2× aranyrög",                      "18 perc", "3×", "–",                   "20", "6"],
  ["**Mushroom Vodka**", "10× krumpli + 3× piros gomba + 3× barna gomba",  "18 perc", "5×", "–",                   "18", "7"],
  ["**Gin**",            "9× búza + 6× kék virág + 1× alma",               "6 perc",  "2×", "–",                   "20", "6"],
  ["**Tequila**",        "8× kaktusz",                                     "15 perc", "2×", "12 év, nyír (birch)", "20", "5"],
  ["**Absinthe**",       "15× fű (short grass)",                           "3 perc",  "6×", "–",                   "42", "8"],
  ["**Green Absinthe**", "17× fű + 2× mérgező krumpli",                    "5 perc",  "6×", "–",                   "46", "9"]
]) }}

### Alkoholmentes italok

{{ tx.table(["Ital", "Hozzávaló", "Főzés", "Megjegyzés"], [
  ["**Potato Soup**",   "5× krumpli + 3× fű",                    "3 perc", "Leves."],
  ["**Coffee**",        "12× kakaóbab + 2× tejesvödör",          "2 perc", "**Csökkenti** a részegséget."],
  ["**Iced Coffee**",   "8× süti + 4× hógolyó + 1× tejesvödör",  "1 perc", "**Erősebben** csökkenti a részegséget."],
  ["**Hot Chocolate**", "3× süti",                               "2 perc", "Forró csoki."]
]) }}

{{ tx.note("info", "Apple Liquor",
   "Az Apple Liquor (Calvados) a szerveren nem készíthető el: a receptje alapkőt (bedrock) is kér.") }}

## 3. Részegség (Drunkenness)

Az alkoholos italok hatása a játékosra:

{{ tx.table(["Részegség szint", "Hatás"], [
  ["Alacsony", "Enyhe szédülés, kis stumble."],
  ["Közepes",  "Erős botorkálás, látótér-effektek."],
  ["Magas",    "Erős botorkálás, a chat-üzeneteid **eltorzulnak**. *(Hányás a szerveren nincs.)*"],
  ["Extrém",   "**Kiütés** — ha nagyon részegen lépsz ki, előfordulhat, hogy egy ideig **nem tudsz visszalépni**. Ha részegen lépsz vissza, a **`/home`-odon** ébredsz."]
]) }}

### Részegség csökkentése (drainItems)

A részegségedet **fogyasztással** csökkentheted:

{{ tx.table(["Tárgy", "Csökkentés"], [
  ["**Kenyér** (bread)",         "-4"],
  ["**Tej veder** (milk bucket)", "-2"]
]) }}

## 4. Parancsok

A játékos számára egyetlen parancs van:

{{ tx.cmdtable([
  ["/recipes", "A Brewery angol wikijének két oldalára linkel: használati útmutató és recept-lista."]
]) }}

{{ tx.note("figyelem", "A Brewery wiki receptjei eltérhetnek",
   "A szerver receptjei nem mind egyeznek a Brewery wikiével (például a Darkbeer itt desztillált, nem érlelt). A szerveren a fenti táblázat érvényes.") }}

A `/recipes` által kiadott linkek:

- [Brewery — Usage](https://github.com/DieReicheErethons/Brewery/wiki/Usage) — főzés és érlelés részletes mechanikái
- [Brewery — Recipes](https://github.com/DieReicheErethons/Brewery/wiki/Recipes) — összes recept hozzávalóstul, paraméterekkel

## 5. Tippek

- **A nehéz italok** (Vodka, Whiskey, Gin) magasabb minőségűek, de **többszörös desztillációt és pontos időzítést** igényelnek — gyakorold a könnyű recepteken.
- A **fafajta** és az **érlelési idő** sokat számít — mielőtt 20 percet várnál, ellenőrizd, hogy jó hordóba dobtad-e.
- A **kiütés** elkerüléséhez tarts magadnál **kenyeret, tejet vagy kávét** — gyors detox.
- Az italokon mindig látszik a **minőség** (csillagok), így rögtön tudod, mennyire sikerült.

