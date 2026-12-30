{% import "/_lib/tx.md" as tx %}

# UHC event

{{ tx.pills([["brand", "PVP"], ["warn", "Időszakos event"], ["", "Nincs regeneráció"]]) }}

<p class="tx-lead">Ultra Hardcore: nincs természetes regeneráció — gyógyulni csak <strong>arany fejből</strong> tudsz, amit egy megölt játékos fejéből craftolsz. Az utolsó túlélő nyer.</p>

{{ tx.cards([
  ["Center", "Mikor lesz a következő?", "https://center.topixity.hu/eventek", "Az UHC időpontjai a Center Eventek lapján. Indulás előtt a chat is meghirdeti."]
]) }}

## Hogyan játszd

{{ tx.steps([
  ["Ha fut event, írd: <code>/uhc join</code>", "A csatlakozási ablak <strong>60 másodperc</strong>, egy eventre legfeljebb <strong>32</strong> játékos fér be. Közben szavazhatsz arról, legyen-e pajzs: <code>/uhc vote igen</code> vagy <code>/uhc vote nem</code>."],
  ["Kiszórás", "Mindenkit szétszór a pályán, egymástól távol. Kezdésnek <strong>10 sült marhahúst</strong> kapsz."],
  ["Az első 10 perc védett", "Ez a grace period: nincs PvP, és nem sebződsz. Gyűjts nyersanyagot!"],
  ["Gyűjts, majd harcolj", "A kibányászott blokk <strong>kiolvasztva</strong> kerül egyenesen a zsebedbe."],
  ["Gyógyulás: arany fej", "8 aranyrúd + egy megölt játékos feje."]
]) }}

## Miben más, mint a sima Minecraft

{{ tx.table(["Szabály", "Hogy működik"], [
  ["Regeneráció", "**Nincs** — csak arany fejjel gyógyulsz"],
  ["Arany fej", "Regeneration III 5 mp-ig + 2 arany szív 2 percig"],
  ["Ellenséges mobok", "Nincsenek. Állat bőven van, egy ütésből meghal, és sült húst dob"],
  ["Esési sebzés", "Nincs — kivéve, ha hegyes csepegőkőre esel"],
  ["Bányászat", "**Autosmelt** — a blokk kiolvasztva, egyenesen az inventoryba kerül; a kavicsból mindig kova lesz"],
  ["Szerszámok", "A csákány, ásó, balta és kapa magától Efficiency III + Unbreaking II-t kap"],
  ["Fa", "Baltával egy rönk kiütése az egész fát kidönti; a lombból kézzel 75% eséllyel alma esik"],
  ["Gyémánt", "A szokásosnál negyedével kevesebb"],
  ["Enchant-limit", "Power legfeljebb II, Sharpness legfeljebb IV"],
  ["Pókháló", "Legfeljebb 8 lehet nálad"],
  ["Pálya", "Síkság, barlangokkal; struktúrák közül csak falu, bánya és ruined portal — saját loottal. Nether és End nincs"],
  ["Nehézség", "Hard"],
  ["Grace period", "**10 perc**"],
  ["Ölés után", "60 másodpercig nem sebezhet más játékos — ha te ütsz meg valakit, a védelem azonnal lekerül"],
  ["Halál", "A cuccod ládába kerül; 30 mp-ig csak a gyilkosod nyithatja ki, 60 mp múlva a láda szétrobban, és a tartalma a földre esik. Utána nézőként maradhatsz"]
]) }}

## A határ

A pálya **1000 blokk** sugarú. A grace után a határ **lépcsőzetesen** szűkül: négypercenként **100** blokkot ugrik **100**-ig, onnan percenként **10**-et, és **10** blokknál megáll. Előtte a chat szól, mikor és mekkorára szűkül. Aki kint reked, azt a határ visszahúzza; **500** blokktól a határ mentén bedrock fal áll, amire építeni is lehet.

{{ tx.note("info", "Duel közben nem", "Amíg UHC-ben vagy, nem küldhetsz és nem fogadhatsz el párbajt.") }}

## Parancsok

{{ tx.cmdtable([
  ["/uhc status", "Megy-e most event, és hol tart."],
  ["/uhc join",   "Csatlakozás — csak a 60 mp-es ablakban."],
  ["/uhc leave",  "Kilépés."],
  ["/uhc vote <igen/nem>", "Szavazás: legyen-e pajzs az eventen."]
]) }}

<!-- JAVÍTVA 2026-12-01 (audit), forrás PROD PVP plugins/TopixPVP/config.yml `uhc:` — join-window-seconds 60,
     max-players 32, grace-minutes 10, difficulty HARD, border.mode steps, radius 1000, ladder (above 100 step 100
     interval 240; above 0 step 10 interval 60), min-radius 10, bedrock-wall from-radius 500, autosmelt, autopickup,
     gravel-flint, tool-enchant eff 3 / unb 2, treechopper require-axe, leaf-apple 75, diamond-nerf 25%, start-items
     10 COOKED_BEEF, mobs.block-hostile, enchant-limits power 2 / sharpness 4, item-limits COBWEB 8,
     fall-damage off + dripstone, kill-protection 60, death-chest 60 / lock 30, golden-head regen III 5 s +
     absorption I 120 s, shield-vote, world single-biome PLAINS, structures whitelist village/ruined_portal/mineshaft,
     allow-portals false, block-duels true. A /uhc vote = PAJZS-szavazás (messages uhc.usage).
     Időpont szándékosan nincs: Center /eventek. -->
