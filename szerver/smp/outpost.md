{% import "/_lib/tx.md" as tx %}

# Outpost

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "Klánoknak"],
  ["warn",  "PvP nélkül"]
]) }}

<p class="tx-lead">Az <strong>outpostok</strong> négy ősi kő, amelyekért a klánok <strong>PvE-ben versenyeznek</strong>: ugyanabban az arénában, egyszerre, <strong>PvP nélkül</strong>. Aki a legtöbb pontot szerzi, annak a klánja <strong>buffot</strong> (időszakos erősítést) és <strong>20 000 $</strong>-t kap a klánbankba, a kő pedig a klánodé lesz a következő saját versenyéig.</p>

## Egy mondatban

{{ tx.note("tipp", "A lényeg",
   "A klánod <strong>5 legjobb játékosának</strong> pontja számít. Nem a létszám nyer, hanem a jó felkészülés és az összehangolt játék.") }}

## Mikor van?

Hetente **két** esemény van, mindig más kőért. A napokat és a pontos időpontokat a **[Center Eventek oldalán](https://center.topixity.hu/eventek)** találod, ahol emlékeztetőt is kérhetsz Discordon.

A négy kő **sorban** következik: Ashforge *(Hamukohó)*, Silent Bell *(Néma Harang)*, Beacon *(Jelzőtorony)*, Bloodroot *(Vérgyökér)*. Minden kő **kéthetente** kerül sorra, és a birtokló klán a **következő saját versenyéig** tartja meg. Nincs rés és nincs átfedés.

- **24 órával előtte** a chatben egy sor hirdeti, melyik kőért megy a verseny.
- **15, 5 és 1 perccel** a kezdés előtt figyelmeztetést kapsz, rajta egy kattintható **[TELEPORT]** gombbal.
- Az esemény **azonnal indul**, nincs gyülekező, ezért érkezz előre.

## Hogy zajlik egy esemény?

{{ tx.steps([
  ["1/3 · OSTROM (4 perc)",   "Mobhullámok érkeznek folyamatosan. Minden megölt mob pont, az **elit mobok** (a hullám erősebb, különleges szörnyei, lásd lent) tízszer annyit érnek. Percenként erősebb a hullám."],
  ["2/3 · FELADAT (4 perc)",  "Az adott kő saját feladata, kövenként más (lásd lent). Közben ritkább mobok jönnek."],
  ["3/3 · ŐRZŐ (legfeljebb 5 perc)", "Megjelenik a kő őrzője, egy boss. A sebzése pontot ér, és a legyőzésével azonnal véget ér az esemény."]
]) }}

Az esemény végén az **eredmény** megjelenik a chatben: a győztes klán, a top 3, és a legjobb játékos.

## Pontozás

Minden játékosnak **személyes pontja** van, a klán pontja pedig a klán **5 legjobb résztvevőjének összege**.

{{ tx.table(["Mit teszel", "Pont"], [
  ["Hullám-mob megölése",        "1"],
  ["Elit megölése",              "10"],
  ["Feladat-akció",              "kövenként más, lásd lent"],
  ["Boss sebzése",               "a boss életének minden 1%-a = 1 pont (ütésenként legfeljebb 5%)"],
  ["Boss legyőzése",             "+40 annak, aki a legtöbbet sebezte"],
  ["Halál az arénában",          "a személyes pontod **20%-át elveszíted**"]
]) }}

- A kő **foglalásához** a győztes klánnak legalább **150 pontot** kell elérnie. Ha senki nem éri el, a kő **gazdátlan lesz**, a régi birtokos is elveszíti a buffot.
- Holtversenynél az nyer, aki előbb érte el a végső pontszámát.
- A mob pontja annak jár, aki a **legtöbbet sebezte**. Az utolsó ütés nem számít, így nem lehet "ellopni".
- **Anti-alt:** aki **24 óránál frissebb** tagja a klánnak, kap személyes pontot és pénzt, de a klánjának nem számít. Klán nélküli játékos ugyanígy.

## A négy kő

A kövek neve a játékban angol; a bossok magyar nevet viselnek. A táblázat megmondja, mit jelentenek.

{{ tx.table(["Kő", "Boss", "Feladat", "Buff"], [
  ["**Ashforge** *(Hamukohó)* · vulkáni kohó",       "**Salakőr** *(Cinderwarden)*",  "Etesd a kohót",         "Miner's Rush *(Bányász-lendület)*"],
  ["**Bloodroot** *(Vérgyökér)* · mangrove-mocsár",  "**Vérszív** *(Rootmaw)*",       "Vágd ki a gyökereket",  "+1 Heart *(+1 szív)*"],
  ["**Silent Bell** *(Néma Harang)* · sculk-harangtorony", "**Süket Őrző** *(Bellwraith)*", "Kondítsd meg a harangot", "Hunter's Mark *(Vadász-jel)*"],
  ["**Beacon** *(Jelzőtorony)* · réz jelzőtorony",    "**Kürtös** *(Lightkeeper)*",    "Gyújtsd meg a tüzet",   "Courier *(Futár)*"]
]) }}

### Feladatok

- **Ashforge: Etesd a kohót.** Ölj meg egy *Slag Carrier* *(Salakhordó)* elitet: aki a legtöbbet sebezte, **salakot** kap (legfeljebb 3-at). Vidd a kohóhoz: **+15 pont** darabja. Hordás közben lassabb vagy és világítasz, **halálkor a salak elvész**.
- **Bloodroot: Vágd ki a gyökereket.** Egyszerre 3 vérgyökér él. Vágd ki: **+5 pont** blokkonként, az utolsóért **+10**. Minden vágásra szörny kel ki, 8 másodperc múlva máshol nő új gyökér.
- **Silent Bell: Kondítsd meg a harangot.** Egyszerre egy harang **ébren van**, a *Bell Keeper* *(Harangőr)* elitek védik. Öld meg őket, és kondítsd meg elsőként: **+25 pont**. Ha 30 másodpercig senki nem kondítja meg, a harang elalszik, és másik ébred.
- **Beacon: Gyújtsd meg a tüzet.** Állj egy jelzőtűz mellé **5 másodpercig sebződés nélkül**, és a tűz a klánodé lesz: **+10 pont**, utána 10 másodpercenként **+3**. Ha másik klán tagja is ott áll, a gyújtás áll (*Vitatott!*), és a tüzet át is lehet venni.

### A bossok

Minden boss **fázisokban** harcol, és a támadásait **előre jelzi** (körök, vonalak, hangok a földön és a levegőben). A legtöbb támadás kitérhető: lépj ki a jelölt területről, ugorj, vagy fuss oldalra. Minél többen vagytok az arénában, annál erősebb a boss (2 főig nincs többlet, utána fejenként +20%, legfeljebb kétszeres).

{{ tx.table(["Boss", "Amire figyelj"], [
  ["**Salakőr** *(Cinderwarden)*",  "Egyenes rohamot indít, táguló **hamugyűrűket** csap a földre (ugrással kitérhető), meteor-szerű **salakesőt** hív, és segédeket (*Slag Chunk*) idéz."],
  ["**Vérszív** *(Rootmaw)*",       "**Gyökércsapdát** vet a lábad alá, **vért szív** a körén belül, tüskéket lő, a föld alatt közlekedik, és egy harcost **elkap**: a többieknek be kell ütniük rá, hogy kiszabadítsák."],
  ["**Süket Őrző** *(Bellwraith)*", "**Harangszóval** és **hangvonallal** sebez, mögéd teleportál, a *Néma tér* körében **nem szabad futni**, a *Néma negyednél* pedig be kell futni a biztonságos (kék) negyedbe."],
  ["**Kürtös** *(Lightkeeper)*",    "**Kürtszóval** hátralök, **fényoszlopot** és **fénynyalábot** hív, a *Napcsapás* célpontjának futnia kell, a *Ne nézz rá!* villanásnál pedig **nézz félre**. Amíg él egy *Lantern Bearer* segéd, a boss sokkal keményebb: öld meg őket."]
]) }}

A bossok a támadási ciklusok végén egy rövid időre **sebezhetővé** válnak (kimerülnek, vagy kivárnak): ez a legjobb pillanat a közös támadásra.

## Jutalom

**A kő buffja** a foglaló klán **minden tagjának** jár, a kő következő saját versenyéig (legfeljebb 21 napig):

{{ tx.table(["Buff", "Mit ad"], [
  ["**+1 Heart** *(+1 szív)*",           "Két extra életpont, vagyis egy plusz szív."],
  ["**Miner's Rush** *(Bányász-lendület)*", "Gyorsabb bányászat és egy csepp szerencse."],
  ["**Hunter's Mark** *(Vadász-jel)*",    "+25% sebzés a mobokra. Játékosok ellen nem hat."],
  ["**Courier** *(Futár)*",               "10 blokkig nincs esési sérülés, gyorsabb úszás és hosszabb levegő a víz alatt."]
]) }}

**Klánbank:** a kő foglalásakor a győztes klán bankjába **20 000 $** kerül. A klánbankot a `/klanbank` paranccsal (rövidebben `/kbank`) éri el a klán minden tagja: egyenleg, befizetés, kivétel. Gondold meg, kire bízod a klánodat, mert a kivételt bármelyik tag használhatja.

**Pénz** minden résztvevőnek jár, aki legalább **10 pontot** szerzett: **1 $ pontonként**, legfeljebb **300 $**. A foglaló klán tagjai **1,5-szeres** összeget kapnak.

A kő foglalása a **klánháborús ELO-ba** is számít: egy outpost-győzelem **+15 ELO-t** ad a klánnak (heti legfeljebb 60).

## Elit mobok

Az **elit** a hullám erősebb, különleges szörnye: világít, a feje fölött a neve látszik, és több életereje van. Mindegyiknek más a trükkje:

{{ tx.table(["Elit", "Mit csinál", "Mit tegyél"], [
  ["**Brute** *(Vasököl)*", "Időnként földet ver maga körül: sebez és feldob. Ütés előtt egy pillanatra jelez.", "Lépj ki a körből, amint jelez."],
  ["**Marksman** *(Lövész)*",   "Nyilakat lő egyszerre, legyező alakban.",                                         "Húzódj fedezékbe, vagy zárkózz fel hozzá."],
  ["**Shaman** *(Sámán)*",      "Gyógyítja és gyorsítja a közeli mobokat. Lila fénnyel világít.",                   "Őt öld meg először."],
  ["**Bomber** *(Robbantó)*",   "Ha megölöd, egy pillanattal később felrobban. Blokkot nem tör.",            "Öld meg távolról, vagy hátrálj tőle."]
]) }}

## Szabályok

- Az aréna **PvP-mentes**, és az eseményen kívül is **védett** (nem törhető, nem építhető).
- A mobok **nem ejtenek** vanilla zsákmányt és XP-t, a pont a jutalom.
- Az **AuraSkills harci bónuszai** az outpost-mobokra **nem hatnak**, hogy egyenlő esélyük legyen a klánoknak. A birtokos klán buffja (pl. Hunter's Mark) viszont igen.
- A mobok **létszámmal skálázódnak**: minél többen vagytok, annál több és erősebb mob jön. Egyszerre azért legfeljebb 12 esemény-mob él az arénában, és mindenki körül mindig van legalább egy.

## Teleport az arénába

A `/outpost tp` **15 perccel a kezdés előtt** nyílik és az esemény végéig működik. Csak a fő világokból (Overworld, Nether, End) használható.

- Sebződés után **10 másodpercig** nem használható.
- **30 másodperc** cooldown van rajta.
- Érkezéskor **3 másodpercig** védett vagy: nem céloznak a mobok.

## Parancsok

{{ tx.cmdtable([
  ["/outpost",              "Az outpostok menüje: birtokos, buff, következő időpont, a feladat egy mondatban."],
  ["/outpost info <kő>",    "Egy kő részletei: birtokos, buff, időpont, feladat, boss."],
  ["/outpost top",          "Klán- és játékos-toplista."],
  ["/outpost tp",           "Teleport az induló vagy futó esemény arénájához."],
  ["/klanbank",             "A klánbank: egyenleg, befizetés, kivétel (rövidebben /kbank)."]
], ["Parancs", "Leírás"]) }}

## Tippek

- **Készülj fel:** jó páncél, gyógyítás, és egy távolsági fegyver is jól jön a Robbantó (*Bomber*) és a Lövész (*Marksman*) ellen.
- **Először a Sámánt** *(Shaman)*: gyógyítja a többi mobot, lila fénnyel világít, érdemes elsőként leszedni.
- **A halál drága:** a személyes pontod 20%-át viszi, ezért inkább húzódj vissza, mint hogy a hullám közepén ess el.
- **Oszd fel a szerepeket:** a klán 5 legjobb játékosa számít, tehát a többiek a feladatban és a mobok tartásában segíthetnek.
- **Beacon:** a tűz átvehető. Ha a tiéd, védd; ha másé, állj mellé 5 másodpercig sebződés nélkül, és a tiéd lesz.
- **A bossnál figyeld a jelzéseket:** a legtöbb sebzés kitérhető, és a sebezhető boss a közös támadás ideje.
