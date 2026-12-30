<!--
  SABLON — egy funkció / rendszer oldala (pl. Klán, KOTH, Kitek)
  Másold ide: szerver/<mod>/<funkcio>.md
  Egy oldal = egy téma. Ha két témáról szól, vágd ketté és linkelj.
-->

{% import "/_lib/tx.md" as tx %}

# <Funkció neve>

{{ tx.pills([
  ["brand", "<Melyik szerver>"],
  ["warn",  "<Ha feltétel kell — rangot ne jelölj>"]
]) }}

<p class="tx-lead"><Egy mondat: mit csinál ez a rendszer és mikor kell.></p>

## <Mit kapsz / Hogyan működik>

<Konkrétummal kezdj: parancs, szám, mechanika. A magyarázat utána jön.>

{{ tx.cmdtable([
  ["/<parancs>", "<mit csinál>"],
  ["/<parancs>", "<mit csinál>"]
]) }}

## <Használat lépésenként>

<Csak akkor steps(), ha a sorrend tényleg számít. Ha nem, sima felsorolás.>

{{ tx.steps([
  ["<Első lépés>",  "<mit csinálj, melyik paranccsal>"],
  ["<Második>",     "<...>"]
]) }}

{{ tx.note("figyelem", "<Amit könnyű elrontani>",
   "<Konkrét következmény, ne általánosság.>") }}

## Korlátok

<Mondd ki nyíltan, mi NEM megy, mi ideiglenes.
Ez a szakasz ne maradjon le — a wiki hitele ezen múlik.>

## Gyakori kérdések

{{ tx.faq([
  ["<Kérdés úgy, ahogy a játékos kérdezné>", "<Rövid, konkrét válasz.>"],
  ["<Kérdés>", "<Válasz.>"]
]) }}

## Kapcsolódó

- [<Kapcsolódó oldal>](<fajl>.md) — <miért nézze meg>
