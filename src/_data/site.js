/** Eén bron van waarheid voor alle bedrijfsgegevens. Overgenomen van de oude site. */
export default {
  name: "WK Grondstoffen & Transport",
  url: "https://www.wkgrondstoffen.nl",
  slogan: "Whatever it takes.",

  phone: "06 8191 5363",
  tel: "+31681915363",
  whatsapp: "https://wa.me/31681915363",
  email: "info@wklok.nl",
  facebook: "https://www.facebook.com/p/WK-Transport-Verhuur-Grondstoffenhandel-Opslagcontainers-61594817666598/",

  // Gelijk houden met het Google-bedrijfsprofiel (bevestigd door Wyatt op 31-12-2026).
  openingstijden: {
    regels: [["Maandag t/m zaterdag", "08:00 tot 18:00"], ["Zondag", "Gesloten"]],
    dagen: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], open: "08:00", dicht: "18:00",
  },

  opslagpartner: { naam: "Opslagvoorthuis.nl", url: "https://www.opslagvoorthuis.nl/" },

  eigenaar: "Wyatt Klok",
  straat: "Vinkenlaan 23",
  postcode: "5866 AH",
  plaats: "Swolgen",
  kvk: "96915005",
  btw: "NL005198670B90",
  iban: "NL26 RABO 0114 7490 35",

  nav: [
    { label: "Home", url: "/" },
    { label: "Diensten", url: "/diensten/" },
    { label: "Over ons", url: "/over-ons/" },
    { label: "Contact", url: "/contact/" },
  ],

  diensten: [
    {
      url: "/diensten/aanvoer/",
      naam: "Aanvoer",
      kop: "Zand, grond en granulaat",
      tekst: "Voor onder je bestrating, in je tuin of om op te hogen.",
      beeld: "/assets/images/scania-overslag-800.webp",
    },
    {
      url: "/diensten/afvoer/",
      naam: "Afvoer",
      kop: "Grond, puin en afval",
      tekst: "Wij nemen mee wat weg moet, met vooraf duidelijke tarieven.",
      beeld: "/assets/images/volvo-bos-800.webp",
    },
    {
      url: "/diensten/containers/",
      naam: "Containerverhuur",
      kop: "Afval- en opslagcontainers",
      tekst: "12, 26 of 40 m³ voor afval, of 10ft en 20ft voor opslag.",
      beeld: "/assets/images/opslagcontainer.webp", beeldHome: "/assets/images/man-opslagcontainer",
    },
  ],
};
