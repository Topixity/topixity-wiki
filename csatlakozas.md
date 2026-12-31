{% import "/_lib/tx.md" as tx %}

# Kezdő lépések

{{ tx.pills([["warn", "Regisztráció kötelező"], ["brand", "Tx-2FA"]]) }}

<p class="tx-lead">A Topixity-n <strong>authentikációs rendszer</strong> fut — minden játékosnak regisztrálnia kell, hogy a fiókja védett legyen. Ha a Discordodat is összekötöd vele, új helyről csak a te jóváhagyásoddal lehet belépni.</p>

## 1. Regisztráció

Első belépéskor írd a chatbe:

```
/register <jelszó> <jelszó>
```

Példa: `/register Macska123 Macska123`

{{ tx.note("info", "Jelszó", "A jelszót <strong>kétszer</strong> kell megadnod (a két érték egyezzen meg). Min. 5, max. 32 karakter.") }}

Röviden: `/reg <jelszó> <jelszó>`. Javán és Bedrockon is ugyanígy kell regisztrálni.

## 2. Bejelentkezés

Minden további belépésnél — akkor is, ha prémium (megvásárolt) Minecraft-fiókod van:

```
/login <jelszó>
```

Röviden: `/l <jelszó>`.

{{ tx.note("figyelem", "90 másodperc", "A regisztrációra, illetve a bejelentkezésre <strong>90 másodperced</strong> van — utána a szerver kidob, és újra kell csatlakoznod.") }}

### Szabályzat elfogadása

Az első bejelentkezés után a **lobbyba** kerülsz. Itt el kell fogadnod a szabályzatot: kattints az **[Elfogadás]** táblára — a pontos teendőt a képernyőn is látod. Ezt csak egyszer kell megtenned. A szabályokat előre is elolvashatod: [Szabályzat](szabalyzat.md).

A lobbyból az **iránytűvel** (Szerverválasztó) vagy a szerverek NPC-ivel jutsz tovább az SMP-re, a PVP-re és a RandomKitsre.

## 3. Discord-összekötés és 2FA

Kösd össze a Discordodat a Minecraft-fiókoddal, és két dolgot kapsz:

- **Védett belépés (2FA):** új helyről csak akkor lehet belépni a fiókodba, ha a Discordodon jóváhagyod. Hiába tudja valaki a jelszavad.
- **Új jelszó, ha elfelejtenéd:** a Discordodon kért kóddal magad állíthatsz be újat (lásd 4. pont).

{{ tx.note("tipp", "Az összekötött fiókod nem lophatják el a jelszavaddal", "<strong>Hiába tudja valaki a jelszavad:</strong> a Discordod kódja nélkül nem állíthat be új jelszót, nem választhatja le a Discordod, és másikat sem köthet a fiókodhoz. A 2FA-t hagyd bekapcsolva, így új helyről belépni sem tud.") }}

{{ tx.note("tipp", "A 2FA magától bekapcsol", "Az összekötéssel együtt a kétlépcsős belépés is bekapcsol, külön teendőd nincs vele. Ha korábban már összekötötted a fiókod, <strong>nem kell újra</strong>.") }}

### Az összekötés lépései

{{ tx.steps([
  ["Lépj be a Discord-szerverünkre", "A címe: <a href='https://dc.topixity.hu'>dc.topixity.hu</a>. Engedélyezd rajta a <strong>privát üzeneteket</strong>, mert a <strong>Tx-2FA</strong> bot privátban ír neked."],
  ["Kérj egy kódot", "Nyomd meg a <strong>Kód kérése</strong> gombot a <code>🔗｜összekötés</code> szobában, vagy írd be bármelyik szobában: <code>/kod</code>. A kódot csak te látod, <strong>5 percig</strong> él, és egyszer használható."],
  ["Írd be a játékban: <code>/link &lt;kód&gt;</code>", "Előtte lépj be a szerverre a jelszavaddal. A chatben megjelenik, melyik Discord-fiókhoz kötnéd magad."],
  ["Ha a saját Discord-nevedet látod: <code>/link confirm</code>", "Erre <strong>1 perced</strong> van. Kész, a bot privátban is megírja, hogy sikerült."]
]) }}

{{ tx.note("veszely", "A kódodat ne add oda senkinek", "<strong>A staffnak sem.</strong> A kóddal új jelszót lehet beállítani a fiókodra. Mástól kapott kódot se írj be: azzal az ő Discordjához kötnéd a fiókodat.") }}

