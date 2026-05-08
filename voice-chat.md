# Voice Chat

A Topixity-n **Simple Voice Chat** plugin működik — közvetlen, in-game hangkommunikáció.

## Telepítés (Java)

1. Töltsd le a kliens mod-ot: [modrinth.com/plugin/simple-voice-chat](https://modrinth.com/plugin/simple-voice-chat)
2. Tedd a `mods/` mappádba (Fabric vagy Forge launcher kell)
3. Indítsd el a Minecraft-ot a megfelelő profillal
4. Csatlakozz a Topixity szerverre — automatikusan aktiválódik

> Vanilla launcher-rel (mod-ok nélkül) **nem** működik a voice chat. Fabric / Forge kell.

## Használat

A Voice Chat a Minecraft `V` gomb nyomásával nyitható (alapértelmezett push-to-talk).

A beállításokat a `V` → **Settings** alatt tudod testreszabni:
- Mikrofon típusa (push-to-talk vagy voice activation)
- Hangerő (input + output)
- Eszköz választás

## Csatornák

A Voice Chat **proximity-alapú** — csak a közeledben lévő játékosok hallják (kb. 48 blokk).

Speciális csoport-csatornákat is létrehozhatsz:

```
/vc group create <név>     → csoport létrehozás
/vc group invite <név>     → meghívás
/vc group join <név>       → csatlakozás
/vc group leave            → kilépés
```

## Bedrock?

Bedrock kliensen **nem** működik a Voice Chat — csak Java edition-ön (mod-dal).

## Hibák

- **Nem hallak senkit** — ellenőrizd a mod telepítését (`mods/` mappa) és az audio device-t.
- **Nem hallanak engem** — mikrofon engedély a Minecraftnak (Windows / macOS settings).
- **Lag / akadozás** — switcheld voice activation-ról push-to-talk-ra.
