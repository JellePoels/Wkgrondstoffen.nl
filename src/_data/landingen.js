/**
 * Vindbare pagina's: één per product en één per gemeente, gemaakt door
 * `src/landing.njk`. Alle bedragen komen uit prijzen.js; typ hier dus nooit een
 * prijs. Rekenvoorbeelden worden uitgerekend, zodat ze altijd kloppen.
 */
import prijzen from "./prijzen.js";
import site from "./site.js";

const euro = (c) => "€" + (c / 100).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const incl = (c) => c + Math.round(c * 0.21);
const getal = (n) => n.toLocaleString("nl-NL", { maximumFractionDigits: 2 });
const mat = (id) => prijzen.materialen.find((m) => m.id === id);
const inname = (naam) => prijzen.afval.flatMap((g) => g.soorten).find((s) => s.naam === naam).prijs;
const { enkel, gecombineerd } = prijzen.transport;

const perTon = (id) => `${euro(mat(id).prijs)} per ton excl. btw (${euro(incl(mat(id).prijs))} incl. btw)`;
const RIT = `${euro(enkel)} excl. btw (${euro(incl(enkel))} incl. btw)`;
const { ft20, ft10, transport: opslagRit, gratisBinnen } = prijzen.opslag;
const SAMEN = `${euro(gecombineerd)} excl. btw (${euro(incl(gecombineerd))} incl. btw)`;

const huurlijst = (c) => `<dl class="tarieven">${[["Per week", c.week], ["Per 4 weken", c.vier], ["Per kwartaal", c.kwartaal]].map(([n, p]) => `<div><dt>${n}</dt><dd>${euro(p)}<small>${euro(incl(p))} incl. btw</small></dd></div>`).join("")}</dl>`;