Egy Discord-fiókhoz legfeljebb **3** Minecraft-fiókot köthetsz. Frissen, 10 percen belül létrehozott Discord-fiókkal az összekötés nem megy.

### Belépés bekapcsolt 2FA-val

{{ tx.steps([
  ["Írd be a jelszavad", "Ugyanúgy, mint eddig: <code>/login &lt;jelszó&gt;</code>. Ha jóváhagyás kell, a képernyőn megjelenik egy <strong>szám</strong>."],
  ["Nézd meg a Discordod", "A Tx-2FA bot privátban megkérdezi, te lépsz-e be, és ő is ír egy számot."],
  ["Ha a két szám egyezik, nyomd meg: <strong>Én vagyok</strong>", "Erre <strong>2 perced</strong> van, utána a szerver kiléptet, és újra kell próbálnod."]
]) }}

{{ tx.note("info", "Telefonon játszol?", "A Minecraft kiléphet, amíg a Discordot nyitod meg. Nem baj: nyomd meg az <strong>Én vagyok</strong> gombot, és <strong>2 percen belül</strong> lépj be újra a jelszavaddal. Ekkor már nem kérdezünk rá.") }}

**Nem te léptél be?** Nyomd meg a **Nem én vagyok** gombot, és azonnal változtass jelszót, mert valaki tudja a mostanit. A gomb 10 percre lezárja a fiókod, de új jelszót ez idő alatt is beállíthatsz (lásd 4. pont). Ha véletlenül mégis jóváhagytad, azonnal nyiss **ticketet** a Discord-szerverünkön, hogy a staff kiléptesse az illetőt.

### A 2FA beállítása

A játékban, belépve állíthatod:

{{ tx.cmdtable([
  ["/2fa",        "Megmutatja, most melyik beállítás él"],
  ["/2fa newip",  "Csak új IP-címről kér jóváhagyást. **Ez az alapbeállítás.**"],
  ["/2fa always", "Minden belépésnél jóváhagyást kér"],
  ["/2fa off",    "Kikapcsolja: a belépéshez elég a jelszó"]
]) }}

{{ tx.note("figyelem", "Kikapcsolva csak a jelszavad véd", "Az összekötés ilyenkor is megmarad: új jelszóhoz és leválasztáshoz továbbra is a Discordod kódja kell, a Centerben is. Ha régebben kikapcsoltad a 2FA-t, az most is kikapcsolva van, a <code>/2fa newip</code> kapcsolja vissza.") }}

Az otthoni IP-címed magától is változhat, például a router újraindítása után. Ilyenkor a bot újra megkérdez.

### Leválasztás, másik Discord

1. Kérj kódot azzal a Discord-fiókkal, amelyik **most** össze van kötve.
2. Írd be a játékban: `/unlink <kód>`
3. Ha másik Discordot szeretnél, kérj kódot az új fiókkal is, és kösd össze a fenti lépésekkel.

Leválasztás után a 2FA sem véd tovább. Ha a régi Discordodhoz már nem férsz hozzá, nyiss **ticketet** a Discord-szerverünkön.

{{ tx.note("info", "Összekötni a játékban kell", "A <a href='center.html'>Centerben</a> a Fiókom lapon látod az összekötött Discordodat, de összekötni a játékban, a <code>/link</code> paranccsal tudod. Összekötött fióknál a Center is kódot kér új eszközről, új jelszóhoz és az e-mail-címhez. A belépésed védelmét és a Discord-rangodat is ez adja.") }}

## 4. Elfelejtett jelszó

**Ha össze van kötve a Discordod**, magad is be tudsz állítani új jelszót, belépned sem kell hozzá:

{{ tx.steps([
  ["Kérj kódot a Discordon", "Az összekötött fiókoddal: a <strong>Kód kérése</strong> gombbal a <code>🔗｜összekötés</code> szobában, vagy a <code>/kod</code> paranccsal."],
  ["Csatlakozz a szerverre, és belépés helyett írd be: <code>/changepass &lt;kód&gt; &lt;új jelszó&gt;</code>", "Az új jelszó <strong>8-32 karakter</strong> legyen, és ne a neved."],
  ["Lépj be az új jelszóval", "A szerver kiléptet, és kiírja, hogy az új jelszó él. Csatlakozz újra: <code>/login &lt;új jelszó&gt;</code>"]
]) }}

