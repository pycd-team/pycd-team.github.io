"""Turn the two full-result tables in the pyCD paper appendix into data/leaderboard.json.

Usage: python3 -I tools/extract_leaderboard.py <appendix.tex> data/leaderboard.json
Reads tab:appendix-prediction-std (AUC/ACC/RMSE) and tab:appendix-doa-std (DOA/DOA@10).
Each value is stored as [mean, std]; null means the run did not finish (OOM) or the model has no output.
"""
import json, re, sys

SRC, OUT = sys.argv[1], sys.argv[2]
DATASETS = ["FrcSub", "Math1", "Math2", "ASSIST09", "ASSIST12", "Junyi", "XES3G5M"]
FAMILY = {
    "DINA": "Psychometric", "IRT": "Psychometric", "MIRT": "Psychometric",
    "NeuralCDM": "Neural", "KaNCD": "Neural", "KSCD": "Neural", "KAN2CD": "Neural",
    "RCD": "Graph", "ORCDF": "Graph", "ICDM": "Graph", "DisenGCD": "Graph", "RMCD": "Graph",
}


def strip_rev(s):
    # \rev{...} may nest one level of braces, e.g. \rev{0.8568{\tiny$\pm$0.0045}}
    prev = None
    while prev != s:
        prev = s
        s = re.sub(r"\\rev\{((?:[^{}]|\{[^{}]*\})*)\}", r"\1", s)
    return s


def table_body(tex, label):
    start = tex.index(f"\\label{{{label}}}")
    mid = tex.index("\\midrule", start)
    end = tex.index("\\bottomrule", mid)
    return tex[mid:end]


def parse(tex, label, metrics):
    rows = {}
    for line in table_body(tex, label).splitlines():
        line = line.strip()
        if not line or line.startswith("%") or "\\midrule" in line:
            continue
        line = strip_rev(line).rstrip("\\").strip()
        cells = [c.strip() for c in line.split("&")]
        name = re.sub(r"\\textbf\{([^}]*)\}", r"\1", cells[0]).strip()
        values = []
        for c in cells[1:]:
            if "OOM" in c:
                span = int(re.search(r"\\multicolumn\{(\d+)\}", c).group(1))
                values += [None] * span
                continue
            m = re.search(r"(\d\.\d+)\D*?\$\\pm\$\s*(\d\.\d+)", c)
            assert m, (name, c)
            values.append([float(m.group(1)), float(m.group(2))])
        assert len(values) == len(DATASETS) * len(metrics), (name, len(values))
        rows[name] = {
            metric: {ds: values[i * len(metrics) + j] for i, ds in enumerate(DATASETS)}
            for j, metric in enumerate(metrics)
        }
    return rows


tex = open(SRC, encoding="utf-8").read()
pred = parse(tex, "tab:appendix-prediction-std", ["auc", "acc", "rmse"])
diag = parse(tex, "tab:appendix-doa-std", ["doa", "doa10"])

models = []
for name in pred:
    entry = {"name": name, "family": FAMILY[name], "metrics": dict(pred[name])}
    entry["metrics"].update(diag.get(name, {"doa": None, "doa10": None}))
    models.append(entry)

json.dump({"datasets": DATASETS, "models": models}, open(OUT, "w", encoding="utf-8"), indent=1)
print(f"{len(models)} models; DOA rows for {len(diag)}")
