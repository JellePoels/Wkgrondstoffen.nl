/* Geeft de knop hetzelfde bericht mee, voor als WhatsApp niet vanzelf opende. */
try {
  const link = sessionStorage.getItem("wk-aanvraag");
  if (link?.startsWith("https://wa.me/")) document.getElementById("opnieuw").href = link;
} catch { /* opslag uitgeschakeld: de knop opent dan een leeg bericht */ }
