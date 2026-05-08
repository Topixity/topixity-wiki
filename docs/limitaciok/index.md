# Limitációk és tiltások

Ez az oldal listázza a szerveren érvényes **technikai limiteket** és **tiltott módszereket**. Az itt felsoroltak a [szabályzaton](../szabalyzat/index.md) felül plugin-szintű kényszerítésre kerülnek — automatikus detekció.

## :no_entry_sign: Tiltások (auto-enforced)

### Chunkloader-ek
A vanilla chunk loader exploit-ok automatikusan detektálva és letiltva vannak:

#### EnderPearl chunkloader
- Stasis chamber, vízen ugráltatós, parkour ender pearl loader
- 10 másodperc után 5 másodpercenként ellenőrzés
- Ha **nincs játékos 96 blokkon belül**, az ender pearl törlődik
- A dobó chat-üzenetet kap (ha online)

#### Nether/End portal entity loop
- Üres boat/cart/mob portál pingpong (chunk-loader célra)
- Portal-átkeléskor ellenőrzés: ha nincs játékos 96 blokkon belül **se a forrás se a cél portálnál**, az entity törlődik
- **Player passenger bárhol a stack-ben → bypass** — legitim transport simán működik

!!! tip "Mi a megengedett?"
    - **Permanens chunk megőrzés**: Lands-szel a saját területeden a chunkok mindig betöltve maradnak (egy elérhetőség: a tagok aktív idejétől függ)
    - **Manuális betöltés**: kézzel sétálj oda, vagy `/rtp`/`/home`-mal teleportálj oda
    - **Mob farm offline maradás**: NEM működik — a chunk nem marad betöltve

### Repülés
- :x: **Tilos a fly mód** szabad világban (`/fly` parancs nincs senki rangosnak)
- :white_check_mark: **Megengedett**: csak a saját **shop world**-ben (rented shop) a Bronze/Golden/Ultimate rangosoknak

### Cheat / dupe
- :x: **Cheat client használata** = ban (Universal 1. szabály)
- :x: **Item dupeolás** = ban (SMP 4.)
- :x: **Dupeolt item birtoklása** = ban
- :x: **Dupeolt item elhallgatása** = ban
- :white_check_mark: Anti-cheat: **TotemGuard, Grim, AntiSeedCracker, AltDetector, Nemesis** mind aktív

### Egyéb tiltások
- :x: **Horogkereszt / náci szimbólumok építése** = azonnali ban (Universal 7.)
- :x: **Mások területének körbevédése** (SMP 5.)
- :x: **Admin/Mod 500 blokkos zónájában letelepedés** (SMP 2.)
- :x: **2-nél több alt account** (Universal 6.)
- :x: **Hirdetés más szervereknek** (Universal 3.)

## :material-counter: Számszerű limitek

### Általános játékos limitek

| Funkció | Default | Bronze | Golden | Ultimate |
|---------|---------|--------|--------|----------|
| Home-ok | 1 | 2 | 3 | **5** |
| Lands chunks | 100 | 250 | 500 | **1 000** |
| ChestShop | 30 | 50 | 75 | **100** |
| EnderChest sorok | 3 | 4 | 5 | **6** |
| AxAuctions egyszerre | 1 | 2 | 3 | **5** |
| AxGraves (sírládák) | 1 | 2 | 3 | **5** |
| AxGraves despawn | 5p | 10p | 20p | **40p** |
| AngelChest védelem | — | 15p | 25p | **40p** |
| AngelChest darab | — | 1 | 2 | **3** |
| ImageFrame térképek | 10 | 15 | 25 | **50** |
| Periodikus payout | $200/h | $210/h | $225/h | **$250/h** |
| BetterRTP sugár | 5000 | 10 000 | 20 000 | **∞** |

### EnderChest rate limit
- **5 nyitás / 2 másodperc** (dupe exploit elleni védelem)
- Ezen felül: GUI lezárul

### /slap parancs (Ultimate)
- **10 perc cooldown**
- Maximum 5 blokk távolság
- 5 másodperc immune időszak után

### Tutorial teleport
- **`/tutorial`** — 1 órás cooldown

### Spawner TTL (webshop spawnerek)
- **24 óra** után automatikusan eltűnik
- Permanens spawner csak **természetes drop**-ból érhető el

### Nether/End levédés (Lands)
- **Boundary**: 10 000 blokk a spawn-tól
- **Nether claim**: $300 000 költség / chunk
- **End claim**: $500 000 költség / chunk
- **Refund**: nether $150 000, end $250 000

## :material-infinity: Limit nélküli dolgok

- :white_check_mark: **Pénz tárolás** — nincs balance limit
- :white_check_mark: **AuraSkills szint** — minden skill maximum 100, de összpontok nincs cap
- :white_check_mark: **Játékidő** — `/playtime` követi
- :white_check_mark: **Daily reward streak** — minden 24 órában igényelhető
- :white_check_mark: **Brewery sörfőzés** — bronze+ minden sört tud főzni
- :white_check_mark: **Lands tagok száma** — 100 max member per land

## :material-cog: Vanilla módosítások

### Mob & damage rendszer
- **End crystal damage**: -90% (sokkal kevesebb sebzés PvP-ben)
- **Respawn anchor damage**: -90%
- **Mace cooldown**: 60 másodperc (heavy attack után)

### Item & enchantment
- **Mending villager-től**: TILTVA (nem fog megjelenni a trade-eknél)
- **Beacon haste cap mode**: a beacon haste effekt kap-os módban
- **Diamond gear villager trade cost**:
  - Diamond Sword/Axe/Pickaxe: 1 gyémánt
  - Diamond Shovel: 0
  - Diamond Helmet: 2
  - Diamond Chestplate: 4
  - Diamond Leggings: 3
  - Diamond Boots: 2

### Villager cure
- Maximum **50%** discount a curing után (hagyományos 80%-os trade exploit kivédve)

### Craft fee (Diamond/Netherite gear)
Diamond/Netherite gear craftolásakor extra **pénz-költség** áll fent:

| Item | Diamond | Netherite |
|------|---------|-----------|
| Helmet | $100 | **$1500** |
| Chestplate | $200 | **$2500** |
| Leggings | $175 | **$2500** |
| Boots | $100 | **$1500** |
| Sword | $50 | **$1000** |
| Pickaxe | $75 | **$1500** |
| Axe | $75 | **$1500** |
| Shovel | $25 | **$750** |
| Hoe | $25 | **$750** |

!!! info
    Ha nincs elég pénzed, a craft NEM jön létre. Az anyagok nem fogynak el.

### Custom Elytra recipe
Az End City **drop-jában már nincs elytra** — saját recept aktív:

```
F D F     F = Phantom membrane (fragment)
N _ N     D = Diamond block
F D F     N = Netherite ingot
```

**4× Phantom membrane + 2× Diamond block + 2× Netherite ingot = 1 elytra**

### Nether elytra guard
- A Nether-ben elytra használata módosítva (anti-exploit)

[:octicons-arrow-right-24: Tovább: Webshop](../webshop/index.md){ .md-button }
