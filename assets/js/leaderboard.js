// Leaderboard page: results grouped by model family as in the paper, with optional sorting and filters. All data strings are inserted with textContent.
(() => {
  const source = document.getElementById("cd-lb-data");
  if (!source) return;
  const DATA = JSON.parse(source.textContent);
  const DATASETS = DATA.datasets;
  const MODELS = DATA.models;
  const NOTES = DATA.notes || {};

  // Prediction metrics (AUC, ACC, RMSE) and the diagnostic metric (DOA) share one table.
  const METRICS = {
    auc: { label: "AUC", higher: true },
    acc: { label: "ACC", higher: true },
    rmse: { label: "RMSE", higher: false },
    doa: { label: "DOA", higher: true },
  };
  // Family order follows the paper's tables; models keep their order in data/leaderboard.json.
  const FAMILIES = ["Psychometric", "Neural", "Graph"];
  const FAMILY_LABEL = { Psychometric: "Psychometric-based", Neural: "Neural-based", Graph: "Graph-based" };

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  };
  const f4 = (v) => v.toFixed(4);

  // ---------- tooltip ----------
  const tip = $("cd-tooltip");
  function showTip(target, build) {
    tip.replaceChildren();
    build(tip);
    tip.hidden = false;
    tip.style.position = "fixed";
    tip.style.left = "0px";
    tip.style.top = "0px";
    const r = target.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    let x = r.left + r.width / 2 - t.width / 2;
    x = Math.max(8, Math.min(x, window.innerWidth - t.width - 8));
    let y = r.top - t.height - 10;
    if (y < 8) y = r.bottom + 10;
    // fixed positioning: viewport coordinates, independent of any positioned ancestor
    tip.style.position = "fixed";
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }
  const hideTip = () => { tip.hidden = true; };
  function bindTip(node, build) {
    node.addEventListener("pointerenter", () => showTip(node, build));
    node.addEventListener("pointerleave", hideTip);
    node.addEventListener("focus", () => showTip(node, build));
    node.addEventListener("blur", hideTip);
  }

  // ---------- per-dataset order (tooltips and column sorting) ----------
  // Computed over every model that has the metric, so filters hide rows without re-ranking.
  function rankMap(models, metric, ds) {
    const higher = METRICS[metric].higher;
    const vals = models.map((m) => ({ m, v: m.metrics[metric] && m.metrics[metric][ds] })).filter((x) => x.v);
    vals.sort((a, b) => (higher ? b.v[0] - a.v[0] : a.v[0] - b.v[0]));
    const out = new Map();
    vals.forEach((x, i) => {
      const prev = vals[i - 1];
      out.set(x.m.name, prev && prev.v[0] === x.v[0] ? out.get(prev.m.name) : i + 1);
    });
    return { ranks: out, n: vals.length };
  }

  // ---------- state ----------
  let metric = "auc";
  let sortKey = null; // null = the paper's groups | "name" | dataset name
  let sortDir = 1; // 1 = best first
  const stdBox = $("cd-lb-std");
  const search = $("cd-lb-search");
  const family = $("cd-lb-family");

  const metricGroup = $("cd-lb-metric");
  function radios(group, attr, onChange) {
    group.addEventListener("click", (e) => {
      const b = e.target.closest("button[role=radio]");
      if (!b) return;
      group.querySelectorAll("button[role=radio]").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      onChange(b.dataset[attr]);
    });
  }
  radios(metricGroup, "metric", (k) => { metric = k; render(); });
  stdBox.addEventListener("change", render);
  search.addEventListener("input", render);
  family.addEventListener("change", render);

  // ---------- table ----------
  const SVG = "http://www.w3.org/2000/svg";
  function sortIcon(dir) {
    // dir: 1 = best first (down arrow), -1 = reversed (up arrow), 0 = inactive (both)
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 8 12");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", `cd-lb__arrow${dir ? " is-on" : ""}`);
    const up = document.createElementNS(SVG, "path");
    up.setAttribute("d", "M4 1 7 5H1z");
    const down = document.createElementNS(SVG, "path");
    down.setAttribute("d", "M4 11 1 7h6z");
    if (dir === 1) up.setAttribute("opacity", "0.25");
    if (dir === -1) down.setAttribute("opacity", "0.25");
    svg.append(up, down);
    return svg;
  }

  function headerCell(label, key, opts = {}) {
    const th = el("th", opts.cls || "");
    th.scope = "col";
    if (!key) { th.textContent = label; return th; }
    const active = sortKey === key;
    th.setAttribute("aria-sort", active ? (sortDir === 1 ? (opts.ascending ? "ascending" : "descending") : (opts.ascending ? "descending" : "ascending")) : "none");
    const b = el("button", "cd-lb__sort");
    b.type = "button";
    b.append(el("span", "", label), sortIcon(active ? sortDir : 0));
    b.setAttribute("aria-label", `Sort by ${label}`);
    b.addEventListener("click", () => {
      // first click: best first; second: reversed; third: back to the paper's groups
      if (sortKey !== key) { sortKey = key; sortDir = 1; }
      else if (sortDir === 1) sortDir = -1;
      else { sortKey = null; sortDir = 1; }
      render();
    });
    th.append(b);
    return th;
  }

  const famTag = (family) => el("span", `cd-lb__fam cd-lb__fam--${family.toLowerCase()}`, FAMILY_LABEL[family]);

  function render() {
    hideTip();
    const M = METRICS[metric];
    const perDs = Object.fromEntries(DATASETS.map((ds) => [ds, rankMap(MODELS, metric, ds)]));

    // best value per dataset (over all models, not just the filtered ones)
    const best = {};
    DATASETS.forEach((ds) => {
      const vals = MODELS.map((m) => m.metrics[metric] && m.metrics[metric][ds]).filter(Boolean).map((v) => v[0]);
      best[ds] = M.higher ? Math.max(...vals) : Math.min(...vals);
    });

    // sorting: "best first" for each key; missing values always last, ties keep the paper's order
    const keyOf = (m) => (sortKey === "name" ? m.name.toLowerCase() : perDs[sortKey].ranks.get(m.name) ?? null);
    const sorted = !sortKey ? MODELS : MODELS.slice().sort((a, b) => {
      const ka = keyOf(a), kb = keyOf(b);
      if (ka === kb) return 0;
      if (ka === null) return 1;
      if (kb === null) return -1;
      return ka < kb ? -sortDir : sortDir;
    });

    // header
    const head = $("cd-lb-head");
    head.replaceChildren();
    head.append(headerCell("Model", "name", { cls: "cd-lb__model", ascending: true }));
    DATASETS.forEach((ds) => head.append(headerCell(ds, ds, { cls: "cd-lb__num", ascending: !M.higher })));

    // body
    const q = search.value.trim().toLowerCase();
    const fam = family.value;
    const visible = sorted.filter((m) => (!fam || m.family === fam) && (!q || m.name.toLowerCase().includes(q)));
    const table = $("cd-lb-table");
    table.querySelectorAll("tbody").forEach((b) => b.remove());
    const showStd = stdBox.checked;
    const modelRow = (m) => {
      const tr = el("tr");
      const nameCell = el("th", "cd-lb__model");
      nameCell.scope = "row";
      const note = NOTES[m.name];
      if (note) {
        const a = el("a", "cd-lb__name", m.name);
        a.href = note.url;
        nameCell.append(a);
      } else {
        nameCell.append(el("span", "cd-lb__name", m.name));
      }
      // group headings carry the family in the paper's order; a sorted list shows it on each row
      const sub = el("span", "cd-lb__sub");
      if (sortKey) sub.append(famTag(m.family));
      if (note) sub.append(el("span", "", `${sortKey ? " · " : ""}${note.venue}`));
      if (sub.childNodes.length) nameCell.append(sub);
      tr.append(nameCell);

      DATASETS.forEach((ds) => {
        const v = m.metrics[metric] && m.metrics[metric][ds];
        const td = el("td", "cd-lb__num");
        if (!m.metrics[metric]) {
          td.classList.add("is-na");
          td.textContent = "—";
          td.tabIndex = 0;
          bindTip(td, (t) => {
            t.append(el("strong", "cd-tip__value", "No DOA"));
            t.append(el("span", "cd-tip__label", m.name));
            t.append(el("span", "cd-tip__sub", "A single ability score, with no concept-level mastery to evaluate."));
          });
          tr.append(td);
          return;
        }
        if (!v) {
          td.classList.add("is-na");
          td.textContent = "OOM";
          td.tabIndex = 0;
          bindTip(td, (t) => {
            t.append(el("strong", "cd-tip__value", "Out of memory"));
            t.append(el("span", "cd-tip__label", `${m.name} · ${ds}`));
            t.append(el("span", "cd-tip__sub", "The forward pass exceeds 80 GB of GPU memory on this dataset."));
          });
          tr.append(td);
          return;
        }
        if (v[0] === best[ds]) td.classList.add("is-best");
        td.append(el("span", "cd-lb__val", f4(v[0])));
        if (showStd) td.append(el("span", "cd-lb__std", `±${f4(v[1])}`));
        td.tabIndex = 0;
        const dsRank = perDs[ds];
        bindTip(td, (t) => {
          t.append(el("strong", "cd-tip__value", `${M.label} ${f4(v[0])} ± ${f4(v[1])}`));
          t.append(el("span", "cd-tip__label", `${m.name} · ${ds}`));
          t.append(el("span", "cd-tip__sub", `Rank ${dsRank.ranks.get(m.name)} of ${dsRank.n} · 5-fold mean ± std${v[0] === best[ds] ? " · best on this dataset" : ""}`));
        });
        tr.append(td);
      });
      return tr;
    };

    const groups = sortKey
      ? [{ rows: visible }]
      : FAMILIES.map((family) => ({ family, rows: visible.filter((m) => m.family === family) })).filter((g) => g.rows.length);
    groups.forEach((g) => {
      const body = el("tbody");
      if (g.family) {
        const th = el("th", "cd-lb__group");
        th.scope = "rowgroup";
        th.colSpan = DATASETS.length + 1;
        th.append(famTag(g.family));
        const tr = el("tr");
        tr.append(th);
        body.append(tr);
      }
      body.append(...g.rows.map(modelRow));
      table.append(body);
    });
    $("cd-lb-empty").hidden = visible.length > 0;

    // caption + footnote
    const dir = M.higher ? "higher is better" : "lower is better";
    const order = sortKey ? `sorted by ${sortKey === "name" ? "model" : sortKey}` : "grouped as in the paper";
    $("cd-lb-caption").textContent =
      `${M.label} (${dir}) · ${MODELS.length} models × ${DATASETS.length} datasets · 5-fold mean · best per dataset underlined · ${order}`;
    $("cd-lb-foot").textContent = metric === "doa"
      ? "IRT has no DOA: it estimates a single ability score, not concept-level mastery."
      : "";
  }

  window.addEventListener("scroll", hideTip, { passive: true });
  $("cd-lb-table").closest(".cd-lb__wrap").addEventListener("scroll", hideTip, { passive: true });
  render();
})();
