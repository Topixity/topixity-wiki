# Brewery (sörfőzés)

A **BreweryX** plugin **realisztikus sörfőzést** ad a játékhoz.

## Hozzáférés

| Rang | Brewery |
|------|---------|
| Játékos | csak kis hordó |
| Bronze+ | **teljes hozzáférés** (`brewery.user`) |

## Cauldron-tudás

A `brewery.user` permission tartalmaz:

- `brewery.cauldron.time` — főzési idő látszik
- `brewery.cauldron.insert` — hozzávalókat tehetsz be
- `brewery.cauldron.fill` — palackba tölthetsz
- `brewery.openbarrel` — hordót nyithatsz
- `brewery.createbarrel` — hordót építhetsz

## Hogyan főzz sört?

### 1. Cauldron főzés

1. Cauldron építés (vas)
2. Tűz alatta
3. Add hozzávalókat (búzát, gyümölcsöt, stb.)
4. Várj a forrásra (hangok)
5. Üvegpalack jobb-klikk → tölts

### 2. Erjesztés (barrel)

1. Építs **hordót** (faanyag, részletek a Brewery wikin)
2. Tedd a sörödet a hordóba
3. Várj (real time vagy ingame ticks)
4. Élvezd

## Sör típusok

A Brewery konfigja szerint különböző sör-receptek vannak:
- Búza sör (alap)
- Gyümölcs-sör
- Pálinka (erős)
- Stb.

A pontos lista a szerveren elérhető:

```
/br info
```

## Részeg-effektek

Ha sok sört iszol:
- Lassuló, részeg-mozgás
- Halucinációk (block-okok átformálódnak)
- Részeg-szöveg a chatben

## Védelem

Az erjedés **chunk-loadolt** kell legyen — ha a chunk unloadolódik, az erjedés szünetel.

[:octicons-arrow-right-24: Vissza: Plugin index](index.md){ .md-button }
