{% import "/_lib/tx.md" as tx %}

# Ranked torna

{{ tx.pills([["brand", "PVP"], ["aqua", "ELO-ranglista"], ["warn", "8–32 játékos"]]) }}

<p class="tx-lead">Rendszeres torna értékelt <strong>ELO</strong>-val: svájci körök, a végén döntő. Minden alkalommal más kittel — a győzelmeid és vereségeid a ranglistán is látszanak.</p>

{{ tx.cards([
  ["Center", "Mikor lesz a következő?", "https://center.topixity.hu/eventek", "A ranked tornák időpontjai a Center Eventek lapján."]
]) }}

## Ki nevezhet

- Aki már **250 meccset** lejátszott a szerveren (győzelem + vereség, bármelyik módban és kitben), **vagy**
- aki megvette a **Ranked belépőt** a Coinboltban (`/shop` → Ranked). Egyszer veszed meg, és a tiéd marad.

## Így megy

{{ tx.steps([
  ["Nevezés", "A torna meghirdetése után <code>/pvp ranked join</code>. A nevezésre <strong>5 perc</strong> van; legalább <strong>8</strong>, legfeljebb <strong>32</strong> játékos kell."],
  ["Kihívás-ablak", "A nevezés után megválaszthatod az 1. köri ellenfeled: <code>/pvp ranked challenge &lt;név&gt;</code> — tornánként egyszer."],
  ["Svájci körök", "Minden körben hozzád hasonló pontszámú ellenfelet kapsz. A pálya mindig <strong>overworld</strong>, módosítók nincsenek."],
  ["Döntő", "A svájci körök után döntő dönti el a győztest. Aki végzett, szabadon játszhat tovább, vagy nézőként beállhat a döntőbe."]
]) }}

{{ tx.note("info", "Ha lejár a meccsidő", "Kitenként 5–20 perc a meccsidő. Ha lejár, a <strong>páncél tartóssága</strong> dönt, utána az <strong>XP</strong>, végül a <strong>maradék élet</strong>. Ami nincs rajtad, az 0 pont — ne dobd el a páncélod.") }}

A tornák kitjei váltakoznak: **UHC, Dia Pot, Netherite Pot, Axe-Shield, SMP, Sword, Cart HT, Crystal, Spear Mace, Mace, Legacy Diamond SMP**. Hogy melyik jön legközelebb, a lobby naptár-tábláján előre látod.

## ELO és szintek

Mindenki **1000** ponttal indul, és **800** alá senki nem eshet. Az első **10** értékelt meccsed besoroló — addig nincs szinted, és nem kerülsz a ranglistára. Egy meccsen legfeljebb **64** pontot nyerhetsz vagy veszíthetsz.

{{ tx.table(["Szint", "ELO-tól"], [
  ["Bronz", "0"],
  ["Ezüst", "900"],
  ["Arany", "1 100"],
  ["Platina", "1 300"],
  ["Gyémánt", "1 500"],
  ["Mester", "1 750"],
  ["Grandmaster", "2 000"]
]) }}

Kitenként külön ranglista is van — ott **3** meccs után kerülsz fel.

## Parancsok

{{ tx.cmdtable([
  ["/pvp ranked",                   "Ranked menü."],
  ["/pvp ranked join",              "Nevezés a meghirdetett tornára."],
  ["/pvp ranked leave",             "Kilépés. Futó tornában ez feladást jelent."],
  ["/pvp ranked info",              "Fut-e torna, és hol tart; ha nincs, mikor lesz a következő."],
  ["/pvp ranked profil",            "A saját ranked profilod: ELO, szint, helyezés, legjobb kit."],
  ["/pvp ranked top",               "A ranglista."],
  ["/pvp ranked stats <játékos>",   "Valaki más ranked adatai."],
  ["/pvp ranked kit <kit>",         "Egy kit ranglistája."],
  ["/pvp ranked challenge <név>",   "Az 1. köri ellenfél kiválasztása."],
  ["/pvp ranked start",             "Saját torna indítása — hetente egyszer."]
]) }}

{{ tx.note("figyelem", "Kizárás", "Szabályszegésért a staff kizárhat a rankedből — időre vagy végleg. Ilyenkor nevezni sem tudsz.") }}

<!-- ÚJ OLDAL 2026-12-01 (audit). Forrás: PROD PVP plugins/TopixPVP/config.yml `comp:` (elo.start 1000, floor 800,
     placement-matches 10, kit-placement-matches 3, max-delta 64; tournament min 8 / max 32, min-games-played 250,
     join-window-seconds 300, kits, maps [overworld], host-allowed + host-weekly-quota 1 + host-rank-fallback,
     clear-modificators true, timeout-decider durability), messages.yml `info.items.ranked`, `comp.*`;
     EloTier.java küszöbök; txCoins shop.yml `ranked_belepo` (1299 TC, topixpvp.comp.bypass-min-games).
     A tier-tag kiosztás (`comp.tier.grant-tags`) KI van kapcsolva — ezért a lap nem ígér chat-taget.
     Időpontot szándékosan nem ír: a Center /eventek mutatja. -->
