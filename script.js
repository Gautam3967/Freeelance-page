// Filters the sample work by format (matches data-filter to data-type)
const buttons = document.querySelectorAll("[data-filter]");
const items = document.querySelectorAll("[data-type]");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    buttons.forEach((b) => b.setAttribute("aria-pressed", b === button));
    items.forEach((item) => {
      item.hidden = filter !== "all" && item.dataset.type !== filter;
    });
  });
});
