{% import "/_lib/tx.md" as tx %}

# GYIK — Gyakori kérdések

## Csatlakozás

{{ tx.faq([
  ["Milyen Java verzió kell?", "1.20.4 vagy újabb. Régebbi verzióval nem tudsz fellépni."],
  ["Mobilról / konzolról (Bedrock) is megy?", "Igen — Bedrock cím: <code>br.topixity.hu:19132</code>."],
  ["Cracked klienssel csatlakozhatok?", "Igen, de <strong>regisztrálnod kell</strong> — prémium fiókkal is, minden belépésnél jelszóval lépsz be <em>(lásd: <a href='csatlakozas.html'>Kezdő lépések</a>)</em>."],
  ["Hány fiókkal lehetek fent egyszerre?", "Egy IP-címről legfeljebb <strong>4</strong> fiók lehet fent egyszerre a hálózaton."]
]) }}

## Fizetés

{{ tx.faq([
  ["Hogyan vásárolhatok rangot?", "A <a href='https://center.topixity.hu'>center.topixity.hu</a>-n keresztül, <strong>bankkártyával</strong>."],
  ["Mennyi idő alatt aktiválódik a rang?", "A kézbesítés automatikus, jellemzően néhány percen belül. Egyes termékekhez a szerveren kell lenned — ilyenkor a következő belépésedkor érkezik. Az állapotát a Centerben, a <strong>Fiókom → Rendeléseid</strong> alatt látod. Ha ott is elakadt, nyiss Discord ticket-et."],
  ["Visszafizetés van?", "Digitális termékről van szó: ha fizetés előtt kéred az azonnali teljesítést, a kézbesítéssel elveszted a 14 napos elállási jogot. A részleteket a Center <a href='https://center.topixity.hu/aszf'>ÁSZF</a>-je írja le."],
  ["Lejár a rang?", "Igen — <strong>30 napos</strong> és <strong>90 napos</strong> rangok vannak, a lejárat a vásárlástól számít, akkor is, ha közben nem játszol. A játékban a <code>/rang</code> megmutatja, meddig él a tiéd. Hosszabbítani a <a href='https://center.topixity.hu/rangok'>Centerben</a> tudod."],
  ["Mit ad a rang?", "Szerverenként mást — az összefoglaló a <a href='center.html'>Center</a> oldalon, a PVP-s részletek a <a href='szerver/pvp/index.html'>PVP</a> oldalon, a teljes összehasonlítás a <a href='https://center.topixity.hu/rangok'>Centerben</a>."]
]) }}

## Account

{{ tx.faq([
  ["Elfelejtettem a jelszavam.", "Ha van Discord-linkelésed, magad is meg tudod oldani: a <strong>bejelentkezési képernyőn</strong> írd be a <code>/discord recover</code> parancsot — nem kell hozzá belépned. A linkelt Discord-fiókod DM-ébe érkezik egy megerősítő üzenet a Tx-2FA bottól, és jóváhagyás után a rendszer új jelszót generál. Ha van megerősített e-mail-címed a Centerben, a Center belépő oldalán az <strong>Elfelejtetted a jelszavad?</strong> linkkel is újat kérhetsz. Ha egyik sincs, nyiss Discord ticket-et. <em>(Részletek: <a href='csatlakozas.html'>Csatlakozás</a>.)</em>"],
  ["Át tudom adni / eladni a fiókom?", "Nem — a <a href='szabalyzat.html'>Szabályzat</a> szerint a fiók megosztása vagy értékesítése tilos."],
  ["Hogyan linkeljem a Discord-om?", "A játékban írd be <code>/discord add</code>-et, majd a kapott kódot a Discord-on a <strong>Tx-2FA#0316</strong> botnak DM-ben, <strong>VAGY</strong> a <code>#📜｜commands</code> csatornán: <code>/link &lt;kód&gt;</code>. Egy Discordhoz legfeljebb 3 Minecraft-fiók köthető. Részletek: <a href='csatlakozas.html'>Kezdő lépések</a>."]
]) }}

## Hibák / problémák

{{ tx.faq([
  ["„Kicked: Connection lost”", "Hálózati hiba — próbáld újra. Ha tartósan jelentkezik, nyiss Discord ticket-et."],
  ["Lag, magas ping", "A pinged a <strong>scoreboardon</strong> (jobb oldalt) láthatod, automatikusan frissül. Ha tartósan 60 ms feletti, valószínűleg a saját hálózatoddal van probléma. Ha minden játékosnak lag-os, jelezzd a staffnak Discord-on."],
  ["Eltűnt egy itemem, mit tegyek?", "Nyiss Discord ticket-et — a logokat átnézzük, és igyekszünk pótolni a tárgyat. <em>(Megjegyzés: nem minden eset visszanyerhető — pl. lavás halál, despawn — de a szándékos hibákat / bugokat orvosoljuk.)</em>"]
]) }}

<!-- JAVÍTVA 2026-12-01 (audit): IP-limit = proxy Topixity-Core ip-limit.properties max-per-ip=4; nLogin autologin.premium
     és session KI (minden belépés jelszavas); Discord account.limit 3 (nlogin/premium/2fa/discord.yml); kézbesítés és
     elállás = Center ÁSZF 10.1 / 11.2; /rang = Topixity-Core (rang + lejárat). A „~30 másodperc” állítás nem mérhető,
     ezért az ÁSZF szövege váltotta. A #ticket csatornanév nem ellenőrizhető (Discord) — kivéve. -->
