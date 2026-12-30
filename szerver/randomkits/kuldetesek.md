{% import "/_lib/tx.md" as tx %}

# Küldetések és jutalmak

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Kezdő lánc · Grind · Napi"], ["", "Pénz, XP, kulcs"]]) }}

<p class="tx-lead">Négy dolog ad rendszeres jutalmat a RandomKitsen: a <strong>kezdő küldetéslánc</strong>, az öt <strong>grind-küldetés</strong>, a <strong>napi jutalom</strong> és a <strong>napi küldetések</strong>. Van még a <a href="battlepass.html">Battlepass</a> is.</p>

## Kezdő lánc: <code>/kezdoquest</code>

Tíz lépés négy fejezetben. A menü megmutatja, hol tartasz, és minden lépéshez **tippet** ad (a kezdéskor a bossbaron követed). Minden lépés **pénzt, XP-t és Kezdőláda-töredéket** ad; a fejezetek végén kulcs jár.

{{ tx.table(["Fejezet / lépés", "Mit kell tenned", "Jutalom (pénz · XP · töredék)"], [
  ["**1. Leérkezés**", "", "fejezet-jutalom: +1 Kezdőláda-kulcs"],
  ["Ugorj le az arénába", "Ugorj le a spawnról az arénába.", "100 $ · 10 XP · 1"],
  ["Ölj meg egy játékost", "Egy másik játékost ölj meg az arénában.", "300 $ · 20 XP · 1"],
  ["Halj meg egyszer", "Nem baj, ha meghalsz: minden újraéledéskor új kitet kapsz.", "150 $ · 10 XP · 1"],
  ["**2. Bánya**", "", "fejezet-jutalom: +1 Újoncláda-kulcs"],
  ["Bányássz ki 10 blokkot", "Bármelyik bányában (Free bánya, aréna-bányák).", "200 $ · 10 XP · 1"],
  ["Bányássz ki 64 blokkot", "Újulás után is számít.", "400 $ · 25 XP · 2"],
  ["Bányássz ki 16 vasércet", "A Free bányában kb. minden 7., az Aréna-2 bányáiban minden 4. blokk vas.", "300 $ · 20 XP · 1"],
  ["Vásárolj az Ércváltónál", "Egy tétel a spawn boltsorán.", "250 $ · 20 XP · 1"],
  ["**3. Csak neked**", "", ""],
  ["Személyes Airdrop", "Egy csak neked látszó láda esett le a spawnra — keresd meg, és kattints rá. Kövesd a fénysugarat!", "20 XP · 2 töredék · a láda zsákmánya: 250 $ + 1 Kezdőláda-kulcs"],
  ["**4. Végső próbák**", "(sorrendtől független)", ""],
  ["Játssz le egy Kit-háborút", "Légy bent, amikor a harc elindul; a gyűlés alatt kilépőnek nem számít.", "500 $ · 35 XP · 2"],
  ["3 óra játékidő", "AFK nélkül, a lánc kezdete óta.", "300 $ · 30 XP · 2"]
]) }}

### Fődíj

Ha mind a **10 lépés** kész:

- **2 500 $** és **100 XP**
- **2 Legendás kulcs-töredék** és **1 Veterán kulcs**
- **1 ingyen kit-újrasorsolás** (<code>/rkreroll</code>)
- a **„Túlélő”** chat-cím

{{ tx.note("info", "Töredékek", "4 Kezdőláda-töredék = 1 Kezdőláda-kulcs, 10 Legendás kulcs-töredék = 1 Legendás kulcs. Beváltás: a spawn <strong>Töredék-váltó</strong> NPC-jénél — lásd <a href='ladak.html'>Ládák és kulcsok</a>.") }}

{{ tx.note("figyelem", "Szabályok", "Az AFK idő nem számít (5 perc inaktivitás után AFK-nak minősülsz). Egy IP-ről legfeljebb <strong>3 fiók</strong> haladhat a láncban.") }}

## Grind-küldetések: <code>/grind</code>

Öt **egyszeri** feladat. Mindegyik pénzt ad, az összes teljesítéséért pedig **bónusz jár**:

{{ tx.table(["Küldetés", "Feladat", "Jutalom"], [
  ["**Első vér**", "Ölj meg 1 játékost.", "250 $"],
  ["**Vadász**", "Ölj meg 10 játékost.", "1 000 $"],
  ["**Sorozatgyilkos**", "Érj el 3-as killstreaket (halál nélkül ölj meg 3 játékost).", "600 $"],
  ["**Szintlépő**", "Lépj fel 1 szintet.", "250 $"],
  ["**Gyémántláz**", "Bányássz ki 100 gyémántércet (selyemérintéssel nem számít).", "2 500 $"]
]) }}

**Bónusz mind az ötért:** 3× Újonc láda kulcs.

## Napi jutalom: <code>/jutalom</code>

A jutalmak menüje (<code>/jutalom</code> vagy <code>/napijutalom</code>) két sort mutat: a felsőben a **napi**, az alsóban a **heti rang-jutalom** van. A rangod sávjai **összeadódnak**: az Ultimate a saját mellett a Golden és a Bronze jutalmát is felveszi.

{{ tx.table(["Jutalom", "Napi", "Heti"], [
  ["**Mindenkinek**", "1× Újonc kulcs", "—"],
  ["**Bronze**", "1× Újonc kulcs + 1 Kicsi pénzeszsák", "1× Veterán kulcs + 1 Közepes pénzeszsák"],
  ["**Golden**", "1× Veterán kulcs + 1 Közepes pénzeszsák", "1× Legendás kulcs + 1 Nagy pénzeszsák"],
  ["**Ultimate**", "1× Legendás kulcs + 1 Nagy pénzeszsák", "2× Legendás kulcs + 2 Nagy pénzeszsák"]
]) }}

A napi jutalmat **24 óránként**, a hetit **7 naponta** veheted fel; a menü mutatja, mikor járhat újra.

## Napi küldetések: <code>/quests</code>

A <code>/quests</code> (<code>/dailyquests</code>, <code>/dq</code>) menüje naponta új feladatokat ad; a teljesített feladatért jutalom jár.

## Parancsok

{{ tx.cmdtable([
  ["/kezdoquest", "A kezdő küldetéslánc menüje."],
  ["/grind", "Az öt grind-küldetés és a haladásod. Röviden: `/rkquest`."],
  ["/jutalom", "A napi és heti jutalmak menüje. Ugyanez: `/napijutalom`."],
  ["/quests", "Napi küldetések."],
  ["/battlepass", "Battlepass — lásd [Battlepass](battlepass.md). Röviden: `/bp`."]
]) }}
