{% import "/_lib/tx.md" as tx %}

# Trade — Játékos-csere

<p class="tx-lead">A Topixity SMP-n közvetlenül <strong>cserélhetsz</strong> más játékosokkal egy biztonságos felületen keresztül. Egyszerre rakhattok be <strong>tárgyakat</strong>, <strong>pénzt</strong> és <strong>XP-t</strong>, és a csere csak akkor megy végbe, ha <strong>mindketten megerősítitek</strong> — így nincs „dobd le előbb" típusú átverés.</p>

## 1. Trade indítása

Két módon kérhetsz cserét egy másik játékostól:

{{ tx.table(["Mód", "Hogyan"], [
  ["**Paranccsal**", "`/trade <név>` — trade kérést küldesz a játékosnak."],
  ["**Guggolva (shift + jobb klikk)**", "Tartsd lenyomva a **shift**-et (guggolás), és **jobb klikk** a játékosra — ez ugyanúgy trade kérést küld."]
]) }}

A megkért játékos a kérést a `/trade accept <név>` paranccsal fogadja el, vagy a `/trade deny <név>` paranccsal utasítja el.

**Fontos korlátok:**

- A trade kérés **60 másodperc** után lejár.
- A két játékosnak **legfeljebb 10 blokk** távolságra kell lennie egymástól a csere alatt.
- **Spectator** módban nem lehet kereskedni.
- Ha nem szeretnél trade kéréseket kapni: `/trade toggle` (ki-/bekapcsolja a fogadást).

## 2. A csere-felület (GUI)

Amikor a csere létrejön, megnyílik a **Trading with: &lt;név&gt;** ablak. Az ablakot középen egy **világoskék üveglap-oszlop** osztja két oldalra:

- **Bal oldal** = a **te** ajánlatod — ide húzd be a tárgyakat, amiket cserébe adsz.
- **Jobb oldal** = a **partnered** ajánlata — valós időben látod, mit kínál, de bele nem tudsz rakni.

<p align="center"><img src="assets/trade_gui.png" alt="Trade felület" width="500"></p>

### A gombok

{{ tx.table(["Ikon", "Mit csinál"], [
  ["**Napraforgó — PÉNZ**", "Kattints rá, és beírhatod, **mennyi pénzt** teszel a cseréhez."],
  ["**XP-üveg (Experience Bottle) — EXPERIENCE**", "Kattints rá, és beírhatod, **mennyi tapasztalatot (XP)** teszel a cseréhez."],
  ["**Piros blokk — Megerősítés**", "A te megerősítő gombod a **bal felső sarokban**. Amíg **piros**, még nem hagytad jóvá a cserét."]
]) }}

A két felső sarok a felek állapotát mutatja: a **bal felső** a tiéd, a **jobb felső** a partneredé.

## 3. A csere véglegesítése

Amikor mindkét fél berakta, amit szeretne:

{{ tx.steps([
  ["Kattints a saját piros megerősítő blokkodra",
   "Ekkor <strong>zöldre</strong> vált (= jóváhagytad az ajánlatot)."],
  ["Várd meg a partneredet",
   'A partnered sarka addig <strong>„Waiting"</strong> állapotban van, amíg ő is rá nem kattint a sajátjára.'],
  ["Ha mindkét blokk zöld, indul a visszaszámlálás",
   "Egy <strong>5 másodperces</strong> visszaszámlálás után a csere automatikusan végbemegy — átkerülnek a tárgyak, a pénz és az XP."]
]) }}

<p align="center"><img src="assets/trade_gui_done.png" alt="Megerősített csere — mindkét fél kész (zöld)" width="500"></p>

{{ tx.note("tipp", "Meggondoltad magad?",
   "Ha a visszaszámlálás alatt meggondolod magad, kattints újra a (most zöld) blokkra — ez <strong>visszavonja a megerősítést</strong>, és újra módosíthattok az ajánlaton.") }}

{{ tx.note("figyelem", "A csere magától megszakad",
   "Ha valamelyikőtök közben <strong>mozog, interaktál vagy parancsot ír</strong>, a csere automatikusan <strong>megszakad</strong>.") }}

## 4. Kapcsolódó oldalak

- Pénzt sokféleképpen szerezhetsz a cseréhez: [Pénzszerzési lehetőségek](penzszerzes.md).
- Automatizált, offline is működő eladáshoz: [Shoprendszer](shop.md).

<!-- TISZTÁZANDÓ: A forrásból nem derül ki egyértelműen, hogy a "mozog, interaktál vagy parancsot ír" miatti automatikus megszakadás csak az 5 másodperces visszaszámlálás alatt él-e, vagy a teljes csere ideje alatt. Az utóbbi ellentmondani látszik annak, hogy a feleknek "csak" 10 blokkon belül kell maradniuk a csere alatt. -->
