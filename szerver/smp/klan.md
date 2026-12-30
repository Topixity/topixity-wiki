{% import "/_lib/tx.md" as tx %}

# Klán

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "Klán-küldetések"],
  ["warn",  "Új: Klánháború"]
]) }}

<p class="tx-lead">A Topixity SMP-n <strong>klánokat</strong> hozhatsz létre, és csapatként játszhatsz másokkal. A klánnak közös pénztára, otthona, chatje, szövetségesei és riválisai vannak — és <strong>küldetésekkel szintet lép</strong>, ami újabb helyeket, otthonokat és küldetés-slotokat nyit.</p>

## Röviden

{{ tx.table(["", "Érték"], [
  ["Alapítás ára",           "**10 000 $**"],
  ["Tagok száma",            "10 fő · **15** a 3. szinttől · **20** a 4. szinttől"],
  ["Klán otthon használata",  "500 $ · Bronze rangnál 250 $ · Golden és Ultimate rangnál ingyen"],
  ["Várakozás kilépés után", "24 óra, mire másik klánba léphetsz vagy újat alapíthatsz"],
  ["Alapítás feloszlatás után", "7 nap várakozás"],
  ["Szint forrása",          "kizárólag a **klán-küldetések** — ölés, tagfelvétel vagy rang nem ad pontot"]
]) }}

## 1. Klán létrehozása és kezelés

A legtöbb dolog a **menüből** is megy: `/clan`. A klánnév 2–4 betű, szám vagy `_`.

{{ tx.cmdtable([
  ["/clan",                    "A klánod menüje: tagok, bank, otthonok, szövetségek, beállítások. Klán nélkül a kezdőmenü nyílik."],
  ["/clan create <név>",       "Új klán létrehozása (**10 000 $**)."],
  ["/clan invite <játékos>",   "Játékos meghívása. A meghívó 24 óráig él."],
  ["/clan accept <klán>",      "Meghívó elfogadása. A kapott meghívóid: `/clan invites`."],
  ["/clan join <klán>",        "Belépés nyitott klánba, zárt klánnál kérelem küldése."],
  ["/clan promote <játékos>",  "Tag előléptetése **tisztté**, visszafelé: `/clan demote`."],
  ["/clan kick <játékos>",     "Tag kirúgása."],
  ["/clan leave",              "Kilépés a klánból."],
  ["/clan transfer <játékos>", "A vezérség átadása."],
  ["/clan disband",            "A klán **végleges szétbontása**. Kétszer kell beírni."],
  ["/clan list",               "Az összes klán. A legtöbb pontú klánok: `/clan top`."],
  ["/clan help",               "Az összes klán-parancs."]
]) }}

{{ tx.table(["Rang", "Mit tehet"], [
  ["Vezér", "mindent"],
  ["Tiszt", "meghívás, kirúgás, kitiltás, otthon beállítása, szövetségek, leírás és beállítások, klánháborús nevezés"],
  ["Tag",   "otthon használata, klánbank, klánchat"]
]) }}

{{ tx.note("veszely", "A disband visszafordíthatatlan",
   "A <code>/clan disband</code> véglegesen szétbontja a klánt, a klánbank pénzét a vezér kapja meg, és a feloszlatás után <strong>7 napig</strong> nem alapíthatsz újat.") }}

## 2. Beállítások és kommunikáció

{{ tx.cmdtable([
  ["@üzenet",                 "Klánchat egy üzenetre: a sor elé írt `@` után csak a klánod látja."],
  ["/clan chat",              "Klánchat be- és kikapcsolása. Egy üzenet: `/clan chat <üzenet>`."],
  ["/clan allychat",          "Ugyanez a szövetségesekkel közösen."],
  ["/clan settings",          "Leírás, belépő üzenet, név, szín, nyitott vagy zárt klán, tagok védelme, kitiltások."],
  ["/clan rename <név>",      "A klán átnevezése. Kétszer kell beírni."],
  ["/clan ally <klán>",       "Szövetség kérése vagy elfogadása. Felbontás: `/clan unally <klán>`."],
  ["/clan enemy <klán>",      "Ellenség jelölése és a jelölés levétele."]
]) }}

## 3. Klánbank

A klánbank a klán **közös pénze**: minden tag betehet és kivehet belőle. Minden mozgás bekerül a klánnaplóba, és a fent lévő tagok üzenetet kapnak róla.

{{ tx.cmdtable([
  ["/clan bank",                    "A klánbank menüje."],
  ["/clan bank balance",            "Az egyenleg."],
  ["/clan bank deposit <összeg>",   "Pénz betétele. A `2.5k` alak is jó."],
  ["/clan bank withdraw <összeg>",  "Pénz kivétele."]
]) }}

