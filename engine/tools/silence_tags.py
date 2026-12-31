"""Shared helpers for documentary silent beats ([silence: ...] tags).

Tag syntax (seconds; "s" suffix optional):
  [silence: 4]
  [silence: 4 sfx=bomber_flyover,bomb_whistle,explosion]
  [silence: 5 sfx=bomber_flyover@0, bomb_whistle@1.8:-4, explosion_near@3.2]
Each cue is name[@offsetSeconds][:gainDb]. Offsets are relative to the start of the silence.
"""
import difflib, json, os, re, sys

SILENCE_RE = re.compile(r"\[\s*silence\s*(?::\s*([^\]]*?))?\s*\]", re.I)

ALIASES = {
    "explosion": "explosion_near", "bomb": "explosion_near", "bombs": "explosion_near",
    "bomber": "bomber_flyover", "plane": "plane_pass", "whistle": "bomb_whistle",
    "gunfire": "firefight_ambience", "machine_gun": "machine_gun_burst", "rifle": "rifle_volley",
    "artillery": "artillery_distant", "breathing": "heavy_breathing", "heave": "crowd_heave",
    "footsteps": "footsteps_march", "march": "footsteps_march", "waves": "sea_waves",
    "gallop": "horse_gallop", "battle_cry": "crowd_battle_cry", "fire": "fire_crackle",
}

VISUALS = {
    "bomber_flyover": "bomber", "plane_pass": "bomber", "bomb_whistle": "bomber",
    "explosion_near": "bomber", "explosion_far": "bomber", "artillery_distant": "artillery",
    "rifle_volley": "firefight", "machine_gun_burst": "firefight", "firefight_ambience": "firefight",
    "stone_drag": "stone", "rope_creak": "stone", "crowd_heave": "stone", "grunts": "stone", "heavy_breathing": "stone",
    "footsteps_march": "march", "horse_gallop": "gallop", "sword_clash": "battle", "crowd_battle_cry": "battle",
    "sea_waves": "sea", "boat_engine": "sea", "wind": "wind", "fire_crackle": "fire",
}

with open(os.path.join(os.path.dirname(__file__), "..", "web", "actions.json"), encoding="utf8") as catalog:
    ACTIONS = {entry["id"]: entry for entry in json.load(catalog)}
VISUALS.update({key: name for name, action in ACTIONS.items() for key in action["keys"]})
SEQUENCES = {tuple(cue[0] for cue in action["sfx"]): name for name, action in reversed(list(ACTIONS.items()))}

# Default cue offsets (fraction of the silence, or seconds) when the tag gives no offsets.
DEFAULT_PATTERNS = {
    "bomber": [("bomber_flyover", 0.0), ("bomb_whistle", 0.42), ("explosion_near", 0.74)],
}

DEFAULT_DB = {
    "bomber_flyover": -7, "plane_pass": -8, "bomb_whistle": -8, "explosion_near": -3, "explosion_far": -7,
    "artillery_distant": -8, "rifle_volley": -6, "machine_gun_burst": -6, "firefight_ambience": -7,
    "stone_drag": -7, "rope_creak": -9, "crowd_heave": -8, "grunts": -8, "heavy_breathing": -9,
}


def parse_tag(body):
    body = (body or "").strip()
    dur = 4.0
    sfx = []
    visual = None
    m = re.match(r"([0-9]*\.?[0-9]+)\s*s?\b", body)
    rest = body
    if m:
        dur = float(m.group(1))
        rest = body[m.end():]
    if dur <= 0:
        raise ValueError("silence duration must be positive: " + body)
    for part in re.split(r"\s+", rest.strip()):
        if not part:
            continue
        if part.lower().startswith("visual="):
            visual = part.split("=", 1)[1].strip().lower()
            continue
        if part.lower().startswith("sfx="):
            part = part[4:]
        for cue in [c for c in part.split(",") if c.strip()]:
            cm = re.match(r"^([A-Za-z0-9_/]+)(?:@([0-9]*\.?[0-9]+)\s*s?)?(?::\s*(?:db=)?(-?[0-9]*\.?[0-9]+)\s*(?:db)?)?$", cue.strip(), re.I)
            if not cm:
                raise ValueError("Cannot parse silence SFX cue: " + cue)
            name = cm.group(1).lower()
            name = ALIASES.get(name, name)
            item = {"name": name}
            if cm.group(2) is not None:
                item["offset"] = float(cm.group(2))
            if cm.group(3) is not None:
                item["db"] = float(cm.group(3))
            sfx.append(item)
    return {"dur": dur, "sfx": sfx, "visual": visual}


