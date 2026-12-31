// Стакан с напитком. Каждый луч честно проходит стекло, напиток и лёд: преломляется на границах, теряет цвет в толще
// и только потом видит фон. Струя из банки, уровень, пена и пузырьки живут в том же объёме.
RB.makeGlass = function (THREE, { envU, lite }) {
  const g = new THREE.Object3D(); g.visible = false; const H = 1.5, BASE = 0.13, V4 = () => new THREE.Vector4(), ri = y => 0.325 + 0.06 * y;
  const U = { uN3: RB.noise3(THREE), tBg: { value: null }, tDepth: { value: null }, uEnv: envU, uRes: { value: new THREE.Vector2(1, 1) }, uW2L: { value: new THREE.Matrix4() }, uL2W: { value: new THREE.Matrix4() }, uVP: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uK: { value: 1 },
    uL: { value: 0 }, uT: { value: 0 }, uFizz: { value: 0 }, uA: { value: 1 }, uJ: { value: new THREE.Color() }, uTurb: { value: 0.1 }, uAmb: { value: new THREE.Color() },
    uM: { value: new THREE.Vector3() }, uV: { value: new THREE.Vector3() }, uG: { value: 2.6 }, uAge: { value: -1 }, uStop: { value: 3 }, uIp: { value: [V4(), V4(), V4()] }, uIr: { value: [0, 1, 2].map(() => new THREE.Matrix3()) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }',
    fragmentShader: `varying vec3 vP; uniform sampler2D tBg,tDepth,uEnv; uniform vec2 uRes; uniform mat4 uW2L,uL2W,uVP; uniform vec3 uCam,uJ,uAmb,uM,uV; uniform float uK,uL,uT,uFizz,uA,uTurb,uG,uAge,uStop; uniform vec4 uIp[3]; uniform mat3 uIr[3];
      #define H 1.5
      #define B ${BASE}
      float h1(float n){ return fract(sin(n*91.345)*47453.545); } float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      ${RB.NOISE}
      float ri(float y){ return .325+.06*y; }
      float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
      float sect(vec2 d,float r){ d+=r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
      float tAt(float y){ float dy=max(uM.y-y,0.), b=max(-uV.y,0.); return (-b+sqrt(b*b+4.*uG*dy))/(2.*uG); }
      float stream(vec3 p){ if(uAge<0.||uAge>uStop+1.4) return 9.; if(p.y>uM.y+.05) return length(p-uM);
        float t=tAt(p.y), vy=max(-uV.y,0.)+2.*uG*t, sp=length(vec2(uV.x,vy)); vec2 q=p.xz-uM.xz-uV.xz*t;
        float tail=smoothstep(uAge-uStop-.02,uAge-uStop+.3,t), r=clamp(.066*sqrt(1.15/(sp+.45)),.024,.066)*mix(.35,1.,tail);
        float an=t*4.5+.25*sin(uT*2.3), e=.42*sin(t*17.-uT*.9)*exp(-t*1.6)+.12*sin(t*31.-uT*13.); float c=cos(an),s=sin(an); q=mat2(c,-s,s,c)*q; q/=vec2(1.+e,1.-e*.7);
        float d=(length(q)-r-.0022*sin(t*70.-uT*30.)*smoothstep(.05,.4,t))*.72; return max(d,max(t-uAge,uAge-uStop-t)*sp*.7); }
      vec2 hit(){ return uM.xz+uV.xz*tAt(uL); }
      float surf(vec2 q){ float r=length(q), d=length(q-hit()); float w=uFizz*(.011*sin(d*42.-uT*19.)*exp(-d*4.)+.008*sin(q.x*23.+uT*11.)*sin(q.y*19.-uT*9.)+.022*exp(-pow((d-.075)*22.,2.))); return uL+w+.0012*sin(q.x*9.+uT*1.7)+.011*exp(-(ri(uL)-r)*42.); }
      float ice(vec3 p){ float d=9.; for(int i=0;i<3;i++){ float s=uIp[i].w; if(s<.001) continue; vec3 q=p-uIp[i].xyz; float o=length(q)-s*1.75; if(o>.05){ d=min(d,o); continue; } q=uIr[i]*q; vec3 a=abs(q)-s*.78; float b=length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.)-s*.22; b+=s*.035*sin(q.x*11./s*.35+float(i))*sin(q.y*9./s*.35)*sin(q.z*10./s*.35+1.); d=min(d,b*.92); } return d; }
      vec3 map(vec3 p){ float r=length(p.xz), R=ri(p.y); float o=sect(vec2((r-R-.021)*.998,abs(p.y-H*.5)-H*.5),p.y>.75?.0098:.03), c=sect(vec2((r-R)*.998,B+.012*exp(-r*r*40.)-p.y),.045);
        float gl=max(o,-c), l=max(c-.004,p.y-surf(p.xz)); if(uL<B+.012) l=9.; l=smin(l,stream(p),.022); return vec3(gl,l,ice(p)); }
      int med(vec3 m){ return m.x<0.?1:m.z<0.?3:m.y<0.?2:0; }
      vec3 nor(vec3 p,int k){ const vec2 e=vec2(1.,-1.)*.0011; vec3 a=map(p+e.xyy),b=map(p+e.yyx),c=map(p+e.yxy),d=map(p+e.xxx); vec4 v=k==1?vec4(a.x,b.x,c.x,d.x):k==3?vec4(a.z,b.z,c.z,d.z):vec4(a.y,b.y,c.y,d.y); return normalize(e.xyy*v.x+e.yyx*v.y+e.yxy*v.z+e.xxx*v.w+1e-7); }
      vec3 env(vec3 d){ d=normalize(mat3(uL2W)*d); vec3 c=min(texture2D(uEnv,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5)).rgb,vec3(5.));
        float az=atan(d.x,d.z); c+=2.6*smoothstep(.2,.15,abs(az+.95))*smoothstep(.75,.6,abs(d.y-.05))+1.1*smoothstep(.09,.06,abs(az-1.25))*smoothstep(.7,.55,abs(d.y)); return c; }
      vec3 back(vec3 p,vec3 rd){ vec3 w=(uL2W*vec4(p,1.)).xyz, d=normalize(mat3(uL2W)*rd); vec3 e=env(rd)*.42+uAmb*.5; if(d.z>-.08) return e; vec3 q=w+d*((-1.4-w.z)/d.z); vec4 c=uVP*vec4(q,1.); vec2 u=c.xy/c.w*.5+.5; vec2 o=abs(u-.5); float k=smoothstep(.62,.48,max(o.x,o.y))*smoothstep(-.12,-.42,d.z);
        return mix(e,texture2D(tBg,clamp(u,.004,.996)).rgb,k); }
      // пузырьки, прилипшие к стенке и бегущие вверх: смещение нормали и блик
      vec3 bub(vec3 p){ vec2 a=vec2(atan(p.x,p.z)*.36,p.y); vec3 o=vec3(0.); for(int k=0;k<2;k++){ float s=k==0?.03:.05; vec2 q=a/s; if(k==1) q.y-=uT*(3.+3.*uFizz); vec2 id=floor(q),f=fract(q)-.5; float r=h2(id+float(k)*17.), R=(k==0?.1:.085)*(.5+h2(id+3.)); vec2 c=(vec2(h2(id+5.),h2(id+9.))-.5)*.7, d=f-c; float l=length(d), on=step(1.-(k==0?.2:.1)-.12*uFizz,r); if(on>0.&&l<R) o=vec3(d/R,smoothstep(R*.42,R*.2,length(d-vec2(-.35,.4)*R))+.25*smoothstep(R*.7,R,l)); } return o; }
      float cells(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 g=vec2(float(x),float(y)); vec2 o=g+.5+.42*sin(6.28*vec2(h2(i+g),h2(i+g+7.))+uT*.6)-f; float d=dot(o,o); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return sqrt(b)-sqrt(a); }
      void main(){ vec2 uv=gl_FragCoord.xy/uRes; vec3 wd=normalize(vP-uCam), ro=(uW2L*vec4(uCam,1.)).xyz, rd=normalize(mat3(uW2L)*wd);
        // вход в рабочий объём
        vec3 bmn=vec3(min(-.46,uM.x-.12),-.03,-.46), bmx=vec3(.46,max(H+.03,uM.y+.09),.46); if(uAge<0.){ bmn.x=-.46; bmx.y=max(H+.03,uIp[2].y+.3); } vec3 iv=1./rd, t0=(bmn-ro)*iv, t1=(bmx-ro)*iv, mn=min(t0,t1), mx=max(t0,t1); float tn=max(mn.x,max(mn.y,mn.z)), tf=min(mx.x,min(mx.y,mx.z)); if(tf<tn) discard;
        vec3 p=ro+rd*(tn+.001), thr=vec3(1.), col=vec3(0.), sig=-log(clamp(uJ,.012,.985)); float cov=1., trav=0.; int cur=0, hits=0; bool got=false; float wet=0.; vec2 hc=hit();
        for(int i=0;i<${lite ? 80 : 100};i++){
          vec3 m=map(p); int k=med(m);
          if(k!=cur){
            int s=(k==1||cur==1)?1:(k==3||cur==3)?3:2; vec3 n=nor(p,s); if(dot(n,rd)>0.) n=-n; float nv=-dot(n,rd);
            if(!got){ got=true; vec4 c=uVP*vec4((uL2W*vec4(p,1.)).xyz,1.); if(c.z/c.w*.5+.5>texture2D(tDepth,uv).x) discard; cov=smoothstep(0.,s==2?.3:.13,nv); }
            bool wall=(cur==1&&k==2)||(cur==2&&k==1);
            if(wall&&p.y>B+.03){ vec3 b=bub(p); if(b.z>0.||dot(b.xy,b.xy)>0.){ vec3 tx=normalize(vec3(p.z,0.,-p.x)); n=normalize(n+(tx*b.x+vec3(0.,1.,0.)*b.y)*.55); col+=thr*b.z*(.35+uJ*.4); } }
            if((k==2||cur==2)&&uL>B+.02){ float dep=surf(p.xz)-p.y, r=length(p.xz)/ri(uL); bool topS=!wall&&s==2&&abs(dep)<.012&&r<1.02;
              float fh=(.012+.075*uFizz)*(.75+.5*n3(vec3(p.xz*16.,uT*.5))), a=0.; if(wall) a=smoothstep(fh,fh*.6,dep)*step(-.02,dep)*.9; else if(topS) a=max(smoothstep(.8,.97,r)*.75,uFizz*smoothstep(.2,.5,n3(vec3(p.xz*13.,uT*.7))+uFizz*.35));
              if(a>.01){ vec2 q=wall?vec2(atan(p.x,p.z)*.36,p.y):p.xz; float c=cells(q*62.), c2=cells(q*120.+9.); vec3 fc=mix(uJ,vec3(1.),.68)*(.66+.2*smoothstep(0.,.35,c)+.14*smoothstep(0.,.3,c2)); a*=mix(.55,1.,smoothstep(.5,.05,c)); col+=thr*fc*a; thr*=1.-a; } }
            float a=cur==0?1.:cur==1?1.5:cur==2?1.34:1.31, b=k==0?1.:k==1?1.5:k==2?1.34:1.31, r0=(a-b)/(a+b); r0*=r0; float f=r0+(1.-r0)*pow(1.-nv,5.);
            vec3 rr=refract(rd,n,a/b); if(dot(rr,rr)<.01){ rd=reflect(rd,n); p+=n*.0028; } else { col+=thr*f*env(reflect(rd,n))*(hits==0?1.:.65); thr*=1.-f; rd=rr; p-=n*.0028; cur=k; }
            if(++hits>${lite ? 9 : 11}||max(thr.r,max(thr.g,thr.b))<.02) break; continue; }
          float d=cur==1?-m.x:cur==3?min(-m.z,m.x):cur==2?min(-m.y,min(m.x,m.z)):min(m.x,min(m.y,m.z)); d=max(d*.93,.0011); 
          if(cur==2){ wet+=d; float pl=uFizz*exp(-dot(p.xz-hc,p.xz-hc)*22.)*exp(-(uL-p.y)*2.1)*(.35+1.3*n3(p*vec3(26.,20.,26.)+vec3(0.,uT*3.,uT)))*step(p.y,uL), tb=uTurb*uTurb*9.+uTurb*.35+pl*9.; d=min(d,.09); float e=exp(-tb*d); vec3 lit=mix(uJ,vec3(1.),pl*.4)*(.42+.5*smoothstep(-.4,.4,-p.x*.8+p.z*.5)+.16*p.y); col+=thr*(1.-e)*lit; thr*=e*exp(-sig*d*(p.y>uL+.015?6.:1.35)); }
          else if(cur==3){ d=min(d,.035); float c=0.; for(int j=0;j<3;j++){ float s=uIp[j].w; if(s>.001){ vec3 q=uIr[j]*(p-uIp[j].xyz)/s; float l=length(q); c+=smoothstep(1.,.15,l)*(.25+1.5*smoothstep(.5,.8,n3(q*4.+float(j)*9.)))+2.*smoothstep(.06,.0,abs(q.x*.6+q.y*.5-q.z*.3+.25*n3(q*3.)-.12))*smoothstep(1.,.3,l); } } float e=exp(-c*d*4.2); col+=thr*(1.-e)*vec3(.82,.88,.93); thr*=e; }
          else if(cur==1) thr*=exp(-d*vec3(.5,.16,.3));
          p+=rd*d; trav+=d; if(cur==0&&(any(lessThan(p,bmn))||any(greaterThan(p,bmx)))) break; }
        if(!got) discard; vec3 bk=back(p,rd); bk=mix(bk,vec3(max(bk.r,max(bk.g,bk.b))*.65+.22+.75*smoothstep(-.55,.5,rd.y*.8-rd.x)),.74*(1.-exp(-wet*5.))); col+=thr*bk;   // напиток подсвечен студийным светом сзади
        vec3 bg=texture2D(tBg,uv).rgb; gl_FragColor=vec4(mix(bg,col,cov*uA),1.); }` });
  const proxy = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat); proxy.frustumCulled = false; const scene = new THREE.Scene(); scene.add(proxy);
  const E = new THREE.Euler(), M4 = new THREE.Matrix4(), smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  return { group: g, scene, U, H, BASE,
    // level 0…1, dropIn: лёд падает в стакан
    set(level, T, fizz, dropIn) {
      const y = BASE + 0.01 + 1.1 * level, has = level > 0.004; U.uL.value = has ? y : 0; U.uT.value = T; U.uFizz.value = fizz;
      const rest = [0.155, 0.16, 0.42], s = [0.135, 0.128, 0.122];
      for (let i = 0; i < 3; i++) { const q = Math.min(1, Math.max(0, dropIn * 1.6 - i * 0.2)), a = i * 2.1 + 0.6, f = has ? smooth((level - i * 0.03) / 0.12) : 0, yy = Math.max(BASE + rest[i], y - 0.045 - (i === 2 ? -0.03 : i * 0.045)), rr = i === 2 ? 0.05 : 0.165;
        U.uIp.value[i].set(Math.cos(a) * rr, yy + (1 - q) * (1 - q) * 1.9 + Math.sin(T * 1.5 + i * 2) * 0.008 * f + Math.sin(T * 13 + i) * 0.006 * fizz, Math.sin(a) * rr * 0.9, q > 0 && !(lite && i === 2) ? s[i] : 0);
        E.set(0.25 + i * 1.3 + Math.sin(T * 0.7 + i) * 0.05 * f, i * 1.9 + T * 0.07 * f, 0.2 + i * 0.8 + (1 - q) * 3); U.uIr.value[i].setFromMatrix4(M4.makeRotationFromEuler(E)).transpose(); }
      return y;
    },
    // струя: точка носика и скорость в координатах стакана
    sync(camera) {
      g.updateMatrixWorld(true); U.uL2W.value.copy(g.matrixWorld); U.uW2L.value.copy(g.matrixWorld).invert(); U.uVP.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); U.uCam.value.copy(camera.position); U.uK.value = g.scale.x;
      const on = U.uAge.value >= 0, x0 = on ? Math.min(-0.47, U.uM.value.x - 0.13) : -0.47, y1 = on ? Math.max(H + 0.04, U.uM.value.y + 0.1) : Math.max(H + 0.04, U.uIp.value[2].y + 0.31); const w = 0.47 - x0, h = y1 + 0.04;
      proxy.matrixAutoUpdate = false; proxy.matrix.makeScale(w, h, 0.94).setPosition((0.47 + x0) / 2, h / 2 - 0.04, 0).premultiply(g.matrixWorld);
    } };
};
