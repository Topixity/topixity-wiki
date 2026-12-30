{% import "/_lib/tx.md" as tx %}

# Kezdő lépések

{{ tx.pills([["warn", "Regisztráció kötelező"], ["brand", "Tx-2FA"]]) }}

<p class="tx-lead">A Topixity-n <strong>authentikációs rendszer</strong> fut — minden játékosnak regisztrálnia kell, hogy a fiókja védett legyen. A Discord linkelés ezt <strong>Tx-2FA</strong>-ként kiegészíti, és biztonságosabbá teszi a belépést.</p>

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

## 3. Discord linkelés + 2FA

A Discord fiók linkelésével:

- **Helyreállítás** — ha elfelejtenéd a jelszót, Discord-on tudod magad helyreállítani (lásd 4. pont)

A 2FA bekapcsolásával:

- Ha a linkelés után bekapcsolod a 2FA-t, csak a saját Discord-odról megerősítve engedélyezett a Topixityre a fellépés
- **Belépés-jóváhagyás** — bekapcsolt 2FA mellett belépéskor (főleg **új eszközről/IP-ről**) a Discord-odra érkezik egy **Allow / Deny** gombos üzenet a Tx-2FA bottól; csak az **Allow** után tudsz belépni. Ha nem te voltál, nyomj **Deny**-t és azonnal változtass jelszót.

{{ tx.note("figyelem", "Fontos", "A linkelés önmagában <strong>csak helyreállításra</strong> jó — a belépést <strong>nem</strong> védi. Ha valaki megtudja a jelszavad és <strong>nincs bekapcsolva a 2FA</strong>, be tud lépni, és akár le is veheti a linkelésed (külön megerősítés nélkül), majd jelszót válthat. <strong>A fiókod csak akkor van igazán védve, ha bekapcsolod a 2FA-t</strong> — onnantól minden belépést a saját Discord-odról kell jóváhagynod, így a jelszó kiszivárgása önmagában nem elég a feltöréshez.") }}

### Linkelés lépései

{{ tx.steps([
  ["Minecraft-ban írd: <code>/discord add</code>", "Kapsz egy kódot — a chatben kattintással kimásolhatod a teljes parancsot."],
  ["Discord-on írd be a <code>/link &lt;kód&gt;</code> parancsot", "Két helyen működik: a <strong>Tx-2FA#0316</strong> botnak <strong>privát üzenetben</strong> (DM), <strong>VAGY</strong> a <code>#📜｜commands</code> csatornában."],
  ["Kész", "A fiókok össze vannak kötve."]
]) }}

Egy Discord-fiókhoz legfeljebb **3** Minecraft-fiókot köthetsz. Nagyon friss Discord-fiókkal a linkelés nem megy.

### Discord parancsok

{{ tx.cmdtable([
  ["/discord",           "A linkelés állapota és a parancsok listája"],
  ["/discord add",       "Linkelés indítása (kódot ad, amit Discordon a botnak `/link <kód>`-dal kell beadni)"],
  ["/discord remove",    "A linkelt Discord eltávolítása a fiókodról"],
  ["/discord twofactor", "2FA be/ki kapcsolása — bekapcsolva a belépést Discord-on kell jóváhagynod"],
  ["/discord recover",   "Elfelejtett jelszó helyreállítása — **a bejelentkezési képernyőn** írd be, nem kell hozzá belépned (lásd 4. pont)"]
]) }}

## 4. Elfelejtett jelszó / fiók-helyreállítás

**Ha van Discord linkelésed**, magad is helyre tudod állítani. A parancsot **a bejelentkezési képernyőn** írd be — épp azért, mert belépni nem tudsz:

```
/discord recover
```

→ A linkelt Discord-fiókod DM-ébe érkezik egy **Allow / Deny** gombos üzenet a **Tx-2FA** bottól. **Allow**-olod a saját Discord-odról, és a rendszer automatikusan új jelszót generál neked.