def recipe_metadata():
    """Find SFX folders: current project, the script's own kit, and the project's linked kit."""
    here = os.path.dirname(os.path.abspath(__file__))
    dirs = []
    candidates = [os.path.abspath(a) for a in sys.argv[1:] if not a.startswith("-") and os.path.isdir(a)]
    candidates.append(os.path.dirname(here))
    candidates.append(os.getcwd())
    for p in candidates:
        if os.path.isdir(os.path.join(p, "assets", "sfx")):
            dirs.append(os.path.join(p, "assets", "sfx"))
    dirs.append(os.path.abspath(os.path.join(here, "..", "..", "assets", "sfx")))
    for p in candidates:
        try:
            with open(os.path.join(p, "kit-location.json"), encoding="utf-8-sig") as f:
                eng = json.load(f).get("engine")
            if eng:
                dirs.append(os.path.abspath(os.path.join(eng, "..", "assets", "sfx")))
        except (OSError, ValueError):
            pass
    return list(dict.fromkeys(dirs))


def load_recipe(name):
    for d in recipe_metadata():
        p = os.path.join(d, "recipes", name + ".json")
        if os.path.isfile(p):
            try:
                with open(p, encoding="utf-8-sig") as f:
                    return json.load(f)
            except (OSError, ValueError):
                pass
    return {}


def warn_missing(name):
    dirs = recipe_metadata()
    for d in dirs:
        if any(os.path.isfile(os.path.join(d, name + ext)) for ext in (".wav", ".ogg", ".mp3", ".flac")):
            return
        if os.path.isfile(os.path.join(d, "recipes", name + ".json")):
            print("WARNING: SFX '" + name + "' has a recipe but no WAV. Run: node kit.mjs sfx build " + name, file=sys.stderr)
            return
    known = set()
    for d in dirs:
        rd = os.path.join(d, "recipes")
        if os.path.isdir(rd):
            known.update(f[:-5] for f in os.listdir(rd) if f.endswith(".json"))
    known = known or set(VISUALS)
    tokens = set(name.split("_"))
    def score(n):
        return difflib.SequenceMatcher(None, name, n).ratio() + 0.45 * len(tokens & set(n.split("_")))
    best = sorted(known, key=lambda n: (-score(n), n))[0]
    print("WARNING: Missing SFX '" + name + "'. Closest existing recipe: " + best +
          ". Create it with: node kit.mjs sfx new " + name + " --from " + best, file=sys.stderr)


def visual_for(sfx, forced=None):
    if forced:
        return forced
    sequence = tuple(c["name"] for c in sfx)
    if sequence in SEQUENCES:
        return SEQUENCES[sequence]
    for c in sfx:
        v = VISUALS.get(c["name"]) or load_recipe(c["name"]).get("visual")
        if v:
            return v
    return "wind"


def finish_cues(beat):
    """Fill default offsets and gains."""
    dur = beat["dur"]
    sfx = beat["sfx"]
    visual = {"battle": "battle_ancient", "sea": "sea_storm"}.get(beat.get("visual"), beat.get("visual"))
    if not sfx and visual in ACTIONS:
        sfx.extend({"name": name, "offset": round(offset * dur / 5, 3)}
                   for name, offset in ACTIONS[visual]["sfx"])
    n = len(sfx)
    for i, c in enumerate(sfx):
        if "offset" not in c:
            c["offset"] = 0.0 if n <= 1 else round(min(dur - 0.3, i * dur / n), 3)
        c["offset"] = max(0.0, float(c["offset"]))
        warn_missing(c["name"])
        if "db" not in c:
            c["db"] = DEFAULT_DB.get(c["name"], -9)
    beat["visual"] = visual_for(sfx, beat.get("visual"))
    return beat


def strip_silence_tags(text):
    return SILENCE_RE.sub(" ", text)


def script_events(text):
    """Return list of ('words', count) and ('silence', tagdict) in script order, ignoring comment lines."""
    lines = [l for l in text.splitlines() if not l.strip().startswith("#")]
    s = "\n".join(lines)
    out = []
    pos = 0
    for m in SILENCE_RE.finditer(s):
        w = len(s[pos:m.start()].split())
        if w:
            out.append(("words", w))
        out.append(("silence", parse_tag(m.group(1))))
        pos = m.end()
    w = len(s[pos:].split())
    if w:
        out.append(("words", w))
    return out


def write_silences(project, silences, source):
    data = {"source": source, "silences": silences}
    with open(os.path.join(project, "voice", "silences.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    web = os.path.join(project, "web")
    os.makedirs(web, exist_ok=True)
    with open(os.path.join(web, "silences.js"), "w", encoding="utf-8") as f:
        f.write("// Generated silent-beat timeline.\nexport const SILENCES = " + json.dumps(silences, ensure_ascii=False) + ";\n")
