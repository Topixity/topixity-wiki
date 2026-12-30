{% import "/_lib/tx.md" as tx %}

# PVP

{{ tx.pills([["brand", "PVP"], ["aqua", "1v1 – 5v5"], ["", "26 kit"], ["warn", "Ranked torna"]]) }}

<p class="tx-lead">A Topixity <strong>PVP</strong> szerver — gyors tempójú, kit-alapú harci szerver. Nem kell semmit összeraknod: a felszerelés kész, csak válassz kitet és pályát.</p>

Meccset a lobby **aréna-tábláiról** vagy a **gyorskeresővel** indítasz. A vanilla harci mechanikákat (crystal, axe-shield, pot PvP) ugyanúgy támogatja, mint a gameplay-módosító kiteket — és a szabályokon is csavarhatsz a **módosítókkal**. Ha már megy a harc, mérd magad a **ranked tornán**.

## Aloldalak

{{ tx.cards([
  ["Meccsek",     "Meccsek és arénák", "meccsek.html",  "Táblák, gyorskeresés, játékmódok, módosítók és pályák."],
  ["Felszerelés", "Kitek",             "kitek.html",    "26 kész kit, kit-előnézet, saját kit és a megjelenés."],
  ["Csapat",      "Party rendszer",    "party.html",    "Party, party-chat, csapat- és FFA-meccs, publikus party."],
  ["Verseny",     "Ranked torna",      "ranked.html",   "Svájci rendszerű torna ELO-val, szintekkel és ranglistával."],
  ["Event",       "UHC event",         "uhc.html",      "Ultra Hardcore: arany fej, lépcsőzetesen szűkülő határ, autosmelt."],
  ["Referencia",  "Parancsok",         "parancsok.html","A PVP szerver összes játékos-parancsa."]
]) }}

{{ tx.note("tipp", "A szerver saját súgója", "A játékban a <code>/help</code> (vagy <code>/?</code>, <code>/infok</code>) egy GUI-t nyit ugyanezekkel a témákkal — ha bent vagy, onnan gyorsabb.") }}

## Rangok a PVP-n

A rangot a [Centerben](https://center.topixity.hu/rangok) veszed; a magasabb rang a kisebbek minden előnyét is megkapja. A PVP-n ezt adják:

{{ tx.table(["Előny", "Rang nélkül", "Bronze", "Golden", "Ultimate"], [
  ["Saját kit helyek", "3", "4", "5", "7"],
  ["Party max. létszám", "10 fő", "12 fő", "14 fő", "18 fő"],
  ["Armor trim a szettedre minden meccsben (`/pvp trim`)", "–", "✔", "✔", "✔"],
  ["Előnyben a gyorskeresésben (`/pvp quick`)", "–", "✔", "✔", "✔"],
  ["Színes chat", "–", "✔", "✔", "✔"],
  ["`/duel ignore` — max. 10 játékos nem hívhat ki", "–", "✔", "✔", "✔"],
  ["Ranked: 1. köri ellenfél választása, heti 1 saját torna", "–", "✔", "✔", "✔"],
  ["Pajzs-díszítés (`/pvp shield`) — 14 minta + saját minta", "–", "–", "✔", "✔"],
  ["Kill- és death-effektek (`/pvp effect`) — 12 effekt", "–", "–", "✔", "✔"],
  ["Formázott chat (félkövér, dőlt…)", "–", "–", "–", "✔"],
  ["`/mute` — max. 30 perc, 2 óránként egyszer", "–", "–", "–", "✔"]
]) }}

Minden rang: egyedi prefix, és belépés akkor is, ha tele a szerver.

{{ tx.note("info", "Coinért rang nélkül is", "A <code>/shop</code> Coinboltban Topix Coinért (TC) további pajzs-mintákat, kill- és death-effekteket és Ranked belépőt vehetsz — ezekhez nem kell rang, és amit megveszel, a tiéd marad.") }}

## Tiltott modok

A versenyeink fair play-e érdekében minden népszerű cheat-kliens és előnyt adó mod tiltott. Részletes lista: **[Tiltott modok](../../tiltott-modok.md)**.
