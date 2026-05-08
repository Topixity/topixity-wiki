# Shopok — kereskedés

Több módon adhatsz-vehetsz a Topixity-n. A 3 fő rendszer:

## ChestShop (saját shop, blokkokkal)

Saját boltot építhetsz láda + tábla kombinációval, ahol más játékosok vásárolhatnak tőled — akkor is, ha offline vagy.

### Létrehozás

1. Helyezz le egy **ládát** és tölts bele tárgyat
2. Tegyél fölé **táblát**:
   ```
   <üres — ide jön a neved>
   <db szám>
   B <vételi> S <eladási>
   <tárgy neve>
   ```
   Példa:
   ```
   
   64
   B 100 S 50
   diamond
   ```
3. Mások: jobbklikk a táblára → vásárlás

> **Limit**: Bronze 50, Golden 100, Ultimate 200 ChestShop. Default rangosoknak nincs ChestShop.

### Parancs aliasok

`/cshop`, `/chestshop` — info és segítség.

## AuctionHouse — `/ah`

Webshop-szerű eladás bárkinek.

```
/ah               → menü megnyitása
/ah sell <ár>     → kézben tartott tárgy feltétele
```

- Mindenki **1 db** terméket tölthet fel ingyen (default)
- Magasabb rangok többet feltölthetnek egyszerre
- Bárki licitálhat / egyből megveheti
- Lejárat: 40 perc, utána automatikus visszadás

## VirtualShop — `/vshop`

A szerver eladja és veszi a tárgyakat (NPC-szerűen). Stabil árak, mindig elérhető.

```
/vshop      → menü
```

Itt lehet eladni a felesleges termést, ércet, drop-okat — biztosan kapsz pénzt érte.

## Webshop GUI — `/buy`

Játékon belüli kapocs a [shop.topixity.hu](https://shop.topixity.hu)-hoz. Megnyitja a webshop kategóriákat egy GUI-ban.

```
/buy
```

> A vásárlás a webshopon keresztül történik, csak a kategóriát jelölöd ki itt.
