# wkgrondstoffen.nl

Website van WK Grondstoffen & Transport. Vervangt de oude site met één pagina;
alle teksten, prijzen en rekenregels zijn daarvan overgenomen op 30-12-2026.

| Pagina | Adres |
|---|---|
| Home | `/` |
| Diensten | `/diensten/`, `/diensten/aanvoer/`, `/diensten/afvoer/`, `/diensten/containers/` |
| Over ons | `/over-ons/` |
| Contact | `/contact/` |
| Prijs aanvragen (calculator, opent WhatsApp) | `/aanvragen/` |

## Openstaand

- [ ] **Prijzen 2027.** Alle prijzen gelden t/m 31 december 2026. Nieuwe prijzen
      en `geldigTot` aanpassen in `src/_data/prijzen.js`.
- [ ] **Mengpuin.** De oude site noemt "Mengpuin" (€7,50) én "Gemengd schoon
      puin" (€6,00 tot €20,00). Navragen wat het verschil is.
- [ ] **Foto's.** De oude site had geen foto's. Eigen foto's van Wyatt, de
      vrachtwagen en containers maken het grootste verschil.
- [ ] **Privacyverklaring.** Had de oude site niet. Tekst laten bevestigen.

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
