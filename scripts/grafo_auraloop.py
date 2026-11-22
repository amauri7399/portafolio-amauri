"""Genera el grafo de conocimiento de AuraLoop para el portafolio.

Lee el repo real (archivos versionados + nuevos no ignorados), cuenta líneas, agrupa por módulo y
conecta dos archivos cuando uno menciona el nombre del otro (clase, componente o módulo). Calcula el
acomodo con un layout de fuerzas y guarda un JSON compacto que pinta SystemGraph.svelte.

Uso:  python scripts/grafo_auraloop.py "<ruta al repo AuraLoop>"
"""
import json, re, subprocess, sys, math, random
from collections import defaultdict
from pathlib import Path
import networkx as nx

REPO = Path(sys.argv[1])
SALIDA = Path(__file__).resolve().parent.parent / "src" / "lib" / "data" / "auraloop-graph.json"

EXT = {".kt", ".py", ".ts", ".js", ".cjs", ".mjs", ".svelte", ".cpp", ".h", ".glsl"}
FUERA = re.compile(r"node_modules|third_party|/build/|debug_frames|\.min\.js|/dist/|/\.svelte-kit/|__pycache__|/venv/")

# (prefijo de ruta, clave, etiqueta es, etiqueta en). El primero que coincide gana.
MODULOS = [
    ("app/src/main/java/com/example/ui/theme", "tema", "Tema · cristal", "Theme · glass"),
    ("app/src/main/java/com/example/ui/studio", "studio", "Studio", "Studio"),
    ("app/src/main/java/com/example/ui", "ui", "Pantallas", "Screens"),
    ("app/src/main/java/com/example/parallax", "motor", "Motor de fondo (GL)", "Wallpaper engine (GL)"),
    ("app/src/main/java/com/example/service", "motor", "Motor de fondo (GL)", "Wallpaper engine (GL)"),
    ("app/src/main/java/com/example/lenticular", "lenticular", "Lenticular", "Lenticular"),
    ("app/src/main/java/com/example/ai", "ai", "4D en el teléfono", "On-device 4D"),
    ("app/src/main/cpp", "ai", "4D en el teléfono", "On-device 4D"),
    ("app/src/main/java/com/example/backend", "backend", "Backend app", "App backend"),
    ("app/", "app", "App Android", "Android app"),
    ("web/dashboard", "dashboard", "Panel admin", "Admin dashboard"),
    ("sitio/", "sitio", "Sitio web", "Website"),
    ("web/", "sitio", "Sitio web", "Website"),
    ("functions/", "functions", "Cloud Functions", "Cloud Functions"),
    ("firebase/", "functions", "Cloud Functions", "Cloud Functions"),
    ("tools/pc-4d-worker", "worker", "Worker 4D (GPU)", "4D worker (GPU)"),
    ("tools/fondos-ia", "fondos", "Fábrica de fondos", "Wallpaper factory"),
    ("tools/upscale", "fondos", "Fábrica de fondos", "Wallpaper factory"),
    ("tools/", "tools", "Herramientas", "Tools"),
]


def modulo(ruta):
    for pref, clave, es, en in MODULOS:
        if ruta.startswith(pref):
            return clave, es, en
    return None


def archivos():
    out = subprocess.run(["git", "-C", str(REPO), "ls-files", "--cached", "--others", "--exclude-standard"],
                         capture_output=True, text=True, encoding="utf-8").stdout.splitlines()
    for r in out:
        p = REPO / r
        if Path(r).suffix in EXT and not FUERA.search("/" + r) and p.is_file() and modulo(r):
            yield r, p


nodos, textos = [], {}
for r, p in archivos():
    try:
        t = p.read_text(encoding="utf-8", errors="ignore")
    except OSError:
        continue
    lineas = t.count("\n") + 1
    if lineas < 3:
        continue
    clave, es, en = modulo(r)
    nodos.append({"ruta": r, "mod": clave, "lin": lineas, "stem": Path(r).stem})
    textos[r] = t

# Conexiones: el archivo A menciona el nombre (stem) del archivo B. Stems genéricos fuera.
GENERICOS = {"index", "main", "utils", "util", "config", "types", "app", "page", "layout", "server", "test",
             "models", "store", "api", "init", "__init__", "constants", "helpers", "+page", "+layout", "+server"}
por_stem = defaultdict(list)
for n in nodos:
    s = n["stem"]
    if len(s) >= 5 and s.lower() not in GENERICOS:
        por_stem[s].append(n["ruta"])

palabra = re.compile(r"[A-Za-z_][A-Za-z0-9_]{4,}")
aristas = set()
for n in nodos:
    tokens = set(palabra.findall(textos[n["ruta"]]))
    for tok in tokens & por_stem.keys():
        for dest in por_stem[tok]:
            if dest != n["ruta"]:
                aristas.add(tuple(sorted((n["ruta"], dest))))

# Layout: un hub por módulo atado al centro + archivos atados a su hub y entre sí.
G = nx.Graph()
idx = {n["ruta"]: i for i, n in enumerate(nodos)}
mods = sorted({n["mod"] for n in nodos})
for m in mods:
    G.add_node("M:" + m)
    G.add_edge("M:" + m, "HUB", weight=0.25)
for n in nodos:
    G.add_node(n["ruta"])
    G.add_edge(n["ruta"], "M:" + n["mod"], weight=3.0)
for a, b in aristas:
    mismo = nodos[idx[a]]["mod"] == nodos[idx[b]]["mod"]
    G.add_edge(a, b, weight=0.35 if mismo else 0.02)

random.seed(7)
pos = nx.spring_layout(G, k=0.085, iterations=320, weight="weight", seed=7)
xs = [p[0] for p in pos.values()]; ys = [p[1] for p in pos.values()]
x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
def norm(p):
    return round((p[0] - x0) / (x1 - x0), 4), round((p[1] - y0) / (y1 - y0), 4)

etiqueta = {}
for _, clave, es, en in MODULOS:
    etiqueta.setdefault(clave, (es, en))
salida = {
    "stats": {"files": len(nodos), "lines": sum(n["lin"] for n in nodos), "links": len(aristas), "modules": len(mods)},
    "hub": norm(pos["HUB"]),
    "modules": [],
    "nodes": [],
    "edges": [],
}
for m in mods:
    miembros = [n for n in nodos if n["mod"] == m]
    salida["modules"].append({"id": m, "es": etiqueta[m][0], "en": etiqueta[m][1], "p": norm(pos["M:" + m]),
                              "files": len(miembros), "lines": sum(n["lin"] for n in miembros)})
mi = {m: i for i, m in enumerate(mods)}
for n in nodos:
    x, y = norm(pos[n["ruta"]])
    salida["nodes"].append([x, y, mi[n["mod"]], n["lin"]])
salida["edges"] = [[idx[a], idx[b]] for a, b in sorted(aristas)]

SALIDA.write_text(json.dumps(salida, separators=(",", ":")), encoding="utf-8")
s = salida["stats"]
print(f"{s['files']} archivos · {s['lines']:,} líneas · {s['links']:,} conexiones · {s['modules']} módulos → {SALIDA} ({SALIDA.stat().st_size//1024} KB)")
