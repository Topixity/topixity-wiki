{% import "/_lib/tx.md" as tx %}

# Tiltott modok és kliensek

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "PVP"],
  ["warn",  "Anti-cheat aktív"]
]) }}

<p class="tx-lead">A Topixity szervereken a <strong>fair play</strong> áll a középpontban.</p>

Az alábbi lista érvényes **mindkét** játékmódra (SMP és PVP), de néhány tiltás **szerver-specifikus** — alább szétválasztva. A szerver több rétegű **anti-cheat rendszerrel** rendelkezik, ami automatikusan kicker / bannol gyanús viselkedés esetén.

## Tiltott cheat-kliensek

Teljes "cheat-kliens" csomagok — eleve tiltottak függetlenül attól, mely funkcióit használod. Ezek a legnépszerűbbek a Minecraft PvP-jelenetében:

{{ tx.note("veszely", "Maga a cheat-kliens jelenléte is ban-okot képez!",
   "Akkor is bannolunk, ha nincs bekapcsolva egyetlen cheat-modul sem — a kliens puszta futtatása / kliensváltó használata elég ehhez. Ez nem véletlen-szabály: a kliensek bármikor aktiválhatók, és a fair play biztosításához a tiltott szoftver birtoklása már elég oksági alap.") }}

{{ tx.table(["Kliens", "Leírás"], [
  ["**Liquidbounce**", "Forge és Fabric verzióval rendelkező **open-source** cheat-kliens. Több mint 200 modult tartalmaz: KillAura, Reach, AutoTotem, AntiKB, ESP, Tracers, stb. A leg-elterjedtebb ingyenes cheat."],
  ["**Vape (V4 / Lite)**", "**Fizetős prémium** PvP-cheat (~$25–35), ami kifejezetten **anti-cheat bypass**-ra optimalizált. Az MCTiers / kompetitív versenyek leggyakrabban detektált cheat-kliense."],
  ["**Wurst**", "A **legrégebbi nyilvános** Minecraft cheat (2014 óta). Open-source, Forge és Fabric. Sok népszerű **fork**: Salhack, MeteorWurst, Wurst-Imperium, stb."],
  ["**Meteor Client**", "**Fabric-only**, modern open-source cheat (2020+). Tisztább kód mint a Wurst, sokoldalú modul-rendszer. Anarchy- és PvP-szerverek egyaránt használják."],
  ["**Inertia Client**", "Modern **Fabric-alapú** cheat-fork (Wurst / Meteor inspirált). Egyszerűbb GUI, sok preset PvP-modullal."],
  ["**Impact**", "Forge-alapú cheat-kliens, főleg **1.12.2 anarchy-szervereken** (2b2t korszakban) volt népszerű. Modern verziók is léteznek."],
  ["**Sigma 5 / Sigma Lite**", "**Fizetős** cheat ($15–25), erős GUI-val. 2019–2022 között a legnépszerűbb fizetős cheat — a Vape mellett az anti-cheat bypass-szal hírhedt."],
  ["**Future Client**", "**Elite-tier fizetős** cheat ($40+), legmagasabb szintű anti-cheat bypass. Versenyzők között **a leggyakrabban használt** ban-eligible kliens."],
  ["**Aristois**", '**Fizetős** mod-pack stílusú cheat — vegyíti a cheat-modulokat "legitim" QoL-modokkal, hogy nehezebben detektálható legyen.'],
  ["**Rusherhack**", "Forge cheat, főleg **anarchy-szerverekre** (2v2, 4v4 raid-fókusz). Erős auto-build és pathfinding modulokkal."],
  ["**Kami Blue / Kamiblue**", "Forge anarchy-fókuszú cheat — main-jelleg a 2b2t/Constantiam stílusú szerverek voltak. Open-source."],
  ["**Phobos / Salhack / Doomsday / Jigsaw / Skidder**", "Kisebb / nichesebb cheat-csomagok. Ugyanúgy tiltottak."]
]) }}

## Hamis (utánzó) cheat-kliensek

Tiltott minden olyan mod, kliens és program is, amely egy cheat-kliens nevét, menüjét vagy kinézetét utánozza. Akkor is, ha egyetlen valódi cheat-funkció sincs benne.

{{ tx.note("veszely", "Az utánzat ugyanúgy számít, mint az eredeti!",
   "Nem vizsgáljuk, hogy a kliens igazi-e, vagy csak annak látszik. Ami cheat-kliensnek néz ki, azt cheat-kliensként kezeljük, a „csak poén volt” nem mentség.") }}

{{ tx.table(["Mod", "Mit csinál"], [
  ["**Fake Vape**", "A Vape menüjét és megjelenését utánzó mod."],
  ["**Fake Doomsday**", "A Doomsday kliens utánzata."],
  ["**Minden más utánzat**", "Bármelyik cheat-kliens hamis, „troll” vagy „meme” változata, azoké is, amelyek a fenti listán név szerint nem szerepelnek."]
]) }}

## SMP-en tiltott modok

A survival-jellegű progresszió tisztaságához kötött tiltások:

