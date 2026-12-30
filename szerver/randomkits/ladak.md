{% import "/_lib/tx.md" as tx %}

# Ládák és kulcsok

{{ tx.pills([["brand", "RandomKits"], ["aqua", "5 láda · 5 kulcs"], ["", "Coinbolt + lootbox"]]) }}

<p class="tx-lead">A RandomKits legfőbb jutalma a <strong>kulcs</strong>: a spawnon álló <strong>ládákat</strong> nyitod vele. Minden küldetés, esemény és boss kulcsot ad — és Topix Coinért is vehetsz.</p>

## A ládák

A ládák a spawnon vannak. **Bal klikk** a ládára: **előnézet** (megnézheted, mi lehet benne). **Jobb klikk** kulccsal: kinyitás.

{{ tx.table(["Láda", "Kulcs", "Mit ad főleg"], [
  ["**Kezdő láda**", "Kezdő kulcs", "Kezdő szintű felszerelés (sisak, mellvért, nadrág, csizma, kard, balta, csákány), harci por, pókháló, búra, aranyalma, pénzeszsák, booster, VIP bánya (1, 12, 24 óra)."],
  ["**Újonc láda**", "Újonc kulcs", "Újonc szintű felszerelés, harci por, pókháló, nyúlláb, aranyalma, pénzeszsák, booster, VIP bánya (1, 12 óra)."],
  ["**Veterán láda**", "Veterán kulcs", "Veterán szintű felszerelés, zűrzavar rúd, csere hógolyó, nyúlláb, pénzeszsák, booster, VIP bánya (1 óra – 3 nap)."],
  ["**Legendás láda**", "Legendás kulcs", "Legendás szintű felszerelés, csere hógolyó, suhanó toll, turbó cukor, harci por, kamu enderpearl, nyúlláb, pénzeszsák, booster, VIP bánya (12 óra – 3 nap)."],
  ["**KOTH láda**", "KOTH kulcs", "Legendás szintű felszerelés és csákány, harci por, turbó cukor, kamu enderpearl, nyúlláb, csere hógolyó, suhanó toll, aranyalma, Notch-alma, totem."]
]) }}

A **felszerelések** (kard, balta, csákány, páncél) szintje a ládával nő (Kezdő → Legendás). A **booster** egy időre megnöveli a pénz- vagy az XP-szerzésed.

## Honnan kapsz kulcsot?

{{ tx.table(["Forrás", "Kulcs"], [
  ["Napi jutalom (`/jutalom`)", "Újonc – Legendás, a rangodtól függően"],
  ["Kezdő küldetéslánc (`/kezdoquest`)", "Kezdőláda- és Újoncláda-kulcs, fődíj: Veterán kulcs"],
  ["Grind-küldetések (`/grind`)", "3× Újonc kulcs bónusz"],
  ["Battlepass", "Újonc, Kezdő, Veterán, Legendás és KOTH kulcs"],
  ["Napi boss", "Újonc, Veterán vagy Legendás kulcs a boss erejétől függően"],
  ["Kit-háború", "Újonc, Kezdő vagy Veterán kulcs a helyezésért"],
  ["Airdrop", "Kezdő és Újonc kulcs; Legendás kulcs-töredék"],
  ["KOTH", "6× KOTH kulcs a győztesnek"],
  ["Coinbolt (`/coinbolt`)", "Mind a négy fajta, csomagban (lásd lent)"]
]) }}

## Kulcs-töredékek és a Töredék-váltó

Bizonyos jutalmak **kulcs-töredéket** adnak. A töredékeket a spawn **Töredék-váltó** NPC-jénél válthatod kulcsra:

{{ tx.table(["Töredék", "Mennyi kell", "Kulcs"], [
  ["Kezdőláda-töredék", "4 db", "1 Kezdőláda-kulcs"],
  ["Legendás kulcs-töredék", "10 db", "1 Legendás kulcs"]
]) }}

## Coinbolt: kulcsok

A <code>/coinbolt</code> a Topix Coinnal (TC) fizetős bolt. A nagyobb csomag darabra olcsóbb:

{{ tx.table(["Kulcs", "5 db", "10 db", "20 db"], [
  ["**Kezdő**", "290 TC", "490 TC", "890 TC"],
  ["**Újonc**", "490 TC", "890 TC", "1 690 TC"],
  ["**Veterán**", "790 TC", "1 390 TC", "2 690 TC"],
  ["**Legendás**", "1 190 TC", "2 090 TC", "3 890 TC"]
]) }}

Topix Coint a [Centerben](https://center.topixity.hu/coin) szerzel. A Coinbolt **jogokat** is árul: VIP bánya (lásd [Bányák és Ércváltó](banya.md#vip-banya)), extra széf ([Pénz és kereskedés](gazdasag.md)) és a Prémium Battlepass ([Battlepass](battlepass.md)).

## Pénzeszsákok

A **pénzeszsák** egy zsák, jobb klikkre véletlen összeget ad (animációval):

{{ tx.table(["Zsák", "Összeg", "Honnan"], [
  ["**Kicsi pénzeszsák**", "1 000 – 5 000 $", "Kezdő és Újonc láda, Airdrop, napi jutalom"],
  ["**Közepes pénzeszsák**", "2 500 – 10 000 $", "Veterán és Legendás láda, Airdrop, napi jutalom"],
  ["**Nagy pénzeszsák**", "5 000 – 15 000 $", "KOTH, napi boss, napi jutalom"]
]) }}

## Lootbox

A <code>/coinbolt</code>-ban kétféle **lootbox** kapható. Kézben jobb klikkel nyitod, egy nyitásban **több jutalmat** adnak, és mindegyikben van egy **bónusz** esély:

{{ tx.table(["Lootbox", "Ár (1 / 3 / 5 db)", "Egy nyitásban", "Főbb jutalmak"], [
  ["**AURORA**", "1 190 / 2 990 / 4 590 TC", "6 tétel", "Kezdő, Veterán és Legendás kulcs, pénz- és XP-booster, töredékek, AURORA sisak / csizma / csákány (Védelem IV, Hatékonyság VI, Szerencse III)"],
  ["**TOPIX**", "1 990 / 4 990 / 7 690 TC", "8 tétel", "2× Veterán, Legendás és KOTH kulcs, pénz- és XP-booster (+150%, 2 óra), töredékek, TOPIX sisak / csizma / csákány (Védelem V, Hatékonyság IX, Szerencse V)"]
]) }}

{{ tx.note("tipp", "Bónusz", "Mindkét lootbox bónusz-ládájában ritkább jutalom is van (nagyobb booster, több Legendás kulcs, extra csákány, újabb lootbox).") }}
