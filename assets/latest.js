"use strict";
(async () => {
  const tile = document.getElementById("latest");
  try {
    const response = await fetch("/stfc/logbook/posts.json", {cache: "no-cache"});
    if (!response.ok) return;
    const entries = await response.json();
    if (!Array.isArray(entries)) return;
    const latest = entries.filter(p => p && typeof p.slug === "string" && /^[a-z0-9-]+$/.test(p.slug) && typeof p.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.date) && typeof p.title === "string" && p.title.trim() && typeof p.summary === "string")
      .sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))[0];
    if (!latest) return;
    tile.href = "/stfc/logbook/posts/" + latest.slug + ".html";
    const date = document.getElementById("latest-date");
    date.dateTime = latest.date;
    date.textContent = latest.date.split("-").reverse().join(".");
    document.getElementById("latest-title").textContent = latest.title;
    document.getElementById("latest-summary").textContent = latest.summary;
    tile.hidden = false;
  } catch {
    // The permanent logbook link remains available when the preview cannot load.
  }
})();
