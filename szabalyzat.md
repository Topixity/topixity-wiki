{% import "/_lib/tx.md" as tx %}

<!-- Utoljára frissítve: 2026-09-02

     SZÁMOZÁSI SZABÁLY — fontos:
     A látható jel szakaszonként 1-től indul, a HORGONY viszont egyedi
     (u1..u9, smp1..smp5, pvp1) — a taglist negyedik mezője.
     Az azonosító NEM használható újra és NEM számozódik át: ha egy szabály
     kikerül, a száma lyukként marad. Különben egy régi ban-indoklás vagy egy
     kívülről bemásolt link némán másik szabályra fog mutatni.

     ÁTMENETI ÁLLAPOT (2026-09-02): a lap ezen a napon készült el, és a
     szerkesztés közben többször is átszámozódott az SMP-lista:
       - a régi SMP3 (csalásban való részvétel) beolvadt az U1-be,
       - a régi SMP2 (világrombolás) beolvadt az U5-be,
       - a staff-hátráltatás átkerült a Universal listába U9-ként,
       - az SMP-szabályok sorrendje megváltozott (a horgonyok követték
         a látható sorszámot, mert a fagyasztás még nem kezdődött el).
     Ez azért volt megengedhető, mert a számozás ugyanaznap került ki, és
     egyetlen ban-indoklás vagy külső link sem hivatkozhatott még rá.
     A FAGYASZTÁS AKKOR KEZDŐDIK, amikor a lap szerkesztése lezárul —
     onnantól a szám nem használható újra és nem számozódik át.

     SZANKCIÓ-ELV: a szabályok NEM neveznek meg konkrét büntetést ("mute",
     "ban"), mert a kiírt tarifa a staffot köti meg, és ugyanaz a szabály
     nagyon eltérő súlyú tetteket fed. A fokozatosságot az "Etikai alapok"
     és a "Ha büntetést kapsz" szakasz magyarázza. Kivétel: PVP1, ahol a
     következmény a szabály értelméhez tartozik. -->

# Szabályzat

<p class="tx-lead">A Topixity Network szervereire <strong>egy közös, "Universal" szabályzat</strong> vonatkozik, amelyet szerverenként egyedi szabályok egészítenek ki (SMP, PVP, stb.). Ez a wiki-oldal a <strong>hivatalos szabályzat</strong>.</p>

## Topixity Universal Szabályzat

{{ tx.taglist([
  ["1", "Ne csalj!", "Mindenféle segédprogram és játékbeli előnyt adó eszköz használata tilos. A részletes lista a <a href=\"tiltott-modok.html\">Tiltott modok</a> oldalon.", "u1"],
  ["2", "Ne spamelj!", "", "u2"],
  ["3", "Ne hirdess!", "", "u3"],
  ["4", "Ne káromkodj, és viselkedj tisztelettudóan!", "", "u4"],
  ["5", "Nagyobb szerver- vagy közösségromboló tevékenység tilos.", "Ide tartozik a világrombolás is.", "u5"],
  ["6", "Egy háztartásban legfeljebb 3 fiókod lehet.", "", "u6"],
  ["7", "Gyűlöletkeltő szimbólumok építése és használata szigorúan tilos.", "Horogkereszt és egyéb náci, illetve gyűlöletkeltő jelképek — építményben, chatben, névben és skinen egyaránt.", "u7"],
  ["8", "Stream-sniping tilos.", "Mások élő közvetítésének figyelése előnyszerzés vagy a streamer zavarása céljából.", "u8"],
  ["9", "Staff tag munkáját tilos hátráltatni.", "Ha a staff tag a chaten jelzi, hogy éppen dolgozik, ne zavard és ne akadályozd.", "u9"]
]) }}

## SMP — kiegészítő szabályok

{{ tx.taglist([
  ["1", "Spawn 1000 blokknyi körzetében bármiféle farmot építeni tilos.", "Ide beletartoznak a barátságos mobok nagyszámban tartása (pl falusik, tehenek)", "smp1"],
  ["2", "Moderátor, admin vagy tulaj mellé letelepedni 500 blokkos területen belül tilos.", "", "smp2"],
  ["3", "Más telkét teljesen körbevédeni tilos — ezzel elzárnád a kijutástól és a bővüléstől.", "", "smp3"],
  ["4", "A támadót <code>/lands ban</code>-nel körbevédett telekkel csapdába zárni tilos.", "Ha a támadó egy olyan birtokra lép vagy onnan próbál átkelni, ahonnan land-bannal ki van tiltva, a teleport-back miatt elveszti a mozgási képességét — ez PvP-ben szabálytalan előny. A <code>/lands ban</code> kéretlen látogatók ellen szól, nem combat-csapdának.", "smp4"],
  ["5", "Levédett telken belüli játékost kívülről TNT-vel combatba tenni tilos.", "A birtokon belül tartózkodó játékost a landen kívülről indított TNT- vagy TNT-minecart-robbanással PvP-állapotba kényszeríteni szabálytalan — a land-védelem így nem kerülhető meg.", "smp5"]
]) }}

## PVP — kiegészítő szabályok

{{ tx.taglist([
  ["1", "Friendly gamekben engedélyezett a csalás.", "Ha ezt <strong>public</strong> vagy <strong>ranked</strong> game-ben kihasználod — vagy ha valaki bereportol érte — <strong>ugyanúgy ban</strong> jár.", "pvp1"]
]) }}

## Etikai alapok

A szabályzaton túl a szervereink alapvetően **etikai alapokon** működnek. Mivel lehetetlen lenne minden részletet rögzíteni, az **adminok és moderátorok** felelősek minden olyan döntésért, ami banhoz vagy mute-hoz vezethet. Enyhe esetben előbb figyelmeztetünk, és van **második esély**. Súlyos vagy nyilvánvalóan szándékos esetnél viszont **nincs figyelmeztetés** — gyűlöletkeltő beszéd, családtagok szidalmazása vagy cheat-kliens használata esetén azonnal mute vagy ban jár. Az anti-cheat automatikus fellépése szintén figyelmeztetés nélkül történik.

Az egyértelműen játékélményt vagy közösséget rontó játékosoknál a büntetést **rugalmasan kezeljük** — így az átlagos játékosok élményét és szórakozását a szabályzat semmilyen téren nem befolyásolja. A moderátori közösséget erősítő személyek **tisztában vannak a visszaélést követő rangelvétellel**, és ennek tudatában járnak el minden esetben. Természetesen rájuk is lehet panaszt tenni.

## Ha büntetést kapsz

A büntetés mértékét **a szabálysértés súlyossága és az előzményeid** döntik el, nem a szabály sorszáma — ugyanaz a szabály lehet figyelmeztetés és lehet ban is.

A mute vagy ban okát a játékban látod. Ha szerinted tévedés történt, **nyiss ticketet a Discordon** — [dc.topixity.hu](https://dc.topixity.hu). Ez az egyetlen hely, ahol felül tudjuk vizsgálni; staff tagot privátban ne keress vele.

A fellebbezés nem jelent automatikus feloldást: átnézzük, és ha nem volt tévedés, a büntetés marad.

{{ tx.note("figyelem", "Fontos", "A szabályok ismerete a te felelősséged — nem tudásuk nem mentesít a betartásuk alól.") }}
