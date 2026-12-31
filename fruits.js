// Фрукты: настоящие 3D-сканы и объёмные срезы, у которых на торце фото мякоти. Модели лежат готовыми в папке fruits.
// Все покрыты плёнкой сока и каплями. Авторы сканов указаны внизу страницы.
// Данные хранятся в обычных скриптах: только так браузер прочтёт их у сайта, открытого двойным щелчком.
RB.packs = {}; RB.pack = (name, d) => { RB.packs[name] = d; };
RB.fetchPack = (src, name) => new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = src; s.onerror = () => { s.remove(); no(new Error('Нет файла ' + src)); };
  s.onload = () => { const d = RB.packs[name]; delete RB.packs[name]; s.remove(); d ? ok(d) : no(new Error('Повреждён файл ' + src)); }; document.head.append(s);
});
RB.makeFruits = function (THREE, { lite, dropTex }) {
  // rough: шероховатость, coat: плёнка сока, sat/gain: насыщенность и яркость, drops: капли
  const LOOK = { pineapple: { rough: 0.55, coat: 0.45, sat: 1.3, gain: 2, drops: 0.7 }, dragon: { rough: 0.45, coat: 0.6, sat: 1.12, gain: 1.45 }, grapes: { rough: 0.3, coat: 0.8, tint: [1.5, 0.75, 1.9], gain: 1.7, sat: 1 }, coconut: { rough: 0.85, coat: 0.05, drops: 0, gain: 1.35 }, coconutCut: { rough: 0.6, coat: 0.3, gain: 1.25, drops: 0.4 },
    kiwi: { rough: 0.8, coat: 0.05, drops: 0, gain: 1.3 }, blueberry: { rough: 0.5, coat: 0.3, gain: 1.9, sat: 1.15, drops: 0.6 }, strawberry: { rough: 0.32, coat: 1, sat: 1.1 }, fig: { rough: 0.45, coat: 0.5, sat: 1.2, gain: 1.2 }, peach: { rough: 0.6, coat: 0.35, sat: 1.25 }, apricot: { sat: 1.15, rough: 0.5, coat: 0.45 }, nectarine: { rough: 0.35, coat: 0.75, sat: 1.1 } };
  function wet(m, o = {}) {
    const u = { uDrop: { value: dropTex }, uWet: { value: o.drops ?? 1 }, uSat: { value: o.sat ?? 1.08 }, uGain: { value: new THREE.Vector3(...(o.tint || [1, 1, 1])).multiplyScalar(o.gain ?? 1.08) } };
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOp,vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ mat3 q=mat3(modelMatrix); vec3 sc=vec3(length(q[0]),length(q[1]),length(q[2])); vOp=position*sc; vOn=normal; }');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vOp,vOn; uniform sampler2D uDrop; uniform float uWet,uSat; uniform vec3 uGain; float dewH=0.; vec2 dewD=vec2(0.);`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 a=abs(vOn); vec2 q=(a.z>a.x&&a.z>a.y?vOp.xy:a.y>a.x?vOp.xz:vOp.zy)*.62; vec2 dx=dFdx(q),dy=dFdy(q); if(dot(dx,dx)+dot(dy,dy)<.002){
          dewH=texture2D(uDrop,q).r; dewD=vec2(texture2D(uDrop,q+dx).r-dewH,texture2D(uDrop,q+dy).r-dewH)*uWet; dewH*=uWet; }
          diffuseColor.rgb*=uGain; float l=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=max(mix(vec3(l),diffuseColor.rgb,uSat),0.);
          float dd=smoothstep(.12,.3,dewH); diffuseColor.rgb*=1.-dd*.18+.5*dd*clamp(-dewD.y*4.,-.3,.6); }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.06,smoothstep(.12,.3,dewH));')
        .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
        { vec3 sx=normalize(dFdx(-vViewPosition)), sy=normalize(dFdy(-vViewPosition)); vec3 g=(sx*dewD.x+sy*dewD.y)*7.; float gl=length(g); g*=min(1.,1.1/max(gl,1e-4)); normal=normalize(normal-g*.8); clearcoatNormal=normalize(clearcoatNormal-g); }`);
    };
    return m;
  }

  /* ---------- Готовые модели из папки fruits ---------- */
  const bytes = t => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; };
  const texture = async (d, color) => {
    const im = new Image(); im.src = d.src; await im.decode(); let src = im; const k = lite ? Math.min(1, 1024 / Math.max(im.width, im.height)) : 1; // телефону хватает текстур 1K
    if (k < 1) { src = document.createElement('canvas'); src.width = im.width * k; src.height = im.height * k; src.getContext('2d').drawImage(im, 0, 0, src.width, src.height); }
    const t = new THREE.Texture(src); t.flipY = !!d.flip; [t.wrapS, t.wrapT] = d.wrap; if (color) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t;
  };
  async function build(name) {
    const d = await RB.fetchPack('fruits/' + name + '.js', name), look = LOOK[name] || {}, out = new THREE.Group(), isColor = new Set(d.meshes.map(m => m.map)), done = new Map();
    const tex = await Promise.all(d.imgs.map((x, i) => texture(x, isColor.has(i))));
    for (const m of d.meshes) {
      const g = new THREE.BufferGeometry(), P = new Int16Array(bytes(m.p)), pos = new Float32Array(P.length); for (let i = 0; i < P.length; i++) pos[i] = P[i] / 32767 * m.k;
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int16Array(bytes(m.nr)), 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bytes(m.uv)), 2));
      g.setIndex(new THREE.BufferAttribute(m.big ? new Uint32Array(bytes(m.i)) : new Uint16Array(bytes(m.i)), 1)); const t = tex[m.map] || null;
      if (m.c) { // срез: мякоть с фотографии и кожура
        out.userData.face = true; const C = new Uint8Array(bytes(m.c)), col = new Float32Array(C.length); for (let i = 0; i < C.length; i++) col[i] = (C[i] / 255) ** 2;
        g.setAttribute('color', new THREE.BufferAttribute(col, 3)); m.groups.forEach(x => g.addGroup(...x));
        const flesh = wet(new THREE.MeshPhysicalMaterial({ map: t, bumpMap: t, bumpScale: 1.1, emissiveMap: t, emissive: '#fff', emissiveIntensity: 0.2, roughness: 0.42, specularIntensity: 0.4, clearcoat: 0.2, clearcoatRoughness: 0.12, envMapIntensity: 0.62 }), { sat: 1.2, gain: 1.02, drops: 0.55 });
        const peel = wet(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.12, envMapIntensity: 0.9 }), { sat: 1.15 });
        out.add(new THREE.Mesh(g, [flesh, peel])); continue;
      }
      const key = [m.map, m.nm, m.color, m.side, m.at].join();
      if (!done.has(key)) {
        const M = wet(new THREE.MeshPhysicalMaterial({ map: t, color: m.color || '#fff', normalMap: tex[m.nm] || null, roughness: look.rough ?? 0.4, metalness: 0, clearcoat: look.coat ?? 0.7, clearcoatRoughness: 0.08, envMapIntensity: 0.9, side: m.side, alphaTest: m.at }), look);
        if (m.ns) M.normalScale.fromArray(m.ns); done.set(key, M);
      }
      out.add(new THREE.Mesh(g, done.get(key)));
    }
    out.userData.face = !!out.userData.face; out.userData.name = name; return out;
  }
  const cache = {};
  return name => cache[name] || (cache[name] = build(name).catch(e => { delete cache[name]; throw e; }));
};

// Объёмный шум запечён в 3D-текстуру: одна выборка вместо восьми вычислений на каждый шаг луча
RB.noise3 = function (THREE) {
  if (RB.noiseU) return RB.noiseU;
  const S = 64, d = new Uint8Array(S * S * S), fr = v => v - Math.floor(v), h = v => fr(v * 0.3183099 + 0.1) * 17;
  for (let z = 0, i = 0; z < S; z++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = h(x), b = h(y), c = h(z); d[i++] = fr(a * b * c * (a + b + c)) * 255; }
  const t = new THREE.Data3DTexture(d, S, S, S); t.format = THREE.RedFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return (RB.noiseU = { value: t });
};
RB.NOISE = 'uniform highp sampler3D uN3; float n3(vec3 x){ vec3 i=floor(x),f=x-i; f=f*f*(3.-2.*f); return texture(uN3,(i+f+.5)/64.).r; }';

// Лёд: преломление сцены плюс всё, что бывает внутри настоящего кубика: мутная сердцевина, пузырьки, трещины, грани с изнанки.
RB.makeIce = function (THREE, { lite, envU }) {
  const geos = [0, 1, 2].map(v => {
    const g = new THREE.BoxGeometry(1, 1, 1, 26, 26, 26), p = g.attributes.position, n = g.attributes.normal, a = new THREE.Vector3(), q = new THREE.Vector3(), I = 0.345, R = 0.075;
    const nz = (x, y, z) => Math.sin(x * 5.1 + v * 2) * Math.sin(y * 4.3 + v) * Math.sin(z * 4.7 + 1) * 0.6 + Math.sin(x * 11 + y * 7 + v) * Math.sin(z * 9 - y * 6) * 0.3;
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i).multiplyScalar(0.84); q.copy(a).clampScalar(-I, I); a.sub(q); if (a.lengthSq() < 1e-9) a.fromBufferAttribute(n, i); a.normalize(); q.addScaledVector(a, R + nz(q.x, q.y, q.z) * 0.03); const k = 1 + q.y * (0.12 - v * 0.09); p.setXYZ(i, q.x * k * (1 + v * 0.08), q.y * (0.94 - v * 0.07), q.z * k); }
    // общие нормали на рёбрах коробки
    g.computeVertexNormals(); const map = new Map(); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(x => x.toFixed(3)).join(); const e = map.get(k); if (e) { e.v.add(new THREE.Vector3().fromBufferAttribute(n, i)); e.i.push(i); } else map.set(k, { v: new THREE.Vector3().fromBufferAttribute(n, i), i: [i] }); }
    map.forEach(e => { e.v.normalize(); e.i.forEach(i => n.setXYZ(i, e.v.x, e.v.y, e.v.z)); }); return g;
  });
  const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.04, transmission: 1, thickness: 0.55, ior: 1.31, envMapIntensity: 1.1 });
  m.onBeforeCompile = s => {
    s.uniforms.uEnv = envU; s.uniforms.uN3 = RB.noise3(THREE); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO,vNO,vCO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position; vNO=normal; vCO=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vO,vNO,vCO; uniform sampler2D uEnv;
      float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      ${RB.NOISE}
      vec3 envAt(vec3 d){ return min(texture2D(uEnv,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5)).rgb,vec3(6.)); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=.025+.2*smoothstep(.55,.85,n3(vO*7.+3.));')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 q=vO*8.; vec3 w=vec3(n3(q),n3(q+17.),n3(q+31.))-.5; vec3 w2=vec3(n3(q*4.),n3(q*4.+9.),n3(q*4.+21.))-.5; normal=normalize(normal+w*.34+w2*.09); }`)
      .replace('#include <transmission_fragment>', `#include <transmission_fragment>
        { vec3 rd=refract(normalize(vO-vCO),normalize(vNO),.763); vec3 b=vec3(.41); vec3 tt=(sign(rd)*b-vO)/(rd+vec3(1e-5)); tt=max(tt,0.); float L=min(tt.x,min(tt.y,tt.z));
          float cloud=0.,crack=0.,bub=0.; float j=h3(vec3(gl_FragCoord.xy,1.)); const int NS=${lite ? 8 : 12};
          for(int i=0;i<NS;i++){ vec3 p=vO+rd*L*(float(i)+j)/float(NS);
            float r=length(p*vec3(1.05,.85,1.05)+(vec3(n3(p*4.),n3(p*4.+5.),n3(p*4.+9.))-.5)*.28);
            float f=n3(p*vec3(9.,26.,9.)); cloud+=smoothstep(.25,.02,r)*smoothstep(.4,.85,f*.7+n3(p*30.)*.4)*L*1.5;
            bub+=smoothstep(.83,.9,n3(p*vec3(30.,16.,30.)))*smoothstep(.36,.12,r)*L*2.5;
            float w=(n3(p*5.)-.5)*.16;
            float c1=abs(dot(p,vec3(.62,.35,.7))-.07+w), c2=abs(dot(p,vec3(-.55,.75,.36))+.1-w), c3=abs(dot(p,vec3(.2,-.5,.84))+.17+w);
            float st=L/float(NS); crack+=(smoothstep(st*.8+.004,0.,c1)*smoothstep(.42,.6,n3(p*3.+2.))+smoothstep(st*.8+.004,0.,c2)*smoothstep(.48,.62,n3(p*3.+8.))+.7*smoothstep(st*.8+.004,0.,c3)*smoothstep(.5,.66,n3(p*3.+15.)))*(.35+.65*n3(p*24.)); }
          vec3 ep=vO+rd*L, an=abs(ep)/b; float edge=max(min(an.x,an.y),min(max(an.x,an.y),an.z)); vec3 N2=tt.x<=L+1e-4?vec3(sign(rd.x),0.,0.):tt.y<=L+1e-4?vec3(0.,sign(rd.y),0.):vec3(0.,0.,sign(rd.z));
          vec3 back=envAt(reflect(rd,N2)); vec3 lit=vec3(.93,.97,1.)*(.62+.5*clamp(normal.y*.6+.5,0.,1.));
          float cl=1.-exp(-cloud); totalDiffuse*=vec3(.94,.985,1.)*(1.-.42*smoothstep(.86,1.,edge)); totalDiffuse+=back*vec3(.1,.115,.125);
          totalDiffuse=mix(totalDiffuse,lit,cl*.7); totalDiffuse+=lit*(min(crack,1.3)*.42+min(bub,1.)*.45); totalDiffuse+=vec3(.75,.9,1.)*.08*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.); }`);
  };
  return i => { const o = new THREE.Mesh(geos[i % 3], m); o.scale.setScalar(1); return o; };
};
