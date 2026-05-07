# Tagok és role-ok

A Lands-eden **tagokat** adhatsz hozzá akik bizonyos jogosultságokkal rendelkeznek.

## Default role-ok

| Role | Default jogosultságok |
|------|---------------------|
| **Owner** (te) | Minden |
| **Admin** | Build, break, chest, kick member, set role |
| **Trusted** | Build, break, chest, ender chest |
| **Member** | Build, break, door use, chest |
| **Visitor** (default mindenki) | Be tud lépni a Lands-edre, ha enabled |

## Parancsok

| Parancs | Leírás |
|---------|--------|
| `/lands trust <név>` | Hozzáad mint Member |
| `/lands trust <név> <role>` | Hozzáad mint specifikus role |
| `/lands untrust <név>` | Eltávolít minden role-ból |
| `/lands menu` → Members | Role kezelés GUI-ban |
| `/lands ban <név>` | Tag teljes ban (Golden+) |
| `/lands unban <név>` | Ban feloldás (Golden+) |

## Tagok létszáma

| Default | 100 tag max |

A `lands.members.100` permission alapján mindenki 100 tagot tud felvenni.

## Role hierarchia

```
Owner (1)         ← csak te
  ↓
Admin (≤20)        ← teljes jogosultság
  ↓
Trusted (≤20)      ← extended access
  ↓
Member (≤100)      ← basic access
  ↓
Visitor (mindenki) ← csak látogat
```

## Visitor mode

Ha a `land_enter` flag **engedélyezett**, mindenki bemehet a Lands-edre **Visitor**-ként:

- :white_check_mark: Lát minden építményt
- :x: Nem törhet/építhet
- :x: Nem nyithat ládát
- :x: Nem támadhat

Ez ideális ha **showcase** építményed van (pl. egy híres kastély).

## Példa: csapat-építkezés

```
1. /lands trust haver1 admin
2. /lands trust haver2 trusted
3. /lands trust haver3 member
```

- haver1 (admin): tagokat hozzáadhat, role-okat változtathat
- haver2 (trusted): build, break, chest + ec
- haver3 (member): build, break, door, chest

## Lands-ban (vendég kitiltás)

Ha valaki **megsérti a Lands-edet** (pl. visitor-ként vandalizál — bár nem tud törni, de spamel chat-ben):

```
/lands ban <név>
```

Ez **Golden+** rang szükséges.

[:octicons-arrow-right-24: Tovább: Bérbeadás](berbeado.md){ .md-button }
