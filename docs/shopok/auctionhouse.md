# AuctionHouse (/ah)

Globális aukció — bárki bárhol licitálhat a felkínált itemekre.

## Parancsok

```
/ah         # AuctionHouse GUI
/ah sell    # eladásra felrak
/ah search  # keresés
/ah view    # részletek
/ah history # múltbeli aukciók
```

## Egyszerű eladás

1. Tartsd a kezedben az itemet
2. `/ah sell <ár>`
3. Az item felkerül egy **24 órás** aukcióra a megadott áron
4. Ha valaki megveszi, a pénz az egyenlegedhez kerül (mínusz a tax)

## Aukció időtartam

- **24 óra**: a default item-expire-time
- Ha lejár vásárlás nélkül, az item automatikusan **vissza kerül a kezedbe** (ha vagy online), különben az AuctionHouse-ban marad mint visszaadott aukció

## Aukciók listázás

```
/ah        # GUI
```

A GUI-ban:

- **Items kategória** szerint (Tools, Weapons, Armors, stb. — ha enabled)
- **Ár szerinti rendezés**
- **Search** funkció

## Aukciók egyszerre — limit per rang

| Rang | Egyszerre fenntartható aukció |
|------|------------------------------|
| Játékos | **1** (de aukció nyitást nem tud, csak vásárolni)|
| Bronze | 2 |
| Golden | 3 |
| Ultimate | **5** |

!!! info "Default rang"
    A default rang **NEM TUD AUKCIÓT NYITNI** (csak vásárolni) — `axauctions.use: 0`. Ez plug-in szintű korlátozás. Aukció nyitáshoz **Bronze+ kell**.

## Tax

| Tax | 3% |

A 3%-os tax automatikusan **levonódik az eladótól** amikor a tranzakció megtörténik. Tehát ha 100 000$-ért adsz el valamit, **97 000$-t** kapsz.

!!! info "Per-rank tax"
    Per-rang tax **nem támogatott** az AxAuctions plugin által. Globálisan 3% mindenkire.

## Min/Max ár

- **Min ár**: $100
- **Max ár**: $2 000 000

## Multi-currency

Az AxAuctions többféle valutát is támogat (Experience, AxShulkers, stb.), de jelenleg csak a **Vault ($)** van engedve.

## Tippek

### Eladói

- **Túlárazva senki nem veszi**: nézd meg a `/ah` GUI-ban hasonló item árát
- **Specifikus enchantment**-tel ne tartsd túl alacsonyan
- A **tax (3%)** beszámol — adj hozzá az árhoz hogy ne kapj kevesebbet

### Vásárlói

- Várj akciót — sok eladó **rosszul áraz**, jobb deal-t találhatsz
- A `/ah search` paranccsal célzottan keress (pl. `/ah search ELYTRA`)
- Történet (`/ah history`) mutatja az átlagos árat egy item-re

[:octicons-arrow-right-24: Tovább: VirtualShop](virtualshop.md){ .md-button }
