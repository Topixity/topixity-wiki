# Lands tutorial

Lépésről-lépésre útmutató az első területed levédéséhez.

## 1. Lépés: Random Teleport

A spawn körüli zóna már vagy levédve van vagy más által birtokolt. Menj távolabb:

```
/rtp
```

Ez egy random helyre teleportál (5000-∞ blokk a spawn-tól, rangostól függően).

## 2. Lépés: Land létrehozás

```
/lands menu
```

Megnyitja a Lands GUI-t. Kattints a **„New Land"** gombra → adj nevet → **Confirm**.

!!! tip "Név legyen egyedi"
    A névnek **egyedinek** kell lennie minden Lands-en. Pl: `JatekosNeve_Otthon` formátum jól működik.

## 3. Lépés: Chunk levédés

A létrehozás után **a jelenlegi chunk-ot automatikusan birtokolod**. Hogy másikat is levédj:

```
/lands claim
```

vagy a GUI-ban kattints **„Claim Chunk"**.

### Auto-claim mode

```
/lands claim auto
```

Ezután ahogy mész, **automatikusan claim-eli** a chunkot ahol állsz. Kikapcsolás:

```
/lands claim auto
```

(toggle)

### Vizuális határok

```
/lands view
```

Mutatja a chunk határokat partikulákkal — könnyű látni mit birtokolsz.

## 4. Lépés: Visszavonás (unclaim)

Ha véletlenül mást claim-eltél:

```
/lands unclaim
```

Az aktuális chunk visszaadódik.

## 5. Lépés: Tagok hozzáadása

Tagokat adhatsz a Lands-edhez különböző role-okkal:

```
/lands trust <név>
```

Az alap **„Member"** role-ba kerül (build/break + open chest). Ha admin szeretnéd:

```
/lands menu → Members → Set Role: Admin
```

Részletek: [Tagok és role-ok](tagok.md)

## 6. Lépés: Flag-ek beállítása

A GUI-ban a **„Settings"** gombbal:

- **PvP** be/ki
- **Mob spawn** szabályozás
- **Explosion** védelem
- **Item drop pickup**
- stb.

Részletek: [Flag-ek](flagek.md)

## Példa séta — első otthonod

```
1. Belépsz a szerverre
2. /rtp                      # távol megyek
3. /sethome alap             # ha visszamennék
4. /lands menu               # új land létrehozás
5. /lands claim              # 1 chunk levédve
6. (építkezés, falazás)
7. /lands claim              # ha kibővítenéd a területet
8. /lands trust haver        # haver hozzáadása
```

## Korlátok

| Rang | Max chunks | Max land |
|------|----------|----------|
| Játékos | 100 | 1 |
| Bronze | 500 | 1 |
| Golden | 1000 | 1 |
| Ultimate | **1500** | 1 |

## Nether/End levédés (külön költség)

Az alap chunkok ingyen vannak, de **Nether** és **End** dimenzióban különdíjas:

- **Nether claim**: $300 000 / chunk
- **End claim**: $500 000 / chunk

Refund (unclaim esetén):

- Nether: $150 000 (50% visszafizetés)
- End: $250 000 (50% visszafizetés)

A spawn-tól számított **10 000 blokkos boundary**-en belül lehet csak claim-elni Nether/End-ben.

[:octicons-arrow-right-24: Tovább: Flag-ek](flagek.md){ .md-button }
