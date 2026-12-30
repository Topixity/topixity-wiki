{% import "/_lib/tx.md" as tx %}

# Terep és szabályok

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Spawn · 2 aréna · 1v1"], ["", "Védett világ"]]) }}

<p class="tx-lead">A RandomKits <strong>egész világa védett</strong>: ami nincs külön engedélyezve, azt nem lehet bontani, építeni vagy bántani. Az arénák és a bányák a kivételek — itt tudod, hol mi megy.</p>

## A hely felépítése

{{ tx.table(["Hely", "Mit csinálsz ott", "PvP"], [
  ["**Spawn (hub)**", "Boltok, NPC-k, ládák, Ércváltó, Kit-háború. Dupla ugrás és gyorsítás.", "nincs"],
  ["**Aréna-1**", "Harc és bányászat az aréna alatti bányában. Félóránként visszaáll.", "van"],
  ["**Aréna-2**", "A nagyobb aréna: KOTH-zóna, boss-aréna, négy bánya, Airdrop.", "van"],
  ["**Free bánya**", "A spawntól nyugatra; bárki bányászhat.", "nincs"],
  ["**VIP bánya**", "[VIP-jog](banya.md#vip-banya) kell a belépéshez.", "nincs"],
  ["**1v1 szoba**", "Csak ketten fér be: tiszta kettős harc.", "van"],
  ["**Kit-háború világ**", "Csak a Kit-háború idején, külön világ.", "van"]
]) }}

A spawnról **leugrasz** az arénákba (a korláton átugorva). Újraéledéskor a spawnra kerülsz.

## Mit szabad az arénában?

- **PvP**: van; a kütyük is működnek.
- **Építés**: tehetsz le blokkot, de az **eredeti terepet nem törheted**. A lerakott blokkok **15 perc múlva eltűnnek**.
- **Pókháló**: 8 másodperc után eltűnik. **Víz és láva**: 15 másodperc után eltűnik.
- **Enderpearl, tűzgyújtás, TNT, ládák, ajtók**: használhatók. A lerakott **TNT azonnal begyullad**, és a sebzése mérsékelt.
- **Esés**: sebez. Ha leugrasz a spawnról (nem-PvP területről), **5 másodpercig** nem sebez az esés.
- **Robbanás**: az eredeti terepben nem tesz kárt (kivéve a bányákban).

## Mit szabad a spawnon?

- **Nincs PvP, nincs építés, nincs bontás.**
- A **kütyük le vannak tiltva**.
- **Dupla ugrás**: ugrás közben nyomd meg újra az ugrás gombot — egyszer tudsz a levegőben ugrani (kb. másodpercenként).
- **Gyorsítás**: a spawnon gyorsabban futsz. Ki- és bekapcsolod: <code>/rkspeed</code>.
- **Regeneráció**: a védett, nem-PvP területen másodpercenként gyógyulsz.

## Craftolás

A craftolás **korlátozott**: csak a nyersanyag-átváltások működnek (vas-, arany-, réz-, gyémánt-, smaragd-, lazurit-, redstone- és szénblokk, és vissza). A **munkapad, az üllő, a köszörű és az ender láda** mindenhol használható; az üllő nem kopik.

## 1v1 szoba

Egy külön kis szoba, **legfeljebb két játékos** fér be egyszerre; a kapuja az aréna északi üvegfalán nyílik. Itt:

- **harc közben nem lehet kilépni** a szobából;
- lerakhatsz **vizet, lávát és pókhálót** (rövid idő után eltűnnek);
- a kütyük és az enderpearl működik.

## Az Aréna-1 újraépül

Az Aréna-1 **30 percenként** visszaáll az eredeti állapotába, így az épített rész és a bánya is újul. Előtte **60, 30, 10 és 5 másodperccel** figyelmeztetést kapsz (chat + title), és a bent lévőket a rendszer **a spawnra teszi**. A szerver **naponta 06:00-kor** újraindul.

## Harc közbeni szabályok

- **Harc-jelző**: a harc alatt az 1v1 szobát nem hagyhatod el.
- **Ölés-védelem**: ugyanazt a játékost egy percen belül újra megölve nem számít az ölés (nincs pénz, nincs killstreak).
- **Halál után** új random kit jön.

{{ tx.note("figyelem", "Fair play", "A hibák és kiskapuk kihasználása (dupe, kit-farm, alt-farm) szankciót von maga után — a szabályzat a Topixity minden szerverére érvényes: <a href='../../szabalyzat.html'>Szabályzat</a>.") }}

## Parancsok

{{ tx.table(["Parancs", "Mit csinál"], [
  ["<code>/spawn</code>", "Teleport a spawnra (rövid várakozás után)."],
  ["<code>/rkspeed [on&#124;off]</code>", "A spawn-gyorsítás ki- és bekapcsolása."],
  ["<code>/rktop</code>", "Toplisták — lásd [Statisztika](statisztika.md)."],
  ["<code>/stats [játékos]</code>", "A statisztika-menü."]
]) }}
