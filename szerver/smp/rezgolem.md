{% import "/_lib/tx.md" as tx %}

# Copper Golem

{{ tx.pills([
  ["brand", "SMP"]
]) }}

<p class="tx-lead">A Copper Golem <strong>magától szortírozza a cuccodat</strong>: kivesz egy Copper Chestből mindent, amit megadtál neki, és szétviszi a megfelelő ládákba. Te csak azt állítod be, melyik item hová menjen.</p>

## Röviden

1. Van egy **forrás láda** (Copper Chest) — ide dobálod a vegyes cuccot.
2. Van egy vagy több **cél láda** (sima láda vagy dupla láda) — ide kerül a szortírozott cucc.
3. A gólem menüjében minden **tabhoz** megadod, melyik itemek tartoznak oda (**szűrő**), és melyik a cél láda.
4. A gólem a forrásból kivesz minden szűrőnek megfelelő itemet, és bepakolja a tab cél ládájába. Nincs indító gomb: amint minden be van állítva, dolgozik.

**Fontos:** a megépített gólem alapból **sima, vanilla gólem** marad (díszként is jó). A beállításhoz előbb **aktiválnod** kell: **Copper Stickkel jobb klikk** a gólemre.

A gólem parancsa `/fcg`, de `/coppergolem` és `/fancycoppergolem` néven is működik ([lásd lent](#parancsok)).

Példa: az 1. tab szűrői a vasrúd és az aranyrúd, a cél láda az „Ércek” láda. A 2. tab szűrője a kő és a mészkő, a cél láda az „Építőanyag” láda. Ami a forrásba kerül, a gólem a két ládába osztja szét.

## Mi kell hozzá?

{{ tx.table(["Mi", "Mire kell", "Honnan van"], [
  ["**Copper Golem**", "ő végzi a munkát", "vanilla építés: réz blokk + faragott tök a tetejére; a Copper Stickkel aktiválod"],
  ["**Copper Chest**", "a forrás láda", "a vanilla Copper Chest (bármilyen oxidáltságú, viaszolt is jó)"],
  ["**Sima láda**", "a cél láda", "`Chest` vagy `Trapped Chest`, dupla is lehet"],
  ["**Copper Stick**", "ezzel aktiválod és irányítod a gólemet", "craftolhatod (lásd lent)"]
]) }}

### Copper Stick craft

Négy **réz rúd** (Copper Ingot) plusz alakban, középen egy **bot**:

```text
  réz
réz bot réz
  réz
```

Az eszköz egy rézásó **Unbreaking III** varázslattal, **128** használatig bírja. Üllőn **réz nuggettel** javíthatod.

## Beállítás lépésről lépésre

{{ tx.steps([
  ["Építsd meg a gólemet",
   "Építs egy vanilla Copper Golemet. Alapból <strong>sima, vanilla gólem</strong> marad: díszként is használhatod, oxidálódhat és idővel szoborrá is válhat. A rendszer csak akkor kezeli, ha te aktiválod."],
  ["Aktiváld a Copper Stickkel",
   "Fogd a Copper Sticket (a craftja fent van), és <strong>jobb klikk a gólemre</strong>: ettől lesz a tiéd. Csak olyan gólemet tudsz aktiválni, amit az adott területen (például claimben) használhatsz."],
  ["Nevezd el",
   "Az aktiválás után <strong>30 másodperced</strong> van beírni a chatbe a gólem nevét (betű, szám, <code>_</code>, <code>-</code>, szóköz, max. 24 karakter). Ha egy <code>-</code> jelet írsz, vagy nem írsz semmit, automatikus nevet kap (például <code>Neved_1</code>). A nevek a saját gólemjeid között egyediek."],
  ["Nyisd meg a menüt",
   "Fogd a Copper Sticket, és <strong>jobb klikk a gólemre</strong>. Parancsból: <code>/fcg menu &lt;gólem neve&gt;</code>. Ha más gólemjéhez kaptál kezelési jogot: <code>/fcg menu &lt;gólem neve&gt; &lt;tulajdonos neve&gt;</code>."],
  ["Forrás láda",
   "Ha a gólem alatt Copper Chest áll (építéskor általában ott marad), azt a gólem magától forrásnak veszi. Ha nem, vagy másikat akarsz: a menüben kattints a <strong>Copper Chest</strong> gombra (alsó sor közepe), majd a Copper Stickkel <strong>jobb klikk</strong> a kívánt Copper Chestre."],
  ["Válassz tabot",
   "A menü felső két sorában a tabok vannak. Kattints arra, amelyiket be akarod állítani — az aktív tab ikonja piros üveg."],
  ["Add meg a szűrőket",
   "Kattints a <strong>saját inventorydban</strong> lévő itemre: a tab szűrői közé felkerül belőle egy másolat. A valódi itemed nem mozdul, nem tűnik el. Törölni úgy tudsz, hogy a menüben a szűrő-itemre kattintasz."],
  ["Jelöld ki a cél ládát",
   "Kattints a <strong>zöld gyapjúra</strong> (jobb alsó sarok). A menü bezárul, utána a Copper Stickkel <strong>jobb klikk</strong> a cél ládára. A kiválasztott láda mindig az éppen aktív tabé."],
  ["Kész",
   "Amint egy tabnál megvan a forrás, a cél láda és legalább egy szűrő, a tab <strong>aktív</strong>. Dobj cuccot a forrás ládába, és figyeld, ahogy a gólem viszi."]
]) }}

{{ tx.note("tipp", "A beállításaid nem vesznek el",
   "A szűrők és a beállítások a menü bezárásakor mindig megmaradnak. A piros gyapjúval nyugodtan bezárhatod a menüt, nem törlődik semmi.") }}

## A menü

A menü 6 soros, az alsó sorban vannak a vezérlők:

{{ tx.table(["Hol", "Mi", "Mit csinál"], [
  ["Felső 2 sor", "**Tabok**", "Kattintással választasz tabot. A szürke üveg: ez a tab még nem elérhető neked."],
  ["Középső 3 sor", "**Szűrők**", "Tabonként legfeljebb 27 item. Rákattintasz → törlődik a szűrők közül."],
  ["Alsó sor bal sarok", "**Piros gyapjú**", "Bezárja a menüt. Minden beállításod megmarad."],
  ["Alsó sor, 3. slot", "**Rézrúd**", "A gólem adatai: tulajdonos, állapot, forrás, hány tab aktív."],
  ["Alsó sor közepe", "**Copper Chest**", "Forrás láda kijelölése."],
  ["Alsó sor jobb sarok", "**Zöld gyapjú**", "Cél láda kijelölése az aktív tabhoz."]
]) }}

A menü 5 perc tétlenség után magától bezárul. Egyszerre csak egy gólem-menüd lehet nyitva.

## Tabok

Egy tab = egy **cél láda** + a hozzá tartozó **szűrők**. A gólem a tabokat sorban járja: 1. tab, 2. tab, 3. tab … az utolsó aktív tab után újra az elsőre áll rá. Amelyik tabnak nincs cél ládája vagy szűrője, azt átugorja.

A tabok száma a rangodtól függ:

{{ tx.table(["Rang", "Tabok száma"], [
  ["Alap (rang nélkül)", "6"],
  ["Bronze", "8"],
  ["Golden", "10"],
  ["Ultimate", "12"]
]) }}

Egy cél láda egyszerre csak **egy tabhoz** tartozhat. Dupla ládánál a két fele együtt számít egy ládának.

## Hogyan szűr?

- A **sima item** szűrő (például vasrúd) **minden** olyan vasrudat elvisz, aminek nincs egyedi neve vagy varázslata.
- Ha a szűrő **megnevezett vagy varázsolt** item, a gólem csak a vele **pontosan egyező** itemet viszi el. Ugyanígy a sima szűrő nem viszi el a megnevezett változatot.

## Mennyit visz egyszerre?

Egy fuvarban ennyit emel ki a gólem a forrásból — ha több van, a következő körben viszi a többit. A korlát a rangodtól függ:

{{ tx.table(["Rang", "Hány féle item egy fuvarban", "Egy féléből legfeljebb"], [
  ["Alap, Bronze, Golden", "**egy** féle (amelyiket a ládában elsőként talál)", "**64** darab"],
  ["Ultimate", "**több** féle egyszerre", "**256** darab féleségenként"]
]) }}

## Sétáló és azonnali üzemmód

{{ tx.table(["Üzemmód", "Mit csinál a gólem"], [
  ["**Sétáló** *(alapból ez van)*", "Tényleg elsétál a cél ládához, kinyitja, bepakol, majd visszasétál a forráshoz, és csak utána jön a következő tab. Az ajtót kinyitja és becsukja maga után, a csapóajtót nem nyitja ki."],
  ["**Azonnali**", "Nem sétál: a cuccok ugyanabban a pillanatban átkerülnek a cél ládába."]
]) }}

Az üzemmód **minden gólemedre egyszerre** érvényes.

- Váltás azonnaliról sétálóra: `/fcg mode walking` — **ingyenes**.
- Váltás sétálóról azonnalira: `/fcg mode instant` — **5 000 $**. A parancs kiírja az árat, és **30 másodpercen belül** a `/fcg mode confirm` paranccsal kell megerősítened.
- Két váltás között **60 másodpercet** kell várnod.

{{ tx.note("info", "Mit jelent a gólem feje fölötti név?",
   "A név mellett az éppen vizsgált tab száma látszik. Szürke: nincs mit vinni, vagy nincs hozzá cél láda. Zöld: van mit vinni, és a cél láda elérhető. Piros: van mit vinni, de a cél láda nem elérhető — ilyenkor a gólem dühös villager-részecskéket szór.") }}

## Parancsok

A parancsnak **három neve** van, mind ugyanazt csinálja:

{{ tx.cmdtable([
  ["/fcg", "a rövid név — ezt a legkönnyebb gépelni"],
  ["/coppergolem", "ugyanaz, mint a `/fcg`"],
  ["/fancycoppergolem", "ugyanaz, mint a `/fcg`"]
], ["Név", "Megjegyzés"]) }}

Az alábbi példákban a rövid `/fcg` szerepel, de bárhol használhatod helyette a `/coppergolem` vagy a `/fancycoppergolem` nevet is, például: `/coppergolem list`.

{{ tx.cmdtable([
  ["/fcg help", "Súgó (argumentum nélkül is ezt kapod)."],
  ["/fcg menu <gólem>", "A gólem menüjének megnyitása Copper Stick nélkül is. Ha más gólemjéhez kaptál jogot: `/fcg menu <gólem> <tulajdonos>`."],
  ["/fcg list", "A gólemjeid listája: név, hely, forrás láda, tabok."],
  ["/fcg rename <gólem> <új név>", "Átnevezés."],
  ["/fcg trust <gólem> <játékos>", "Más játékosnak is megadod a gólem kezelését."],
  ["/fcg untrust <gólem> <játékos>", "Visszavonod a kezelési jogot."],
  ["/fcg release <gólem>", "A gólem felszabadítása: a beállításai törlődnek, a nála lévő rakomány visszakerül, a gólem vanilla gólemként marad. Később újra aktiválhatod Copper Stickkel."],
  ["/fcg release-all", "Az **összes saját** gólemed felszabadítása egyszerre. Más játékos gólemeire nem hat."],
  ["/fcg mode", "Megmutatja, melyik üzemmódban vagy."],
  ["/fcg mode instant", "Váltás azonnali módra (fizetős, megerősítést kér)."],
  ["/fcg mode walking", "Váltás sétáló módra (ingyenes)."],
  ["/fcg mode confirm", "A folyamatban lévő módváltás megerősítése."],
  ["/fcg version", "A plugin verziója."]
]) }}

A `<gólem>` helyére a gólem **nevét** írd, tab-kiegészítéssel.

## Amit a gólem magától megold

- **Kiütötted a forrás Copper Chestet?** A gólem 32 blokkon belül keres másikat, és társítja. Ha nincs ott másik, megvárja, míg lerakod. Mindkét esetben üzenetet kapsz.
- **Megtelt a cél láda?** A gólem csak azt teszi be, ami befér, a maradékot visszateszi a forrásba, és szól neked.
- **Elérhetetlen a cél láda?** A gólem vár, később újra megpróbálja.
- **Elpusztul a gólem?** A beállításai törlődnek, a nála lévő rakomány nem vész el.
- Az **aktivált** gólem nem oxidálódik, így a beállítások nem vesznek el szoborrá válással. A nem aktivált, sima gólem a vanilla szabályok szerint oxidálódik.

## Korlátok

- **Távolság:** a forrás és a cél láda közti **vízszintes** távolság legfeljebb **32 blokk** lehet. A magasságra nincs korlát.
- **Betöltött chunk:** ha a cél láda chunkja nincs betöltve (nincs a közelben senki), az a tab kimarad a körből.
- **Elérhetőség:** sétáló módban a gólemnek tényleg el kell jutnia a cél ládához. Ha nem tud odajutni (például el van zárva előle az út), nem pakol, és vár.
- **Gólemek száma:** nincs korlát.
- **Üres forrás:** ha nincs mit vinni, a gólem csak időnként ellenőrzi újra a forrást, nem üres kört fut.
- Más játékos gólemét csak akkor kezelheted, ha a tulajdonosa megadta neked a kezelési jogot (`/fcg trust`). A kezelési joggal a gólem menüjét védett területen (például a tulajdonos claimjében) is megnyithatod; a ládákra ugyanúgy a terület védelme érvényes, mint bármely más játékosra.

## Gyakori kérdések

{{ tx.faq([
  ["Nem visz semmit a gólem. Mit nézzek meg?", "Végigmehetsz ezen a listán: (1) van-e forrás Copper Chest — a menüben a rézrúd ikon mutatja; (2) az aktív tabhoz van-e cél láda; (3) van-e legalább egy szűrő; (4) a forrásban van-e olyan item, ami megfelel a szűrőnek; (5) a cél láda legfeljebb 32 blokkra van-e vízszintesen; (6) nincs-e tele a cél láda. A gólem feje fölötti szín is segít: piros = a cél láda elérhetetlen."],
  ["Elveszi a szűrő a valódi itememet?", "Nem. A szűrő csak egy másolat-ikon, az itemed az inventorydban marad."],
  ["Elvesztettem a Copper Sticket. Mit csináljak?", "Craftolj újat (4 réz rúd plusz alakban, középen bot), vagy üllőn javítsd réz nuggettel, ha csak elkopott."],
  ["Hány gólemem lehet?", "Nincs korlát. Minden gólemnek külön forrása, tabjai és cél ládái vannak."],
  ["Az egész ládámat átrendezi?", "Nem. Csak azokat az itemeket viszi el, amik megfelelnek valamelyik aktív tab szűrőjének. Ami egyik szűrőre sem illik, az a forrásban marad."],
  ["Használhatja más is a gólemem?", "Csak ha megadod neki a kezelési jogot: `/fcg trust <gólem> <játékos>`. Ezután ő is megnyithatja a menüt (Copper Stickkel jobb klikk a gólemre, vagy `/fcg menu <gólem> <a te neved>`), és beállíthatja a gólemet. A tulajdonos te maradsz. Visszavonás: `/fcg untrust <gólem> <játékos>`."],
  ["Díszként szeretnék gólemet építeni. Mit csináljak?", "Semmit: az épített gólem alapból sima, vanilla gólem marad, a rendszer nem kezeli, és a vanilla szabályok szerint oxidálódhat. Csak akkor lesz kezelt, ha Copper Stickkel jobb klikkelsz rá."],
  ["Miért nem tudok több tabot használni?", "A tabok száma a rangodtól függ (Alap 6, Bronze 8, Golden 10, Ultimate 12). A szürke üveg a még nem elérhető tabokat jelöli."],
  ["Hogyan szabadulok meg egy gólemtől?", "`/fcg release <gólem>`. A beállításai törlődnek, a gólem pedig vanilla gólemként megmarad. Ha később újra a tiéd akarod, Copper Stickkel jobb klikk rá. Az összes saját gólemedet egyszerre a `/fcg release-all` szabadítja fel."]
]) }}
