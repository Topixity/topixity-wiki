{% import "/_lib/tx.md" as tx %}

# Meccsek és arénák

{{ tx.pills([["brand", "PVP"], ["aqua", "1v1 – 5v5"], ["", "8 pálya"]]) }}

<p class="tx-lead">Nem kell semmit összeraknod — a felszerelés kész. Állj a táblához, vagy nyomj egy gyorskeresést.</p>

## Így indul egy meccs

{{ tx.steps([
  ["Táblák a lobby keleti falán", "<strong>Felül</strong> az 1v1, alatta a 2v2, <strong>legalul</strong> a 3v3, 4v4 és 5v5. Kattints rá, és beállsz a sorba."],
  ["Vagy gyorskeresés", "<code>/pvp quick</code> — 1v1 ellenfelet keres a gyorskeresőben beállított kitek és pályák közül."],
  ["Ha összejött a létszám", "<strong>3 másodperc</strong> és indul. Saját kittel <strong>10 másodperc</strong>, hogy legyen időd pakolni."],
  ["Kiszállni bármikor", "<code>/leave</code>."]
]) }}

{{ tx.note("figyelem", "Partyban nem", "Ha partyban vagy, a táblákra, a gyorskeresésbe és a <code>/duel</code>-be nem állhatsz be — a party a saját meccseit játssza (<code>/party duel</code>, <code>/party ffa</code>). Lásd: <a href='party.html'>Party rendszer</a>.") }}

## Játékmódok

{{ tx.table(["Mód", "Hogyan indítod"], [
  ["**1v1**", "tábla · `/pvp quick` · `/duel <név>`"],
  ["**2v2 · 3v3 · 4v4 · 5v5**", "a lobby táblái — egyenként állsz be, a csapatok a táblán telnek fel"],
  ["**Párbaj**", "`/duel <név>`, ő `/duel accept <név>`-vel fogadja el"],
  ["**Party-meccs**", "`/party duel` — a party két csapatra (kék és piros) bontva"],
  ["**FFA**", "`/party ffa` vagy party-beállítás — a partyban mindenki mindenki ellen"],
  ["**Ranked torna**", "`/pvp ranked join` — lásd [Ranked torna](ranked.md)"]
]) }}

## Gyorskeresés — `/pvp quick`

A gyorskereső a szűrőd szerint keres 1v1 meccset. A szűrőt a `/pvp quick` menüben állítod: mely **kitekkel**, mely **pályákon**, és **módosítókkal vagy nélkülük** játszanál.

{{ tx.note("tipp", "Új kit a szűrőben", "Ha egy új kittel nem talál ellenfelet a gyorskereső, nézd meg a <code>/pvp quick</code> menüben, hogy be van-e jelölve a kit-szűrődben.") }}

## Módosítók — `/pvp mod`

A meccs szabályain csavarhatsz. A módosítók **kikapcsolhatók**, ha tisztán akarsz gyakorolni.

{{ tx.table(["Módosító", "Mit csinál"], [
  ["**Pontok a győzelemhez**", "Hány kör kell a győzelemhez — **1-től 20-ig**"],
  ["**Vámpír**", "Minden **4. ütés** után **0,5 szív** vissza"],
  ["**Törhetetlen páncél**", "Törhetetlenség minden páncélon"],
  ["**Végtelen regen**", "Folyamatos **Regeneration II**"],
  ["**Random effektek**", "**10 másodpercenként** véletlen effektek"],
  ["**Nincs friendly fire**", "A csapattársat nem éri ütés, nyíl, poti"],
  ["**Loot**", "Csapatmódokban (2v2–5v5, party) a megölt ellenfél cuccai a földre esnek, és bárki felveheti"],
  ["**Random**", "Véletlenszerűen kiválaszt párat a fentiekből"]
]) }}

## Pályák

**8 pálya** van, és a kithez külön választható: **falu · sivatag · puszta · fantasy · overworld · vanilla · nether · end**.

Váltás: `/pvp map`. A **Bed** kit csak nether és end pályán játszható.

## Nézés

{{ tx.cmdtable([
  ["/spectate <játékos>", "Belenézel más meccsébe — jó tanulóeszköz."],
  ["/where",              "Az ellenfeleid 10 másodpercre felvillannak."],
  ["/pvp hide",           "Eltünteti a többieket a lobbyban."]
]) }}

## Tippek

- A **kit** és a **pálya** kombinációja sokat számít — kísérletezz, melyik váltáson jössz be a legjobban.
- A **statisztikád kitenként** külön áll: `/pvp stats`. A Centerben is megnézheted: [Statisztika](https://center.topixity.hu/statisztika).
- Tiszta gyakorláshoz kapcsold ki a módosítókat.

<!-- JAVÍTVA 2026-12-01 (audit): 8 pálya (config arena: + vanilla); új LOOT módosító (Modificator.LOOT);
     party-tag nem állhat táblára/quickmatch-be/duelbe (SignManager, ArenaManager: PARTY_CANNOT_IN_PARTY);
     a quickmatch csak 1v1 (ArenaManager: Gamemode.PVP1v1). -->
