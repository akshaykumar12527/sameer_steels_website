// Brand guide interactions: colour scales, icon grid, copy-to-clipboard, active nav.
(function () {
  const scales = {
    "scale-green": [
      ["50", "#F2F8EC"], ["100", "#E1EFD3"], ["200", "#C3DFA6"], ["300", "#9FCB72"],
      ["500", "#6AA036"], ["600", "#5A8C2E"], ["700", "#4F7D29"], ["800", "#3D6120"], ["900", "#2B4517"],
    ],
    "scale-steel": [
      ["50", "#F8FAFB"], ["100", "#F1F3F5"], ["200", "#E5E7EB"], ["300", "#CDD2D9"], ["400", "#9CA3AF"],
      ["500", "#6B7280"], ["600", "#4B5563"], ["700", "#374151"], ["800", "#1F2937"], ["900", "#111827"],
    ],
    "scale-copper": [["100", "#F6E7DB"], ["500", "#B8733D"], ["700", "#8A5229"]],
  };
  const names = { "scale-green": "Green", "scale-steel": "Steel", "scale-copper": "Copper" };

  function isLight(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b > 160;
  }

  Object.entries(scales).forEach(([id, steps]) => {
    const el = document.getElementById(id);
    if (!el) return;
    steps.forEach(([step, hex]) => {
      const btn = document.createElement("button");
      btn.style.background = hex;
      btn.style.color = isLight(hex) ? "#1F2937" : "#FFFFFF";
      btn.dataset.hex = hex;
      btn.title = "Copy " + hex;
      btn.innerHTML = `<b>${names[id]} ${step}</b>${hex}`;
      el.appendChild(btn);
    });
  });

  const icons = [
    "ms-wire-coil", "manufacturing", "factory", "warehouse", "delivery-truck", "export-logistics",
    "premium-quality", "quality-inspection", "high-strength", "reliability", "competitive-pricing",
    "customer-support", "phone", "whatsapp", "email", "location",
  ];
  const grid = document.getElementById("icon-grid");
  if (grid) {
    icons.forEach((name) => {
      const cell = document.createElement("div");
      cell.className = "icon-cell";
      cell.innerHTML = `<span style="--u:url('../assets/icons/${name}.svg')"></span>${name}`;
      grid.appendChild(cell);
    });
  }

  const toast = document.getElementById("toast");
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-hex]");
    if (!t) return;
    navigator.clipboard?.writeText(t.dataset.hex);
    toast.textContent = "Copied " + t.dataset.hex;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 1400);
  });

  const links = [...document.querySelectorAll(".side nav a")];
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => obs.observe(s));
})();
