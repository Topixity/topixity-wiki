{% import "/_lib/tx.md" as tx %}

# Topixity Center

{{ tx.pills([["brand", "center.topixity.hu"], ["", "Java és Bedrock"]]) }}

<p class="tx-lead">A Center a Topixity saját oldala: itt veszel rangot és coint, itt látod a statisztikáidat, a toplistákat és a soron következő eventeket, és itt kezeled a fiókodat. Ugyanazzal a névvel és jelszóval lépsz be, amivel a szerverre.</p>

{{ tx.cards([
  ["Nyisd meg", "center.topixity.hu", "https://center.topixity.hu", "A Center főoldala. Belépés a Minecraft-neveddel és a játékbeli jelszavaddal."]
]) }}

## Mi van benne

{{ tx.table(["Lap", "Mire való"], [
  ["**Rangok**",          "Rangvásárlás és -hosszabbítás, a rangok összehasonlítása"],
  ["**Coinok**",          "Topix Coin csomagok"],
  ["**Szerencsekerék**",  "Rangosoknak naponta egy pörgetés: coin vagy +1 nap rang"],
  ["**Feloldás**",        "Kitiltás vagy némítás rövidítése, feloldása — Topix Coinért"],
  ["**Statisztika**",     "A saját számaid szerverenként — SMP: skillek, duel, KOTH, pénz · PVP: kitenkénti eredmények"],
  ["**Toplisták**",       "Ki áll az élen a hálózaton"],
  ["**Eventek**",         "Mikor és mi jön legközelebb a szervereken — KOTH, parkour, ranked, UHC…"],
  ["**Játékosok**",       "Más játékosok nyilvános profilja"],
  ["**Fiókom**",          "Jelszó, e-mail-cím, az összekötött Discordod (összekötni a játékban, a `/link` paranccsal tudod), a Center kétlépcsős belépése (hitelesítő alkalmazással), rendeléseid"]
]) }}

## Belépés

{{ tx.steps([
  ["Nyisd meg a center.topixity.hu-t", "Bármilyen böngészőből, telefonról is."],
  ["Add meg a Minecraft-nevedet", "Pontosan úgy, ahogy a szerveren szerepel."],
  ["Add meg a játékbeli jelszavadat", "Ugyanazt, amivel a szerverre belépsz. <strong>Külön regisztráció nincs.</strong>"]
]) }}

{{ tx.note("tipp", "Belépés jelszó nélkül", "Ha épp a szerveren vagy, írd be a játékban: <code>/center</code>. Egyszer használható <strong>belépőkódot</strong> kapsz — a belépő oldalon a <strong>Kód a játékból</strong> gombbal jelszó nélkül bejutsz vele.") }}

### Ha össze van kötve a Discordod

Új eszközről a jelszavad után a Center egy **hatjegyű kódot** is kér. Kódot az összekötött Discord-fiókoddal kérhetsz a `🔗｜összekötés` szobában vagy a `/kod` paranccsal. Utána azon az eszközön elég a jelszavad. Ha a játékban `/2fa off`-ra állítottad a 2FA-t, vagy hitelesítő alkalmazást használsz, a belépéshez nem kell Discord-kód.

Kód kell **mindig** ezekhez, kikapcsolt 2FA mellett is: új jelszó, az e-mail-cím megadása, cseréje vagy levétele, és a hitelesítő alkalmazás bekapcsolása. **Hiába tudja valaki a jelszavad, a fiókodat ezzel nem tudja ellopni.**

{{ tx.note("figyelem", "A kódot ne add oda senkinek", "Csapattag <strong>soha</strong> nem kéri el. Ha nincs összekötve a Discordod, a fiókodat csak a jelszavad védi: összekötni a játékban, a <code>/link</code> paranccsal tudod.") }}

**Jelszót is itt tudsz változtatni:** belépés után **Fiókom → Jelszó**. Az új jelszó **8-32 karakter**, és összekötött fióknál a Discordod kódja is kell hozzá.

{{ tx.note("tipp", "Ugyanaz a jelszó", "Ha a Centerben megváltoztatod a jelszavadat, az a <strong>játékban is</strong> megváltozik — egy fiókod van, nem kettő.") }}

{{ tx.note("figyelem", "Sosem kérjük a jelszavadat", "Csapattag <strong>soha</strong> nem kér tőled jelszót Discordon, chaten vagy privátban. A jelszavadat kizárólag a <code>center.topixity.hu</code> belépő oldalára írd be, és ellenőrizd a címsort.") }}

Ha elfelejtetted: a belépő oldalon van **„Elfelejtetted a jelszavad?”** — e-mailben küld visszaállító linket. Ehhez kell, hogy legyen **megerősített** e-mail-cím a fiókodon; ezt a **Fiókom** alatt tudod megadni. Ha össze van kötve a Discordod, a link mellé a kódja is kell. Ha nincs e-mail-címed, de a játékba még be tudsz lépni, használd a `/center` kódot; ha oda sem, az összekötött Discordodon kért kóddal állíthatsz be új jelszót, vagy nyiss ticketet. Lásd: [Kezdő lépések](csatlakozas.md).

## Rangok

A rang a Topixity támogatói státusza: extrákat ad a játékban, és a vásárlásával a hálózat működését finanszírozod. Három rang van: **Bronze**, **Golden** és **Ultimate** — **30** vagy **90** napra veheted, a magasabb a kisebbek minden előnyét is megkapja. Mindegyik ad egyedi prefixet, és akkor is beengedi a szerverre, ha az tele van. Ezen felül röviden:

