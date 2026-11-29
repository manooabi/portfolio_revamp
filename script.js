// Builds the page from content.js. You normally never need to edit this file.
{
  const P = window.PORTFOLIO;
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  // const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");

  const icon = {
    linkedin: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    out: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>'
  };

  /* ---------- theme: dark by default, visitor can switch ---------- */
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch {}
  $("themeBtn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });

  /* ---------- nav ---------- */
  $("navName").textContent = P.name;
  $("brandMark").textContent = P.initials;
  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- hero ---------- */
  $("name").textContent = P.name;
  $("about").textContent = P.about;
  if (!P.available) $("avail").remove();
  // resume buttons: one CV = plain button, two or more = small menu
  const cvs = (P.cvs && P.cvs.length ? P.cvs : [{ label: "Resume", file: P.cv }]).filter(c => c.file);
  const dl = '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>';
  const chev = '<svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
  const closeAll = except => document.querySelectorAll(".dd.open").forEach(d => { if (d !== except) { d.classList.remove("open"); d.querySelector(".dd-menu").hidden = true; d.querySelector("button").setAttribute("aria-expanded", "false"); } });
  document.querySelectorAll(".dd").forEach((dd, k) => {
    const cls = `btn glow${dd.dataset.sm ? " sm" : ""}`, label = esc(dd.dataset.label), big = !dd.dataset.sm;
    if (cvs.length < 2) {
      dd.innerHTML = `<a class="${cls}" href="${esc(cvs[0]?.file || "#")}" target="_blank" rel="noopener">${big ? dl : ""}${label}</a>`;
      return;
    }
    dd.innerHTML = `<button class="${cls}" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="ddm${k}">${big ? dl : ""}${label}${chev}</button>
      <div class="dd-menu" id="ddm${k}" hidden>${cvs.map(c => `<a href="${esc(c.file)}" target="_blank" rel="noopener"><i>${dl}</i><span><strong>${esc(c.label)}</strong>${c.note ? `<small>${esc(c.note)}</small>` : ""}</span></a>`).join("")}</div>`;
    const btn = dd.querySelector("button"), menu = dd.querySelector(".dd-menu");
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const open = menu.hidden; closeAll(dd);
      menu.hidden = !open; dd.classList.toggle("open", open); btn.setAttribute("aria-expanded", open);
      if (open) menu.querySelector("a").focus({ preventScroll: true });
    });
    menu.addEventListener("click", () => closeAll());
  });
  document.addEventListener("click", e => { if (!e.target.closest(".dd")) closeAll(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
  $("heroSocials").innerHTML =
    `<a href="${esc(P.links.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon.linkedin}</a>` +
    `<a href="${esc(P.links.github)}" target="_blank" rel="noopener" aria-label="GitHub">${icon.github}</a>` +
    `<a href="mailto:${esc(P.email)}" aria-label="Email">${icon.mail}</a>`;

  const photo = $("photo");
  photo.innerHTML = `<span class="monogram">${esc(P.initials)}</span>`;
  if (P.photo) {
    const img = new Image();
    img.alt = `Portrait of ${P.name}`;
    img.onload = () => { photo.innerHTML = ""; photo.appendChild(img); };
    img.src = P.photo;
  }

  // const cur = P.experience.find(j => j.roles.some(r => /present/i.test(r.to)));
  // if (cur) {
  //   const r = cur.roles.find(r => /present/i.test(r.to));
  //   $("nowCard").innerHTML = `<small>Currently</small><strong>${esc(r.title)}</strong><span>Since ${esc(r.from)}</span>`;
  // } else $("nowCard").remove();
  $("nowCard").remove();
  $("stackCard").innerHTML = (P.heroStack || []).map(s => `<b>${esc(s)}</b>`).join("");

  // typing role text
  const roles = P.roles && P.roles.length ? P.roles : [P.title];
  const typed = $("typed");
  if (roles.length === 1) typed.textContent = roles[0];
  else {
    let ri = 0, ci = 0, del = false;
    const tick = () => {
      const word = roles[ri];
      ci += del ? -1 : 1;
      typed.textContent = word.slice(0, ci);
      let wait = del ? 38 : 75;
      if (!del && ci === word.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; wait = 350; }
      setTimeout(tick, wait);
    };
    tick();
  }

  // stats with counters
  const yearsSince = y => new Date().getFullYear() - Number(y);
  $("stats").innerHTML = (P.stats || []).map(([v, suffix, label]) => {
    let n = v;
    if (typeof v === "string" && v.startsWith("since:")) n = yearsSince(v.slice(6));
    if (v === "count:projects") n = P.projects.length;
    const isNum = typeof n === "number";
    return `<div class="stat"><b ${isNum ? `data-to="${n}" data-suf="${esc(suffix)}"` : ""}>${isNum ? "0" + esc(suffix) : esc(n) + esc(suffix)}</b><span>${esc(label)}</span></div>`;
  }).join("");

  // mouse spotlight in the hero
  const hero = $("hero");
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
    hero.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* ---------- experience ---------- */
  $("expList").innerHTML = P.experience.map((job, i) => {
    const isNow = job.roles.some(r => /present/i.test(r.to));
    return `<li class="job${isNow ? " current" : ""} reveal" style="--d:${i * 0.06}s"><div class="glass-card">
      <div class="company">${esc(job.company)}${isNow ? '<span class="now-tag">Current</span>' : ""}</div>
      ${job.roles.map(r => `<div class="role">
        <div class="role-top"><h3>${esc(r.title)}</h3><span class="when">${esc(r.from)} – ${esc(r.to)}</span></div>
        <p>${esc(r.text)}</p></div>`).join("")}
    </div></li>`;
  }).join("");

  /* ---------- projects + filter tabs ---------- */
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const covers = [
    "linear-gradient(135deg,#3f7bff,#7c4dff)", "linear-gradient(135deg,#0ea5e9,#2563eb)", "linear-gradient(135deg,#7c3aed,#db2777)",
    "linear-gradient(135deg,#0891b2,#10b981)", "linear-gradient(135deg,#4f46e5,#06b6d4)", "linear-gradient(135deg,#f43f5e,#f59e0b)",
    "linear-gradient(135deg,#334155,#6366f1)"
  ];
  const abbr = n => n.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
  // $("projList").innerHTML = P.projects.map((p, i) => `
  //   <article class="card glass-card reveal" data-org="${esc(p.company)}" style="--d:${(i % 3) * 0.07}s">
  //     ${p.image ? `<div class="shot"><img src="${esc(p.image)}" alt="${esc(p.name)} screenshot" loading="lazy"></div>`
  //               : `<div class="cover" style="--c:${covers[i % covers.length]}"><span>${esc(abbr(p.name))}</span></div>`}
  //     <div class="card-body">
  //       <div class="card-top"><span class="org">${esc(p.company)}</span>
  //         ${p.url ? `<a class="ext" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)}">${icon.out}</a>` : ""}</div>
  //       <h3>${esc(p.name)}</h3>
  //       ${p.url ? `<a class="site" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(host(p.url))}</a>` : ""}
  //       <p>${esc(p.text)}</p>
  //       ${p.tech && p.tech.length ? `<div class="stack">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
  //     </div>
  //   </article>`).join("");
  $("projList").innerHTML = P.projects.map((p, i) => `
    <article class="card glass-card reveal" data-org="${esc(p.company)}" style="--d:${(i % 3) * 0.07}s">
      ${p.image ? `<div class="shot"><img src="${esc(p.image)}" alt="${esc(p.name)} screenshot" loading="lazy"></div>`
                : `<div class="cover" style="--c:${covers[i % covers.length]}"><span>${esc(abbr(p.name))}</span></div>`}
      <div class="card-body">
        <div class="card-top"><span class="org">${esc(p.company)}</span>
          <span class="card-links">
            ${p.repo ? `<a class="ext" href="${esc(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} source code on GitHub" title="Source code">${icon.github}</a>` : ""}
            ${p.url ? `<a class="ext" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)}" title="Live site">${icon.out}</a>` : ""}
          </span>
        </div>
        <h3>${esc(p.name)}</h3>
        ${p.url ? `<a class="site" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(host(p.url))}</a>`
                : p.repo ? `<a class="site" href="${esc(p.repo)}" target="_blank" rel="noopener">${esc(p.repo.replace(/^https?:\/\/(www\.)?/, ""))}</a>` : ""}
        <p>${esc(p.text)}</p>
        ${p.tech && p.tech.length ? `<div class="stack">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      </div>
    </article>`).join("");
    
  const orgs = ["All", ...new Set(P.projects.map(p => p.company))];
  $("tabs").innerHTML = orgs.map((o, i) => `<button class="tab" role="tab" type="button" aria-selected="${i === 0}" data-org="${esc(o)}">${esc(o)}</button>`).join("");
  $("tabs").addEventListener("click", e => {
    const b = e.target.closest(".tab"); if (!b) return;
    document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t === b));
    document.querySelectorAll(".card").forEach(c => { c.hidden = b.dataset.org !== "All" && c.dataset.org !== b.dataset.org; if (!c.hidden) c.classList.add("in"); });
  });

  /* ---------- skills ---------- */
  const lv = ["", "Beginner", "Intermediate", "Advanced"];
  $("skillList").innerHTML = P.skills.map((g, i) => `
    <div class="sk glass-card reveal" style="--d:${(i % 2) * 0.08}s"><h3>${esc(g.group)}</h3><ul>
      ${g.items.map(([n, l]) => { l = Math.min(3, Math.max(1, Number(l) || 1));
        return `<li title="${lv[l]}">${esc(n)}<span class="meter" role="img" aria-label="${lv[l]}"><i style="--w:${[0, 34, 67, 100][l]}%"></i></span></li>`; }).join("")}
    </ul></div>`).join("");

  /* ---------- education ---------- */
  $("eduList").innerHTML = P.education.map((e, i) => `
    <li class="glass-card reveal" style="--d:${i * 0.05}s"><div class="yr">${esc(e.years)}</div>
      <div><h3>${esc(e.title)}</h3><div class="place">${esc(e.place)}</div>
      ${e.grade ? `<span class="grade">${esc(e.grade)}</span>` : ""}</div></li>`).join("");

  /* ---------- contact ---------- */
  $("contactList").innerHTML =
    `<li><a href="mailto:${esc(P.email)}"><i>${icon.mail}</i>${esc(P.email)}</a></li>` +
    `<li><a href="${esc(P.links.linkedin)}" target="_blank" rel="noopener"><i>${icon.linkedin}</i>LinkedIn</a></li>` +
    `<li><a href="${esc(P.links.github)}" target="_blank" rel="noopener"><i>${icon.github}</i>github.com/${esc(P.links.github.split("/").pop())}</a></li>` +
    cvs.map(c => `<li><a href="${esc(c.file)}" target="_blank" rel="noopener"><i>${icon.file}</i>${cvs.length > 1 ? `Resume — ${esc(c.label)}` : "Download resume"}</a></li>`).join("") +
    (P.location ? `<li><span><i>${icon.pin}</i>${esc(P.location)}</span></li>` : "");

  $("form").addEventListener("submit", async e => {
    e.preventDefault();
    const note = $("formNote"), name = $("fName").value.trim(), from = $("fEmail").value.trim(), msg = $("fMsg").value.trim();
    note.className = "form-note";
    if (!name || !/^\S+@\S+\.\S+$/.test(from) || !msg) { note.classList.add("err"); note.textContent = "Add your name, a valid email and a message."; return; }
    if (P.formEndpoint) {
      note.textContent = "Sending…";
      try {
        const r = await fetch(P.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name, email: from, message: msg }) });
        if (!r.ok) throw 0;
        e.target.reset(); note.textContent = "Message sent. I'll get back to you soon.";
      } catch { note.classList.add("err"); note.textContent = `Couldn't send. Please email ${P.email} directly.`; }
    } else {
      location.href = `mailto:${P.email}?subject=${encodeURIComponent("Portfolio enquiry from " + name)}&body=${encodeURIComponent(msg + "\n\n— " + name + " (" + from + ")")}`;
      note.textContent = `Your email app should open with the message. If it doesn't, email ${P.email}.`;
    }
  });

  $("footName").textContent = `© ${new Date().getFullYear()} ${P.fullName || P.name}`;

  /* ---------- mouse spotlight on cards ---------- */
  document.addEventListener("pointermove", e => {
    const c = e.target.closest && e.target.closest(".glass-card,.spot-card");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--x", `${e.clientX - r.left}px`);
    c.style.setProperty("--y", `${e.clientY - r.top}px`);
  });

  /* ---------- scroll reveal + counters ---------- */
  const countUp = el => {
    const to = Number(el.dataset.to), suf = el.dataset.suf || "", t0 = performance.now(), dur = 1400;
    const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      el.textContent = v + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const show = el => { el.classList.add("in"); };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      if (en.target.dataset.to) countUp(en.target); else show(en.target);
      io.unobserve(en.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal, .stat b[data-to]").forEach(el => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(show);
  }

  // highlight the nav link of the section on screen
  const links = [...document.querySelectorAll(".links a")];
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach(s => so.observe(s));
  }
}
