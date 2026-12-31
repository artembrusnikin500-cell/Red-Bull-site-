// Крышка банки по фотографиям настоящей: штампованная панель с валиками и насечкой, прокатанный ключ с быком, заклёпка.
// При открытии хвост ключа поднимается, носик продавливает язычок внутрь, в отверстии видно напиток.
RB.makeLid = function (THREE, { lite }) {
  const g = new THREE.Group(), PI = Math.PI, V3 = (...a) => new THREE.Vector3(...a), S = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, G = (d, w) => Math.exp(-d * d / (w * w));
  const R0 = 0.36, Y0 = 1.2, OX = 0.187, TX = 0.088;
  const edge = t => { const c = Math.cos(t), s = Math.sin(t); return Math.pow(Math.pow(Math.abs(c / (c > 0 ? 0.132 : 0.125)), 2.3) + Math.pow(Math.abs(s / 0.112), 2.3), -1 / 2.3); };
  const sdO = (x, z) => Math.hypot(x - OX, z) - edge(Math.atan2(z, x - OX));
  const cap = (x, z) => { const t = Math.min(0.19, Math.max(-0.2, x)); return Math.hypot(x - t, z) - 0.146; };
  const box = (x, z, x0, x1, w) => { const dx = Math.max(x0 - x, x - x1), dz = Math.abs(z) - w; return Math.hypot(Math.max(dx, 0), Math.max(dz, 0)) + Math.min(Math.max(dx, dz), 0); };
  function h(x, z) {
    const o = sdO(x, z), c = cap(x, z), r = Math.hypot(x, z); let y = -0.013 * (1 - S(-0.012, 0.012, c)) + 0.004 * G(c - 0.02, 0.01);
    y += 0.008 * G(o - 0.017, 0.008) - 0.005 * G(o - 0.002, 0.0035);                         // валик и насечка вокруг отверстия
    if (o < 0) y += 0.006 * (S(-0.05, -0.036, o) - S(-0.03, -0.018, o)) - 0.003 * S(-0.036, -0.05, o); // рельеф язычка
    y += 0.007 * (G(Math.abs(z) - 0.122, 0.007) * S(-0.17, -0.12, x) * S(0.03, -0.02, x));      // рёбра по бокам ключа
    y -= 0.016 * (1 - S(0.02, 0.085, Math.hypot((x + 0.255) * 1.1, z)));                        // ямка под палец
    y += 0.005 * G(r - 0.345, 0.006); return y;
  }
  const ao = (x, z) => { const r = Math.hypot(x, z), o = sdO(x, z); return (1 - 0.62 * (1 - S(-0.035, 0.04, box(x + 0.006, z - 0.012, -0.26, TX, 0.1)))) * (1 - 0.45 * S(0.335, 0.36, r)) * (1 - 0.35 * G(o - 0.002, 0.005)) * (1 - 0.18 * G(cap(x, z), 0.012)); };
  // матовый прокат: тонкие продольные риски
  const N = lite ? 512 : 1024, cv = document.createElement('canvas'); cv.width = cv.height = N; { const q = cv.getContext('2d'); q.fillStyle = 'rgb(128,150,128)'; q.fillRect(0, 0, N, N); for (let i = 0; i < N * 5; i++) { const v = 105 + Math.random() * 90 | 0; q.fillStyle = `rgba(${v},${v},${v},${0.1 + Math.random() * 0.22})`; q.fillRect(Math.random() * N * 1.4 - N * 0.4, Math.random() * N, N * (0.1 + Math.random() * 0.7), 0.6 + Math.random() * 1.1); }
    for (let i = 0; i < 26; i++) { q.strokeStyle = `rgba(210,210,210,${0.08 + Math.random() * 0.14})`; q.lineWidth = 0.7; q.beginPath(); const x = Math.random() * N, y = Math.random() * N, a = Math.random() * 7; q.moveTo(x, y); q.lineTo(x + Math.cos(a) * 60, y + Math.sin(a) * 60); q.stroke(); } }
  const tx = new THREE.CanvasTexture(cv); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8;
  const metal = (o = {}) => new THREE.MeshPhysicalMaterial({ color: '#cfd2d6', metalness: 1, roughness: 0.42, roughnessMap: tx, bumpMap: tx, bumpScale: 0.35, envMapIntensity: 1.05, vertexColors: true, side: THREE.DoubleSide, ...o });
  const panelM = metal({ metalness: 0.7, color: '#d6d8db', roughness: 0.46 }), tabM = metal({ color: '#e6e8ea', metalness: 0.82, roughness: 0.27, bumpScale: 0.12, vertexColors: false }), cutM = metal({ color: '#f0f1f3', roughness: 0.2, bumpScale: 0, vertexColors: false });
  const grid = (rows, cols, at) => { const P = [], C = [], U = [], NN = [], I = []; for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const [x, z] = at(i / rows, j / cols * PI * 2), e = 0.0012, y = h(x, z), n = V3(-(h(x + e, z) - h(x - e, z)) / (2 * e), 1, -(h(x, z + e) - h(x, z - e)) / (2 * e)).normalize(), a = ao(x, z); P.push(x, Y0 + y, z); NN.push(n.x, n.y, n.z); C.push(a, a, a); U.push(x * 1.3 + 0.5, z * 1.3 + 0.5); if (i < rows && j < cols) { const k = i * (cols + 1) + j, l = k + cols + 1; I.push(k, k + 1, l, k + 1, l + 1, l); } }
    const b = new THREE.BufferGeometry(); for (const [k, v, s] of [['position', P, 3], ['normal', NN, 3], ['color', C, 3], ['uv', U, 2]]) b.setAttribute(k, new THREE.Float32BufferAttribute(v, s)); b.setIndex(I); return b; };
  const Q = lite ? 144 : 224;
  const out = t => { const c = Math.cos(t), b = OX * c; return -b + Math.sqrt(b * b - OX * OX + R0 * R0); };
  g.add(new THREE.Mesh(grid(lite ? 60 : 96, Q, (s, t) => { const r = edge(t) + (out(t) - edge(t)) * Math.pow(s, 1.35); return [OX + Math.cos(t) * r, Math.sin(t) * r]; }), panelM));
  const ring = (fn, r, m, sq = 1) => { const c = new THREE.CatmullRomCurve3(fn, true, 'centripetal'), x = new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(96, fn.length * 3), r, 10, true), m); if (sq !== 1) x.geometry.translate(0, 0, 0); return x; };
  const around = (k, y) => Array.from({ length: 60 }, (_, i) => { const t = i / 60 * PI * 2, r = edge(t) * k; return V3(OX + Math.cos(t) * r, y, Math.sin(t) * r); });
  g.add(ring(around(1.0, Y0 - 0.0175), 0.0035, cutM));
  // язычок
  const hx = OX - 0.12, hy = Y0 - 0.014, flap = new THREE.Group(); flap.position.set(hx, hy, 0); const fl = new THREE.Mesh(grid(26, Q, (s, t) => { const r = edge(t) * 0.985 * Math.max(s, 0.001); return [OX + Math.cos(t) * r, Math.sin(t) * r]; }), panelM); fl.position.set(-hx, -hy, 0); flap.add(fl); g.add(flap);
  // внутри банки
  const inside = new THREE.Group(); inside.visible = false; g.add(inside);
  inside.add(new THREE.Mesh(new THREE.LatheGeometry([[0.358, 1.183], [0.43, 1.12], [0.49, 1.0], [0.5, 0.8]].map(p => new THREE.Vector2(...p)), 64), new THREE.MeshStandardMaterial({ color: '#5a5d63', metalness: 0.9, roughness: 0.5, side: THREE.DoubleSide, envMapIntensity: 0.35 })));
  const juiceM = new THREE.MeshPhysicalMaterial({ roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.7 }), pool = new THREE.Mesh(new THREE.CircleGeometry(0.47, 48).rotateX(-PI / 2), juiceM); pool.position.y = 1.075; inside.add(pool);

  // ключ
  const tab = new THREE.Group(), half = [[TX, 0], [0.084, 0.042], [0.066, 0.078], [0.02, 0.091], [-0.05, 0.087], [-0.12, 0.092], [-0.195, 0.105], [-0.24, 0.088], [-0.26, 0.046]], line = [...half, [-0.264, 0], ...half.slice(1).reverse().map(([x, z]) => [x, -z])];
  const bend = b => { const p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) + 0.28 * Math.max(0, -x - 0.05) ** 2 + 0.6 * Math.max(0, x - 0.05) ** 2); } b.computeVertexNormals(); return b; };
  const outline = new THREE.CatmullRomCurve3(line.map(([x, z]) => V3(x, 0, z)), true, 'centripetal'), rim = new THREE.TubeGeometry(outline, 160, 0.0115, 14, true); tab.add(new THREE.Mesh(bend(rim), tabM));
  const sh = new THREE.Shape(outline.getPoints(120).map(p => new THREE.Vector2(p.x, p.z))), win = [[-0.052, -0.046], [0.03, -0.046], [0.044, -0.03], [0.044, 0.03], [0.03, 0.046], [-0.052, 0.046], [-0.062, 0.034], [-0.062, -0.034]], bull = RB.BULL_SMALL.map(([x, y]) => [-0.166 + (y - 4) * 0.00047, (x + 137) * 0.00047]);
  const hole = (pts, tight) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => V3(x, 0, z)), true, 'catmullrom', tight), q = new THREE.Path(c.getPoints(80).map(p => new THREE.Vector2(p.x, p.z))); sh.holes.push(q); return c; };
  const wc = hole(win, 0.3); hole(bull, 0.4);
  tab.add(new THREE.Mesh(bend(new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelSize: 0.0015, bevelThickness: 0.0015, bevelSegments: 2, curveSegments: 40 }).rotateX(PI / 2)), tabM));
  tab.add(new THREE.Mesh(bend(new THREE.TubeGeometry(wc, 90, 0.0055, 10, true)), tabM));
  const ov = Array.from({ length: 40 }, (_, i) => V3(-0.168 + Math.cos(i / 40 * 2 * PI) * 0.06, 0.001, Math.sin(i / 40 * 2 * PI) * 0.074)); tab.add(new THREE.Mesh(bend(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ov, true), 90, 0.0065, 10, true)), tabM));
  const pivot = new THREE.Group(); pivot.position.set(0.04, Y0 + 0.008, 0); tab.position.set(-0.04, 0, 0); pivot.add(tab); g.add(pivot);
  // площадка и заклёпка остаются на крышке
  const tongue = new THREE.Shape(); { const a = 0.036, x0 = -0.045, x1 = 0.05, r = 0.014; tongue.moveTo(x0 + r, -a); tongue.lineTo(x1, -a); tongue.lineTo(x1, a); tongue.lineTo(x0 + r, a); tongue.quadraticCurveTo(x0, a, x0, a - r); tongue.lineTo(x0, -a + r); tongue.quadraticCurveTo(x0, -a, x0 + r, -a); }
  const tg = new THREE.Mesh(new THREE.ExtrudeGeometry(tongue, { depth: 0.003, bevelSize: 0.0015, bevelThickness: 0.0015, bevelSegments: 2 }).rotateX(PI / 2), tabM); tg.position.y = Y0 + 0.003; g.add(tg);
  const rv = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.012], [0.01, 0.0125], [0.0215, 0.012], [0.026, 0.009], [0.027, 0.004], [0.03, 0.0015], [0.035, 0]].map(p => new THREE.Vector2(...p)), 40), cutM); rv.position.y = Y0 + 0.004; g.add(rv);

  // капли напитка на крышке после открытия
  const nb = 34, wetM = new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.62, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.3, depthWrite: false }), beads = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI / 2), wetM, nb), spots = []; beads.frustumCulled = false; g.add(beads);
  for (let i = 0, k = 0; i < nb && k < 4000; k++) { const a = Math.random() * PI * 2, r = 0.33 * Math.sqrt(Math.random()), x = Math.cos(a) * r, z = Math.sin(a) * r, s = 0.004 + 0.02 * Math.random() ** 2.4; if (sdO(x, z) < s + 0.012 || box(x, z, -0.27, 0.1, 0.105) < s || spots.some(p => Math.hypot(p[0] - x, p[1] - z) < p[2] + s)) continue; spots.push([x, z, s, 0.7 + Math.random() * 0.6]); i++; }
  const M = new THREE.Matrix4(); let was = -1;
  const mouth = new THREE.Object3D(); mouth.position.set(OX + 0.01, Y0 + 0.005, 0); const spout = new THREE.Object3D(); spout.position.set(0.455, 1.288, 0); g.add(mouth, spout);
  const api = { group: g, mouth, spout,
    // lift: ключ 0…1, open: язычок 0…1, wet: мокрая крышка 0…1
    set(lift, open, wet, juice) {
      pivot.rotation.z = -1.08 * lift; pivot.position.y = Y0 + 0.008 + 0.012 * lift; flap.rotation.z = -1.32 * open; inside.visible = open > 0.001; juiceM.color.copy(juice).multiplyScalar(0.42); wetM.color.copy(juice).multiplyScalar(0.8);
      beads.visible = wet > 0.01; if (wet !== was) { was = wet; spots.forEach(([x, z, s, e], i) => { const k = Math.max(0.0001, s * Math.min(1, wet * 1.5)); M.makeScale(k, k * 0.45, k * e).setPosition(x, Y0 + h(x, z), z); beads.setMatrixAt(i, M); }); beads.instanceMatrix.needsUpdate = true; }
    } };
  api.set(0, 0, 0, new THREE.Color('#fff')); return api;
};
