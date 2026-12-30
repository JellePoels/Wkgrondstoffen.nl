import { readFileSync } from "node:fs";
const info = JSON.parse(readFileSync(new URL("./info.json", import.meta.url)));
/** Eerste zin uitleg per artikel, als hulptekst in het aanvraagformulier. */
export default Object.fromEntries(
  Object.values(info).flatMap((groep) => Object.entries(groep).map(([naam, blokken]) => [naam, blokken[0][1]])),
);
