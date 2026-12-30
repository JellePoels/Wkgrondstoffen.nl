import test from "node:test";
import assert from "node:assert/strict";
import "../src/assets/js/rekenen.js";
import prijzen from "../src/_data/prijzen.js";
import { readFileSync } from "node:fs";

const { WK } = globalThis;
const info = JSON.parse(readFileSync(new URL("../src/_data/info.json", import.meta.url)));
const regel = (artikel, rest = {}) => {
  const r = { artikel, keuze: WK.keuze(prijzen, artikel, rest.soort), eenheid: "ton", aantal: 1, ...rest };
  return { ...r, prijs: WK.regelPrijs(r) };
};
const totaal = (regels, gebied = "local") => WK.totaal(prijzen, regels, gebied);

test("kuub zand wordt omgerekend naar ton, plus transport en btw", () => {
  const t = totaal([regel("Straatzand", { eenheid: "m3", aantal: 2 })]);
  assert.equal(t.artikelen.net, 4500); // 2 m³ × 1,5 ton × €15
  assert.equal(t.net, 12000);
  assert.equal(t.gross, 14520);
});

test("aanvoer en afvoer samen is één gecombineerd tarief", () => {
  const t = totaal([regel("Vulzand"), regel("Puin & betonpuin", { soort: "Gemengd schoon puin < 50 × 50 × 50 cm" })]);
  assert.equal(t.transport.net, 9500);
});

test("afvalcontainer is inclusief afvoertransport, extra aanvoer niet", () => {
  assert.equal(totaal([regel(WK.CONTAINER)]).net, 13000);
  assert.equal(totaal([regel(WK.CONTAINER), regel("Vulzand")]).transport.net, 7500);
});

test("buiten Noord-Limburg is transport op aanvraag", () => {
  const t = totaal([regel("Vulzand")], "outside");
  assert.equal(t.transport.opAanvraag, true);
  assert.equal(t.net, 950);
});

test("onbekende hoeveelheid of ontbrekend gewicht geeft geen prijs", () => {
  assert.equal(regel("Vulzand", { onbekend: true }).prijs, null);
  assert.equal(regel("Groen- & houtafval", { soort: "A/B-hout", eenheid: "m3", gewicht: NaN }).prijs, null);
});

test("kuubcalculator", () => {
  assert.equal(WK.kuub(5, 4, 10), 2);
  assert.equal(WK.kuub(5, 0, 10), null);
});

test("elk artikel met een prijs heeft een uitleg", () => {
  for (const m of prijzen.materialen) assert.ok(info.materiaal[m.naam], m.naam);
  for (const g of prijzen.afval) for (const s of g.soorten) assert.ok(info.afval[s.naam], s.naam);
});
