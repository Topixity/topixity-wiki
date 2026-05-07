# SMP-DEV áttekintés

## Verzió

- **Canvas/Folia 1.21.11** — Paper fork, performant
- Ja Java 25 runtime
- ViaVersion + ViaBackwards a kliens-kompatibilitásért

## Telepített plugin-ok (highlights)

| Plugin | Funkció |
|--------|---------|
| TopixSMP | Custom: home, tutorial, payout, EnderChest, claim |
| LuckPerms (LP) | Permission management |
| EssentialsX | Alap parancsok |
| Lands | Területvédelem |
| AuraSkills | RPG skill rendszer |
| AxAuctions, AxGraves, AxRewards, AxShulkers | Artillex Studios paksli |
| ExcellentShop | ChestShop + VirtualShop |
| BetterRTP | Random teleport |
| BreweryX | Sörfőzés |
| Geyser + Floodgate | Bedrock support |
| Voicechat | Hang chat |
| ZelChat | Chat formázás |
| TAB | Tab + scoreboard |
| TotemGuard, Grim, AntiSeedCracker | Anti-cheat |
| Worlds, Regionerator, FilteringHoppers | World tools |

## Datapack-ek

| Datapack | Funkció |
|----------|---------|
| **Incendium 5.4.11** | Nether expansion — kastély, sanctum, hovering inferno |
| **SeedSafe Worldgen 1.4** | Terrain noise + ore distribution módosítás |
| **Topixity (vanilla overrides)** | piglin_brute drop táblák, paratrooper cleanup |

## Egyedi mechanikák

### Custom Elytra recipe
End City elytra eltávolítva. Recept:

```
F D F     F = Phantom membrane
N _ N     D = Diamond block  
F D F     N = Netherite ingot
```

### Diamond/Netherite craft fee
Pénzbe kerül a craftolás:

| Item | Diamond | Netherite |
|------|---------|-----------|
| Helmet | $100 | $1500 |
| Chestplate | $200 | $2500 |
| Sword | $50 | $1000 |

(részletek: [Limitációk](../../limitaciok/index.md))

### Villager mending nincs
Az anti-exploit miatt **mending nem jelenik meg** villager trade-ben. Más enchantment-ek igen.

### End crystal & respawn anchor PvP nerf
Both items damage -90%-kal csökkentett — PvP balance.

### Mace cooldown 60s
A mace heavy attack után **60 másodperc cooldown**.

### Nether elytra guard
A Nether-ben elytra használat anti-exploit módosítva.

## Server szabályok

A **Universal + SMP** szabályok érvényesek itt. Lásd:

[:octicons-arrow-right-24: Szabályzat](../../szabalyzat/index.md){ .md-button }

[:octicons-arrow-right-24: Tovább: Incendium](incendium.md){ .md-button }
