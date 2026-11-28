# PVP — Custom Kit Zóna és parancsok

A PVP szerveren a saját kitjeidet a lobby **Custom Kit Zónájában** állítod össze. Ide a lobbyból sétálsz be (vagy a `/editor` paranccsal nyitod meg a menüt) — belépéskor az inventorid kiürül, és a zónában te rakod össze a felszerelést.

> **Megjegyzés:** a *Kész kitek* menü és a *Kuka* Shift+klikk a kiadáskor kerül az éles szerverre; addig a leírás előzetes.

## Saját kit összerakása

1. Lépj be a Custom Kit Zónába. A zóna-üzenet megjelenik, az inventorid üres.
2. Szedj itemeket a refill-ládákból (item frame-ek: Fegyver, Páncél, Étel, Blokk, Enchant, Poti, Tojás, Nyíl…), **vagy** indulj egy kész kitből (lásd lent).
3. Nyisd meg a `/editor` menüt (vagy kattints az **Editor** keretre) → **Custom Kitek**.
4. **Shift + bal klikk** az egyik Custom helyen = mentés.

A Custom helyek száma rangtól függ: alap 3, Bronze 4, Golden 5, Ultimate 7.

### Custom Kitek menü — kattintások

| Kattintás | Mit csinál |
|-----------|-----------|
| Bal | Kiválasztod ezt a Customot a meccsekhez |
| Shift + bal | Elmented az inventorid ide |
| Jobb | Betöltöd a mentett kitet a zónában (szerkesztéshez) |
| Shift + jobb | Törlöd a mentést |

## Kész kitek lekérése

A **Custom Kitek** menü alján a **Kész kitek** gomb egy listát nyit a szerver összes kitjével (Mace, Crystal, Dia-Pot stb.).

1. Kattints a kívánt kitre — a kit alap tartalma az inventorodba kerül (a korábbi tartalmat felülírja).
2. Módosítsd, amit szeretnél (cserélj itemet, vegyél ki valamit, pótolj a refillekből).
3. `/editor` → **Custom Kitek** → **Shift + bal** a kívánt helyen = mentés Customként.

A kész kitet csak a **zónában** tudod betölteni. A betöltés az alap kitet adja, nem a korábban mentett saját változatodat.

## Kuka

A zónában két **Kuka** keret áll.

| Kattintás | Mit csinál |
|-----------|-----------|
| Sima klikk | Kuka-menü: amit beledobsz, elvész |
| **Shift + klikk** | **Az egész inventorid kiürül** (páncél és offhand is) — a chat kiírja, hány tárgy volt |

## Parancsok

| Parancs | Mit csinál |
|---------|-----------|
| `/pvp menu` | Főmenü (kit, pálya, módosítók, custom) |
| `/pvp kit <kit>` | Kit kiválasztása |
| `/pvp kit edit <kit>` | Kit szerkesztése |
| `/pvp kit reset <kit>` | Kit alaphelyzetbe |
| `/pvp map <pálya>` | Pálya kiválasztása |
| `/pvp mod <módosító>` | Módosító ki/be |
| `/pvp mod points <1-20>` | Győzelmi pontszám |
| `/pvp custom <select\|save\|load\|delete> <hely>` | Custom kitek kezelése |
| `/pvp quick [settings\|map\|kit\|mod]` | Gyorskeresés be/ki |
| `/pvp stats` | Statisztika |
| `/pvp hide` | Játékosok elrejtése |
| `/pvp trim`, `/pvp shield`, `/pvp effect` | Díszítések |
| `/pvp refill <kategória>` | Refill-láda (csak a zónában) |
| `/pvp trash` | Kuka-menü |
| `/pvp party`, `/pvp ranked` | Party, torna |
| `/pvp leave` | Kilépés |
| `/editor` | Custom Kit Zóna: Kész kitek, mentés |

### Duel és party

| Parancs | Mit csinál |
|---------|-----------|
| `/duel <játékos>` | Kihívás küldése |
| `/duel accept <játékos>` | Kihívás elfogadása |
| `/duel deny <játékos>` | Kihívás elutasítása |
| `/duel cancel <játékos>` | A saját kihívásod visszavonása |
| `/party create` | Party létrehozása |
| `/party invite <játékos>` | Meghívás |
| `/party accept` · `/party deny` | Meghívás elfogadása / elutasítása |
| `/party leave` | Kilépés a partyból |
| `/party kick <játékos>` · `/party promote <játékos>` | Leader: tag kirúgása / leader átadása |
| `/party settings` · `/party disband` | Leader: beállítások / feloszlatás |
| `/party duel` · `/party ffa` | Meccs indítása (csapatok / mindenki mindenki ellen) |
| `/party members` | Tagok és mód |
| `/party chat` · `/pc <üzenet>` | Party chat |
| `/party random map` · `/party change map <pálya>` | Pálya véletlenül / választással |