/** Tabel met regels [omschrijving, centen excl. btw] en een totaal. */
const som = (regels) => {
  const net = regels.reduce((t, r) => t + r[1], 0);
  return `<dl class="tarieven">${regels.map(([n, c]) => `<div><dt>${n}</dt><dd>${euro(c)}</dd></div>`).join("")}<div><dt><strong>Totaal excl. btw</strong></dt><dd>${euro(net)}<small>${euro(incl(net))} incl. btw</small></dd></div></dl>`;
};
/** Rekenvoorbeeld voor levering: lengte × breedte × laagdikte. */
const levering = (id, l, b, cm) => {
  const m = mat(id), kuub = (l * b * cm) / 100, ton = kuub * m.dichtheid;
  return `<p>${l} bij ${b} meter met een laag van ${cm} cm is ${getal(kuub)} kuub. Dat is ongeveer ${getal(ton)} ton.</p>` +
    som([[`${m.naam}, circa ${getal(ton)} ton`, Math.round(ton * m.prijs)], ["Bezorging in Noord-Limburg", enkel]]) +
    `<p class="klein">De laagdikte is een voorbeeld, geen advies voor jouw ondergrond. Extra materiaal voor verdichten is niet meegerekend. Past het niet in één rit, dan spreken we het transport vooraf af. We rekenen af op het gewicht van de weegbon.</p>`;
};
/** Hoeveel ton per oppervlak, voor een paar laagdiktes. */
const tabel = (id, diktes) => {
  const d = mat(id).dichtheid;
  return `<div class="tabel"><table><thead><tr><th>Oppervlak</th>${diktes.map((x) => `<th>${x} cm dik</th>`).join("")}</tr></thead><tbody>${[10, 20, 50, 100].map((m2) => `<tr><th>${m2} m²</th>${diktes.map((x) => `<td>${getal((m2 * x) / 100)} m³<small>± ${getal(((m2 * x) / 100) * d)} ton</small></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
};
const tarieven = (namen) => `<dl class="tarieven">${namen.map((n) => `<div><dt>${n.replace("<", "&lt;").replace(">", "&gt;")}</dt><dd>${euro(inname(n))}<small>${euro(incl(inname(n)))} incl. btw</small></dd></div>`).join("")}</dl><p class="klein">Prijs per ton, exclusief transport. ${prijzen.voorbehoud}</p>`;

const bezorgvraag = ["Wat kost bezorgen?", `Binnen Noord-Limburg kost bezorgen ${RIT} per aanvraag. Nemen we ook iets mee terug, zoals grond of puin, dan is het transport samen ${SAMEN}. Buiten Noord-Limburg is transport op aanvraag. Zijn er meerdere ritten nodig, dan spreken we de prijs vooraf af.`];
const kuubvraag = (id) => ["Hoeveel weegt een kuub?", `Voor ${mat(id).naam.toLowerCase()} rekenen we met ongeveer ${getal(mat(id).dichtheid)} ton per kuub. Het echte gewicht verschilt, bijvoorbeeld door vocht. Daarom rekenen we af op de weegbon.`];
const weinigvraag = ["Kan ik ook een kleine hoeveelheid bestellen?", "Ja, we komen ook voor kleine klussen. De bezorgkosten blijven wel gelijk, dus het loont om alles in één keer te bestellen."];

const producten = [
  {
    slug: "straatzand", naam: "Straatzand", materiaal: "straatzand", beeld: "straatzand", aanvraag: "Straatzand",
    title: "Straatzand bestellen en laten bezorgen | WK Noord-Limburg",
    description: `Straatzand los gestort laten bezorgen in Noord-Limburg. ${euro(mat("straatzand").prijs)} per ton excl. btw. Reken uit hoeveel kuub je nodig hebt en vraag je prijs aan.`,
    kop: "Straatzand laten bezorgen",
    intro: `Straatzand is het zand voor de vlakke laag direct onder je tegels of klinkers. Bij ons kost het ${perTon("straatzand")}. Bezorgen in Noord-Limburg kost ${RIT} per aanvraag.`,
    delen: [
      ["Waar gebruik je straatzand voor?", "<p>Je gebruikt straatzand onder een terras, tuinpad of oprit. Je verdeelt het zand, verdicht het en trekt het vlak. Daarna leg je de tegels of klinkers erop.</p><p>Moet het terrein eerst omhoog, of moet je een gat vullen? Dan is <a href=\"/vulzand/\">vulzand</a> vaak een logischere en goedkopere keuze. Wordt er op gereden, zoals op een oprit, dan ligt onder het zand meestal een funderingslaag van <a href=\"/menggranulaat/\">menggranulaat</a>.</p>"],
      ["Hoeveel straatzand heb ik nodig?", `<p>Reken lengte keer breedte keer laagdikte. In deze tabel zie je het voor een paar maten.</p>${tabel("straatzand", [5, 10, 15])}<p>Hoe dik de laag moet zijn, hangt af van je ondergrond en van wat erop komt. <a href="/uitleg/hoeveel-zand-onder-tegels/">Bekijk welke laag past bij een terras, oprit of kunstgras</a>.</p>`],
      ["Voorbeeld: zand voor een terras", levering("straatzand", 5, 4, 5)],
    ],
    vragen: [
      ["Wat kost straatzand per kuub?", `We rekenen per ton: ${perTon("straatzand")}. Een kuub is ongeveer 1,5 ton en komt dus neer op circa ${euro(Math.round(mat("straatzand").prijs * 1.5))} excl. btw, zonder bezorging.`],
      ["Wat is het verschil tussen straatzand en vulzand?", "Straatzand gebruik je voor de vlakke laag direct onder de bestrating. Vulzand gebruik je om op te hogen of gaten te vullen."],
      kuubvraag("straatzand"), bezorgvraag, weinigvraag,
    ],
    ook: ["vulzand", "menggranulaat", "grond-afvoeren"],
  },
  {
    slug: "menggranulaat", naam: "Menggranulaat", materiaal: "menggranulaat-0-31", beeld: "menggranulaat-0-31", aanvraag: "Menggranulaat 0/31,5",
    title: "Menggranulaat 0/31,5 en 0/16,5 bezorgen | WK Noord-Limburg",
    description: `Menggranulaat (gebroken puin) voor onder je oprit of terras. Korrel 0/31,5 voor ${euro(mat("menggranulaat-0-31").prijs)} per ton excl. btw. Bezorgd in Noord-Limburg.`,
    kop: "Menggranulaat laten bezorgen",
    intro: `Menggranulaat is gebroken puin voor een stevige laag onder je bestrating. Korrelmaat 0/31,5 kost ${perTon("menggranulaat-0-31")}. De fijnere 0/16,5 kost ${perTon("menggranulaat-0-16")}.`,
    delen: [
      ["Wat is menggranulaat?", "<p>Het is een mengsel van gebroken beton en metselwerk. Veel mensen noemen het gewoon gebroken puin. Door de mix van fijne en grove stukjes wordt het na het verdichten een stevige laag.</p><p>Je gebruikt het als fundering onder een oprit, erf, terras of pad. Daarop komt een laag <a href=\"/straatzand/\">straatzand</a> en dan de bestrating.</p>"],
      ["0/16,5 of 0/31,5?", "<p>Het getal is de korrelmaat in millimeters. In 0/31,5 zitten grovere stukken, tot ongeveer 31,5 mm. In 0/16,5 zijn de stukken kleiner, waardoor het makkelijker mooi vlak te maken is.</p><p>Twijfel je? Vertel wat je gaat maken en of er auto's of zware machines overheen rijden. Dan kijken we samen wat past.</p>"],
      ["Hoeveel menggranulaat heb ik nodig?", `<p>Een kuub weegt ongeveer 1,8 ton. Dit is de hoeveelheid per oppervlak, zonder extra voor het verdichten.</p>${tabel("menggranulaat-0-31", [10, 20, 30])}<p><a href="/uitleg/hoeveel-weegt-een-kuub/">Bekijk ook wat andere materialen per kuub wegen</a>.</p>`],
      ["Voorbeeld: fundering voor een oprit", levering("menggranulaat-0-31", 10, 3, 20)],
    ],
    vragen: [
      ["Wat kost menggranulaat 0/31,5 per kuub?", `Een kuub weegt ongeveer 1,8 ton. Dat komt neer op circa ${euro(Math.round(mat("menggranulaat-0-31").prijs * 1.8))} excl. btw per kuub, zonder bezorging.`],
      ["Is menggranulaat hetzelfde als gebroken puin?", "In de praktijk worden beide namen door elkaar gebruikt. Ons menggranulaat is een mengsel van gebroken beton en metselwerk."],
      ["Moet ik menggranulaat verdichten?", "Ja. Breng het in lagen aan en verdicht elke laag, bijvoorbeeld met een trilplaat. Hoeveel lagen je nodig hebt, hangt af van de dikte en je machine."],
      bezorgvraag, weinigvraag,
    ],
    ook: ["straatzand", "asfaltgranulaat", "puin-afvoeren"],
  },
  {
    slug: "teelaarde", naam: "Teelaarde", materiaal: "teelaarde", beeld: "teelaarde", aanvraag: "Teelaarde",
    title: "Teelaarde bestellen en laten bezorgen | WK Noord-Limburg",
    description: `Gezeefde teelaarde voor tuin, border en gazon. ${euro(mat("teelaarde").prijs)} per ton excl. btw, los gestort bezorgd in Noord-Limburg. Reken je hoeveelheid uit.`,
    kop: "Teelaarde laten bezorgen",
    intro: `Teelaarde is gezeefde grond om je tuin, border of gazon mee aan te vullen. Bij ons kost het ${perTon("teelaarde")}. Bezorgen in Noord-Limburg kost ${RIT} per aanvraag.`,
    delen: [
      ["Welke grond krijg je?", "<p>Je krijgt afgezeefde grond L-N 0–20. De grove delen zijn eruit gezeefd met een zeefmaat van 20 mm. Zoek je zwarte grond of tuinaarde? Vertel dan wat je wilt planten of zaaien, dan stemmen we af of deze grond daarbij past.</p>"],
      ["Waar gebruik je teelaarde voor?", "<p>Voor het aanvullen van borders en plantvakken, het ophogen van je tuin of als bovenlaag voor een nieuw gazon. Moet er een flinke laag bij, dan kun je de onderste laag vaak met <a href=\"/vulzand/\">vulzand</a> maken en alleen bovenop teelaarde gebruiken. Overleg dat even, want het hangt af van je tuin en van de afwatering.</p>"],
      ["Hoeveel teelaarde heb ik nodig?", `<p>Losse grond zakt nog in. Houd daar rekening mee: de tabel is zonder extra.</p>${tabel("teelaarde", [10, 20, 30])}`],
      ["Voorbeeld: bovenlaag voor een gazon", levering("teelaarde", 10, 5, 10)],
    ],
    vragen: [
      ["Wat kost teelaarde per kuub?", `Een kuub is ongeveer 1,6 ton. Dat is circa ${euro(Math.round(mat("teelaarde").prijs * 1.6))} excl. btw per kuub, zonder bezorging.`],
      ["Kunnen jullie de oude grond meenemen?", `Ja, na overleg over de soort grond. Brengen en ophalen samen kost ${SAMEN} aan transport binnen Noord-Limburg. De inname van de grond komt daar per ton bij.`],
      kuubvraag("teelaarde"), bezorgvraag, weinigvraag,
    ],
    ook: ["vulzand", "grond-afvoeren", "straatzand"],
  },
  {
    slug: "vulzand", naam: "Vulzand", materiaal: "vulzand", beeld: "vulzand", aanvraag: "Vulzand",
    title: "Vulzand en ophoogzand laten bezorgen | WK Noord-Limburg",
    description: `Vulzand om je tuin of terrein op te hogen. ${euro(mat("vulzand").prijs)} per ton excl. btw, los gestort bezorgd in Noord-Limburg. Bekijk hoeveel je nodig hebt.`,
    kop: "Vulzand om op te hogen",
    intro: `Met vulzand maak je een terrein hoger of vul je een gat. Het wordt ook wel ophoogzand genoemd. Bij ons kost het ${perTon("vulzand")}. Bezorgen in Noord-Limburg kost ${RIT} per aanvraag.`,
    delen: [
      ["Waar gebruik je vulzand voor?", "<p>Voor het ophogen van een tuin of bouwplaats, het vullen van sleuven en het dichtmaken van gaten, bijvoorbeeld van een oude vijver. Breng het zand in lagen aan en verdicht elke laag. Zo zakt het later minder na.</p><p>Voor de laatste vlakke laag onder tegels kies je <a href=\"/straatzand/\">straatzand</a>. Wil je er iets in planten, gebruik dan bovenop <a href=\"/teelaarde/\">teelaarde</a>.</p>"],
      ["Hoeveel vulzand heb ik nodig?", `<p>Bij ophogen gaat het snel om veel kuubs. Meet daarom goed op hoeveel centimeter erbij moet.</p>${tabel("vulzand", [20, 30, 50])}`],
      ["Voorbeeld: een stuk tuin ophogen", levering("vulzand", 8, 5, 20)],
      ["Kan de vrachtwagen erbij?", "<p>Wij storten het zand los. Zorg dus voor een plek waar we kunnen komen en lossen. Is de doorgang smal of moet het op straat? Stuur een foto via WhatsApp, dan bekijken we het vooraf.</p>"],
    ],
    vragen: [
      ["Wat kost vulzand per kuub?", `Een kuub is ongeveer 1,5 ton. Dat is circa ${euro(Math.round(mat("vulzand").prijs * 1.5))} excl. btw per kuub, zonder bezorging.`],
      ["Kan ik vulzand onder mijn tegels gebruiken?", "Voor het vlakke zandbed direct onder tegels of klinkers kies je straatzand. Vulzand gebruik je voor het ophogen daaronder."],
      kuubvraag("vulzand"), bezorgvraag, weinigvraag,
    ],
    ook: ["straatzand", "teelaarde", "menggranulaat"],
  },
  {
    slug: "asfaltgranulaat", naam: "Asfaltgranulaat", materiaal: "asfaltgranulaat-0-31", beeld: "asfaltgranulaat-0-31", aanvraag: "Asfaltgranulaat 0/31,5",
    title: "Asfaltgranulaat 0/31,5 kopen en bezorgen | WK Noord-Limburg",
    description: `Asfaltgranulaat 0/31,5 voor een pad, oprit of erf. ${euro(mat("asfaltgranulaat-0-31").prijs)} per ton excl. btw. Vraag levering in Noord-Limburg aan.`,
    kop: "Asfaltgranulaat laten bezorgen",
    intro: `Asfaltgranulaat is gebroken of gefreesd oud asfalt, voor bijvoorbeeld een pad, oprit of erf. Korrelmaat 0/31,5 kost ${perTon("asfaltgranulaat-0-31")}. Bezorgen in Noord-Limburg kost ${RIT} per aanvraag.`,
    delen: [
      ["Wat is asfaltgranulaat?", "<p>Het zijn steentjes en zand waar nog bitumen aan zit. Dat is het zwarte, plakkerige deel van asfalt. Je krijgt het los geleverd, dus het is geen kant-en-klaar asfalt.</p>"],
      ["Waar kun je het gebruiken?", "<p>Als funderingslaag, of als halfverharding op bijvoorbeeld een erf of pad. Niet elke plek is geschikt. Geef daarom vooraf door waar het komt te liggen en waarvoor. Check bij je gemeente of er op jouw plek regels gelden.</p><p>Komt er bestrating op? Bekijk dan ook <a href=\"/menggranulaat/\">menggranulaat</a>.</p>"],
      ["Hoeveel asfaltgranulaat heb ik nodig?", `<p>We rekenen met ongeveer 1,8 ton per kuub. De tabel is zonder extra voor het verdichten.</p>${tabel("asfaltgranulaat-0-31", [10, 15, 20])}`],
      ["Voorbeeld: een pad van 20 meter", levering("asfaltgranulaat-0-31", 20, 3, 10)],
    ],
    vragen: [
      ["Wat kost asfaltgranulaat per kuub?", `Een kuub is ongeveer 1,8 ton. Dat is circa ${euro(Math.round(mat("asfaltgranulaat-0-31").prijs * 1.8))} excl. btw per kuub, zonder bezorging.`],
      ["Wat is het verschil met menggranulaat?", "Asfaltgranulaat komt van oud asfalt en bevat bitumen. Menggranulaat komt van gebroken beton en metselwerk."],
      ["Mag ik asfaltgranulaat overal gebruiken?", "Dat hangt af van de plek en de toepassing. Geef die vooraf door en check bij je gemeente welke regels er gelden."],
      bezorgvraag,
    ],
    ook: ["menggranulaat", "vulzand", "puin-afvoeren"],
  },
  {
    slug: "grond-afvoeren", naam: "Grond afvoeren", beeld: "scania-graafmachine-800", aanvraag: "Afvoer grond / puin / groen",
    title: "Grond afvoeren: kosten en aanvragen | WK Noord-Limburg",
    description: `Grond laten afvoeren uit je tuin of van je bouwplaats in Noord-Limburg. Inname vanaf ${euro(inname("Grond — klasse onbekend"))} per ton excl. btw. Bekijk een rekenvoorbeeld.`,
    kop: "Grond laten afvoeren",
    intro: `Wij halen uitgegraven grond op in Noord-Limburg. Inname kost ${euro(inname("Grond — klasse onbekend"))} per ton excl. btw als de klasse van de grond niet bekend is. Ophalen kost ${RIT} per aanvraag.`,
    delen: [
      ["Wat moeten we van je weten?", "<ul><li>Waar de grond vandaan komt, bijvoorbeeld een tuin, oprit of sleuf.</li><li>Hoeveel het ongeveer is, in kuub of in lengte, breedte en diepte.</li><li>Of er iets in zit, zoals puin, wortels of afval.</li><li>Of er al onderzoek naar de grond is gedaan.</li></ul><p>Een paar foto's helpen. Daarna spreken we af of we de grond kunnen aannemen en wat het kost.</p>"],
      ["Voorbeeld: grond van een nieuw terras", `<p>Stel, je graaft 25 m² uit tot 20 cm diep. Dat is 5 kuub. Weegt die grond samen 8 ton, dan is de som:</p>${som([["Inname grond, 8 ton", 8 * inname("Grond — klasse onbekend")], ["Ophalen in Noord-Limburg", enkel]])}<p class="klein">Het gewicht is een voorbeeld. Natte grond weegt meer. We rekenen af op de weegbon.</p>`],
      ["Meteen nieuw zand of grond erbij?", `<p>Dat scheelt een rit. Brengen en ophalen samen kost ${SAMEN} aan transport. Denk aan oude grond weg en <a href="/straatzand/">straatzand</a> of <a href="/teelaarde/">teelaarde</a> terug.</p>`],
      ["Liever zelf laden?", "<p>Doe je er een paar dagen over? Dan kun je ook een <a href=\"/afvalcontainer-huren/\">container van 12 kuub voor grond</a> huren.</p>"],
    ],
    vragen: [
      ["Wat kost grond afvoeren per kuub?", "We rekenen per ton, omdat een kuub natte grond veel zwaarder is dan een kuub droge grond. Geef de afmetingen door, dan maken we een schatting."],
      ["Mag er puin of gras in de grond zitten?", "Meld het vooraf. Met puin, wortels of afval erin kan een ander tarief gelden, of moet je het apart houden."],
      ["Wat betekent klasse onbekend?", "Dat de kwaliteit van de grond nog niet is vastgesteld. Het betekent niet dat de grond vuil is, maar ook niet dat hij schoon is. We stemmen eerst af of we hem kunnen aannemen."],
      ["Halen jullie ook kleine hoeveelheden op?", "Ja, dat kan. Heb je maar een paar kruiwagens, kijk dan ook eens naar de milieustraat van je gemeente. Dat is soms handiger."],
    ],
    ook: ["puin-afvoeren", "afvalcontainer-huren", "teelaarde"],
  },
  {
    slug: "puin-afvoeren", naam: "Puin afvoeren", beeld: "volvo-graafmachine-800", aanvraag: "Puin & betonpuin",
    title: "Puin afvoeren: prijzen per ton | WK Noord-Limburg",
    description: `Puin, tegels en beton laten ophalen in Noord-Limburg. Schoon puin vanaf ${euro(inname("Gemengd schoon puin < 50 × 50 × 50 cm"))} per ton excl. btw. Bekijk alle tarieven.`,
    kop: "Puin laten afvoeren",
    intro: `Wij halen puin, tegels, klinkers en beton op in Noord-Limburg. Schoon gemengd puin kost ${euro(inname("Gemengd schoon puin < 50 × 50 × 50 cm"))} per ton excl. btw, zuiver betonpuin ${euro(inname("Zuiver betonpuin < 50 × 50 × 50 cm"))}. Ophalen kost ${RIT} per aanvraag.`,
    delen: [
      ["Wat kost puin afvoeren?", `<p>De prijs hangt af van de soort, de grootte van de brokken en hoeveel zand erbij zit.</p>${tarieven(prijzen.afval.find((g) => g.id === "puin").soorten.map((s) => s.naam))}`],
      ["Wat is schoon puin?", "<p>Alleen steenachtig materiaal: bakstenen, tegels, klinkers en beton. Houd hout, plastic, gips, gasbeton en dakleer apart. Asbest mag er nooit bij. Zit er toch iets anders tussen, meld het dan vooraf.</p><p>Tip: houd beton apart van ander puin. Zuiver betonpuin heeft een lager tarief.</p>"],
      ["Voorbeeld: oude tegels weg", `<p>Stel, je hebt 4 ton betontegels zonder zand, in stukken kleiner dan 50 cm.</p>${som([["Zuiver betonpuin, 4 ton", 4 * inname("Zuiver betonpuin < 50 × 50 × 50 cm")], ["Ophalen in Noord-Limburg", enkel]])}<p class="klein">We rekenen af op het gewicht van de weegbon.</p>`],
      ["Ophalen of een container?", "<p>Ligt het puin al klaar en kunnen we erbij, dan halen we het op. Ben je nog aan het slopen, dan is een <a href=\"/afvalcontainer-huren/\">puincontainer van 12 kuub</a> vaak handiger.</p>"],
    ],
    vragen: [
      ["Mag er zand bij het puin?", "Ja, maar dan geldt een ander tarief. Er is een prijs voor maximaal 20% zand en een prijs voor meer dan 20% zand."],
      ["Nemen jullie ook grote brokken mee?", "Ja. Voor stukken groter dan 50 × 50 × 50 cm geldt een hoger tarief. Geef de grootste maat door, zodat we weten hoe we moeten laden."],
      ["Is gips ook puin?", "Nee. Houd gips en gasbeton apart. Geef het door, dan bespreken we hoe het weg kan."],
      ["Kunnen jullie meteen menggranulaat of zand meebrengen?", `Ja. Brengen en ophalen samen kost ${SAMEN} aan transport binnen Noord-Limburg.`],
    ],
    ook: ["afvalcontainer-huren", "grond-afvoeren", "menggranulaat"],
  },
  {
    slug: "afvalcontainer-huren", naam: "Afvalcontainer huren", beeld: "volvo-bos-800", aanvraag: "Afvalcontainer huren",
    title: "Afvalcontainer of puincontainer huren | WK Noord-Limburg",
    description: `Afvalcontainer van 12, 26 of 40 m³ huren in Noord-Limburg voor ${euro(prijzen.afvalcontainer)} excl. btw inclusief transport. Verwerking per ton, volgens weegbon.`,
    kop: "Afvalcontainer huren",
    intro: `Een afvalcontainer van 12, 26 of 40 kuub kost bij ons ${euro(prijzen.afvalcontainer)} excl. btw (${euro(incl(prijzen.afvalcontainer))} incl. btw), inclusief transport. De verwerking van het afval komt erbij, op basis van het echte gewicht.`,
    delen: [
      ["Welke maat heb je nodig?", "<ul class=\"maten\"><li><strong>12 m³</strong>Puin of grond</li><li><strong>26 m³</strong>Bouwafval, groen en licht afval</li><li><strong>40 m³</strong>Bouwafval, groen en licht afval</li></ul><p>Puin en grond zijn zwaar. Daarom gaan die alleen in de container van 12 kuub. Voor een grote verbouwing of veel groen kies je 26 of 40 kuub.</p>"],
      ["Voorbeeld: puincontainer", `<p>Stel, je vult de container met 5 ton schoon puin in stukken kleiner dan 50 cm.</p>${som([["Container van 12 m³ met transport", prijzen.afvalcontainer], ["Verwerking schoon puin, 5 ton", 5 * inname("Gemengd schoon puin < 50 × 50 × 50 cm")]])}<p class="klein">Bij ander afval geldt het tarief van die afvalsoort. <a href="/diensten/afvoer/">Bekijk alle tarieven</a>.</p>`],
      ["Wat mag erin?", "<p>Geef vooraf door wat je weg wilt doen en houd soorten apart. Eén afvalsoort per container is meestal het voordeligst. Asbest, chemisch afval, accu's en elektrische apparaten horen niet in de container.</p>"],
      ["Container op straat", "<p>Past de container niet op je eigen terrein? Dan zorgen wij voor de afzetting op straat. Check bij je gemeente of je iets moet regelen voor het plaatsen.</p>"],
    ],
    vragen: [
      ["Wat kost een container huren?", `De container kost ${euro(prijzen.afvalcontainer)} excl. btw, inclusief transport. Daar komt de verwerking van het afval bij, per ton volgens de weegbon.`],
      ["Hoelang mag ik de container houden?", "De huurduur spreken we vooraf samen af. Geef aan hoelang je klus duurt."],
      ["Mag ik alles door elkaar gooien?", "Alleen na overleg. Gemengd bouwafval heeft een hoger tarief dan schoon puin, groen of hout apart."],
      ["Hebben jullie ook een kleine container?", "Onze containers zijn 12, 26 en 40 kuub. Heb je weinig? Dan kunnen we het vaak ook ophalen zonder container."],
    ],
    ook: ["puin-afvoeren", "grond-afvoeren", "opslagcontainer-huren"],
  },
  {
    slug: "opslagcontainer-huren", naam: "Opslagcontainer huren", beeld: "opslagcontainer", aanvraag: "20ft opslagcontainer huren",
    title: "Opslagcontainer huren, 10ft of 20ft, in Noord-Limburg | WK",
    description: `Opslagcontainer huren: 10ft voor ${euro(ft10.vier)} of 20ft voor ${euro(ft20.vier)} per 4 weken excl. btw. Vanaf 3 maanden gratis transport binnen ${gratisBinnen}.`,
    kop: "Opslagcontainer huren",
    intro: `Bij ons huur je een opslagcontainer van 10ft (ongeveer 3 meter) of 20ft (ongeveer 6 meter). De 10ft kost ${euro(ft10.week)} per week en de 20ft ${euro(ft20.week)}, excl. btw. Hoe langer je huurt, hoe voordeliger. Handig bij een verbouwing, verhuizing of op de bouw.`,
    delen: [
      ["Wat kost een 20ft opslagcontainer?", huurlijst(ft20)],
      ["Wat kost een 10ft opslagcontainer?", `${huurlijst(ft10)}<p>De 10ft is ongeveer half zo lang als de 20ft. Handig als je minder ruimte op je oprit hebt of minder spullen kwijt moet. <a href="/aanvragen/?artikel=10ft%20opslagcontainer%20huren">Vraag een 10ft container aan</a>.</p>`],
      ["Brengen en ophalen", `<p>Huur je 3 maanden of langer? Dan brengen en halen we de container gratis, binnen ${gratisBinnen}. Huur je korter, dan kost het samen ${euro(opslagRit)} excl. btw (${euro(incl(opslagRit))} incl. btw). Verder weg is op aanvraag.</p>`],
      ["Voorbeeld: 4 weken een 20ft tijdens een verbouwing", som([["Huur, 4 weken", ft20.vier], [`Brengen en ophalen binnen ${gratisBinnen}`, opslagRit]]) + `<p>Duurt je klus langer? Een heel kwartaal kost ${euro(ft20.kwartaal)} excl. btw, en dan is het transport binnen ${gratisBinnen} gratis.</p>`],
      ["Waar kan de container staan?", `<figure class="tekstfoto"><img src="/assets/images/opslagcontainer-voorkant.webp" alt="Donkergrijze 10ft opslagcontainer met dubbele deuren op een oprit" width="1086" height="934" loading="lazy" /><figcaption class="klein">De 10ft container, ongeveer 3 meter lang.</figcaption></figure><p>Het liefst op een vlakke, stevige plek op je eigen terrein. We moeten er met de vrachtwagen bij kunnen. Stuur een foto van de plek, dan kijken we vooraf mee. Moet hij op straat staan? Check dan bij je gemeente wat er mag.</p>`],
      ["Waar gebruiken mensen hem voor?", "<p>Voor meubels tijdens een verbouwing, voor gereedschap en materiaal op de bouw, of als extra ruimte bij een verhuizing. Zoek je juist een container voor afval? Kijk dan bij <a href=\"/afvalcontainer-huren/\">afvalcontainer huren</a>.</p>"],
      ["Samen met Opslagvoorthuis.nl", `<p>Opslagcontainers doen we samen met <a href="${site.opslagpartner.url}" target="_blank" rel="noopener">${site.opslagpartner.naam}</a>. Daar lees je meer over maten, plaatsing en een slot of verlichting erbij.</p>`],
    ],
    vragen: [
      ["Hoe lang is een 10ft en een 20ft container?", "Een 10ft container is ongeveer 3 meter lang, een 20ft ongeveer 6 meter."],
      ["Kan ik een container voor één week huren?", `Ja, dat kan. Een 10ft kost ${euro(ft10.week)} per week en een 20ft ${euro(ft20.week)}, excl. btw. Brengen en ophalen kost samen ${euro(opslagRit)} excl. btw binnen ${gratisBinnen}.`],
      ["Wanneer is het transport gratis?", `Als je 3 maanden of langer huurt en de plek binnen ${gratisBinnen} ligt.`],
      ["Kan ik de huur verlengen?", "Laat het op tijd weten, dan spreken we het samen af."],
    ],
    ook: ["afvalcontainer-huren", "puin-afvoeren", "straatzand"],
  },
  {
    slug: "dakleer-afvoeren", naam: "Dakleer afvoeren", beeld: "volvo-bos-800", aanvraag: "Dakleer & rubber",
    title: "Dakleer afvoeren: kosten per ton | WK Noord-Limburg",
    description: `Dakleer of bitumen laten afvoeren in Noord-Limburg. Schoon dakleer kost ${euro(inname("Schoon dakleer"))} per ton excl. btw. Bekijk wat apart moet en een rekenvoorbeeld.`,
    kop: "Dakleer laten afvoeren",
    intro: `Schoon dakleer afvoeren kost ${euro(inname("Schoon dakleer"))} per ton excl. btw. Zit er hout of isolatie aan, dan is het ${euro(inname("Dakleer vervuild met hout e.d."))} per ton. Ophalen in Noord-Limburg kost ${RIT} per aanvraag.`,
    delen: [
      ["Wat is schoon dakleer?", "<p>Dat zijn losse banen of stukken bitumen dakbedekking, bijvoorbeeld van een plat dak, zonder andere materialen eraan. Zitten er hout, isolatie of grind aan vast? Meld dat vooraf. Dan geldt meestal het tarief voor vervuild dakleer.</p>"],
      ["Wat kost dakleer afvoeren?", tarieven(["Schoon dakleer", "Dakleer vervuild met hout e.d."])],
      ["Voorbeeld: dakleer van een plat dak", `<p>Stel, je hebt samen 500 kilo schoon dakleer. Dat is een halve ton.</p>${som([["Schoon dakleer, 0,5 ton", inname("Schoon dakleer") / 2], ["Ophalen in Noord-Limburg", enkel]])}<p class="klein">Het gewicht is een voorbeeld. We rekenen af op de weegbon.</p>`],
      ["Let op bij een oud dak", "<p>In oude dakbedekking kan teer of asbest zitten. Dat mag niet bij gewoon dakleer. Twijfel je? Laat het eerst onderzoeken en haal het niet zelf los. Geef het ook aan ons door.</p>"],
      ["Zo houd je de kosten laag", "<p>Houd dakleer apart van hout, isolatie en ander <a href=\"/diensten/afvoer/#bouwafval\">bouwafval</a>. Schoon dakleer is goedkoper dan vervuild. Dakleer is zwaar, dus een klein stapeltje weegt al snel veel. Een foto met een maat erbij helpt om het gewicht te schatten.</p>"],
    ],
    vragen: [
      ["Kan ik dakleer in een container doen?", "Ja, na overleg. Geef door hoeveel het ongeveer is, dan bespreken we welke container past."],
      ["Mag dakleer bij het puin?", "Nee. Houd dakleer apart van puin, anders is het puin niet meer schoon en geldt een ander tarief."],
      ["Is bitumen hetzelfde als dakleer?", "Mensen gebruiken beide woorden voor de zwarte banen op een plat dak. Bitumen is het materiaal waar die banen van gemaakt zijn."],
      ["Kan ik een klein beetje dakleer kwijt?", "Vraag bij een klein beetje ook na of de milieustraat van je gemeente het aanneemt. Heb je meer, dan halen wij het op."],
    ],
    ook: ["puin-afvoeren", "afvalcontainer-huren", "grond-afvoeren"],
  },
];

/** Uitlegpagina's. Laagdiktes en gewichten zijn gangbare richtlijnen (30-12-2026
    nagezocht in meerdere bronnen); gewichten van eigen materiaal uit prijzen.js. */
const gewicht = (rijen) => `<div class="tabel"><table><thead><tr><th>Materiaal</th><th>1 kuub weegt ongeveer</th></tr></thead><tbody>${rijen.map(([n, g]) => `<tr><th>${n}</th><td>${g}</td></tr>`).join("")}</tbody></table></div>`;
const kilo = (id) => `${getal(mat(id).dichtheid * 1000)} kilo`;
const gidsen = [
  {
    slug: "hoeveel-zand-onder-tegels", naam: "Hoeveel zand onder tegels?", over: "hoeveel zand ik nodig heb", beeld: "straatzand",
    title: "Hoeveel zand onder tegels, oprit of kunstgras? | WK",
    description: "Onder tegels ligt meestal 3 tot 5 cm straatzand. Bekijk hoeveel zand je nodig hebt voor een terras, oprit of kunstgras, in kuub en in ton.",
    kop: "Hoeveel zand heb je nodig onder tegels?",
    intro: "Onder tegels of klinkers ligt meestal een vlakke laag straatzand van 3 tot 5 cm. Voor een terras van 20 m² met 5 cm zand heb je 1 kuub nodig, ongeveer 1,5 ton. Bij een oprit komt er onder het zand nog een stevige laag granulaat.",
    delen: [
      ["Welke laag past bij jouw klus?", `<div class="tabel tekst"><table><thead><tr><th>Klus</th><th>Zandlaag</th><th>Laag eronder</th></tr></thead><tbody>
<tr><th>Terras of tuinpad</th><td>3 tot 5 cm</td><td>Vaak vulzand<small>of 10 tot 15 cm granulaat</small></td></tr>
<tr><th>Oprit voor auto's</th><td>3 tot 5 cm</td><td>20 tot 25 cm granulaat</td></tr>
<tr><th>Kunstgras</th><td>5 tot 10 cm</td><td>Hangt af van je grond</td></tr>
</tbody></table></div><p>Dit zijn gangbare maten, geen advies voor jouw grond. Op klei, veen of andere slappe grond is vaak een dikkere opbouw nodig. Twijfel je, vraag het dan aan een stratenmaker of overleg met ons.</p>`],
      ["Zo reken je het uit", "<p>Doe lengte keer breedte keer laagdikte, alles in meters. Een terras van 5 bij 4 meter met 5 cm zand is dus 5 × 4 × 0,05 = 1 kuub.</p><p>Zand zakt in als je het verdicht. Reken daarom iets extra. Liever niet zelf rekenen? <a href=\"/diensten/aanvoer/#kuub-berekenen\">Gebruik onze rekenhulp</a>.</p>"],
      ["Hoeveel zand per oppervlak?", tabel("straatzand", [3, 5, 10])],
      ["Wat kost dat?", levering("straatzand", 5, 4, 5)],
      ["Hoeveel granulaat onder een oprit?", `<p>Voor een oprit reken je ook de laag onder het zand mee. Dit is de hoeveelheid <a href="/menggranulaat/">menggranulaat</a>.</p>${tabel("menggranulaat-0-31", [15, 20, 25])}`],
      ["Hoeveel zand onder kunstgras?", "<p>Adviezen lopen uiteen, maar 5 tot 10 cm is gangbaar. Zakt water bij jou slecht weg, dan is een dikkere laag of drainage vaak nodig. Belangrijk is vooral dat het zand vlak en goed verdicht is, want elke kuil zie je later terug in het gras. Kijk ook wat de leverancier van je kunstgras adviseert.</p>"],
    ],
    vragen: [
      ["Welk zand gebruik je onder tegels?", "Voor de vlakke laag direct onder de tegels gebruik je straatzand. Moet de grond eerst omhoog, dan gebruik je daaronder vulzand."],
      ["Hoeveel kuub zand heb ik nodig voor 20 m²?", "Met een laag van 5 cm is dat 1 kuub. Met 10 cm is het 2 kuub."],
      ["Kan ik tegels direct op zand leggen?", "Voor een terras of tuinpad op stevige grond kan dat vaak. Rijden er auto's overheen, dan is een laag granulaat eronder gangbaar."],
      ["Moet ik extra zand bestellen?", "Ja, een beetje. Door het verdichten wordt de laag dunner. Geef je maten door, dan denken we mee over de hoeveelheid."],
    ],
    ook: ["straatzand", "menggranulaat", "vulzand"],
  },
  {
    slug: "hoeveel-weegt-een-kuub", naam: "Hoeveel weegt een kuub?", over: "het gewicht van een kuub", beeld: "menggranulaat-0-31",
    title: "Hoeveel weegt een kuub zand, grond of puin? | WK",
    description: "Een kuub zand weegt ongeveer 1.500 kilo. Bekijk ook het gewicht van een kuub grond, granulaat, grind en beton, en reken kuub om naar ton.",
    kop: "Hoeveel weegt een kuub zand, grond of puin?",
    intro: "Een kuub los zand weegt ongeveer 1.500 kilo, dus 1,5 ton. Nat zand is zwaarder, tot zo'n 2.000 kilo. Teelaarde weegt ongeveer 1.600 kilo en menggranulaat ongeveer 1.800 kilo per kuub.",
    delen: [
      ["Gewicht per kuub", gewicht([
        ["Straatzand", kilo("straatzand")], ["Vulzand", kilo("vulzand")], ["Nat zand", "1.750 tot 2.000 kilo"], ["Teelaarde", kilo("teelaarde")],
        ["Menggranulaat", kilo("menggranulaat-0-31")], ["Asfaltgranulaat", kilo("asfaltgranulaat-0-31")], ["Grind", "1.500 tot 1.700 kilo"],
        ["Los betonpuin", "1.600 tot 1.900 kilo"], ["Massief beton", "2.400 kilo"], ["Water", "1.000 kilo"]]) +
        "<p>Voor zand, teelaarde en granulaat zijn dit de gewichten waar wij mee rekenen. De andere zijn gangbare gemiddelden. Het echte gewicht hangt af van vocht, korrel en hoe los het ligt. Andere leveranciers kunnen dus met iets andere getallen werken.</p>"],
      ["Van kuub naar ton", "<p>Doe het aantal kuub keer het gewicht per kuub in ton. Heb je 3 kuub zand, dan is dat 3 × 1,5 = 4,5 ton.</p><p>Andersom kan ook. Deel het aantal ton door het gewicht per kuub. Met 3 ton zand heb je 3 : 1,5 = 2 kuub.</p>"],
      ["Wat betekent dat voor de prijs?", `<p>Wij rekenen per ton, want een vrachtwagen wordt gewogen. Zo kun je de prijs per kuub schatten, zonder bezorging:</p><dl class="tarieven">${["straatzand", "vulzand", "teelaarde", "menggranulaat-0-31", "asfaltgranulaat-0-31"].map((id) => { const c = Math.round(mat(id).prijs * mat(id).dichtheid); return `<div><dt>${mat(id).naam}</dt><dd>${euro(c)}<small>${euro(incl(c))} incl. btw</small></dd></div>`; }).join("")}</dl><p class="klein">Per kuub, excl. btw. ${prijzen.voorbehoud}</p>`],
      ["Past het op een aanhanger?", "<p>Kijk altijd op het kentekenbewijs hoeveel je aanhanger mag laden. Bij veel kleine aanhangers is dat maar een paar honderd kilo. Een halve kuub zand is al ongeveer 750 kilo. Laten bezorgen is dan vaak veiliger en scheelt je veel rijden.</p>"],
    ],
    vragen: [
      ["Hoeveel weegt een halve kuub zand?", "Ongeveer 750 kilo."],
      ["Hoeveel ton is een kuub menggranulaat?", "Wij rekenen met ongeveer 1,8 ton per kuub. Los en droog materiaal kan lichter zijn."],
      ["Hoeveel kuub is een ton grond?", "Bij teelaarde van ongeveer 1,6 ton per kuub is een ton iets meer dan 0,6 kuub."],
      ["Waarom is nat zand zwaarder?", "Tussen de zandkorrels zit ruimte. Als het regent, vult die ruimte zich met water, en dat weegt mee."],
      ["Hoe weet ik wat ik precies betaal?", "We rekenen af op het gewicht van de weegbon. De som vooraf is een schatting."],
    ],
    ook: ["straatzand", "teelaarde", "puin-afvoeren"],
  },
];

const plaatsen = [
  {
    slug: "horst-aan-de-maas", gemeente: "Horst aan de Maas", beeld: "scania-werf-800",
    title: "Zand, grond en container in Horst aan de Maas | WK",
    description: "Zand, teelaarde of granulaat laten bezorgen in Horst, Sevenum, Grubbenvorst en de andere dorpen. Ook puin afvoeren en containers. Bekijk de prijzen.",
    kop: "Zand, grond en containers in Horst aan de Maas",
    intro: `WK is het bedrijf van Wyatt Klok uit Swolgen, in de gemeente Horst aan de Maas. We bezorgen er zand, grond en granulaat, halen puin en grond op en verhuren containers. Transport kost ${RIT} per aanvraag.`,
    kernen: ["America", "Broekhuizen", "Broekhuizenvorst", "Evertsoord", "Griendtsveen", "Grubbenvorst", "Hegelsom", "Horst", "Kronenberg", "Lottum", "Meerlo", "Melderslo", "Meterik", "Sevenum", "Swolgen", "Tienray"],
    delen: [
      ["Opslagcontainer in Horst", `<p>Een <a href="/opslagcontainer-huren/">opslagcontainer van 10ft of 20ft</a> kun je hier ook huren. Huur je 3 maanden of langer, dan brengen en halen we hem gratis binnen ${gratisBinnen}. Een kwartaal kost ${euro(ft10.kwartaal)} voor de 10ft en ${euro(ft20.kwartaal)} voor de 20ft, excl. btw.</p>`],
      ["Voorbeeld: tuin aanvullen met teelaarde", levering("teelaarde", 6, 5, 15)],
      ["Direct contact met Wyatt", "<p>Je belt of appt met Wyatt zelf. Vertel wat je nodig hebt en waar het moet komen. Een foto van de plek helpt om te zien of we er goed bij kunnen.</p>"],
    ],
    vragen: [
      ["Leveren jullie ook in de kleinere dorpen?", "Ja. We rijden in de hele gemeente, van Griendtsveen tot Broekhuizen. Binnen Noord-Limburg geldt overal hetzelfde transporttarief."],
      ["Kan ik zand en een afvalcontainer tegelijk aanvragen?", "Ja. Zet allebei in je aanvraag, dan stemmen we de planning op elkaar af."],
    ],
  },
  {
    slug: "venray", gemeente: "Venray", beeld: "scania-overslag-800",
    title: "Zand, grond en container huren in Venray | WK",
    description: "Straatzand, teelaarde of menggranulaat laten bezorgen in Venray en de dorpen eromheen. Ook grond en puin afvoeren. Vooraf een duidelijke prijs.",
    kop: "Zand, grond en containers in Venray",
    intro: `Ook in Venray en de kerkdorpen bezorgen we straatzand, vulzand, teelaarde en granulaat. We nemen grond en puin mee terug en verhuren afvalcontainers. Transport kost ${RIT} per aanvraag.`,
    kernen: ["Blitterswijck", "Castenray", "Geijsteren", "Heide", "Leunen", "Merselo", "Oirlo", "Oostrum", "Smakt", "Venray", "Veulen", "Vredepeel", "Wanssum", "Ysselsteyn"],
    delen: [
      ["Oude tegels weg, nieuw zand terug", `<p>Vervang je een terras of oprit? Dan halen we de oude tegels op en brengen we meteen nieuw zand. Het transport kost dan samen ${SAMEN}. Houd de tegels apart van grond en hout, dan geldt het lagere tarief voor schoon puin.</p>`],
      ["Voorbeeld: straatzand voor een oprit", levering("straatzand", 8, 4, 5)],
      ["Kleine hoeveelheid?", "<p>Heb je maar een paar emmers of kruiwagens puin, kijk dan ook naar het milieustation van de gemeente Venray. Is het meer, dan halen wij het op of zetten we een container neer.</p>"],
    ],
    vragen: [
      ["Wat kost zand bezorgen in Venray?", `Straatzand kost ${perTon("straatzand")}. Bezorgen kost ${RIT} per aanvraag.`],
      ["Welke containers kan ik in Venray huren?", `Afvalcontainers van 12, 26 en 40 kuub voor ${euro(prijzen.afvalcontainer)} excl. btw inclusief transport. De verwerking komt erbij. Er zijn ook opslagcontainers van 10ft en 20ft.`],
    ],
  },
  {
    slug: "venlo", gemeente: "Venlo", beeld: "volvo-graafmachine-800",
    title: "Container huren, puin en zand in Venlo | WK",
    description: "Afvalcontainer huren in Venlo, Blerick of Tegelen, puin en grond laten afvoeren of zand laten bezorgen. Bekijk de prijzen en vraag direct aan.",
    kop: "Containers, puin en zand in Venlo",
    intro: `In Venlo, Blerick, Tegelen en omgeving verhuren we afvalcontainers voor ${euro(prijzen.afvalcontainer)} excl. btw inclusief transport, plus verwerking. We halen ook puin en grond op en bezorgen zand en granulaat.`,
    kernen: ["Arcen", "Belfeld", "Blerick", "Boekend", "Hout-Blerick", "Lomm", "Steyl", "Tegelen", "Velden", "Venlo"],
    delen: [
      ["Verbouwen in de stad", "<p>In een straat met weinig ruimte is de plek vaak de grootste puzzel. Stuur daarom een foto van je straat of oprit. Kan de container niet op eigen terrein? Dan regelen wij de afzetting. Check bij de gemeente Venlo of je iets moet aanvragen voor het plaatsen.</p>"],
      ["Voorbeeld: container met verbouwingsafval", `<p>Stel, je vult een container met 2 ton gemengd bouwafval dat grotendeels te recyclen is.</p>${som([["Container met transport", prijzen.afvalcontainer], ["Verwerking bouwafval, 2 ton", 2 * inname("Bouw- en sloopafval — 70% recyclebaar, 30% niet recyclebaar")]])}<p>Je ziet dat gemengd afval duurder is dan schoon puin. Apart houden loont dus.</p>`],
      ["Zand of grond nodig?", "<p>Voor je tuin of bestrating bezorgen we los gestort <a href=\"/straatzand/\">straatzand</a>, <a href=\"/vulzand/\">vulzand</a> en <a href=\"/teelaarde/\">teelaarde</a>. Vertel waar we kunnen lossen.</p>"],
    ],
    vragen: [
      ["Wat kost puin afvoeren in Venlo?", `Schoon gemengd puin kost ${euro(inname("Gemengd schoon puin < 50 × 50 × 50 cm"))} per ton excl. btw. Ophalen kost ${RIT} per aanvraag.`],
      ["Kan de container op straat staan?", "Vaak wel, maar check de regels bij de gemeente Venlo. Wij zorgen voor de afzetting."],
    ],
  },
  {
    slug: "peel-en-maas", gemeente: "Peel en Maas", beeld: "scania-graafmachine-800",
    title: "Zand, granulaat en container in Peel en Maas | WK",
    description: "Menggranulaat, zand of teelaarde bezorgd in Panningen, Maasbree, Baarlo en omgeving. Ook grond en puin afvoeren en containers huren.",
    kop: "Zand, granulaat en containers in Peel en Maas",
    intro: `Voor een erf, oprit of tuin in Peel en Maas bezorgen we granulaat, zand en teelaarde. We halen ook grond en puin op en verhuren containers. Transport kost ${RIT} per aanvraag.`,
    kernen: ["Baarlo", "Beringe", "Egchel", "Grashoek", "Helden", "Kessel", "Kessel-Eik", "Koningslust", "Maasbree", "Meijel", "Panningen"],
    delen: [
      ["Een stevige laag voor erf of oprit", `<p>Voor de fundering kun je kiezen uit <a href="/menggranulaat/">menggranulaat</a> 0/16,5 en 0/31,5. Voor sommige paden en erven kan ook <a href="/asfaltgranulaat/">asfaltgranulaat</a> passen. Dat hangt af van de plek. Vertel hoe zwaar het verkeer is dat eroverheen gaat, dan denken we mee.</p>`],
      ["Voorbeeld: fundering voor een stuk erf", levering("menggranulaat-0-31", 8, 5, 20)],
      ["Vaker wat nodig?", "<p>Heb je als stratenmaker, hovenier of boer regelmatig zand of granulaat nodig? Dan maken we passende prijsafspraken. We kijken naar de hoeveelheden en naar ritten die we kunnen combineren.</p>"],
    ],
    vragen: [
      ["Leveren jullie in heel Peel en Maas?", "Ja, we rijden in heel Noord-Limburg en dus ook in Panningen, Helden, Maasbree, Baarlo, Kessel en Meijel."],
      ["Komen jullie met meerdere vrachten?", "Dat kan. Zijn er meer ritten nodig, dan spreken we de transportprijs vooraf af."],
    ],
  },
];

/** Omschrijving van de foto bovenaan, voor wie hem niet kan zien. */
const alt = { opslagcontainer: "Grijze 20ft opslagcontainer", straatzand: "Straatzand", vulzand: "Vulzand", teelaarde: "Teelaarde", "menggranulaat-0-31": "Menggranulaat", "asfaltgranulaat-0-31": "Asfaltgranulaat" };

export default [
  ...producten.map((p) => ({ ...p, soort: "product", url: `/${p.slug}/`, prijs: p.materiaal ? mat(p.materiaal).prijs : null })),
  ...plaatsen.map((p) => ({ ...p, soort: "plaats", naam: p.gemeente, url: `/werkgebied/${p.slug}/`, ook: [] })),
  ...gidsen.map((p) => ({ ...p, soort: "gids", url: `/uitleg/${p.slug}/` })),
].map((p) => ({ ...p, alt: alt[p.beeld] ?? "Rode vrachtwagen van WK Grondstoffen & Transport" }));
