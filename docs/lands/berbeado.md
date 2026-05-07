# Lands bérbeadás (rentals)

Lehet **bérbe adni** a saját területedet, vagy bérelni más-tól.

## Bérbeadás (te mint owner)

```
/lands menu → Renting → Add Renter
```

Beállítások:
- **Bérleti díj** ($)
- **Bérleti idő** (napok)
- **Tag role** (mit kap a bérlő)

A bérlő **automatikusan kifizeti** a díjat, és X napig hozzáfér.

## Limitek

| Rang | Max bérlési egység |
|------|-------------------|
| Mindenki | 1 |

A `lands.rentals.1` permission alapján alapból 1 bérlést tudsz tartani.

## Tipikus felhasználás

- **Shop bérlés**: a saját shop-od másnak adod használatra
- **Föld-bérlés**: alapozott területet bérbeadsz aki építeni szeretne
- **Esemény-bérlés**: az aréna-bérleti rendszerben

## Bérlő (renter) jogai

A bérlő:
- :white_check_mark: A megadott role jogai (általában Member vagy Trusted)
- :x: NEM birtokolja a Lands-et — a tied marad
- :x: NEM tudja törölni a Lands-et

A díj **automatikusan levonódik** a bérlő egyenlegéből minden időszak elején.

## Lejárt bérleti

Ha a bérlő **nem tudja fizetni**:
1. Email/chat figyelmeztetést kap
2. Ha nem fizet 3 napon belül, a role lejár
3. A Lands visszaáll a tied lesz teljesen

[:octicons-arrow-right-24: Tovább: Korlátok](korlatok.md){ .md-button }
