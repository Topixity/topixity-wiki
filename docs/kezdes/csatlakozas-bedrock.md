# Csatlakozás — Bedrock Edition

A Topixity támogatja a **Bedrock** (mobil/console/Windows 10) játékosokat **Geyser + Floodgate** segítségével.

## Szerver IP
```
br.topixity.hu
Port: 19132
```

## Platform-specifikus lépések

=== "Windows / Xbox / Switch / PlayStation"

    1. Nyisd meg a Minecraft-ot (Bedrock)
    2. **Play** → **Servers** fül
    3. Görgess le, **Add Server**
    4. Server Name: `Topixity`
    5. Server Address: `br.topixity.hu`
    6. Port: `19132`
    7. **Save** → kattints a szerverre → **Join**

=== "iOS / Android"

    1. Indítsd el a Minecraft mobile-t
    2. **Játék** → **Szerverek**
    3. Görgess le, **Szerver hozzáadása**
    4. Név: `Topixity`
    5. Cím: `br.topixity.hu`
    6. Port: `19132`
    7. **Mentés** → kapcsolódás

## Mit kell tudni Bedrock-ról?

A Geyser fordítja a Bedrock protokollt Java-ra. Ez nagyrészt zökkenőmentes, de:

| Funkció | Bedrock-on |
|---------|-----------|
| Chat parancsok (`/help`, `/home`) | :white_check_mark: működnek |
| GUI menük (/buy, /shop) | :white_check_mark: speciális Bedrock GUI-val |
| Custom modellek (textúra-pakk) | :warning: limitált, néhány nem jelenik meg |
| Skin | :white_check_mark: a saját Bedrock skinedet használja |
| Hangchat (Voice Chat plugin) | :x: csak Java-ra van támogatás |

!!! tip "Floodgate auth"
    Bedrock játékosoknak **nem kell külön regisztráció** a `/register`-rel — a Floodgate automatikusan kezeli a hitelesítést a Microsoft Xbox account alapján.

## Hibaelhárítás

- **„Unable to connect to world"** → ellenőrizd hogy a port `19132` van beírva
- **„Outdated client"** → frissítsd a Minecraft-ot a legújabbra
- **Magyar billentyűzet hibák** → mobile-on használd a "fa" karakter beállítást

[:octicons-arrow-right-24: Tovább: első belépés](elsobelepes.md){ .md-button }
