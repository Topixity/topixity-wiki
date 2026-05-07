# AuraSkills

Az **AuraSkills** egy RPG-szerű skill rendszer ami **automatikusan szintet lép** ahogy a játékban tevékenységeket végzel.

<div class="grid cards" markdown>

-   :material-trophy:{ .lg .middle } **Skill-ek**

    ---

    11 különböző skill — mining, fishing, combat stb.

    [:octicons-arrow-right-24: Skill-ek](skill-ek.md)

-   :material-chart-bell-curve:{ .lg .middle } **Stat-ok**

    ---

    Strength, Defense, Health, stb.

    [:octicons-arrow-right-24: Stat-ok](statok.md)

-   :material-heart:{ .lg .middle } **HP & Mana**

    ---

    Custom HP/Mana rendszer.

    [:octicons-arrow-right-24: HP/Mana](mana-hp.md)

</div>

## Parancsok

| Parancs | Leírás |
|---------|--------|
| `/skill` `/skills` | AuraSkills GUI |
| `/stats` | Stat lista |
| `/top <skill>` | Top játékosok adott skillben |
| `/skill <név> top` | Top adott skillben |
| `/skill toggle` | XP gain be/ki |
| `/skill help` | Help |
| `/skills lang <nyelv>` | Nyelvváltás |

## Hogyan szintelj

**Csak játssz!** — a skill-ek automatikusan szintet lépnek:

- **Mining**: kőbányászás
- **Fishing**: halászás
- **Farming**: növény-aratás
- **Foraging**: fa-vágás
- **Excavation**: földtörés (lapát)
- **Fighting**: melee támadás
- **Archery**: nyíl-lövés
- **Defense**: sebzés-ellenállás
- **Agility**: futás, ugrás, esés-elkerülés
- **Alchemy**: brewing
- **Enchanting**: enchantment

## Mit ad a skill?

Minden skill-szint:

1. **Stat-pontot** ad (per-skill: pl. mining → strength + defense)
2. **Ability-t** unlockol (pl. mining 10 → 2× drop chance kőbányászáskor)
3. **Mana** növekedés (max +1 per szint, ha enchanting-et szintelsz)

## Max szint

Minden skill **100-ig** szintezhető. Az utolsó szintek nehezek.

## Toggle XP

Ha valamelyik skill XP-t **NEM akarsz**:

```
/skills toggle <skill>
```

Pl. ha pacifista vagy és nem akarsz Fighting-ot szintezni: `/skills toggle fighting`.

[:octicons-arrow-right-24: Tovább: Skill-ek](skill-ek.md){ .md-button }
