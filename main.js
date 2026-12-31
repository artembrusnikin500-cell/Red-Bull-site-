(async function () {
  const $ = s => document.querySelector(s), F = RB.flavors, N = F.length;
  const stage = $('#stage'), track = $('.track'), canvas = $('#gl'), hero = $('#hero'), copy = $('.copy');
  const panel = $('#insidePanel'), facts = [...document.querySelectorAll('#facts li')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const inOut = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const outBack = x => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
  const outExpo = x => 1 - Math.pow(2, -10 * clamp(x));

  /* ---------- Загрузка ---------- */
  let renderer; const THREE = window.THREE;
  try {
    await Promise.all([
      ...[['700 80px Jost', 'WINTER'], ['800 80px Jost', 'Red Bull'], ['400 80px Jost', 'EDITION'], ['500 80px Jost', 'mind'], ['italic 500 80px Bitter', 'Kiwi']].map(a => document.fonts.load(...a).catch(() => {})),
      document.fonts.load('700 80px Jost', 'АРБУЗ').catch(() => {})]);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    console.error(e);
    $('#loader p').textContent = 'Не удалось запустить 3D. Попробуйте открыть сайт в Chrome, Safari или Edge.';
    return;
  }
  const lite = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
  const V = (...a) => new THREE.Vector3(...a);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.98;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60), CAM = 6.9;
  camera.position.z = CAM;

  /* ---------- Студийный свет ---------- */
  const grey = new THREE.DataTexture(new Uint8Array([120, 125, 135, 255]), 1, 1); grey.needsUpdate = true;
  const envU = { value: grey };
  {
    const env = new THREE.Scene(), add = (c, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.42, 0.44, 0.5), side: THREE.BackSide })));
    add('#fff', 9, 3, 12, -9, 1, 4); add('#fff', 6, 1.6, 12, 9, 0, 3); add('#fff', 5, 12, 5, 0, 11, 1);
    add('#fff', 2.2, 5, 5, 3, 3, 12); add('#fff', 3, 3, 10, 7, 0, -9); add('#000', 1, 2.5, 14, -5, 0, 10); add('#fff', 0.7, 14, 6, 0, -11, 0);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0.02).texture; scene.environmentIntensity = 0.8;
    // Настоящая фотостудия (HDRI, Poly Haven, CC0): отражения на металле, льду и соке
    try { const s = atob(await RB.fetchPack('lib/studio.js', 'studio')), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      const d = new THREE.RGBELoader().parse(u.buffer), t = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type); t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = true; t.needsUpdate = true; t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = pm.fromEquirectangular(t).texture; envU.value = t; } catch (e) { console.warn('Студийный свет не загрузился, использую запасной', e); }
    pm.dispose();
  }
  const key = new THREE.DirectionalLight('#fff', 1.5); key.position.set(-3, 4, 5); scene.add(key);
  const glow = new THREE.HemisphereLight('#fff', '#fff', 0.35); scene.add(glow);

  /* ---------- Волна: одна и та же для фона и этикетки ---------- */
  const U = { uP: { value: 1 }, uT: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uFo: { value: new THREE.Vector2() } };
  const WAVE = `uniform float uP,uT; uniform vec2 uRes;
    float waveD(vec2 q){ float a=.075*sin(3.1416*clamp(uP,0.,1.)); float x=q.x*uRes.x/uRes.y;
      return mix(-.16,1.16,uP)+a*(sin(x*5.+uT*4.)+.55*sin(x*11.-uT*5.5)+.3*sin(x*23.+uT*7.))-q.y; }`;
  const col = () => ({ value: new THREE.Color() });
  const bgU = { ...U, bA: col(), lA: col(), dA: col(), wA: col(), bB: col(), lB: col(), dB: col(), wB: col(), jB: col(),
    tA: { value: null }, tB: { value: null }, uWord: { value: 1 }, uShift: { value: new THREE.Vector2() }, uCan: { value: new THREE.Vector4(0, 0, 0.2, 0.5) }, uGl: { value: new THREE.Vector4() }, uGh: { value: 0.5 }, uGj: col() };
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: `${WAVE}
      uniform vec3 bA,lA,dA,wA,bB,lB,dB,wB,jB; uniform sampler2D tA,tB; uniform float uWord; uniform vec2 uShift; uniform vec4 uCan,uGl; uniform float uGh; uniform vec3 uGj;
      vec3 side(vec2 q, vec3 b, vec3 l, vec3 d, vec3 w, sampler2D t, float rip){
        float asp=uRes.x/uRes.y; vec2 c=(q-uCan.xy*.5-.5)*vec2(asp,1.);
        float r=length(c-vec2(0.,.08));
        vec3 k=mix(l,b,smoothstep(.0,.62,r)); k=mix(k,d,smoothstep(.45,1.15,r+(.5-q.y)*.25));
        vec2 s=q+uShift+vec2(rip,rip*.6);
        float m=texture2D(t,s).a*step(0.,s.x)*step(s.x,1.)*step(0.,s.y)*step(s.y,1.);
        vec2 o=s+vec2(-.007,.013); float sh=(texture2D(t,o,3.).a+texture2D(t,o+vec2(-.006,.012),5.).a)*.5; k*=1.-.42*sh*uWord*step(0.,s.x)*step(s.x,1.);   // тень от букв на стене
        float up=texture2D(t,s+vec2(.0009,-.0016)).a, dn=texture2D(t,s-vec2(.0009,-.0016)).a; vec3 face=vec3(.97)*(1.02-.2*smoothstep(.15,.95,r))*mix(vec3(1.),l,.07); face*=1.+.05*(dn-up);
        return mix(k,face,m*uWord); }
      void main(){
        vec2 q=gl_FragCoord.xy/uRes; float d=waveD(q);
        float near=exp(-abs(d)*16.)*step(.001,uP)*step(uP,.999);
        float rip=near*.022*sin(q.y*70.+uT*9.);
        float m=smoothstep(-.0015,.0015,d);
        vec3 k=mix(side(q,bA,lA,dA,wA,tA,rip),side(q,bB,lB,dB,wB,tB,rip),m);
        float hb=.045+.012*sin(q.x*17.+uT*5.)+.008*sin(q.x*41.-uT*7.), bx=clamp(d/hb,0.,1.), on=step(0.,d)*step(d,hb)*step(uP,.999);
        float nn=1.-2.*bx, lt=pow(clamp(1.-abs(nn-.45),0.,1.),9.); vec3 liq=jB*(.3+.75*clamp(.5+nn*.6,0.,1.))+lt*.75+jB*.5*pow(bx,4.);   // гребень волны сока
        k=mix(k,liq,on);
        vec2 p=(q*2.-1.-uCan.xy)*vec2(uRes.x/uRes.y,1.)-vec2(.17,-.1);   // мягкая тень банки
        vec2 b=abs(p)-uCan.zw+.1; float sd=length(max(b,0.))+min(max(b.x,b.y),0.)-.1;
        k*=1.-.34*(1.-smoothstep(-.22,.3,sd))*uWord;
        if(uGl.w>0.){ vec2 g=(q*2.-1.-uGl.xy)*vec2(uRes.x/uRes.y,1.)-vec2(.13,-.07); vec2 e=abs(g)-vec2(uGl.z,uGh)+.08; float s=length(max(e,0.))+min(max(e.x,e.y),0.)-.08, a=(1.-smoothstep(-.18,.2,s))*uGl.w; k*=1.-.26*a; k+=uGj*.1*a*smoothstep(-.9,.3,-g.y/uGh); }   // тень стакана с цветным отсветом напитка
        k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.006;
        gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }` }));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  /* ---------- Банка ---------- */
  const can = new THREE.Group(), spin = new THREE.Group(); can.add(spin); scene.add(can);
  const cap = RB.makeLid(THREE, { lite }), lid = cap.group, mouth = cap.mouth; spin.add(lid);
  const lathe = (pts, m) => { const x = new THREE.Mesh(new THREE.LatheGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p, 0)), false, 'centripetal').getPoints(pts.length * 5).map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), lite ? 128 : 200), m); spin.add(x); return x; };
  const alu = new THREE.MeshPhysicalMaterial({ color: '#dfe3ea', metalness: 1, roughness: 0.17, envMapIntensity: 1.15, side: THREE.DoubleSide });
  const labelU = { mA: { value: null }, mB: { value: null } };
  const labelMat = new THREE.MeshPhysicalMaterial({ metalness: 0.5, roughness: 0.32, clearcoat: 0.55, clearcoatRoughness: 0.07, envMapIntensity: 1.05 });
  labelMat.defines = { USE_UV: '' };
  let dropTex;
  { // конденсат: точные наклоны поверхности каждой капли (r, g), маска (b) и тень под каплей (a)
    const R = Math.random, w = lite ? 1024 : 1536, h = Math.round(w * 2.462 / 1.665), D = new Uint8Array(w * h * 4), k = w / 1.665, spots = [];
    for (let i = 0; i < D.length; i += 4) D[i] = D[i + 1] = 128;
    const drop = (x, y, r, sy) => {
      const a = R() * 6.3, b = R() * 6.3, e = 0.05 + R() * 0.07, X = Math.ceil(r * k * 1.7), Y = Math.ceil(r * sy * k * 1.8), cx = Math.round(x * k), cy = Math.round(y * k);
      const f = (u, v) => { const t = Math.atan2(v, u), q = Math.hypot(u, v) / (1 + e * Math.sin(2 * t + a) + e * 0.6 * Math.sin(3 * t + b)); return q; };
      for (let j = -Y; j <= Y; j++) { const py = cy + j; if (py < 0 || py >= h) continue; for (let i = -X; i <= X; i++) {
        const p = (py * w + ((cx + i) % w + w) % w) * 4, u = i / k / r, v = j / k / r / sy, q = f(u, v), px = 1 / (k * r);
        const m = Math.min(1, Math.max(0, (1 - q) / px / 1.5 + 0.5)), sh = Math.max(0, 1 - f(u - 0.12, v + 0.22) / 1.3); D[p + 3] = Math.max(D[p + 3], Math.min(255, sh * 520));
        if (m <= 0 || m * 255 < D[p + 2]) continue; const s = Math.min(1.5, 0.95 * q / Math.sqrt(Math.max(0.06, 1.06 - q * q))), l = Math.max(q, 1e-4);
        D[p] = 128 - u / l * s * 80 * m; D[p + 1] = 128 - v / l * s * 80 * m; D[p + 2] = m * 255; } }
    };
    const put = (n, r0, r1, pw) => { for (let i = 0, t = 0; i < n && t < 6000; t++) { const r = r0 + (r1 - r0) * R() ** pw, x = R() * 1.665, y = R() * 2.462; if (spots.some(s => Math.hypot(Math.min(Math.abs(s[0] - x), 1.665 - Math.abs(s[0] - x)), s[1] - y) < (s[2] + r) * 1.25)) continue; spots.push([x, y, r]); drop(x, y, r, 1 + r * 9 * R()); i++; } };
    for (let i = 0; i < 3; i++) { const x = (i + 0.2 + R() * 0.6) * 0.555, y = 1.1 + R() * 0.9, L = 0.16 + R() * 0.22; for (let t = L; t > 0.03; t -= 0.03 + R() * 0.05) { const r = 0.0035 + R() * 0.003; drop(x + (R() - 0.5) * 0.006, y + t, r, 1.5); spots.push([x, y + t, r]); } drop(x, y, 0.017, 1.35); spots.push([x, y, 0.02]); } // сбежавшие капли
    put(34, 0.012, 0.021, 1.5); put(120, 0.006, 0.011, 1.3); put(190, 0.003, 0.0055, 1);
    const t = new THREE.DataTexture(D, w, h, THREE.RGBAFormat); t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; labelU.tDrop = { value: t };
    // те же капли, но крупнее и реже: для фруктов
    const f = document.createElement('canvas'); f.width = f.height = 1024; const q = f.getContext('2d'); q.fillRect(0, 0, 1024, 1024); q.globalCompositeOperation = 'lighten';
    const dot = (x, y, r, v) => { const w = q.createRadialGradient(x, y, 0, x, y, r); for (let i = 0; i <= 8; i++) { const h = Math.round(v * Math.sqrt(1 - i * i / 64)); w.addColorStop(i / 8, `rgb(${h},${h},${h})`); } q.fillStyle = w; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); };
    for (let i = 0; i < 260; i++) dot(R() * 1024, R() * 1024, 3 + R() * 5, 110); for (let i = 0; i < 52; i++) dot(20 + R() * 984, 20 + R() * 984, 8 + R() * 12, 215);
    dropTex = new THREE.CanvasTexture(f); dropTex.wrapS = dropTex.wrapT = THREE.RepeatWrapping; dropTex.anisotropy = 4;
  }
  labelMat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, labelU);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vTn,vBn;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvTn=normalMatrix*normalize(vec3(position.z,0.,-position.x)); vBn=normalMatrix*vec3(0.,1.,0.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${WAVE}\nuniform sampler2D mA,mB,tDrop; uniform vec2 uFo; varying vec3 vTn,vBn;`)
      .replace('#include <map_fragment>', `vec2 u2=vec2(vUv.x*2.,vUv.y); vec4 dw=texture2D(tDrop,u2); float dew=dw.b; vec2 slo=(dw.rg-.50196)*3.19;
        vec2 vUl=u2+slo*vec2(.6,.406)*.007; float wd=waveD((gl_FragCoord.xy+uFo)/uRes);
        diffuseColor.rgb=mix(texture2D(mA,vUl).rgb,texture2D(mB,vUl).rgb,smoothstep(-.0015,.0015,wd)); vec3 ink=diffuseColor.rgb;
        diffuseColor.rgb*=(1.-.5*dw.a*(1.-dew))*clamp(1.+.6*dot(slo,vec2(-.55,.8)),.45,1.9);`)   // тень под каплей, внутри неё свет собирается у нижнего края
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.06,dew);')
      .replace('#include <metalnessmap_fragment>', `float mxc=max(ink.r,max(ink.g,ink.b)), mnc=min(ink.r,min(ink.g,ink.b));
        float gray=1.-smoothstep(.02,.1,mxc-mnc), silver=gray*smoothstep(.12,.3,mxc)*(1.-smoothstep(.72,.85,mxc)), white=gray*smoothstep(.8,.9,mxc);
        float metalnessFactor=mix(mix(metalness,.04,white),.96,silver)*(1.-.4*dew); roughnessFactor=mix(roughnessFactor,.25,silver*(1.-dew));`)
      .replace('#include <normal_fragment_maps>', `vec3 nCan=normal; normal=normalize(normal-slo.x*normalize(vTn)-slo.y*normalize(vBn));`)
      .replace('#include <clearcoat_normal_fragment_begin>', 'vec3 clearcoatNormal=normal;')
      .replace('#include <emissivemap_fragment>', `{ // студийные софтбоксы: широкий мягкий блеск металлика под краской и чёткая полоса на лаке
        vec3 Vw=normalize(vViewPosition), r1=reflect(-Vw,nCan), r2=reflect(-Vw,normal); float a1=atan(r1.x,r1.z), a2=atan(r2.x,r2.z), nv=max(dot(nCan,Vw),0.);
        vec3 tint=mix(ink,vec3(1.),.08+.42*silver);
        float sheen=.55*exp(-pow((a1+1.02)/.42,2.))+.26*exp(-pow((a1-1.2)/.34,2.))+.3*exp(-pow((a1-.05)/.85,2.));
        float box=smoothstep(.2,.13,abs(a2+1.08))*smoothstep(.95,.7,abs(r2.y))*.3+smoothstep(.09,.04,abs(a2-1.42))*smoothstep(.9,.6,abs(r2.y))*.2;
        float rim=smoothstep(2.1,2.75,abs(a1))*.35;
        totalEmissiveRadiance+=tint*(sheen+rim*.6)*(1.-.6*white)+vec3(1.)*(box*(1.-.5*white)+dew*1.6*smoothstep(.93,.985,dot(r2,normalize(vec3(-.5,.62,.6)))));
        diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.55,nv)); }`);
  };
  {
    const pts = [[0.468, -1.262], [0.49, -1.235], [0.512, -1.2], [0.525, -1.16], [0.53, -1.11], [0.53, -0.5], [0.53, 0.2], [0.53, 1.0], [0.527, 1.045], [0.515, 1.09], [0.495, 1.135], [0.47, 1.18], [0.455, 1.2]];
    const body = lathe(pts, labelMat), p = body.geometry.attributes.position, uv = body.geometry.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) + 1.262) / 2.462);
    lathe([[0.455, 1.2], [0.452, 1.215], [0.462, 1.235], [0.472, 1.255], [0.468, 1.275], [0.455, 1.284], [0.44, 1.278], [0.432, 1.25], [0.425, 1.19], [0.41, 1.165], [0.392, 1.168], [0.38, 1.195], [0.36, 1.2]], alu);
    lathe([[0.468, -1.262], [0.445, -1.3], [0.425, -1.318], [0.405, -1.322], [0.39, -1.31], [0.37, -1.26], [0.3, -1.21], [0.16, -1.175], [0, -1.165]], alu);
    lid.rotation.y = Math.PI / 2 - 0.35;
  }
  const labels = (await Promise.all(F.map(f => RB.drawLabel(f, lite ? 1024 : 1536)))).map(c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 16; return t; });
  can.traverse(o => o.layers.enable(1)); key.layers.enable(1); glow.layers.enable(1); // слой 1: банка отдельно, в полной чёткости экрана

  /* ---------- Фрукты вокруг банки ---------- */
  // x, y в долях экрана на своей глубине, z — глубина, s — размер
  const SLOTS = [[-0.53, 0.14, -0.7, 1.05], [0.62, 0.5, -0.5, 1.25], [0.9, -0.02, 1.0, 0.95], [-1.0, 0.02, 1.0, 0.85], [0.33, -0.66, 0.9, 0.72],
    [-0.06, -1.0, 0.7, 0.62], [0.4, 0.05, -1.5, 0.85], [-0.36, 0.86, 0.3, 0.6], [-0.28, -0.36, -1.5, 0.7], [0.3, 0.92, 0.6, 0.55]];
  const SLOTS_P = [[-0.72, 0.42, -0.5, 0.75], [0.8, 0.55, -0.3, 0.85], [0.95, 0.02, 0.8, 0.6], [-0.95, -0.02, 0.9, 0.6], [0.84, -0.3, 0.5, 0.45], [-0.5, 0.05, -1.8, 0.55], [0.5, 0.85, -1, 0.55], [-0.55, 0.84, -0.6, 0.5]];
  const make = RB.makeFruits(THREE, { lite, dropTex }), ice = RB.makeIce(THREE, { lite, envU });
  const sets = F.map(f => {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    g.userData.items = [];
    // фото подгружаются по очереди; если какое-то недоступно, его место займёт другой фрукт этого вкуса
    g.userData.load = () => g.userData.p || (g.userData.p = (async () => {
      const got = f.fruits[0] === 'ice' ? null : (await Promise.allSettled([...new Set(f.fruits)].map(async n => [n, await make(n)]))).filter(r => r.status === 'fulfilled').map(r => r.value);
      if (got && !got.length) { console.warn('Нет фото для вкуса', f.name); g.userData.p = null; return; } // следующий показ попробует снова
      const by = got && new Map(got);
      g.userData.items = SLOTS.map((_, i) => { const n = f.fruits[i % f.fruits.length], src = by && (by.get(n) || got[i % got.length][1]), o = src ? src.clone() : ice(i), face = src ? src.userData.face : false;
        o.userData = { face, name: src ? src.userData.name : 'ice', ice: !src, ph: i * 1.7, r0: [Math.sin(i * 5.1) * 0.3, Math.sin(i * 3.3) * (src ? 0.4 : 2), Math.sin(i * 7.7) * (src ? 0.75 : 1.4)] }; g.add(o); return o; });
    })());
    return g;
  });

  const glass = RB.makeGlass(THREE, { envU, lite }); scene.add(glass.group);

  /* ---------- Сок ---------- */
  const fluid = RB.makeFluid(THREE, renderer, { lite, envU, CAM });

  const spray = RB.makeSpray(THREE, { envU, lite, depth: fluid.rtScene.depthTexture });

  /* ---------- Состояние ---------- */
  const st = { a: 0, b: 0, p: 1, dir: 1, want: 0, fast: 1, tauA: 9, tauB: -1, fTau: 0, burst: true, kick: 9, turn: 0, drag: 0, dragV: 0, h: 0, f: 0, hT: 0, fT: 0, mx: 0, my: 0, sx: 0, sy: 0, ins: -1, rot: 4,
    to: -1, tp: -1, open: false, pour: false, ow: 0, pw: 0, lid: 0, spray: 9, pow: 1, shakes: 0 }; // to/tp: секунды с открытия и с начала налива
  let W = 1, H = 1, portrait = false, halfH = 1, words = [];
  const vis = { x: 0, y: 0 };
  function bounds(z) { const y = halfH * (CAM - z) / CAM; vis.y = y; vis.x = y * W / H; return vis; }
  const paint = (k, i) => { const f = F[i]; bgU['b' + k].value.set(f.bg); bgU['l' + k].value.set(f.light); bgU['d' + k].value.set(f.dark); bgU['w' + k].value.set(f.wordColor); bgU['t' + k].value = words[i]; labelU['m' + k].value = labels[i]; };
  function applyPair() {
    paint('A', st.a); paint('B', st.b); bgU.jB.value.set(F[st.b].juice);
fluid.J.jA.value.set(F[st.a].juice); fluid.J.jB.value.set(F[st.b].juice); fluid.J.tuA.value = F[st.a].turb; fluid.J.tuB.value = F[st.b].turb;
    sets.forEach((s, i) => { if (i !== st.a && i !== st.b) s.visible = false; });
  }
  let mixDir = 1; // куда уезжает состав при листании
  function setText(i) {
    const f = F[i], root = document.documentElement.style; copy.classList.add('swap');
    const mix = $('#mix'), ar = f.arginine; mix.style.setProperty('--to', mixDir); mix.classList.add('swap');
    clearTimeout(setText.t); setText.t = setTimeout(() => {
      $('#mixEdition').textContent = f.edition; $('#mixName').textContent = f.name; $('#mixList').textContent = f.mix; $('#mixCount').textContent = `${i + 1} из ${N}`;
      const li = $('#facts').children; li[1].firstChild.textContent = `${ar || 1000} мг`; li[1].lastChild.textContent = ar ? 'аргинина' : 'таурина'; li[3].firstChild.textContent = `${f.kcal} ккал`;
      mix.style.setProperty('--to', -mixDir); mix.classList.remove('swap');
    }, 220);
    setTimeout(() => { $('#edition').textContent = f.edition; $('#name').textContent = f.name; $('#line').textContent = f.line; copy.classList.remove('swap'); }, 220);
    root.setProperty('--ink', '#fff'); root.setProperty('--bg', f.bg); root.setProperty('--dark', f.dark); $('meta[name=theme-color]').content = f.bg;
    [...$('#picker').children].forEach((c, j) => c.setAttribute('aria-pressed', j === i));
    const c = $('#picker').children[i], pk = $('#picker'); if (c && pk.scrollWidth > pk.clientWidth) pk.scrollTo({ left: c.offsetLeft - pk.clientWidth / 2 + 31, behavior: 'smooth' });
  }
  function start(i) {
    sets[i].userData.load();
    st.dir = st.ins >= 0 ? -mixDir : i > st.b ? 1 : -1; st.rot = st.h > 0.5 ? 2 : 4; st.a = st.b; st.b = i; st.p = 0; st.fast = st.h > 0.5 ? 2.5 : 1; st.tauA = st.tauB; st.tauB = -1; st.burst = false; closeCan(); applyPair();
  }
  /* ---------- Открыть и налить ---------- */
  function buttons() { $('#open span').textContent = st.open ? 'Новая банка' : 'Открыть'; $('#pour span').textContent = st.pour && st.tp > 5 ? 'Налить ещё' : 'Налить'; $('#pour').disabled = st.pour && st.tp < 5; }
  function closeCan() { st.open = st.pour = false; st.shakes = 0; buttons(); }
  function openCan() { st.open = true; st.to = 0; st.to = st.p < 1 ? (st.p - 1) * 1.4 : 0; st.sprayed = false; st.pow = 1 + Math.min(st.shakes, 5) * 0.09; buttons(); }
  function pour() { if (st.pour && st.tp < 5) return; const again = st.pour; if (!st.open) { openCan(); st.tp = st.to - 1.7; } else st.tp = again ? -0.7 : 0; st.pour = true; st.again = again; buttons(); }
  function want(i) { if (i === st.want) return; st.want = i; setText(i); if (st.p >= 1) start(i); else st.fast = st.h > 0.5 ? 5 : 2.6; }

  /* ---------- Размеры и слово на фоне ---------- */
  // Чёткость: не больше PIX точек в кадре, поэтому большой экран не тормозит; q снижает её на слабой видеокарте
  const PIX = lite ? 1.1e6 : 2.2e6; let q = 1;
  function sharp() {
    const dpr = devicePixelRatio || 1, full = Math.min(dpr, 2, Math.sqrt((lite ? 2.6e6 : 6e6) / (W * H))) * Math.max(q, 0.75), low = Math.min(full, (lite ? 1.4 : 1.5) * q, Math.sqrt(PIX / (W * H)) * q); // банка и вывод в full, остальная сцена в low
    renderer.setPixelRatio(full); renderer.setSize(W, H, false); const N2 = renderer.getDrawingBufferSize(new THREE.Vector2()); U.uRes.value.set(Math.round(W * low), Math.round(H * low));
    fluid.resize(U.uRes.value.x, U.uRes.value.y, N2.x, N2.y, { w: W, h: H }, Math.tan(Math.PI / 12) * CAM);
  }
  function resize() {
    if (!stage.clientWidth || !stage.clientHeight) return; // страница скрыта
    W = stage.clientWidth; H = stage.clientHeight; portrait = W / H < 1;
    sharp();
    camera.aspect = W / H; camera.updateProjectionMatrix(); halfH = Math.tan(Math.PI / 12) * CAM;
    const cw = Math.min(2048, Math.round(W * 1.5)), ch = Math.round(cw * H / W);
    words.forEach(t => t.dispose());
    words = F.map(f => {
      const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
      g.font = '700 200px Jost, Futura, sans-serif'; if ('letterSpacing' in g) g.letterSpacing = '-4px'; const m = g.measureText(f.word), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent;
      const kx = cw * (portrait ? 0.93 : 0.92) / w, ky = Math.min(kx * (portrait ? 1.25 : 1.12), ch * (portrait ? 0.2 : 0.4) / h);
      g.translate(cw / 2, ch * (portrait ? 0.2 : 0.42) + h * ky / 2); g.scale(Math.min(kx, ky), ky); g.fillStyle = '#fff'; g.fillText(f.word, m.actualBoundingBoxLeft - w / 2, 0);
      const t = new THREE.CanvasTexture(c); return t;
    });
    track.style.height = H * (1 + (N - 1) * STEP + 0.95 + 3 * 0.75 + 0.5) + 'px';
    applyPair(); onScroll();
  }

  /* ---------- Прокрутка управляет вкусом ---------- */
  const STEP = 0.62, F0 = (N - 1) * STEP + 0.95;
  const topOf = el => el.getBoundingClientRect().top + scrollY;
  function onScroll() {
    const y = (scrollY - topOf(track)) / H;
    // в «Что внутри» вкус выбирают стрелками; при прокрутке назад остаёмся на нём же
    const inside = y > (N - 1) * STEP + 0.3, k = st.ins;
    if (!inside && k >= 0) { st.ins = -1; if (k < N - 1 && y > (N - 2) * STEP) return goTo(k); }
    want(inside && st.ins >= 0 ? st.ins : clamp(Math.round(y / STEP), 0, N - 1));
    st.hT = smooth((y - (N - 1) * STEP - 0.2) / 0.65); st.fT = clamp((y - F0) / 0.75, 0, 3);
    const near = lineupEl.getBoundingClientRect().top < 60;
    $('.top').classList.toggle('solid', near);
  }
  const lineupEl = $('#lineup');
  const goTo = i => { st.ins = -1; scrollTo({ top: topOf(track) + clamp(i, 0, N - 1) * STEP * H, behavior: 'instant' }); };
  const stepIn = d => { mixDir = -d; st.ins = (st.want + d + N) % N; want(st.ins); };
  const step = d => goTo((st.want + d + N) % N);
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Кадр ---------- */
  const POSES = [[0.95, 0.5, 0.3], [0.12, 2.6, -0.32], [-0.18, 4.9, 0.42], [0.2, 6.283, -0.14]];
  function placeFruits(set, tau, exit, T) {
    set.visible = tau >= 0 && exit < 1; if (!set.visible) return;
    const L = portrait ? SLOTS_P : SLOTS, O = can.position, kick = Math.exp(-st.kick * 3.2) * Math.sin(Math.min(st.kick, 3) * 8) * 0.22;
    set.userData.items.forEach((o, i) => {
      const s = L[i]; o.visible = !!s; if (!s) return;
      const u = o.userData, q = calm ? 1 : clamp((tau - i * 0.025) / 1.0), e = q <= 0 ? 0 : outBack(q), b = bounds(s[2]), push = set.userData.push || 0, out = 1 + exit * exit * 2.2 + kick + push * (Math.abs(s[0]) < 0.5 ? 0.5 : portrait ? 0.5 : 0.12), par = (s[2] + 2.2) * 0.05;
      o.position.set(lerp(O.x, s[0] * b.x * out, e) - st.sx * par, lerp(O.y, s[1] * b.y * out, e) + (calm ? 0 : Math.sin(T * 0.7 + u.ph) * 0.06) + st.sy * par, lerp(0, s[2], clamp(e, 0, 1)));
      o.scale.setScalar(Math.max(0.0001, s[3] * (calm ? clamp(tau * 3) : clamp(e, 0, 1.2)) * (1 - exit * 0.7)));
      const w = (1 - q) * (1 - q) * 6 + exit * 2, sw = calm ? 0 : T * 0.35 + u.ph;
      if (u.ice) o.rotation.set(u.r0[0] + Math.sin(sw) * 0.25 + w, u.r0[1] + sw * 0.6, u.r0[2] + Math.sin(sw * 0.7) * 0.3 + w * 0.6);
      else o.rotation.set(u.r0[0] * 0.8 + Math.sin(sw) * 0.2 + Math.sin(w) * 0.5, u.r0[1] * 0.7 + Math.sin(sw * 1.1) * 0.25 + Math.sin(w * 0.8) * 0.35, u.r0[2] + Math.sin(sw * 0.7) * 0.35 + w * (i % 2 ? 1 : -1));
    });
  }
  const TMP = V(), MOUTH = V(), UPV = V(), JU = new THREE.Color();
  function frame(dt, T) {
    U.uT.value = T;
    st.h += (st.hT - st.h) * (1 - Math.exp(-dt * 9)); if (Math.abs(st.hT - st.h) < 0.001) st.h = st.hT; st.f += (st.fT - st.f) * (1 - Math.exp(-dt * 6));
    st.sx += (st.mx - st.sx) * (1 - Math.exp(-dt * 4)); st.sy += (st.my - st.sy) * (1 - Math.exp(-dt * 4));
    if (st.p < 1) { st.p = Math.min(1, st.p + dt * st.fast / (calm ? 0.5 : 1.35)); if (st.p >= 1) { st.turn = 0; if (st.want !== st.b) start(st.want); } }
    const p = st.p;
    if (!st.burst && p > 0.3) { st.burst = true; st.tauB = st.fTau = 0; }
    st.tauA += dt; if (st.tauB >= 0) { st.tauB += dt; st.fTau += dt; } st.kick += dt;
    U.uP.value = p >= 1 ? 1 : inOut(clamp((p - 0.04) / 0.86));
    if (!dragging) { st.dragV *= Math.exp(-dt * 3); st.drag += st.dragV * dt; st.drag *= Math.exp(-dt * 1.6); }

    // банка
    const h = st.h, i0 = Math.min(2, Math.floor(st.f)), fr = smooth(st.f - i0), P = k => lerp(POSES[i0][k], POSES[i0 + 1][k], fr);
    const e = inOut(p), hop = calm ? 0 : Math.sin(Math.PI * p), shake = Math.exp(-st.kick * 4) * Math.sin(st.kick * 46);
    const b0 = bounds(0), base = portrait ? 0.6 : 0.94;
    can.scale.setScalar(lerp(base, portrait ? 0.54 : 1.02, h) * (1 - hop * 0.07));
    can.position.set(lerp(0, portrait ? 0 : -b0.x * 0.46, h), lerp(portrait ? b0.y * 0.23 : -b0.y * 0.01, portrait ? b0.y * 0.36 : 0, h) + hop * 0.12 + (calm ? 0 : Math.sin(T * 0.9) * 0.025), hop * 0.3);
    can.rotation.set(lerp(0.09 - st.sy * 0.08, P(0), h), 0, lerp(-0.1 * (portrait ? 0.7 : 1) + hop * 0.3 * st.dir, P(2), h) + shake * 0.1);
    // открытая банка наклоняется к зрителю, затем льёт в стакан
    const go = (v, t, a, b) => v + clamp(t - v, -dt * b, dt * a);
    if (st.open) st.to += dt; if (st.pour) { const was = st.tp; st.tp += dt; if (was < 5 && st.tp >= 5) buttons(); }
    st.ow = go(st.ow, st.open && st.to >= 0 ? 1 : 0, 2.4, 2.2); st.pw = go(st.pw, st.pour && st.tp > 0 ? 1 : 0, 1.05, 2); st.lid = go(st.lid, st.open && st.to > 0.8 ? 1 : 0, 5.5, 3);
    if (st.open && !st.sprayed && st.to > 0.84) { st.sprayed = true; st.spray = 0; } st.spray += dt;
    const ow = smooth(st.ow) * (1 - h), pw = smooth(st.pw) * (1 - h), tp = st.tp, late = smooth((st.to - 3.2) / 1.1), K = portrait ? 0.6 : 1, OX = portrait ? 0.1 : 0, OY = portrait ? 0.72 : 0.06;
    can.rotation.x += ow * (0.66 - 0.26 * late) * (1 - pw * 0.55); can.position.y -= ow * 0.16 * (1 - pw); can.scale.multiplyScalar(1 - ow * 0.07 * (1 - pw));
    const sv = smooth((tp - 5.35) / 1.1), tilt = 0.8 * smooth((tp - 0.35) / 0.8) + 1.12 * smooth((tp - 1.0) / 0.55) + 0.1 * smooth((tp - 2) / 2.6) - 2.02 * smooth((tp - 4.75) / 1.0), tw = Math.sin(T * 9) * 0.006;
    if (pw > 0) { can.position.lerp(TMP.set((lerp(-0.3, -0.56, sv)) * K + OX, lerp(portrait ? 0.66 : 0.86, -0.36, sv) * K + OY, 0.1), pw); can.scale.setScalar(lerp(can.scale.x, 0.8 * K, pw)); can.rotation.z = lerp(can.rotation.z, -tilt + tw, pw); }
    const lift = st.open ? smooth((st.to - 0.42) / 0.42) * lerp(1, 0.1, smooth((st.to - 1.25) / 0.5)) : 0.1 * st.lid; JU.set(F[st.b].juice);
    st.lift = st.open ? lift : go(st.lift || 0, 0, 1, 1); st.wet = st.open ? clamp((st.spray - 0.25) / 0.5) * (st.sprayed ? 1 : 0) : go(st.wet || 0, 0, 1, 3); cap.set(st.lift, st.lid, st.wet, JU);
    const sway = calm ? 0 : Math.sin(T * 0.55) * 0.16;
    spin.rotation.y = -Math.PI / 2 + (calm ? 0 : e * Math.PI * st.rot * st.dir) + st.drag + lerp((sway + st.sx * 0.22) * (1 - ow * 0.7) * (1 - pw), P(1), h);
    lid.rotation.y = lerp(Math.PI / 2 - lerp(0.35, 0.85, ow), Math.PI / 2, pw); // отверстие смотрит вправо, туда же польётся сок
    bgU.uWord.value = 1 - h; bgU.uShift.value.set(st.sx * 0.008, -st.sy * 0.006);
    bgU.uCan.value.set(can.position.x / b0.x, can.position.y / b0.y, 0.53 * can.scale.x / b0.y, 1.28 * can.scale.x / b0.y);
    glow.color.copy(bgU.lA.value).lerp(bgU.lB.value, p); glow.groundColor.copy(bgU.bA.value).lerp(bgU.bB.value, p);

    // фрукты, капли, лента
    const exA = p >= 1 ? 1 : clamp(p / 0.42);
    if (st.a !== st.b) placeFruits(sets[st.a], 9, Math.max(exA, h), T);
    placeFruits(sets[st.b], st.fTau > 0 && st.burst ? st.fTau : -1, h, T);
    { const F0 = fluid.U, b1 = bounds(0); F0.uT.value = calm ? 0 : T; F0.uDir.value = st.dir; F0.uO.value.copy(can.position); F0.uB.value.set(b1.x, b1.y); F0.uSc.value = can.scale.x / 0.94; }

    // стакан
    const extra = [];
    let drops = null; const SU = spray.U; SU.uJ.value.copy(JU); SU.uTurb.value = F[st.b].turb; SU.uT.value = T;
    can.updateMatrixWorld(true); mouth.getWorldPosition(MOUTH); UPV.set(0, 1, 0).transformDirection(can.matrixWorld).multiplyScalar(0.55).add(TMP.set(0.04, 0.6, 0)).normalize();
    if (st.open && st.spray < 2.6 && h < 0.9) { const pw2 = st.pow * (portrait ? 0.9 : 1);
      extra.push({ mode: 1, color: 1, tau: st.spray, exit: h, swirl: 1, set: u => { u.uO.value.copy(MOUTH); u.uUp.value.copy(UPV); u.uPow.value = pw2; u.uSc.value = K; } });
      drops = spray; SU.uMode.value = 1; SU.uTau.value = st.spray; SU.uO.value.copy(MOUTH); SU.uUp.value.copy(UPV); SU.uPow.value = pw2; SU.uSc.value = K; SU.uA.value = 1 - h; }
    const gl = pw > 0.01 || (st.pour && tp < 0 && st.again && h < 0.5); glass.group.visible = gl; bgU.uGl.value.w = 0;
    if (gl) {
      const inn = smooth(pw * 1.2), swap = st.again && tp < 0.45 ? smooth((tp + 0.7) / 0.35) * (1 - smooth(tp / 0.45)) : 0; if (st.again && tp > -0.2) st.level = 0;
      const gx = 0.62 * K + OX, gy = (portrait ? -1.6 : -1.4) * K + OY; glass.group.position.set(gx + (1 - inn) * 1.6 + swap * 2.6 * (portrait ? 0.6 : 1), gy - (1 - inn) * 1.2, 0.1); glass.group.scale.setScalar(K); glass.group.rotation.z = -(1 - inn) * 0.5 - swap * 0.3;
      if (tp >= 0 && tp < 4.9) { cap.spout.getWorldPosition(MOUTH); if (tp < 1.7 || !st.lipP) st.lipP = MOUTH.clone(); } // пока льём, струя держится за край банки
      const LP = tp < 4.75 ? MOUTH : st.lipP || MOUTH; if (tp >= 1.7 && tp < 4.75) st.lipP.copy(MOUTH);
      const y0 = gy + (glass.BASE + 0.01 + 1.1 * (st.level || 0)) * K, G2 = 2.6, fall = Math.max(0.12, (-0.25 + Math.sqrt(0.0625 + 4 * G2 * Math.max(0.01, LP.y - y0))) / (2 * G2)), t0 = 1.5, stop = 3.2;
      if (tp >= 0) st.level = 0.86 * (0.5 * smooth(clamp((tp - t0 - fall) / stop)) + 0.5 * clamp((tp - t0 - fall) / stop));
      const run = clamp((tp - t0 - fall) * 5) * (1 - smooth((tp - t0 - stop - fall) / 1.6)); glass.set(st.level || 0, T, run, tp >= 0 || !st.again ? (tp + 0.1) / 1.2 : 2);
      const G = glass.U; if (st.pour) { G.uJ.value.copy(JU); G.uTurb.value = F[st.b].turb; } G.uA.value = clamp(pw * 2.5); G.uAmb.value.set(F[st.b].bg); G.uAge.value = tp > t0 && tp < t0 + stop + 1.2 && pw > 0.9 ? tp - t0 : -1; G.uStop.value = stop;
      G.uM.value.set((LP.x - gx) / K, (LP.y - gy) / K, (LP.z - 0.1) / K); G.uV.value.set((gx - 0.03 * K - LP.x) / fall / K, -0.25 / K, (0.1 - LP.z) / fall / K); G.uG.value = G2 / K;
      if (run > 0.1 && !drops) { drops = spray; SU.uMode.value = 2; SU.uTau.value = tp - t0 - fall; SU.uO.value.set(gx - 0.03 * K, y0, 0.1); SU.uSc.value = K; SU.uA.value = run * (1 - h); }
      bgU.uGl.value.set(glass.group.position.x / b0.x, (gy + 0.75 * K) / b0.y, 0.4 * K / b0.y, inn * (1 - swap)); bgU.uGh.value = 0.75 * K / b0.y; bgU.uGj.value.copy(JU).multiplyScalar(st.level || 0);
    }
    const calmF = Math.max(pw, 0); sets[st.b].userData.push = calmF;
    hero.style.opacity = clamp(1 - h * 2.2); hero.style.visibility = h > 0.45 ? 'hidden' : 'visible';
    panel.style.opacity = clamp(h * 2 - 1); panel.style.visibility = h > 0.5 ? 'visible' : 'hidden';
    const on = Math.round(st.f); if (on !== frame.on) { frame.on = on; facts.forEach((l, i) => l.classList.toggle('on', i === on)); }
    fluid.render(scene, camera, [{ color: 0, set: u => { u.uO.value.copy(can.position); u.uSc.value = can.scale.x / 0.94; }, tau: calm || st.a === st.b ? -1 : st.tauA, exit: Math.max(exA, h), swirl: 0 }, { color: 1, tau: st.tauB, exit: Math.max(h, pw * 0.999), swirl: calm ? 0 : 1, set: u => { u.uO.value.copy(can.position); u.uSc.value = can.scale.x / 0.94; } }, ...extra], gl && glass, drops, can, U);
  }

  /* ---------- Миниатюры и прогрев ---------- */
  const thumbs = [], cards = [];
  {
    U.uFo.value.set(0, 0); renderer.setPixelRatio(1.5); renderer.setSize(250, 520, false); renderer.getDrawingBufferSize(U.uRes.value); camera.aspect = 250 / 520; camera.position.z = 5.9; camera.updateProjectionMatrix();
    bg.visible = false; spin.rotation.y = -Math.PI / 2; can.rotation.set(0.1, 0, 0);
    for (let i = 0; i < N; i++) { labelU.mA.value = labelU.mB.value = labels[i]; renderer.render(scene, camera); thumbs.push(canvas.toDataURL('image/png')); await new Promise(r => setTimeout(r)); }
    camera.position.z = CAM; bg.visible = true;
  }
  F.forEach((f, i) => {
    const b = document.createElement('button'); b.className = 'chip'; b.style.setProperty('--c', f.bg); b.title = f.name; b.setAttribute('aria-label', f.name); b.innerHTML = `<img src="${thumbs[i]}" alt="" draggable="false">`; b.onclick = () => goTo(i); $('#picker').append(b);
    const s = document.createElement('button'); s.className = 'card'; s.style.setProperty('--c', f.bg); s.style.setProperty('--l', f.light); s.style.setProperty('--d', f.dark); s.innerHTML = '<img alt=""><b></b><small></small>'; s.children[1].textContent = f.name; s.children[2].textContent = f.edition.replace('Red Bull Energy Drink', 'Energy Drink'); s.setAttribute('aria-label', `Показать вкус: ${f.name}`); s.onclick = () => goTo(i); $('#cards').append(s); const im = s.firstChild; cards.push(im);
    im.onload = () => s.classList.add('ready'); im.onerror = () => { im.onerror = null; im.dataset.no = 1; }; im.src = `img/${f.id}.webp`; // нет готового снимка: сайт снимет его сам
  });
  history.scrollRestoration = 'manual';
  resize(); setText(st.want); st.a = st.b = st.want; applyPair();
  // заранее отправляем фрукты в видеопамять, чтобы первая прокрутка не дёргалась
  const warm = s => { if (s === sets[st.b] || s === sets[st.a]) return; s.visible = true; placeFruits(s, 9, 0, 0); renderer.setRenderTarget(fluid.rtScene); renderer.render(scene, camera); renderer.setRenderTarget(null); s.visible = false; };
  // Предметный снимок для раздела «Вся линейка»: банка на столе, рядом её фрукты, под всеми мягкие тени
  async function shot(i) {
    const w = 720, h = 1000, f = F[i], pr = renderer.getPixelRatio(), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    const keep = { x: can.position.clone(), r: can.rotation.clone(), s: can.scale.x, y: spin.rotation.y, a: labelU.mA.value, b: labelU.mB.value, p: U.uP.value }, vis = scene.children.map(o => o.visible), room = new THREE.Group(), GY = -1.12;
    scene.children.forEach(o => { if (!o.isLight) o.visible = o === can; }); scene.add(room);
    can.scale.setScalar(0.9); can.position.set(0, GY + 1.322 * 0.9, 0); can.rotation.set(0, 0, 0); spin.rotation.y = -Math.PI / 2 - 0.12; labelU.mA.value = labelU.mB.value = labels[i]; U.uP.value = 1; cap.set(0, 0, 0, JU);
    const src = [], seen = new Set(); sets[i].userData.items.forEach(o => { const n = o.userData.name + (o.userData.ice ? src.length : ''); if (!seen.has(n)) { seen.add(n); src.push(o); } }); for (let k = 0; src.length && src.length < 3; k++) src.push(src[k]);
    const spots = [[-0.76, 0.3, 0.8, 0.5], [0.76, 0.36, 0.74, -0.5], [0.34, 0.98, 0.48, 0.2]], feet = [[0, 0, 0.46]], box = new THREE.Box3(), size = V();
    src.slice(0, 3).forEach((o, k) => { const q = o.clone(), s = spots[k]; q.visible = true; q.position.set(0, 0, 0); q.scale.setScalar(s[2]); q.rotation.set(o.userData.face ? 0.06 : 0.12, s[3] - (o.userData.name === 'fig' ? 0.9 : 0), o.userData.name === 'grapes' ? s[3] * 2.4 : s[3] * 0.35); room.add(q); q.updateMatrixWorld(true); box.setFromObject(q, true).getSize(size); q.position.set(s[0] * 1.0, GY - box.min.y, s[1]); feet.push([s[0] + (box.min.x + box.max.x) / 2, s[1], Math.min(size.x, size.z * 1.6) * 0.42]); });
    camera.aspect = w / h; camera.position.set(0, 0.55, 6.9); camera.lookAt(0, -0.27, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const at = (x, z) => { const v = V(x, GY, z).project(camera); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; };
    // стена, стол и тени: контактная под предметом и длинная вправо от света
    const fill = (q, a, b, e) => { [[0, a], [0.55, b], [1, e]].forEach(([t, k]) => q.addColorStop(t, k)); g.fillStyle = q; }, line = at(0, -1.5)[1];
    fill(g.createRadialGradient(w * 0.36, h * 0.3, 0, w * 0.45, h * 0.4, h * 0.75), f.light, f.bg, f.dark); g.fillRect(0, 0, w, h);
    const table = document.createElement('canvas'); table.width = w; table.height = h; const tg = table.getContext('2d'), lg = tg.createLinearGradient(0, line, 0, h); lg.addColorStop(0, f.light); lg.addColorStop(0.35, f.bg); lg.addColorStop(1, f.dark); tg.fillStyle = lg; tg.fillRect(0, 0, w, h); tg.globalCompositeOperation = 'destination-in'; const mg = tg.createLinearGradient(0, line - 26, 0, line + 46); mg.addColorStop(0, 'rgba(0,0,0,0)'); mg.addColorStop(1, '#000'); tg.fillStyle = mg; tg.fillRect(0, 0, w, h); g.drawImage(table, 0, 0);
    const blot = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(0,0,0,${a})`); q.addColorStop(0.45, `rgba(0,0,0,${a * 0.62})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); };
    feet.forEach(([x, z, r], k) => { const [px, py] = at(x, z), rp = Math.abs(at(x + r, z)[0] - px); blot(px + rp * 0.7, py - rp * 0.04, rp * (k ? 2 : 2.8), rp * 0.6, 0.5); blot(px, py, rp * 1.4, rp * 0.32, 0.85); });
    const back = new THREE.CanvasTexture(c); back.colorSpace = THREE.SRGBColorSpace; const bg0 = scene.background; scene.background = back;
    renderer.setRenderTarget(null); renderer.setPixelRatio(2); renderer.setSize(w, h, false); renderer.clear(); renderer.render(scene, camera); g.imageSmoothingQuality = 'high'; g.drawImage(canvas, 0, 0, w, h); scene.background = bg0; back.dispose();
    scene.remove(room); scene.children.forEach((o, k) => (o.visible = vis[k])); can.position.copy(keep.x); can.rotation.copy(keep.r); can.scale.setScalar(keep.s); spin.rotation.y = keep.y; labelU.mA.value = keep.a; labelU.mB.value = keep.b; U.uP.value = keep.p;
    camera.aspect = W / H; camera.position.set(0, 0, CAM); camera.rotation.set(0, 0, 0); camera.updateProjectionMatrix(); renderer.setPixelRatio(pr); renderer.setSize(W, H, false); if (RB.frame) frame(0, U.uT.value);
    const blob = await new Promise(r => c.toBlob(r, 'image/webp', 0.92)); cards[i].src = URL.createObjectURL(blob); 
  }
  await sets[st.want].userData.load();
  (async () => { // сначала соседние вкусы; тяжёлую подготовку делаем между всплесками, а не во время них
    const busy = () => st.p < 1 || st.tauB >= 0 && st.tauB < 1.6 || st.open && st.spray < 1.8 || st.pour && st.tp < 6.5, s0 = st.want;
    for (let i = 0; i < N; i++) { const k = (s0 + (i % 2 ? (i + 1) / 2 : -i / 2) + N) % N; for (let t = 0; busy() && t < 30; t++) await new Promise(r => setTimeout(r, 100)); await sets[k].userData.load(); warm(sets[k]); await new Promise(r => setTimeout(r, 60)); }
    for (let i = 0; i < N; i++) if (cards[i].dataset.no) await shot(i);
    RB.ready = true;
  })();

  /* ---------- Управление ---------- */
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1); $('#mixPrev').onclick = () => stepIn(-1); $('#mixNext').onclick = () => stepIn(1);
  const pop = () => { st.kick = 0; st.shakes++; if (st.p >= 1 && !(st.pour && st.tp < 5.4)) st.tauB = 0; };
  $('#open').onclick = () => { if (st.open) { closeCan(); st.dragV = 14; } else openCan(); }; $('#pour').onclick = pour; buttons();
  $('#shake').onclick = pop;
  addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d || !seen) return; if (st.hT > 0.5) stepIn(d); else step(d); });
  document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = a.dataset.go;
    if (t === 'flavors') goTo(0); else if (t === 'inside') { st.ins = st.want; scrollTo({ top: topOf(track) + F0 * H, behavior: 'instant' }); } else lineupEl.scrollIntoView({ behavior: 'instant' }); }));
  let dragging = false, x0 = 0, lx = 0;
  stage.addEventListener('pointerdown', e => { if (e.target.closest('button,.picker')) return; dragging = true; x0 = lx = e.clientX; stage.classList.add('drag'); });
  addEventListener('pointermove', e => { st.mx = e.clientX / innerWidth * 2 - 1; st.my = e.clientY / innerHeight * 2 - 1; if (!dragging) return; const d = e.clientX - lx; lx = e.clientX; st.drag += d * 0.011; st.dragV = d * 0.45; });
  const end = e => { if (!dragging) return; dragging = false; stage.classList.remove('drag'); const d = e.clientX - x0;
    if (e.type === 'pointerup' && st.hT > 0.5 && Math.abs(d) > 60) stepIn(d < 0 ? 1 : -1);
    if (e.type === 'pointerup' && st.hT < 0.1) { if (Math.abs(d) > 90) step(d < 0 ? 1 : -1); else if (Math.abs(d) < 5 && Math.abs(e.clientX - W / 2) < H * 0.2) pop(); } };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  let rt; new ResizeObserver(() => { if (stage.clientWidth === W && stage.clientHeight === H) return; clearTimeout(rt); rt = setTimeout(resize, 120); }).observe(stage);

  /* ---------- Цикл ---------- */
  let seen = true, last = performance.now(), slow = 0, ema = 0.016, was = 0, same = 0; new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(stage);
  // стакан, брызги и этикетки готовим до показа, иначе первое нажатие дёргает кадр
  labels.concat(words).forEach(t => renderer.initTexture(t));
  st.open = true; st.pour = true; for (const [a, b] of [[1.1, 0.2], [4, 3]]) { st.ow = st.lid = 1; st.to = a; st.spray = b; st.tp = b; st.pw = a > 2 ? 1 : 0; st.sprayed = true; frame(0, 0); }
  Object.assign(st, { to: -1, tp: -1, ow: 0, pw: 0, lid: 0, lift: 0, wet: 0, level: 0, lipP: null, spray: 9, sprayed: false }); closeCan(); frame(0, 0);
  st.tauB = -1; st.fTau = 0; st.burst = false; st.p = 0.2; // первый всплеск при открытии
  $('#loader').classList.add('done');
  RB.state = st; RB.frame = frame; RB.info = renderer.info;
  renderer.setAnimationLoop(now => {
    const raw = (now - last) / 1000, dt = Math.min(raw, 0.05); last = now; if (!seen || RB.pause) return;
    frame(dt, now / 1000);
    if (raw > 0.2 || !RB.ready || !document.hasFocus()) return; // пока грузятся фрукты, рывки не от видеокарты
    ema += (raw - ema) * 0.06; slow = ema > 0.0195 ? slow + 1 : 0;
    if (slow < 20 || q < 0.6) return;
    if (was && ema > was * 0.95 && ++same > 1) { q = 1; same = -1e9; was = 0; slow = -1e9; sharp(); return; } // не помогает: частоту держит сам браузер, возвращаем чёткость
    was = ema; q *= 0.87; slow = -15; sharp();
  });
})();
