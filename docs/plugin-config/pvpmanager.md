# PvPManager

A PvPManager kezeli a PvP rendszert.

## PvP toggle

```
/pvp on
/pvp off
/pvptoggle
```

vagy

```
/pvpstatus
```

## Combat tag

Amikor PvP-ben vagy:

- **Combat tag** aktiválódik 15 másodpercre
- Ha kilépsz combat-ben → **automatikus halál + item drop**
- Combat-ban **NEM** tudsz teleportálni / `/spawn` / `/home`

## Item Cooldowns

A PvPManager bizonyos item-eknek **cooldown**-ot ad PvP-ben:

| Item | Cooldown (Combat) | Cooldown (Global) |
|------|-------------------|-------------------|
| Ender pearl | 5 sec | — |
| Wind charge | 1 sec | — |
| Golden apple | 3 sec | 3 sec |
| Enchanted golden apple | 30 sec | 30 sec |

!!! info "Mace cooldown"
    A mace cooldown a **TopixSMP plugin** kezeli (60 sec heavy attack után), nem a PvPManager.

## Ki támadhat kit?

- **Default** mindenki: PvP **kikapcsolva** alap; `/pvp on` kell
- **PvP rang**: PvP természetesen aktív
- **Lands** flag-en belül: `pvp` flag dönt

## Nametag

A PvP-ben a játékosok nametag-jét **NEM** módosítja a PvPManager (`Nametags Enabled: false`). Ez a TAB plugin felelőssége.

[:octicons-arrow-right-24: Vissza: Plugin index](index.md){ .md-button }
