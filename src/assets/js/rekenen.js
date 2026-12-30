/*
 * Rekenregels voor de prijsindicatie, 1-op-1 van de oude site overgenomen.
 * Bedragen in centen, exclusief btw. Geen DOM hier: tests/ controleert dit.
 */
globalThis.WK = (() => {
  const CONTAINER = "Afvalcontainer huren";
  const OPSLAG = { "20ft opslagcontainer huren": "ft20", "10ft opslagcontainer huren": "ft10" };

  const metBtw = (net) => {
    const vat = Math.round(net * 0.21);
    return { net, vat, gross: net + vat };
  };

  function bereken(prijs, aantal) {
    if (!Number.isFinite(prijs) || !Number.isFinite(aantal) || prijs < 0 || aantal <= 0 || aantal > 10000) return null;
    return metBtw(Math.round(prijs * aantal));
  }

  /** Zoekt bij een artikel (en afvalsoort) de prijs op. */
  function keuze(prijzen, artikel, soort) {
    if (artikel === CONTAINER) return { type: "container", naam: artikel, prijs: prijzen.afvalcontainer };
    const materiaal = prijzen.materialen.find((m) => m.naam === artikel);
    if (materiaal) return { type: "materiaal", ...materiaal };
    const afval = prijzen.afval.find((g) => g.naam === artikel)?.soorten.find((s) => s.naam === soort);
    return afval ? { type: "afval", ...afval } : null;
  }

  /** regel: { keuze, aantal, eenheid: "m3"|"ton", onbekend, gewicht } */
  function regelPrijs({ keuze: k, aantal, eenheid, onbekend, gewicht }) {
    if (k?.type === "container") return bereken(k.prijs, 1);
    if (!k || onbekend) return null;
    if (k.type === "afval") return bereken(k.prijs, eenheid === "ton" ? aantal : gewicht);
    return bereken(k.prijs, eenheid === "m3" ? aantal * k.dichtheid : aantal);
  }

  /** Eén keer per aanvraag; bij een afvalcontainer zit het afvoertransport erin. */
  function transport(prijzen, regels, gebied) {
    const container = regels.some((r) => r.artikel === CONTAINER);
    const aanvoer = regels.some((r) => r.keuze?.type === "materiaal");
    const afvoer = regels.some((r) => r.keuze?.type === "afval") && !container;
    if ((aanvoer || afvoer) && gebied !== "local") {
      return {
        ...metBtw(0), opAanvraag: true,
        label: gebied === "outside" ? "Transport buiten Noord-Limburg" : "Transport (kies je werkgebied)",
      };
    }
    const net = aanvoer && afvoer ? prijzen.transport.gecombineerd : aanvoer || afvoer ? prijzen.transport.enkel : 0;
    const label = aanvoer && afvoer ? "Transport aanvoer + afvoer"
      : aanvoer ? "Transport aanvoer"
      : afvoer ? "Transport afvoer"
      : container ? "Containertransport inbegrepen" : "Geen transport berekend";
    return { ...metBtw(net), label, opAanvraag: false };
  }

  function totaal(prijzen, regels, gebied) {
    const t = transport(prijzen, regels, gebied);
    const som = { net: 0, vat: 0, gross: 0 };
    for (const r of regels) if (r.prijs) for (const k in som) som[k] += r.prijs[k];
    return { artikelen: som, transport: t, net: som.net + t.net, vat: som.vat + t.vat, gross: som.gross + t.gross };
  }

  /** Lengte en breedte in meter, dikte in cm. */
  function kuub(lengte, breedte, dikte) {
    return [lengte, breedte, dikte].every((v) => Number.isFinite(v) && v > 0) ? (lengte * breedte * dikte) / 100 : null;
  }

  return { CONTAINER, OPSLAG, bereken, keuze, regelPrijs, transport, totaal, kuub };
})();
