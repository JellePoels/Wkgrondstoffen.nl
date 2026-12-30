# WK Grondstoffen & Transport: werkafspraken

Website van Wyatt Klok (Swolgen), beheerd door Jelle. Dit project staat **los**
van alle andere sites en webshops van Jelle: niets delen, koppelen of kopiëren
qua hosting, sleutels, formulieren of gegevens.

## Stack

Eleventy 3 en Nunjucks, één gewoon CSS-bestand, statische output in `_site/`.

```bash
bun install
bun run dev     # http://localhost:8097
bun run test    # rekenregels van de prijscalculator
bun run build
```

## Regels

1. **Prijzen staan alleen in `src/_data/prijzen.js`**, in centen en excl. btw.
   Pagina's en calculator lezen allebei dat bestand. Btw wordt berekend.
2. **Bedrijfsgegevens staan alleen in `src/_data/site.js`.**
3. **Geen onbevestigde feiten.** Alles op de site komt van de oude site. Nieuwe
   aannames (reviews, aantallen, garanties, openingstijden) eerst navragen.
4. **JavaScript alleen voor de calculator:** `rekenen.js`, `kuub.js`,
   `aanvraag.js` en `klaar.js` (de pagina na de aanvraag). Menu en uitklappers zijn native `<details>`.
5. **Geen beelden van andere websites.** Alleen CC0-materiaal of foto's
   van Wyatt zelf, met bron in `CREDITS.md`. Grote foto's
   minstens twee keer zo breed als ze getoond worden, anders zijn ze wazig.
6. **Rustig, licht en één geheel.** Eén achtergrond, één lettertype (Barlow),
   gewone koppen zonder hoofdletters. Eén boodschap per blok, uitleg achter een uitklapper of op
   de dienstpagina, niet op de homepage.
7. **Felrood `#ff1a1a` is geen kleur voor kleine tekst** (3,9:1 op wit).
   Knoppen zijn `#df0808` met witte tekst.
8. Het formulier verstuurt niets naar een server; het opent WhatsApp. Komt er
   ooit een mailformulier, regel dan eerst spambeveiliging.

9. **Vindbare pagina's** (per product en per gemeente) staan in
   `src/_data/landingen.js`. Elke pagina heeft eigen tekst en een eigen
   rekenvoorbeeld; nooit een plaatspagina kopiëren met een andere plaatsnaam.
10. **Opslagcontainers:** samenwerking met Opslagvoorthuis.nl (Jelle, 30-12-2026).
   Prijzen en voorwaarden zijn gelijk aan die site, en we linken ernaar. Dat is
   de enige uitzondering op "los van andere sites"; verder delen we niets.
11. `marketing/` is alleen voor onszelf en komt niet op de site.

Toon: je/jij, kort, praktisch, zoals Wyatt zelf schrijft.
