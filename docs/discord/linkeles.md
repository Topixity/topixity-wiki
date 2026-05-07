# Discord account linkelés

## Lépések

### 1. Csatlakozz a Discord szerverre

[discord.gg/topixity](https://discord.gg/topixity){ .md-button }

### 2. In-game parancs

```
/discord
```

vagy

```
/dc
```

A bot **küld neked egy egyedi 6 jegyű kódot** Discord DM-ben. Ha nem fogadod, ellenőrizd a Settings → Privacy → Allow direct messages from server members beállítást.

### 3. Kód megerősítés

A Discord botnak küldd vissza a kódot **DM-ben**:

```
/link <kód>
```

(vagy gomb-megerősítés ha a bot küldi a kódot)

### 4. Sikeres link

Ezután:
- Az nLogin **felismeri** a fiókod minden belépéskor
- A Discord rangod automatikusan **frissül** a szerver-rangod alapján

## Auto-login

Linkelve a Discord-fiókhoz:
- Bejelentkezésnél **NEM kell `/login <jelszó>`** — a Discord-account hitelesít

## Role sync

| MC rang | Discord rang |
|---------|------------|
| Topix (Tulaj) | `🟢 Tulaj` |
| Admin | `🟢 Admin` |
| Moderator | `🟣 Moderator` |
| Helper | `🟢 Helper` |
| Media (yt) | `🩷 Media` |
| Ultimate | `🩵 Ultimate` |
| Golden | `🟡 Golden` |
| Bronze | `🟠 Bronze` |
| PVP | `🔵 PVP+` |
| Játékos | `⚪ Player` |

## Chat sync

A `#in-game-chat` Discord csatornán **élő szinkron** van az in-game chat-tel:

- Játékos chat → Discord (és vissza)
- Discord üzenet → in-game chat (a Discord username-mel)
- Színek + format-ok átkonvertálódnak (Discord embed)

## Hibaelhárítás

??? question "Nem kapok DM-et a bottól"
    **Settings** → **Privacy & Safety** → **Allow direct messages from server members** = ON. Ellenőrizd hogy a Topixity szerveren vagy.

??? question "A kód lejárt"
    A kód **5 percig érvényes**. Ha lejárt, írd be újra `/discord`-ot.

??? question "Linkelve, de a rang nem szinkronizál"
    Kérj a Discord `#support` csatornában **role-sync** ticket-et. A bot manuálisan újrafuttatja a sync-et.

??? question "Át akarom linkelni egy másik Discord-fiókhoz"
    Először unlinkold:
    ```
    /unlink
    ```
    Aztán a `/discord` paranccsal linkeld újra a másik fiókhoz.

[:octicons-arrow-right-24: Tovább: Csatornák](csatornak.md){ .md-button }
