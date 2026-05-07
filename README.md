# Topixity Wiki

A Topixity Network játékos wiki forrása — [wiki.topixity.hu](https://wiki.topixity.hu).

## Architektúra

- **MkDocs Material** static site generator
- HU nyelv, Topixity neon zöld branding
- Hosting: topixity-local (port 8081) → topixity-vps (HTTPS reverse proxy) → Cloudflare

## Helyi fejlesztés

```bash
git clone https://github.com/Topixity/topixity-wiki
cd topixity-wiki
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve  # http://127.0.0.1:8000
```

## Build

```bash
.venv/bin/mkdocs build
```

A statikus fájlok a `site/` mappába kerülnek.

## Deploy (topixity-local)

```bash
sudo rsync -a --delete site/ /var/www/wiki.topixity.hu/html/
```

## Szerkezet

- `docs/` — Markdown forrás
- `docs/assets/` — CSS, képek
- `mkdocs.yml` — config + navigáció

## Hozzájárulás

Pull request szívesen várt! Szerkeszd a `docs/` alatti `.md` fájlokat.
