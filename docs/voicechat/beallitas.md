# Voice Chat beállítás

## Mod telepítés (Java kliens)

### Forge

1. Telepítsd a Forge-ot a megfelelő MC verzióhoz
2. Töltsd le a [Simple Voice Chat](https://modrinth.com/plugin/simple-voice-chat) `forge` verzióját
3. Tedd a `%appdata%/.minecraft/mods/` mappába
4. Indítsd a Minecraft Forge profile-t

### Fabric

1. Telepítsd a Fabric-ot
2. Telepítsd a **Fabric API**-t
3. Töltsd le a Simple Voice Chat `fabric` verzióját
4. Tedd a `mods/` mappába

### Modrinth Launcher (ajánlott)

Az ingyenes Modrinth launcher **automatikusan kezel** mod telepítést:

1. Töltsd le: [modrinth.com/launcher](https://modrinth.com/launcher)
2. Új profile → Fabric/Forge
3. **Mods** tab → keress „Simple Voice Chat" → telepítés
4. Lánc **Play**

## Mikrofon engedélyezés

### Windows

1. **Settings** → **Privacy & Security** → **Microphone**
2. **Allow apps to access your microphone**: ON
3. **Allow desktop apps**: ON

### macOS

1. **System Settings** → **Privacy & Security** → **Microphone**
2. Java-t add hozzá

### Linux

A Java-nak hozzáférést kell adni:

```
pulseaudio --start
pavucontrol  # állítsd a Java input device-t
```

## In-game beállítás

Az F3-mal nyisd a debug menüt → **Controls** → **Voice Chat**:

- **Push to talk key**: V (testreszabható)
- **Volume**: kívánság szerint
- **Mic activation**: push-to-talk vagy voice activation

## Test

Csatlakozz a szerverre. A bal alsó sarokban kis ikon jelenik meg (mikrofon).

- :material-microphone: szürke = nem beszélsz
- :material-microphone: zöld = beszélsz
- :material-microphone-off: piros = mute

## Hibák

- **Nem hallok semmit** → ellenőrizd a Windows hangerőt + a játék hangerőt + a VC volume-ot
- **Nem hallják engem** → ellenőrizd a mikrofon engedélyt
- **Crash** → mod verzió mismatch a szerverrel — frissítsd

[:octicons-arrow-right-24: Tovább: Parancsok](parancsok.md){ .md-button }
