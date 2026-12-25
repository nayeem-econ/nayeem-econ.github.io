/* Builds the page from data.js. You normally do not need to edit this file. */
{
  const S = window.SITE || {};
  const P = S.profile || {};
  const $ = id => document.getElementById(id);
  const map = (a, f) => (a || []).map(f).join("");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICON = {
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16"/><path d="m7 15 4-5 3 3 5-7"/></svg>',
    field: '<svg viewBox="0 0 24 24"><path d="M3 20h18M6 20V10m6 10V6m6 14v-8"/><path d="M6 10c-2 0-3-1.5-3-3 2 0 3 1.5 3 3zm0 0c0-1.5 1-3 3-3 0 1.5-1 3-3 3zm6-4c-2 0-3-1.5-3-3 2 0 3 1.5 3 3zm0 0c0-1.5 1-3 3-3 0 1.5-1 3-3 3zm6 6c-2 0-3-1.5-3-3 2 0 3 1.5 3 3zm0 0c0-1.5 1-3 3-3 0 1.5-1 3-3 3z"/></svg>',
    code: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M9 9l-2 2 2 2m6-4 2 2-2 2"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    cert: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 12.5h6"/><circle cx="17" cy="17" r="3"/><path d="m15.5 19.5-.5 2.5 2-1 2 1-.5-2.5"/></svg>'
  };
  const MAIL = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>';
  const LINKS = (S.links || []).filter(l => l.url);
  /* small coloured icons for the profile buttons */
  const LI = {
    email:   ["#e5545a", '<path d="M3 6h18v12H3z"/><path d="m3.5 6.5 8.5 7 8.5-7"/>'],
    scopus:  ["#f0892b", '<path d="M6 3h9l4 4v14H6z"/><circle cx="11.5" cy="13" r="3"/><path d="m14 15.5 2.5 2.5"/>'],
    wos:     ["#d9a52b", '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>'],
    scholar: ["#4a7fe0", '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>'],
    rg:      ["#16b3a3", '<circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="7" r="2.2"/><circle cx="12" cy="17" r="2.2"/><path d="M8 8l3 7m5-7-3 7M8.2 7h7.6"/>'],
    orcid:   ["#8cbf2f", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7.5 10v5M7.5 8v.01M11 10v5h2.5a2.5 2.5 0 0 0 0-5z"/>'],
    linkedin:["#2f73c9", '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>'],
    github:  ["#5c6670", '<path d="m8 8-4 4 4 4m8-8 4 4-4 4M13.5 6l-3 12"/>']
  };
  const KEY = l => /scopus/i.test(l) ? "scopus" : /web of science/i.test(l) ? "wos" : /scholar/i.test(l) ? "scholar" : /orcid/i.test(l) ? "orcid" : /researchgate/i.test(l) ? "rg" : /linkedin/i.test(l) ? "linkedin" : /github/i.test(l) ? "github" : "email";
  /* official logos (Simple Icons, CC0; LinkedIn and email drawn here) in brand colours */
  const BRAND = {
    email:    ["#D93025", "M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5zm2.2-.3 7.8 6 7.8-6z"],
    scholar:  ["#4285F4", "M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"],
    rg:       ["#00CCBB", "M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.123 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .077.53h-.005a3.334 3.334 0 0 0 .113.438c.245.743.65 1.303 1.214 1.68.565.376 1.256.564 2.075.564.8 0 1.536-.213 2.105-.603.57-.39.94-.916 1.175-1.65.076-.235.135-.558.177-.93a10.9 10.9 0 0 0 .043-1.207v-.82c0-.095-.047-.142-.14-.142h-3.064c-.094 0-.14.047-.14.141v.956c0 .094.046.14.14.14h1.666c.056 0 .084.03.084.086 0 .36 0 .62-.036.865-.038.244-.1.447-.147.606-.108.385-.348.664-.638.876-.29.212-.738.35-1.227.35-.545 0-.901-.15-1.21-.353-.306-.203-.517-.454-.67-.915a3.136 3.136 0 0 1-.147-.762 17.366 17.367 0 0 1-.034-.656c-.01-.26-.014-.572-.014-.939a26.401 26.403 0 0 1 .014-.938 15.821 15.822 0 0 1 .035-.656 3.19 3.19 0 0 1 .148-.76 1.89 1.89 0 0 1 .742-1.01c.344-.244.593-.352 1.137-.352.508 0 .815.096 1.144.303.33.207.528.492.764.925.047.094.111.118.198.07l1.044-.43c.075-.048.09-.115.042-.199a3.549 3.549 0 0 0-.466-.742 3 3 0 0 0-.679-.607 3.313 3.313 0 0 0-.903-.41A4.068 4.068 0 0 0 19.586 0zM8.217 5.836c-1.69 0-3.036.086-4.297.086-1.146 0-2.291 0-3.007-.029v.831l1.088.2c.744.144 1.174.488 1.174 2.264v11.288c0 1.777-.43 2.12-1.174 2.263l-1.088.2v.832c.773-.029 2.12-.086 3.465-.086 1.29 0 2.951.057 3.667.086v-.831l-1.49-.2c-.773-.115-1.174-.487-1.174-2.264v-4.784c.688.057 1.29.057 2.206.057 1.748 3.123 3.41 5.472 4.355 6.56.86 1.032 2.177 1.691 3.839 1.691.487 0 1.003-.086 1.318-.23v-.744c-1.031 0-2.063-.716-2.808-1.518-1.26-1.376-2.95-3.582-4.355-6.074 2.32-.545 4.04-2.722 4.04-4.9 0-3.208-2.492-4.698-5.758-4.698zm-.515 1.29c2.406 0 3.839 1.26 3.839 3.552 0 2.263-1.547 3.782-4.097 3.782-.974 0-1.404-.03-2.063-.086v-7.19c.66-.059 1.547-.059 2.32-.059z"],
    orcid:    ["#A6CE39", "M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"],
    scopus:   ["#E9711C", "M24 19.059l-.14-1.777c-1.426.772-2.945 1.076-4.465 1.076-3.319 0-5.96-2.782-5.96-6.475 0-3.903 2.595-6.31 5.633-6.31 1.917 0 3.39.303 4.792 1.075L24 4.895c-1.286-.608-2.337-.889-4.698-.889-4.534 0-7.97 3.53-7.97 8.017 0 5.12 4.09 7.924 7.9 7.924 1.916 0 3.506-.257 4.768-.888zm-14.954-3.46c0-2.22-1.964-3.225-3.857-4.347C3.716 10.364 2.15 9.756 2.15 8.12c0-1.215.889-2.548 2.642-2.548 1.519 0 2.57.234 3.903 1.029l.117-1.847c-1.239-.514-2.127-.748-4.137-.748C1.8 4.006.047 5.876.047 8.26c0 2.384 2.103 3.413 4.02 4.581 1.426.865 2.922 1.45 2.922 2.992 0 1.496-1.333 2.571-2.922 2.571-1.566 0-2.594-.35-3.786-1.075L0 19.176c1.215.56 2.454.818 4.16.818 2.385 0 4.885-1.473 4.885-4.395z"],
    wos:      ["#5E33BF", "M11.262 18a20.588 20.588 0 0 0 3.246-1.476 20.954 20.954 0 0 0 2.852-2.064A14.46 14.46 0 0 0 19.82 12c.328.328.622.688.884 1.082.328.394.592.786.788 1.18.262.46.524.886.786 1.28.198.458.394.884.59 1.278a23.172 23.172 0 0 1-2.654 2.46 38.765 38.765 0 0 1-2.952 1.966A29.612 29.612 0 0 1 10.574 24l-.788-1.18c-.26-.46-.524-.886-.786-1.28-.209-.42-.406-.846-.59-1.278l-.59-1.376A20.4 20.4 0 0 0 11.26 18h.002zm2.754-16.918a29.61 29.61 0 0 1 3.246 1.574c.984.59 1.968 1.246 2.952 1.966a47.566 47.566 0 0 1 2.654 2.46c-.196.46-.392.886-.59 1.28-.26.458-.524.884-.786 1.278a6.16 6.16 0 0 1-.788 1.18c-.273.409-.568.803-.884 1.18a18.072 18.072 0 0 0-2.46-2.558 20.936 20.936 0 0 0-2.852-2.064 20.4 20.4 0 0 0-6.688-2.36l.59-1.38c.196-.392.394-.82.59-1.278l.786-1.18.788-1.18c1.18.262 2.328.622 3.442 1.082zm-7.574 18c-.524.066-1.016.1-1.474.1H3.492c-.46 0-.92-.034-1.378-.1a34.28 34.28 0 0 1-.786-3.54 32.942 32.942 0 0 1 0-7.18c.196-1.18.46-2.33.786-3.444l1.378-.196h1.476c.46 0 .95.032 1.474.098l1.378.196-.59 1.77c-.262.984-.46 2-.59 3.05-.066.984-.1 2-.1 3.05.066 1.048.198 2.064.394 3.048.262 1.05.558 2.034.886 2.952-.46.13-.92.196-1.378.196z"],
    linkedin: ["#0A66C2", "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"],
    github:   ["#181717", "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"]
  };
  const blogo = k => `<span class="bl" style="--c:${BRAND[k][0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${BRAND[k][1]}"/></svg></span>`;
  const lico = k => `<span class="li" style="--c:${LI[k][0]}"><svg viewBox="0 0 24 24">${LI[k][1]}</svg></span>`;
  const certBtn = (src, cap, label = "View certificate") => src ? `<button type="button" class="vbtn" data-img="${src}" data-cap="${cap.replace(/"/g, "&quot;")}">${ICON.cert}${label}</button>` : "";

  /* ---------- profile ---------- */
  ["p-photo", "top-photo", "f-photo"].forEach(id => $(id).src = P.photo || "");
  $("top-name").textContent = P.name || "";
  $("top-title").textContent = P.title || "";
  $("p-name").textContent = P.name || "";
  $("p-role").textContent = P.role || P.title || "";
  $("p-loc").textContent = P.location || "";
  $("p-badges").innerHTML = map(P.badges, b => `<span class="badge">${b}</span>`);
  if (P.honour) $("p-honour").innerHTML = `<span class="hi">${ICON.award}</span><div><b>${P.honour.title}</b><span>${P.honour.place}</span></div>`;
  else $("p-honour").remove();
  [$("p-email"), $("c-mail")].forEach(a => { a.textContent = P.email || ""; a.href = "mailto:" + (P.email || ""); });
  const linkBtns = `<a class="plink" href="mailto:${P.email}">${blogo("email")}<span>Email</span></a>` +
    map(LINKS, l => `<a class="plink" href="${l.url}" target="_blank" rel="noopener">${BRAND[KEY(l.label)] ? blogo(KEY(l.label)) : lico(KEY(l.label))}<span>${l.label}</span></a>`);
  $("p-links").innerHTML = linkBtns;
  if (P.cv) {
    const cvb = $("cv-btn");
    cvb.href = P.cv;
    if (P.cvLocked) {
      cvb.innerHTML = ICON.lock + "Request CV";
      cvb.title = "The CV opens in Google Drive. Request access there and it is shared once approved.";
      cvb.insertAdjacentHTML("afterend", '<p class="cv-note">Shared on request · view-only once approved</p>');
    }
  } else $("cv-btn").remove();
  $("bio").innerHTML = map(P.bio, p => `<p>${p}</p>`);
  $("interests").innerHTML = map(S.interests, i => `<li>${i}</li>`);

  /* footer */
  $("f-name").textContent = P.name || "";
  $("f-name2").textContent = P.copyrightName || P.name || "";
  if (P.copyrightLink) $("f-name2").href = P.copyrightLink; else $("f-name2").removeAttribute("href");
  $("f-role").textContent = (P.role || "") + (P.affiliation ? " · " + P.affiliation : "");
  $("f-year").textContent = new Date().getFullYear();
  $("f-links").innerHTML = map(LINKS.filter(l => ["scholar", "rg", "orcid"].includes(KEY(l.label))), l => { const [c, d] = BRAND[KEY(l.label)];
    return `<a class="f-ic" href="${l.url}" target="_blank" rel="noopener" aria-label="${l.label}" title="${l.label}" style="--c:${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></a>`; });

  /* "See all" helper */
  const limit = (el, n, total) => {
    if (!n || total <= n) return;
    [...el.children].forEach((c, i) => { if (i >= n) c.classList.add("more"); });
    const b = document.createElement("button");
    b.className = "seeall"; b.type = "button"; b.textContent = `See all (${total})`;
    b.addEventListener("click", () => { const o = el.classList.toggle("open"); b.textContent = o ? "Show less" : `See all (${total})`; });
    el.after(b);
  };

  /* ---------- education ---------- */
  $("edu-list").innerHTML = map(S.education, x => `<li><div class="when">${x.period || ""}</div><span class="dot"></span><div>
    <h3>${x.degree}</h3><p class="org">${x.institution}</p>${x.details ? `<p class="d">${x.details}</p>` : ""}${x.grade ? `<span class="pill">${x.grade}</span>` : ""}</div></li>`);
  limit($("edu-list"), +$("edu-list").dataset.limit, (S.education || []).length);

  /* ---------- experience ---------- */
  $("exp-list").innerHTML = map(S.experience, (x, i) => `<article class="xp${x.supervisor ? " study" : ""}">
    <h3>${x.role}</h3>${x.tag ? `<span class="tag">${x.tag}</span>` : ""}
    <p class="org">${x.org}</p><span class="when">${x.period || ""}</span>${x.details ? `<p class="d">${x.details}</p>` : ""}
    ${x.supervisor ? `<p class="sup"><b>Supervisor:</b> ${x.supervisor}</p>` : ""}
    ${x.link ? `<a class="vbtn xlink" href="${x.link.url}" target="_blank" rel="noopener">${ICON.ext}${x.link.label}</a>` : ""}</article>`);

  /* ---------- stats with count-up ---------- */
  /* auto: count from data.js so the numbers never go stale */
  const AUTO = {
    articles: () => (S.publications || []).filter(p => /published/i.test(p.status || "Published")).length,
    q1: () => (S.publications || []).filter(p => /q1/i.test(p.badge || "")).length,
    talks: () => (S.conferences || []).length,
    projects: () => (S.experience || []).filter(x => !x.supervisor).length
  };
  (S.stats || []).forEach(s => { if (s.auto && AUTO[s.auto] && s.value == null) s.value = AUTO[s.auto](); });
  $("stats").innerHTML = map(S.stats, s => `<div class="stat"><b${s.auto ? ` data-auto="${s.auto}"` : ""} data-v="${s.value}" data-s="${s.suffix || ""}"${reduce ? ' data-done="1"' : ""}>${reduce ? s.value + (s.suffix || "") : 0}</b><span>${s.label}</span></div>`);
  /* used by the ORCID sync to raise a number after the page has loaded */
  const setStat = (key, v) => {
    const b = $("stats").querySelector(`b[data-auto="${key}"]`); if (!b || v <= +b.dataset.v) return;
    b.dataset.v = v; if (b.dataset.done) b.textContent = v + b.dataset.s;
  };
  if (!reduce) {
    const countObs = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      countObs.disconnect();
      e.target.querySelectorAll("b").forEach(b => {
        const t0 = performance.now();
        const step = t => { const k = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(+b.dataset.v * (1 - Math.pow(1 - k, 3))) + b.dataset.s; if (k < 1) requestAnimationFrame(step); else b.dataset.done = "1"; };
        requestAnimationFrame(step);
      });
    }), { threshold: .4 });
    countObs.observe($("stats"));
  }

  /* ---------- expertise ---------- */
  const XI = {
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
    wave: '<path d="M3 15c2.5 0 2.5-6 5-6s2.5 8 5 8 2.5-10 5-10c1.5 0 2.2 1.6 3 3"/>',
    sigma: '<path d="M18 5H6l6 7-6 7h12"/>',
    scale: '<path d="M12 4v16M7 20h10M5 8h14"/><path d="m5 8-2.5 6a2.5 2.5 0 0 0 5 0L5 8zm14 0-2.5 6a2.5 2.5 0 0 0 5 0L19 8z"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    tablet: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 18h2"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3z"/><path d="m9 12 2 2 4-4"/>',
    bars: '<path d="M4 20h16M7 20v-6m5 6V8m5 12V4"/>',
    table: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M9 10v9"/>',
    pen: '<path d="m4 20 4-1 11-11-3-3L5 16l-1 4z"/><path d="m14 7 3 3"/>',
    quote: '<path d="M4 5h16v11H9l-5 4V5z"/>'
  };
  $("x-grid").innerHTML = map(S.expertise, x => `<article class="x">
    <div class="x-head"><span class="x-ico">${ICON[x.icon] || ICON.book}</span><div><h3>${x.title}</h3>${x.sub ? `<p class="x-sub">${x.sub}</p>` : ""}</div></div>
    <ul class="x-list">${map(x.items, i => typeof i === "string" ? `<li><span class="x-gi"></span><div>${i}</div></li>`
      : `<li><span class="x-gi"><svg viewBox="0 0 24 24">${XI[i.icon] || XI.layers}</svg></span><div><b>${i.label}</b><p>${(i.tags || []).join(" · ")}</p></div></li>`)}</ul></article>`);

  /* ---------- publications ---------- */
  const pubs = S.publications || [];
  const revs = S.manuscripts || [];
  const pubItem = (p, review) => `<li class="pub ${review ? "press" : ""}">
    <div class="py"><b>${p.year || ""}</b>${p.date ? `<small>${p.date}</small>` : ""}</div>
    <div>
      <div class="ptop"><div class="ptags"><span class="st ${review ? "press" : ""}">${p.status || (review ? "Under review" : "Published")}</span>${p.badge ? `<span class="st q">${p.badge}</span>` : ""}</div>
        ${p.doi ? `<a class="doi" href="https://doi.org/${p.doi}" target="_blank" rel="noopener">DOI: ${p.doi}${ICON.ext}</a>` : p.pdf ? `<a class="doi" href="${p.pdf}" target="_blank" rel="noopener">Read PDF${ICON.ext}</a>` : p.url ? `<a class="doi" href="${p.url}" target="_blank" rel="noopener">View paper${ICON.ext}</a>` : ""}</div>
      <h3>${p.title}</h3>
      <p class="pa">${(p.authors || "").replace("Pramanik, M. N. H.", "<b>Pramanik, M. N. H.</b>")}</p>
      ${p.journal ? `<p class="pj">${p.journal}${p.details ? ` · ${p.details}` : ""}</p>` : ""}
      ${p.summary ? `<details><summary>Key finding</summary><p>${p.summary}</p></details>` : ""}
    </div></li>`;
  const drawPubs = () => { $("pub-list").innerHTML = map(pubs, p => pubItem(p, false)); $("n-pub").textContent = pubs.length; };
  drawPubs();
  $("rev-list").innerHTML = map(revs, p => pubItem(p, true));
  $("rev-list").hidden = !revs.length;
  /* private Google Doc with the full manuscript list, view-only on request */
  const MD = S.manuscriptDoc || {};
  const mdTotal = MD.url ? (MD.counts || []).reduce((a, c) => a + (+c.n || 0), 0) : 0;
  if (MD.url) $("rev-list").insertAdjacentHTML("afterend", `<div class="mdoc">
    <div class="mdoc-head"><span class="ic">${ICON.lock}</span><div><h3>Manuscripts under review and in progress</h3>
      <p>The full list, with titles, co-authors, target journals and submission dates, is kept in a private Google Doc. It is shared view-only, on request.</p></div></div>
    ${(MD.counts || []).length ? `<ul class="mdoc-n" style="--c:${Math.min(MD.counts.length, 4)}">${map(MD.counts, c => `<li${c.key ? ` data-k="${c.key}"` : ""}><b>${c.n}</b><span>${c.label}</span>${c.note ? `<small>${c.note}</small>` : ""}</li>`)}</ul>` : ""}
    <ol class="mdoc-steps">
      <li>Press <b>Request access</b>. The document opens in Google Docs.</li>
      <li>Sign in with your Google account and send the access request.</li>
      <li>Once I approve it, you can open the document (view only).</li>
    </ol>
    <div class="mdoc-foot"><a class="vbtn solid" href="${MD.url}" target="_blank" rel="noopener">${ICON.lock}Request access</a>
      <small><span id="md-upd">${MD.updated ? `Last updated ${MD.updated} · ` : ""}</span>Access is granted by the author</small></div>
  </div>`);
  if (revs.length || MD.url) $("rev-empty").remove();
  $("n-rev").textContent = revs.length + mdTotal;
  /* live numbers from the Google Doc (only counts and date are shared, never titles) */
  if (MD.url && /^https:\/\/script\.google(usercontent)?\.com\//.test(MD.countsUrl || "")) (async () => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 10000);
    try {
      const r = await fetch(MD.countsUrl, { signal: c.signal });
      const d = r.ok ? await r.json() : null;
      if (!d) return;
      let total = revs.length;
      document.querySelectorAll(".mdoc-n li").forEach(li => {
        const v = d[li.dataset.k];
        if (Number.isInteger(v) && v >= 0) li.querySelector("b").textContent = v;
        total += +li.querySelector("b").textContent || 0;
      });
      $("n-rev").textContent = total;
      if (typeof d.updated === "string" && /^\d{1,2} [A-Za-z]+ \d{4}$/.test(d.updated)) $("md-upd").textContent = `Last updated ${d.updated} · `;
    } catch (e) { /* keep the numbers from data.js */ } finally { clearTimeout(t); }
  })();
  $("pub-tabs").addEventListener("click", e => {
    const b = e.target.closest(".tab"); if (!b) return;
    [...$("pub-tabs").children].forEach(t => t.setAttribute("aria-selected", t === b));
    $("pub-list").hidden = b.dataset.p !== "pub";
    $("rev-panel").hidden = b.dataset.p !== "rev";
  });
  $("conf-list").innerHTML = map(S.conferences, c => `<li><span class="ic">${ICON.mic}</span><div><b>${c.title}</b><span><em>${c.date}</em> · ${c.event}</span></div>${certBtn(c.cert, c.title, "Certificate")}</li>`);

  /* ---------- peer review ---------- */
  const reviews = S.peerReview || [];
  const ORCID = (P.orcid || ((LINKS.find(l => /orcid/i.test(l.label)) || {}).url || "")).match(/\d{4}-\d{4}-\d{4}-\d{3}[\dX]/);
  const orcidUrl = ORCID ? "https://orcid.org/" + ORCID[0] : "";
  const drawReviews = () => {
    $("peer-block").hidden = !reviews.length;
    $("peer-list").innerHTML = map(reviews, r => {
      const n = r.reviews || 1;
      const what = `${r.since ? "Active reviewer" : "Reviewer"} · ${n} paper${n > 1 ? "s" : ""} reviewed${r.since ? " since " + r.since : ""}`;
      const btns = certBtn(r.letter, `${r.journal} reviewer confirmation letter`, "View letter") +
        (r.letterPdf ? `<a class="vbtn" href="${r.letterPdf}" target="_blank" rel="noopener">${ICON.ext}PDF</a>` : "") +
        (orcidUrl ? `<a class="vbtn" href="${orcidUrl}" target="_blank" rel="noopener">${ICON.ext}Verified on ORCID</a>` : "");
      return `<li><span class="ic">${ICON.check}</span><div><b>${r.journal}</b><span><em>${r.years || ""}</em>${r.years ? " · " : ""}${what}${r.publisher ? " · " + r.publisher : ""}</span></div><p class="btns">${btns}</p></li>`;
    });
  };
  drawReviews();

  /* ---------- updates ticker ---------- */
  const news = S.news || [];
  const row = n => `<li><time>${n.date}</time><span>${n.text}</span></li>`;
  const drawNews = () => {
    if (!reduce && news.length > 4) {
      $("news-list").innerHTML = map(news, row) + map(news, row).replace(/<li>/g, '<li aria-hidden="true">');
      $("ticker").classList.add("run");
      $("ticker").style.setProperty("--dur", news.length * 4.5 + "s");
      $("ticker").tabIndex = 0;
    } else {
      $("news-list").innerHTML = map(news, row);
      $("ticker").style.maxHeight = "none";
    }
  };
  drawNews();

  /* ---------- extra-curricular ---------- */
  if ((S.leadership || []).length) {
    $("lead-list").innerHTML = map(S.leadership, g => `<article class="lead"><h3>${g.org}</h3><ol>
      ${map(g.roles, r => `<li><span class="when">${r.period}</span><span class="dot"></span><div><b>${r.role}</b>${r.text ? `<p>${r.text}</p>` : ""}</div></li>`)}</ol></article>`);
  } else $("beyond").remove();

  /* ---------- awards + training certificates ---------- */
  $("award-list").innerHTML = map(S.awards, a => `<div class="aw"><span class="ic">${ICON.award}</span><div>${a.year ? `<em>${a.year}</em>` : ""}<b>${a.title}</b><span>${a.org}</span>${certBtn(a.cert, a.title)}</div></div>`);
  $("train-list").innerHTML = map(S.training, t => `<article class="cert">
    <div class="body">
      <div class="top">${t.date ? `<span class="date">${t.date}</span>` : ""}${t.type ? `<span class="type">${t.type}</span>` : ""}</div>
      <h3>${t.title}</h3><p class="org">${t.org}</p>${t.text ? `<p>${t.text}</p>` : ""}
      ${certBtn(t.cert, t.title)}
    </div></article>`);
  limit($("train-list"), +$("train-list").dataset.limit, (S.training || []).length);

  /* ---------- fieldwork & media gallery: auto-sliding carousel ---------- */
  const plots = seed => {
    let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const c = ["#2f7a52", "#3b8758", "#4a9660", "#5fa566", "#7db56c", "#d9a62e", "#e4bf62", "#2a6b48"];
    let out = "", x = -10;
    while (x < 420) { const w = 40 + r() * 70; let y = -10; while (y < 310) { const h = 40 + r() * 70; out += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${c[Math.floor(r() * c.length)]}" stroke="#173f2d" stroke-width="3"/>`; y += h; } x += w; }
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="rotate(-6 200 150)">${out}</g><path d="M-10 220 C 90 170, 170 270, 260 210 S 360 150, 420 180" stroke="#8fb9c0" stroke-width="22" fill="none"/></svg>`;
  };
  const slides = [];
  (S.gallery || []).forEach(g => slides.push({ src: g.src, title: g.title, text: g.caption || "", cat: g.category || "Photo", place: g.place || "" }));
  (S.fieldwork || []).filter(f => f.gallery !== false).forEach((f, i) => {
    if ((f.photos || []).length) f.photos.forEach(src => slides.push({ src, title: f.title, text: f.details, cat: "Fieldwork", place: f.place }));
    else slides.push({ art: plots(11 + i * 37), title: f.title, text: f.details, cat: "Fieldwork", place: f.place });
  });
  const track = $("gal-track");
  track.innerHTML = map(slides, g => `<article class="slide" data-c="${g.cat}">
    <div class="media">${g.src ? `<img src="${g.src}" alt="${g.title}" loading="lazy">` : g.art}<span class="chip">${g.cat}</span></div>
    <div class="tx">${g.place ? `<span class="pl">${ICON.pin}${g.place}</span>` : ""}<h3>${g.title}</h3>${g.text ? `<p>${g.text}</p>` : ""}
    ${g.src ? `<button type="button" class="vbtn" data-img="${g.src}" data-cap="${(g.text || g.title).replace(/"/g, "&quot;")}">${ICON.ext}Expand view</button>` : ""}</div></article>`);
  const cats = ["All photos", ...new Set(slides.map(g => g.cat))];
  $("gal-tabs").innerHTML = cats.length > 2 ? map(cats, (c, i) => `<button class="tab" aria-selected="${i === 0}" data-c="${c}">${c}</button>`) : "";
  $("gal-tabs").addEventListener("click", e => {
    const b = e.target.closest(".tab"); if (!b) return;
    [...$("gal-tabs").children].forEach(t => t.setAttribute("aria-selected", t === b));
    [...track.children].forEach(g => g.classList.toggle("hide", b.dataset.c !== "All photos" && g.dataset.c !== b.dataset.c));
    track.scrollTo({ left: 0, behavior: "auto" });
  });
  /* carousel: native smooth scrolling with snap, so clicks never get stuck */
  const behave = reduce ? "auto" : "smooth";
  const shown = () => [...track.children].filter(c => !c.classList.contains("hide"));
  const stepW = () => { const v = shown(); return v.length ? v[0].getBoundingClientRect().width + 16 : 0; };
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const atStart = () => track.scrollLeft <= 4;
  let lastTouch = 0;
  const next = () => { if (atEnd()) track.scrollTo({ left: 0, behavior: behave }); else track.scrollBy({ left: stepW(), behavior: behave }); };
  const prev = () => { if (atStart()) track.scrollTo({ left: track.scrollWidth, behavior: behave }); else track.scrollBy({ left: -stepW(), behavior: behave }); };
  $("c-next").addEventListener("click", () => { lastTouch = Date.now(); next(); });
  $("c-prev").addEventListener("click", () => { lastTouch = Date.now(); prev(); });
  ["pointerdown", "wheel", "touchstart"].forEach(ev => track.addEventListener(ev, () => { lastTouch = Date.now(); }, { passive: true }));
  let paused = false, inView = false;
  const car = $("carousel");
  car.addEventListener("mouseenter", () => paused = true);
  car.addEventListener("mouseleave", () => paused = false);
  car.addEventListener("focusin", () => paused = true);
  car.addEventListener("focusout", () => paused = false);
  const carObs = new IntersectionObserver(es => { inView = es[0].isIntersecting; }, { threshold: .3 });
  carObs.observe(car);
  if (!reduce) setInterval(() => {
    if (!paused && inView && !document.hidden && $("lightbox").hidden && Date.now() - lastTouch > 7000 && shown().length > 1) next();
  }, 4000);
  /* hide the arrows when every photo already fits on screen */
  const arrows = () => { const fit = track.scrollWidth <= track.clientWidth + 4; $("c-prev").hidden = fit; $("c-next").hidden = fit; };
  const arrowObs = new ResizeObserver(arrows); arrowObs.observe(track);
  $("gal-tabs").addEventListener("click", () => requestAnimationFrame(arrows));
  arrows();

  /* ---------- lightbox for certificates and gallery ---------- */
  const lb = $("lightbox");
  let lastFocus = null;
  const closeLb = () => { lb.hidden = true; if (lastFocus) lastFocus.focus(); };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-img]"); if (!b) return;
    lastFocus = b;
    $("lb-img").src = b.dataset.img; $("lb-img").alt = b.dataset.cap || ""; $("lb-cap").textContent = b.dataset.cap || "";
    lb.hidden = false; $("lb-close").focus();
  });
  $("lb-close").addEventListener("click", closeLb);
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });

  /* ---------- references ---------- */
  const initials = n => n.replace(/(Prof\.|Dr\.|Md\.)\s*/g, "").split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(-2).map(w => w[0]).join("");
  if ((S.references || []).length) {
    $("ref-list").innerHTML = map(S.references, r => `<div class="ref"><div class="av">${r.photo ? `<img src="${r.photo}" alt="${r.name}" loading="lazy">` : initials(r.name)}</div><h3>${r.name}</h3><p>${r.title}</p><p>${r.org}</p>${r.email ? `<a class="em" href="mailto:${r.email}">${MAIL}${r.email}</a>` : ""}<span class="rel">${r.relation}</span></div>`);
  } else $("references").remove();

  /* ---------- blog ---------- */
  if (S.blog && S.blog.url) $("blog").innerHTML = `<h3>${S.blog.name}</h3><p>${S.blog.text}</p><a href="${S.blog.url}" target="_blank" rel="noopener">${S.blog.url.replace(/^https?:\/\//, "")} ↗</a>`;
  else $("blog").remove();

  /* ---------- contact form: sends through FormSubmit, falls back to the email app ---------- */
  const form = $("c-form"), note = $("c-note"), sendBtn = form.querySelector(".send");
  const setNote = (t, cls) => { note.textContent = t; note.className = "form-note" + (cls ? " " + cls : ""); };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const n = $("c-name").value.trim(), m = $("c-email").value.trim(), t = $("c-msg").value.trim();
    if (!n || !t || !/^\S+@\S+\.\S+$/.test(m)) { setNote("Please fill in your name, a valid email and a message.", "err"); return; }
    if ($("c-hp").value) return;
    if (!P.formEndpoint) {
      setNote("Opening your email app… If nothing opens, write to " + P.email);
      location.href = `mailto:${P.email}?subject=${encodeURIComponent("Message from " + n)}&body=${encodeURIComponent(t + "\n\n— " + n + " (" + m + ")")}`;
      return;
    }
    sendBtn.disabled = true; sendBtn.textContent = "Sending…"; setNote("");
    try {
      const r = await fetch(P.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: n, email: m, message: t, _replyto: m, _subject: "Portfolio message from " + n, _template: "table" })
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || String(d.success) === "false") throw new Error(d.message || "send failed");
      form.reset();
      setNote("Thank you! Your message has been sent. I will get back to you soon.", "ok");
    } catch (err) {
      setNote("Sorry, the message could not be sent right now. Please email me directly at " + P.email + ".", "err");
    } finally {
      sendBtn.disabled = false; sendBtn.textContent = "Send message";
    }
  });

  /* ---------- theme toggle ---------- */
  const root = document.documentElement;
  $("theme-btn").addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  /* ---------- collapsible sections ----------
     Each section below opens on click and shows a short overview while closed. The overview is
     built from data.js, so it stays current. Without JavaScript every section is simply open.
     About and Contact always stay open. hidden="until-found" lets the browser's own page search
     (Ctrl+F) find text in a closed section and open it. */
  const cut = (t, n) => { t = String(t || "").replace(/<[^>]*>/g, ""); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t; };
  const line = (main, side) => `<li><span>${main}</span>${side ? `<small>${side}</small>` : ""}</li>`;
  const lines = h => h ? `<ul>${h}</ul>` : "";
  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const SEC = {
    education: ["book", () => lines(map((S.education || []).slice(0, 3), e => line(e.degree, e.grade || e.period)))],
    experience: ["field", () => lines(map((S.experience || []).filter(x => !x.supervisor).slice(0, 2), x => line(`${x.role}, ${cut(x.org.split(/ \(| — /)[0], 90)}`, x.period)))],
    expertise: ["chart", () => `<p>${(S.expertise || []).map(x => x.title).join(" · ")}</p>`],
    publications: ["doc", () => lines(map(pubs.slice(0, 2), p => line(cut(p.title, 110), `${p.journal}, ${p.year}`))) +
      `<p>${count(pubs.length, "journal article", "journal articles")} · ${count((S.conferences || []).length, "conference talk", "conference talks")}${reviews.length ? " · peer review" : ""}</p>`],
    updates: ["bell", () => lines(map(news.slice(0, 2), n => line(cut(n.text, 120), n.date)))],
    beyond: ["people", () => lines(map((S.leadership || []).flatMap(g => g.roles.map(r => [r, g])).slice(0, 1), ([r, g]) => line(`${r.role}, ${g.org.split(",")[0]}`, r.period)))],
    certification: ["award", () => lines(map((S.awards || []).slice(0, 2), a => line(a.title, a.year))) +
      `<p>${count((S.awards || []).length, "award", "awards")} · ${count((S.training || []).length, "training certificate", "training certificates")}</p>`],
    gallery: ["photo", () => `<div class="thumbs">${map((S.gallery || []).slice(0, 5), g => `<img src="${g.src}" alt="" loading="lazy">`)}${(S.gallery || []).length > 5 ? `<span>+${S.gallery.length - 5}</span>` : ""}</div>`],
    references: ["quote", () => lines(map(S.references, r => line(r.name, r.relation)))]
  };
  const SI = {
    book: ICON.book, field: ICON.field, chart: ICON.chart, award: ICON.award,
    doc: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/></svg>',
    people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.6c2.2.8 3.5 2.8 3.5 5.4"/></svg>',
    photo: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="m4 18 5.5-5 3.5 3 3-2.5 4.5 4"/></svg>',
    quote: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4V5z"/></svg>'
  };
  const secs = Object.keys(SEC).map(id => $(id)).filter(Boolean);
  const drawBrief = id => { const s = $(id); if (s) s.querySelector(".sec-brief").innerHTML = SEC[id][1](); };
  const allBtn = $("sec-all");
  const setSec = (s, open) => {
    const body = s.querySelector(".sec-body");
    s.classList.toggle("is-open", open);
    s.querySelector(".sec-btn").setAttribute("aria-expanded", open);
    if (open) body.removeAttribute("hidden"); else body.setAttribute("hidden", "until-found");
    allBtn.textContent = secs.every(x => x.classList.contains("is-open")) ? "Collapse all" : "Expand all";
  };
  secs.forEach(s => {
    const h = s.querySelector("h2"), eye = s.querySelector(".eyebrow"), body = document.createElement("div"), head = document.createElement("div");
    body.className = "sec-body"; body.id = s.id + "-body";
    while (h.nextSibling) body.append(h.nextSibling);
    head.className = "sec-head";
    head.innerHTML = `<span class="sec-ico">${SI[SEC[s.id][0]]}</span><div class="sec-tx"></div><span class="sec-chev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span>`;
    h.innerHTML = `<button type="button" class="sec-btn" aria-controls="${body.id}">${h.innerHTML}</button>`;
    const brief = document.createElement("div"); brief.className = "sec-brief";
    head.children[1].append(eye, h, brief);
    s.classList.add("sec"); s.append(head, body);
    drawBrief(s.id); setSec(s, false);
    h.firstChild.addEventListener("click", () => setSec(s, !s.classList.contains("is-open")));
    body.addEventListener("beforematch", () => setSec(s, true));
  });
  $("secbar").hidden = false;
  allBtn.addEventListener("click", () => { const open = allBtn.textContent === "Expand all"; secs.forEach(s => setSec(s, open)); });
  /* menu links and links such as /#publications open the section they point to */
  const openHash = hash => { const s = secs.find(x => "#" + x.id === hash); if (s) setSec(s, true); return s; };
  document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a) openHash(a.getAttribute("href")); });
  addEventListener("hashchange", () => openHash(location.hash));
  { const s = openHash(location.hash); if (s) s.scrollIntoView(); }
  /* printing shows everything, then puts the page back as it was */
  let closed = [];
  addEventListener("beforeprint", () => { closed = secs.filter(s => !s.classList.contains("is-open")); closed.forEach(s => setSec(s, true)); });
  addEventListener("afterprint", () => { closed.forEach(s => setSec(s, false)); closed = []; });

  /* ---------- mobile menu + active section ---------- */
  const nav = $("nav"), mb = $("menu-btn");
  const setMenu = o => { nav.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); };
  mb.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!lb.hidden) closeLb(); setMenu(false); } });
  const links = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-35% 0px -60% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

  /* ---------- ORCID sync ----------
     A new paper that reaches the ORCID record (publishers send it there through Crossref)
     appears on the site by itself, with its details taken from Crossref. Papers already in
     data.js are matched by DOI or title and left as written. Peer reviews on ORCID update
     the "Peer review" list. If ORCID cannot be reached, the page simply shows data.js. */
  if (ORCID && P.orcidSync !== false) (async () => {
    const api = "https://pub.orcid.org/v3.0/" + ORCID[0];
    const get = async u => {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 10000);
      try { const r = await fetch(u, { headers: { Accept: "application/json" }, signal: c.signal }); return r.ok ? await r.json() : null; }
      catch (e) { return null; } finally { clearTimeout(t); }
    };
    const esc = v => String(v == null ? "" : v).replace(/<[^>]*>/g, "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const key = t => String(t || "").toLowerCase().replace(/<[^>]*>/g, "").replace(/[^a-z0-9]+/g, "").slice(0, 80);
    const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const initials = g => g.split(/[\s.\-]+/).filter(Boolean).map(x => x[0].toUpperCase() + ".").join(" ");
    const authorList = a => {
      const n = (a || []).map(x => x.family ? x.family + (x.given ? ", " + initials(x.given) : "") : x.name).filter(Boolean);
      return n.length > 1 ? n.slice(0, -1).join(", ") + ", & " + n[n.length - 1] : n.join("");
    };

    const [works, peer] = await Promise.all([get(api + "/works"), get(api + "/peer-reviews")]);

    /* publications */
    const known = new Set();
    pubs.concat(revs).forEach(p => { if (p.doi) known.add("doi:" + p.doi.toLowerCase()); known.add("t:" + key(p.title)); });
    const found = [];
    for (const g of (works && works.group) || []) {
      const s = (g["work-summary"] || [])[0]; if (!s || !/^(journal-article|book-chapter|book)$/.test(s.type)) continue;
      const doi = ((((g["external-ids"] || {})["external-id"]) || []).find(e => e["external-id-type"] === "doi") || {})["external-id-value"] || "";
      const title = ((s.title || {}).title || {}).value || "";
      const k = doi ? "doi:" + doi.toLowerCase() : "", t = "t:" + key(title);
      if (!title || known.has(k) || known.has(t)) continue;
      known.add(t); if (k) known.add(k);
      const pd = s["publication-date"] || {}, v = x => +((pd[x] || {}).value) || 0;
      found.push({ doi, title, journal: (s["journal-title"] || {}).value || "", y: v("year"), m: v("month"), d: v("day"), code: s["put-code"] });
    }
    const added = await Promise.all(found.map(async f => {
      const p = { status: "Published", year: f.y ? String(f.y) : "", title: f.title, journal: f.journal, doi: f.doi, authors: "", details: "", url: "",
        date: f.m ? MON[f.m - 1] : "", when: f.y ? new Date(f.y, (f.m || 1) - 1, f.d || 1) : null };
      if (!f.doi) {
        /* no DOI: take authors and the paper's web address from the ORCID entry itself */
        const w = (await get(api + "/work/" + f.code)) || {};
        const names = [...new Set((((w.contributors || {}).contributor) || []).map(x => ((x["credit-name"] || {}).value || "").trim()).filter(Boolean))];
        p.authors = authorList(names.map(n => { const w = n.split(/\s+/); return { family: w.pop(), given: w.join(" ") }; }));
        const u = (w.url || {}).value || "";
        if (/^https?:\/\//.test(u)) p.url = u;
      }
      const c = f.doi ? ((await get("https://api.crossref.org/works/" + encodeURIComponent(f.doi))) || {}).message : null;
      if (c) {
        const on = ((c["published-online"] || c.issued || c.published || {})["date-parts"] || [[]])[0];
        const iss = ((c.issued || c.published || {})["date-parts"] || [[]])[0];
        p.title = (c.title || [])[0] || p.title;
        p.journal = (c["container-title"] || [])[0] || p.journal;
        p.authors = authorList(c.author);
        if (iss[0] || on[0]) p.year = String(iss[0] || on[0]);
        if (on[1]) { p.date = (on[2] ? on[2] + " " : "") + MON[on[1] - 1]; p.when = new Date(on[0], on[1] - 1, on[2] || 1); }
        const pages = c.page || c["article-number"];
        p.details = c.volume ? c.volume + (c.issue ? `(${c.issue})` : "") + (pages ? ", " + pages : "")
          : on[1] ? `Published online ${on[2] ? on[2] + " " : ""}${MONTH[on[1] - 1]} ${on[0]}` : "";
      }
      ["title", "journal", "authors", "details", "year", "date", "doi", "url"].forEach(f => p[f] = esc(p[f]));
      return p;
    }));
    if (added.length) {
      /* newest first: by year, then by month where known */
      const sk = q => (+q.year || 0) * 100 + (MON.indexOf((/([A-Z][a-z]{2})/.exec(q.date || "") || [])[1]) + 1);
      added.forEach(p => { const i = pubs.findIndex(q => sk(q) < sk(p)); pubs.splice(i < 0 ? pubs.length : i, 0, p); });
      drawPubs();
      setStat("articles", pubs.filter(p => /published/i.test(p.status || "Published")).length);
      /* a news line for papers from the last 12 months */
      const newsDate = s => { const m = /([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/.exec(s || ""); return m ? new Date(+m[2], MON.indexOf(m[1])) : new Date(0); };
      added.filter(p => p.when && Date.now() - p.when < 365 * 864e5).forEach(p => {
        const d = new Date(p.when.getFullYear(), p.when.getMonth());
        const plain = t => String(t).replace(/<[^>]*>/g, "").toLowerCase();
        if (news.some(n => +newsDate(n.date) === +d && plain(n.text).includes(plain(p.journal)))) return; /* already written by hand */
        const i = news.findIndex(n => newsDate(n.date) <= d);
        news.splice(i < 0 ? news.length : i, 0, { date: MON[d.getMonth()] + " " + d.getFullYear(), text: `New paper published in <em>${p.journal}</em>: “${p.title}”.` });
      });
      drawNews();
      drawBrief("publications"); drawBrief("updates");
    }

    /* peer review */
    let changed = false;
    for (const g of (peer && peer.group) || []) {
      const sums = (g["peer-review-group"] || []).flatMap(x => x["peer-review-summary"] || []);
      if (!sums.length) continue;
      const issn = ((((g["external-ids"] || {})["external-id"]) || [])[0] || {})["external-id-value"] || "";
      const id = issn.replace(/^issn:/i, "");
      let r = reviews.find(x => x.issn && x.issn === id);
      if (!r) {
        const j = /^\d{4}-\d{3}[\dX]$/.test(id) ? ((((await get(`https://api.crossref.org/works?filter=issn:${id}&rows=1&select=container-title,publisher`)) || {}).message || {}).items || [])[0] : null;
        const org = (sums[0]["convening-organization"] || {}).name || "";
        r = { journal: esc((j && (j["container-title"] || [])[0]) || org || "Journal"), publisher: esc((j && j.publisher) || org), issn: id };
        reviews.push(r);
      }
      const ys = sums.map(x => +((((x["completion-date"] || {}).year) || {}).value)).filter(Boolean);
      r.reviews = Math.max(r.reviews || 0, sums.length);
      if (ys.length) { const a = Math.min(...ys), b = Math.max(...ys); r.years = a === b ? String(a) : a + "–" + b; }
      changed = true;
    }
    if (changed) { drawReviews(); drawBrief("publications"); }
  })();

  /* Structured data for search engines (ProfilePage + Person) is written by hand in the
     <head> of index.html, so crawlers see it without running this script. */
}
