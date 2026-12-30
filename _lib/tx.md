{###
  ============================================================
  Topixity Wiki — makró-könyvtár   (TERVEZET, még nincs kirakva)
  ============================================================

  Használat egy oldal tetején, saját sorban:

      {% import "/_lib/tx.md" as tx %}

  Szabályok, amiket a HonKit-teszt kikényszerített:
   - Csak BLOKK-szintű makró. Sor-szintű (pl. egyetlen táblasort adó)
     makró elrontja a whitespace-t és széttöri a markdown-táblát.
   - Az import saját sorban álljon, `{%-` trimmelés NÉLKÜL, különben
     összeragasztja a körülötte lévő címsorokat.
   - A `{{` és `{%` mostantól foglalt a wiki minden .md-jében.
     Ha egy oldalra literálisan kell, tedd `{% raw %}` blokkba.
###}

{###-- pills: [[tipus, szoveg], ...] · tipus: brand | aqua | warn | (üres) --###}
{%- macro pills(items) -%}
<div class="tx-pills">{% for i in items %}<span class="tx-pill{% if i[0] %} tx-pill--{{ i[0] }}{% endif %}">{{ i[1] }}</span>{% endfor %}</div>
{%- endmacro -%}

{###-- infobox: cim, [[kulcs, ertek], ...] --###}
{%- macro infobox(cim, parok) -%}
<aside class="tx-infobox"><div class="tx-infobox__head"><span class="tx-infobox__dot"></span> {{ cim }}</div><dl>{% for p in parok %}<dt>{{ p[0] }}</dt><dd>{{ p[1] }}</dd>{% endfor %}</dl></aside>
{%- endmacro -%}

{###-- cards: [[cimke, cim, url, leiras], ...]
     FIGYELEM: nyers HTML-ben az url a VÉGLEGES útvonal legyen (.html),
     a HonKit csak a markdown-linkeket írja át. --###}
{%- macro cards(items) -%}
<div class="tx-cards">{% for c in items %}<a class="tx-card" href="{{ c[2] }}"><span class="tx-card__tag">{{ c[0] }}</span><p class="tx-card__title">{{ c[1] }} <span class="tx-card__arrow">&rarr;</span></p><p class="tx-card__desc">{{ c[3] }}</p></a>{% endfor %}</div>
{%- endmacro -%}

{###-- cmdtable: [[parancs, leiras], ...] → valódi markdown-tábla.
     NINCS wrapper div: a HonKit nem parse-olja a markdownt nyers HTML
     blokkon belül (a `markdown="1"` kramdown-attribútum nem működik).
     A mobil vízszintes görgetést a CSS oldja meg:
       .markdown-section table{display:block;width:max-content;max-width:100%;overflow-x:auto}
     A cellákban `|` → `&#124;` (a `\|` NEM működik) és sortörés → `<br>` KÖTELEZŐ. Ha a PARANCSBAN van `|`, tx.table + <code>…&#124;…</code> kell, nem cmdtable (az backtickbe teszi). --###}
{%- macro cmdtable(rows, fejlec) -%}

| {{ fejlec[0] if fejlec else "Parancs" }} | {{ fejlec[1] if fejlec else "Mit csinál" }} |
|:---|:---|
{% for r in rows %}| `{{ r[0] }}` | {{ r[1] }} |
{% endfor %}
{%- endmacro -%}

{###-- table: általános tábla, fejlec = [cim, ...], rows = [[cella, ...], ...] --###}
{%- macro table(fejlec, rows) -%}

|{% for h in fejlec %} {{ h }} |{% endfor %}
|{% for h in fejlec %}:---|{% endfor %}
{% for r in rows %}|{% for c in r %} {{ c }} |{% endfor %}
{% endfor %}
{%- endmacro -%}

{###-- note: tipus = info | tipp | figyelem | veszely --###}
{%- macro note(tipus, cim, szoveg) -%}
<div class="tx-note tx-note--{{ tipus }}"><span class="tx-note__icon tx-note__icon--{{ tipus }}"></span><div class="tx-note__body"><p class="tx-note__title">{{ cim }}</p><p>{{ szoveg }}</p></div></div>
{%- endmacro -%}

{###-- steps: [[cim, szoveg], ...] — CSAK ha a sorrend tényleg számít --###}
{%- macro steps(items) -%}
<ol class="tx-steps">{% for s in items %}<li class="tx-step"><p class="tx-step__title">{{ s[0] }}</p><p>{{ s[1] }}</p></li>{% endfor %}</ol>
{%- endmacro -%}

{###-- faq: [[kerdes, valasz], ...] — natív <details>, a kereső látja --###}
{%- macro faq(items) -%}
<div class="tx-faq">{% for f in items %}<details><summary>{{ f[0] }}</summary><div class="tx-faq__answer"><p>{{ f[1] }}</p></div></details>{% endfor %}</div>
{%- endmacro -%}

{###-- taglist: jelölt lista — [[jel, cim, leiras, horgony_id], ...]
     Rövid jelöléssel ellátott, egymástól láthatóan elkülönülő tételek.
     ÁLTALÁNOS komponens: szabály, verzió, státusz, változás, lépés-azonosító —
     bármi, ahol a tételre külön hivatkozni is kell.

     A `jel` alapból egyben horgony-azonosító is, tehát linkelhető: `oldal.md#U1`.
     A `leiras` elhagyható: [["U2", "Ne spamelj!"], ...]

     NEGYEDIK MEZŐ — külön horgony. Ha a látható jel több listában is
     előfordul (pl. mindenhol 1-től számozunk), akkor a jel nem lehet
     azonosító, mert két azonos `id` érvénytelen HTML. Ilyenkor add meg
     negyedikként az egyedi horgonyt:
         ["1", "Ne csalj!", "", "u1"]     → látszik: 1 · link: #u1
         ["1", "Világrombolás tilos.", "", "smp1"]

     A leírás NYERS HTML-ként kerül ki (a HonKit nem markdownozza a makró
     kimenetét): `<strong>`, `<code>`, `<a href="oldal.html">` működik,
     a `**félkövér**` és a `[link](oldal.md)` NEM.

       stilus:   ""       → keretes jelölés (alap)
                 "plain"  → keret nélkül, csak a jelölés szövege
       horgony:  true     → a jel kattintható és `id`-t kap (alap)
                 false    → nem kattintható, nincs `id` — akkor kell,
                            ha a jel ISMÉTLŐDHET (pl. "ÚJ", "BETA"),
                            mert két azonos `id` érvénytelen HTML.

     Hívás:  {{ tx.taglist(sorok) }} · {{ tx.taglist(sorok, "plain") }}
             {{ tx.taglist(sorok, "", false) }}                          --###}
{%- macro taglist(items, stilus, horgony) -%}
<ol class="tx-taglist{% if stilus %} tx-taglist--{{ stilus }}{% endif %}">{% for i in items %}{% set hid = i[3] if i[3] else i[0] %}<li class="tx-taglist__item"{% if horgony != false %} id="{{ hid }}"{% endif %}>{% if horgony != false %}<a class="tx-taglist__tag" href="#{{ hid }}">{{ i[0] }}</a>{% else %}<span class="tx-taglist__tag">{{ i[0] }}</span>{% endif %}<div class="tx-taglist__body"><p class="tx-taglist__title">{{ i[1] }}</p>{% if i[2] %}<p class="tx-taglist__desc">{{ i[2] }}</p>{% endif %}</div></li>{% endfor %}</ol>
{%- endmacro -%}

{###-- hero: oldal-fejléc cím + felvezető + címkék --###}
{%- macro hero(cim, lead, badges) -%}
# {{ cim }}

{% if badges %}{{ pills(badges) }}{% endif %}

<p class="tx-lead">{{ lead }}</p>
{%- endmacro -%}
