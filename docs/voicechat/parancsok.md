# Voice Chat parancsok

## Csoport (group)

| Parancs | Leírás |
|---------|--------|
| `/vc group create <név>` | Új csoport |
| `/vc group invite <játékos>` | Meghívás |
| `/vc group accept` | Elfogad meghívást |
| `/vc group join <név>` | Csatlakozás |
| `/vc group leave` | Kilépés |
| `/vc group list` | Aktív csoportok |

## Volume

| Parancs | Leírás |
|---------|--------|
| `/vc volume <%>` | Globális hangerő |
| (in-game GUI) | Per-játékos volume slider |

## Mute / unmute

A V gomb mellé: **hosszú V tartás** = mute toggle.

vagy:

```
/vc mute              # te magad mute
/vc mute <játékos>    # másnak mute (te csak)
/vc unmute <játékos>
```

## Csatorna (channel)

A szerver alapból:

- **Public** — mindenki hallja proximity-szerint
- **Group** — csak a csoport-tagok

Privát szobákat **csak group-on keresztül** lehet csinálni.

## Speciális parancsok

| Parancs | Leírás |
|---------|--------|
| `/vc whisper <játékos>` | Suttogás (2 blokkos hatótáv) |
| `/vc shout` | Kiáltás (50 blokkos hatótáv) |

[:octicons-arrow-right-24: Vissza: VC index](index.md){ .md-button }
