# AuraSkills

A Topixity-n **AuraSkills** plugin van — egy RPG-szerű skill rendszer, ahol mindennapi tevékenységekért (bányászás, építés, harc, halászat...) **XP-t** kapsz, és levelet lépsz.

## 11 Skill

| Skill | Mit csinál |
|-------|-----------|
| **Mining** | Kő, érc bányászás → erősebb csákányok |
| **Foraging** | Fa kivágás → fa bónuszok |
| **Farming** | Növény termesztés, betakarítás |
| **Excavation** | Föld, homok, sóder ásás |
| **Fishing** | Halászás → ritkább zsákmány |
| **Archery** | Íj használat → több sebzés |
| **Defense** | Sebzés elszenvedése → kevesebb damage |
| **Fighting** | Közelharc → erősebb támadás |
| **Endurance** | Futás, úszás → kevesebb kifáradás |
| **Agility** | Esés → kevesebb sebzés |
| **Alchemy** | Bájital készítés |

## Stats (statisztikák)

A skill-ek növelik a stat-jaidat:

- **HP** — több életerő (max alapból 20, lehet 30+)
- **Mana** — varázs / képesség forrás
- **Strength** — több sebzés
- **Critical Chance / Damage** — kritikus találat
- **Toughness** — sebzés csökkentés
- **Regeneration** — gyorsabb regeneráció
- **Luck** — több / jobb drop, ritkább zsákmány

## Mana és HP

Mana-t használsz speciális ability-khez (pl. dupla ugrás, mining drill). A mana automatikusan regenerálódik.

A skill-ek az `auraskills` placeholder-ekkel a scoreboard-on is láthatók (jobb oldalt).

## Menü

```
/skills        → fő menü, skill-ek áttekintése
/stats         → részletes stat lista
```

A menüben láthatod a current XP-d, a következő levelhez szükséges XP-t, és az unlock-olt ability-ket.

## Level cap

Default skill cap: **100**. Magas szintű skill-ek erős bónuszt adnak — érdemes szakosodni egy-két skill-re.