{{ tx.table(["Szerver", "Mit kapsz"], [
  ["**SMP**", "Több home, nagyobb enderchest és terület, induló pénz, óránkénti és napi jutalom, többek közt /craft, /hat, /nick, színes chat — részletek: [SMP rangok](szerver/smp/rangok.md)"],
  ["**PVP**", "Több saját kit hely és nagyobb party, armor trim, gyorskeresési elsőbbség, pajzs-minták és effektek, /mute — részletek: [PVP](szerver/pvp/README.md)"],
  ["**RandomKits**", "Több széf és aukció-hirdetés, nagyobb ölésenkénti pénz, napi és heti rang-jutalom, XP-szorzó, színes chat, VIP bánya — részletek: [RandomKits rangok](szerver/randomkits/rangok.md)"],
  ["**Center**", "Naponta egy pörgetés a Szerencsekeréken"]
]) }}

Hogy pontosan melyik rang mit ad és mennyibe kerül, azt a Centerben látod.

{{ tx.cards([
  ["Center", "Rangok", "https://center.topixity.hu/rangok", "A rangok egymás mellett, soronként összehasonlítva. Itt választasz, és itt is vásárolsz."]
]) }}

## Topix Coin

A Topix Coin (röviden **TC**) a Topixity saját fizetőeszköze. Csomagokban veszed a Centerben (a nagyobb csomaghoz bónusz jár), de rangosként a Szerencsekeréken is nyerhetsz. Elköltheted a Centerben (pl. feloldásra) és a szervereken, a `/shop` paranccsal nyíló **Coinboltban**. Nem azonos a játékban szerzett pénzzel: az a szerveren belüli gazdaság része.

{{ tx.cmdtable([
  ["/coins", "A TC-egyenleged a játékban."],
  ["/coins pay <játékos> <db>", "Coin küldése egy másik játékosnak."],
  ["/coins top", "Coin-toplista."],
  ["/coins elozmenyek", "A coin-mozgásaid."],
  ["/shop", "Coinbolt az adott szerveren."]
]) }}

{{ tx.cards([
  ["Center", "Coinok", "https://center.topixity.hu/coin", "A coin-csomagok, a hozzájuk tartozó árak és bónuszok. Itt szerzed be a TC-t."]
]) }}

## Vásárlás

{{ tx.steps([
  ["Lépj be a Centerbe", "A Minecraft-neveddel és a játékbeli jelszavaddal."],
  ["Válaszd ki, mit szeretnél", "Rangot a <strong>Rangok</strong>, coint a <strong>Coinok</strong> lapon."],
  ["Tedd kosárba és fizess", "Bankkártyás fizetés. Vásárlás előtt megadod, melyik játékos kapja."],
  ["Megérkezik", "A kézbesítés automatikus, jellemzően néhány percen belül. Egyes termékekhez a szerveren kell lenned — ilyenkor a következő belépésedkor érkezik. Az állapotát a <strong>Fiókom → Rendeléseid</strong> alatt követheted."]
]) }}

## Gyakori kérdések

{{ tx.faq([
  ["Kell külön fiókot regisztrálnom?", "Nem. A Center a játékbeli fiókodat használja — a neved és a jelszavad ugyanaz."],
  ["Bedrockról is be tudok lépni?", "Igen, a Bedrock-fiókoknak is van jelszavuk."],
  ["Hol veszek rangot vagy coint?", "A Centerben, a Rangok és a Coinok lapon."],
  ["Mi az a Szerencsekerék?", "Rangosként minden nap egyszer pörgethetsz a Centerben: coint vagy +1 nap rangot nyerhetsz. Aki hétfőtől szombatig minden nap pörget, annak a vasárnapi nyereménye dupla. A lobbyban a Szerencsekerék NPC-re kattintva is odajutsz."],
  ["Bannoltak — feloldathatom?", "A Feloldás lapon a kitiltást vagy a némítást Topix Coinért rövidítheted vagy feloldhatod. Csalásért (kliensért) kapott kitiltás ott nem oldható fel."],
  ["Biztonságos a bankkártyás fizetés?", "A fizetés a Stripe-on keresztül megy, a kártyaadataidat a Center nem látja és nem tárolja."],
  ["Hol látom, mit vásároltam?", "Fiókom → Rendeléseid. Ott az állapot is látszik."],
  ["Megvettem, de nem kaptam meg.", "Nézd meg a Fiókom → Rendeléseid alatt az állapotát. Ha ott is elakadt, írj a Discordon."],
  ["Mi a különbség a Center és a wiki között?", "A wikin a játék működéséről olvasol; a Centerben vásárolsz, és a saját adataidat nézed."]
]) }}

## Kapcsolódó

- [Csatlakozás](csatlakozas.md) — belépés a szerverre, regisztráció
- [Pénzszerzés](szerver/smp/penzszerzes.md) — a játékbeli pénz az SMP-n

<!-- JAVÍTVA 2026-12-01 (audit), forrás: Center forrás (Pelican 4b0dde45, apps/web/src): components/fejsav.tsx (lapok),
     app/(app)/kerek (napi 1 pörgetés rangosoknak, vasárnapi dupla), app/(app)/fiok/ketlepcsos (TOTP + tartalék kódok),
     app/belepes/kod + proxy Topixity-Core center.properties (/center kód), app/belepes/jelszo (megerősített e-mail),
     lib/feloldas.ts + beallitas.ts (a feloldás CSAK coinért, kliens-kitiltás nem oldható), lib/rangok-alap.ts
     (rangtábla; a DB-ben nincs `rangok` felülírás), (jogi)/aszf 10.1 (kézbesítés), center_settings.coin (lakat: false). -->
