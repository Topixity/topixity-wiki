# HP és Mana rendszer

A vanilla HP-t kibővíti az AuraSkills.

## HP

Az alap **20 HP** mellé az AuraSkills **+HP** pontokat ad:

- Fishing skill → +HP
- Farming skill → +HP
- Defense skill → +HP

A maximum HP-t a scoreboarden látod:

```
HP  20/20      ← alap
HP  35/35      ← növelt (+15 stat-pont)
```

### HP regenerálódás

A vanilla HP regenerálódáshoz **étel kell** (full hunger bar). Az AuraSkills **+Regeneration** stat-pontok meggyorsítják ezt.

## Mana

A **Mana** egy custom resource amit AuraSkills ability-k és magic-szerű effektek használnak.

### Mana lekérdezés

```
%auraskills_mana_int%       # jelenlegi
%auraskills_mana_max_int%   # maximum
```

A scoreboarden:

```
Mana  32/32
```

### Mana növelés

Mana max-ot az **Enchanting** és **Alchemy** skill növel:

| Skill szint | +Mana |
|-------------|-------|
| Enchanting 1-100 | +0.5 / szint |
| Alchemy 1-100 | +0.5 / szint |

→ 100/100 enchanting + alchemy = **+100 Mana**

### Mana regenerálódás

Mana **automatikusan visszatöltődik** ~1 mana / sec.

### Mana használat

Az ability-k mana-t fogyasztanak:

- **Replenish** (Mining): 5 mana per double-drop
- **Treasure Hunter** (Fishing): 10 mana per ritka kifogás
- (több)

[:octicons-arrow-right-24: Vissza: AuraSkills index](index.md){ .md-button }
