# AxGraves (sírláda)

Amikor meghalsz, **az itemjeid egy sírládába kerülnek** (nem szóródnak szét).

## Hogyan működik

1. Halál
2. A sírláda **a halál helyén** spawnolódik
3. Az itemjeid **bekerülnek** a sírládába (chest GUI)
4. A sírláda látható **floating text + hologram** a helyén
5. Visszamész → kinyitod → felveszed

## Limitek per rang

| Rang | Max sírláda | Despawn idő |
|------|------------|-------------|
| Játékos | 1 | 5 perc (300s) |
| Bronze | 2 | 10 perc (600s) |
| Golden | 3 | 20 perc (1200s) |
| Ultimate | **5** | **40 perc (2400s)** |

## Több sírláda?

Ha több halálod van **a despawn idő lejárta előtt**:

- Bronze (2 max): a 3. halálnál a **legrégebbi sírláda** automatikusan eltűnik
- Az adatok ezen *NEM* mentődnek külön — **vidd el az itemeket a despawn előtt**

## Sírláda teleport (Ultimate)

Az Ultimate rang **közvetlenül teleportálhat** a sírládájához:

```
/axgraves tp
```

vagy a `/axgraves list` GUI-ból kattintással.

## Despawn

Ha az idő lejár:
- A sírláda **eltűnik**
- Az item-ek **NEM rakódnak vissza** a játékos inventoryjába
- **ELVESZNEK** ha nem mentél értük

!!! warning
    A sírláda **NEM permanens védelem** — a despawn időn belül vidd el a holmidat.

## Mire hasznos

- Pvp-elesett: gyorsan visszamész a sírládához
- Lava-halál: a sírláda automatikusan **a lava feletti utolsó stable helyre** kerül
- Void-halál: spawn fallback (a sírláda még mindig megtartja az item-eket)

[:octicons-arrow-right-24: Vissza: Plugin index](index.md){ .md-button }
