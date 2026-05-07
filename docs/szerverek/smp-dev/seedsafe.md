# SeedSafe Worldgen

A **SeedSafe Worldgen** datapack védi a szerver seed-jét **és** módosítja az ore distribution-t.

## Mit csinál

### 1. Seed protection
A vanilla seed-cracker tools-okat **kijátssza** terrain noise perturbation-nal — a publikus seed-cracking módszerekkel **NEM látszik** a szerver seed-je. Így a struktúrákat (stronghold, mansion stb.) a seed-cracker tools-szal **nem lehet előre megtalálni**.

### 2. Ore nerf
A diamond + netherite ore distribution **csökkentett** a vanillához képest:

| Ore | Vanilla | SeedSafe (DEV-SMP) |
|-----|---------|---------------------|
| **Diamond ore** count | 5 | **6** (+20%) |
| **Diamond ore** rarity | normal | **+5-15% kevesebb** |
| **Ancient debris** | 2 | **kevesebb chunkokon** |
| **End City chest loot** | normal | **nerfelve** |

### Cél
- A gazdaság inflációjának megfékezése (különben a diamond ára $1-re esne)
- A late-game cuccok (netherite armor) érdemes legyen kereskedni

## Hogyan találj diamondot ezzel?

- **Branch mining** Y=-58 körül (max diamond freq)
- **Strip mining** + dynamite/TNT — csak ha van extra resourceod
- **Knight farm** — Incendium netherite knight 30% scrap drop
- **Villager trade** — diamond armor pieces 1-4 emerald-ért

[:octicons-arrow-right-24: Tovább: Spawnerek](spawnerek.md){ .md-button }
