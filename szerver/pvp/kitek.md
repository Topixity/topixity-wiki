{% import "/_lib/tx.md" as tx %}

# Kitek

{{ tx.pills([["brand", "PVP"], ["aqua", "26 kész kit"], ["", "3–7 saját hely"]]) }}

<p class="tx-lead"><strong>26 kész kit</strong> közül választhatsz — mind mást tud. Próbáld ki őket sorban.</p>

## A kitek

{{ tx.table(["Kategória", "Kitek"], [
  ["**Klasszikus harci**",   "UHC, Shieldless UHC, Sword, Bow, Mace, OG Vanilla"],
  ["**Modern Minecraft**",   "Axe-Shield, SMP, Legacy Diamond SMP, Diamond SMP Plus"],
  ["**Pot-PvP**",            "Dia Pot, Netherite Pot"],
  ["**Crystal és mozgás**",  "Crystal, Vanilla, Elytra, Speed, Trident"],
  ["**Kombók**",             "Ely Mace, Spear Elytra, Spear Mace"],
  ["**Egyedi gameplay**",    "Cart HT, Cart LT, Creeper, Manhunt, DeBuff, Bed"],
  ["**Saját**",              "Custom — a te összeállításod"]
]) }}

{{ tx.note("tipp", "Kit-előnézet", "A lobby tábláján <strong>shift + jobb klikk</strong> megnyitja az előnézetet — megnézheted a kit tartalmát, mielőtt beállnál.") }}

Kit-váltás: `/pvp kit`.

- A **Bed** kit csak a **nether** és az **end** pályán megy — más pályát választva oda kerülsz.
- A két Diamond SMP kitben **nem craftolhatsz ágyat**.

## Vanilla — építhető kit

A **Vanilla** kitet te rakod össze egy kész készletből (netherite páncél, fegyverek, crystal, anchor, totem, rakéta…), a kit-szobában beállított limitek szerint.

{{ tx.cmdtable([
  ["/pvp kit edit VANILLA", "A kit-szoba megnyitása (vagy jobb klikk a kitre a kit-választóban)."],
  ["/pvp kit reset VANILLA", "Vissza az alap összeállításra."]
]) }}

## Saját kit

Összerakhatod a saját felszerelésed is. A mentett elrendezések száma rangfüggő:

{{ tx.table(["Rang", "Saját kit helyek"], [
  ["Rang nélkül", "**3**"],
  ["Bronze", "**4**"],
  ["Golden", "**5**"],
  ["Ultimate", "**7**"]
]) }}

{{ tx.steps([
  ["Menj a lobby Custom Kit Zónájába", "Ott a <code>/editor</code> parancs vagy a <strong>könyv</strong> nyitja a szerkesztőt."],
  ["Szedd ki az itemeket a refill menüből", "Fegyver, páncél, étel, blokk, enchant, poti, tojás, nyíl, 1.21-es itemek és redstone. Parancsból: <code>/pvp refill</code>."],
  ["Vagy indulj egy kész kitből", "<strong>Custom Kitek → Kész kitek</strong>: betölti egy kész kit tartalmát, és azt alakítod tovább."],
  ["Mentés", "A <strong>Custom Kitek</strong> menüben <strong>shift + bal klikk</strong> ment. Parancsból: <code>/pvp custom</code>."]
]) }}

A felesleget a `/pvp trash` menüben dobhatod ki — a zónában a kukán **shift + klikk** az egész inventoryt kiüríti.

{{ tx.note("info", "Ha lejár a rang", "A rangoddal járó plusz helyek zárolódnak, de a rajtuk lévő kit <strong>nem vész el</strong> — hosszabbítás után visszakapod.") }}

{{ tx.note("info", "Saját kittel több idő van", "Ha saját kittel állsz be, a visszaszámlálás <strong>3 helyett 10 másodperc</strong> — hogy legyen időd elrendezni a tárhelyed.") }}

## Megjelenés

A harci értékeken nem változtat, de a tiéd:

{{ tx.cmdtable([
  ["/pvp trim",   "Páncél-díszítés (armor trim)."],
  ["/pvp shield", "Pajzs-minta — **14** kész minta és saját minta-szerkesztő; további **10** minta a Coinboltban."],
  ["/pvp effect", "Kill- és death-effekt — **12** effekt (pl. Ítélet, Lélekaratás, Szirom-búcsú); további **20** a Coinboltban."],
  ["/pvp effect hide", "Mások effektjeinek elrejtése."],
  ["/shop",       "Coinbolt: pajzs-minták, kill- és death-effektek, Ranked belépő Topix Coinért."],
  ["/tags",       "Chat-tag."],
  ["/cosmetics",  "Kozmetikai menü."]
]) }}

{{ tx.note("tipp", "Coinért is", "A Coinboltban vett minta vagy effekt a tiéd, és nem jár le. Topix Coint a <a href='https://center.topixity.hu/coin'>Centerben</a> szerzel.") }}

A rangok összes PVP-előnye egy táblázatban: [PVP főoldal → Rangok a PVP-n](README.md).

<!-- JAVÍTVA 2026-12-01 (audit, mérve a PROD PVP-n):
     - 26 kész kit (kits.yml: 27 kulcs, ebből 1 CUSTOM); új: VANILLA (építhető), DIAMOND_SMP_PLUS;
       a DIAMOND_SMP megjelenő neve "Legacy Diamond SMP".
     - Custom kit helyek RANGFÜGGŐK: config `custom-kits-default: 3`, `max-custom-kits: 7`,
       LuckPerms `topixpvp.customkits.4/5/7` (bronze-slice / golden-slice / ultimate-pizza, server=pvp).
       A 2026-09-03-i "egyetlen globális 7" megjegyzés elavult.
     - A "PVP rang" 2026-09-18 óta nem létezik (Center lib/rangok-alap.ts) — a funkciói a Bronze-ba,
       a pajzs és az effekt a Goldenbe kerültek; a /mute az Ultimate-é.
     - refills.yml: 10 kategória (+ NEW21 "1.21", REDSTONE).
     - shields.yml: 24 preset — 14 jog nélküli (topixpvp.shield = Golden), 10 coinos.
     - effects.yml: 32 effekt — 12 ingyenes (topixpvp.effects = Golden, 6 KILL + 6 DEATH), 20 coinos. -->
