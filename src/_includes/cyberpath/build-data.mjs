// Validation and derived values for the Cyber Role Map data.
// Used by src/_data/cyberpath.js at build time and by tests/check-data.mjs.

const LEVELS = ["Y", "P", "N"];
// National frameworks other than the ECSF that make a role an "Other national framework" role (dedicated role = level Y).
const NATIONAL = ["nice", "dcwf", "uk", "ca", "au", "sg"];
// Members of the International Coalition on Cyber Security Workforces that have a framework on this page.
const COALITION_MEMBERS = ["ecsf", "nice", "uk", "ca", "au", "sg"];
const STAGES_WITH_CERTS = ["practitioner", "professional", "expert"];
const REQUIRED = ["slug", "name", "short", "category", "origin", "originDetail", "altTitles", "summary",
  "mission", "skills", "deliverables", "certs", "practice", "project", "related", "fw"];

export function certSlug(name) {
  return name.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\+/g, " plus ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function build(data) {
  const errors = [];
  const err = (msg) => errors.push(msg);
  const isEmpty = (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);

  const slugs = new Set();
  const categoryIds = new Set(data.categories.map((c) => c.id));
  const originIds = Object.keys(data.origins);
  const fwKeys = data.frameworkKeys.map((f) => f.key).filter((k) => k !== "coalition");
  const stageIds = data.stages.map((s) => s.id);

  for (const s of STAGES_WITH_CERTS) if (!stageIds.includes(s)) err(`stages: missing stage "${s}"`);
  if (stageIds[0] !== "foundation") err(`stages: the first stage must be "foundation"`);

  for (const [i, p] of data.profiles.entries()) {
    const at = `profiles[${i}]${p.slug ? ` (${p.slug})` : ""}`;
    for (const f of REQUIRED) if (isEmpty(p[f])) err(`${at}: missing "${f}"`);
    if (p.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) err(`${at}: slug must be lowercase words joined by "-"`);
    if (slugs.has(p.slug)) err(`${at}: duplicate slug`);
    slugs.add(p.slug);
    if (!categoryIds.has(p.category)) err(`${at}: unknown category "${p.category}"`);
    if (!originIds.includes(p.origin)) err(`${at}: unknown origin "${p.origin}"`);
  }
  const bySlug = Object.fromEntries(data.profiles.map((p) => [p.slug, p]));

  for (const p of data.profiles) {
    const at = `profile "${p.slug}"`;
    const ecsf = p.origin === "ecsf";
    for (const r of p.related || []) if (!bySlug[r]) err(`${at}: related role "${r}" does not exist`);
    if (!ecsf) {
      if (isEmpty(p.why)) err(`${at}: non-ECSF roles need "why"`);
      if (isEmpty(p.baseProfiles)) err(`${at}: non-ECSF roles need "baseProfiles"`);
      for (const b of p.baseProfiles || []) {
        if (!bySlug[b]) err(`${at}: base profile "${b}" does not exist`);
        else if (bySlug[b].origin !== "ecsf") err(`${at}: base profile "${b}" is not an ECSF profile`);
      }
    }
    for (const st of STAGES_WITH_CERTS) {
      const list = (p.certs || {})[st];
      if (isEmpty(list)) err(`${at}: no certifications for stage "${st}"`);
      for (const c of list || []) {
        if (isEmpty(c.name)) err(`${at}: certification without a name in stage "${st}"`);
        if (c.issuer && !data.issuers[c.issuer]) err(`${at}: issuer "${c.issuer}" is not in "issuers"`);
        if (c.kind !== undefined && c.kind !== "other") err(`${at}: "${c.name}" has kind "${c.kind}" — use "other" or leave it out`);
        if (c.kind !== "other" && isEmpty(c.issuer)) err(`${at}: certification "${c.name}" needs an issuer (or kind "other" if it is not a certification)`);
      }
    }
    // Framework mapping
    for (const k of fwKeys) {
      const e = (p.fw || {})[k];
      if (!e) { err(`${at}: fw.${k} is missing`); continue; }
      if (!LEVELS.includes(e.level)) err(`${at}: fw.${k}.level must be Y, P or N`);
      if (e.level !== "N" && isEmpty(e.text)) err(`${at}: fw.${k} is ${e.level} but has no text`);
    }
    for (const k of Object.keys(p.fw || {})) if (!fwKeys.includes(k)) err(`${at}: fw.${k} is not a known framework`);
    // Origin rule: the label must agree with the mapping
    if (p.fw) {
      if (ecsf !== (p.fw.ecsf?.level === "Y")) err(`${at}: origin "ecsf" must match fw.ecsf.level "Y" (and only then)`);
      const dedicated = NATIONAL.filter((k) => p.fw[k]?.level === "Y");
      if (!ecsf && (p.origin === "framework") !== dedicated.length > 0)
        err(`${at}: origin is "${p.origin}" but dedicated roles exist in [${dedicated.join(", ")}] — ` +
            `use "framework" only when NICE, DCWF, UK, Canada, Australia or Singapore has a dedicated role (level Y)`);
    }
  }

  for (const f of data.foundation) for (const c of f.certs) {
    if (c.issuer && !data.issuers[c.issuer]) err(`foundation "${f.area}": issuer "${c.issuer}" is not in "issuers"`);
    if (c.kind !== "other" && isEmpty(c.issuer)) err(`foundation "${f.area}": certification "${c.name}" needs an issuer`);
  }
  // One certification = one name, one issuer, one page
  const certIssuer = new Map();
  const certSlugs = new Map();
  const allCerts = [
    ...data.profiles.flatMap((p) => STAGES_WITH_CERTS.flatMap((st) => ((p.certs || {})[st] || []))),
    ...data.foundation.flatMap((f) => f.certs),
  ].filter((c) => c.kind !== "other" && c.name);
  for (const c of allCerts) {
    if (certIssuer.has(c.name) && certIssuer.get(c.name) !== c.issuer)
      err(`certification "${c.name}" has two issuers: "${certIssuer.get(c.name)}" and "${c.issuer}"`);
    certIssuer.set(c.name, c.issuer);
    const sl = certSlug(c.name);
    if (certSlugs.has(sl) && certSlugs.get(sl) !== c.name)
      err(`certifications "${certSlugs.get(sl)}" and "${c.name}" would get the same page address "${sl}" — rename one`);
    certSlugs.set(sl, c.name);
  }
  for (const r of data.regulations) for (const s of r.roles)
    if (!bySlug[s]) err(`regulation "${r.name}": role "${s}" does not exist`);
  const urls = [...Object.values(data.issuers), ...data.frameworks.map((f) => f.url), ...data.frameworkKeys.map((f) => f.url)];
  for (const u of urls) if (!/^https:\/\//.test(u)) err(`URL must start with https://: ${u}`);
  if (data.profiles.filter((p) => p.origin === "ecsf").length !== 12) err(`there must be exactly 12 ECSF profiles`);

  if (errors.length) {
    throw new Error(`Cyber Role Map data has ${errors.length} problem(s):\n - ` + errors.join("\n - "));
  }

  // ---- Derived values (never edit these by hand) ----
  const profiles = data.profiles.map((p) => {
    const fw = structuredClone(p.fw);
    const members = COALITION_MEMBERS.filter((k) => fw[k].level !== "N");
    fw.coalition = {
      level: members.some((k) => fw[k].level === "Y") ? "Y" : members.length ? "P" : "N",
      text: members.length ? `Covered by ${members.length} of ${COALITION_MEMBERS.length} member frameworks on this page` : "",
    };
    const names = (lvl) => data.frameworkKeys.filter((f) => !["coalition", "sfia"].includes(f.key) && fw[f.key].level === lvl).map((f) => f.short);
    return {
      ...p,
      fw,
      coverage: { full: names("Y"), partly: names("P"), missing: names("N") },
      extension: p.origin !== "ecsf",
      fwKeys: Object.keys(fw).filter((k) => fw[k].level !== "N").join(" "),
      fwCovered: Object.keys(fw).filter((k) => k !== "coalition" && fw[k].level !== "N").length,
    };
  });
  const count = (fn) => profiles.filter(fn).length;
  const origins = Object.fromEntries(
    Object.entries(data.origins).map(([k, o]) => [k, { ...o, count: count((p) => p.origin === k) }])
  );
  const frameworkKeys = data.frameworkKeys.map((f) => ({ ...f, count: count((p) => p.fw[f.key].level !== "N") }));
  const categoryNames = Object.fromEntries(data.categories.map((c) => [c.id, c.name]));
  const categories = data.categories.map((c) => ({ ...c, count: count((p) => p.category === c.id) }));

  const frameworkCount = data.frameworkKeys.filter((f) => f.key !== "coalition").length;

  // Certifications: one page per certification, linked both ways with the roles.
  const stageInfo = Object.fromEntries(data.stages.map((s, i) => [s.id, { ...s, order: i }]));
  const certMap = new Map();
  const certEntry = (c) => {
    if (!certMap.has(c.name)) certMap.set(c.name, {
      slug: certSlug(c.name), name: c.name, issuer: c.issuer, issuerUrl: data.issuers[c.issuer], roles: [], foundation: [],
    });
    return certMap.get(c.name);
  };
  const linkCerts = (list) => list.map((c) => (c.kind === "other" ? { ...c } : { ...c, slug: certSlug(c.name) }));
  const foundation = data.foundation.map((f) => {
    for (const c of f.certs) if (c.kind !== "other") certEntry(c).foundation.push(f.area);
    return { ...f, certs: linkCerts(f.certs) };
  });
  for (const p of profiles) {
    const certs = {};
    for (const [i, st] of STAGES_WITH_CERTS.entries()) {
      certs[st] = linkCerts(p.certs[st]);
      for (const c of p.certs[st]) {
        if (c.kind === "other") continue;
        const next = STAGES_WITH_CERTS[i + 1];
        certEntry(c).roles.push({
          slug: p.slug, name: p.name, short: p.short, origin: p.origin, category: p.category,
          stage: st, stageName: stageInfo[st].name, stageOrder: stageInfo[st].order,
          next: next ? { stage: next, stageName: stageInfo[next].name, certs: linkCerts(p.certs[next]) } : null,
        });
      }
    }
    p.certs = certs;
  }
  const byName = (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  const certifications = [...certMap.values()].map((c) => ({
    ...c,
    roles: c.roles.sort((a, b) => a.stageOrder - b.stageOrder || byName(a, b)),
    count: c.roles.length,
  })).sort(byName);
  const certIssuers = [...new Set(certifications.map((c) => c.issuer))]
    .sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
    .map((name) => ({ name, fullName: (data.issuerNames || {})[name] || "", url: data.issuers[name], certs: certifications.filter((c) => c.issuer === name) }));

  // Figures for the Stats page
  const bars = (rows) => {
    const max = Math.max(1, ...rows.map((r) => r.value));
    return rows.map((r) => ({ ...r, percent: Math.round((r.value / max) * 100) }));
  };
  const top = (rows) => bars([...rows].sort((a, b) => b.value - a.value || a.label.localeCompare(b.label)).slice(0, 10));
  const roleStats = {
    added: profiles.filter((p) => ["regulation", "emerging"].includes(p.origin)).length,
    byCategory: bars(categories.map((c) => ({ label: c.name, value: c.count }))),
    byOrigin: bars(Object.values(origins).map((o) => ({ label: o.label, value: o.count }))),
    byStage: bars(STAGES_WITH_CERTS.map((id) => ({
      label: stageInfo[id].name,
      value: new Set(profiles.flatMap((p) => p.certs[id]).filter((c) => c.kind !== "other").map((c) => c.name)).size,
    }))),
    topIssuers: top(certIssuers.map((g) => ({ label: g.name, value: g.certs.length }))),
    topCerts: top(certifications.map((c) => ({ label: c.name, value: c.count }))),
  };

  // Compact data for the certification matcher (embedded as JSON on the certifications page).
  const matcher = {
    stages: STAGES_WITH_CERTS.map((id) => ({ id, name: stageInfo[id].name })),
    origins: Object.fromEntries(Object.entries(data.origins).map(([k, o]) => [k, o.label])),
    certs: Object.fromEntries(certifications.map((c) => [c.slug, { n: c.name, f: c.foundation.length > 0 }])),
    roles: profiles.map((p) => ({
      s: p.slug, n: p.short, o: p.origin,
      l: STAGES_WITH_CERTS.map((st) => p.certs[st].map((c) => (c.slug ? c.slug : { n: c.name }))),
    })),
  };
  const matcherJson = JSON.stringify(matcher).replace(/</g, "\\u003c");

  return { ...data, profiles, foundation, origins, frameworkKeys, categories, categoryNames, frameworkCount,
    certifications, certIssuers, matcherJson, roleStats };
}

