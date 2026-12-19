"""Pick two real learners per dataset from the local raw files and write a small JSON for the site.

Usage: python3 -I extract_samples.py <CD-datasets dir> <output json>
Learner ids are dropped; learners are shown as "A" (higher accuracy) and "B" (lower accuracy).
"""
import csv, io, json, re, sys, zipfile
from collections import OrderedDict, defaultdict

ROOT, OUT = sys.argv[1], sys.argv[2]
csv.field_size_limit(10**9)
MAX_REC = 16


def clean_text(s, n=160):
    s = re.sub(r"\$\$(.*?)\$\$", r"\1", s or "")
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"\\frac\{([^{}]*)\}\{([^{}]*)\}", r"\1/\2", s)
    for k, v in {"\\times": "×", "\\div": "÷", "\\bot": "⊥", "\\cdot": "·", "\\pi": "π", "\\le": "≤", "\\ge": "≥",
                 "\\ne": "≠", "\\angle": "∠", "\\triangle": "△", "\\parallel": "∥", "\\circ": "°", "\\left": "", "\\right": "",
                 "\\text": "", "\\%": "%", "\\underline": "____", "\\pm": "±", "\\mathrm": "", "\\quad": " "}.items():
        s = re.sub(re.escape(k) + r"(?![a-zA-Z])", v, s)
    s = re.sub(r"\$(.*?)\$", r"\1", s)
    s = s.replace("{", "").replace("}", "").replace("^", "")
    s = re.sub(r"\s+", " ", s).strip()
    return s[: n - 1] + "…" if len(s) > n else s


def build_sample(records, label):
    """records: list of dict(ex, kcs[list of names], c, t?, q?, d?)."""
    rows = OrderedDict()
    for r in records:
        for k in r["kcs"]:
            rows.setdefault(k, len(rows))
    out = []
    for r in records:
        o = {"ex": str(r["ex"]), "k": [rows[k] for k in r["kcs"]], "c": int(r["c"])}
        for f in ("t", "q", "d", "type"):
            if r.get(f) not in (None, ""):
                o[f] = r[f]
        out.append(o)
    acc = sum(r["c"] for r in records) / len(records)
    return {"learner": label, "rows": list(rows), "records": out, "accuracy": round(acc, 3)}


def pick(by_user, lo=12, hi=40, max_rows=8, take=MAX_REC):
    """Return (strong, weak) record lists: first learner in file order meeting each band."""
    strong = weak = None
    for recs in by_user.values():
        if not (lo <= len(recs) <= hi):
            continue
        recs = recs[:take]
        nrows = len({k for r in recs for k in r["kcs"]})
        if nrows < 3 or nrows > max_rows or any(not r["kcs"] for r in recs):
            continue
        acc = sum(r["c"] for r in recs) / len(recs)
        if strong is None and 0.75 <= acc <= 0.9:
            strong = recs
        elif weak is None and 0.35 <= acc <= 0.6:
            weak = recs
        if strong and weak:
            break
    assert strong and weak, "no learners found"
    return strong, weak


def matrix_dataset(name, n_items):
    d = f"{ROOT}/{name}"
    q = [list(map(int, l.split())) for l in open(f"{d}/q.txt") if l.strip()][:n_items]
    names = []
    for l in open(f"{d}/qnames.txt", encoding="utf-8", errors="replace").read().splitlines()[1:]:
        parts = l.split("\t", 1)
        if len(parts) == 2:
            names.append(parts[1].strip().rstrip(",.").strip())
    rows = [l.split() for l in open(f"{d}/{name}.txt") if l.strip()]
    by_user = OrderedDict()
    for i, r in enumerate(rows):
        resp = [float(x) for x in r[:n_items]]
        by_user[i] = [
            {"ex": j + 1, "kcs": [names[k] for k, v in enumerate(q[j]) if v], "c": int(resp[j] >= 1)}
            for j in range(n_items)
        ]
    return pick(by_user, lo=n_items, hi=n_items, max_rows=len(names), take=n_items)


def assist09():
    by_user = OrderedDict()
    with open(f"{ROOT}/assist2009/skill_builder_data_corrected_collapsed.csv", encoding="latin-1") as f:
        for r in csv.DictReader(f):
            if r["original"] != "1" or not r["skill_name"] or r["skill_name"] == "NA":
                continue
            by_user.setdefault(r["user_id"], []).append(
                {"ex": r["problem_id"], "kcs": [r["skill_name"]], "c": int(r["correct"]), "_o": int(r["order_id"])})
    for v in by_user.values():
        v.sort(key=lambda x: x["_o"])
        for x in v:
            x.pop("_o")
    return pick(by_user, lo=14, hi=60, max_rows=6)


def zip_csv(path, limit):
    with zipfile.ZipFile(path) as z:
        name = [n for n in z.namelist() if n.endswith(".csv")][0]
        with z.open(name) as raw:
            reader = csv.DictReader(io.TextIOWrapper(raw, encoding="latin-1", newline=""))
            for i, r in enumerate(reader):
                if i >= limit:
                    break
                yield r


