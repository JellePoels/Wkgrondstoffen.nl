/*
 * Aanvraagformulier: rekent een prijsindicatie uit en opent WhatsApp met een
 * ingevulde aanvraag. Er wordt niets opgeslagen of naar een server gestuurd.
 */
(() => {
  const { prijzen, uitleg, whatsapp } = JSON.parse(document.getElementById("gegevens").textContent);
  const $ = (id) => document.getElementById(id);
  const form = $("aanvraag");
  const lijst = $("regels");
  const euro = (c) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(c / 100);
  const getal = (n) => n.toLocaleString("nl-NL");
  const in_ = (rij, naam) => rij.querySelector(`[data-veld="${naam}"]`);
  const toon = (rij, naam, aan) => {
    const blok = rij.querySelector(`[data-blok="${naam}"]`);
    blok.hidden = !aan;
    // Verborgen velden tellen niet mee voor de controle van de browser.
    blok.querySelectorAll("input, select").forEach((v) => (v.disabled = !aan));
  };
  const groep = (artikel) => prijzen.afval.find((g) => g.naam === artikel);
  const soortNaam = (artikel) =>
    prijzen.materialen.some((m) => m.naam === artikel) ? "AANVOER"
      : groep(artikel) ? "AFVOER"
      : artikel.includes("container huren") ? "VERHUUR" : "OVERIG";

  function lees(rij) {
    const artikel = in_(rij, "artikel").value;
    const r = {
      artikel,
      keuze: WK.keuze(prijzen, artikel, in_(rij, "soort").value),
      aantal: in_(rij, "aantal").valueAsNumber,
      eenheid: in_(rij, "eenheid").value,
      onbekend: in_(rij, "onbekend").checked,
      gewicht: in_(rij, "gewicht").valueAsNumber,
      containersoort: prijzen.containerSoorten.find((s) => s.id === in_(rij, "containersoort").value),
      maat: in_(rij, "maat").value,
      plek: in_(rij, "plek").value,
      opmerking: in_(rij, "opmerking").value.trim(),
    };
    r.prijs = WK.regelPrijs(r);
    return r;
  }

  function regelTekst(r) {
    if (!r.artikel) return "";
    if (r.keuze?.type === "container") return `${euro(r.prijs.net)} excl. btw per container, inclusief transport. Afvalverwerking komt erbij, volgens weegbon. Vermeld de huurduur bij de opmerking.`;
    const huur = prijzen.opslag[WK.OPSLAG[r.artikel]];
    if (huur) return `Huur: ${euro(huur.week)} per week, ${euro(huur.vier)} per 4 weken of ${euro(huur.kwartaal)} per kwartaal, excl. btw. Vul je huurduur in bij de opmerking.`;
    if (!r.keuze) return "Prijs op aanvraag.";
    if (!r.prijs) return `${euro(r.keuze.prijs)} per ton excl. btw.`;
    const ton = r.keuze.type === "afval" ? (r.eenheid === "ton" ? r.aantal : r.gewicht) : r.eenheid === "m3" ? r.aantal * r.keuze.dichtheid : null;
    return `Ongeveer ${euro(r.prijs.net)} excl. btw${ton ? `, op basis van circa ${getal(ton)} ton` : ""}.`;
  }

  function teken() {
    const rijen = [...lijst.children];
    rijen.forEach((rij, i) => {
      const r = lees(rij);
      rij.querySelector("legend").textContent = `Artikel ${i + 1}`;
      const weg = rij.querySelector("[data-weg]");
      weg.hidden = rijen.length === 1;
      weg.setAttribute("aria-label", `Artikel ${i + 1} verwijderen`);
      const metAantal = Boolean(groep(r.artikel)) || r.keuze?.type === "materiaal";
      toon(rij, "aantal", metAantal);
      in_(rij, "aantal").disabled = !metAantal || r.onbekend;
      in_(rij, "aantal").required = metAantal && !r.onbekend;
      toon(rij, "gewicht", r.keuze?.type === "afval" && r.eenheid === "m3" && !r.onbekend);
      rij.querySelector("[data-uitleg]").textContent = uitleg[r.keuze?.naam ?? r.artikel] ?? "";
      rij.querySelector("[data-prijs]").textContent = regelTekst(r);
      rij.querySelector("[data-straat]").hidden = r.plek !== "Op straat";
    });

    const gekozen = rijen.map(lees).filter((r) => r.artikel);
    const t = WK.totaal(prijzen, gekozen, $("gebied").value);
    const open = gekozen.filter((r) => !r.prijs).length;
    $("som").hidden = !gekozen.length;
    $("som-leeg").hidden = Boolean(gekozen.length);
    if (!gekozen.length) return;
    $("som-artikelen").textContent = euro(t.artikelen.net);
    $("som-transport-label").textContent = t.transport.label;
    $("som-transport").textContent = t.transport.opAanvraag ? "Op aanvraag" : euro(t.transport.net);
    $("som-btw").textContent = euro(t.vat);
    $("som-totaal").textContent = euro(t.gross);
    $("som-let-op").textContent = [
      t.transport.opAanvraag && "Transport zit nog niet in dit bedrag.",
      open && `${open === 1 ? "Eén artikel zit" : `${open} artikelen zitten`} nog niet in dit bedrag; die prijs is op aanvraag.`,
    ].filter(Boolean).join(" ");
  }

  function kiesArtikel(rij) {
    const artikel = in_(rij, "artikel").value;
    const g = groep(artikel);
    in_(rij, "soort").replaceChildren(...(g?.soorten ?? []).map((s) => new Option(s.naam, s.naam)));
    toon(rij, "soort", Boolean(g));
    toon(rij, "container", artikel === WK.CONTAINER);
    in_(rij, "aantal").value = "";
    in_(rij, "gewicht").value = "";
    in_(rij, "onbekend").checked = false;
    in_(rij, "eenheid").value = g ? "ton" : "m3";
    kiesContainersoort(rij);
  }

  function kiesContainersoort(rij) {
    const maten = prijzen.containerSoorten.find((s) => s.id === in_(rij, "containersoort").value)?.maten ?? [];
    const opties = maten.map((m) => new Option(m, m));
    if (maten.length !== 1) opties.unshift(new Option(maten.length ? "Kies een formaat" : "Kies eerst een afvalsoort", ""));
    in_(rij, "maat").replaceChildren(...opties);
  }

  function voegToe() {
    const rij = $("regel").content.firstElementChild.cloneNode(true);
    lijst.append(rij);
    rij.addEventListener("input", (e) => {
      if (e.target.dataset.veld === "artikel") kiesArtikel(rij);
      if (e.target.dataset.veld === "containersoort") kiesContainersoort(rij);
      teken();
    });
    rij.querySelector("[data-weg]").addEventListener("click", () => {
      rij.remove();
      teken();
      $("toevoegen").focus();
    });
    kiesArtikel(rij);
    return rij;
  }

  function bericht() {
    const v = (id) => $(id).value.trim();
    const rijen = [...lijst.children].map(lees);
    const t = WK.totaal(prijzen, rijen, $("gebied").value);
    const uit = ["Hallo Wyatt, hierbij mijn aanvraag:", `Naam: ${v("naam")}`];
    if (v("bedrijf")) uit.push(`Bedrijf: ${v("bedrijf")}`);
    uit.push(`Werkgebied: ${$("gebied").selectedOptions[0].textContent}`, "");
    rijen.forEach((r, i) => {
      uit.push(`${i + 1}. ${soortNaam(r.artikel)}: ${r.artikel}`);
      if (r.keuze?.type === "container") {
        uit.push("1 afvalcontainer, inclusief transport", `Afvalsoort: ${r.containersoort?.naam}`, `Formaat: ${r.maat}`, `Plaatsing: ${r.plek}`);
        if (r.plek === "Op straat") uit.push("Afzetting wordt verzorgd door WK.");
      } else if (r.keuze) {
        if (r.keuze.naam !== r.artikel) uit.push(`Afvalsoort: ${r.keuze.naam}`);
        uit.push(r.onbekend ? "Hoeveelheid: nog onbekend" : `Hoeveelheid: ${getal(r.aantal)} ${r.eenheid === "m3" ? "m³" : "ton"}`);
      }
      if (r.prijs) uit.push(`Prijsindicatie: ${euro(r.prijs.net)} excl. btw / ${euro(r.prijs.gross)} incl. btw`);
      else if (r.keuze?.type === "afval") uit.push(`Inname: ${euro(r.keuze.prijs)} per ton excl. btw, nog niet inbegrepen.`);
      else uit.push("Prijs op aanvraag");
      if (r.prijs && r.keuze.type === "materiaal" && r.eenheid === "m3") uit.push(`Indicatieve omrekening: ${getal(r.keuze.dichtheid)} ton/m³`);
      if (r.prijs && r.keuze.type === "afval" && r.eenheid === "m3") uit.push(`Geschat gewicht: ${getal(r.gewicht)} ton`);
      if (r.opmerking) uit.push(`Opmerking: ${r.opmerking}`);
      uit.push("");
    });
    uit.push(
      `Artikelen excl. btw: ${euro(t.artikelen.net)}`,
      `${t.transport.label}: ${t.transport.opAanvraag ? "op aanvraag (niet inbegrepen)" : `${euro(t.transport.net)} excl. btw`}`,
      `Subtotaal excl. btw: ${euro(t.net)}`,
      `Btw: ${euro(t.vat)}`,
      `Prijsindicatie incl. btw: ${euro(t.gross)}`,
    );
    if (rijen.some((r) => !r.prijs)) uit.push("Gedeeltelijke prijs: niet alle artikelen zijn inbegrepen.");
    uit.push("Definitieve afrekening volgens weegbon.", "Voorwaarden: https://www.wkgrondstoffen.nl/algemene-voorwaarden/", "");
    if (v("toelichting")) uit.push(`Toelichting: ${v("toelichting")}`);
    uit.push(
      `Plaats: ${v("plaats")}`,
      `Straat en huisnummer: ${v("straat")} ${v("huisnummer")}`,
      `Gewenste datum: ${v("datum").split("-").reverse().join("-")}`,
      `Gewenst dagdeel: ${v("dagdeel")}`,
      "",
      "Kun je de aanvraag en planning bevestigen?",
    );
    return uit.join("\n");
  }

  $("toevoegen").addEventListener("click", () => {
    const rij = voegToe();
    teken();
    in_(rij, "artikel").focus();
  });
  $("gebied").addEventListener("change", teken);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const link = `${whatsapp}?text=${encodeURIComponent(bericht())}`;
    window.open(link, "_blank", "noopener,noreferrer");
    // Alleen in dit tabblad, voor de knop "nog eens openen" op de volgende pagina.
    try { sessionStorage.setItem("wk-aanvraag", link); } catch { /* mag ontbreken */ }
    location.assign("/aanvraag-klaar/");
  });

  const nu = new Date();
  $("datum").min = [nu.getFullYear(), nu.getMonth() + 1, nu.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

  // Knoppen elders op de site geven het artikel mee, bijv. ?artikel=Vulzand&m3=2.50
  // (data-vraag wordt alleen gevuld door de losse voorbeeldversie).
  const q = new URLSearchParams(document.documentElement.dataset.vraag ?? location.search);
  const eerste = voegToe();
  const artikel = q.get("artikel");
  if (artikel && [...in_(eerste, "artikel").options].some((o) => o.value === artikel)) {
    in_(eerste, "artikel").value = artikel;
    kiesArtikel(eerste);
    if (q.get("soort") && groep(artikel)) in_(eerste, "soort").value = q.get("soort");
    if (Number(q.get("m3")) > 0) in_(eerste, "aantal").value = q.get("m3");
    in_(eerste, "opmerking").value = (q.get("opmerking") ?? "").slice(0, 300);
  }
  form.hidden = false;
  teken();
})();
