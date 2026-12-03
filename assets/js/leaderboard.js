// Leaderboard page: sortable, filterable results table. All data strings are inserted with textContent.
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
  const FAMILY_LABEL = { Psychometric: "Psychometric", Neural: "Neural", Graph: "Graph-based" };

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  };
  const f4 = (v) => v.toFixed(4);
  const f2 = (v) => v.toFixed(2);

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

  // ---------- ranking ----------
  // Ranks are always computed over every model that has the metric, so filters hide rows without re-ranking.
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

  function buildRows(metric) {
    // Every model keeps its row; a model without this metric (IRT has no DOA) gets no rank.
    const scored = MODELS.filter((m) => m.metrics[metric]);
    const perDs = Object.fromEntries(DATASETS.map((ds) => [ds, rankMap(scored, metric, ds)]));
    // Under DOA, also rank the same models by AUC so the two orders can be compared side by side.
    const aucPerDs = Object.fromEntries(DATASETS.map((ds) => [ds, rankMap(scored, "auc", ds)]));
    const avg = (src, m) => {
      const rs = DATASETS.map((ds) => src[ds].ranks.get(m.name)).filter((r) => r !== undefined);
      return rs.length ? { value: rs.reduce((a, b) => a + b, 0) / rs.length, count: rs.length } : null;
    };
    return {
      perDs,
      rows: MODELS.map((m) => ({ m, avg: avg(perDs, m), aucAvg: avg(aucPerDs, m) })),
    };
  }

  // ---------- state ----------
  let metric = "auc";
  let sortKey = "avg"; // "avg" | "aucAvg" | dataset name | "name"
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
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = 1; }
      render();
    });
    if (opts.title) b.title = opts.title;
    th.append(b);
    return th;
  }

  function render() {
    hideTip();
    const M = METRICS[metric];
    const { perDs, rows } = buildRows(metric);
    const diag = metric === "doa";
    if (!diag && sortKey === "aucAvg") sortKey = "avg";

    // best value per dataset (over all models, not just the filtered ones)
    const best = {};
    DATASETS.forEach((ds) => {
      const vals = rows.map((r) => r.m.metrics[metric] && r.m.metrics[metric][ds]).filter(Boolean).map((v) => v[0]);
      best[ds] = M.higher ? Math.max(...vals) : Math.min(...vals);
    });

    // sorting: "best first" for each key; missing values always last
    const keyOf = (r) => {
      if (sortKey === "avg") return r.avg ? r.avg.value : null;
      if (sortKey === "aucAvg") return r.aucAvg ? r.aucAvg.value : null;
      if (sortKey === "name") return r.m.name.toLowerCase();
      const v = r.m.metrics[metric] && r.m.metrics[metric][sortKey];
      return v ? perDs[sortKey].ranks.get(r.m.name) : null;
    };
    const sorted = rows.slice().sort((a, b) => {
      const ka = keyOf(a), kb = keyOf(b);
      if (ka === null && kb === null) return 0;
      if (ka === null) return 1;
      if (kb === null) return -1;
      if (ka < kb) return -sortDir;
      if (ka > kb) return sortDir;
      return (a.avg ? a.avg.value : 99) - (b.avg ? b.avg.value : 99);
    });
    // rank shown in the first column follows the active sort key
    const rankOf = (r) => {
      if (sortKey === "avg" || sortKey === "aucAvg") {
        const key = sortKey;
        if (!r[key]) return null;
        return rows.filter((x) => x[key] && x[key].value < r[key].value).length + 1;
      }
      if (sortKey === "name") return null;
      return perDs[sortKey].ranks.get(r.m.name) ?? null;
    };

    // header
    const head = $("cd-lb-head");
    head.replaceChildren();
    head.append(
      headerCell("#", null, { cls: "cd-lb__rank" }),
      headerCell("Model", "name", { cls: "cd-lb__model", ascending: true }),
      headerCell("Avg rank", "avg", { cls: "cd-lb__avg", ascending: true, title: `Mean of per-dataset ${M.label} ranks` }),
    );
    if (diag) head.append(headerCell("AUC rank", "aucAvg", { cls: "cd-lb__avg", ascending: true, title: "Mean per-dataset AUC rank among the same models" }));
    DATASETS.forEach((ds) => head.append(headerCell(ds, ds, { cls: "cd-lb__num", ascending: !M.higher })));

    // body
    const q = search.value.trim().toLowerCase();
    const fam = family.value;
    const visible = sorted.filter((r) => (!fam || r.m.family === fam) && (!q || r.m.name.toLowerCase().includes(q)));
    const body = $("cd-lb-body");
    body.replaceChildren();
    const showStd = stdBox.checked;
    visible.forEach((r) => {
      const tr = el("tr");
      const rank = rankOf(r);
      if (rank === 1) tr.className = "is-top";
      tr.append(el("td", "cd-lb__rank", rank ?? "—"));

      const nameCell = el("th", "cd-lb__model");
      nameCell.scope = "row";
      const note = NOTES[r.m.name];
      if (note) {
        const a = el("a", "cd-lb__name", r.m.name);
        a.href = note.url;
        nameCell.append(a);
      } else {
        nameCell.append(el("span", "cd-lb__name", r.m.name));
      }
      const sub = el("span", "cd-lb__sub");
      sub.append(el("span", `cd-lb__fam cd-lb__fam--${r.m.family.toLowerCase()}`, FAMILY_LABEL[r.m.family]));
      if (note) sub.append(el("span", "", ` · ${note.venue}`));
      nameCell.append(sub);
      tr.append(nameCell);

      const avgCell = (stat, label) => {
        const td = el("td", "cd-lb__avg");
        if (!stat) { td.classList.add("is-na"); td.textContent = "—"; return td; }
        td.append(el("span", "cd-lb__avgval", f2(stat.value)));
        if (stat.count < DATASETS.length) td.append(el("span", "cd-lb__mark", "†"));
        td.tabIndex = 0;
        bindTip(td, (t) => {
          t.append(el("strong", "cd-tip__value", `${label} ${f2(stat.value)}`));
          t.append(el("span", "cd-tip__label", r.m.name));
          t.append(el("span", "cd-tip__sub", `Mean of per-dataset ranks over ${stat.count} dataset${stat.count === 1 ? "" : "s"}`));
        });
        return td;
      };
      tr.append(avgCell(r.avg, `${M.label} avg rank`));
      if (diag) tr.append(avgCell(r.aucAvg, "AUC avg rank"));

      DATASETS.forEach((ds) => {
        const v = r.m.metrics[metric] && r.m.metrics[metric][ds];
        const td = el("td", "cd-lb__num");
        if (!r.m.metrics[metric]) {
          td.classList.add("is-na");
          td.textContent = "—";
          td.tabIndex = 0;
          bindTip(td, (t) => {
            t.append(el("strong", "cd-tip__value", "No DOA"));
            t.append(el("span", "cd-tip__label", r.m.name));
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
            t.append(el("span", "cd-tip__label", `${r.m.name} · ${ds}`));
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
          t.append(el("span", "cd-tip__label", `${r.m.name} · ${ds}`));
          t.append(el("span", "cd-tip__sub", `Rank ${dsRank.ranks.get(r.m.name)} of ${dsRank.n} · 5-fold mean ± std${v[0] === best[ds] ? " · best on this dataset" : ""}`));
        });
        tr.append(td);
      });
      body.append(tr);
    });
    $("cd-lb-empty").hidden = visible.length > 0;

    // caption + footnote
    const dir = M.higher ? "higher is better" : "lower is better";
    $("cd-lb-caption").textContent =
      `${M.label} (${dir}) · ${rows.length} models × ${DATASETS.length} datasets · 5-fold mean · best per dataset underlined`;
    const foot = [];
    if (rows.some((r) => r.avg && r.avg.count < DATASETS.length)) foot.push("† Averaged over the datasets the model finished; OOM runs are excluded.");
    if (diag) foot.push("IRT has no DOA: it estimates a single ability score, not concept-level mastery. AUC rank ranks the same 11 models by AUC, so the two columns show how prediction and diagnosis order them differently.");
    $("cd-lb-foot").textContent = foot.join(" ");
  }

  window.addEventListener("scroll", hideTip, { passive: true });
  $("cd-lb-table").closest(".cd-lb__wrap").addEventListener("scroll", hideTip, { passive: true });
  render();
})();
