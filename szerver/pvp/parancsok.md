{% import "/_lib/tx.md" as tx %}

# Parancsok

{{ tx.pills([["brand", "PVP"], ["aqua", "Teljes lista"]]) }}

<p class="tx-lead">A PVP szerver összes játékos-parancsa. Ami itt nincs, azt a szerver nem fogadja el — a parancslista szűrve van.</p>

{{ tx.note("tipp", "Bedrock-barát", "A <code>/pvp</code> menü minden fontos funkciót elér kattintással is — ha telefonról vagy konzolról játszol, elég ezt az egy parancsot megjegyezned.") }}

## A lényeg

{{ tx.cmdtable([
  ["/pvp", "Fő menü — kit, pálya, szabályok, gyorskeresés. Röviden: `/p`."],
  ["/help", "Szerver infók GUI: hogyan kezdj, kitek, játékmódok, párbaj, UHC, ranked. Röviden: `/?` vagy `/infok`."]
]) }}

## `/pvp` alparancsok

{{ tx.cmdtable([
  ["/pvp menu",   "A fő menü megnyitása."],
  ["/pvp quick",  "Gyorskeresés (1v1). A `settings`, `map`, `kit`, `mod` alparanccsal a szűrőt állítod."],
  ["/pvp kit",    "Kit kiválasztása."],
  ["/pvp kit edit <kit>",  "Építhető kit (Vanilla) összerakása a kit-szobában."],
  ["/pvp kit reset <kit>", "A kit visszaállítása alaphelyzetbe."],
  ["/pvp map",    "Pálya kiválasztása."],
  ["/pvp mod",    "Módosítók menü — lásd [Meccsek és arénák](meccsek.md). Győzelmi pontszám: `/pvp mod points <1-20>`."],
  ["/pvp custom", "Custom Kitek menü — a saját elrendezéseid (`select`, `save`, `load`, `delete <hely>`)."],
  ["/pvp stats",  "A statisztikád **kitenként**, lapozható."],
  ["/pvp refill", "Refill menü a Custom Kit Zónában: fegyver, páncél, étel, blokk, enchant, poti, tojás, nyíl, 1.21, redstone."],
  ["/pvp trash",  "Szemetes — a felesleges itemek eldobása. A zónában shift + klikk az egész inventoryt üríti."],
  ["/pvp hide",   "A többi játékos elrejtése a lobbyban."],
  ["/pvp trim",   "Páncél-díszítés (armor trim)."],
  ["/pvp shield", "Pajzs-minta — kész minták, saját minta, és a Coinboltban vettek."],
  ["/pvp effect", "Kill- és death-effekt — alap effektek és a Coinboltban vettek. `/pvp effect hide`: mások effektjeinek elrejtése."],
  ["/pvp ranked", "Ranked torna — lásd [Ranked torna](ranked.md)."],
  ["/editor",     "A Custom Kit Zóna szerkesztője (kész kitek betöltése is)."]
]) }}

## Meccs és ellenfél

{{ tx.cmdtable([
  ["/leave",              "Kilépés a sorból vagy a meccsből — bármikor. Ugyanez: `/pvp leave`."],
  ["/spectate <játékos>", "Belenézés egy futó meccsbe."],
  ["/where",              "Az ellenfeleid **10 másodpercre felvillannak**."]
]) }}

## Duel

{{ tx.cmdtable([
  ["/duel <játékos>",        "Kihívás név szerint (a kiválasztott kiteddel és pályáddal). Egyszerre legfeljebb 2 függő kihívásod lehet."],
  ["/duel accept <játékos>", "Kihívás elfogadása."],
  ["/duel deny <játékos>",   "Kihívás elutasítása."],
  ["/duel cancel <játékos>", "A saját kihívásod visszavonása."],
  ["/duel toggle",           "Párbaj-kihívások tiltása vagy engedélyezése."],
  ["/duel ignore <játékos>", "Ő nem hívhat ki, és nem kerülhettek egy meccsbe (max. 10 fő). Visszavonás: `/duel unignore <játékos>`."]
]) }}

## Party

{{ tx.cmdtable([
  ["/party", "Party-rendszer — részletek a [Party rendszer](party.md) oldalon. Röviden: `/pt`."],
  ["/pc <üzenet>", "Party-chat — csak a party tagjai látják."],
  ["/toggle party", "Party-meghívások tiltása vagy engedélyezése."]
]) }}

## UHC

{{ tx.cmdtable([
  ["/uhc join",   "Csatlakozás a futó eventhez — **60 mp** az ablak."],
  ["/uhc leave",  "Kilépés az eventből."],
  ["/uhc vote <igen/nem>", "Szavazás: legyen-e pajzs."],
  ["/uhc status", "Épp megy valami? Ez megmondja."]
]) }}

Az event működése: [UHC event](uhc.md).

## Coin, bolt, naptár

{{ tx.cmdtable([
  ["/shop",       "Coinbolt: pajzs-minták, effektek, Ranked belépő Topix Coinért. Ugyanez: `/bolt`, `/coinshop`, `/coinbolt`."],
  ["/coins",      "A Topix Coin egyenleged. `/coins pay <játékos> <db>` — coin küldése, `/coins top` — toplista, `/coins elozmenyek` — előzmények."],
  ["/calendar",   "Quest-naptár (pl. adventi), ha épp fut. Ugyanez: `/naptar`."],
  ["/center",     "Egyszer használható belépőkód a Centerhez — jelszó nélkül beléphetsz vele."]
]) }}

## Megjelenés és egyéb

{{ tx.cmdtable([
  ["/tags",      "Chat-tag választás."],
  ["/cosmetics", "Kozmetikai menü."],
  ["/skin",      "Skin beállítása."],
  ["/customs",   "Egyedi prefixed kezelése — ha van ilyened."],
  ["/ignore",    "Játékos némítása."],
  ["/m <név> <üzenet>", "Privát üzenet."],
  ["/playtime",  "A játékidőd."],
  ["/rang",      "A rangod és a lejárata."],
  ["/report",    "Bejelentés: `/report player <játékos> <indok>` vagy `/report bug <leírás>`."],
  ["/lobby",     "Vissza a lobbyba. Ugyanez: `/hub`."],
  ["/dc",        "A Discord szerver linkje."]
]) }}

<!-- JAVÍTVA 2026-12-01 (audit): forrás PROD PVP CommandWhitelist `groups.default.commands`, a proxy
     CommandWhitelist-Velocity `default` csoportja, TopixPVP plugin.yml + messages.yml (`pvp.usage`, `duel.*`,
     `party.*`), ToggleCommand.java (csak `party` típust kezel — a "módosítók" kapcsoló nem létezik),
     DuelCommand.java (toggle, ignore, unignore), txCoins shop.command-aliases [shop, bolt, coinshop],
     txCoins-velocity (/coins, pay, top, elozmenyek), txCalendar (/calendar, /naptar), Topixity-Core (/center, /rang,
     /hub, /lobby, /dc), txReports (/report player|bug). -->
