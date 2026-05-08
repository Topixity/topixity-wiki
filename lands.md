# Lands — területvédelem

A **Lands** plugin segítségével levédheted a házad/farmod, hogy más ne tudjon törni vagy lopni.

## Első chunk védelme

1. Állj arra a chunk-ra (16×16 blokk), amit védeni akarsz
2. Írd: `/lands create <név>` (pl. `/lands create haz`)
3. Az adott chunk a tiéd — bővítheted

## Chunk hozzáadás / eltávolítás

```
/lands claim       → aktuális chunk hozzáadása a Land-hez
/lands unclaim     → aktuális chunk eltávolítása
```

> Bővítéskor a chunk-ok **összefüggően** kell legyenek (egymással szomszédosak).

## Chunk limit rang szerint

| Rang | Max chunk |
|------|-----------|
| Default | 100 |
| Bronze | 250 |
| Golden | 500 |
| Ultimate | 1000 |

## Tagok hozzáadása

Engedd be a barátaidat a Landed-be:

```
/lands trust <név>      → alap tag (építhet, törhet)
/lands untrust <név>    → eltávolítás
```

Bonyolultabb role rendszer is van — `/lands` menü → **Roles**.

## Flag-ek (beállítások)

A `/lands` menüben → **Settings** alatt állíthatsz flag-eket. Néhány gyakori:

- **mob-spawn** — szörnyek spawn-olhatnak-e
- **player-pvp** — PvP a területen
- **interact-blocks** — vendégek nyithatnak-e ajtót, ládát
- **tnt** — robbantás engedélyezve

## Lands view (megnézni a területeket)

```
/lands map     → ASCII térkép a környezetről
/lands view    → 64 blokk-ról is látható területhatárok (visualizer)
```

## Land törlése

```
/lands delete <név>
```

> Vigyázz — törlés véglegesen feloldja a védelmet, mások építhetnek/törhetnek a területen.
