{% import "/_lib/tx.md" as tx %}

# Mending könyv

{{ tx.pills([
  ["brand", "SMP"],
  ["warn",  "Falusitól nem kapható"]
]) }}

<p class="tx-lead">A Topixity SMP-n <strong>falusitól nem tudsz Mending könyvet venni</strong>. Mending könyvet a spawnon, a <strong>Mending Árus</strong> NPC-nél veszel, fix áron.</p>

## Miért nincs Mending a falusiaknál?

Ha egy könyvtáros (librarian) falusi **Mending enchanted book**-ot kínálna, a szerver az ajánlatot **Unbreaking III** könyvre cseréli. Ez minden könyvtárosra igaz, a régiekre is. Így a Mending-grindelésnek nincs értelme: hiába rollolsz lecternnel, Mending nem jön ki.

A falusi többi ajánlata **vanilla módon** megmarad.

## Hol veszed meg?

A **spawnon** áll a **Mending Árus** NPC. **Kattints rá** (bal vagy jobb klikk), és megnyílik a **„✦ Mendinges Falusi”** ablak.

<p align="center"><img src="assets/villager_mending.png" alt="Mendinges Falusi GUI — üresen" width="500"></p>

## Az ár

Egy **Mending I könyv** ára:

{{ tx.table(["Mennyiség", "Alapanyag"], [
  ["**1×**", "Netherite Ingot *(Netherit-rúd)*"],
  ["**5×**", "Diamond *(Gyémánt — nem blokk!)*"],
  ["**4×**", "Emerald Block *(Smaragd-blokk)*"]
]) }}

## Hogy vásárolsz?

{{ tx.steps([
  ["Rakd be az alapanyagokat",
   "A felső sor három üres helyére tedd az alapanyagokat: <strong>balról jobbra</strong> netherit-rúd, gyémánt, smaragd-blokk. Alattuk egy-egy ikon mutatja, melyik helyre mi kell. Egyenként, kattintással rakd be őket — húzással nem megy."],
  ["Nézd a középső gombot",
   "Amíg valami hiányzik, a középső gomb <strong>HIÁNYZÓ ALAPANYAG</strong> feliratú. Ha minden a helyén van, átvált <strong>VÁSÁRLÁS</strong>-ra."],
  ["Kattints a VÁSÁRLÁS gombra",
   "Az alapanyagok elfogynak, a Mending I könyv az inventorydba kerül. Legyen <strong>egy üres slotod</strong>, különben nem engedi a vásárlást."]
]) }}

A jobb alsó sarokban lévő **Bezárás** gomb bezárja az ablakot, a berakott alapanyagok visszakerülnek hozzád.

## Tippek

- A Mending Árusnál **nincs darabszám-limit**: annyi könyvet vehetsz, amennyi alapanyagod van.
- A Mending **csak könyvként** kapható, és csak **I. szinten** (ez a maximum).
- Más forrásból (loot, horgászat) továbbra is szerezhetsz Mending könyvet.
- A Mending **nem fér meg** a *Photosynthesis* enchanttal — lásd [Egyedi enchantok](egyedi-enchantok.md).
