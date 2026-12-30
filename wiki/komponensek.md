{% import "/_lib/tx.md" as tx %}

# Komponensek

<p class="tx-lead">Minden újrahasznosítható elem egy helyen, a hozzá tartozó hívással. Szerkesztéskor innen másolj — ez a lap a hivatkozási minta.</p>

{{ tx.note("info", "Ez a lap nem publikus", "Szándékosan nincs benne a <code>SUMMARY.md</code>-ben, ezért a HonKit nem is építi: <strong>csak a forrásban létezik</strong>, a wikin nem érhető el. Szerkesztőknek szól, nem játékosoknak. Ebből következik, hogy a lenti példák <strong>nincsenek kirenderelve</strong> — a hívások helyesek, de a megjelenést csak egy tényleges oldalon látod.") }}

{{ tx.note("info", "Hogyan használd", "Az oldal tetejére egy sor kell, saját sorban, a H1 előtt. Utána bármelyik makró hívható.") }}

```
{% raw %}{% import "/_lib/tx.md" as tx %}{% endraw %}
```

## ARANYSZABÁLY: staff-parancs nem kerül a wikibe

**Ha egy parancshoz staff-jog kell, nem írjuk le** — se példaként, se „csak
staffnak" jelöléssel. A wiki játékosoknak szól: amit úgysem tud használni, az
csak zaj, és arra bátorít, hogy staff-funkciókat próbálgasson.

**Mielőtt beírsz egy parancsot**, nézd meg a szerver
`plugins/CommandWhitelist/config.yml`-jében, melyik **csoportban** van:

{{ tx.table(["Csoport", "Mehet a wikibe?"], [
  ["`default`",                "**Igen** — ezt mindenki használhatja"],
  ["rang-csoport *(pl. `pvp`)*", "**Igen**, rang-jelölés nélkül *(keszajo, 2026-12-26: „Golden rangtól” jellegű címke nincs a wikin; hogy melyik rang mit ad, azt a Center és a Rangok oldalak mutatják)*"],
  ["`helper` · `moderator`",   "**NEM** — ez staff"],
  ["sehol nem szerepel",       "**NEM** — a játékosnak *„Ismeretlen parancs.”* a válasz"]
]) }}

Három helyet kell megnézni, mert egy parancs attól még nem elérhető, hogy a
plugin ismeri: a **PROD proxy**, a **PROD SMP** és a **PROD PVP** whitelistje.

Ha egy parancs emiatt kimarad, **hagyj a helyén HTML-kommentet** az indoklással
és a méréssel — így fél év múlva sem teszi vissza valaki tévedésből. Eddig így
maradt ki: `/report`, `/skillrank`, `/fly`, `/stat`, `/goldenhead`.

## Szabályok, amiket be kell tartani

Ezek nem stílus-preferenciák — mindegyik mögött egy build-hiba van, amibe már belefutottunk.

1. **Az import saját sorban álljon**, `{% raw %}{%-{% endraw %}` trimmelés nélkül. Trimmeléssel összeragasztja a körülötte lévő címsorokat.
2. **A komment-tag `{% raw %}{### ###}{% endraw %}`**, nem a Nunjucks-alapértelmezett. A HonKit felülírja.
3. **Csak blokk-szintű makró van.** Sor-szintű (egyetlen táblasort adó) makró elrontja a whitespace-t és széttöri a markdown-táblát.
4. **Nyers HTML blokkon belül nincs markdown-feldolgozás.** A `markdown="1"` attribútum itt nem működik. Ezért a tábla-makrók wrapper nélkül adnak markdownt.
5. **Táblacellában** a `|` jel **mindig új oszlopot nyit**, még backtick vagy `<code>` közt is, a `\|` pedig **nem segít** (a Nunjucks-sztring eldobja a backslasht, a HonKit pedig kódon belül nem is veszi figyelembe). Írd `&#124;`-ként, a sortörés `<br>`. Ha a **parancs** nevében van `|` (pl. `/rktop <kill|streak>`), ne a `tx.cmdtable`-t használd — az backtickbe teszi az első oszlopot —, hanem a `tx.table`-t, a parancs `<code>`-ban, `&#124;`-lel és `&lt;`/`&gt;`-tel (lásd lent). Enélkül a tábla szétesik, és mobilon a cellák kilógnak.
6. **A `{% raw %}{{{% endraw %}` és `{% raw %}{%{% endraw %}` foglalt szintaxis** minden `.md`-ben. Ha literálisan kell, tedd `{{ "{% raw %}" }}` … `{{ "{% endraw %}" }}` blokkba — ez az oldal is azt csinálja. **Egymásba ágyazni nem lehet:** a raw-blokk az első záró tagnél véget ér, onnantól az egész oldal elcsúszik. Ha magát a raw-tagot akarod kiírni, `{{ "…" }}` string-kifejezést használj, ahogy ez a pont is.
7. **A `tx.cards` nyers HTML-t ad ki**, és a HonKit csak a markdown-linkeket írja át `.md` → `.html`-re. A kártyáknál ezért **`.html` kiterjesztést** kell megadni.

