# wkgrondstoffen.nl

Website van WK Grondstoffen & Transport. Vervangt de oude site met één pagina;
alle teksten, prijzen en rekenregels zijn daarvan overgenomen op 30-12-2026.

| Pagina | Adres |
|---|---|
| Home | `/` |
| Diensten | `/diensten/`, `/diensten/aanvoer/`, `/diensten/afvoer/`, `/diensten/containers/` |
| Over ons | `/over-ons/` |
| Contact | `/contact/` |
| Algemene voorwaarden, privacy | `/algemene-voorwaarden/`, `/privacyverklaring/` |
| Prijs aanvragen (calculator, opent WhatsApp) | `/aanvragen/` |

## Openstaand

- [ ] **Prijzen 2027.** Alle prijzen gelden t/m 31 december 2026. Nieuwe prijzen
      en `geldigTot` aanpassen in `src/_data/prijzen.js`.
- [ ] **Mengpuin.** De oude site noemt "Mengpuin" (€7,50) én "Gemengd schoon
      puin" (€6,00 tot €20,00). Navragen wat het verschil is.
- [ ] **Foto's.** De vrachtwagens staan erop; een foto van een container mist nog. De
      materiaalfoto's zijn nu CC0-voorbeelden, zie `CREDITS.md`.
- [ ] **Algemene voorwaarden.** Zelf opgesteld (`src/_data/voorwaarden.js`), geen
      juridische controle gehad. Wyatt moet akkoord geven, vooral op: betalen
      binnen 14 dagen, kosteloos annuleren tot 24 uur vooraf, aansprakelijkheid
      en wie de vergunning regelt. Zakelijk altijd meesturen met de offerte;
      alleen op de site zetten is vaak niet genoeg.
- [ ] **Privacyverklaring.** Beschrijft de site zoals gebouwd. Wyatt moet
      bevestigen dat zijn administratie en bewaartermijnen zo lopen.

## Cloudflare Pages

Maak een **eigen, nieuw** Pages-project aan voor deze repository.

| Instelling | Waarde |
|---|---|
| Production branch | `main` |
| Framework preset | None |
| Build command | `bun run build` |
| Build output directory | `_site` |

Er zijn geen omgevingsvariabelen nodig.

Vóór het omzetten van het domein: leg alle bestaande DNS-records vast, vooral
e-mail (MX, SPF, DKIM, DMARC). Het mailadres loopt via `wklok.nl`, een ander
domein, dus controleer ook of daar niets aan verandert.
