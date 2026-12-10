(() => {
  const sidebar = document.querySelector(".main-sidebar");
  const toggle = document.querySelector(".main-header [data-widget='pushmenu']");
  if (!sidebar || !toggle) return;

  const mobile = window.matchMedia("(max-width: 991.98px)");
  const isExpanded = () => mobile.matches
    ? document.body.classList.contains("sidebar-open")
    : !document.body.classList.contains("sidebar-collapse");
  const updateToggle = () => toggle.setAttribute("aria-expanded", String(isExpanded()));

  toggle.setAttribute("aria-label", "Toggle navigation");
  updateToggle();
  new MutationObserver(updateToggle).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"]
  });
  mobile.addEventListener("change", updateToggle);

  sidebar.querySelectorAll(".nav-sidebar .nav-link").forEach((link) => {
    const label = link.querySelector("p")?.textContent.trim();
    if (label) {
      link.title = label;
      link.setAttribute("aria-label", label);
    }
  });

  sidebar.addEventListener("click", (event) => {
    const link = event.target.closest(".nav-sidebar .nav-link");
    if (!link) return;
    if (!mobile.matches && !isExpanded() && link.matches(".has-treeview > .nav-link")) {
      event.preventDefault();
      event.stopPropagation();
      toggle.click();
      if (!link.parentElement.classList.contains("menu-open")) link.click();
    } else if (mobile.matches && isExpanded() && link.matches("[data-toggle='tab']")) {
      toggle.click();
    }
  });
})();
