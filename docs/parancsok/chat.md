# Chat parancsok

Chat-tel és üzenetekkel kapcsolatos parancsok.

## Privát üzenet

| Parancs | Leírás | Rang |
|---------|--------|------|
| `/msg <név> <üzenet>` `/m` | Privát üzenet küldés | Mindenki |
| `/r <üzenet>` | Reply az utolsó üzenetre | Mindenki |
| `/mail send <név> <üzenet>` | Offline mail küldés | Mindenki |
| `/mail read` | Beérkezett mail-ek olvasása | Mindenki |
| `/msgtoggle` | Privát üzenetek be/ki | Mindenki |
| `/ignore <név>` | Játékos némítás (chat + msg) | Mindenki |

## Chat formázás

A Topixity ZelChat plugint használ a chathez. A formázás **rangostól függ**:

| Rang | Color (`&0-&f`) | Bold (`&l`) | Italic/Other (`&o`,`&n`,`&m`,`&k`) |
|------|------|------|----------|
| Játékos | :x: | :x: | :x: |
| Bronze | :x: | :x: | :x: |
| Golden | :white_check_mark: | :x: | :x: |
| Ultimate | :white_check_mark: | :white_check_mark: | :white_check_mark: |

### Példa
```
&aZöld szöveg → Golden+ írhatja
&l&bKék vastag → csak Ultimate írhatja
```

## Chat szűrő

A chat szűrő (Nemesis) **alapból** engedi az ékezetes karaktereket (`á`, `é`, `í`, `ó`, `ö`, `ő`, `ú`, `ü`, `ű`), de a **közönséges szabálysértőket** automatikusan figyelmezteti:

- Káromkodás → `/warn`
- Spam → kick/temp ban
- Speciális/Unicode karakter (zalgo, RTL exploit) → tiltva

## Speciális parancsok

| Parancs | Leírás | Rang |
|---------|--------|------|
| `/nick <név>` | Önmagad átnevezés | Golden+ |
| `/realname <név>` | Igazi név lekérdezés (nick mögött) | Mindenki |

[:octicons-arrow-right-24: Tovább: Teljes lista](teljes-lista.md){ .md-button }
