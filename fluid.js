// Сок. Тысячи частиц складываются в общее поле, из него получается цельная поверхность:
// капли сливаются в струи, преломляют сцену, поглощают свет и отражают студию. Здесь же глубина резкости и вывод кадра.
RB.makeFluid = function (THREE, renderer, { lite, envU, CAM }) {
  const H = THREE.HalfFloatType, rtOpt = { type: H, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  const rtScene = new THREE.WebGLRenderTarget(4, 4, { type: H, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const rtDof = new THREE.WebGLRenderTarget(4, 4, rtOpt), rtField = new THREE.WebGLRenderTarget(4, 4, rtOpt), rtBlur = new THREE.WebGLRenderTarget(4, 4, rtOpt), rtGlass = new THREE.WebGLRenderTarget(4, 4, rtOpt);
  // банка в полной чёткости: рисуется только её прямоугольник, потом ложится на кадр с учётом того, что её закрывает
  const rtCan = new THREE.WebGLRenderTarget(4, 4, { type: H, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }), nat = new THREE.Vector2(1, 1), P3 = new THREE.Vector3();
  const cpM = { t: { value: null } };
  const cam2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const s2 = new THREE.Scene(); s2.add(quad);
  const near = 0.1, far = 60, ZF = `float vz(float d){ return ${(near * far).toFixed(4)}/((${(far - near).toFixed(4)})*d-${far.toFixed(4)}); }`;
  const full = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, fragmentShader, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', depthTest: false, depthWrite: false });

  /* частицы */
  const k = lite ? 0.55 : 1, NC = Math.round(4200 * k), ST = lite ? 26 : 40, PER = lite ? 40 : 64, NF = lite ? 60 : 130, N = NC + ST * PER + NF, S = new Float32Array(N * 4), K = new Float32Array(N * 4), R = Math.random;
  let i = 0; const put = (a, b, c, d) => { S.set([R(), R(), R(), R()], i * 4); K.set([a, b, c, d], i * 4); i++; };
  for (let n = 0; n < NC; n++) put(0, R(), n % 2, R() < 0.2 ? 1 : 0);
  for (let s = 0; s < ST; s++) { const a = s / ST * 6.283 + R() * 0.3, e = R(); for (let n = 0; n < PER; n++) put(1, n / PER, a, e); }
  for (let n = 0; n < NF; n++) put(2, n, n * 2.39996 + R(), n % 4 === 0 ? 1 : 0);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('aS', new THREE.BufferAttribute(S, 4)); g.setAttribute('aK', new THREE.BufferAttribute(K, 4));
  const U = { uT: { value: 0 }, uTau: { value: -1 }, uExit: { value: 0 }, uDir: { value: 1 }, uSet: { value: 0 }, uO: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector2() }, uPx: { value: 1 }, uRes: { value: new THREE.Vector2() }, uSw: { value: 1 }, uSc: { value: 1 }, uMode: { value: 0 }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uPow: { value: 1 }, tDepth: { value: rtScene.depthTexture } };
  const pm = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    vertexShader: `attribute vec4 aS,aK; uniform float uT,uTau,uExit,uDir,uPx,uSw,uSc; uniform vec3 uO,uUp; uniform vec2 uB; uniform float uMode,uPow; varying float vZ,vR;
      float hs(float n){ return fract(sin(n*91.345)*47453.545); }
      void main(){ vec3 p=uO; float r=0.; vec4 s=aS;
        if(uMode>.5){   // выброс из открытой банки: короткий пенный толчок и несколько тонких живых струй
          vec3 sx=normalize(cross(uUp,vec3(.1,.2,1.))), sz=cross(sx,uUp);
          if(aK.x<.5){ if(aK.y<.1){ float q=aK.y/.1, b=.34*pow(q,1.4), age=uTau-b, an=s.x*6.283, sp=sqrt(s.y); vec3 rd=sx*cos(an)+sz*sin(an), v=(uUp*(1.4+2.*s.z)*(1.-.5*q)+rd*sp*(.2+.35*s.w))*uPow*uSc;
            p+=rd*sp*.07*uSc+v*age; p.y-=3.5*age*age; r=(.006+.01*s.z*s.w)*uSc*step(0.,age)*(1.-smoothstep(.12,.42,age)); } }
          else if(aK.x<1.5&&hs(aK.z*7.3)<.42){ float u=aK.y, sd=aK.z*7.3, b=.16*hs(sd+9.)+u*(.05+.15*hs(sd+1.)), age=uTau-b, an=aK.z+1.1*sin(u*2.6+sd), tl=.08+.62*hs(sd+5.)+.16*sin(u*4.+sd*2.); vec3 d=normalize(uUp+(sx*cos(an)+sz*sin(an))*tl);
            p+=d*(2.2+2.5*hs(sd+7.))*(1.-.55*u)*uPow*uSc*age; p.y-=3.5*age*age; float brk=mix(1.,smoothstep(-.1,.7,sin(u*(13.+15.*hs(sd+3.))+sd+age*3.)),smoothstep(.07,.3,age));
            p+=(s.xyz-.5)*.05*age; r=(.0045+.0105*pow(hs(sd+4.),1.5))*(.7+.6*s.z)*mix(1.2,.6,u)*brk*uSc*smoothstep(0.,.03,age)*(1.-smoothstep(.45,.95,age)); } }
        else if(aK.x<.5){ float t=aK.y, tb=uTau+.18, hd=tb/.62, tl=(tb-.5)/1.1-.05, age=max(hd-t,0.)*.62;
          float w=smoothstep(tl,tl+.25,t)*(1.-smoothstep(hd-.1,hd,t))*smoothstep(0.,.05,t)*(1.-smoothstep(.94,1.,t));
          float a=t*10.37+aK.z*3.1416-uT*1.4*uDir, rr=.76+.32*t+.05*sin(t*17.+aK.z*2.); vec3 rad=vec3(cos(a),0.,sin(a));
          float puls=.62+.38*sin(t*31.-uT*6.+aK.z*4.)+.3*sin(t*67.+uT*4.);
          vec2 o=vec2(s.x-.5,s.y-.5)*vec2(.05,.17)*(.45+puls*.75);
          p+=(rad*(rr+o.x)+vec3(0.,-1.3+2.7*t+.1*sin(t*11.+aK.z)+o.y,0.))*uSc; r=(.062+.018*s.z)*sqrt(w)*(.6+.5*puls);
          if(aK.w>.5){ float v=.25+1.5*s.w*s.w; vec3 tg=vec3(-rad.z,0.,rad.x); p+=rad*age*v+tg*age*(s.x-.5)*1.2+vec3(0.,(s.y-.35)*age*1.3-1.6*age*age,0.); r=(.012+.045*s.z*s.z*s.z)*step(.001,w)*smoothstep(0.,.1,age); }
          r*=uSw*step(0.,uTau); }
        else if(aK.x<1.5){ float u=aK.y, sd=aK.z*7.3, e=(1.-exp(-1.5*uTau))/1.5; float el=aK.w*2.-1.;
          vec3 d=normalize(vec3(cos(aK.z),sin(aK.z)*.85+.25,el*.95)); float sp=(3.4+4.6*hs(sd))*(1.-.72*u); vec3 sid=normalize(cross(d,vec3(.3,.2,1.))), up=cross(d,sid);
          p+=vec3(0.,(hs(sd+1.)-.5)*1.5,0.)*uSc+d*sp*e*1.3; p.y-=(2.2+.8*hs(sd+2.))*uTau*uTau;
          p+=(sid*sin(u*9.+sd)+up*cos(u*7.+sd*2.))*.09*(.3+uTau)*u; p+=(sid*(s.x-.5)+up*(s.y-.5))*(.02+.07*uTau*u*s.z);
          float brk=mix(1.,smoothstep(-.15,.75,sin(u*(16.+16.*hs(sd+3.))+sd)),clamp(uTau*1.5-.3,0.,1.));
          r=(.03+.05*hs(sd+4.))*mix(1.35,.5,smoothstep(0.,.35,u))*brk*(.9+.2*s.z)*clamp(uTau*9.,0.,1.)*clamp((2.5-uTau)*1.6,0.,1.); if(s.w>.86) r*=.4; r*=step(0.,uTau)*(1.-uExit); }
        else { float q=1.-exp2(-7.*max(uTau,0.)), z=s.w*2.7-1.5, kz=(${CAM.toFixed(2)}-z)/${CAM.toFixed(2)}; vec2 rs=vec2(cos(aK.z)*(.32+.66*s.x),sin(aK.z)*(.3+.66*s.y))*uB*kz;
          vec3 to=vec3(rs+vec2(0.,sin(uT*.8+aK.z*3.)*.05),z); p=mix(uO+vec3(0.,(s.y-.5)*1.4,0.),to,q); p.xy+=(p.xy-uO.xy)*uExit*uExit*3.;
          r=(.012+(aK.w>.5?.075:.03)*pow(s.z,2.2))*clamp(uTau*6.,0.,1.)*(1.-uExit)*step(0.,uTau); }
        vec4 mv=viewMatrix*vec4(p,1.); vZ=mv.z; vR=r; gl_Position=projectionMatrix*mv; gl_PointSize=r<.0015?0.:max(2.*r*1.22*uPx/-mv.z,1.); if(r<.0015) gl_Position=vec4(9.,9.,9.,1.); }`,
    fragmentShader: `uniform sampler2D tDepth; uniform vec2 uRes; uniform float uSet; varying float vZ,vR; ${ZF}
      void main(){ vec2 q=gl_PointCoord*2.-1.; float r2=dot(q,q); if(r2>1.) discard; float w=(1.-r2)*(1.-r2);
        float sz=vz(texture2D(tDepth,gl_FragCoord.xy/uRes).x); w*=smoothstep(-.06,.0,vZ+vR*sqrt(1.-r2)-sz); if(w<=0.) discard; gl_FragColor=vec4(w,w*vR,w*uSet,w*-vZ); }` });
  const pts = new THREE.Points(g, pm); pts.frustumCulled = false; const s1 = new THREE.Scene(); s1.add(pts);

  /* постобработка */
  const dofU = { t: { value: rtScene.texture }, tDepth: U.tDepth, px: { value: new THREE.Vector2() }, amt: { value: 0.55 } };
  const dofM = full(dofU, `varying vec2 vUv; uniform sampler2D t,tDepth; uniform vec2 px; uniform float amt; ${ZF}
    float coc(float d){ if(d>.9999) return 0.; float z=-vz(d); return clamp(abs(1./z-1./${(CAM - 0.35).toFixed(3)})*70.-1.1,0.,3.2)*amt; }
    void main(){ float d0=texture2D(tDepth,vUv).x, c0=coc(d0); vec4 s=texture2D(t,vUv); float w=1.; const float RM=3.2;
      for(int i=0;i<${lite ? 10 : 14};i++){ float f=float(i)+.5, r=sqrt(f/${lite ? '10.' : '14.'})*RM, a=f*2.39996; vec2 o=vec2(cos(a),sin(a))*r; vec2 q=vUv+o*px; float d=texture2D(tDepth,q).x, c=coc(d); if(d>d0+.0004) c=min(c,c0*1.0); if(d>.9999) c=c0;
        float k=smoothstep(r-.5,r+.5,c); s+=texture2D(t,q)*k; w+=k; } gl_FragColor=vec4(s.rgb/w,0.); }`);
  const blU = { t: { value: null }, d: { value: new THREE.Vector2() } };
  const blM = full(blU, 'varying vec2 vUv; uniform sampler2D t; uniform vec2 d; void main(){ gl_FragColor=texture2D(t,vUv)*.375+(texture2D(t,vUv+d)+texture2D(t,vUv-d))*.25+(texture2D(t,vUv+d*2.)+texture2D(t,vUv-d*2.))*.0625; }');
  const J = { jA: { value: new THREE.Color() }, jB: { value: new THREE.Color() }, tuA: { value: 0 }, tuB: { value: 0 } };
  const canU = { tc: { value: rtCan.texture }, td: { value: rtCan.depthTexture }, tDepth: U.tDepth, on: { value: 0 }, nat: { value: nat }, org: { value: new THREE.Vector2() }, sz: { value: new THREE.Vector2(1, 1) }, lim: { value: new THREE.Vector2(1, 1) }, lo: { value: new THREE.Vector2() } };
  const CAN = `uniform sampler2D tc,td,tDepth; uniform float on; uniform vec2 nat,org,sz,lim,lo; ${ZF}
    vec3 sharp(vec4 s){ vec2 q=(vUv*nat-org)/sz; if(on<.5||q.x<=0.||q.y<=0.||q.x>=lim.x||q.y>=lim.y) return s.rgb; vec4 c=texture2D(tc,q); if(c.a<.002) return s.rgb;
      vec2 e=1.5/vec2(textureSize(tc,0)); float d=min(texture2D(td,q).x,min(min(texture2D(td,q+vec2(e.x,0.)).x,texture2D(td,q-vec2(e.x,0.)).x),min(texture2D(td,q+vec2(0.,e.y)).x,texture2D(td,q-vec2(0.,e.y)).x)));
      float z=vz(d)+.15, v=0.; for(int i=0;i<6;i++){ float a=float(i)*2.4; v+=step(vz(texture2D(tDepth,vUv+vec2(cos(a),sin(a))*sqrt((float(i)+.5)/6.)*1.6*lo).x),z); } // мягкий край у фруктов перед банкой
      return mix(s.rgb,s.rgb*(1.-c.a)+min(c.rgb,vec3(8.)),v/6.*(1.-s.a)); }`;
  const outU = { t: { value: rtDof.texture }, f: { value: rtField.texture }, px: { value: new THREE.Vector2() }, wpp: { value: 1 }, asp: { value: 1 }, uT: U.uT, uEnv: envU, ...J, ...canU };
  const outM = full(outU, `varying vec2 vUv; uniform sampler2D t,f,uEnv; uniform vec2 px; uniform float wpp,asp,uT,tuA,tuB; uniform vec3 jA,jB;
    #include <common>
    ${CAN}
    float hgt(vec2 q){ vec4 a=texture2D(f,q); return a.x<.002?0.:a.y/a.x*pow(a.x,.25); }
    vec3 env(vec3 d){ return min(texture2D(uEnv,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5)).rgb,vec3(30.)); }
    void main(){ vec3 col=sharp(texture2D(t,vUv)); vec4 a=texture2D(f,vUv);
      if(a.x>.004){ float h=hgt(vUv)*1.5, k=2.; vec2 e=px*k; float dep=a.w/a.x, st=2.*k*wpp*dep/${CAM.toFixed(2)};
        vec2 gr=1.5*vec2(hgt(vUv+vec2(e.x,0.))-hgt(vUv-vec2(e.x,0.)),hgt(vUv+vec2(0.,e.y))-hgt(vUv-vec2(0.,e.y)))/st; float gl=length(gr); gr*=min(1.,5./max(gl,1e-4)); vec3 n=normalize(vec3(-gr,1.));
        float al=smoothstep(.004,.05,a.x), mixS=clamp(a.z/a.x,0.,1.); vec3 ju=mix(jA,jB,mixS); float tu=mix(tuA,tuB,mixS), th=h*2.;
        vec2 ru=vUv-n.xy*(.012+h*.42)*vec2(1./asp,1.); vec3 bgc=texture2D(t,clamp(ru,.002,.998)).rgb;
        { float gl2=smoothstep(-.35,.75,dot(n.xy,vec2(.45,-.8))); bgc=mix(bgc,vec3(max(bgc.r,max(bgc.g,bgc.b))*.4+.34+1.15*gl2),.8*(1.-exp(-th*90.))); }   // свет входит слева сверху и собирается у противоположного края
        vec3 sig=-log(clamp(ju,.012,.97)); vec3 body=bgc*exp(-sig*(th*9.+.55));
        vec3 L=normalize(vec3(-.5,.75,.55)); float dif=clamp(dot(n,L)*.6+.4,0.,1.); vec3 sc=ju*(.2+.85*pow(dif,1.4)); body=mix(body,sc,tu*(1.-exp(-th*16.)));
        float back=pow(clamp(dot(n,normalize(vec3(.45,-.75,.35))),0.,1.),2.5); body+=mix(ju,vec3(1.),.25)*back*.42*exp(-sig*th*2.);
        float nz=clamp(n.z,0.,1.), fr=.025+.975*pow(1.-nz,5.); body*=mix(.5,1.06,smoothstep(.08,.55,nz));
        vec3 rf=reflect(vec3(0.,0.,-1.),n); body=body*(1.-fr*.8)+min(env(rf),vec3(3.))*fr*.75; body+=vec3(1.)*(smoothstep(.978,.995,dot(rf,L))*1.5+pow(max(dot(rf,normalize(vec3(.8,.35,.45))),0.),400.)*.8);
        col=mix(col,body,al); }
      vec2 c=(vUv-.5)*vec2(1.,.9); col*=1.-.42*smoothstep(.25,.95,dot(c,c)*2.4);
      gl_FragColor=vec4(max(col,0.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*91.,vec2(12.9898,78.233)))*43758.5453)-.5)*.012; }`);
  const copyM = full(cpM, 'varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=texture2D(t,vUv); }');
  function sharpCan(renderer, scene, camera, can, M) {
    let x0 = 1, x1 = -1, y0 = 1, y1 = -1; canU.on.value = 0; if (!can || !can.visible) return;
    for (let i = 0; i < 8; i++) { P3.set(i & 1 ? 0.56 : -0.56, i & 2 ? 1.5 : -1.34, i & 4 ? 0.56 : -0.56).applyMatrix4(can.matrixWorld).project(camera); x0 = Math.min(x0, P3.x); x1 = Math.max(x1, P3.x); y0 = Math.min(y0, P3.y); y1 = Math.max(y1, P3.y); }
    const px = (v, n) => Math.min(n, Math.max(0, Math.round((v * 0.5 + 0.5) * n))), X = px(x0, nat.x), Y = px(y0, nat.y), w = px(x1, nat.x) - X, h = px(y1, nat.y) - Y; if (w < 4 || h < 4) return;
    const k = Math.min(1, rtCan.width / w, rtCan.height / h), vw = Math.round(w * k), vh = Math.round(h * k); // лежащая банка шире буфера: рисуем чуть мельче
    const asp = camera.aspect, rx = M.uRes.value.x, ry = M.uRes.value.y; rtCan.viewport.set(0, 0, vw, vh); camera.setViewOffset(nat.x, nat.y, X, nat.y - Y - h, w, h); camera.layers.set(1); M.uRes.value.set(nat.x * k, nat.y * k); M.uFo.value.set(X * k, Y * k);
    renderer.setRenderTarget(rtCan); renderer.clear(); renderer.render(scene, camera);
    M.uRes.value.set(rx, ry); M.uFo.value.set(0, 0); camera.layers.set(0); camera.clearViewOffset(); camera.aspect = asp; camera.updateProjectionMatrix();
    canU.on.value = 1; canU.org.value.set(X, Y); canU.sz.value.set(rtCan.width / k, rtCan.height / k); canU.lim.value.set(vw / rtCan.width, vh / rtCan.height);
  }
  const FS = lite ? 0.55 : 0.7; let dirty = true;
  const pass = (m, rt) => { quad.material = m; renderer.setRenderTarget(rt); renderer.render(s2, cam2); };
  return {
    U, J, rtScene,
    resize(w, h, nw, nh, css, halfH) { nat.set(nw, nh); rtCan.setSize(Math.round(Math.min(nw, nh * 0.7)), Math.round(nh * 0.92)); canU.lo.value.set(1 / w, 1 / h); rtScene.setSize(w, h); rtDof.setSize(w, h); rtGlass.setSize(w, h); const a = Math.round(w * FS), b = Math.round(h * FS); dirty = true; rtField.setSize(a, b); rtBlur.setSize(a, b); U.uRes.value.set(a, b); U.uPx.value = b / 2 / Math.tan(Math.PI / 12); dofU.px.value.set(1 / css.w, 1 / css.h).multiplyScalar(Math.max(1.4, css.h / 330)); outU.px.value.set(1 / a, 1 / b); outU.wpp.value = 2 * halfH / b; outU.asp.value = w / h; },
    // sets: [{tau, exit, swirl}, {…}]
    render(scene, camera, sets, glass, spray, can, M) {
      const cs = can ? can.scale.x : 1; if (can) can.scale.setScalar(cs * 0.993); // чуть меньше, чтобы мягкий край не выглядывал из-под чёткого
      renderer.setRenderTarget(rtScene); renderer.clear(); renderer.render(scene, camera); if (can) { can.scale.setScalar(cs); can.updateMatrixWorld(true); } sharpCan(renderer, scene, camera, can, M); pass(dofM, rtDof);
      const ac = renderer.autoClear; let back = rtDof.texture;
      if (glass) { cpM.t.value = back; pass(copyM, rtGlass); const G = glass.U; G.tBg.value = back; G.tDepth.value = rtScene.depthTexture; G.uRes.value.set(rtScene.width, rtScene.height); glass.sync(camera); renderer.autoClear = false; renderer.setRenderTarget(rtGlass); renderer.render(glass.scene, camera); renderer.autoClear = ac; back = rtGlass.texture; }
      outU.t.value = back;
      const live = sets.some(s => s.tau >= 0 && s.exit < 1);
      if (live || dirty) { renderer.setRenderTarget(rtField); renderer.setClearColor(0, 0); renderer.clear(); } renderer.autoClear = false;
      sets.forEach(s => { if (s.tau < 0 || s.exit >= 1) return; const n = s.color; U.uMode.value = s.mode || 0; if (s.set) s.set(U); U.uTau.value = s.tau; U.uExit.value = s.exit; U.uSw.value = s.swirl; U.uSet.value = n; pm.uniformsNeedUpdate = true; renderer.render(s1, camera); });
      renderer.autoClear = ac;
      if (live || dirty) for (const q of [1, 1.8]) { const m = q * rtField.height / 1000; blU.t.value = rtField.texture; blU.d.value.set(m / rtField.width, 0); pass(blM, rtBlur); blU.t.value = rtBlur.texture; blU.d.value.set(0, m / rtField.height); pass(blM, rtField); }
      dirty = live; pass(outM, null);
      if (spray) { const P = spray.U; P.tBg.value = back; P.uRes.value.copy(nat); renderer.autoClear = false; renderer.render(spray.scene, camera); renderer.autoClear = ac; }
    },
  };
};
