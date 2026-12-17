/* Site engine. You normally don't need to edit this file; edit content.js. */
(function () {
  const app = document.getElementById("app");
  const byId = Object.fromEntries(POSTS.map(p => [p.id, p]));
  const sectionById = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

  /* ---------- helpers ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  const readMins = p => Math.max(1, Math.round(p.body.split(/\s+/).length / 220));
  const sectionLink = id => `<a class="tag" href="#section-${id}">${esc(sectionById[id]?.name || id)}</a>`;
  const meta = p => `<div class="meta">${fmtDate(p.date)} · ${readMins(p)} min read</div>`;
  const thumbText = p => esc(sectionById[p.section]?.name || "");

  function inline(text) {
    let t = esc(text);
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
      const safe = /^(https?:|mailto:|#)/i.test(url) ? url : "#";
      const ext = /^https?:/i.test(safe) ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${safe}"${ext}>${label}</a>`;
    });
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return t;
  }

  function markdown(src) {
    const lines = src.trim().split("\n");
    let html = "", i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line) { i++; continue; }
      if (line.startsWith("::: box")) {
        const inner = [];
        i++;
        while (i < lines.length && lines[i].trim() !== ":::") inner.push(lines[i++]);
        i++;
        html += `<div class="box">${markdown(inner.join("\n"))}</div>`;
        continue;
      }
      if (line === "---") { html += "<hr>"; i++; continue; }
      if (line.startsWith("### ")) { html += `<h3>${inline(line.slice(4))}</h3>`; i++; continue; }
      if (line.startsWith("## ")) { html += `<h2>${inline(line.slice(3))}</h2>`; i++; continue; }
      if (line.startsWith(">")) {
        const q = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) q.push(lines[i++].trim().replace(/^>\s?/, ""));
        html += `<blockquote><p>${inline(q.join(" "))}</p></blockquote>`;
        continue;
      }
      if (line.startsWith("|")) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++].trim());
        const cells = r => r.replace(/^\||\|$/g, "").split("|").map(c => c.trim());
        const body = rows.filter((r, idx) => !(idx === 1 && /^\|[\s:|-]+\|$/.test(r)));
        html += "<table><thead><tr>" + cells(body[0]).map(c => `<th>${inline(c)}</th>`).join("") + "</tr></thead><tbody>" +
          body.slice(1).map(r => "<tr>" + cells(r).map(c => `<td>${inline(c)}</td>`).join("") + "</tr>").join("") + "</tbody></table>";
        continue;
      }
      if (/^[-*] /.test(line) || /^\d+\. /.test(line)) {
        const ordered = /^\d+\. /.test(line);
        const items = [];
        const re = ordered ? /^\d+\. / : /^[-*] /;
        while (i < lines.length && re.test(lines[i].trim())) items.push(lines[i++].trim().replace(re, ""));
        const tag = ordered ? "ol" : "ul";
        html += `<${tag}>${items.map(it => `<li>${inline(it)}</li>`).join("")}</${tag}>`;
        continue;
      }
      const para = [];
      while (i < lines.length && lines[i].trim() && !/^(#{2,3} |>|\||[-*] |\d+\. |---$|::: )/.test(lines[i].trim())) para.push(lines[i++].trim());
      html += `<p>${inline(para.join(" "))}</p>`;
    }
    return html;
  }

  const row = p => `
    <article class="row">
      <div>
        ${sectionLink(p.section)}
        <h3><a href="#post-${p.id}">${esc(p.title)}</a></h3>
        <p class="dek">${esc(p.dek)}</p>
        ${meta(p)}
      </div>
      <a href="#post-${p.id}" class="thumb" aria-hidden="true" tabindex="-1">${thumbText(p)}</a>
    </article>`;

  /* ---------- views ---------- */
  function home() {
    const brief = posts.find(p => p.section === "brief");
    const feature = posts.find(p => p.featured && p !== brief) || posts.find(p => p !== brief) || posts[0];
    const side = posts.filter(p => p !== feature && p !== brief).slice(0, 4);
    const blocks = SECTIONS.map(s => {
      const list = posts.filter(p => p.section === s.id && p !== feature).slice(0, 2);
      if (!list.length) return "";
      return `<section class="section-block">
        <div class="section-head"><h2>${esc(s.name)}</h2><a href="#section-${s.id}">See all →</a></div>
        <p class="section-desc">${esc(s.desc)}</p>
        ${list.map(row).join("")}
      </section>`;
    }).join("");
    const briefBanner = brief ? `
      <a class="brief-banner" href="#post-${brief.id}">
        <span class="brief-label">This week's brief · ${fmtDate(brief.date)}</span>
        <strong>${esc(brief.title)}</strong>
        <span class="brief-dek">${esc(brief.dek)}</span>
        <span class="brief-cta">Read the key developments and new research →</span>
      </a>` : "";
    return `${briefBanner}
      <section class="hero">
        <article class="feature">
          <a href="#post-${feature.id}" class="feature-img" aria-hidden="true" tabindex="-1">${esc(feature.title)}</a>
          ${sectionLink(feature.section)}
          <h2><a href="#post-${feature.id}">${esc(feature.title)}</a></h2>
          <p class="dek">${esc(feature.dek)}</p>
          ${meta(feature)}
        </article>
        <aside class="side">
          <h4>Latest</h4>
          ${side.map(p => `<div class="side-item">${sectionLink(p.section)}<h3><a href="#post-${p.id}">${esc(p.title)}</a></h3>${meta(p)}</div>`).join("")}
        </aside>
      </section>
      <div class="learn-callout">
        <div><h2>Learn research, step by step</h2><p>A free reading path, from writing a research question to running a systematic review.</p></div>
        <a class="btn btn-solid" href="#learn">Start learning</a>
      </div>
      ${blocks}`;
  }

  function section(id) {
    const s = sectionById[id];
    if (!s) return notFound();
    const list = posts.filter(p => p.section === id);
    return `<div class="page-head"><h1>${esc(s.name)}</h1><p>${esc(s.desc)}</p></div>
      ${list.length ? list.map(row).join("") : `<p class="empty">No posts here yet. The first one is coming soon.</p>`}`;
  }

  function post(id) {
    const p = byId[id];
    if (!p) return notFound();
    document.title = `${p.title} | ${SITE.title}`;
    const idx = posts.indexOf(p);
    const newer = posts[idx - 1], older = posts[idx + 1];
    return `
      <article class="post">
        ${sectionLink(p.section)}
        <h1>${esc(p.title)}</h1>
        <p class="dek">${esc(p.dek)}</p>
        <div class="byline">
          <div class="avatar">${esc(SITE.authorInitials)}</div>
          <div><strong>${esc(SITE.author)}</strong><span>${fmtDate(p.date)} · ${readMins(p)} min read</span></div>
          <button class="btn share" data-share>Share</button>
        </div>
        <div class="prose">${markdown(p.body)}</div>
      </article>
      <nav class="post-foot">
        ${older ? `<a href="#post-${older.id}">← ${esc(older.title)}</a>` : "<span></span>"}
        ${newer ? `<a href="#post-${newer.id}">${esc(newer.title)} →</a>` : ""}
      </nav>`;
  }

  function learn() {
    const learnSections = SECTIONS.filter(s => s.learn);
    const steps = LEARN_PATH.map(id => byId[id]).filter(Boolean);
    return `<div class="page-head"><h1>Learn research</h1>
        <p>Good opinions rest on good evidence. These guides teach the methods behind it, from framing a question to synthesising a whole body of studies. Follow the path in order, or dip into a section.</p></div>
      <ol class="path">
        ${steps.map(p => `<li><h3><a href="#post-${p.id}">${esc(p.title)}</a></h3><p>${esc(p.dek)}</p></li>`).join("")}
      </ol>
      ${learnSections.map(s => {
        const list = posts.filter(p => p.section === s.id);
        return `<section class="section-block"><div class="section-head"><h2>${esc(s.name)}</h2><a href="#section-${s.id}">See all →</a></div>
          <p class="section-desc">${esc(s.desc)}</p>${list.map(row).join("") || '<p class="empty">Coming soon.</p>'}</section>`;
      }).join("")}`;
  }

  let filter = "all";
  function search(initial = "") {
    setTimeout(() => {
      const input = document.getElementById("q");
      const results = document.getElementById("results");
      const run = () => {
        const q = input.value.trim().toLowerCase();
        const list = posts.filter(p => (filter === "all" || p.section === filter) &&
          (!q || (p.title + " " + p.dek + " " + p.body).toLowerCase().includes(q)));
        results.innerHTML = list.length ? list.map(row).join("") : `<p class="empty">Nothing matches "${esc(q)}".</p>`;
      };
      input.addEventListener("input", run);
      document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
        filter = c.dataset.f;
        document.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === c));
        run();
      }));
      input.focus();
      run();
    });
    return `<div class="page-head"><h1>Archive</h1><p>Every post, newest first. Search or filter by section.</p></div>
      <input id="q" class="search-box" type="search" placeholder="Search posts…" value="${esc(initial)}">
      <div class="filters">
        <button class="chip ${filter === "all" ? "on" : ""}" data-f="all">All</button>
        ${SECTIONS.map(s => `<button class="chip ${filter === s.id ? "on" : ""}" data-f="${s.id}">${esc(s.name)}</button>`).join("")}
      </div>
      <div id="results"></div>`;
  }

  function about() {
    return `<article class="post">
      <h1>About</h1>
      <div class="byline"><div class="avatar">${esc(SITE.authorInitials)}</div><div><strong>${esc(SITE.author)}</strong><span>Writer · Researcher</span></div></div>
      <div class="prose">
        <p>${esc(SITE.authorBio)}</p>
        <h2>What you'll find here</h2>
        <ul>${SECTIONS.map(s => `<li><a href="#section-${s.id}"><strong>${esc(s.name)}</strong></a>: ${esc(s.desc)}</li>`).join("")}</ul>
        <h2>How I write</h2>
        <p>Opinions are clearly labelled as opinions. When I make a factual claim, I try to show where it comes from. If I get something wrong, I'll correct it in public.</p>
      </div></article>`;
  }

  const notFound = () => `<div class="page-head"><h1>Page not found</h1><p><a href="#home">Back to the homepage</a></p></div>`;

  /* ---------- router ---------- */
  function render() {
    const hash = location.hash || "#home";
    if (hash === "#subscribe") return;
    const h = hash.slice(1);
    const m = h.match(/^(post|section)-(.+)$/);
    const route = m ? m[1] : (h === "home" ? "" : h), arg = m ? m[2] : "";
    document.title = SITE.title;
    let html;
    switch (route) {
      case "": html = home(); break;
      case "section": html = section(arg); break;
      case "post": html = post(arg); break;
      case "learn": html = learn(); break;
      case "archive": html = search(); break;
      case "about": html = about(); break;
      default: html = notFound();
    }
    app.innerHTML = html;
    document.querySelectorAll("#nav a").forEach(a => {
      const target = a.getAttribute("href");
      const active = target === hash || (route === "post" && byId[arg] && target === `#section-${byId[arg].section}`);
      a.classList.toggle("active", active);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- static chrome ---------- */
  document.getElementById("brandName").textContent = SITE.title;
  document.getElementById("brandMark").textContent = SITE.initials;
  document.getElementById("footName").textContent = SITE.title;
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("subscribeBlurb").textContent = SITE.subscribeBlurb;
  document.getElementById("nav").innerHTML =
    `<a href="#home">Home</a>` +
    SECTIONS.filter(s => !s.learn).map(s => `<a href="#section-${s.id}">${esc(s.name)}</a>`).join("") +
    `<a href="#learn">Learn Research</a>` +
    SECTIONS.filter(s => s.learn).map(s => `<a href="#section-${s.id}">${esc(s.name)}</a>`).join("") +
    `<a href="#archive">Archive</a><a href="#about">About</a>`;

  /* ---------- newsletter ---------- */
  const NL = SITE.newsletter || {};
  const nlUser = String(NL.username || "").trim().replace(/[^A-Za-z0-9_-]/g, "");
  const form = document.getElementById("subscribeForm");
  const note = document.getElementById("formNote");
  if (NL.provider === "substack" && nlUser) {
    // Substack's official embed handles sign-up and confirmation itself.
    const frame = document.createElement("iframe");
    frame.src = `https://${nlUser}.substack.com/embed`;
    frame.title = "Subscribe to the newsletter";
    frame.className = "substack-embed";
    frame.loading = "lazy";
    form.replaceWith(frame);
  } else if (NL.provider === "buttondown" && nlUser) {
    // Buttondown accepts a plain form post and emails a confirmation link.
    form.action = `https://buttondown.com/api/emails/embed-subscribe/${nlUser}`;
    form.method = "post";
    form.target = "_blank";
    form.querySelector("input[type=email]").name = "email";
    form.addEventListener("submit", () => {
      note.textContent = "Almost done! Check your inbox and click the confirmation link.";
      setTimeout(() => form.reset(), 100);
    });
  } else {
    form.addEventListener("submit", e => {
      e.preventDefault();
      note.textContent = "Sign-ups open very soon. Please check back shortly.";
    });
  }

  document.addEventListener("click", e => {
    if (e.target.matches("[data-scroll-subscribe]")) {
      e.preventDefault();
      document.getElementById("subscribe").scrollIntoView({ behavior: "smooth" });
    }
    if (e.target.matches("[data-share]")) {
      const data = { title: document.title, url: location.href };
      if (navigator.share) navigator.share(data).catch(() => {});
      else navigator.clipboard?.writeText(location.href).then(() => { e.target.textContent = "Link copied"; });
    }
  });

  window.addEventListener("hashchange", render);
  render();
})();
