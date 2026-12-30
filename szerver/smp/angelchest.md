{% import "/_lib/tx.md" as tx %}

# Angyalláda *(halál utáni sír)*

{{ tx.pills([
  ["brand", "SMP"],
  ["",      "Alap: 5 perc"]
]) }}

<p class="tx-lead">Amikor meghalsz az SMP-n, a felszerelésed és az XP-d fele <strong>NEM tűnik el azonnal</strong>, mint a vanilla Minecraftban.</p>

Helyette egy **angyallada** (sír) keletkezik a halálod helyén, ami a tárgyaidat egy idő-pufferig megőrzi — így nyugodtan visszamehetsz érte.

{{ tx.note("figyelem", "Nincs zárolás",
   "<strong>Mindenki azonnal hozzáférhet</strong> a sírodhoz — nincs locking. A sír egyszerűen csak egy <strong>plusz idő-puffer</strong>, hogy ne tűnjön el rögtön a felszerelésed.") }}

## Élettartam és darabszám rangok szerint

A sír **élettartama és egyszerre meglévő darabszáma rangtól függ**:

{{ tx.table(["Rang", "Egyszerre meglévő sírok", "Élettartam", "Egyéb"], [
  ["**Default** (alap)", "1 db", "5 perc",  "—"],
  ["**Bronze**",         "2 db", "10 perc", "—"],
  ["**Golden**",         "3 db", "20 perc", "—"],
  ["**Ultimate**",       "5 db", "40 perc", "**teleport a sírládádhoz** (`/grave`, 1 500 $, 3 mp bemelegítés)"]
]) }}

> A részletekért lásd: [center.topixity.hu](https://center.topixity.hu).

## 1. Hogyan működik

- Halálkor a **teljes inventoryd** és az **XP-d 50%-a** egy **angyalládába** kerül a halálod helyén — nem dobódik szét, nem despawn-ol azonnal. Az XP másik fele elvész.
- Egy **sír-hologram** jelenik meg fölötte, a hátralévő idővel.
- A láda **5 perc múlva eltűnik** *(rang szerint hosszabb — lásd fent)* — ekkor a tárgyak földre dobódnak (és onnan a vanilla item-despawn fogja őket eltüntetni).
- **Limit túllépés**: ha eléred a maximális sír-darabszámot, a **legrégebbi** sírból a tárgyak a földre esnek és a sír megszűnik (hogy az új helyet kapjon).

## 2. Tárgyak felvétele

Két módon ürítheted ki a sírt:

1. **Jobbklikk** a síron — kinyitja egy GUI-ban, és onnan veheted ki a tárgyakat.
2. **Shift + Jobbklikk** — **azonnali felvétel** (minden item közvetlenül az inventoryd-ba megy).

A megőrzött XP automatikusan visszakerül, amikor először kinyitod.

A **páncélod** felvételkor magától visszakerül rád, ha az a hely üres.

## 3. Tippek

- A sír **alapból 5 percig** áll fenn — ennyi idő alatt érj vissza érte *(rangokkal hosszabb)*.
- **Shift+kattintás** = azonnali felvétel — gyorsabb mint a GUI, mob-támadás közben életmentő.
- Ha a láda lejár, a tárgyak **földre dobódnak** — onnan még begyűjtheted, amíg a vanilla item-despawn (5 perc) érvénybe nem lép.
- Magasabb rangok **több sírral és hosszabb tárolási idővel** rendelkeznek — részletek: [Rangok](rangok.md).

{{ tx.note("info", "Ahol nincs angyalláda", "A <strong>KOTH-világban</strong> és a <strong>duel-arénában</strong> nem keletkezik angyalláda.") }}
