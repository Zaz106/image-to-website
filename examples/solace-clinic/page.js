/* Solace page behaviour that behaviours.js doesn't cover: the services accordion.
 * One row open at a time; opens on click/Enter/Space (not hover: rows growing under the cursor jump). */
(() => {
  document.querySelectorAll("[data-accordion]").forEach((acc) => {
    const rows = [...acc.querySelectorAll(".svcRow")];
    const open = (row) => rows.forEach((r) => {
      const on = r === row;
      r.classList.toggle("isOpen", on);
      r.querySelector("button[aria-expanded]").setAttribute("aria-expanded", String(on));
    });
    rows.forEach((row) => {
      row.querySelector("button[aria-expanded]").addEventListener("click", () => open(row));
    });
  });
})();
