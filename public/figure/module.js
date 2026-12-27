/**
 * Module: a sealed equipment module, opened. A lid, three boards and a tray.
 * The pointer's x sets how far it comes apart; its y picks a layer, which
 * slides out and takes the bright edge. One board has an empty socket: the
 * missing piece is the fault, and it is where the eye starts at rest.
 */
const {
  Cam, clamp, facing, fit, lerp, open, poly, prism, proj, ringAt, rings, rrect, run,
  spring, stepS, tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const W = 104, D = 80, R = 9, OUT = 32, STEP = 45;
const NAMES = ["fix", "logs", "events", "pod", "rollout"];
const TALL = [15, 3.4, 3.4, 3.4, 8];
/** Clear space above each layer at rest: uneven, so the still frame is already coming apart. */
const REST = [9, 17, 9, 15];
const FAULT = 1;
/** What stands on each board: [x0, y0, x1, y1, height]. The faulty board is one short. */
const PARTS = [
  [],
  [[12, 12, 44, 34, 5], [12, 46, 30, 66, 4]],
  [[14, 14, 34, 64, 4], [48, 14, 90, 36, 5], [48, 48, 68, 64, 3]],
  [[14, 14, 60, 42, 5], [72, 14, 90, 64, 4], [14, 54, 34, 66, 3]],
  [[36, 32, 68, 48, 5]],
];
const SOCKET = [52, 40, 90, 66];

/** Where layer i's underside sits when every gap is `gap(j)`. */
function floorOf(i, gap) {
  let z = 0;
  for (let j = 0; j < i; j++) z += TALL[j] + gap(j);
  return z;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let wide = value;

  // Fitted to the widest pose, with the nearest layer slid out.
  const C = Cam(45, 0.5, 1.5);
  const reach = floorOf(4, () => 22) + TALL[4];
  fit(C, [[0, 0, 0], [W, D + OUT, 0], [W, 0, 0], [0, D + OUT, 0], [0, 0, reach], [W, 0, reach]], 200, 166);
  const P = proj(C), front = facing(C);
  const gapAt = (j, t) => lerp(REST[j], wide, t);

  /** Every path of layer i, standing at z and slid out by y. */
  function pose(i, z, y) {
    const Q = (a, b, c) => P(a, b + y, c + z);
    const [ring, inner] = rings(0, 0, W, D, R, i === 0 ? 3 : 1.8);
    const out = { body: prism(Q, front, ring, inner, 0, TALL[i]), marks: [], parts: [] };
    if (i === 0) {
      // the tray: a rim, the far wall's foot, and a finger pull in the front
      out.marks.push(poly(ringAt(Q, inner, TALL[0])), open(ringAt(Q, run(inner, (q) => !front(q)), TALL[0] - 5)));
      out.marks.push(poly(rrect(W / 2 - 13, 4.5, W / 2 + 13, 9.5, 2.4, 5).map((q) => Q(q.u, D, q.v))));
    }
    for (const [x0, y0, x1, y1, h] of PARTS[i]) {
      const [a, b] = rings(x0, y0, x1, y1, 2.6, 1.2);
      out.parts.push(prism(Q, front, a, b, TALL[i], TALL[i] + h));
    }
    if (i === FAULT) out.socket = [0, 3.2].map((k) => poly(ringAt(Q, rrect(SOCKET[0] + k, SOCKET[1] + k, SOCKET[2] - k, SOCKET[3] - k, 2.6, 5), TALL[i])));
    return out;
  }

  const g = mk("g", {}, svg);
  const layers = NAMES.map((_name, i) => {
    const grp = mk("g", {}, g), body = solid(grp);
    const marks = i === 0 ? [mk("path", { class: "nf" }, grp), mk("path", { class: "nf lo" }, grp), mk("path", { class: "nf lo" }, grp)] : [];
    const socket = i === FAULT ? [mk("path", { class: "nf" }, grp), mk("path", { class: "nf lo" }, grp)] : [];
    const parts = PARTS[i].map(() => solid(grp));
    return { body, marks, socket, parts, slide: tween(i === FAULT ? OUT : 0), last: "" };
  });

  function draw(i, z, y) {
    const l = layers[i], key = z.toFixed(2) + "/" + y.toFixed(2);
    if (key === l.last) return;
    l.last = key;
    const q = pose(i, z, y);
    put(l.body, q.body);
    l.marks.forEach((el, k) => el.setAttribute("d", q.marks[k]));
    l.socket.forEach((el, k) => el.setAttribute("d", q.socket[k]));
    l.parts.forEach((s, k) => put(s, q.parts[k]));
  }

  const apart = spring(0);
  const B = register(stage, (dt, now) => {
    let moving = stepS(apart, dt);
    layers.forEach((l, i) => {
      draw(i, floorOf(i, (j) => gapAt(j, apart.x)), tval(l.slide, now));
      if (!tdone(l.slide, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  let act = -1;
  /** Slides layer a out and hands it the bright edge; -1 gives both back to the fault. */
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), on = a < 0 ? FAULT : a, from = act < 0 ? FAULT : act;
    act = a;
    layers.forEach((l, i) => {
      tset(l.slide, i === on ? OUT : 0, now, Math.abs(i - from) * STEP);
      l.body.sil.classList.toggle("hi", i === on);
    });
    layers[FAULT].socket[0].classList.toggle("hi", on === FAULT);
    read.textContent = a < 0 ? "rest" : NAMES[a];
    B.wake();
  }
  layers[FAULT].body.sil.classList.add("hi");
  layers[FAULT].socket[0].classList.add("hi");

  /** The layer nearest the pointer's height, in the pose the module is heading for: never the pose on screen. */
  function hit(y) {
    let best = 0, near = Infinity;
    for (let i = 0; i < NAMES.length; i++) {
      const z = floorOf(i, (j) => gapAt(j, apart.t)) + TALL[i] / 2;
      const d = Math.abs(P(W / 2, D / 2, z)[1] + 22 - y);
      if (d < near) { near = d; best = i; }
    }
    return best;
  }

  bag.add(pointer(stage, {
    move: ([x, y]) => { apart.t = clamp((x - 90) / 220, 0, 1); setActive(hit(y)); B.wake(); },
    leave: () => { apart.t = 0; setActive(-1); B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { wide = v; layers.forEach((l) => { l.last = ""; }); B.wake(); },
    /** The page's own buttons choose a layer by name, for hands without a pointer. */
    pick: (name) => { const i = NAMES.indexOf(name); apart.t = i < 0 ? 0 : 0.6; setActive(i); B.wake(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "module",
  means: "An equipment module opened into five layers: the one under the pointer slides out, and one board has an empty socket.",
  rules: [1, 4, 5, 8],
  range: [15, 19, 22],
  tour: [[150, 90], [220, 150], [270, 210], null],
  mount,
});
