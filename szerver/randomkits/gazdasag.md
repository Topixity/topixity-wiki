{% import "/_lib/tx.md" as tx %}

# Pénz és kereskedés

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Pénz ($) + Topix Coin (TC)"], ["", "Aukció · Trade · Széf"]]) }}

<p class="tx-lead">A RandomKitsen kétféle pénzed van: a szerver saját <strong>pénze ($)</strong>, amit harcból és bányászatból szerzel, és a hálózati <strong>Topix Coin (TC)</strong>, amit a Centerben veszel, és a Coinboltban költesz.</p>

{{ tx.note("info", "A $ szerverenként külön van", "A RandomKitsen szerzett pénz csak itt él; a másik szerverek egyenlege külön számolódik. A TC viszont minden szerveren ugyanaz.") }}

## Honnan lesz pénz?

{{ tx.table(["Forrás", "Mennyi"], [
  ["**Játékos megölése**", "200 $ ölésenként; rangtól függően 260 / 340 / 450 $ — lásd [Rangok](rangok.md)"],
  ["**Pénzeszsákok**", "1 000 – 15 000 $ — lásd [Ládák és kulcsok](ladak.md)"],
  ["**Kezdő lánc és grind**", "Lépésenként 100 – 2 500 $ — lásd [Küldetések](kuldetesek.md)"],
  ["**Battlepass**", "Szintenként 150 – 3 000 $ — lásd [Battlepass](battlepass.md)"],
  ["**Aukció**", "A te tárgyaid eladása másoknak"],
  ["**Coinflip**", "Szerencsejáték egy másik játékos ellen"]
]) }}

## Aukció: <code>/ah</code>

Az **aukciósház** a játékosok közti piac. A saját tárgyadat a kezedben tartva hirdeted:

- <code>/ah sell &lt;ár&gt; [darab]</code> — a kezedben lévő tárgy eladása (a minimum ár **10 $**);
- <code>/ah</code> — a piac megnyitása; <code>/ah search &lt;szöveg&gt;</code> keresés; <code>/ah view &lt;játékos&gt;</code> egy játékos tételei; <code>/ah history</code> a tranzakcióid.

A hirdetés **24 óráig** él; a lejárt tárgyat **neked kell kivenned**. Egyszerre megengedett hirdetések száma a rangodtól függ:

{{ tx.table(["Rang", "Hirdetés"], [
  ["Rang nélkül", "3"],
  ["Bronze", "6"],
  ["Golden", "10"],
  ["Ultimate", "15"]
]) }}

## Trade: <code>/trade</code>

Két játékos közti biztonságos csere.

- <code>/trade &lt;játékos&gt;</code> — cserekérés küldése (vagy **Shift + jobb klikk** a másik játékosra);
- <code>/trade accept &lt;játékos&gt;</code> / <code>deny &lt;játékos&gt;</code> — elfogadás vagy elutasítás;
- <code>/trade toggle</code> — a kérések tiltása és engedélyezése.

## Széf: <code>/vault</code>

A **széf** (<code>/vault</code> vagy <code>/pv</code>) egy extra tároló. A széfek száma a rangodtól függ; a zárt széfeket látod, de nem nyithatod.

{{ tx.table(["Rang", "Széf"], [
  ["Rang nélkül", "1"],
  ["Bronze", "2"],
  ["Golden", "3"],
  ["Ultimate", "5"]
]) }}

**Extra széf**: a Coinboltban a **következő zárt széfedet** időre megnyithatod — **5 nap: 490 TC**, **10 nap: 1 490 TC**. Összesen legfeljebb 5 széfed lehet. Egy adott széf számára: <code>/vault &lt;szám&gt;</code>.

## Utalvány: <code>/withdraw</code>

A pénzedet vagy az XP-det **utalvánnyá** (papírrá) válthatod, hogy átadd valakinek, vagy biztonságban tartsd. Jobb klikkre visszaváltod.

- **Dollár utalvány**: legalább **100 $**, legfeljebb 1 000 000 $; a kivételkor **2% adó** terheli.
- **XP utalvány**: legalább 10 XP, adó nélkül.

A <code>/bytewithdraw help</code> az összes alparancsot kilistázza.

## Coinflip: <code>/cf</code>

Két játékos tétet tesz, és a nyertes viszi a pénzt. Az ajánlatot egy játékos hirdeti, a másik a menüből elfogadja.

- <code>/cf</code> — a menü megnyitása;
- <code>/cf create &lt;összeg&gt;</code> — ajánlat (min. **100 $**, max. **1 000 000 $**);
- <code>/cf cancel</code> — a saját ajánlatod visszavonása; <code>/cf hide</code> — az értesítések ki- és bekapcsolása.

A nyeremény után **5% adó** jár. A 10 000 $ feletti tétek eredményét a szerver kihirdeti.

## Bounty: <code>/bounty</code>

Fejpénzt tűzhetsz ki egy játékosra; aki megöli, megkapja.

- <code>/bounty</code> — a kitűzött fejpénzek menüje;
- <code>/bounty new &lt;játékos&gt; &lt;összeg&gt;</code> — fejpénz kitűzése;
- <code>/bounty top</code> — a legtöbbet érő célpontok; <code>/hunters</code> — a legjobb vadászok.

## Lottó: <code>/lottery</code>

Szelvényt veszel, és egy sorsoláson nyerhetsz a közös potból.

- Szelvény ára: **500 $**; játékosonként legfeljebb **5** szelvény.
- Legalább **2 játékos** kell a sorsoláshoz; a nyereményből **10% adó** marad a szerveren.
- <code>/lottery</code> (menü), <code>/lottery buy</code>, <code>/lottery status</code>.

## Booster: <code>/axboosters</code>

A **boosterek** (pénz- és XP-szorzók, időre) a ládákból és a lootboxokból jönnek; a rangod is ad állandó XP-szorzót (lásd [Rangok](rangok.md)). A menüben látod az aktívakat és a fel nem használtakat.

## Csapatok: <code>/team</code>

A <code>/team</code> csapatot ad barátaidnak. A spawn **Csapatok** NPC-je a parancsokat menüben magyarázza.

{{ tx.table(["Parancs", "Mit csinál"], [
  ["`/team create <név>`", "Új csapat."],
  ["`/team invite <játékos>`", "Meghívás (admin)."],
  ["`/team join <csapat>`", "Belépés meghívásra."],
  ["`/team leave`", "Kilépés."],
  ["`/team chat`", "Csapat-chat be/ki. Egy üzenet: `! <üzenet>`."],
  ["`/team ally <csapat>`", "Szövetség kérése (tulaj); a szövetségeseknek: `? <üzenet>`."],
  ["`/team bal`, `deposit`, `withdraw`", "A csapat kasszája."],
  ["`/team echest`", "Csapat-láda."],
  ["`/team top`, `baltop`", "Toplisták."]
]) }}

{{ tx.note("figyelem", "Bázis és warp", "A csapat-bázis (<code>/team home</code>), a csapat-warp és az újraéledési horgony ezen a szerveren <strong>le van tiltva</strong>.") }}
