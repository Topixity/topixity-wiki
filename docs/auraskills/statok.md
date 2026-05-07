# Stat-ok

A skill-ekből **stat-pontokat** kapsz amikkel a karaktered erősíted.

## Stat-ok listája

| Stat | Mit csinál | Skill-források |
|------|-----------|---------------|
| **Strength** | Melee damage, mining double drop | Mining, Foraging, Fighting, Archery |
| **HP** | Maximum hitpoint | Fishing, Farming, Defense |
| **Defense** | Damage reduction | Mining, Excavation, Defense, Agility |
| **Speed** | Sprint speed, jump | Archery, Agility |
| **Luck** | Drop chance, treasure | Fishing, Foraging, Excavation |
| **Mana** | Magic resource | Alchemy, Enchanting |
| **Hunger** | Élelem hatékonyság | Farming |
| **Wisdom** | XP boost | (Stat-pont elköltés) |
| **Toughness** | Damage reduction (PvP) | (Stat-pont elköltés) |
| **Regeneration** | HP regenerálódás | (Stat-pont elköltés) |

## Stat növekedés

Minden skill-szint ad **automatikusan** stat-pontot a hozzá tartozó stat(okra). Vagy:

```
/stats invest <stat>
```

ha **manuális elosztást** szeretnél (limited stat point).

## Példa: Tank build

- Defense skill 100 → max **Defense + HP**
- Mining 100 → +**Defense**
- Manuális stat: **Toughness** + **Regeneration**

## Példa: PvP build

- Fighting 100 → max **Strength**
- Archery 100 → +**Strength** + **Speed**
- Defense 50 → balanced
- Manuális: **Toughness** PvP-re

## Példa: Mage build

- Enchanting 100 → max **Mana**
- Alchemy 100 → +**Mana**
- Manuális: **Wisdom** XP-boost

[:octicons-arrow-right-24: Tovább: HP/Mana](mana-hp.md){ .md-button }
