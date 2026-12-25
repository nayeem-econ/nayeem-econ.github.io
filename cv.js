/* Builds the printable CV (cv.html) from data.js. */
{
  const S = window.SITE, P = S.profile, $ = id => document.getElementById(id);
  const map = (a, f) => (a || []).map(f).join("");
  const bold = a => a.replace("Pramanik, M. N. H.", "<b>Pramanik, M. N. H.</b>");
  $("n").textContent = P.name;
  $("t").textContent = P.title + " · " + P.affiliation;
  const site = location.protocol.startsWith("http") ? location.origin + location.pathname.replace(/cv\.html$/, "") : "";
  $("c").innerHTML = `${P.email} · ${P.location}` +
    map(S.links.filter(l => /orcid|scholar/i.test(l.label)), l => ` · <a href="${l.url}">${l.label}</a>`) +
    (site ? ` · <a href="${site}">${site.replace(/^https?:\/\//, "")}</a>` : "");
  const rows = (a, t, o, w, d) => map(a, x => `<div class="row"><div><b>${x[t]}</b>${x[o] ? `<div class="o">${x[o]}</div>` : ""}${d && x[d] ? `<div class="d">${x[d]}</div>` : ""}</div><div class="w">${x[w] || ""}</div></div>`);
  $("cv").innerHTML =
    `<h2>Research interests</h2><p class="plain">${S.interests.join(" · ")}</p>` +
    `<h2>Education</h2>` + rows(S.education.map(e => Object.assign({}, e, {details: [e.grade, e.details].filter(Boolean).join(". ")})), "degree", "institution", "period", "details") +
    `<h2>Research experience</h2>` + rows(S.experience, "role", "org", "period", "details") +
    `<h2>Publications</h2><ol>` + map(S.publications, p => `<li>${bold(p.authors)} (${p.year}). ${p.title}. <i>${p.journal}</i>${p.details ? ", " + p.details : ""}.${p.doi ? ` https://doi.org/${p.doi}` : ""}${p.badge ? `<span class="q">${p.badge}</span>` : ""}${/published/i.test(p.status) ? "" : ` <span class="q">${p.status}</span>`}</li>`) + `</ol>` +
    `<h2>Conference presentations</h2>` + rows(S.conferences, "title", "event", "date") +
    ((S.peerReview || []).length ? `<h2>Peer review</h2>` + rows(S.peerReview.map(r => ({journal: "Reviewer, " + r.journal, publisher: [r.publisher, r.reviews ? `${r.reviews} paper${r.reviews > 1 ? "s" : ""} reviewed${r.since ? " since " + r.since : ""}` : ""].filter(Boolean).join(" · "), years: r.years})), "journal", "publisher", "years") : "") +
    `<h2>Fieldwork</h2>` + rows(S.fieldwork, "title", "place", "", "details") +
    `<h2>Awards and scholarships</h2>` + rows(S.awards, "title", "org", "year") +
    `<h2>Methods and skills</h2>` + map(S.expertise, g => `<p class="plain"><b>${g.title}:</b> ${g.items.map(i => typeof i === "string" ? i.replace(/<[^>]+>/g, "") : `${i.label}: ${(i.tags || []).join(", ")}.`).join(" ")}</p>`) +
    `<h2>Training and certificates</h2>` + rows(S.training, "title", "org", "date") +
    `<h2>Leadership</h2>` + rows(S.leadership.flatMap(g => g.roles.map(r => ({role: r.role, org: g.org, period: r.period}))), "role", "org", "period") +
    `<h2>References</h2><p class="plain">Available on request.</p>`;
}
