{% import "/_lib/tx.md" as tx %}

# KOTH és Airdrop

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Az Aréna-2 eseményei"], ["warn", "Ütemezett"]]) }}

<p class="tx-lead">Az Aréna-2-n két rendszeres esemény zajlik: a <strong>KOTH</strong> (foglald el és tartsd meg a zónát) és az <strong>Airdrop</strong> (az égből hulló ládák). Mindkettő kulcsot és pénzt ad.</p>

{{ tx.note("info", "Mikor indulnak?", "Mindkettő időzített, és az indulás előtt a chatben figyelmeztet a szerver (a KOTH-nál 10, 5 és 1 perccel előtte). Az események időpontjait a Center Eventek oldalán találod: <a href='https://center.topixity.hu/eventek'>center.topixity.hu/eventek</a>.") }}

## KOTH

A **KOTH** (King of the Hill) zónája az Aréna-2 közepén van. Az esemény indulásakor chat-bannert kapsz a zóna koordinátáival.

{{ tx.steps([
  ["Állj a zónába", "A zóna egy kis tér az aréna közepén; survival vagy adventure módban számít a bent tartózkodás."],
  ["Tartsd meg", "A foglaláshoz <strong>120 másodpercet</strong> kell a zónában töltened. Ha elhagyod, a haladásod visszaesik — maradj benne, és ne hagyd, hogy kilökjenek."],
  ["Vedd át a jutalmat", "A foglaló nyer, a jutalmat automatikusan megkapod."]
]) }}

A **bossbar** és az **oldalsó tábla** megmutatja, ki foglalja a zónát és mennyi idő van hátra, ha **30 blokkon** (bossbar) vagy **64 blokkon** (tábla) belül vagy. Ha az idő lejár foglaló nélkül, **nincs győztes**.

### Jutalom

- **6× KOTH kulcs** — a KOTH ládához (lásd [Ládák és kulcsok](ladak.md))
- **1× Nagy pénzeszsák**

## Airdrop

Az **Airdrop** egy jelzett légi szállítmány: az Aréna-2 több pontján **ládák** (hordók) jelennek meg, hologrammal. Az indulás előtt **5 és 1 perccel** figyelmeztet a szerver.

- **Legalább 15 játékos** kell online az induláshoz; ha kevesen vannak, az Airdrop elmarad, és a chatben látod, hány játékos hiányzik.
- A ládákat **10 percig** lehet kinyitni; utána eltűnnek.
- Egy ládát **egy jobb klikkel** nyitsz ki, és a gyűjtést a chatben mindenki látja.
- A ládák az **Aréna-2** PvP-területén vannak: a begyűjtésért harcolni kell.

### Zsákmány

Egy láda kinyitásakor a következő jutalmak közül sorsol a rendszer:

{{ tx.table(["Jutalom", "Esély"], [
  ["Kicsi pénzeszsák", "30%"],
  ["Legendás kulcs-töredék (10 db = 1 Legendás kulcs)", "20%"],
  ["10 XP", "14%"],
  ["Kezdő kulcs", "12%"],
  ["Közepes pénzeszsák", "8%"],
  ["Újonc kulcs", "8%"],
  ["25 XP", "8%"]
]) }}

A **Legendás kulcs-töredéket** a spawn **Töredék-váltójánál** válthatod kulcsra — lásd [Ládák és kulcsok](ladak.md).
