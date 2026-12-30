/* Kuubcalculator op /diensten/aanvoer/. Geeft de uitkomst door aan /aanvragen/. */
(() => {
  const form = document.getElementById("kuub");
  const uit = document.getElementById("kuub-uitkomst");
  const veld = (naam) => form.elements[naam];
  const waarde = () => WK.kuub(veld("lengte").valueAsNumber, veld("breedte").valueAsNumber, veld("dikte").valueAsNumber);

  form.addEventListener("input", () => {
    const v = waarde();
    uit.textContent = v === null ? "Vul de drie afmetingen in."
      : v > 10000 ? "Deze hoeveelheid is te groot voor de calculator. Neem contact op."
      : `${v.toLocaleString("nl-NL", { maximumFractionDigits: 3 })} m³ nodig`;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = waarde();
    if (v === null || v > 10000) return;
    const q = new URLSearchParams({
      artikel: veld("materiaal").value,
      // Eerst op 6 decimalen: anders maakt 7 × 0,1 door afrondingsruis 0,71 van 0,70.
      m3: (Math.ceil(Number((v * 100).toFixed(6))) / 100).toFixed(2),
      opmerking: `Afmetingen: ${veld("lengte").value} m × ${veld("breedte").value} m × ${veld("dikte").value} cm. Volume zonder verdichtingsmarge; naar boven afgerond op 0,01 m³.`,
    });
    const link = document.createElement("a");
    link.href = `/aanvragen/?${q}`;
    document.body.append(link);
    link.click();
  });
})();
