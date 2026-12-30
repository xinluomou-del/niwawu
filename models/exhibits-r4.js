const slim={"OBJ-01": {"path": "./lite/OBJ-01.glb", "bytes": 124732, "triangles": 16388, "sha256": "a07085d728f778a67cfa04a1fa3833de7d0869bdfda5a3c9a698252bab1af580"}, "OBJ-02": {"path": "./lite/OBJ-02.glb", "bytes": 125592, "triangles": 16388, "sha256": "1bbbd2ba6ce73042b50f133b6b97c78922a362e493e3a38c4526b4894b5851dd"}, "OBJ-03": {"path": "./lite/OBJ-03.glb", "bytes": 127316, "triangles": 16388, "sha256": "117d9a030fe53620b26124fc68e787bde82dcd7b54afc6da4423d556b8c0b140"}, "IP-01": {"path": "./lite/IP-01.glb", "bytes": 263816, "triangles": 22727, "sha256": "b8c8862ca1c5f7db6c6fd8db60c0e1f7084b7ae60e836070ebabddd0e94437da"}, "IP-02": {"path": "./lite/IP-02.glb", "bytes": 295732, "triangles": 26348, "sha256": "a3f0452eb8402a188f67b6a5b057770e6d1712cd5d94b8b2b254e7598bfb0418"}, "IP-03": {"path": "./lite/IP-03.glb", "bytes": 307808, "triangles": 27975, "sha256": "b9e1e461c10da7d49f4779648594fef4b82727dbae0d5e011de9214f2f8716e0"}, "IP-04": {"path": "./lite/IP-04.glb", "bytes": 279576, "triangles": 24693, "sha256": "9e0f21781780d85ac2ae2742e21fc4a12248d47a7fbc01e071181b6be8017499"}};
const studies = { "OBJ-01": { "full": { "path": "./fast/OBJ-01.glb", "sha256": "66ba366b64d605662008b3bce357550e08b8947b76f3ef7a3a3df4a39bbd34f1", "bytes": 788708, "triangles": 115e3 }, "compact": { "path": "./fast/mobile/OBJ-01.glb", "sha256": "eb41af658dbe220abc448c235ab4b673efe3a6c1e87b0ab5f16e4feacdb6a5af", "bytes": 344404, "triangles": 48200 }, "reference": "A09" }, "OBJ-02": { "full": { "path": "./fast/OBJ-02.glb", "sha256": "35bd7a24c714489d8ec73e5ea5bc08f341a35188e16cfa4a799cba45a2b6f805", "bytes": 796716, "triangles": 115e3 }, "compact": { "path": "./fast/mobile/OBJ-02.glb", "sha256": "cae7bd9fac4e51be127bd0be374df2b5aa01d423e5a31a46f170e6222bdaa7eb", "bytes": 349736, "triangles": 48200 }, "reference": "A08" }, "OBJ-03": { "full": { "path": "./fast/OBJ-03.glb", "sha256": "aab1c38926773764dd441c927913663d4279c3a6bf4edfbafe36d1a154f1e6d9", "bytes": 808540, "triangles": 115e3 }, "compact": { "path": "./fast/mobile/OBJ-03.glb", "sha256": "d748cb1d7c8248c9b1642fd456dc0962ae94d3f7d09f5776fbad4bc7dcf65f37", "bytes": 353924, "triangles": 48200 }, "reference": "A20" } };
const review = { "IP-01": { "compact": { "path": "./fast/mobile/IP-01.glb", "sha256": "3969906c7838454ef14a7928f92cad13c5f8be234f00fa2e221ba78ad38f0c7b", "bytes": 677524, "triangles": 41776 }, "full": { "path": "./fast/IP-01.glb", "sha256": "963787add94d99a15548a832918c9b556e5cc45f27924e9dad06387544de5294", "bytes": 1822576, "triangles": 97374 } }, "IP-02": { "compact": { "path": "./fast/mobile/IP-02.glb", "sha256": "26bbaa239883b8531090ca6d9fde17e968b6dc2468b0b1622d2698525c03d02e", "bytes": 755676, "triangles": 48518 }, "full": { "path": "./fast/IP-02.glb", "sha256": "4f83478a97f0070e86304e105e8300b9fe640464638140ad130297806b54a084", "bytes": 2005056, "triangles": 109516 } }, "IP-03": { "compact": { "path": "./fast/mobile/IP-03.glb", "sha256": "ad274f05aae8f190de572ec56eb4ad1e08492837820877560758c6fe98332f57", "bytes": 762820, "triangles": 47804 }, "full": { "path": "./fast/IP-03.glb", "sha256": "96b9a6f1a73dd0a2328b1918a60f958025c6da0e1e6ac08bf43b4e7c2d66b0ba", "bytes": 2038800, "triangles": 109662 } }, "IP-04": { "compact": { "path": "./fast/mobile/IP-04.glb", "sha256": "c3a3e3b5744475ca0416c59f75c69323ecc5609517598f38e5cef2af6fa3e890", "bytes": 715656, "triangles": 44158 }, "full": { "path": "./fast/IP-04.glb", "sha256": "88ea1c0db9bb8d69d87df896cb6f7514aa3eddeced21111a5c713b20874121f0", "bytes": 1932236, "triangles": 102222 } } };
const slots = [
  ["OBJ-01", "双角尖底泥哇呜", "A09"],
  ["OBJ-02", "鱼形泥哇呜", "A08"],
  ["OBJ-03", "六圈粗陶泥哇呜", "A20"],
  ["IP-01", "哇宝 · 泥土 EARTH", "A15"],
  ["IP-02", "哇宝 · 山野 NATURE", "A02 / A22"],
  ["IP-03", "哇宝 · 暖阳 SUNSHINE", "A02 / A26"],
  ["IP-04", "哇宝 · 音律 MELODY", "A02 / A24"]
];
const approved = {
  // 'OBJ-01': {verified:true, sha256:'...', credit:'...', hotspots:[]}
};
const catalog = Object.freeze(slots.map(([id, name, reference]) => Object.freeze({
  id,
  name,
  reference,
  path: "./glb/" + id + ".glb",
  verified: false,
  sha256: null,
  credit: null,
  hotspots: [],
  preview: review[id] || null,
  ...approved[id]
})));
const settings = Object.freeze({
  // An authored PBR roughness is preserved unless a deliberate override is supplied.
  roughness: null,
  metalness: null,
  exposure: 1,
  sky: "#F2E9D9",
  ground: "#75462F",
  hemisphere: 1.5,
  key: "#fff2dc",
  keyPower: 2.1,
  fill: "#D8B98C",
  fillPower: 0.64,
  accent: "#D5A344",
  accentPower: 0.35
});
const loaded = /* @__PURE__ */ new Map(), pending = /* @__PURE__ */ new Map();
const enabled = () => {
  var _a, _b;
  return !document.hidden && deviceProfile().tier !== "poster" && !((_a = navigator.connection) == null ? void 0 : _a.saveData) && !/^(slow-2g|2g)$/.test(((_b = navigator.connection) == null ? void 0 : _b.effectiveType) || "");
};
function keep(path, bytes) {
  loaded.delete(path);
  loaded.set(path, bytes);
  const limit = window.nwwLite ? 640000 : deviceProfile().tier === "full" ? 82e5 : 33e5;
  let total = 0;
  for (const b of loaded.values()) total += b.byteLength;
  while (total > limit && loaded.size > 1) {
    let oldest = loaded.keys().next().value;
    total -= loaded.get(oldest).byteLength;
    loaded.delete(oldest);
  }
}
function bytesOf(item, signal, warm2 = false) {
  if (signal == null ? void 0 : signal.aborted) return Promise.reject(new Error("cancelled"));
  const url = item.path;
  if (loaded.has(url)) {
    const b = loaded.get(url);
    keep(url, b);
    return Promise.resolve(b.slice(0));
  }
  let task = pending.get(url);
  if (!task || task.ac.signal.aborted) {
    const ac = new AbortController(), timer = setTimeout(() => ac.abort(), 32e3);
    task = { ac, count: 0, complete: false };
    pending.set(url, task);
    task.req = (async () => {
      const reply = await fetch(new URL(url, import.meta.url), { credentials: "same-origin", signal: ac.signal, priority: warm2 ? "low" : "high" });
      if (!reply.ok) throw Error("HTTP " + reply.status);
      const b = await reply.arrayBuffer();
      if (b.byteLength !== item.bytes || !crypto.subtle) throw Error("size or digest");
      const sha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", b)), (x) => x.toString(16).padStart(2, "0")).join("");
      if (sha !== item.sha256.toLowerCase()) throw Error("fingerprint");
      if (!ac.signal.aborted) keep(url, b);
      return b;
    })().finally(() => {
      task.complete = true;
      clearTimeout(timer);
      if (pending.get(url) === task) pending.delete(url);
    });
  }
  task.count++;
  return new Promise((ok, bad) => {
    let done = false;
    function release() {
      if (done) return false;
      done = true;
      signal == null ? void 0 : signal.removeEventListener("abort", cancel);
      task.count--;
      if (task.count === 0 && !task.complete) task.ac.abort();
      return true;
    }
    function cancel() {
      if (release()) bad(new Error("cancelled"));
    }
    signal == null ? void 0 : signal.addEventListener("abort", cancel, { once: true });
    task.req.then((b) => {
      if (release()) ok(b.slice(0));
    }, (err) => {
      if (release()) bad(err);
    });
  });
}
function loadEngine() {
  return import("./view-r3.js");
}
function warm(id) {
  var _a, _b, _c;
  if (!enabled()) return;
  const tier = deviceProfile().tier === "full" ? "full" : "compact";
  const item = ((_a = studies[id]) == null ? void 0 : _a[tier]) || ((_c = (_b = catalog.find((x) => x.id === id)) == null ? void 0 : _b.preview) == null ? void 0 : _c[tier]);
  if (!item) return;
  return Promise.all([loadEngine(), bytesOf(item, null, true)]).catch(() => null);
}
addEventListener("pagehide", () => {
  for (const item of pending.values()) item.ac.abort();
  loaded.clear();
});
const sessions = /* @__PURE__ */ new WeakMap();
const idle = () => {
};
const standby = (id, reason) => ({ id, ready: false, reason, dispose: idle, rotate: idle, zoom: idle, reset: idle, setAudioLevel: idle });
function deviceProfile(device = navigator, width = innerWidth) {
  var _a;
  const small = width < 760 || matchMedia("(pointer:coarse) and (max-width:1024px)").matches;
  const low = Boolean((_a = device.connection) == null ? void 0 : _a.saveData) || (device.deviceMemory || 8) <= 2 || (device.hardwareConcurrency || 8) <= 3;
  const middle = small || (device.deviceMemory || 8) <= 4 || (device.hardwareConcurrency || 8) <= 6;
  const tier = window.nwwLite ? "poster" : window.nwwHQ ? "full" : low ? "poster" : middle ? "compact" : "full";
  return {
    tier,
    maxRatio: window.nwwLite ? 1 : low ? 1 : middle ? 1.25 : 1.75,
    antiAlias: tier === "full",
    maxBytes: (middle || low ? 8 : 22) * 1024 * 1024,
    maxTriangles: middle || low ? 65e3 : 2e5,
    maxTexture: middle || low ? 2048 : 4096
  };
}
async function checkRuntime() {
  const { REVISION, GLTFLoader, OrbitControls } = await loadEngine();
  return { three: REVISION, loader: typeof GLTFLoader === "function", controls: typeof OrbitControls === "function" };
}
function closeModel(host) {
  var _a;
  (_a = sessions.get(host)) == null ? void 0 : _a.dispose();
}
async function openModel(id, options = {}) {
  var _a;
  const { host, poster, onStatus, onCue, signal } = options;
  const slot = catalog.find((it) => it.id === id);
  const profile = deviceProfile();
  const study = window.nwwLite ? slim[id] : (_a = studies[id]) == null ? void 0 : _a[profile.tier === "full" ? "full" : "compact"];
  const item = study && (slot == null ? void 0 : slot.reference) === studies[id].reference ? { ...slot, ...study, credit: "单视图造型研究 · " + slot.reference } : slot;
  const status = (state, reason = "", detail = null) => onStatus == null ? void 0 : onStatus({ id, state, reason, detail });
  const fallback = (reason) => {
    status("poster", reason);
    return standby(id, reason);
  };
  if (host) closeModel(host);
  if (!item) return fallback("unknown");
  if (!study && !item.verified || !item.credit || !/^[a-f0-9]{64}$/i.test(item.sha256 || "")) return fallback("unverified");
  if (!(host instanceof HTMLElement) || (poster == null ? void 0 : poster.contains(host))) return fallback("container");
  if (profile.tier === "poster" && !options.manual) return fallback("economy");
  if (signal == null ? void 0 : signal.aborted) return fallback("cancelled");
  const ac = new AbortController();
  let mounted, cancelled = false;
  const originallyHidden = poster == null ? void 0 : poster.hidden;
  function dispose() {
    if (cancelled) return;
    cancelled = true;
    ac.abort();
    mounted == null ? void 0 : mounted.dispose();
    signal == null ? void 0 : signal.removeEventListener("abort", dispose);
    if (sessions.get(host) === session) {
      if (poster) poster.hidden = originallyHidden;
      sessions.delete(host);
    }
  }
  const session = { dispose };
  sessions.set(host, session);
  signal == null ? void 0 : signal.addEventListener("abort", dispose, { once: true });
  const timer = setTimeout(() => ac.abort(), 32e3);
  try {
    status("loading");
    const [bytes, { createView }] = await Promise.all([bytesOf(item, ac.signal), loadEngine()]);
    if (bytes.byteLength > profile.maxBytes) throw Error("size");
    if (ac.signal.aborted || cancelled) throw Error("cancelled");
    mounted = await createView(bytes, {
      host,
      label: item.name,
      profile,
      lighting: { ...settings, ...options.lighting },
      hotspots: item.hotspots,
      signal: ac.signal,
      onCue: (hotspot) => onCue == null ? void 0 : onCue({ id, hotspot }),
      onLost: () => {
        dispose();
        status("poster", "context-lost");
      }
    });
    if (ac.signal.aborted || cancelled) {
      mounted.dispose();
      throw Error("cancelled");
    }
    if (poster) poster.hidden = true;
    status("ready", "", mounted.metrics);
    return {
      id,
      get ready() {
        return !cancelled;
      },
      rotate: mounted.rotate,
      zoom: mounted.zoom,
      reset: mounted.reset,
      setAudioLevel: mounted.setAudioLevel,
      dispose,
      metrics: mounted.metrics
    };
  } catch (error) {
    if (cancelled) return standby(id, "cancelled");
    const why = ac.signal.aborted ? "timeout" : error.message;
    dispose();
    return fallback(why);
  } finally {
    clearTimeout(timer);
  }
}
async function spiritBytes(id, tier, signal) {
  var _a;
  const item = catalog.find((i) => i.id === id && /^IP-0[1-4]$/.test(i.id));
  const p = window.nwwLite ? slim[id] : (_a = item == null ? void 0 : item.preview) == null ? void 0 : _a[tier];
  if (!p || !["full", "compact"].includes(tier)) throw Error("not admitted");
  const compact = tier === "compact";
  if (p.bytes > (compact ? 2e6 : 5e6) || p.triangles > (compact ? 65e3 : 12e4)) throw Error("profile");
  const bytes = await bytesOf(p, signal);
  return { bytes, entry: { ...p, id, tier, maxTex: 2048 } };
}
export {
  catalog,
  checkRuntime,
  closeModel,
  deviceProfile,
  openModel,
  settings,
  spiritBytes,
  warm
};
