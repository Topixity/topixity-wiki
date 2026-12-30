{% import "/_lib/tx.md" as tx %}

# Parancsok

{{ tx.pills([["brand", "RandomKits"], ["aqua", "Teljes lista"]]) }}

<p class="tx-lead">A RandomKits játékos-parancsai témánként.</p>

{{ tx.note("tipp", "NPC-k és menük", "A spawnon az NPC-k megnyitják a legtöbb menüt: Kit-háború, Ércváltó, Töredék-váltó, Csapatok, boltok és ládák. Telefonról vagy konzolról is elég rájuk kattintani.") }}

## Kit és harc

{{ tx.table(["Parancs", "Mit csinál"], [
  ["<code>/kitinfo &lt;kit&gt;</code>", "Egy random kit adatai: név, tárgyszám, mikor jár."],
  ["<code>/rkreroll</code>", "A kit újrasorsolása pénzért — az árat mutatja, megerősítés után sorsol."],
  ["<code>/rkreroll igen</code>", "A felajánlott újrasorsolás megerősítése."],
  ["<code>/randomkits featured</code>", "A mai ritka kit megtekintése. A `/randomkits` önmagában a súgót adja. Röviden: `/rk`."],
  ["<code>/level</code>", "A szinted és az XP-d."],
  ["<code>/stats [játékos]</code>", "Statisztika-menü. Ugyanez: `/rkstats`."],
  ["<code>/rktop &lt;kill&#124;streak&#124;best-streak&#124;death&#124;ores&#124;boss-damage&#124;boss-kills&gt; [oldal]</code>", "Toplisták."],
  ["<code>/spawn</code>", "Teleport a spawnra, rövid várakozás után."],
  ["<code>/rkspeed [on&#124;off]</code>", "A spawn-gyorsítás ki- és bekapcsolása."]
]) }}

## Küldetések és jutalmak

{{ tx.cmdtable([
  ["/kezdoquest", "Kezdő küldetéslánc — tíz lépés, fődíjjal."],
  ["/grind", "Az öt grind-küldetés. Röviden: `/rkquest`."],
  ["/jutalom", "Napi és heti rang-jutalom. Ugyanez: `/napijutalom`."],
  ["/quests", "Napi küldetések. Ugyanez: `/dailyquests`, `/dq`."],
  ["/battlepass", "Battlepass menü. Röviden: `/bp`. Alparancs: `kuldetesek`, `atvesz`."]
]) }}

## Események

{{ tx.cmdtable([
  ["/kithaboru", "Kit-háború menü: menetrend, szabályok, jutalmak. Ugyanez: `/kitwar`."],
  ["/kithaboru jutalmak", "A helyezés szerinti jutalmak."],
  ["/kithaboru join", "Csatlakozás a gyűlés alatt."],
  ["/kithaboru leave", "Kilépés."]
]) }}

## Pénz és kereskedés

{{ tx.cmdtable([
  ["/ah", "Aukciósház. `/ah sell <ár> [darab]`, `/ah search <szöveg>`, `/ah view <játékos>`, `/ah history`."],
  ["/trade <játékos>", "Cserekérés. `/trade accept <játékos>`, `/trade deny <játékos>`, `/trade toggle`."],
  ["/vault [szám]", "Széf megnyitása. Ugyanez: `/pv`."],
  ["/withdraw", "Pénz vagy XP utalvánnyá váltása. A teljes súgó: `/bytewithdraw help`."],
  ["/cf", "Coinflip menü. `/cf create <összeg>`, `/cf cancel`, `/cf hide`."],
  ["/bounty", "Fejpénzek. `/bounty new <játékos> <összeg>`, `/bounty top`, `/hunters`."],
  ["/lottery", "Lottó. `/lottery buy`, `/lottery status`."],
  ["/axboosters", "A boostereid menüje."],
  ["/coinbolt", "Coinbolt — kulcsok, lootbox, VIP bánya, extra széf, Prémium Battlepass."],
  ["/pay <játékos> <összeg>", "Pénz küldése."],
  ["/baltop", "A leggazdagabb játékosok."]
]) }}

## Csapat

{{ tx.cmdtable([
  ["/team create <név>", "Új csapat."],
  ["/team invite <játékos>", "Meghívás (a csapat adminjának)."],
  ["/team join <csapat>", "Belépés meghívásra."],
  ["/team leave", "Kilépés a csapatból."],
  ["/team info [csapat]", "Csapat adatai."],
  ["/team chat", "Csapat-chat be/ki. Egy üzenet: `! <üzenet>`."],
  ["/team ally <csapat>", "Szövetség kérése (a tulajdonosnak)."],
  ["/team bal, deposit <összeg>, withdraw <összeg>", "A csapat kasszája."],
  ["/team echest", "Csapat-láda."],
  ["/team top, /team baltop", "Csapat-toplisták."]
]) }}

A csapat-bázis, -warp és újraéledési horgony ezen a szerveren nem elérhető.

## Kényelmi parancsok

{{ tx.cmdtable([
  ["/clear", "Az inventory kiürítése."],
  ["/disposal", "Kuka."],
  ["/workbench", "Munkapad."],
  ["/rename", "Tárgy átnevezése — színekkel, formázással és hex színnel."],
  ["/ec", "Ender láda."],
  ["/pweather", "Saját időjárás."],
  ["/skull", "Fej."]
]) }}

## Chat és egyéb

{{ tx.cmdtable([
  ["/msg <játékos> <üzenet>", "Privát üzenet. Röviden: `/m`, `/tell`, `/w`. Válasz: `/r`."],
  ["/mail", "Üzenet hagyása offline játékosnak."],
  ["/afk", "AFK mód. Az AFK idő a küldetésekben nem számít."],
  ["/list", "Online játékosok."],
  ["/voicechat", "A beszélgetés-beállítások — lásd [Voice chat](../../voice-chat.md)."],
  ["/help", "A szerver súgója."]
]) }}

<!-- Forrás (2026-12-07): PROD plugin.yml + config.yml + LuckPerms (topixsmp, server=randomkits, csak SELECT). -->
