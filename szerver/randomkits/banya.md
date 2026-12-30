{% import "/_lib/tx.md" as tx %}

# Bányák és Ércváltó

{{ tx.pills([["brand", "RandomKits"], ["aqua", "7 bánya"], ["", "Magától újuló"]]) }}

<p class="tx-lead">A RandomKitsen a bányák <strong>maguktól újulnak</strong>: nem kell messzire menned nyersanyagért — kikotrod, kivárod, és megint tele van.</p>

## A bányák

{{ tx.table(["Bánya", "Hol van", "Újulás", "Ki mehet?"], [
  ["**Free bánya**", "A spawntól nyugatra", "10 percenként", "mindenki"],
  ["**VIP bánya**", "Kapuval zárt bánya", "10 percenként", "[VIP-jog](#vip-banya) birtokosa"],
  ["**Aréna-1 bánya**", "Az Aréna-1 alatt (két szint)", "30 percenként", "mindenki — PvP-terület"],
  ["**Aréna-2 bányái (4 db)**", "Az Aréna-2 területén", "10 percenként", "mindenki — PvP-terület"]
]) }}

Egy bánya újulásakor a benne lévő blokkok visszajönnek. Az **arénák bányái** PvP-területen vannak: ott harc közben bányászol, cserébe a vasérc gyakoribb — a Free bányában kb. **minden 7.** blokk vasérc, az Aréna-2 bányáiban **minden 4.**.

{{ tx.note("tipp", "Csákány a kitben", "Minden random kitben van csákány. A Hatékonyság varázslatot a szinted adja — lásd: <a href='kit.html'>Random kit</a>.") }}

## <a id="vip-banya"></a>VIP bánya

A VIP bányába **kapun** át jutsz be; ha nincs jogod, a falat látod, és nem tudsz átmenni. Jogot így kapsz:

- **Rang** — állandó belépés, lásd [Rangok](rangok.md).
- **Coinbolt** (`/coinbolt`) — időre szóló jog:

{{ tx.table(["Csomag", "Ár", "Naponta"], [
  ["VIP bánya (1 nap)", "490 TC", "490 TC"],
  ["VIP bánya (7 nap)", "1 990 TC", "284 TC (−42%)"],
  ["VIP bánya (30 nap)", "5 990 TC", "200 TC (−59%)"]
]) }}

Ha újra megveszed, a lejárat **összeadódik**.

- **Ládákból**: az Újonc, Kezdő, Veterán és Legendás ládák VIP-bánya időt is adhatnak (1 óra, 12 óra, 24 óra vagy 3 nap) — lásd [Ládák és kulcsok](ladak.md).

## Érc-váltó

A spawn boltsorán áll az **Ércváltó** (falusi-NPC). Pénzért vehetsz nyersanyagot, ha a bányászat nem elég gyors:

{{ tx.table(["Tétel", "Darab", "Ár"], [
  ["Szén", "16", "30 $"],
  ["Nyers vas", "16", "80 $"],
  ["Nyers arany", "16", "120 $"],
  ["Lazurit", "16", "40 $"],
  ["Smaragd", "1", "75 $"],
  ["Gyémánt", "1", "300 $"]
]) }}

A nyersanyagot a korlátozott [craftolás](terep.md#craftolas) blokkokká alakítja. Az Ércváltónál vásárolt tétel **küldetést** is teljesít (kezdő lánc, Battlepass).

## Bányász-statisztika

A kibányászott **ércek** száma külön statisztika: a <code>/stats</code> menüben látod, a toplista pedig a <code>/rktop ores</code>. A selyemérintéssel kivett érc több küldetésben nem számít.

## Parancsok

{{ tx.cmdtable([
  ["/rktop ores", "Az érc-toplista."],
  ["/stats [játékos]", "A statisztikád, benne a bányászott ércek."],
  ["/coinbolt", "VIP bánya és más jogok vásárlása Topix Coinért."]
]) }}