def assist12():
    by_user = OrderedDict()
    for r in zip_csv(f"{ROOT}/assist2012/2012-2013-data-with-predictions-4-final.zip", 600_000):
        if r["original"] != "1" or not r["skill"]:
            continue
        by_user.setdefault(r["user_id"], []).append(
            {"ex": r["problem_id"], "kcs": [r["skill"]], "c": int(float(r["correct"]) >= 1),
             "t": r["start_time"][:16], "type": r["problem_type"]})
    for v in by_user.values():
        v.sort(key=lambda x: x["t"])
    return pick(by_user, lo=14, hi=80, max_rows=6)


def junyi():
    # The raw log has no exercise-to-concept table, so rows are exercises here.
    by_user = OrderedDict()
    for r in zip_csv(f"{ROOT}/junyi/junyi_ProblemLog_original.zip", 800_000):
        by_user.setdefault(r["user_id"], []).append(
            {"ex": r["exercise"], "kcs": [r["exercise"].replace("_", " ")], "c": int(r["correct"] == "true"),
             "_t": int(r["time_done"])})
    for v in by_user.values():
        v.sort(key=lambda x: x["_t"])
        for x in v:
            import datetime as dt
            x["t"] = dt.datetime.utcfromtimestamp(x.pop("_t") / 1e6).strftime("%Y-%m-%d %H:%M")
    return pick(by_user, lo=14, hi=80, max_rows=6)


def xes3g5m():
    with zipfile.ZipFile(f"{ROOT}/peiyou/peiyou.zip") as z:
        qm = {}
        for r in csv.DictReader(io.TextIOWrapper(z.open("peiyou/q_matrix.csv"), encoding="utf-8")):
            qm[r["question_id"]] = [f"KC {c.strip()}" for c in r["concept_ids"].strip("[]").split(",") if c.strip()]
        by_user = OrderedDict()
        for r in csv.DictReader(io.TextIOWrapper(z.open("peiyou/train_valid.csv"), encoding="utf-8")):
            by_user.setdefault(r["user_id"], []).append(
                {"ex": r["question_id"], "kcs": qm.get(r["question_id"], []), "c": int(float(r["correct"]) >= 1)})
    # Learners here span many concepts early on; keep attempts on each learner's four most-practised ones.
    focused = OrderedDict()
    for u, recs in by_user.items():
        cnt = defaultdict(int)
        for r in recs:
            for k in r["kcs"]:
                cnt[k] += 1
        top = set(sorted(cnt, key=lambda k: -cnt[k])[:4])
        focused[u] = [r for r in recs if r["kcs"] and set(r["kcs"]) <= top]
    return pick(focused, lo=14, hi=400, max_rows=6)


def mathcd(path, english=False):
    by_user = OrderedDict()
    with open(path, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            if r.get("is_deleted") == "1":
                continue
            kcs = r.get("kc_en") if english else r.get("kc")
            kcs = [k.strip() for k in (kcs or "").split("_") if k.strip()] if not english else \
                  [k.strip() for k in re.split(r"[;_]", kcs or "") if k.strip()]
            q = r.get("question_en") if english else r.get("question")
            by_user.setdefault(r["user_id"], []).append(
                {"ex": r["question_id"][:8], "kcs": kcs, "c": int(r["is_correct"] == "1"),
                 "t": r["created_at"][:16], "q": clean_text(q), "d": r.get("difficulty")})
    for v in by_user.values():
        v.sort(key=lambda x: x["t"])
    return pick(by_user, lo=12, hi=60, max_rows=8)


jobs = {
    "frcsub": lambda: matrix_dataset("frcsub", 20),
    "math1": lambda: matrix_dataset("math1", 15),
    "math2": lambda: matrix_dataset("math2", 16),
    "assist09": assist09,
    "assist12": assist12,
    "junyi": junyi,
    "xes3g5m": xes3g5m,
    "grade3": lambda: mathcd(f"{ROOT}/Grade3/grade_3_data_en.csv", english=True),
    "math50k": lambda: mathcd(f"{ROOT}/Math50k/grade_4_5_data.csv"),
    "midmath": lambda: mathcd(f"{ROOT}/MidMath/grade_7_data.csv"),
}
only = sys.argv[3:] or list(jobs)
try:
    result = json.load(open(OUT))
except FileNotFoundError:
    result = {}
for key in only:
    a, b = jobs[key]()
    result[key] = [build_sample(a, "A"), build_sample(b, "B")]
    s = result[key]
    print(f"{key:9s} A: {len(s[0]['records'])} rec, {len(s[0]['rows'])} rows, acc {s[0]['accuracy']}"
          f" | B: {len(s[1]['records'])} rec, {len(s[1]['rows'])} rows, acc {s[1]['accuracy']}", flush=True)
    json.dump(result, open(OUT, "w"), ensure_ascii=False, separators=(",", ":"))
