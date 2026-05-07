# Voice Chat

A Topixity támogatja a **Simple Voice Chat** plugint — beszélj a játékostársaiddal a játékon belül.

## Telepítés

A Voice Chat **mod telepítést igényel a kliens oldalon**:

=== "Forge / Fabric"

    1. Töltsd le a [Simple Voice Chat](https://modrinth.com/plugin/simple-voice-chat) modot a megfelelő MC verzióhoz
    2. Tedd a `mods/` mappába (Forge vagy Fabric)
    3. Indítsd újra a Minecraft-ot

=== "Vanilla launcher"

    Sajnos vanilla launcher-rel **nem** működik — Forge/Fabric kell.

    Ajánlott: **Modrinth Launcher** (ingyenes) - automatikusan kezeli.

## Használat

### Beszéd
- **Tartsd nyomva V** (default key) — beszélj
- (testreszabható: F3 → controls → Voice Chat)

### Group (csoport-csevegés)

```
/vc group create <név>
/vc group invite <játékos>
/vc group join <név>
/vc group leave
```

A csoportban **kizárólag a tagok hallják** egymást — privát beszélgetés.

## Volume controls

A V gomb mellett kis menü: **hangerő-szabályzás per játékos**.

```
/vc volume <%>
```

## Bedrock?

A Simple Voice Chat **csak Java**-ra van — **Bedrock NEM támogatja**. Bedrock játékosok Discordot használhatnak.

[:octicons-arrow-right-24: Tovább: Beállítás](beallitas.md){ .md-button }
