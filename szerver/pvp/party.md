{% import "/_lib/tx.md" as tx %}

# Party rendszer

{{ tx.pills([["brand", "PVP"], ["aqua", "2–18 fő"]]) }}

<p class="tx-lead">Party-ba hívod a barátaid, és egymás ellen játszotok: két csapatra bontva vagy mindenki mindenki ellen. A meccset, a kitet és a pályát a <strong>party-vezető</strong> választja.</p>

## Parancsok

{{ tx.cmdtable([
  ["/party create",           "Party létrehozása."],
  ["/party invite <játékos>", "Meghívás. Csak a vezető hívhat."],
  ["/party accept",           "Meghívás elfogadása."],
  ["/party deny",             "Meghívás elutasítása."],
  ["/party leave",            "Kilépés a partyból."],
  ["/party members",          "A tagok, a csapatok és a mód."],
  ["/pc <üzenet>",            "Party-chat. A `/party chat` be- és kikapcsolja, hogy minden üzeneted a partyba menjen."]
]) }}

### Vezetőként

{{ tx.cmdtable([
  ["/party duel",              "Csapat-meccs indítása: kék a piros ellen."],
  ["/party ffa",               "Mindenki mindenki ellen."],
  ["/party change map <pálya>","Pálya kiválasztása."],
  ["/party random map",        "Véletlen pálya."],
  ["/party kick <játékos>",    "Tag kirúgása."],
  ["/party promote <játékos>", "A vezetői szerep átadása."],
  ["/party settings",          "Beállítások — itt kapcsolható az **FFA mód** és a **publikus party** is."],
  ["/party disband",           "A party feloszlatása."]
]) }}

A `/party` röviden `/pt`. A party-meghívásokat a `/toggle party` paranccsal tilthatod le vagy engedélyezheted.

## Létszám

A létszámot a **vezető** rangja szabja meg.

{{ tx.table(["Vezető rangja", "Max létszám"], [
  ["Rang nélkül", "**10 fő**"],
  ["Bronze", "**12 fő**"],
  ["Golden", "**14 fő**"],
  ["Ultimate", "**18 fő**"]
]) }}

Egy meccshez legalább **2 játékos** kell, csapat-módban mindkét csapatba legalább 1.

## Csapat vagy FFA

- **Csapat** (`/party duel`): a party két részre — **kék** és **piros** — oszlik.
- **FFA** (`/party ffa`, vagy a `/party settings` menüben): **csapatok helyett mindenki mindenki ellen**. Ugyanaz a party, más szabály.

{{ tx.note("figyelem", "Partyban nincs tábla és gyorskeresés", "Amíg partyban vagy, a lobby aréna-tábláira, a <code>/pvp quick</code>-be és a <code>/duel</code>-be nem állhatsz be. Ha mással játszanál, előbb <code>/party leave</code>.") }}

## Publikus party

A vezető a beállításokban **publikussá** teheti a partyt. Ilyenkor kikerül a lobby falára, és bárki beléphet: **jobb klikk** = belépés, **shift + jobb klikk** = a kit megtekintése. Ha a party épp meccsben van, jobb klikkel nézőként állhatsz be.

## Javaslatok — nem csak a vezető dönt

Tagként is szólhatsz bele, mit játsszon a csapat. A javaslat a vezetőhöz megy, ő elfogadja vagy elutasítja:

- **kit** javaslat
- **pálya** javaslat
- **csapat** — melyik oldalra szeretnél kerülni
- **módosító** váltása

{{ tx.note("info", "Party-chat cooldown", "Két party-üzenet között <strong>3 másodperc</strong> a várakozás. Színkódot és placeholdert nem lehet küldeni.") }}

<!-- JAVÍTVA 2026-12-01 (audit): létszám a vezető legnagyobb `topixpvp.party.<n>` joga szerint
     (Party.java jogSzint; LuckPerms server=pvp: bronze-slice 12, golden-slice 14, ultimate-pizza 18; alap
     party.max-members-default 10). A config `max-members-premium`/`premium-permission` kulcsa 09-19 óta nem él.
     Party-tag nem léphet táblára/quickmatch-be/duelbe (PARTY_CANNOT_IN_PARTY). Publikus party: messages party.public.*,
     config live.party.max = 10 publikus party egyszerre. -->