A megszokott `/klanbank` is működik ugyanezekkel az alparancsokkal.

## 4. Klán otthon (teleport)

A klánnak **közös otthonai** vannak, ahova a tagok visszateleportálhatnak. A teleport előtt 3 másodpercig nem mozdulhatsz, harcban nem indul el, és **díja** van:

{{ tx.table(["Rangod", "Díj egy teleportért"], [
  ["Rang nélkül", "500 $"],
  ["Bronze",      "250 $"],
  ["Golden · Ultimate", "ingyen"]
]) }}

A díj akkor vonódik le, amikor **ténylegesen megérkeztél**. Hány otthona lehet a klánnak, azt a klánszint dönti el (lásd lent).

{{ tx.cmdtable([
  ["/clan home <név>",    "Teleport a klán otthonához. Ha csak egy van, a név elhagyható."],
  ["/clan homes",         "Az otthonok menüje."],
  ["/clan sethome <név>", "Otthon beállítása oda, ahol állsz (vezér vagy tiszt)."],
  ["/clan delhome <név>", "Otthon törlése."]
]) }}

## 5. Klánszintek

A klán **szintje 1-től 20-ig** nő. A szintlépéshez szükséges pontot **egyedül a klán-küldetések** adják: egy teljesített **heti** küldetés **20**, egy **havi** **50** pontot ér.

{{ tx.table(["Szint", "Összpont", "Mit nyit"], [
  ["1",  "0",     "10 tag · 3 otthon · 3 szövetséges · heti 1 + havi 1 küldetés"],
  ["3",  "150",   "15 tag · havi 2 küldetés"],
  ["4",  "300",   "20 tag · heti 2 + havi 3 küldetés"],
  ["5",  "500",   "heti 2 + havi 4 küldetés · **részt vehet a Klánháborúban**"],
  ["6",  "750",   "heti 3 + havi 4 küldetés"],
  ["7",  "1 050", "heti 3 + havi 5 küldetés — **minden küldetés elérhető**"],
  ["10", "2 250", "5 otthon · 5 szövetséges"],
  ["20", "9 500", "10 otthon · 10 szövetséges · a legmagasabb szint"]
]) }}

{{ tx.note("tipp", "Hogyan gyorsítsd a szintlépést?",
   "Minél több tagod teljesít küldetést, annál gyorsabb. A havi küldetés 50 pontot ér, ezért a nagy, <strong>havi</strong> célok érik meg leginkább. A 2. szint már <strong>50 pontnál</strong> megvan — vagyis egyetlen havi küldetés is elég hozzá.") }}

## 6. Klán-küldetések

Minden héten és minden hónapban a szerver **sorsol** a klánoknak közös küldetéseket. Az egész klán együtt gyűjti a haladást, és a **teljesítésért minden tag megkapja a teljes jutalmat**.

{{ tx.steps([
  ["Nyisd meg",      "<code>/clanquests</code> — a GUI-ban látod a heti és a havi küldetéseket, a haladást és hogy te mennyit tettél bele."],
  ["Gyűjtsetek",     "A klán minden tagjának tevékenysége beleszámít: olvasztás, barkácsolás, vadászat, halászat, főzés, kereskedés és sok más."],
  ["Teljesítsétek",  "Ha a haladás eléri a célt, a klán chatben megjelenik a teljesítés, és <strong>minden tag</strong> megkapja a jutalmat — az offline tagok is, belépéskor egy összegben."],
  ["Szintet léptek", "A teljesítés klánpontot ad (heti: 20, havi: 50), és számít a klán toplistáján."]
]) }}

- **Ciklusok:** a heti küldetések **hétfőn 00:00-kor**, a havi küldetések **a hónap elsején** cserélődnek (budapesti idő). A be nem fejezett küldetés eltűnik, a már kifizetett jutalom viszont a tiéd marad.
- **Mennyi van egyszerre:** hetente **3**, havonta **5** aktív küldetés — a klánszint dönti el, hány látszik belőlük (lásd az 5. pontot). A zárolt küldetés 🔒 jellel látszik.
- **Mennyi a jutalom:** a heti küldetések **1 000 – 4 000 $-t**, a havi küldetések **3 000 – 16 000 $-t** fizetnek **tagonként**. Legfeljebb **20 tag** kap jutalmat.
- **Mit számít:** olvasztás, barkácsolás, kovácsolás, bűbájolás, üllőzés, főzés, fogyasztás, kereskedés, mobölés (köztük Wither, Ender Sárkány, Warden), halászat, tenyésztés, szelídítés, nyírás, falu-védelem (raid) és tapasztalatszint.
- **Mit nem:** a blokkbontás és -lerakás, valamint a pénzköltés **nem** számít — ezeket farmolni lehetett volna.

