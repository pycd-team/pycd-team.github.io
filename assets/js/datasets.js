// Datasets page: comparison chart + sample explorer. All data strings are inserted with textContent.
(() => {
  const source = document.getElementById("cd-datasets-data");
  if (!source) return;
  const DATA = JSON.parse(source.textContent);
  const LIST = DATA.list;
    const SAMPLES = DATA.samples || {};

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  };
  const fmt = (v) => Number(v).toLocaleString("en-US");
  const compact = (v) => {
    if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace(/\.0$/, "") + "M";
    if (v >= 1e4) return Math.round(v / 1e3) + "K";
    return fmt(v);
  };

  // ---------- tooltip ----------
  const tip = $("cd-tooltip");
  function showTip(target, build) {
    tip.replaceChildren();
    build(tip);
    tip.hidden = false;
    const r = target.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    let x = r.left + r.width / 2 - t.width / 2;
    x = Math.max(8, Math.min(x, window.innerWidth - t.width - 8));
    let y = r.top - t.height - 10;
    if (y < 8) y = r.bottom + 10;
    tip.style.left = `${x + window.scrollX}px`;
    tip.style.top = `${y + window.scrollY}px`;
  }
  const hideTip = () => { tip.hidden = true; };
  function bindTip(node, build) {
    node.addEventListener("pointerenter", () => showTip(node, build));
    node.addEventListener("pointerleave", hideTip);
    node.addEventListener("focus", () => showTip(node, build));
    node.addEventListener("blur", hideTip);
  }

  // ---------- segmented controls ----------
  function segmented(group, onChange) {
    group.addEventListener("click", (e) => {
      const b = e.target.closest("button[role=radio]");
      if (!b || b.disabled) return;
      group.querySelectorAll("button[role=radio]").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      onChange(b);
    });
  }
  function setChecked(group, attr, value) {
    group.querySelectorAll("button[role=radio]").forEach((x) => x.setAttribute("aria-checked", String(x.dataset[attr] === String(value))));
  }

  // ---------- comparison chart ----------
  const METRICS = {
    interactions: { label: "Interactions", get: (d) => d.stats.interactions, count: true },
    students: { label: "Learners", get: (d) => d.stats.students, count: true },
    exercises: { label: "Exercises", get: (d) => d.stats.exercises, count: true },
    kcs: { label: "Knowledge concepts", get: (d) => d.stats.kcs, count: true },
    correct_rate: { label: "Correct rate", get: (d) => d.correct_rate, count: false },
  };
  let metric = "interactions";
  const logBox = $("cd-log");

  function drawBars() {
    const m = METRICS[metric];
    const useLog = m.count && logBox.checked;
    logBox.disabled = !m.count;
    const rows = LIST.map((d) => ({ d, v: m.get(d) })).sort((a, b) => b.v - a.v);
    const max = Math.max(...rows.map((r) => r.v));
    const scale = (v) => {
      if (!m.count) return v / 100;
      if (useLog) return Math.log10(Math.max(v, 1)) / Math.log10(max);
      return v / max;
    };
    $("cd-compare-caption").textContent =
      `${m.label} ${m.count ? "after preprocessing" : "(share of correct responses)"}` +
      (m.count ? (useLog ? " · log scale" : " · linear scale") : " · 0–100%");
    const box = $("cd-bars");
    box.replaceChildren();
    rows.forEach(({ d, v }) => {
      const row = el("div", "cd-bar");
      row.setAttribute("role", "listitem");
      row.tabIndex = 0;
      row.dataset.family = d.family;
      const label = el("span", "cd-bar__label", d.name);
      const track = el("span", "cd-bar__track");
      const fill = el("span", "cd-bar__fill");
      fill.style.width = `${Math.max(scale(v) * 100, 0.6)}%`;
      track.append(fill);
      const val = el("span", "cd-bar__value", m.count ? compact(v) : `${v.toFixed(1)}%`);
      row.append(label, track, val);
      row.setAttribute("aria-label", `${d.name}: ${m.count ? fmt(v) : v.toFixed(1) + "%"}`);
      bindTip(row, (t) => {
        t.append(el("strong", "cd-tip__value", m.count ? fmt(v) : `${v.toFixed(1)}%`));
        t.append(el("span", "cd-tip__label", `${d.name} · ${m.label.toLowerCase()}`));
        if (m.count && d.original) {
          const o = d.original[metric];
          if (o !== undefined && o !== v) t.append(el("span", "cd-tip__sub", `Original: ${fmt(o)}`));
        }
      });
      row.addEventListener("click", () => selectDataset(d.key, true));
      row.addEventListener("keydown", (e) => { if (e.key === "Enter") selectDataset(d.key, true); });
      box.append(row);
    });
  }
  segmented(document.querySelector(".cd-compare .cd-segmented"), (b) => { metric = b.dataset.metric; drawBars(); });
  logBox.addEventListener("change", drawBars);
  const cmpToggle = $("cd-compare-table-toggle");
  cmpToggle.addEventListener("click", () => {
    const t = $("cd-compare-table");
    t.hidden = !t.hidden;
    cmpToggle.setAttribute("aria-expanded", String(!t.hidden));
    cmpToggle.textContent = t.hidden ? "Show table" : "Hide table";
  });

  // ---------- explorer ----------
  let current = LIST[0].key;
  let version = "stats";
  let learner = 0;
  const tabs = $("cd-ds-tabs");
  const byKey = Object.fromEntries(LIST.map((d) => [d.key, d]));

  function selectDataset(key, scroll) {
    current = key;
    learner = 0;
    version = "stats";
    tabs.querySelectorAll("[role=tab]").forEach((t) => {
      const on = t.dataset.key === key;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    renderMeta();
    renderSample();
    if (scroll) $("explorer").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  tabs.addEventListener("click", (e) => {
    const t = e.target.closest("[role=tab]");
    if (t) selectDataset(t.dataset.key);
  });
  tabs.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const all = [...tabs.querySelectorAll("[role=tab]")];
    const i = all.findIndex((t) => t.dataset.key === current);
    const next = all[(i + (e.key === "ArrowRight" ? 1 : all.length - 1)) % all.length];
    selectDataset(next.dataset.key);
    next.focus();
  });
  document.querySelectorAll("[data-explore]").forEach((b) => b.addEventListener("click", () => selectDataset(b.dataset.explore, true)));

  const versionGroup = $("cd-ex-version");
  segmented(versionGroup, (b) => { version = b.dataset.version; renderNums(); });
  const learnerGroup = $("cd-ex-learner");
  segmented(learnerGroup, (b) => { learner = Number(b.dataset.learner); renderSample(); });

  function renderMeta() {
    const d = byKey[current];
    $("cd-ex-name").textContent = d.name;
    $("cd-ex-tagline").textContent = d.tagline ? `${d.family} · ${d.tagline}` : `${d.family} benchmark`;
    const link = $("cd-ex-link");
    if (d.link) { link.href = d.link; link.hidden = false; } else { link.hidden = true; }
    const origBtn = versionGroup.querySelector("[data-version=original]");
    origBtn.disabled = !d.original;
    origBtn.title = d.original ? "" : "The source table reports one version for this dataset";
    setChecked(versionGroup, "version", "stats");
    renderNums();
  }

  function renderNums() {
    const d = byKey[current];
    const s = (version === "original" && d.original) || d.stats;
    const nums = $("cd-ex-nums");
    nums.replaceChildren();
    [["Learners", s.students], ["Exercises", s.exercises], ["KCs", s.kcs], ["Interactions", s.interactions],
     ["Avg KCs / exercise", s.avg_kcs !== undefined ? s.avg_kcs.toFixed(2) : "—"],
     ["Correct rate", `${d.correct_rate.toFixed(1)}%`]].forEach(([k, v]) => {
      const box = el("div");
      box.append(el("dt", "", k), el("dd", "", typeof v === "number" ? fmt(v) : v));
      nums.append(box);
    });
  }

  function renderSample() {
    const d = byKey[current];
    const pair = SAMPLES[current];
    const matrix = $("cd-ex-matrix");
    const tableBox = $("cd-ex-table");
    matrix.replaceChildren();
    tableBox.replaceChildren();
    setChecked(learnerGroup, "learner", learner);
    if (!pair) { $("cd-ex-score").textContent = "No sample available."; return; }
    const s = pair[learner];
    const rec = s.records;
    const right = rec.filter((r) => r.c).length;
    $("cd-ex-score").textContent = `${right} of ${rec.length} correct · ${Math.round((right / rec.length) * 100)}%`;
    $("cd-ex-note").textContent = d.sample_note || "";
    const rowsLabel = d.rows_label || "Knowledge concepts";

    // grid: label column, one column per attempt, accuracy column
    matrix.style.setProperty("--cols", rec.length);
    const head = el("div", "cd-m__corner", `${rowsLabel} ↓ · attempts →`);
    matrix.append(head);
    const colCells = rec.map(() => []);
    rec.forEach((r, i) => {
      const c = el("button", `cd-m__res ${r.c ? "is-ok" : "is-bad"}`, r.c ? "✓" : "✗");
      c.type = "button";
      c.setAttribute("aria-label", `Attempt ${i + 1}: ${r.c ? "correct" : "incorrect"}`);
      c.dataset.col = i;
      bindTip(c, (t) => attemptTip(t, d, s, r, i));
      c.addEventListener("pointerenter", () => highlightCol(i, true));
      c.addEventListener("pointerleave", () => highlightCol(i, false));
      c.addEventListener("focus", () => highlightCol(i, true));
      c.addEventListener("blur", () => highlightCol(i, false));
      colCells[i].push(c);
      matrix.append(c);
    });
    matrix.append(el("div", "cd-m__acchead", "Accuracy"));

    s.rows.forEach((name, ri) => {
      const lab = el("div", "cd-m__label", name);
      lab.title = name;
      lab.dataset.row = ri;
      matrix.append(lab);
      const hits = [];
      rec.forEach((r, ci) => {
        const on = r.k.includes(ri);
        const cell = el("div", `cd-m__cell${on ? (r.c ? " is-on" : " is-on is-miss") : ""}`);
        cell.dataset.row = ri;
        cell.dataset.col = ci;
        if (on) hits.push(r);
        colCells[ci].push(cell);
        matrix.append(cell);
      });
      const ok = hits.filter((r) => r.c).length;
      const acc = hits.length ? ok / hits.length : 0;
      const bar = el("div", "cd-m__acc");
      bar.dataset.row = ri;
      const tr = el("span", "cd-m__acctrack");
      const fill = el("span", "cd-m__accfill");
      fill.style.width = `${acc * 100}%`;
      tr.append(fill);
      bar.append(tr, el("span", "cd-m__accval", `${ok}/${hits.length}`));
      bar.tabIndex = 0;
      bar.setAttribute("aria-label", `${name}: ${ok} of ${hits.length} correct`);
      const rowNodes = [lab, bar, ...matrix.querySelectorAll(`.cd-m__cell[data-row="${ri}"]`)];
      const hl = (on) => rowNodes.forEach((n) => n.classList.toggle("is-row-hl", on));
      [lab, bar].forEach((n) => {
        n.addEventListener("pointerenter", () => hl(true));
        n.addEventListener("pointerleave", () => hl(false));
      });
      bindTip(bar, (t) => {
        t.append(el("strong", "cd-tip__value", `${Math.round(acc * 100)}% · ${ok} of ${hits.length}`));
        t.append(el("span", "cd-tip__label", name));
        t.append(el("span", "cd-tip__sub", "Observed accuracy in this sample, not a model estimate"));
      });
      matrix.append(bar);
    });

    function highlightCol(i, on) {
      colCells[i].forEach((n) => n.classList.toggle("is-col-hl", on));
      rec[i].k.forEach((ri) => matrix.querySelectorAll(`.cd-m__label[data-row="${ri}"]`).forEach((n) => n.classList.toggle("is-row-hl", on)));
    }

    // table twin
    const table = el("table", "cd-table");
    const thead = el("thead");
    const hr = el("tr");
    const cols = ["#", "Exercise", "Result", rowsLabel];
    if (rec.some((r) => r.t)) cols.push("Time");
    if (rec.some((r) => r.d)) cols.push("Difficulty");
    if (rec.some((r) => r.q)) cols.push("Exercise text");
    cols.forEach((c) => hr.append(el("th", "", c)));
    thead.append(hr);
    const tb = el("tbody");
    rec.forEach((r, i) => {
      const tr = el("tr");
      tr.append(el("td", "", String(i + 1)), el("td", "cd-mono", r.ex), el("td", "", r.c ? "✓ Correct" : "✗ Incorrect"),
        el("td", "", r.k.map((k) => s.rows[k]).join("; ")));
      if (cols.includes("Time")) tr.append(el("td", "cd-mono", r.t || ""));
      if (cols.includes("Difficulty")) tr.append(el("td", "", r.d || ""));
      if (cols.includes("Exercise text")) tr.append(el("td", "cd-table__text", r.q || ""));
      tb.append(tr);
    });
    table.append(thead, tb);
    tableBox.append(table);
  }

  function attemptTip(t, d, s, r, i) {
    t.append(el("strong", "cd-tip__value", r.c ? "✓ Correct" : "✗ Incorrect"));
    const bits = [`Attempt ${i + 1}`, `exercise ${r.ex}`];
    if (r.type) bits.push(r.type);
    if (r.d) bits.push(`difficulty ${r.d}`);
    t.append(el("span", "cd-tip__label", bits.join(" · ")));
    if (r.t) t.append(el("span", "cd-tip__sub", r.t));
    if (r.q) t.append(el("span", "cd-tip__text", r.q));
    const ul = el("ul", "cd-tip__kcs");
    r.k.forEach((k) => ul.append(el("li", "", s.rows[k])));
    t.append(ul);
  }

  const exToggle = $("cd-ex-table-toggle");
  exToggle.addEventListener("click", () => {
    const t = $("cd-ex-table");
    t.hidden = !t.hidden;
    exToggle.setAttribute("aria-expanded", String(!t.hidden));
    exToggle.textContent = t.hidden ? "Show table" : "Hide table";
  });

  window.addEventListener("scroll", hideTip, { passive: true });
  drawBars();
  selectDataset(current);
})();
