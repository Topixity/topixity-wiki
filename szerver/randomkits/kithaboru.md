{% import "/_lib/tx.md" as tx %}

# Kit-háború

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Az utolsó élő nyer"], ["warn", "Ütemezett esemény"]]) }}

<p class="tx-lead">A <strong>Kit-háború</strong> egy külön világban zajló, kiesésig tartó csata: mindenki <strong>saját random kitet</strong> kap, aki életben marad, az nyer. A saját cuccod addig biztonságban van — a végén visszakapod.</p>

{{ tx.note("info", "Mikor indul?", "A Kit-háború ütemezett esemény. A következő indulást a <code>/kithaboru</code> menüben látod (menetrend), és a spawnon a Kit-háború NPC-nél is.") }}

## Hogyan zajlik?

{{ tx.steps([
  ["Gyűlés (3 perc)", "Az indulás előtt chat-bannerben hirdeti a szerver. A gyűlés alatt a <code>/kithaboru join</code>-nal vagy a spawn Kit-háború NPC-jével csatlakozol. <strong>PvP még nincs</strong>. A gyűlés vége előtt 2 perccel, 1 perccel, 30 és 10 másodperccel emlékeztetőt kapsz."],
  ["Visszaszámlálás (5 mp)", "A gyűlés lezárul, <strong>belépni már nem lehet</strong>. A tárgyaid el vannak rakva, és megkapod a Kit-háború kitedet."],
  ["Harc", "Mostantól PvP van. Aki meghal vagy kilép, <strong>kiesik</strong>; a kieséskor a helyezésedet látod. Legfeljebb 15 perc van a harcra."],
  ["Vége", "Az utolsó élő a győztes. A tárgyaid visszakerülnek hozzád, a jutalmat a helyezésed szerint kapod."]
]) }}

Legalább **2 játékos** kell az induláshoz; ha kevesen vannak, a kör elmarad. Egy IP-ről csak **egy** játékos léphet be, és a harc alatt a legtöbb parancs le van tiltva (kilépés: <code>/kithaboru leave</code>).

## A kit

Mindenki a random kit szabályaival kap egy kitet, de ebben **nincs építő blokk, búra, vizes vagy lávás vödör és csákány**. Építeni és rombolni nem lehet. A belépés előtti tárgyaidat a rendszer elrakja; a harc alatt **csak a kited** lehet nálad.

## Jutalmak

{{ tx.table(["Hely", "Jutalom"], [
  ["**1.** (győztes)", "1× Veterán kulcs, 150 TC"],
  ["**2.**", "1× Kezdő kulcs, 100 TC"],
  ["**3.**", "1× Újonc kulcs, 50 TC"]
]) }}

A 2. és 3. helyezett a kiesésekor kapja a jutalmat, a győztes a kör végén; aki **kilép**, nem kap jutalmat.

### Bónusz-tárgy

Belépéskor **bónusz-tárgyat** kaphatsz a kit mellé: aranyalmát, enderpearlt vagy 8 nyilat. Az esélyt a rangod és a szinted adja össze:

{{ tx.table(["Forrás", "Esély"], [
  ["Bronze rang", "+6%"],
  ["Golden rang", "+10%"],
  ["Ultimate rang", "+15%"],
  ["Szint", "+0,1% szintenként"]
]) }}

Az összes esély legfeljebb **25%** lehet.

## Parancsok

{{ tx.cmdtable([
  ["/kithaboru", "Menü: menetrend, szabályok, jutalmak, csatlakozás."],
  ["/kithaboru jutalmak", "A helyezés szerinti jutalmak megtekintése."],
  ["/kithaboru join", "Csatlakozás a gyűlés alatt."],
  ["/kithaboru leave", "Kilépés (kiesés, jutalom nélkül)."]
]) }}

A parancs **/kitwar** néven is megy.
