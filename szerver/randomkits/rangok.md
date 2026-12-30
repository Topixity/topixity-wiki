{% import "/_lib/tx.md" as tx %}

# Rangok

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Bronze · Golden · Ultimate"], ["", "Összeadódnak"]]) }}

<p class="tx-lead">A rangokat a <a href="https://center.topixity.hu/rangok">Centerben</a> veszed. A magasabb rang a kisebbek <strong>minden előnyét</strong> is megkapja. Ez a RandomKits külön előnyeinek a listája.</p>

## Előnyök rangonként

{{ tx.table(["Előny", "Rang nélkül", "Bronze", "Golden", "Ultimate"], [
  ["Ölésenkénti pénz", "200 $", "260 $", "340 $", "450 $"],
  ["Aukció: egyszerre hirdetett tárgy", "3", "6", "10", "15"],
  ["Széfek száma (`/vault`)", "1", "2", "3", "5"],
  ["Napi jutalom (`/jutalom`)", "Újonc kulcs", "+ Újonc kulcs, Kicsi zsák", "+ Veterán kulcs, Közepes zsák", "+ Legendás kulcs, Nagy zsák"],
  ["Heti rang-jutalom (`/jutalom`)", "–", "Veterán kulcs, Közepes zsák", "Legendás kulcs, Nagy zsák", "2× Legendás kulcs, 2× Nagy zsák"],
  ["XP-szorzó (állandó)", "–", "+10%", "+20%", "+50%"],
  ["Kit-háború bónusz-tárgy esélye", "–", "+6%", "+10%", "+15%"],
  ["VIP bánya", "–", "–", "✔", "✔"],
  ["Színes chat (alap színek)", "–", "✔", "✔", "✔"],
  ["Formázott chat (félkövér, dőlt, aláhúzott, áthúzott)", "–", "–", "✔", "✔"],
  ["Hex (RGB) színek a chatben", "–", "–", "–", "✔"],
  ["Tárgy-átnevezés színekkel (`/rename`)", "–", "✔", "✔ + formázás", "✔ + hex"],
  ["`/clear` (inventory kiürítése), `/disposal` (kuka), `/workbench`", "–", "✔", "✔", "✔"],
  ["`/ec` (ender láda), `/pweather`", "–", "–", "✔", "✔"],
  ["`/skull` (fejek)", "–", "–", "–", "✔"],
  ["`/spawn` várakozás nélkül", "–", "–", "✔", "✔"]
]) }}

{{ tx.note("info", "A napi jutalmak összeadódnak", "Az Ultimate rang a napi jutalmaknál az <strong>összes</strong> alacsonyabb rang jutalmát is megkapja: az Újoncét, a Bronze-ét és a Golden-ét is. A heti rang-jutalmaknál a rangodhoz tartozó sor jár.") }}

{{ tx.note("tipp", "Coinért rang nélkül is", "A VIP bánya, az extra széf és a Prémium Battlepass rang nélkül is megvehető Topix Coinért a <code>/coinbolt</code>-ban, és amit megveszel, a tiéd marad a lejáratig. Lásd: <a href='ladak.html'>Ládák és kulcsok</a>.") }}
