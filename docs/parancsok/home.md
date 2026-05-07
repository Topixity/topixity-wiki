# Home rendszer

A `/home` rendszerrel **bejelölt helyekre teleportálhatsz** anélkül hogy gyalogolnál.

## Parancsok

| Parancs | Leírás |
|---------|--------|
| `/sethome <név>` | Új home létrehozás (ahol állsz) |
| `/home <név>` | Teleport a home-hoz |
| `/home` | Lista (vagy első home) |
| `/homes` | Összes home listázás |
| `/delhome <név>` | Home törlés |

## Home limitek

| Rang | Maximum home |
|------|-------------|
| Játékos | 1 |
| Bronze | 2 |
| Golden | 3 |
| Ultimate | **5** |
| Helper+ | korlátlan |

!!! warning "Home a Lands-en kívül"
    Ha más Lands-én belül teleportálsz vissza, az **engedélyezett spawn_teleport** flag-től függ. Lásd [Lands flag-ek](../lands/flagek.md).

## Példák

### Új home létrehozás
```
/sethome alap
```
A jelenlegi pozíciódat menti `alap` néven.

### Teleport
```
/home alap
```

### Több home (Bronze+)
```
/sethome farm
/sethome end-portal
/sethome dia-mine
```

### Lista
```
/homes
```
→ kiírja az összes home-od.

## Home a halál után

Ha meghalsz a Lands-eden vagy vele kapcsolatban:

- A respawn helye a **bed-ed** (ha van) → ahonnan utoljára aludtál
- Ha nincs bed → spawn
- A `/home <név>` mindig működik

## Bed home

Az alvási helyed automatikusan **respawn pont**. A `/home bed` paranccsal **közvetlenül oda** teleportálhatsz (`essentials.home.bed` permission).

[:octicons-arrow-right-24: Tovább: TPA](tpa.md){ .md-button }
