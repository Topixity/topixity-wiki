# Lands flag-ek

A flag-ek **bekapcsolható/kikapcsolható szabályok** a területeden.

## Hogyan állítsd

```
/lands menu → Settings → [flag neve] → toggle
```

vagy parancsokkal:

```
/lands setting <flag> <true/false>
```

## Default-on letiltott flag-ek

Az alábbi flag-ek **default tiltottak** (nincs setting jog rájuk a Játékos rangosnak):

| Flag | Mit jelent | Miért tiltott |
|------|-----------|---------------|
| `attack_player` | PvP a területen | anti-grief |
| `elytra` | Elytra használat | anti-glitching |
| `ender_pearl` | Ender pearl használat | anti-bypass |
| `land_enter` | Más beengedése | privacy |
| `player_ban` | Tagok bannolása | csak Golden+ |
| `spawn_set` | Spawn beállítás | anti-grief |
| `spawn_teleport` | Spawn-ra teleport | anti-bypass |

## Példa flag-ek

| Flag | Default | Effekt |
|------|---------|--------|
| `pvp` | OFF | PvP a területen |
| `mob_spawn` | ON | Vanilla mob spawnolás |
| `monster_spawn` | ON | Csak monster (zombie, skeleton, stb.) |
| `passive_spawn` | ON | Passzív mob (cow, sheep) |
| `tnt_block_damage` | OFF | TNT épít rombolhat |
| `creeper_explosion` | OFF | Creeper rombolhat |
| `ghast_fireball` | OFF | Ghast tűzgolyó kárt |
| `fire_spread` | OFF | Tűz terjedés |
| `piston` | ON | Piston-mozgás |
| `redstone` | ON | Redstone aktivitás |
| `vine_growth` | ON | Vine növés |

## Role-specifikus flag-ek

Egyes flag-ek role-ra korlátozottak:

| Flag | Member | Trusted | Admin | Owner |
|------|--------|---------|-------|-------|
| `block_break` | :white_check_mark: | :white_check_mark: | :white_check_mark: | :white_check_mark: |
| `chest_access` | :white_check_mark: | :white_check_mark: | :white_check_mark: | :white_check_mark: |
| `door_use` | :white_check_mark: | :white_check_mark: | :white_check_mark: | :white_check_mark: |
| `ender_chest` | :x: | :white_check_mark: | :white_check_mark: | :white_check_mark: |
| `ender_pearl` | :x: | :x: | :white_check_mark: | :white_check_mark: |
| `elytra` | :x: | :x: | :white_check_mark: | :white_check_mark: |
| `attack_player` | :x: | :x: | :x: | :x: |

## Példa: PvP arena saját Lands-en

Ha PvP arenát szeretnél a saját Lands-eden:

```
/lands menu
→ Settings
→ pvp: ON
→ attack_player (role admin): ON
```

Ezzel a területeden tagjaid PvP-zhetnek egymással.

## Példa: Csak a saját termésed védeni

```
/lands menu
→ Settings
→ block_break (member): OFF  # tagok nem törhetnek
→ block_break (trusted): ON
```

[:octicons-arrow-right-24: Tovább: Tagok és role-ok](tagok.md){ .md-button }