**Ha nincs összekötve**, de van megerősített e-mail-címed a [Centerben](center.md), a Center belépő oldalán az **Elfelejtetted a jelszavad?** linkkel kérhetsz újat. Ha az sincs, nyiss **ticketet** a Discord-szerverünkön.

## 5. Jelszó megváltoztatása

Ha **be tudsz lépni**, és csak új jelszót szeretnél, kétféleképpen is megteheted.

### A játékban

{{ tx.table(["A fiókod", "Parancs"], [
  ["Össze van kötve a Discordoddal", "`/changepass <kód> <új jelszó>`"],
  ["Nincs összekötve",               "`/changepass <régi jelszó> <új jelszó>`"]
]) }}

A kódot ugyanott kéred, ahol az összekötéshez: a `🔗｜összekötés` szobában vagy a `/kod` paranccsal. Az új jelszó itt is **8-32 karakter**. A parancs a hálózat bármelyik szerverén működik, a hosszabb `/changepassword` alakban is.

### A Centeren

Böngészőből is át tudod írni: lépj be a [Centerbe](center.md) a Minecraft-neveddel és a jelenlegi jelszavaddal, majd **Fiókom → Jelszó**. Az új jelszó itt is **8-32 karakter**, és ha össze van kötve a Discordod, egy ugyanott kért kód is kell hozzá.

{{ tx.note("tipp", "Egy jelszavad van", "A Centerben beállított új jelszó a <strong>játékban is</strong> azonnal érvényes — ugyanaz a fiók. Nem kell külön regisztrálni a Centerbe.") }}

{{ tx.note("info", "Belépés a Centerbe jelszó nélkül", "Ha a játékban vagy, írd be: <code>/center</code>. Kapsz egy <strong>egyszer használható belépőkódot</strong>, amivel a Center <strong>Kód a játékból</strong> belépésén jelszó nélkül bejutsz.") }}

Mikor érdemes lecserélni:

- **Ha a „Nem én vagyok” vagy a „Nem én voltam” gombot nyomtad meg**, mert nem te léptél be
- Ha bárhol megosztottad vagy leírtad a jelszavad

{{ tx.note("veszely", "Ha a régi jelszót nem tudod", "Összekötött Discorddal a kód elég hozzá, a régi jelszó nem kell. Összekötés nélkül a <strong>4. pont</strong> segít.") }}

## 6. Merre tovább?

Ha regisztráltál és összekötötted a Discordod, már csak egy döntés maradt: **melyik szerverre mész**. Az első lépések onnantól szerverenként mások.

{{ tx.cards([
  ["Survival",     "SMP", "szerver/smp/index.html", "Közösségi survival területvédelemmel, gazdasággal, skillrendszerrel és klánokkal."],
  ["Practice PvP", "PVP", "szerver/pvp/index.html", "Kit-alapú harc 1v1-től 5v5-ig, gyorskeresés, saját kit-szerkesztő és ranked torna."],
  ["Random kit", "RandomKits", "szerver/randomkits/index.html", "Minden élet új, véletlen felszerelés: arénák, bányák, napi boss, Kit-háború és Battlepass."]
]) }}

{{ tx.note("tipp", "Csatlakozz a Discordhoz", "A frissítésekről, eseményekről és leállásokról a <a href='https://dc.topixity.hu'>Discord szerverünkön</a> értesülsz először.") }}

<!-- JAVÍTVA 2026-12-01 (audit), forrás PROD proxy (VPS bbe5f528) plugins/nlogin: config.yml security.auth-timeout 90,
     passwords small 5 / large 32, commands register [register, reg], login [login, l, log], changepass
     [changepass, changepassword]; premium/config.yml autologin.premium/bedrock/session = false (mindenki jelszóval lép be);
     premium/2fa/discord.yml account.limit 3. Lobby-1 txLobbyCore `eula:` (Elfogadás tábla),
     Hubbly items.yml (Szerverválasztó iránytű). /center: proxy Topixity-Core center.properties + Center app/belepes/kod.
     ÁTÍRVA 2026-12-30: a 3-5. pont a TX2FA plugin szerint (az nLogin saját /discord, /recover, /changepass parancsa ki van
     kapcsolva); forrás: PROD proxy tx2fa.properties (kód 300 mp, visszalépés 120 mp, /kod mindenkinek), LinkCommand
     (jóváhagyás 60 mp), LoginGate (válasz 2 perc, zárás 10 perc), PasswordRules (8-32), discord.yml block-recent 600 mp. -->
