// Брызги: каждая капля отдельная линза, вытянутая по скорости, как на снимке с короткой выдержкой. Плюс лёгкая газовая дымка.
RB.makeSpray = function (THREE, { envU, lite, depth }) {
  const N = lite ? 300 : 620, g = new THREE.InstancedBufferGeometry(), R = Math.random, A = new Float32Array(N * 4), Q = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) { A[i] = R(); Q[i] = R(); }
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('aQ', new THREE.InstancedBufferAttribute(Q, 4)); g.instanceCount = N;
  const U = { tBg: { value: null }, tDepth: { value: depth }, uEnv: envU, uRes: { value: new THREE.Vector2(1, 1) }, uO: { value: new THREE.Vector3() }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uJ: { value: new THREE.Color() }, uTau: { value: 0 }, uPow: { value: 1 }, uSc: { value: 1 }, uMode: { value: 1 }, uTurb: { value: 0 }, uA: { value: 1 }, uT: { value: 0 } };
  const m = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec4 aA,aQ; uniform vec3 uO,uUp; uniform float uTau,uPow,uSc,uMode,uT; varying vec2 vQ; varying vec4 vK; varying vec2 vD; varying float vZ,vR;
      float hs(float n){ return fract(sin(n*91.345)*47453.545); }
      void main(){ vec3 p=uO, v=vec3(0.); float r=0., mist=0., al=1.; vec3 sx=normalize(cross(uUp,vec3(.1,.2,1.))), sz=cross(sx,uUp);
        if(uMode<1.5){ mist=step(aQ.w,.36); float b=(mist>.5?.3:.42)*pow(aA.x,1.7), age=uTau-b, jet=floor(aA.w*13.), an=mix(jet*.4833+hs(jet)*.4+(aA.z-.5)*.3,aA.w*6.283,step(.62,aQ.y));
          float tl=mist>.5?.1+.75*aA.y:.05+.5*mix(hs(jet+3.),aA.y,.45)+.5*pow(aA.y,9.); vec3 d=normalize(uUp+(sx*cos(an)+sz*sin(an))*tl);
          float k=mist>.5?4.2:.55, sp=(mist>.5?3.+3.*aA.z:(1.7+3.1*pow(aA.z,1.3))*(1.-.5*aA.x)*uPow)*uSc, e=exp(-k*max(age,0.)); p+=(sx*(aQ.z-.5)+sz*(aQ.y-.5))*.2*uSc+d*sp*(1.-e)/k; float gr=mist>.5?.12:3.5; p.y-=gr*age*age; v=d*sp*e-vec3(0.,2.*gr*age,0.);
          r=mist>.5?.012+.05*age*(.5+aQ.x):(.0022+.016*pow(aQ.x,9.)+.006*aQ.x*aQ.x)*uSc*(1.-smoothstep(1.3,2.,age)); al=mist>.5?(1.-smoothstep(.15,.75,age))*.085:1.; r*=smoothstep(0.,.07,age); }
        else { float per=.42+.2*aA.y, c=uTau/per+aA.x*7.+aA.z, age=fract(c)*per, id=floor(c)*3.7+aA.w*50.; float an=hs(id)*6.283; v=vec3(cos(an)*(.1+.32*hs(id+1.)),.55+1.15*hs(id+2.),sin(an)*(.1+.32*hs(id+1.)))*uSc; p+=v*age; p.y-=3.1*age*age*uSc; v.y-=6.2*age*uSc; r=(.0028+.0085*pow(hs(id+3.),4.))*uSc*step(aQ.w,.07)*step(uO.y,p.y+.01)*step(age,uTau); }
        vec4 mv=viewMatrix*vec4(p,1.); vec2 w=(viewMatrix*vec4(v,0.)).xy; float s=length(w); vec2 dr=s>.001?w/s:vec2(0.,1.); float L=mist>.5?r:r+s*.0085, W=mist>.5?r:r*mix(1.,.82,clamp(s*.2,0.,1.)); vQ=position.xy*1.12; vD=dr; vR=r; vZ=mv.z; vK=vec4(mist,al,aQ.y*6.283,W/max(L,1e-5));
        mv.xy+=(dr*vQ.y*L+vec2(dr.y,-dr.x)*vQ.x*W); gl_Position=r<.0006?vec4(9.,9.,9.,1.):projectionMatrix*mv; }`,
    fragmentShader: `varying vec2 vQ,vD; varying vec4 vK; varying float vZ,vR; uniform sampler2D tBg,tDepth,uEnv; uniform vec2 uRes; uniform vec3 uJ; uniform float uTurb,uA,uT;
      float vz(float d){ return ${(0.1 * 60).toFixed(4)}/(${(60 - 0.1).toFixed(4)}*d-60.); }
      void main(){ vec2 uv=gl_FragCoord.xy/uRes; if(vz(texture2D(tDepth,uv).x)>vZ+.004) discard; float an=atan(vQ.y,vQ.x), w=1.+.07*sin(an*2.+vK.z)+.05*sin(an*3.+vK.z*2.3+uT*9.); vec2 q=vQ*w; float r2=dot(q,q);
        if(vK.x>.5){ if(r2>1.) discard; float a=(1.-r2)*(1.-r2)*vK.y*uA; gl_FragColor=vec4(mix(vec3(.95),uJ,.25),a); }
        else { float l=sqrt(r2), fw=fwidth(l), a=1.-smoothstep(1.-fw*1.4,1.,l); if(a<=0.) discard; float z=sqrt(max(1.-r2,0.)); vec2 nn=vec2(vD.y,-vD.x)*q.x+vD*q.y; vec3 n=vec3(nn,z);
          vec2 asp=vec2(uRes.y/uRes.x,1.); vec3 bg=texture2D(tBg,clamp(uv-nn*asp*(.02+vR*2.4),.003,.997)).rgb; bg=mix(bg,vec3(max(bg.r,max(bg.g,bg.b))*.45+.3+1.25*smoothstep(-.35,.75,dot(nn,vec2(.45,-.8)))),.72); float th=.3+clamp(vR*34.,0.,1.3)*z; vec3 sg=-log(clamp(uJ,.012,.985)); vec3 c=bg*exp(-sg*(th*1.3+.1)); c=mix(c,uJ*(.35+.5*clamp(n.y*.5+.5,0.,1.)),uTurb*.7);
          c*=mix(.4,1.08,smoothstep(.0,.62,z)); c+=mix(uJ,vec3(1.),.35)*.55*pow(clamp(dot(n,normalize(vec3(.35,-.8,.3))),0.,1.),4.);
          vec3 rf=reflect(vec3(0.,0.,-1.),n); float f=.03+.97*pow(1.-z,5.); c+=min(texture2D(uEnv,vec2(atan(rf.z,rf.x)*.1591549+.5,asin(clamp(rf.y,-1.,1.))*.3183099+.5)).rgb,vec3(3.))*f*.6; c+=1.5*smoothstep(.94,.985,dot(rf,normalize(vec3(-.5,.72,.5))));
          gl_FragColor=vec4(c,a*uA*mix(.6,1.,smoothstep(.12,.6,vK.w))); }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; const scene = new THREE.Scene(); scene.add(mesh); return { scene, U };
};