{{ tx.table(["Mod", "Mit csinál"], [
  ["**X-Ray** *(mod vagy textúrapack)*", "Rejtett blokk-jelölés (érc, ládák átláthatóvá tétele)."],
  ["**Baritone**", "Automatikus pathfinder / bot — a játékos helyett mozog, navigál, építkezik."],
  ["**Schematica (Printer mode)**", "Automatikus blokk-lerakás schematic alapján."],
  ["**Litematica (auto-place addon)**", "Schematica-szerű auto-építő."],
  ["**AutoTool / AutoSwitch**", "Automatikus szerszám-csere — gyorsabb bányászás / aratás."]
]) }}

## Inkompatibilis modok (SMP)

Az alábbi modok **nem cheat-szándékkal** kerültek tiltó-listára, hanem **technikai inkompatibilitás** miatt — az SMP-szerverünkkel ütközve **súlyos bugokat** okoznak (block-/inventory-desync, dobott itemek eltűnése, random kick, stb.). **Ne használd őket** a Topixity SMP-n. Ha bug-exploit-ot vagy player-disturbance-t okoznak, az is büntetést von maga után.

{{ tx.table(["Mod", "Probléma"], [
  ["**ViaFabric Plus**", "Verzió-átfordító Fabric kliens-mod. Az SMP protokoll-implementációjával **erősen ütközik** — block-/inventory-desync, item-/teleport-glitch, occasional kick. **Ne használd**, akkor sem, ha a szerver verziójára van állítva."]
]) }}

## PVP-en tiltott modok

A kompetitív harci tisztaságához kötött tiltások:

{{ tx.table(["Mod", "Mit csinál"], [
  ["**AutoTotem** *(mod-csomagok)*", "Automatikus totem-csere a kéz / off-hand-be."],
  ["**5zig Reborn AutoPot / AutoTotem**", "A 5zig kliens egyes versenyelőnyt adó funkciói."],
  ["**Tweakeroo**", "Komplex tweak-pack (auto-restock, auto-tool, hand-swap, stb.)."],
  ["**Mouse Tweaks**", "Scroll-swap, RMB-drag inventory-mozgatás — gyors PvP-csere."],
  ["**InvMove**", "Mozgás menü-megnyitás közben."],
  ["**Multi Key Bindings**", "Egy gombhoz több művelet bindolása (drop + sneak + jump egyszerre)."],
  ["**Freecam**", "A kamera elhagyhatja a karaktert — szabad helyzeti megfigyelés / kémkedés."],
  ["**Attack Through Grass**", "Vegetációval (fű, levél) takart célpont elleni támadás akadálymentesítése."]
]) }}

## Engedélyezett — QoL és optimalizáció

A teljesítmény-optimalizáció és a kényelmi funkciók **engedélyezettek**, amíg nem adnak versenyelőnyt:

- **Optifine / Sodium / Iris** — render-optimalizáció, shader-ek
- **Replay Mod** — felvétel
- **Litematica** *(csak nézeti — automatikus építés tilos)*
- **Damage Indicators** — sebzés-visszajelzés
- **Mini-térkép** *(WAYPOINT funkció KIKAPCSOLVA)*
- **Brightness** — gamma-emelés
- **Toggle Sneak / Toggle Sprint** *(egyszerű QoL — NEM sprint-reset macro)*
- **Custom Crosshair**, **CPS Counter**, **Keystrokes / Inputs HUD**
- **Better Fonts / FPS Display**, **FreeLook** *(csak a kamera forog, NEM Freecam)*

## Általános elv

Bármilyen mod amely:

- **automatizál** játékos-tevékenységet *(klikk, csere, hold, mozgás)*
- **versenyelőnyt** ad *(távolság, sebzés, célzás, pontosság, gyorsaság)*
- **információt** mutat amit a vanilla nem *(rejtett blokkok, ellenfelek pozíciója, life-bar)*
- **cheat-klienst utánoz** *(hamis menü, név vagy kinézet, valódi funkció nélkül is)*

→ **TILTOTT**, akkor is ha nem szerepel a fenti névszerinti listában.

## Bizonytalan vagy?

Ha nem vagy biztos egy modban, **kérdezz Discord ticket-en** mielőtt használnád — jobb előre tisztázni, mint utólag büntetést kapni. Az anti-cheat **téves jelzéseit** szintén ticket-en jelezheted, és a staff manuálisan átnézi.

<!-- TISZTÁZANDÓ: A bevezető szerint "az alábbi lista érvényes mindkét játékmódra (SMP és PVP)", ugyanakkor három szakasz kifejezetten szerver-specifikus címet visel. A forrásból nem derül ki, hogy az "SMP-en tiltott" modok (pl. X-Ray, Baritone) tiltottak-e a PVP szerveren is, és fordítva a "PVP-en tiltott" modok (pl. Freecam, Mouse Tweaks) az SMP-n. -->

<!-- JAVÍTVA 2026-12-01 (audit): a PROD SMP ma 26.2 (Canvas 26.2, logs/latest.log) — az „1.21.11” verziószám elavult,
     ezért verziófüggetlen lett a mondat. A fenti TISZTÁZANDÓ (SMP- vs PVP-tiltások hatálya) szabályzati döntés,
     configból nem mérhető. -->
