{% import "/_lib/tx.md" as tx %}

# Rangok az SMP-n

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "Bronze · Golden · Ultimate"]
]) }}

<p class="tx-lead">A rang <strong>kényelmi</strong> előnyöket ad, nem harci erőt: több otthont, nagyobb területet, hosszabb angyalládát, pár hasznos parancsot. Minden magasabb rang tartalmazza az alatta lévők előnyeit.</p>

A rangokat a **[center.topixity.hu](https://center.topixity.hu)** oldalon veheted meg.

## Összesítő

{{ tx.table(["", "Rang nélkül", "Bronze", "Golden", "Ultimate"], [
  ["**Óradíj**",                "200 $ (az első 14 napban)", "20 $", "35 $", "50 $"],
  ["**Otthonok** (`/sethome`)", "1", "2", "3", "5"],
  ["**Enderláda**",             "3 sor", "4 sor", "5 sor", "6 sor"],
  ["**Saját birtokok**",        "5", "6", "7", "10"],
  ["**Összes chunk**",          "200", "300", "500", "1 000"],
  ["**Tagok birtokonként**",    "20", "30", "60", "100"],
  ["**Shop-terület chunk**",    "4", "6", "8", "12"],
  ["**Ládaboltok**",            "5", "10", "15", "25"],
  ["**Aktív aukciók**",         "1", "2", "3", "5"],
  ["**Angyalláda**",            "1 db · 5 perc", "2 db · 10 perc", "3 db · 20 perc", "5 db · 40 perc"],
  ["**Klán-otthon teleport**",  "500 $", "250 $", "ingyen", "ingyen"],
  ["**Napi jutalom**",          "Default", "+ Bronze", "+ Golden", "+ Ultimate"]
]) }}

## /rtp

{{ tx.table(["", "Rang nélkül", "Bronze", "Golden", "Ultimate"], [
  ["**Overworld cooldown**", "5 perc", "3 perc", "1 perc", "nincs"],
  ["**Overworld távolság**", "1 000–5 000", "1 000–10 000", "1 000–15 000", "2 000–25 000"],
  ["**Nether**",             "—", "—", "10 perc", "5 perc"],
  ["**End**",                "—", "—", "—", "30 perc"]
]) }}

## Teleport

{{ tx.table(["", "Rang nélkül · Bronze", "Golden", "Ultimate"], [
  ["**`/home`, `/tpa` cooldown**",  "5 perc", "nincs", "nincs"],
  ["**`/home`, `/tpa` bemelegítés**", "15 mp", "15 mp", "nincs"],
  ["**`/spawn`**",                  "3 mp bemelegítés · 5 perc 15 mp cooldown", "ugyanaz", "nincs várakozás"]
]) }}

A Golden és az Ultimate rang a Nether-portálon is **azonnal** átvisz.

## Parancsok és funkciók

{{ tx.table(["Rang", "Mit kapsz"], [
  ["**Bronze**",   "automatikus fakivágás (`/atc`), `/pvptoggle`, `/recipes`, másik játékosra ülés (GSit), tele szerverre is beléphetsz"],
  ["**Golden**",   "`/feed`, `/repair`, `/craft`, `/ec`, `/nick`, `/hat`, képek kirakása (`/if`, 15 kép), `/ignoreall`, színes chat, `/land map`, látogatók kitiltása a birtokodról (`/lands ban`), Nether `/rtp`"],
  ["**Ultimate**", "`/heal`, `/back`, `/near`, `/grave` (teleport a sírládádhoz), `/kittycannon`, 25 kép, End `/rtp`"]
]) }}

A parancsok cooldownját és árát az **[Alap parancsok](parancsok.md)** oldal „Kényelmi parancsok” táblázata mutatja.

{{ tx.note("info", "Ha lejár a rang",
   "A rangos előnyök a rang lejártával megszűnnek. A pénzért vagy Coinért vett extra bolthelyek viszont megmaradnak.") }}
