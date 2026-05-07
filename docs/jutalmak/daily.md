# Daily reward (/reward)

Minden 24 órában igényelhető napi jutalom — **AxRewards** plugin.

## Megnyitás

```
/reward
```

Vagy keresd meg az **Daily Reward NPC**-t a spawn-ban (kattints rá).

## Tier-ek

A daily reward **rang-szerint** ad bónuszt:

| Tier | Permission | Jutalom |
|------|-----------|---------|
| **Default** | `axrewards.tier.default` | $250 + 2× XP üveg |
| **Bronze** | `axrewards.tier.bronze` | $250 + 1 vasrúd + 4× XP üveg |
| **Golden** | `axrewards.tier.golden` | $250 + 2 vasrúd + 1 gyémánt + 6× XP üveg |
| **Ultimate** | `axrewards.tier.ultimate` | $250 + 2 vasrúd + 1 gyémánt + 8× XP üveg |

A Default tier alapból **mindenki kap**, plusz a saját rangos tier-edet (Bronze/Golden/Ultimate).

## Cooldown

**24 óra per tier** — tehát ha Bronze vagy:

- Default daily: 24 óra
- Bronze daily: külön 24 óra

Tehát **2 jutalmat tudsz igényelni** naponta.

Ultimate-ként **3 jutalom** áll fenn (default + golden + ultimate, mert öröklődik).

## GUI

A `/reward` GUI 3 sor magas:

```
[ Default ]   [ Bronze ]   [ Golden ]   [ Ultimate ]
   slot 10      slot 12       slot 14       slot 16
```

A megfelelő tier-ek **világítanak**, amelyiket még nem igényelted, **claimable**.
A többi `unclaimable` (cooldown vagy rang-hiány).

## Tippek

- **Login bonus**: a `/reward` egyik első dolog amit napi rendszerességgel csinálj
- **Streak**: nincs streak rendszer, de a stabil 24 óra napi belépés biztosít stabil bevételt
- **Multi-tier**: ha Ultimate vagy, **mind a 4 tier-t** igényeld (default + bronze + golden + ultimate) — minimum $1000 + sok cucc / nap

[:octicons-arrow-right-24: Tovább: Daily questek](quests.md){ .md-button }
