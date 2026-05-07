# AngelChest

Az AngelChest **extra védelmet** ad a halál utáni item-jeidnek — más játékos nem tudja kinyitni N percig.

## Hogyan működik

1. Halál
2. **AxGraves sírláda** + **AngelChest védelem**
3. Az AngelChest GUI időkorláttal védi az itemeket
4. Idő után a védelem feloldódik (mások is kinyithatják, ha még megvan)

## Limitek per rang

| Rang | Max AngelChest | Védelem | Unlock |
|------|----------------|---------|--------|
| Játékos | 0 | — | — |
| Bronze | **1** | 15 perc | 10 perc után |
| Golden | **2** | 25 perc | 15 perc után |
| Ultimate | **3** | 40 perc | 15 perc után |

## Teleport

Golden + Ultimate rangosok teleportálhatnak az AngelChest-hez:

```
/ac tp
```

- **Ár**: $2500
- **Cooldown**: 15 másodperc

## Parancsok

| Parancs | Leírás | Rang |
|---------|--------|------|
| `/angelchest` `/ac` | AngelChest GUI | mindenki |
| `/angelchest list` `/ac list` | Listázza az AngelChest-jeidet | Golden+ |
| `/ac tp` | Teleport oda | Golden+ |
| `/ac unlock` | Manuálisan feloldod | Bronze+ |

## Mit véd?

- :white_check_mark: Mások nem tudják **kinyitni** az időkorlátig
- :white_check_mark: Robbanás-védett
- :x: TNT cannon = mégis lerombolhatja
- :x: Lava-folyásban a chest **eltűnhet**

[:octicons-arrow-right-24: Vissza: Plugin index](index.md){ .md-button }
