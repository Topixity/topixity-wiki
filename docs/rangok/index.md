# Rangok áttekintés

A Topixity Network 4 vásárolható rangja az SMP/PVP szervereken. Mind a 4 különböző perkeket ad — válassz a játékstílusodnak megfelelőt.

<div class="tpx-ranks" markdown>

<div class="tpx-rank-card bronze" markdown>
<div class="tpx-rank-name">Bronze</div>
<div class="tpx-rank-price">1 999 Ft</div>
<div class="tpx-rank-price-sub">30 napra · 4 999 Ft / 90 napra</div>

- 2 home (alap 1)
- 250 chunk levédés
- 4 sor EnderChest
- 50 db ChestShop
- /feed (paid)
- /recipes, /pets
- Brewery user
- AutoTreeChop
- $20 000 / $60 000 bónusz
- $210/h payout

[Bronze részletek](bronze.md){ .md-button }
</div>

<div class="tpx-rank-card golden" markdown>
<div class="tpx-rank-name">Golden</div>
<div class="tpx-rank-price">3 999 Ft</div>
<div class="tpx-rank-price-sub">30 napra · 9 999 Ft / 90 napra</div>

- 3 home, 500 chunk
- 5 sor EnderChest
- 75 db ChestShop
- /heal, /repair (paid)
- /ec, /craft (díjmentes)
- /nick, color chat
- Nether RTP unlocked
- $40 000 / $120 000 bónusz
- $225/h payout

[Golden részletek](golden.md){ .md-button }
</div>

<div class="tpx-rank-card ultimate" markdown>
<div class="tpx-rank-name">Ultimate</div>
<div class="tpx-rank-price">4 999 Ft</div>
<div class="tpx-rank-price-sub">30 napra · 12 999 Ft / 90 napra</div>

- 5 home, 1 000 chunk
- 6 sor EnderChest
- 100 db ChestShop
- /back ($5000/h)
- /heal, /repair, /feed (free)
- /pp, /slap, /near, /hat
- End RTP, no cooldown
- Bold + italic chat
- $60 000 / $200 000 bónusz
- $250/h payout

[Ultimate részletek](ultimate.md){ .md-button }
</div>

<div class="tpx-rank-card pvp" markdown>
<div class="tpx-rank-name">PVP+</div>
<div class="tpx-rank-price">1 999 Ft</div>
<div class="tpx-rank-price-sub">30 napra · 4 999 Ft / 90 napra</div>

- PVP+ kék prefix
- Színes chat
- Belépés tele szerverre
- PVP szerverhez
- Csak PVP serveren

[PVP részletek](pvp.md){ .md-button }
</div>

</div>

## Inheritance — örökölés

A magasabb rang **automatikusan megkapja az alacsonyabb rang minden perkjét**:

```mermaid
graph TD
    T[Tulaj] --> A[Admin]
    A --> M[Moderator]
    M --> H[Helper]
    H --> Y[Media YT]
    Y --> U[Ultimate]
    U --> G[Golden]
    G --> B[Bronze]
    B --> P[Játékos]
    U --> PV[PVP]
    style T fill:#04ff00,stroke:#000,stroke-width:2px,color:#000
    style A fill:#e40000,stroke:#000,color:#fff
    style M fill:#bb00ff,stroke:#000,color:#fff
    style H fill:#65a800,stroke:#000,color:#fff
    style Y fill:#ff005e,stroke:#000,color:#fff
    style U fill:#11b4ff,stroke:#000,color:#fff
    style G fill:#fdf928,stroke:#000,color:#000
    style B fill:#e48528,stroke:#000,color:#fff
    style P fill:#666,stroke:#000,color:#fff
    style PV fill:#004fff,stroke:#000,color:#fff
```

!!! info "PVP rang"
    A PVP egy **különálló rang** a PVP szerverhez. Ultimate megkapja a PVP perkeket is automatikusan.

## Mit veszítek el a rang lejártakor?

Csak a **home-ok közül vesznek el** (1 marad meg). Megmaradnak:

| Mi marad meg? | Mi vész el? |
|---------------|-------------|
| :white_check_mark: Levédett területek (Lands) | :x: Extra home-ok (csak 1 marad) |
| :white_check_mark: EnderChest tartalom (sorszám visszaesik 3-ra) | :x: Rang prefix |
| :white_check_mark: ChestShopok | :x: /heal, /repair, /back stb. |
| :white_check_mark: AuctionHouse aukciók | :x: BetterRTP nether/end |
| :white_check_mark: AuraSkills szint | :x: Szín chat (Golden+) |
| :white_check_mark: Pénz (balance) | :x: AngelChest extra perkek |

[:octicons-arrow-right-24: Részletes összehasonlítás](osszehasonlitas.md){ .md-button .md-button--primary }
[:material-shopping: Vásárlás](https://shop.topixity.hu){ .md-button }
