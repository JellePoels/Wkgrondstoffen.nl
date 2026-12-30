/** Eleventy is alleen een buildstap: layouts en gegevens worden platte HTML. */
export default function (cfg) {
  cfg.addPassthroughCopy({ "src/assets": "assets" });
  cfg.addPassthroughCopy({ public: "." });

  cfg.addShortcode("year", () => `${new Date().getFullYear()}`);
  cfg.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  cfg.addFilter("absoluteUrl", (pad, basis) => basis.replace(/\/$/, "") + pad);
  cfg.addFilter("json", (o) => JSON.stringify(o).replace(/</g, "\\u003c"));

  /** Bedragen staan overal in centen; btw wordt berekend, nooit overgetypt. */
  const euro = (centen) =>
    "€" + (centen / 100).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  cfg.addFilter("euro", euro);
  cfg.addFilter("euroKort", (c) => (c % 100 ? euro(c) : "€" + c / 100));
  cfg.addFilter("inclBtw", (c) => c + Math.round(c * 0.21));

  /** Gestructureerde gegevens; alleen feiten die ook zichtbaar op de pagina staan. */
  cfg.addFilter("landingSchema", (p, site) => {
    const bedrijf = { "@id": `${site.url}/#bedrijf` };
    const plaats = p.soort === "plaats";
    const gids = p.soort === "gids";
    const ouder = plaats ? ["Werkgebied", "/werkgebied/"] : gids ? ["Uitleg", "/uitleg/"] : ["Diensten", "/diensten/"];
    const kruimels = [["Home", "/"], ouder, [p.naam, p.url]];
    const graaf = [
      { "@type": "BreadcrumbList", itemListElement: kruimels.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + u })) },
      { "@type": "FAQPage", mainEntity: p.vragen.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ];
    if (p.materiaal) graaf.push({
      "@type": "Product", name: p.aanvraag, description: p.description, image: `${site.url}/assets/images/${p.beeld}.webp`,
      offers: {
        "@type": "Offer", url: site.url + p.url, price: (p.prijs / 100).toFixed(2), priceCurrency: "EUR", seller: bedrijf,
        priceSpecification: { "@type": "UnitPriceSpecification", price: (p.prijs / 100).toFixed(2), priceCurrency: "EUR", unitText: "ton", valueAddedTaxIncluded: false },
      },
    });
    else if (gids) graaf.push({ "@type": "Article", headline: p.kop, description: p.description, image: `${site.url}/assets/images/${p.beeld}.webp`, author: bedrijf, publisher: bedrijf, mainEntityOfPage: site.url + p.url });
    else graaf.push({ "@type": "Service", name: p.kop, description: p.description, provider: bedrijf, areaServed: plaats ? `Gemeente ${p.gemeente}` : "Noord-Limburg" });
    return { "@context": "https://schema.org", "@graph": graaf };
  });

  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
    templateFormats: ["njk"],
  };
}
