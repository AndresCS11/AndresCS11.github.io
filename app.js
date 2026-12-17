// Renders the page from CONTENT (content.js). You shouldn't need to edit this file.
(function () {
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // allow **bold** in paragraphs
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  // --- Basics
  document.title = `${C.name} — ${C.role}`;
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.dataset.bind;
    el.textContent = key === "brand" ? C.name : C[key] || "";
  });

  const resume = $("#resume-link");
  if (C.resume) resume.href = C.resume;
  else resume.remove();

  const photoBox = $(".hero-photo");
  const img = $("#photo");
  $("#initials").textContent = C.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  img.alt = `${C.name} — ${C.role}`;
  if (C.photo) {
    img.src = C.photo;
    img.onerror = () => photoBox.classList.add("empty");
  } else photoBox.classList.add("empty");

  // --- About
  $("#about-text").innerHTML = C.about.map((p) => `<p>${rich(p)}</p>`).join("");
  $("#stats").innerHTML = C.stats
    .map((s) => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`)
    .join("");

  // --- Project cards
  const all = [];
  function renderCards(list, target) {
    $(target).innerHTML = list
      .map((p, i) => {
        all.push(p);
        const id = all.length - 1;
        const initials = p.title.replace(/[^A-Za-zÀ-ÿ0-9 ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
        return `
        <button class="card" data-id="${id}">
          <div class="card-media v${i % 3}">
            ${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
            <span class="media-mark" aria-hidden="true">${esc(initials)}</span>
            <span class="badge badge-num">${String(i + 1).padStart(2, "0")}</span>
            <span class="badge badge-cat">${esc(p.category)}</span>
          </div>
          <div class="card-body">
            <div class="card-meta">${esc(p.meta)}</div>
            <h3>${esc(p.title)}</h3>
            <p class="card-hook">${esc(p.hook)}</p>
            <span class="impact">${esc(p.impact)}</span>
            <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <span class="read">Read the story →</span>
          </div>
        </button>`;
      })
      .join("");
  }
  renderCards(C.professional, "#professional-cards");
  renderCards(C.personal, "#personal-cards");

  // --- Thinking
  const [first, ...rest] = C.thinking;
  const block = (t) => `
    <div class="think">
      <div class="think-label">${esc(t.label)}</div>
      ${t.title ? `<h3>${esc(t.title)}</h3>` : ""}
      ${t.body.map((p) => `<p>${rich(p)}</p>`).join("")}
    </div>`;
  $("#thinking-blocks").innerHTML =
    (first ? block(first) : "") + (rest.length ? `<div class="think-pair">${rest.map(block).join("")}</div>` : "");

  // --- Contact & footer
  const email = $("#email-link");
  email.textContent = C.email;
  email.href = `mailto:${C.email}`;
  $("#socials").innerHTML = C.links
    .map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
    .join("");
  $("#footer").textContent = `© ${new Date().getFullYear()} ${C.name}`;

  // --- Case-study modal
  const modal = $("#modal");
  const body = $("#modal-body");
  const section = (h, v) => {
    if (!v || (Array.isArray(v) && !v.length)) return "";
    const inner = Array.isArray(v) ? `<ul>${v.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : `<p>${rich(v)}</p>`;
    return `<h4>${h}</h4>${inner}`;
  };
  function open(p) {
    const s = p.story || {};
    body.innerHTML = `
      <div class="card-cat">${esc(p.category)}</div>
      <div class="card-meta">${esc(p.meta)}</div>
      <h2 id="modal-title">${esc(p.title)}</h2>
      <p class="card-hook">${esc(p.hook)}</p>
      ${s.metrics ? `<div class="metrics">${s.metrics.map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(m.label)}</span></div>`).join("")}</div>` : ""}
      ${section("Context", s.context)}
      ${section("The problem", s.problem)}
      ${section("What I did", s.approach)}
      ${section("The key decision", s.decision)}
      ${section("Outcome", s.outcome)}
      ${section("What I learned", s.learned)}
      ${s.image || p.image ? `<img src="${esc(s.image || p.image)}" alt="${esc(p.title)}" onerror="this.remove()" />` : ""}
      <div class="tags" style="margin-top:28px">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      ${p.link ? `<p style="margin-top:20px"><a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">View project ↗</a></p>` : ""}`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-card").scrollTop = 0;
  }
  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) open(all[+card.dataset.id]);
    if (e.target.closest("[data-close]")) close();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
})();
