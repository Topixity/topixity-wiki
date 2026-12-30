{% import "/_lib/tx.md" as tx %}

# Kütyük

{{ tx.pills([["brand", "RandomKits"], ["aqua", "9 kütyü"], ["", "Jobb klikk"]]) }}

<p class="tx-lead">Minden random kitben van <strong>egy kütyü</strong>: egy egyszer használatos tárgy, ami a harcban fordíthat. Jobb klikkel használod (a Zűrzavar Rudat ütéssel), utána elfogy.</p>

## A kilenc kütyü

{{ tx.table(["Kütyü", "Mit csinál", "Hatás / időtartam", "Újratöltés"], [
  ["**Turbó Cukor**", "Szélsebesen futsz.", "Gyorsaság II, 30 mp", "10 mp"],
  ["**Harci Por**", "Erősebben ütsz.", "Erő II, 30 mp", "10 mp"],
  ["**Suhanó Toll**", "Lendületes ugrás abba az irányba, amerre nézel; az esés nem sebez.", "egy lökés, 8 mp esés-védelem", "30 mp"],
  ["**Zűrzavar Rúd**", "Üss meg vele valakit, és összekeveredik a hotbarja.", "azonnali", "30 mp"],
  ["**Búra Üveg**", "Törhetetlen üvegbúra épül köréd, ami kívül tartja a támadókat.", "3 blokk sugár, 30 mp", "30 mp"],
  ["**Kamu Enderpearl**", "Úgy néz ki, mint egy enderpearl, de nem teleportál — megtévesztésre jó.", "azonnali", "30 mp"],
  ["**Csáklya**", "Dobd ki a horgot, és odarántod magad, ahova beakadt. Túl közeli célpontra nem akad be.", "20 használat; az esés nem sebez", "az item leírásában"],
  ["**Nyúlláb**", "Magasabbra ugrasz.", "Ugrás II, 10 mp", "30 mp"],
  ["**Csere Hógolyó**", "Dobd meg vele a másikat, és helyet cseréltek.", "azonnali", "10 mp"]
]) }}

{{ tx.note("info", "Újratöltés", "Minden kütyühöz tartozik újratöltés: egy fajtát az újratöltés lejártáig nem használhatsz újra, akkor sem, ha több darabod van belőle. A pontos értékeket az item leírása is mutatja.") }}

## Zsákmány: elvett kütyü

Ha megölsz egy játékost, **elveheted az áldozat egy el nem használt kütyüjét** — chatben kapsz róla üzenetet, az áldozat pedig látja, mit vittél el. A kütyükre tehát vigyázz: ha meghalsz vele, a másiké lehet.

## Hol szerezhetsz még?

- A **random kitben** (minden sorsolásnál egy).
- **Ládákból**: a Legendás és a KOTH láda a legtöbb kütyüt adja (lásd [Ládák és kulcsok](ladak.md)).
- A **Napi ritka kit** egyes kitjeiben több is van (lásd [Random kit](kit.md)).

## Hol működnek?

A kütyük a **harci területeken** (arénák, 1v1 szoba) használhatók. A spawnon (hub) le vannak tiltva, így ott nem lehet velük visszaélni.