## Callout — `tx.note`

Négy típus. A szín és az ikon a típusból jön, nem kézzel. Az emojit hagyd el: a típus jelöli a súlyt.

{{ tx.note("info", "Info", "Semleges kiegészítés a szöveghez — háttér, pontosítás, hivatkozás.") }}
{{ tx.note("tipp", "Tipp", "Gyorsítás vagy trükk, ami nem kötelező a megértéshez.") }}
{{ tx.note("figyelem", "Figyelem", "Könnyű elrontani, és van következménye. Ezt olvassa el.") }}
{{ tx.note("veszely", "Veszély", "Visszafordíthatatlan, pénzbe kerül, vagy büntetés jár érte.") }}

```
{% raw %}{{ tx.note("figyelem", "Slotok száma rangfüggő",
   "Alapból 3 saját kit fér el, PVP rangnál 7.") }}{% endraw %}
```

## Parancstábla — `tx.cmdtable`

A wiki fő adattípusa. A parancsot **backtick nélkül** add meg, a makró teszi rá. Keskeny kijelzőn a tábla vízszintesen görgethető, nem tördeli szét a parancsokat.

{{ tx.note("figyelem", "A parancsban nem lehet <code>|</code>", "A makró backtickbe teszi az első oszlopot, ott pedig a <code>|</code> új cellát nyit, és a <code>\\|</code> sem véd. Ha a parancs nevében van <code>|</code> (pl. <code>/rkspeed [on|off]</code>), használd a <code>tx.table</code>-t, az első oszlopban <code>&lt;code&gt;/rkspeed [on&amp;#124;off]&lt;/code&gt;</code> formával — a <code>&lt;</code> és <code>&gt;</code> jelet is írd át <code>&amp;lt;</code> / <code>&amp;gt;</code>-ra.") }}

{{ tx.cmdtable([
  ["/sethome", "Beállítja a jelenlegi helyedet otthonként."],
  ["/home",    "Visszateleportál az otthonodhoz *(5 percenként)*."],
  ["/spawn",   "Elteleportál a spawnra."]
]) }}

```
{% raw %}{{ tx.cmdtable([
  ["/sethome", "Beállítja a jelenlegi helyedet otthonként."],
  ["/home",    "Visszateleportál az otthonodhoz *(5 percenként)*."]
]) }}{% endraw %}
```

Más fejléc kell? Második paraméterként add meg:

```
{% raw %}{{ tx.cmdtable(sorok, ["Parancs", "Mit ad"]) }}{% endraw %}
```

## Általános tábla — `tx.table`

Két-négy oszlopos, egyszerű táblához. Ha a cellában kép vagy sok inline HTML van, **ne ezt használd** — írd ki nyers markdown-táblaként.

{{ tx.table(["Kategória", "Kitek"], [
  ["Klasszikus harci", "UHC, Sword, Bow, Mace"],
  ["Pot-PvP",          "Dia-Pot, Netherite-Pot"]
]) }}

```
{% raw %}{{ tx.table(["Kategória", "Kitek"], [
  ["Klasszikus harci", "UHC, Sword, Bow, Mace"],
  ["Pot-PvP",          "Dia-Pot, Netherite-Pot"]
]) }}{% endraw %}
```

## Kártyarács — `tx.cards`

Nyitóoldalak fő navigációja. **Ne tedd funkció-oldalra** — ott a szöveg a navigáció. Mobilon egy oszlopba tördel.

