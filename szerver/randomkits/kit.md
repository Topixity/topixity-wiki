{% import "/_lib/tx.md" as tx %}

# Random kit

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Belépéskor és halál után"], ["warn", "Szint-függő"]]) }}

<p class="tx-lead">Nem te választod a felszerelésed: <strong>belépéskor és minden újraéledéskor</strong> a szerver összeállít neked egy random kitet. A szinted emelkedésével egyre jobb esélyekkel kapsz gyémánt- és netherit-darabokat.</p>

## Mi van a kitben?

Minden kit ugyanabból a vázból épül, a fém-szintet darabonként sorsolja a rendszer (vas, gyémánt vagy netherit):

{{ tx.table(["Tárgy", "Mennyi", "Esély"], [
  ["Páncél (sisak, mellvért, nadrág, csizma)", "4 db, mindegyik külön sorsolva", "100%"],
  ["Fegyver (kard vagy balta)", "1 db", "100%"],
  ["Csákány", "1 db", "100%"],
  ["Távolsági fegyver (íj vagy számszeríj) + nyíl", "1 db + 16–32 nyíl", "100%"],
  ["Pajzs", "1 db", "60%"],
  ["Étel (sült marha vagy aranyrépa)", "20–32 db", "100%"],
  ["Aranyalma", "1–3 db", "100%"],
  ["Blokkok (kő és deszka)", "64 + 64 db", "100%"],
  ["Pókháló", "3–7 db", "100%"],
  ["Vizes- és lávás vödör", "1 + 1 db", "100%"],
  ["TNT", "2–4 db", "50%"],
  ["Kütyü", "1 db a 9-ből", "100%"]
]) }}

A fegyverek, a páncél és a csákány a szinteddel kapnak varázslatot (Védelem, Élesség, Hatékonyság, Törhetetlenség) — lásd a következő táblát. A sorsolás szerencse is: ugyanazon a szinten is lehet gyengébb és erősebb kit.

## Szerencse-sáv: a szinted számít

A kit minősége a **szintedtől** függ (<code>/level</code>). Szintet ölésből, bányászásból és küldetésekből kapsz. Minél magasabb a szinted, annál több a gyémánt és a netherit, nagyobb a varázslat-szint, és több pókháló meg aranyalma jön:

{{ tx.table(["Szint", "Vas", "Gyémánt", "Netherit", "Pókháló", "Aranyalma", "Varázslat-szint (vas / gyémánt / netherit)"], [
  ["1", "85%", "15%", "–", "3–7", "1–3", "–"],
  ["5", "82,3%", "17,7%", "–", "3–8", "1–3", "1 / 1 / –"],
  ["10", "78,9%", "21,1%", "–", "4–9", "1–4", "2 / 1 / –"],
  ["15", "75,6%", "24,4%", "–", "5–11", "2–4", "2 / 2 / –"],
  ["20", "72,2%", "27,8%", "–", "6–12", "2–5", "3 / 2 / –"],
  ["25", "63,8%", "31,2%", "5%", "7–14", "2–5", "3 / 2 / –"],
  ["30", "54,5%", "34,5%", "11%", "7–15", "2–6", "3 / 2 / 1"],
  ["40", "35,7%", "41,3%", "23%", "9–18", "3–6", "3 / 2 / 1"],
  ["45", "26,4%", "44,6%", "29%", "10–19", "3–7", "3 / 2 / 2"],
  ["50", "17%", "48%", "35%", "10–20", "3–7", "3 / 2 / 2"]
]) }}

A százalék **darabonként** értendő: minden páncél-darab és minden fegyver külön sorsolódik. A 50. szinten a TNT esélye is 50%-ról 60%-ra nő. A maximális szint 50.

## Ritka kitek

Ha a sorsolt kitben sok a magasabb fém-szint, a kit **ritka**, **epikus** vagy **legendás** lesz. Az epikus és a legendás sorsolásról az egész szerver üzenetet kap, és hangot hallasz.

## Napi ritka kit

Naponta egy **napi ritka kit** van kijelölve, amit kitenként **3% eséllyel** kaphatsz meg bármelyik sorsoláskor. Az aktuálisat a <code>/randomkits featured</code> mutatja, a váltásról chat-üzenet szól. A lehetséges ritka kitek:

{{ tx.table(["Kit", "Tartalom"], [
  ["**Árnyvadász**", "Netherit, 3. szintű varázslatok, 3 kütyü (kamu enderpearl, csere hógolyó, zűrzavar rúd), 6 enderpearl"],
  ["**Gyémánt Vihar**", "Gyémánt, 5. szintű varázslatok, suhanó toll és csáklya, 8 enderpearl, 4 aranyalma"],
  ["**A Kiválasztott**", "Netherit, 5. szintű varázslatok, harci por és búra, 2 Notch-alma, 2 totem"],
  ["**Netherit Bajnok**", "Full netherit, Védelem IV, Élesség IV, turbó cukor és harci por, 1 Notch-alma, 1 totem"],
  ["**Ostromló**", "Netherit, 3. szintű varázslatok, búra és nyúlláb, 16 TNT, 32 obszidián"]
]) }}

## Kit-adatok: <code>/kitinfo</code>

A <code>/kitinfo &lt;kit&gt;</code> megmutatja egy kit nevét, a tárgyak számát és hogy mikor jár. A választható kitek: az **alap** és a szint-sávok (pl. „Szint 25+”).

## Újrasorsolás: <code>/rkreroll</code>

Nem tetszik a kited? **Minden kitet egyszer** újrasorsolhatsz pénzért. A művelet a kitet eldobja, és újat ad:

- **Csak érintetlen** kit sorsolható újra: ha már használtál vagy eldobtál belőle, nem megy.
- **Harc közben** nem lehet.
- Az ár **naponta** növekszik, ahogy sorsolsz: 5 000 $ → 20 000 $ → 50 000 $ → 150 000 $, utána tovább nő. A napi számláló éjfélkor nullázódik (magyar idő).
- A parancs először az árat mutatja; megerősítés a kattintható gombbal vagy a <code>/rkreroll igen</code>-nel (15 másodperced van).
- **Ingyen újrasorsolást** kaphatsz a kezdő küldetések fődíjából és a Battlepass-ból — ezek az első sorsolásnál fogynak el.

{{ tx.note("tipp", "Mikor érdemes?", "Ha a mai ritka kit netherit, és a sima kitedben vas van, a 5 000 $ gyorsan megtérül — de a kitet csak akkor dobhatod újra, ha még nem nyúltál hozzá.") }}

## Parancsok

{{ tx.cmdtable([
  ["/kitinfo <kit>", "Egy kit adatai (név, tárgyszám, mikor jár)."],
  ["/rkreroll", "A kit újrasorsolása pénzért — előbb az árat mutatja."],
  ["/rkreroll igen", "A felajánlott újrasorsolás megerősítése."],
  ["/randomkits featured", "A mai ritka kit megtekintése."],
  ["/level", "A szinted és az XP-d."]
]) }}