**Ha NINCS Discord linkelésed** (vagy nem férsz hozzá a linkelt Discord-fiókhoz): a Discord szerverünkön nyiss **ticketet** — a staff manuálisan segít.

## 5. Jelszó megváltoztatása

Ha **be tudsz lépni**, és csak új jelszót szeretnél, nem kell helyreállítás. Kétféleképpen is megteheted.

### A játékban

```
/changepassword <régi jelszó> <új jelszó>
```

Példa: `/changepassword Macska123 Kutya456`

{{ tx.note("info", "A régi jelszó is kell hozzá", "A parancs <strong>két</strong> jelszót vár: elsőnek a jelenlegit, utána az újat. A parancs a hálózat bármelyik szerverén működik, nem csak a bejelentkezési képernyőn.") }}

### A Centeren

Böngészőből is át tudod írni: lépj be a [Centerbe](center.md) a Minecraft-neveddel és a jelenlegi jelszavaddal, majd **Fiókom → Jelszó**.

{{ tx.note("tipp", "Egy jelszavad van", "A Centerben beállított új jelszó a <strong>játékban is</strong> azonnal érvényes — ugyanaz a fiók. Nem kell külön regisztrálni a Centerbe.") }}

{{ tx.note("info", "Belépés a Centerbe jelszó nélkül", "Ha a játékban vagy, írd be: <code>/center</code>. Kapsz egy <strong>egyszer használható belépőkódot</strong>, amivel a Center <strong>Kód a játékból</strong> belépésén jelszó nélkül bejutsz — onnan a jelszavadat is átírhatod.") }}

Mikor érdemes lecserélni:

- **Helyreállítás után** — a `/discord recover` egy generált jelszót ad, azt írd át olyanra, amit meg is jegyzel
- **Ha `Deny`-t nyomtál** egy belépés-jóváhagyáson, mert nem te próbáltál belépni
- Ha bárhol megosztottad vagy leírtad a jelszavad

{{ tx.note("veszely", "Ha a régi jelszót nem tudod", "Akkor nem ezt a parancsot keresed. <strong>Nyiss ticketet a Discordon.</strong>") }}

## 6. Merre tovább?

Ha regisztráltál és linkelted a Discordod, már csak egy döntés maradt: **melyik szerverre mész**. Az első lépések onnantól szerverenként mások.

{{ tx.cards([
  ["Survival",     "SMP", "szerver/smp/index.html", "Közösségi survival területvédelemmel, gazdasággal, skillrendszerrel és klánokkal."],
  ["Practice PvP", "PVP", "szerver/pvp/index.html", "Kit-alapú harc 1v1-től 5v5-ig, gyorskeresés, saját kit-szerkesztő és ranked torna."],
  ["Random kit", "RandomKits", "szerver/randomkits/index.html", "Minden élet új, véletlen felszerelés: arénák, bányák, napi boss, Kit-háború és Battlepass."]
]) }}

{{ tx.note("tipp", "Csatlakozz a Discordhoz", "A frissítésekről, eseményekről és leállásokról a <a href='https://dc.topixity.hu'>Discord szerverünkön</a> értesülsz először.") }}

<!-- JAVÍTVA 2026-12-01 (audit), forrás PROD proxy (VPS bbe5f528) plugins/nlogin: config.yml security.auth-timeout 90,
     passwords small 5 / large 32, commands register [register, reg], login [login, l, log], changepass
     [changepass, changepassword]; premium/config.yml autologin.premium/bedrock/session = false (mindenki jelszóval lép be);
     premium/2fa/discord.yml enable-2fa true, account.limit 3; lang/messages_hu.yml 2fa.help-command: a 2FA kapcsoló
     alparancsa `twofactor` (a régi lap `/discord 2fa`-t írt — játékban ellenőrizendő, hogy alias-e);
     a Discord-kód formátuma („6 számjegyű”) nem mérhető, ezért kivéve. Lobby-1 txLobbyCore `eula:` (Elfogadás tábla),
     Hubbly items.yml (Szerverválasztó iránytű). /center: proxy Topixity-Core center.properties + Center app/belepes/kod. -->