{{ tx.cards([
  ["Rendszer", "Klán",    "../szerver/smp/klan.html",    "Klán-létrehozás, bank, chat, szövetség és rivális."],
  ["Alapok",   "Levédés", "../szerver/smp/levedes.html", "Chunk-alapú területvédelem és a Lands rendszer."]
]) }}

```
{% raw %}{{ tx.cards([
  ["Rendszer", "Klán",    "klan.html",    "Bank, chat, szövetség és rivális."],
  ["Alapok",   "Levédés", "levedes.html", "Chunk-alapú birtokok."]
]) }}{% endraw %}
```

## Lépéssor — `tx.steps`

**Csak akkor**, ha a sorrend tényleg számít: folyamat, beállítás, lépésenkénti útmutató. Kapcsolódó, de sorrend nélküli dolgokra a kártyarács vagy a sima lista való.

{{ tx.steps([
  ["Írd be: /tparent", "2500$ levonódik az egyenlegedből."],
  ["Használd 24 órán át", "Ezután a /tpa és /tpahere elérhető lesz."],
  ["Lejárat után újítsd meg", "Aktív bérlés mellett a parancs nem hosszabbít és nem von le pénzt."]
]) }}

```
{% raw %}{{ tx.steps([
  ["Írd be: /tparent", "2500$ levonódik az egyenlegedből."],
  ["Használd 24 órán át", "Ezután a /tpa és /tpahere elérhető lesz."]
]) }}{% endraw %}
```

## Adatlap — `tx.infobox`

A szerver-nyitóoldalak tetején. Asztali nézetben jobbra úszik a szöveg mellé, mobilon teljes szélességben a szöveg fölé kerül.

{{ tx.infobox("Szerveradatok", [
  ["Cím",   "<code>play.topixity.hu</code>"],
  ["Motor", "Folia"]
]) }}

<div style="clear:both"></div>

Mivel jobbra úszik, **a H1 alá tedd, a lead elé** — ha az első H2 után kerül, lelóg a szakaszcím mellé, a kártyarács alátolódik, és marad egy képernyőnyi üres folt. (Ezen az oldalon a fenti záró elem fogja meg a demót.)

```
{% raw %}{{ tx.infobox("Szerveradatok", [
  ["Cím",   "<code>play.topixity.hu</code>"],
  ["Motor", "Folia"]
]) }}{% endraw %}
```

## Összecsukható kérdések — `tx.faq`

Natív `<details>` elem, tehát a wiki keresője megtalálja a válaszokat, és a böngésző Ctrl+F-je is látja őket, ha nyitva vannak.

{{ tx.faq([
  ["Elveszik a saját kitem, ha lejár a rangom?", "Nem törlődik, de a 3 fölötti slotok zárolódnak."],
  ["Átvihetem az itemeimet másik szerverre?", "Nem. Minden szervernek külön inventoryja van."]
]) }}

```
{% raw %}{{ tx.faq([
  ["Elveszik a saját kitem, ha lejár a rangom?", "Nem törlődik, de a slotok zárolódnak."]
]) }}{% endraw %}
```

## Címkék — `tx.pills`

Rövid tény a cím alatt. **Nem dekoráció** — csak akkor tedd ki, ha szűrési szempont: melyik szerver, kell-e hozzá rang, Java vagy Bedrock. Négy típus van: `brand`, `aqua`, `warn`, és üres string a semlegeshez.

{{ tx.pills([
  ["brand", "Survival"],
  ["aqua",  "Java + Bedrock"],
  ["warn",  "Rang kell"],
  ["",      "Folia"]
]) }}

```
{% raw %}{{ tx.pills([
  ["brand", "Survival"],
  ["warn",  "Rang kell"]
]) }}{% endraw %}
```

## Oldal-sablonok

Új oldalhoz ne üres fájllal indulj. A vázak a `_sablonok/` mappában vannak, kommentelve:

- `_sablonok/szerver-nyitooldal.md` — új játékkategória főoldala
- `_sablonok/funkcio-oldal.md` — egy funkció vagy rendszer oldala

Ezek a `_` prefix miatt nem jelennek meg a wikin — csak a forrásban élnek.

## Oldal-fejléc — `tx.hero`

A H1, a címkék és a felvezető egy hívásban. Akkor éri meg, ha új oldalt kezdesz, és a három elem amúgy is együtt jár.

