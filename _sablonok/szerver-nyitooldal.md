<!--
  SABLON — új szerver / játékkategória nyitóoldala
  Másold ide: szerver/<mod>/README.md, majd cseréld a <...> részeket.
  A SUMMARY.md-be egy sor kell:  * [<Mód neve>](szerver/<mod>/README.md)
-->

{% import "/_lib/tx.md" as tx %}

# <Mód neve>

{{ tx.pills([
  ["brand", "<Műfaj, pl. Survival>"],
  ["aqua",  "<Java + Bedrock>"],
  ["",      "<Motor, pl. Folia>"]
]) }}

{{ tx.infobox("Szerveradatok", [
  ["Cím",   "<code>play.topixity.hu</code>"],
  ["Motor", "<Paper / Folia + verzió>"],
  ["<Kulcsmechanika>", "<érték>"]
]) }}

<p class="tx-lead"><Egy mondat: mi ez a szerver és kinek való. Konkrétan, marketing nélkül.></p>

<Egy-két bekezdés: mit csinálsz itt, mivel kezdjen egy új játékos. Az első
teendőre linkelj.>

## Alapok

<Amit az első órában tudni kell: parancsok, chat, védelem.>

{{ tx.cards([
  ["Alapok", "Alap parancsok", "parancsok.html", "<leírás>"],
  ["Alapok", "<oldal>",        "<fajl>.html",    "<leírás>"]
]) }}

## Rendszerek

<A mód saját mechanikái — egy kártya per rendszer.>

{{ tx.cards([
  ["Rendszer", "<oldal>", "<fajl>.html", "<leírás>"]
]) }}

## Útmutatók

<Lépésenkénti anyagok: pénzszerzés, shop, trade.>

{{ tx.cards([
  ["Útmutató", "<oldal>", "<fajl>.html", "<leírás>"]
]) }}

## Referencia

<Kereshető adattáblák: craftok, enchantok, advancementek. Ezek mód-specifikusak.>

{{ tx.cards([
  ["Referencia", "<oldal>", "<fajl>.html", "<leírás>"]
]) }}

## Tiltott modok

A fair play miatt a cheat-kliensek és az előnyt adó modok tiltottak.
Teljes lista: **[Tiltott modok](../../tiltott-modok.md)**.
