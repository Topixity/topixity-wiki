# ChestShop (ExcellentShop)

A **ChestShop** egy játékos-üzemeltetésű boltrendszer láda + tábla használatával.

## Hogyan hozz létre boltot

### 1. Lépés: Láda lerakás

Vegyél/építs egy egyszerű **chest**-et (vagy double chest-et).

### 2. Lépés: Tábla létrehozás

Helyezz **sign**-t a láda elé/mellé (a táblán balra látszik).

### 3. Lépés: Tábla felirat

A táblára írd be:

```
[1. sor]: [üres]                  ← automatikusan tölti ki a neved
[2. sor]: <db szám>               ← pl. 64
[3. sor]: B <ár>: S <ár>          ← B=buy (vásárlás), S=sell (eladás)
[4. sor]: <item név>              ← pl. WHEAT
```

### Példa
```
[1]:                  (üres)
[2]: 32
[3]: B 100 : S 80
[4]: BREAD
```

→ "32 darab kenyér 100$-ért vehető meg / 80$-ért eladható tőled"

### Ha csak vásárlás (B):
```
[3]: B 100
```

### Ha csak eladás (S):
```
[3]: S 80
```

## ChestShop limit per rang

| Rang | ChestShop max |
|------|---------------|
| Játékos | 30 |
| Bronze | 50 |
| Golden | 75 |
| Ultimate | **100** |

## Bolt használata (vásárló)

1. Megnyitod a táblát (jobb klikk)
2. GUI nyílik meg
3. Jobb klikk → vásárlás
4. Bal klikk → eladás (ha S is van)

## Stock kezelése (te mint owner)

- A láda az **inventory** — abból fogyaszt amikor vesznek
- Eladásnál **a láda telik** (vagy ha nincs hely → bolt nem fogad eladást)
- Pénz a **bevétel** automatikusan a balance-odhoz íródik

## Parancsok

| Parancs | Leírás |
|---------|--------|
| `/chestshop` `/cshop` | ChestShop GUI |
| `/excellentshop chestshop` | Admin GUI |

## Vizuális customization

A ChestShop felett **3D lebegő item kijelzés** van. Ezt **kikapcsolhatod**:

```
/chestshop display toggle
```

## Tipikus használat

- **Élelmiszer-shop**: pék-bolt (kenyér), hús-bolt
- **Alapanyag-shop**: kőszén, vas, gyémánt
- **Specializált**: redstone kompo, bot, jelzés
- **Ritka cuccok**: enchantment book, totem

## ChestShop fizetési mechanizmus

Az ár **mindig $-ban** van (Vault economy). A vásárló pénzéből **levonódik**, az eladó balance-ára **rakódik** azonnal.

### Tax: globálisan **3%**

A ChestShop tranzakciókon **nincs** tax (csak az AuctionHouse-on van Vault tax).

[:octicons-arrow-right-24: Tovább: AuctionHouse](auctionhouse.md){ .md-button }
