# BetterRTP — Random Teleport

A `/rtp` parancs random helyre teleportál a világban.

## Per-rang beállítások

| Rang | Cooldown | Ár | Sugár |
|------|----------|-----|-------|
| Játékos | 10 perc | $400 | 5000 |
| Bronze | 10 perc | **$200** | **10 000** |
| Golden | **5 perc** | $100 | **20 000** |
| Ultimate | **0** (no cd) | $100 | **∞** |

## Per-világ

| Világ | Default | Bronze | Golden | Ultimate |
|-------|---------|--------|--------|---------|
| Overworld | :white_check_mark: | :white_check_mark: | :white_check_mark: | :white_check_mark: |
| Nether | :x: | :x: | :white_check_mark: (30p cd, $750, 2500) | :white_check_mark: (15p cd, $750, 5000) |
| End | :x: | :x: | :x: | :white_check_mark: (1ó cd, $1500, 25000) |

## Parancs

```
/rtp [világ]
```

Ha nem adod meg a világot, a default (overworld). Specifikusan:

- `/rtp world` (overworld)
- `/rtp world_nether` (nether — Golden+)
- `/rtp world_the_end` (end — Ultimate)

## Hibakeresés

??? question "Nem teleportál"
    Ellenőrizd a balance-od. Ha nincs elég pénzed, üzenetet kapsz.

??? question "Ugyanahhoz a helyhez visz"
    A BetterRTP **random spawn pont generálást** csinál. Ha ugyanahhoz visz mindig, lehet hogy a `safety check` túl szigorú — kérdezz Discordon.

??? question "Lava-ba teleportált"
    Hibajelentés a Discord `#bug-report` csatornában. A BetterRTP-nek safety check-je van ilyenre, de néha félrecsúszik.

[:octicons-arrow-right-24: Vissza: Plugin index](index.md){ .md-button }
