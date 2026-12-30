/**
 * Alle prijzen, in centen en exclusief btw. De pagina's én de prijscalculator
 * lezen dit bestand; een prijs wijzigen doe je dus alleen hier.
 */
export default {
  voorbehoud: "Prijzen kunnen wijzigen. Je hoort de prijs altijd vooraf.",

  materialen: [
    { naam: "Straatzand", id: "straatzand", prijs: 1500, dichtheid: 1.5, kort: "Voor het zandbed onder je terras, oprit of tuinpad." },
    { naam: "Menggranulaat 0/16,5", id: "menggranulaat-0-16", prijs: 1250, dichtheid: 1.8, kort: "Voor een stevige fundering onder bestrating." },
    { naam: "Menggranulaat 0/31,5", id: "menggranulaat-0-31", prijs: 650, dichtheid: 1.8, kort: "Voor een stevige ondergrond bij je bestratingsklus." },
    { naam: "Teelaarde", id: "teelaarde", prijs: 1500, dichtheid: 1.6, kort: "Afgezeefde grond L-N 0–20 voor je tuinproject." },
    { naam: "Vulzand", id: "vulzand", prijs: 950, dichtheid: 1.5, kort: "Voor het ophogen en aanvullen van je terrein." },
    { naam: "Asfaltgranulaat 0/31,5", id: "asfaltgranulaat-0-31", prijs: 450, dichtheid: 1.8, kort: "Korrelmaat 0/31,5. Vraag naar levering voor jouw project." },
  ],

  // `id` hoort bij de adressen op de site, `naam` komt in de WhatsApp-aanvraag.
  afval: [
    {
      naam: "Afvoer grond / puin / groen", titel: "Grond en mengpuin", id: "grond",
      uitleg: "Voor uitgegraven grond en gemengd steenachtig puin. Geef de herkomst en eventuele bijmengingen door. Inname na afstemming en acceptatie.",
      // Groen en hout staan ook in hun eigen groep; op de pagina tonen we ze daar.
      soorten: [
        { naam: "Grond — klasse onbekend", prijs: 2500 },
        { naam: "Mengpuin", prijs: 750 },
        { naam: "Groenafval / houtafval", prijs: 3250, elders: true },
        { naam: "A/B-hout", prijs: 3000, elders: true },
      ],
    },
    {
      naam: "Puin & betonpuin", titel: "Puin en betonpuin", id: "puin",
      uitleg: "Denk aan stenen, klinkers, tegels en beton. Houd hout, kunststof, groenafval en ander afval apart. Kies de juiste tariefregel voor afmeting en eventuele hoeveelheid zand.",
      soorten: [
        { naam: "Gemengd schoon puin < 50 × 50 × 50 cm", prijs: 600 },
        { naam: "Gemengd schoon puin > 50 × 50 × 50 cm", prijs: 1100 },
        { naam: "Gemengd schoon puin — maximaal 20% zand", prijs: 1000 },
        { naam: "Gemengd schoon puin — meer dan 20% zand", prijs: 2000 },
        { naam: "Zuiver betonpuin < 50 × 50 × 50 cm", prijs: 500 },
        { naam: "Zuiver grof betonpuin > 50 × 50 × 50 cm", prijs: 1100 },
        { naam: "Betonpuin — maximaal 20% zand", prijs: 800 },
      ],
    },
    {
      naam: "Bouw- & bedrijfsafval", titel: "Bouw- en bedrijfsafval", id: "bouwafval",
      uitleg: "Gemengd afval uit een verbouwing, bijvoorbeeld hout, kunststof en steenachtig materiaal. Geef door welke materialen erin zitten; de samenstelling bepaalt het tarief.",
      soorten: [
        { naam: "Bouw- en sloopafval — 70% recyclebaar, 30% niet recyclebaar", prijs: 19000 },
        { naam: "Bouw- en sloopafval — niet recyclebaar", prijs: 20000 },
        { naam: "Bedrijfsafval", prijs: 20000 },
        { naam: "Grof bedrijfsafval", prijs: 23500 },
        { naam: "Volumineus afval", prijs: 62000 },
      ],
    },
    {
      naam: "Groen- & houtafval", titel: "Groen- en houtafval", id: "groen",
      uitleg: "Voor snoeiafval en ander groenafval. Geef aan of er hout, wortels of grond bij zit. We bevestigen welke afvalstroom en welk tarief van toepassing zijn.",
      soorten: [
        { naam: "Groenafval / houtafval", prijs: 3250 },
        { naam: "A/B-hout", prijs: 3000 },
      ],
    },
    {
      naam: "Dakleer & rubber", titel: "Dakleer en rubber", id: "dakleer",
      uitleg: "Vraag deze soorten apart aan en stuur zo nodig een foto. Schoon of vervuild dakleer en verschillende volumineuze materialen hebben eigen tarieven.",
      soorten: [
        { naam: "Schoon dakleer", prijs: 30000 },
        { naam: "Dakleer vervuild met hout e.d.", prijs: 35000 },
        { naam: "Rubber / banden", prijs: 30000 },
      ],
    },
  ],

  transport: { enkel: 7500, gecombineerd: 9500 },

  afvalcontainer: 13000,
  containerSoorten: [
    { id: "puin", naam: "Puin", maten: ["12 m³"] },
    { id: "grond", naam: "Grond", maten: ["12 m³"] },
    { id: "bsa", naam: "Bouw- en sloopafval (BSA)", maten: ["26 m³", "40 m³"] },
    { id: "groen", naam: "Groenafval", maten: ["26 m³", "40 m³"] },
    { id: "volume", naam: "Andere volumineuze afvalsoort", maten: ["26 m³", "40 m³"] },
    { id: "overig", naam: "Overige afvalsoort — in overleg", maten: ["In overleg"] },
  ],

  // Zelfde tarieven en voorwaarden als op opslagvoorthuis.nl (samenwerking).
  // Wijzigt het daar, dan ook hier. `vier` is per 4 weken.
  opslag: {
    ft20: { week: 7500, vier: 17500, kwartaal: 42500 },
    ft10: { week: 7000, vier: 16500, kwartaal: 40000 },
    transport: 15000, // brengen en ophalen samen, korter dan 3 maanden
    gratisBinnen: "15 km van Meerlo",
  },
};
