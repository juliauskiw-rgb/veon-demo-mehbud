// Small progressive enhancements: menu closing, guide filter, active nav item, mobile call bar.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile menu (<details>): close after choosing an anchor or on Escape.
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  });
  menu.addEventListener("toggle", () => document.documentElement.classList.toggle("menu-open", menu.open));
}

// Guide filter: buttons are hidden without JS, then the full list stays visible.
const tabs = document.querySelector<HTMLElement>("[data-tabs]");
const index = document.querySelector<HTMLElement>("[data-index]");
if (tabs && index) {
  tabs.hidden = false;
  const rows = Array.from(index.querySelectorAll<HTMLElement>("[data-dir]"));
  tabs.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-filter]");
    if (!btn) return;
    const key = btn.dataset.filter;
    tabs.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const apply = () => {
      rows.forEach((r) => { r.hidden = key !== "all" && r.dataset.dir !== key; });
      index.classList.remove("is-switching");
    };
    if (reduce) { apply(); return; }
    index.classList.add("is-switching");
    window.setTimeout(apply, 180);
  });
}

// Plate click: mark the chosen band so its title underline draws in.
document.querySelectorAll<HTMLAnchorElement>("[data-plate]").forEach((p) => {
  p.addEventListener("click", () => {
    const id = p.getAttribute("href")?.slice(1);
    document.querySelectorAll(".band.is-chosen").forEach((b) => b.classList.remove("is-chosen"));
    if (id) document.getElementById(id)?.classList.add("is-chosen");
  });
});

if ("IntersectionObserver" in window) {
  // Active nav item while scrolling.
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
  const map = new Map(links.map((a) => [a.getAttribute("href")!.slice(1), a]));
  const navIo = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      links.forEach((a) => a.removeAttribute("aria-current"));
      map.get(en.target.id)?.setAttribute("aria-current", "true");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_a, id) => { const s = document.getElementById(id); if (s) navIo.observe(s); });

  // Mobile call bar: hidden while the first screen is on view (it has its own actions).
  const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");
  const hero = document.getElementById("hero");
  if (bar && hero) {
    bar.classList.add("is-hidden");
    new IntersectionObserver(([en]) => { bar.classList.toggle("is-hidden", !!en && en.isIntersecting); }, { threshold: 0.35 }).observe(hero);
  }
}
