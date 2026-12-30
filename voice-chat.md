{% import "/_lib/tx.md" as tx %}

# Voice Chat

{{ tx.pills([["brand", "Csak Java"], ["", "Simple Voice Chat"], ["warn", "Mod kell hozzá"]]) }}

<p class="tx-lead">A Topixity-n <strong>Simple Voice Chat</strong> plugin működik — közvetlen, in-game hangkommunikáció.</p>

## Telepítés (Java)

{{ tx.steps([
  ["Töltsd le a kliens mod-ot", "<a href='https://modrinth.com/plugin/simple-voice-chat'>modrinth.com/plugin/simple-voice-chat</a>"],
  ["Tedd a <code>mods/</code> mappádba", "Fabric, Forge, NeoForge vagy Quilt profil kell — a Minecraft-verziódhoz és a loaderedhez illő fájlt töltsd le."],
  ["Indítsd el a Minecraft-ot", "A megfelelő profillal."],
  ["Csatlakozz a Topixity szerverre", "Automatikusan aktiválódik."]
]) }}

{{ tx.note("figyelem", "Mod kell hozzá", "Vanilla launcher-rel (mod-ok nélkül) <strong>nem</strong> működik a voice chat. Modbetöltő (pl. Fabric vagy Forge) kell.") }}

## Használat

Alapból **push-to-talk** módban vagy: beszéd közben tartsd nyomva a **Caps Lock**-ot. A `V` gomb a voice chat menüjét nyitja, a `G` a csoportokét.

A beállításokat a `V` → **Settings** alatt tudod testreszabni (a gombokat a Minecraft Irányítás menüjében is átállíthatod):

- Mikrofon típusa (push-to-talk vagy voice activation)
- Hangerő (input + output)
- Eszköz választás

## Csatornák

A Voice Chat **proximity-alapú** — csak a közeledben lévő játékosok hallják.

{{ tx.table(["Szerver", "Hallótávolság", "Suttogás"], [
  ["SMP, Lobby", "48 blokk", "24 blokk"],
  ["PVP, RandomKits", "128 blokk", "24 blokk"]
]) }}

Csoport-csatornát is létrehozhatsz: nyomd meg a `G` gombot, adj nevet (és ha kell, jelszót) a csoportnak. A csoport tagjai távolságtól függetlenül hallják egymást.

{{ tx.cmdtable([
  ["/voicechat invite <játékos>", "meghívás a csoportodba"],
  ["/voicechat join <csoport>",   "csatlakozás egy csoporthoz"],
  ["/voicechat leave",            "kilépés a csoportból"]
]) }}

## Bedrock?

Bedrock kliensen **nem** működik a Voice Chat — csak Java edition-ön (mod-dal).

## Hibák

- **Nem hallak senkit** — ellenőrizd a mod telepítését (`mods/` mappa) és az audio device-t.
- **Nem hallanak engem** — mikrofon engedély a Minecraftnak (Windows / macOS settings).
- **Lag / akadozás** — switcheld voice activation-ról push-to-talk-ra.

<!-- JAVÍTVA 2026-12-01 (audit): plugins/voicechat/voicechat-server.properties — PROD SMP és Lobby-1
     max_voice_distance=48, PVP 128, whisper_distance=24 mindhárom, enable_groups=true. A Simple Voice Chat
     parancsai között nincs `/voicechat create` (csoportot a G menüben lehet létrehozni), a push-to-talk alapgomb
     Caps Lock, a V a beállítás-menü — ez a mod saját működése, játékban ellenőrizendő. -->
