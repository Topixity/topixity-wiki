{% import "/_lib/tx.md" as tx %}

# KOTH *(King of the Hill)*

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "kothworld"],
  ["warn",  "PVP-zóna"]
]) }}

<p class="tx-lead">A <strong>KOTH</strong> <em>(King of the Hill — „a domb királya”)</em> egy időszakos esemény a <strong>kothworld</strong>-ben: egy kijelölt zónát kell <strong>elfoglalni és megtartani</strong>. Aki a foglalási időt teljesíti, <strong>megnyeri a kört</strong> és jutalmat kap.</p>

## Mikor van KOTH?

A KOTH-körök időpontjait a **[Center Eventek oldalán](https://center.topixity.hu/eventek)** találod, a többi eseménnyel együtt. A kör a megadott időben **automatikusan** indul. Amikor épp **nincs aktív KOTH**, a zóna **FFA (szabad PVP) terület** marad — lásd lentebb.

## Hogy működik egy kör?

{{ tx.steps([
  ["Foglalás",    "Menj be a kothworld-beli zónába és maradj benne. Ekkor te leszel a foglaló, és indul a foglalási visszaszámláló."],
  ["Megtartás",   "120 másodpercig (2 perc) folyamatosan kell birtokolnod a zónát a győzelemhez."],
  ["Megszakítás", "Ha elhagyod a zónát, vagy más veszi át a foglalást, a számláló visszaáll nulláról. A megtartást elölről kell kezdeni."],
  ["Győzelem",    "Aki teljesíti a 120 másodpercet, megnyeri a KOTH-t, és a szerveren mindenki látja a győzelmi üzenetet:"],
  ["Időkorlát",   "Egy kör maximum 20 percig tart. Ha addig senki nem fejezi be a foglalást, a KOTH győztes nélkül ér véget."]
]) }}

> 🏆 **KOTH » <név> elfoglalta! Gratulálunk!**

## FFA zóna (amikor nincs KOTH)

Amikor épp **nem fut** KOTH kör, a kothworld-beli terület **szabad PVP (FFA) zóna**:

- **Bárki bárkit megtámadhat** — nincs csapat, nincs védelem.
- **KeepInventory aktív** — halálkor **nem veszíted el a cuccaid**, így nyugodtan harcolhatsz gyakorlásként.
- Amint elindul a KOTH-kör, a zóna automatikusan KOTH-móddá vált, és kezdődik a foglalás.

## Zsákmány (loot)

A KOTH-kör alatt **elesett játékosok** itemjeinek **20%-a** egy közös **zsákmány-poolba** gyűlik. A kör végén ezt a teljes zsákmányt **a kör győztese kapja meg** — tehát a loot is a **győzelem jutalma**, nem ölésenként jár.

- `/kothloot` — a győztes megnézi, mekkora zsákmány gyűlt össze.
- `/kothopen` — a győztes kinyitja a zsákmányt egy GUI-ból.
- Az átvételre **5 perced** van *(különben a loot lejár)*.

## Tippek

- **Érkezz időben** — a kezdést a [Center Eventek oldalán](https://center.topixity.hu/eventek) látod; `/kothwarp`-pal ugorj be még előtte, hogy ne maradj le a foglalásról.
- **Készülj fel rendesen** — jó páncél, fegyver, lőszer, kaja és gyógyítás (gapple, bájital) sokat számít a zónáért folyó harcban.
- **Maradj a zónában** — a foglalási számláló csak akkor pörög, ha **benn vagy a területen**; ha kilépsz, a megtartásod **nullázódik**.
- **Üsd ki az aktuális foglalót** — ha más foglal, lökd vagy verd ki a zónából: az ő számlálója visszaáll, és átveheted a foglalást.
- **Ne add fel a kör végéig** — a **loot a győztesé**, így akkor is érdemes harcolni, ha közben sokszor meghalsz.
- **Figyeld a 20 perces időkorlátot** — ha senki nem teljesíti a 2 percet, a kör **győztes nélkül zárul**.

{{ tx.note("figyelem", "KOTH alatt nincs KeepInventory",
   "FFA-val ellentétben a KOTH-kör alatt elveszíted a cuccaidat, ha meghalsz. A kothworldben <strong>angyalláda sincs</strong>.") }}

## Parancsok

{{ tx.cmdtable([
  ["/kothwarp", "Teleport a KOTH-arénába (kothworld) — 15 mp bemelegítéssel, mozgásra megszakad."],
  ["/kothloot", "A KOTH zsákmány megtekintése."],
  ["/kothopen", "A megnyert zsákmány kinyitása."]
], ["Parancs", "Leírás"]) }}

<!-- TISZTÁZANDÓ: a zsákmány átvételére szánt 5 perc mikortól számít — a kör végétől, vagy az első /kothloot-tól? A forrás csak annyit ír: „Az átvételre 5 perced van (különben a loot lejár)”. -->
