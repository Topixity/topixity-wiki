{% import "/_lib/tx.md" as tx %}

# Statisztika és toplista

{{ tx.pills([["brand", "RandomKits"], ["aqua", "K/D · Killstreak · Érc · Boss"], ["", "Szezonos"]]) }}

<p class="tx-lead">A RandomKits mindent számol: ölést, halált, killstreaket, kibányászott ércet és boss-sebzést. A számaidat a <code>/stats</code> mutatja, a legjobbakat a <code>/rktop</code>.</p>

## A saját statisztikád: <code>/stats</code>

A <code>/stats</code> menüje (másik játékosét is megnézheted: <code>/stats &lt;játékos&gt;</code>) megmutatja:

- **K/D**: ölés, halál és az arányuk, a helyezéseddel;
- **Killstreak**: a mostani sorozatod és a rekordod;
- **Legritkább kit**: a legjobb kit, amit sorsoltál, és az esélye;
- **Bányászott érc**: a kibányászott ércek száma;
- **Boss**: a boss-ölések és a boss-sebzésed.

## Toplisták: <code>/rktop</code>

{{ tx.cmdtable([
  ["/rktop kill", "Ölés-toplista."],
  ["/rktop streak", "A mostani killstreak-sorozatok."],
  ["/rktop best-streak", "A killstreak-rekordok."],
  ["/rktop death", "Halál-toplista."],
  ["/rktop ores", "Kibányászott ércek."],
  ["/rktop boss-damage", "Boss-sebzés."],
  ["/rktop boss-kills", "Boss-ölések."]
]) }}

Egy lap **5 helyezést** mutat; a második lapot a <code>/rktop kill 2</code> adja. Az első 10 hely számít.

## Ölés és killstreak

- Ha megölsz egy játékost, **pénzt** kapsz (200 $-tól, rangtól függően — lásd [Rangok](rangok.md)).
- **Killstreak**: a halál nélküli ölések sorozata. **5, 10, 15, 20 és 25** ölésnél az egész szerver üzenetet kap.
- **Ölés-védelem**: ugyanazt a játékost **60 másodpercen belül** nem számolja a rendszer újra; ilyenkor nincs pénz és nincs killstreak.
- A **Creative** és a **Spectator** módban szerzett ölés nem számít; a Kit-háború külön világ, a statisztikába nem számít bele.

## Szezonok

A statisztika **szezonos**: a szerver időnként nullázza, és ilyenkor az előző szezon eredménye archiválódik. Az aktuális szezon a <code>/stats</code> menüben látszik.