{{ tx.table(["Példa küldetés", "Heti cél", "Heti jutalom", "Havi cél", "Havi jutalom"], [
  ["Sárkányölők",       "2 Ender Sárkány",      "4 000 $", "8 Ender Sárkány",    "16 000 $"],
  ["Wither-vadászok",   "8 Wither",             "3 600 $", "40 Wither",          "14 500 $"],
  ["Netherite-olvasztó","256 Netherite-törmelék","3 000 $", "768 Netherite-törmelék", "12 000 $"],
  ["Jelzőfény-építők",  "3 jelzőfény",          "3 500 $", "12 jelzőfény",       "14 000 $"],
  ["Vasöntöde",         "2 048 vasrúd",         "1 800 $", "8 192 vasrúd",       "7 000 $"],
  ["Kincskeresők",      "32 kincs kihalászva",  "2 600 $", "128 kincs",          "10 500 $"]
]) }}

### Parancsok

{{ tx.cmdtable([
  ["/clanquests",       "A klán-küldetések menüje: heti és havi lista, haladás, saját hozzájárulás."],
  ["/clanquests info",  "A klánod aktív küldetései chatben, százalékkal."],
  ["/clanquests top",   "Klán-toplista a teljesített küldetések száma szerint."]
]) }}

### Klán-mérföldkövek

A klán **életre szóló** teljesített küldetés-számlálója is jutalmaz. Amikor a klán eléri a küszöböt, **minden tag** megkapja az összeget:

{{ tx.table(["Teljesített küldetés", "Jutalom tagonként"], [
  ["10.",  "10 000 $"],
  ["25.",  "25 000 $"],
  ["50.",  "60 000 $"],
  ["100.", "150 000 $"],
  ["250.", "400 000 $"]
]) }}

## 7. Outpostok

Négy kő körül **PvE-versenyt** rendezünk a klánoknak: a legjobb klán hetekre **buffot** kap minden tagjának, a klánbankja pedig **20 000 $**-t. Az esemény menetrendjét, a pontozást és a feladatokat az [Outpost](outpost.html) oldalon találod.

## 8. Klánháború

A **Háborús Síkon** két klán csap össze: mindkét oldalnak van egy **nexusa** — egy nagy életerejű célpont, a bázis „szíve” —, amit meg kell védeni, és közben az ellenfélét kell lerombolni. A harc a klánok közötti **ELO-ranglistába** számít: az ELO egy pontszám, ami a klán erejét méri — győzelemmel nő, vereséggel csökken.

{{ tx.table(["", "Részletek"], [
  ["Parancs",         "`/clanwar` (rövidebben `/war`)"],
  ["Feltétel",        "legalább **5. szintű** klán · oldalanként **4–10** játékos"],
  ["Díj",             "**5 000 $** belépési díj · **10 000 $** nyeremény"],
  ["Időpont",         "a lefoglalt háborúk a [Center Eventek oldalán](https://center.topixity.hu/eventek) látszanak · a kihívást legalább **24 órával** előtte kell kiadni, és a védőnek a meccs előtt **12 órával** el kell fogadnia"],
  ["Hossz",           "legfeljebb **30 perc**, 30 mp bemelegítéssel"],
  ["Ranglista",       "1 000 ELO-ról indul · ligák: Vas, Bronz, Ezüst, Arany, Platina, Gyémánt"],
  ["Gyakorló meccs",  "bárki indíthat, nem értékelt és nincs tét"]
]) }}

{{ tx.note("figyelem", "Értékelt meccsen tét van",
   "Az értékelt háborúra <strong>cuccbiztosítást</strong> kell venni (2 500 $ meccsenként) — az mindent megvéd. Gyakorló meccsen nincs tét.") }}

<!-- TISZTÁZANDÓ: a Klánháború (txClanWar) fut a PROD-on, de nem találtam róla kihirdetett leírást; a „tét" szabályát a plugin configjából olvastam (insurance, stake-in-practice: false). Kihirdetés előtt érdemes átnézni. -->

## 9. Szabályok és korlátok

- **Belépési várakozás:** ha kilépsz a klánodból, vagy kirúgnak, **24 óráig** nem léphetsz be másik klánba, és nem alapíthatsz újat. A menüben, a meghívónál és a kérelemnél ugyanez él. A tiltás a kirúgásra is vonatkozik, hogy ne lehessen vele kijátszani.
- **Feloszlatás:** ha a klán feloszlik, **7 napig** nem alapíthatsz új klánt.
- **Alapítás:** 10 000 $, és a klánnév nem lehet a tiltott listán.
- **Offline tagok:** az offline tagoknak járó küldetés-jutalom nem vész el — a következő belépéskor egy összegben megkapják.
