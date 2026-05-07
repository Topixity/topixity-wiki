# Első belépés — nLogin

A Topixity **nLogin** plugint használja az authentikációhoz. Ez egy biztonsági réteg ami megakadályozza, hogy más bejelentkezzen a fiókodba.

!!! info "Bedrock játékosok"
    Ha **Bedrock** (mobil/console/Win10) játékos vagy és Floodgate-en keresztül csatlakozol, **nem kell regisztrálnod** — a Microsoft Xbox account már hitelesít.

## Új fiók — regisztráció (Java)

Amikor először belépsz a `play.topixity.hu`-ra, a következő üzenetet látod:

```
[nLogin] Regisztrálj a következő paranccsal:
/register <jelszó> <jelszó megerősítés>
```

### Lépések:

1. Találj ki egy **erős jelszót** (legalább 8 karakter, nem ugyanaz mint más szervereken)
2. Írd be: `/register <jelszó> <jelszó>` (kétszer ugyanazt)
3. Az nLogin elment
4. **Készen vagy** — be vagy jelentkezve

### Példa:
```
/register MacskaKutya2026! MacskaKutya2026!
```

!!! warning "Ne használj egyszerű jelszót"
    NE használj `12345`, `abcabc`, a játékosneved, vagy más szerveren ugyanazt a jelszót. Ha valaki feltöri, elveszítheted a területet, itemeket, rangot.

## Visszatérő játékos — bejelentkezés

Ha már regisztráltál:

```
/login <jelszó>
```

Vagy ha Discord-hoz linkeled (ajánlott), akkor a `/discord` paranccsal automatikusan bejelentkezhetsz.

## Discord-linkelés (ajánlott!)

Ha Discord-hoz linkeled a fiókod, **többé nem kell jelszót megadnod** — a Discord-üzenet alapján automatikus belépés.

```
/discord
```

A bot küld egy üzenetet a Discord-on, amit megerősítve a fiók össze van kapcsolva.

## Jelszó-csere

```
/nlogin changepass <régi> <új>
```

## Elfelejtett jelszó?

Discord-on írj a `#support` csatornában egy ticket-et. Egy admin manuálisan tud új jelszót adni neked.

[:octicons-arrow-right-24: Tovább: alapok](alapok.md){ .md-button }
