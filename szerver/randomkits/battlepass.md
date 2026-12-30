{% import "/_lib/tx.md" as tx %}

# Battlepass

{{ tx.pills([["brand", "RandomKits"], ["aqua", "1. szezon"], ["warn", "42 szint"]]) }}

<p class="tx-lead">A <strong>Battlepass</strong> szezonális haladási rendszer: küldetésekért XP-t kapsz, az XP-ből szintek lesznek, minden szinten jutalom vár — egy <strong>ingyenes</strong> és egy <strong>prémium</strong> sorban.</p>

{{ tx.infobox("1. szezon", [
  ["Szintek", "42"],
  ["Szintenként", "150 XP"],
  ["Kezdete", "2026. december 4."],
  ["Vége", "2027. január 15."]
]) }}

## Hogyan haladsz?

XP-t **küldetésekből** kapsz. Minden szinthez **150 XP** kell, a küldetések automatikusan számolódnak, a jutalmat a menüben **te veszed át**.

- **Napi küldetések**: naponta **5** feladatot kapsz egy nagyobb listából (ölés, killstreak, bányászat, játékidő, Ércváltó-vásárlás); mindegyik **25 XP**. Éjfélkor új napi feladatok jönnek.
- **Heti küldetések**: hetente **6** feladat, mindegyik **100 XP**. A hetek témái: *Bemelegítés*, *Bánya és harc*, *Kincsvadász*, *Harcos hét*, *Bossvadász*, *A nagy finálé*. Van köztük ölés, bányászat, játékidő, boss-harc, Kit-háború-indulás és Ércváltó-vásárlás.
- A kezdő lánc és más jutalmak is adhatnak **XP-t a szintedhez**, ez azonban a játékos-szinted (<code>/level</code>), nem a Battlepass-szint.

Az AFK idő nem számít a játékidő-feladatokban; a lerakott blokk nem számít a bányász-feladatokban. Egy IP-ről legfeljebb **3 fiók** gyűjthet XP-t.

## Prémium

A **Prémium Battlepass** a Coinboltban kapható (<code>/coinbolt</code>) **1 490 TC**-ért, **egy szezonra**. Ad:

- a prémium sor jutalmait **minden szinten** (a megvett pass a szezon végéig a tiéd);
- **+10% XP**-t minden küldetésért.

A prémium nem kapható meg kétszer ugyanarra a szezonra.

## Jutalmak szintenként

| Szint | Ingyenes sor | Prémium sor |
|:---|:---|:---|
| 1 | 150 $ | +1 Újonc kulcs |
| 2 | 15 XP | 400 $ |
| 3 | 200 $ | 40 XP |
| 4 | +1 Kezdőláda-töredék | +2 Kezdő kulcs |
| 5 | 200 $ | 1× ingyen újrasorsolás |
| 6 | 20 XP | 500 $ |
| 7 | +1 Kezdő kulcs | +1 Veterán kulcs |
| 8 | 250 $ | 50 XP |
| 9 | +1 Kezdőláda-töredék | +2 Legendás-töredék |
| 10 | 1× ingyen újrasorsolás | +2 Újonc kulcs |
| 11 | 250 $ | 600 $ |
| 12 | 25 XP | 60 XP |
| 13 | +2 Kezdőláda-töredék | 2× ingyen újrasorsolás |
| 14 | +1 Újonc kulcs | +1 Veterán kulcs |
| 15 | 300 $ | 700 $ |
| 16 | 25 XP | +3 Legendás-töredék |
| 17 | 300 $ | +2 Újonc kulcs |
| 18 | +1 Legendás-töredék | 70 XP |
| 19 | 350 $ | 800 $ |
| 20 | +2 Kezdőláda-töredék | +1 KOTH kulcs |
| 21 | +1 Veterán kulcs | +1 Legendás kulcs |
| 22 | 350 $ | 900 $ |
| 23 | 30 XP | 2× ingyen újrasorsolás |
| 24 | 400 $ | +1 Veterán kulcs |
| 25 | +1 Legendás-töredék | 80 XP |
| 26 | 400 $ | +3 Legendás-töredék |
| 27 | 30 XP | 1 000 $ |
| 28 | +2 Újonc kulcs | +2 Veterán kulcs |
| 29 | 450 $ | 90 XP |
| 30 | 1× ingyen újrasorsolás | +1 KOTH kulcs |
| 31 | 450 $ | 1 200 $ |
| 32 | 35 XP | +4 Legendás-töredék |
| 33 | +2 Legendás-töredék | 3× ingyen újrasorsolás |
| 34 | 500 $ | +1 Veterán kulcs |
| 35 | +1 Veterán kulcs | +1 Legendás kulcs |
| 36 | 500 $ | 1 500 $ |
| 37 | 40 XP | 100 XP |
| 38 | +2 Legendás-töredék | +1 KOTH kulcs |
| 39 | 550 $ | +1 Veterán kulcs |
| 40 | 40 XP | +5 Legendás-töredék |
| 41 | 600 $ | 2 000 $ |
| 42 | +1 Legendás kulcs | 3 000 $ + 150 XP + +2 Legendás kulcs |

{{ tx.note("tipp", "Mit érdemes nézni?", "A prémium sor a <strong>Legendás-töredéket</strong>, a <strong>KOTH kulcsot</strong> és az ingyen kit-újrasorsolást a legsűrűbben adja; a 42. szint a végső jutalom: 3 000 $, 150 XP és 2 Legendás kulcs.") }}

## Parancsok

{{ tx.cmdtable([
  ["/battlepass", "A Battlepass menü: szintek, jutalmak, haladás. Röviden: `/bp`."],
  ["/battlepass kuldetesek", "A mai és a heti küldetések."],
  ["/battlepass atvesz", "Az elérhető jutalmak átvétele."]
]) }}
