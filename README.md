# wkgrondstoffen.nl

Website van WK Grondstoffen & Transport. Vervangt de oude site met één pagina;
alle teksten, prijzen en rekenregels zijn daarvan overgenomen op 30-12-2026.

| Pagina | Adres |
|---|---|
| Home | `/` |
| Diensten | `/diensten/`, `/diensten/aanvoer/`, `/diensten/afvoer/`, `/diensten/containers/` |
| Per product | `/straatzand/`, `/menggranulaat/`, `/teelaarde/`, `/vulzand/`, `/asfaltgranulaat/`, `/grond-afvoeren/`, `/puin-afvoeren/`, `/dakleer-afvoeren/`, `/afvalcontainer-huren/`, `/opslagcontainer-huren/` |
| Uitleg | `/uitleg/` en daaronder hoeveel zand onder tegels, hoeveel weegt een kuub |
| Per gemeente | `/werkgebied/` en daaronder Horst aan de Maas, Venray, Venlo, Peel en Maas |
| Na de aanvraag (noindex) | `/aanvraag-klaar/` |
| Voor AI-assistenten | `/llms.txt` |
| Over ons | `/over-ons/` |
| Contact | `/contact/` |
| Algemene voorwaarden, privacy | `/algemene-voorwaarden/`, `/privacyverklaring/` |
| Prijs aanvragen (calculator, opent WhatsApp) | `/aanvragen/` |

## Openstaand

- [ ] **Nieuwe prijzen.** Wyatt geeft ze nog door. Tot dan staan de oude prijzen
      op de site, zonder einddatum. Aanpassen in `src/_data/prijzen.js`.
- [x] **Prijs opslagcontainers.** 10ft en 20ft overgenomen van opslagvoorthuis.nl op
      30-12-2026, met de regel "gratis binnen 15 km van Meerlo" (was Horst).
- [ ] **Mengpuin.** De oude site noemt "Mengpuin" (€7,50) én "Gemengd schoon
      puin" (€6,00 tot €20,00). Navragen wat het verschil is.
- [ ] **Materiaalfoto's.** Nu CC0-voorbeelden, zie `CREDITS.md`.
- [x] **Algemene voorwaarden en privacyverklaring.** Akkoord van Wyatt, doorgegeven
      door Jelle op 30-12-2026. Geen juridische controle gehad. Voorwaarden zakelijk
      altijd meesturen met de offerte; alleen op de site zetten is vaak niet genoeg.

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

### Domein, stand sinds de livegang op 30-12-2026

- De domeinnaam staat bij TransIP, de nameservers bij Cloudflare
  (`gerardo` en `harmony.ns.cloudflare.com`). DNS wijzig je dus in Cloudflare.
- `@` en `www` zijn allebei een custom domain van Pages-project `wkgrondstoffen-nl`.
- Hoofdadres is **www**. Zonder www hoort met een 301-regel in Cloudflare door te
  sturen naar www (Rules > Redirect Rules).
- DNSSEC staat uit.

### Domein (TransIP), stand vóór livegang op 30-12-2026

| Naam | Type | Waarde | |
|---|---|---|---|
| `@` | A | `162.159.143.30` en `172.66.3.26` | oude site |
| `www` | CNAME | `custom-domains.chatgpt.site.` | oude site |
| `_cf-custom-hostname.www` | TXT | `787ff7fc-e0f6-4b0b-a614-e542bebf1935` | oude site |
| `@` | TXT | `google-site-verification=LE1aMoklCmmpF0zFi8LdMIoo9_yaiJJbScJIMRf95ZM` | laten staan |
| `_dmarc`, `transip-*._domainkey` | | | laten staan |

Er is geen MX op dit domein. Mail loopt via `wklok.nl` (Microsoft 365): daar
nooit aan komen. DNSSEC stond toen aan; wissel nameservers dus niet zonder die eerst
uit te zetten.