```
{% raw %}{{ tx.hero(
  "Kitek",
  "Kit-alapú harc: minden meccs előtt te választod ki, mivel indulsz.",
  [["brand", "PVP"], ["warn", "Rang kell"]]
) }}{% endraw %}
```

A harmadik paraméter elhagyható — akkor csak a cím és a felvezető jelenik meg.

{{ tx.note("figyelem", "A hero H1-et ír ki", "Ha `tx.hero`-t használsz, <strong>ne írj a lapra külön <code>#</code> címsort</strong> — különben két H1 lesz, és a morzsa meg a keresés is összezavarodik. A meglévő oldalak nagy része kézzel írt H1-gyel készült; ott ne cseréld le, csak új lapon használd.") }}

## Jelölt lista — `tx.taglist`

Rövid jelöléssel ellátott, egymástól **láthatóan elkülönülő** tételek. Nem egyetlen oldalra készült: bármihez használható, ahol a tételre külön hivatkozni is kell — szabály, verzió, státusz, változáslista, funkció-azonosító.

A jelölés **egyben horgony**, tehát linkelhető: `oldal.md#U1` pontosan arra a sorra ugrik. Rákattintva a böngésző címsorába is bekerül, így másolható.

{{ tx.taglist([
  ["U1",   "Ne csalj!", "A leírás elhagyható — ahol nincs, ott csak a cím jelenik meg."],
  ["U2",   "Ne spamelj!"],
  ["SMP3", "Csalásban való részvétel bant eredményez.", "Dupe-olt itemek birtoklása és a tettes elhallgatása is ide tartozik."]
]) }}

```
{% raw %}{{ tx.taglist([
  ["U1",   "Ne csalj!", "A leírás elhagyható."],
  ["U2",   "Ne spamelj!"],
  ["SMP3", "Csalásban való részvétel bant eredményez.", "Dupe-olt itemek is."]
]) }}{% endraw %}
```

### Doboz nélkül — `"plain"`

Ugyanaz, csendesebb jelöléssel: nincs keret, a szöveg viszi a lapot. Akkor jó, ha sok tétel van, vagy ha a jelölés csak mellékes információ.

{{ tx.taglist([
  ["1.21", "Verzió-váltás", "A hálózat mostantól 1.21.x-en fut, ViaVersion-nel visszafelé 1.20.4-ig."],
  ["1.20", "Előző kiadás"]
], "plain") }}

```
{% raw %}{{ tx.taglist(sorok, "plain") }}{% endraw %}
```

### Ismétlődő jelölés — horgony nélkül

Ha a jelölés **ismétlődhet** (`ÚJ`, `BETA`, `JAVÍTVA`), a horgonyt ki kell kapcsolni: két azonos `id` érvénytelen HTML, és a linkelés is kiszámíthatatlanná válik.

{{ tx.taglist([
  ["ÚJ",   "Kit-szerkesztő a PVP-n"],
  ["ÚJ",   "Angyalláda-időtartam rangonként"],
  ["BETA", "Hangchat a lobbyban"]
], "", false) }}

```
{% raw %}{{ tx.taglist(sorok, "", false) }}{% endraw %}
```

{{ tx.note("figyelem", "Az azonosító nem újrahasznosítható", "Ha a jelölést hivatkozásra használod (szabályszám, funkció-azonosító), akkor egy törölt tétel száma <strong>lyukként marad</strong> — a következő tétel nem lép a helyére. Különben egy régi link vagy egy régi ban-indoklás némán másik tételre fog mutatni.") }}

## Színek

A sötét mód a **topixity.hu** `app/globals.css`-éből származik, nem közelítés. A világos mód ugyanazokból a márkaszínekből épül, sötétebb akcenttel: a `#34d399` fehér háttéren nem éri el a 4.5:1 kontrasztot.

{{ tx.table(["Szerep", "Sötét", "Világos"], [
  ["Háttér",   "`#0a1221`", "`#ffffff`"],
  ["Kártya",   "`#0f1a2e`", "`#f6f9fb`"],
  ["Akcent",   "`#34d399`", "`#059669`"],
  ["Aqua",     "`#2dd4bf`", "`#0d9488`"],
  ["Szöveg",   "`#e8edf4`", "`#0d1526`"],
  ["Halvány",  "`#5a6d85`", "`#74869c`"]
]) }}
