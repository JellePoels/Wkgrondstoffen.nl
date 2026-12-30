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

  return {
    dir: { input: "src", output: "_site" },
    htmlTemplateEngine: "njk",
    templateFormats: ["njk"],
  };
}
