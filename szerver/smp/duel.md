{% import "/_lib/tx.md" as tx %}

# Duel (1v1 párbaj)

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "duelarena"],
  ["warn",  "PVP"]
]) }}

<p class="tx-lead">A Topixity SMP-n bármelyik két játékos <strong>1v1 párbajt</strong> vívhat egy külön <strong>arénában</strong>, akár <strong>pénz- vagy tárgy-téttel</strong>. A győztes viszi a tétet.</p>

## Hogyan indíts duelt?

{{ tx.steps([
  ["Kihívás",       "Írd be: /duel és a kihívott játékos neve."],
  ["Tét megadása",  "Egy kis GUI-ban beállítod a pénz-tétet ($0 – $100.000), és tárgyakat is betehetsz (legfeljebb 9 stack). Mindkét félnek fedeznie kell."],
  ["Elfogadás",     "A kihívott játékos egy kattintható [✔ Elfogad] / [✖ Elutasít] üzenetet kap (vagy /duel accept · /duel deny)."],
  ["Harc",          "Mindketten az arénába teleportáltok a saját spawn-pontotokra, és megküzdötök."],
  ["Győzelem",      "Aki megöli az ellenfelét (vagy az feladja / kilép), viszi a teljes tétet."]
]) }}

## Parancsok

{{ tx.cmdtable([
  ["/duel <játékos>",          "Kihívás küldése"],
  ["/duel accept [játékos]",   "Kihívás elfogadása"],
  ["/duel deny [játékos]",     "Kihívás elutasítása"],
  ["/duel leave",              "Feladás / nézőmód vége"],
  ["/duel spectate <játékos>", "Nézőmód — más duel megtekintése"],
  ["/duel spectate leave",     "Nézőmód elhagyása"],
  ["/duel stats [játékos]",    "Statisztikák (győzelmek, streak, pénz…)"]
]) }}

## Szabályok és tudnivalók

- **Tét:** **$0 – $100.000** pénz, plusz legfeljebb **9 stack tárgy** oldalanként. **Shulker doboz és batyu (bundle) nem tehető tétbe.** Ha valamelyik fél nem tudja fedezni, a duel nem indul el.
- **Kihívás lejárata:** a kihívás **60 másodperc** után lejár.
- **Tiltott parancsok:** duel közben nem megy a `/spawn`, `/home`, `/tpa`, `/back`, `/warp`, `/rtp` és a többi teleport-parancs.
- **Aréna:** külön aréna-világ — a duel után az itemek, mobok, nyilak és XP-orbok **automatikusan takarításra** kerülnek, mindenki visszakerül az eredeti helyére.
- **Időlimit:** max **10 perc** — ha lejár, **döntetlen**, és a tét **mindkét félnek visszajár**.
- **Elytra tiltva:** a duel alatt nem siklhatsz.
- **Nézőmód:** `/duel spectate <játékos>` — de spectate közben nem duelezhetsz (`/duel leave` a kilépéshez).
- **Statisztika:** győzelmek, vereségek, döntetlenek, nyert/vesztett pénz, aktuális és legjobb **streak** — `/duel stats`.

{{ tx.note("figyelem", "Kilépés = vereség",
   "Ha duel közben kilépsz vagy feladsz (/duel leave), az ellenfél nyer és viszi a tétet.") }}
