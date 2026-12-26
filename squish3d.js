// סקווישי בתלת־ממד: גוף רך אמיתי. רשת של נקודות אלסטיות ששומרת על הנפח, ומעליה עור חלק.
// החומר צמיגי: חלק מהמעיכה "נשאר" לרגע ומתרומם לאט, כמו קצף סקווישי אמיתי.
const SQ3 = (() => {
  let T, ren, scene, cam, env, light, floor, cur = null, loading = null; const cache = {}, V = (x, y, z) => new T.Vector3(x, y, z);
  const load = () => loading || (loading = new Promise((ok, no) => { if (window.THREE) return ok(); const s = document.createElement('script'); s.src = 'vendor/three.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); }).then(init));
  function init() {
    T = window.THREE; ren = new T.WebGLRenderer({ antialias: true, alpha: true }); ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.LinearToneMapping; ren.toneMappingExposure = .74; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
    ren.domElement.style.cssText = 'width:100%;height:100%;touch-action:none;cursor:grab;display:block'; ren.domElement.addEventListener('webglcontextlost', e => e.preventDefault());
    scene = new T.Scene(); cam = new T.PerspectiveCamera(30, 1, .1, 30);
    // סטודיו עם פנסים רכים, בשביל ברק אמיתי
    const st = new T.Scene(), box = (c, i, p, s) => { const m = new T.Mesh(new T.BoxGeometry(...s), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(...p); st.add(m); };
    box('#e8dcd2', .62, [0, 0, 0], [12, 12, 12]); box('#ffffff', 9, [-2.6, 4.6, 2.6], [2.6, .1, 2]); box('#fff0dc', 4, [4.6, 2, 2], [.1, 2.4, 2.4]); box('#d9ecff', 3, [-4.8, 1, -1], [.1, 3, 3]);
    const pm = new T.PMREMGenerator(ren); env = pm.fromScene(st, .03).texture; pm.dispose(); scene.environment = env;
    light = new T.DirectionalLight('#fff4e6', 1.5); light.position.set(-2.2, 4.2, 3); light.castShadow = true; light.shadow.mapSize.set(1024, 1024); Object.assign(light.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4, near: 1, far: 10 }); light.shadow.radius = 7; light.shadow.bias = -.0006; light.shadow.normalBias = .02; scene.add(light);
    floor = new T.Mesh(new T.PlaneGeometry(14, 14), new T.ShadowMaterial({ color: '#7a3f2a', opacity: .3 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  }

  // ===== צורה: פונקציית מרחק =====
  const rot = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a); return [x * c + y * s, y * c - x * s]; };
  function prim(q) {
    const k = q[0];
    if (k === 'e') { const [, X, Y, Z, a, b, d, r = 0] = q, c = Math.cos(r), s = Math.sin(r); return (x, y, z) => { x -= X; y -= Y; z -= Z; const u = x * c + y * s, v = y * c - x * s, k0 = Math.hypot(u / a, v / b, z / d), k1 = Math.hypot(u / a / a, v / b / b, z / d / d); return k1 < 1e-6 ? -Math.min(a, b, d) : k0 * (k0 - 1) / k1; }; }
    if (k === 'c') { const [, a, b, c, d, e, f, r1, r2] = q, ux = d - a, uy = e - b, uz = f - c, L = ux * ux + uy * uy + uz * uz; return (x, y, z) => { const t = Math.max(0, Math.min(1, ((x - a) * ux + (y - b) * uy + (z - c) * uz) / L)); return Math.hypot(x - a - ux * t, y - b - uy * t, z - c - uz * t) - (r1 + (r2 - r1) * t); }; }
    if (k === 't') return (x, y, z) => Math.hypot(Math.hypot(x, y) - q[1], z) - q[2];
    if (k === 'b') { const [, X, Y, Z, a, b, d, r] = q; return (x, y, z) => { const u = Math.abs(x - X) - a + r, v = Math.abs(y - Y) - b + r, w = Math.abs(z - Z) - d + r; return Math.hypot(Math.max(u, 0), Math.max(v, 0), Math.max(w, 0)) + Math.min(Math.max(u, v, w), 0) - r; }; }
    const [, P, h, r] = q; return (x, y, z) => { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const ex = P[j][0] - P[i][0], ey = P[j][1] - P[i][1], wx = x - P[i][0], wy = y - P[i][1], t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey))); d = Math.min(d, Math.hypot(wx - ex * t, wy - ey * t)); const a = y >= P[i][1], b = y < P[j][1], c = ex * wy > ey * wx; if ((a && b && c) || (!a && !b && !c)) s = -s; } const u = d * s + r * .55, w = Math.abs(z) - h + r; return Math.hypot(Math.max(u, 0), Math.max(w, 0)) + Math.min(Math.max(u, w), 0) - r; };
  }
  function sdf(m) { const f = m.s.map(prim), k = m.k || .085; return (x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < f.length; i++) { const e = f[i](x, y, z), h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; } return d; }; }
  // רשת חלקה מתוך הצורה (surface nets)
  function mesh(f) {
    const N = 62, S = 1.3, h = 2 * S / N, M = N + 1, v = new Float32Array(M * M * M), at = (i, j, k) => i + M * (j + M * k); for (let k = 0; k < M; k++) for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) v[at(i, j, k)] = f(-S + i * h, -S + j * h, -S + k * h);
    const id = new Int32Array(M * M * M).fill(-1), pos = [], ix = [], E = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) E.push([a, a | b]);
    for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let n = 0, x = 0, y = 0, z = 0; for (const [a, b] of E) { const p = v[at(i + (a & 1), j + (a >> 1 & 1), k + (a >> 2))], q = v[at(i + (b & 1), j + (b >> 1 & 1), k + (b >> 2))]; if (p < 0 === q < 0) continue; const t = p / (p - q); n++; x += (a & 1) + t * ((b & 1) - (a & 1)); y += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1)); z += (a >> 2) + t * ((b >> 2) - (a >> 2)); } if (n) { id[at(i, j, k)] = pos.length / 3; pos.push(-S + (i + x / n) * h, -S + (j + y / n) * h, -S + (k + z / n) * h); } }
    const quad = (a, b, c, d, s) => s ? ix.push(a, b, c, a, c, d) : ix.push(a, c, b, a, d, c);
    for (let k = 1; k < N; k++) for (let j = 1; j < N; j++) for (let i = 1; i < N; i++) { const p = v[at(i, j, k)] < 0; if (p !== v[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], p); if (p !== v[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], p); if (p !== v[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], p); }
    // הצמדה למשטח המדויק
    for (let i = 0; i < pos.length; i += 3) for (let r = 0; r < 2; r++) { const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]], d = f(x, y, z), e = .01, gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1, q = Math.max(-h, Math.min(h, d)) * .8; pos[i] -= gx / l * q; pos[i + 1] -= gy / l * q; pos[i + 2] -= gz / l * q; }
    return { pos: new Float32Array(pos), ix };
  }
  // ===== צבע: מחושב לכל פיקסל, ולכן חד גם מקרוב =====
  const F = n => { const s = (+n).toFixed(4); return s; }, col = h => { const c = new T.Color(h).convertSRGBToLinear(); return `vec3(${F(c.r)},${F(c.g)},${F(c.b)})`; };
  function paint(m) {
    let s = `vec3 K=${col(m.b)};float d,q;vec3 r=vRest;vec2 u;float fr=smoothstep(-.02,.03,r.z);float ink=0.;float fc=0.;`;
    const mixd = (c, soft = 0, fr = 1) => `q=${soft ? `(1.-smoothstep(${F(-soft)},${F(soft)},d))*.75` : '(1.-smoothstep(-1.,1.,d/max(fwidth(d),1e-4)))'}${fr ? '*fr' : ''};K=mix(K,${col(c)},q);`;
    for (const p of m.p) {
      const k = p[0];
      if (k === 'e') { const [, x, y, z, a, b, c, cl, ro = 0, so] = p; s += `u=r.xy-vec2(${F(x)},${F(y)});u=vec2(u.x*${F(Math.cos(ro))}+u.y*${F(Math.sin(ro))},u.y*${F(Math.cos(ro))}-u.x*${F(Math.sin(ro))});d=length(vec3(u/vec2(${F(a)},${F(b)}),(r.z-(${F(z)}))/${F(c)}))-1.;` + mixd(cl, so, 0); }
      else if (k === 'f' || k === 'd') { const [, x, y, a, b, cl, ro = 0, so] = p; s += `u=r.xy-vec2(${F(x)},${F(y)});u=vec2(u.x*${F(Math.cos(ro))}+u.y*${F(Math.sin(ro))},u.y*${F(Math.cos(ro))}-u.x*${F(Math.sin(ro))});d=length(u/vec2(${F(a)},${F(b)}))-1.;` + mixd(cl, so, k === 'f'); if (cl === '#33201c') s += 'ink=max(ink,q);'; if (FACE.test(cl)) s += 'fc=max(fc,q);'; }
      else if (k === 'l') { const [, x, y, X, Y, w, cl] = p; s += `u=vec2(${F(X - x)},${F(Y - y)});d=length(r.xy-vec2(${F(x)},${F(y)})-u*clamp(dot(r.xy-vec2(${F(x)},${F(y)}),u)/dot(u,u),0.,1.))-${F(w)};` + mixd(cl); if (FACE.test(cl)) s += 'fc=max(fc,q);'; }
      else { const [, x, y, R, w, cl] = p; s += `u=r.xy-vec2(${F(x)},${F(y)});d=max(abs(length(u)-${F(R)})-${F(w)},u.y+${F(R * .25)});` + mixd(cl) + 'fc=max(fc,q);'; }
    }
    return s;
  }
  // ===== חומרים מיוחדים =====
  // K צבע, R חספוס, M מתכתיות, E אור עצמי, fc אזור הפנים (נשאר ברור). dv כיוון המבט, בתוך הסקווישי
  const FACE = /^#(33201c|4a2a20|3d3548)$/, UD = { value: 0 };
  const HASH = `vec3 h3(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}
vec3 GQ(vec3 n){mat3 m=mat3(.64,.48,-.6,-.6,.8,0.,.48,.36,.8);return normalize(m*(floor((n*m)*3.+.5)+.001));}
vec3 hue(float h){return .5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));}`;
  const LUM = 'float L=sqrt(dot(K,vec3(.3,.55,.15)));';
  const FX = {
    gold: LUM + 'K=mix(vec3(1.,.66,.13)*mix(.3,1.15,L),K,fc);gM=1.-fc;gR=.2;gE=(1.-fc)*K*(.1+.3*smoothstep(-.2,1.,vNo.y))*vec3(1.,.85,.6);',
    silver: LUM + 'K=mix(vec3(.86,.89,.94)*mix(.25,1.1,L),K,fc);gM=1.-fc;gR=.17;gE=(1.-fc)*K*(.04+.28*smoothstep(-.2,1.,vNo.y));',
    glit: 'vec3 cl=floor(vRest*30.),hh=h3(cl);float on=step(.45,hh.x)*(1.-fc)*(1.-smoothstep(.3,.46,length(fract(vRest*30.)-.5)));K=mix(K,mix(vec3(1.),hue(hh.y),.35),on*.75);gM=on*.9;gR=mix(.42,.14,on);gN=(hh-.5)*1.5*on;gE=on*mix(vec3(1.),hue(hh.y),.45)*(.22+1.6*pow(max(0.,sin(dot(dv,hh*40.)+hh.z*6.3)),10.));',
    rain: LUM + 'vec3 rb=pow(hue(vRest.y*.52+vRest.x*.2+.12),vec3(1.5));K=mix(rb*mix(.35,1.,L)+.03,K,fc);gR=.24;gE=(1.-fc)*hue(dot(dv,vNo)*1.4)*pow(1.-abs(dot(dv,vNo)),2.)*.35;',
    gal: LUM + `float n1=ns(vRest*2.6+3.),n2=ns(vRest*5.+9.);vec3 g=mix(vec3(.09,.06,.42),vec3(.55,.1,.6),smoothstep(.3,.75,n1));g=mix(g,vec3(.08,.35,.8),smoothstep(.5,.85,n2)*.75);vec3 stz=vec3(0.);for(int i=0;i<5;i++){vec3 p=(vRest+dv*float(i)*.07)*(11.+float(i)*2.);vec3 c=floor(p),h=h3(c+float(i)*7.);float s=step(.72,h.x)*(1.-smoothstep(.02,.03+.13*h.y,length(fract(p)-.3-.4*h)));stz+=s*mix(vec3(1.),hue(h.z),.35);}K=mix(g*mix(.6,1.25,L)+.03,K,fc*.96);gE=(stz*1.1+g*.22)*(1.-fc);gR=.18;`,
    dia: LUM + 'float f1=1.-abs(dot(dv,vNo));vec3 fn=GQ(vNo);gF=1.-fc;K=mix(vec3(.55,.86,1.)*mix(.5,1.05,L),K,fc);K+=(1.-fc)*(hue(dot(fn,vec3(1.7,2.3,1.1))+dot(dv,fn)*1.5)-.5)*.4;K=max(K,0.);gM=.45*(1.-fc);gR=.05;gE=(1.-fc)*(pow(max(0.,dot(reflect(dv,fn),normalize(vec3(-.4,.75,.55)))),14.)*vec3(1.6)+vec3(.1,.2,.26)*f1);',
    gel: `vec3 rd=normalize(dv-vNo*.35),kk=K*vec3(.86,.96,1.);float dep=0.;vec3 bb=vec3(0.);for(int i=0;i<9;i++){vec3 p=(vRest+rd*(.04+float(i)*.085))*5.2;vec3 c=floor(p),h=h3(c);vec3 o=p-c-(.32+.36*h);float R=.13+.17*h.z,b=dot(o,rd),D=b*b-dot(o,o)+R*R;if(h.y>.3&&D>0.&&dep<.9){vec3 n=normalize(o+rd*(-b-sqrt(D)));float rim=pow(1.-abs(dot(n,rd)),2.);float hi=smoothstep(.86,.95,dot(n,normalize(vec3(-.45,.7,.55))));float a=(rim*.75+.14+hi)*(1.-float(i)*.075);bb+=(1.-dep)*a*vec3(.9,.98,1.);dep+=a*.6;}}K=mix(kk*.86+.02,K,fc);gE=(1.-fc)*(bb*.5+kk*pow(1.-abs(dot(dv,vNo)),1.6)*.35);gR=.07;`,
    slime: `vec3 qs=vRest*1.25;float w1=ns(qs*1.5+4.)*2.4,w2=ns(qs.zxy*1.7+11.)*2.4;float a1=ns(vec3(qs.x*1.6+w1,qs.y*3.+w2,qs.z*1.6-w1)),b1=ns(vec3(qs.z*1.7-w2,qs.y*2.6+w1+17.,qs.x*1.7+w2));K=mix(uA,uB,step(1.5,uN)*smoothstep(.4,.56,a1));K=mix(K,uC,step(2.5,uN)*smoothstep(.5,.62,b1));K=K*(.74+.2*w1/2.4)+.01;
vec3 rd=normalize(dv-vNo*.35),R1=normalize(cross(rd,vec3(0.,1.,0.))),U1=cross(R1,rd);float tr=1.;vec3 E0=vec3(0.),K0=K;
if(uD>.5)for(int i=0;i<9;i++){vec3 p=(vRest+rd*(.012+float(i)*.055))*3.3;vec3 c=floor(p),h=h3(c+3.);if(h.y<.3)continue;vec3 o=p-c-(.36+.28*h);vec3 v=o-rd*dot(o,rd);vec2 u=vec2(dot(v,R1),dot(v,U1))/.34;float t=h.x*1.2-.6;u=mat2(cos(t),sin(t),-sin(t),cos(t))*u;float r=length(u),an=atan(u.x,u.y),m=0.;vec3 k=vec3(1.);
if(uD<1.5){m=1.-smoothstep(.0,.07,r-(.36+.5*pow(abs(cos(an*2.5)),3.)));k=mix(vec3(1.,.68,.08),vec3(1.,.9,.45),h.z);}
else if(uD<2.5){vec2 y=u*1.25;y.y+=.1;float e=dot(y,y)-.75;m=1.-smoothstep(-.02,.06,e*e*e-y.x*y.x*y.y*y.y*y.y);k=mix(vec3(1.,.08,.2),vec3(1.,.35,.6),h.z);}
else{m=1.-smoothstep(0.,.08,r-(.62+.26*cos(an*5.)));k=mix(vec3(1.),vec3(1.,.72,.05),1.-smoothstep(.22,.3,r));}
m*=tr*(1.-float(i)*.085);K=mix(K,k*.95,m);tr*=1.-m;if(tr<.05)break;}
if(uP>.5){float sc=uP>1.5?4.2:8.;for(int i=0;i<10;i++){vec3 p=(vRest+rd*(.008+float(i)*.36/sc))*sc;vec3 c=floor(p),h=h3(c);if(h.y<.22)continue;vec3 o=p-c-(.33+.34*h);float R=.2+.11*h.z,b=dot(o,rd),D=b*b-dot(o,o)+R*R;if(D<0.)continue;vec3 n=normalize(o+rd*(-b-sqrt(D)));vec3 k=mix(hue(h.x),vec3(1.),.3)*(.5+.6*max(0.,dot(n,normalize(vec3(-.4,.8,.5)))));float m=tr*(1.-float(i)*.085)*smoothstep(0.,.012,D);K=mix(K,k,m);E0+=m*smoothstep(.93,.98,dot(n,normalize(vec3(-.45,.75,.5))))*.6;tr*=1.-m;if(tr<.05)break;}}
if(uG>.5)for(int i=0;i<5;i++){vec3 p=(vRest+rd*float(i)*.05)*(24.+float(i)*4.);vec3 c=floor(p),h=h3(c+float(i)*5.);float s=step(.55,h.x)*(1.-smoothstep(.2,.36,length(fract(p)-.3-.4*h)));vec3 k=uG<1.5?vec3(.9,.95,1.):uG<2.5?vec3(1.,.72,.2):hue(h.z);float tw=.18+1.5*pow(max(0.,sin(dot(dv,h*42.)+h.y*6.3)),8.);E0+=tr*s*k*tw*(1.-float(i)*.15);}
gR=.07;gE=E0+K0*pow(1.-abs(dot(dv,vNo)),1.6)*.4;`,
    glow: LUM + 'vec3 gg=mix(vec3(.5,1.,.36),vec3(.35,1.,.75),smoothstep(-.6,.7,vRest.y));K=mix(mix(K,vec3(.45,.9,.4),.66),K,fc);gE=gg*mix(.16,1.,L)*(1.-fc)*(uDark*(1.15+.5*abs(dot(dv,vNo)))+.03)+fc*K*uDark*.05;',
  };
  function material(id, m, fin) {
    const mt = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .5, metalness: 0, clearcoat: .32, clearcoatRoughness: .34, envMapIntensity: .8, shadowSide: T.FrontSide });
    if (fin) { mt.clearcoat = { slime: 1, gel: 1, dia: 1, rain: .8, gal: .9, gold: .5, silver: .5 }[fin] ?? .32; mt.clearcoatRoughness = fin === 'glit' ? .3 : .08; mt.envMapIntensity = { gold: 1.25, silver: 1.25, dia: 1.1, glit: 1.1 }[fin] ?? .8; }
    mt.userData.env = mt.envMapIntensity; mt.customProgramCacheKey = () => 'sq' + id + (fin || '');
    mt.onBeforeCompile = s => {
      s.uniforms.uDark = UD; if (fin === 'slime') Object.assign(s.uniforms, SU);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 rest;varying vec3 vRest,vPo,vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest=rest;vPo=position;vNo=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vRest,vPo,vNo;uniform float uDark;
float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
${fin ? HASH : ''}${fin === 'slime' ? 'uniform vec3 uA,uB,uC;uniform float uN,uG,uP,uD;' : ''}`)
        .replace('#include <color_fragment>', `{${paint(m)}${fin ? 'vec3 dv=normalize(vPo-cameraPosition);' + FX[fin] : ''}diffuseColor.rgb=K;gInk=max(ink,fc*${fin ? '1.' : '0.'});}`).replace('void main() {', 'float gInk=0.,gR=-1.,gM=0.,gF=0.;vec3 gE=vec3(0.),gN=vec3(0.);\nvoid main() {')
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(gR<0.?roughness:gR,.16,gInk);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gM;')
        // מרקם עדין של קצף
        .replace('#include <normal_fragment_maps>', '{vec3 q=vRest*46.;float e=.35;float n0=ns(q);vec3 g=vec3(ns(q+vec3(e,0,0))-n0,ns(q+vec3(0,e,0))-n0,ns(q+vec3(0,0,e))-n0);normal=normalize(normal-g*(gR<0.?.055:.012)*(1.-gInk)+gN);}' + (fin === 'dia' ? 'if(gF>.5)normal=normalize((viewMatrix*vec4(normalize(GQ(vNo)+vNo*.15),0.)).xyz);' : ''))
        // אור שחודר מעט פנימה, כמו בגומי רך
        .replace('#include <output_fragment>', '{float fz=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.4);outgoingLight+=diffuseColor.rgb*(fz*.3+.05)*(1.-gM)*(1.-uDark)+gE;}\n#include <output_fragment>');
    }; return mt;
  }

  // ===== גוף רך =====
  // K קפיציות, keep כמה מהצורה החדשה נשאר, t1 כמה מהר נמרח, t2 כמה מהר חוזר, lim כמה נמתח, net חוזק הרשת, pull אורך המתיחה
  const SOFT = { K: 330, keep: .72, t1: .55, t2: 1.5, damp: 5.5, g: .5, lim: 1.9, net: .045, pull: 1.5 };
  const GOO = [{ K: 30, keep: .93, t1: .14, t2: 3.6, damp: 5, g: .9, lim: 3.2, net: .0003, pull: 2.3 }, { K: 70, keep: .9, t1: .25, t2: 2.8, damp: 5.5, g: .8, lim: 2.8, net: .001, pull: 2.1 }, { K: 170, keep: .84, t1: .5, t2: 2.2, damp: 6.5, g: .6, lim: 2.3, net: .004, pull: 1.8 }];
  // סליים: אותו גוף, והמתכון (צבעים, נצנצים, חרוזים, קישוטים) מגיע במזהה
  const SU = {}, isGoo = id => id.startsWith('sl_'), goo = id => { const q = slOf(id), v = i => { const c = new T.Color(COL[q.c[Math.min(i, q.c.length - 1)]][0]).convertSRGBToLinear(); return V(c.r, c.g, c.b); }; const set = (k, x) => (SU[k] ||= { value: 0 }).value = x; set('uA', v(0)); set('uB', v(1)); set('uC', v(2)); set('uN', q.c.length); set('uG', q.g); set('uP', q.b); set('uD', q.d); };
  function soft(f, vp) {
    let lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < vp.length; i++) { lo[i % 3] = Math.min(lo[i % 3], vp[i]); hi[i % 3] = Math.max(hi[i % 3], vp[i]); }
    const G = 7, cs = hi.map((h, a) => (h - lo[a] + .02) / G); lo = lo.map(l => l - .01); const M = G + 1, act = new Uint8Array(G * G * G), ci = (i, j, k) => i + G * (j + G * k), nv = vp.length / 3, cell = new Int32Array(nv);
    const loc = (p, a) => Math.max(0, Math.min(G - 1, Math.floor((p - lo[a]) / cs[a]))); for (let v = 0; v < nv; v++) act[cell[v] = ci(loc(vp[v * 3], 0), loc(vp[v * 3 + 1], 1), loc(vp[v * 3 + 2], 2))] = 1;
    for (let k = 0; k < G; k++) for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) if (f(lo[0] + (i + .5) * cs[0], lo[1] + (j + .5) * cs[1], lo[2] + (k + .5) * cs[2]) < 0) act[ci(i, j, k)] = 1;
    const nid = new Int32Array(M * M * M).fill(-1), R = [], node = (i, j, k) => { const q = i + M * (j + M * k); if (nid[q] < 0) { nid[q] = R.length / 3; R.push(lo[0] + i * cs[0], lo[1] + j * cs[1], lo[2] + k * cs[2]); } return nid[q]; };
    const ed = new Map(), tets = [], cn = {}; for (let k = 0; k < G; k++) for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) { const c = ci(i, j, k); if (!act[c]) continue; const n = Array.from({ length: 8 }, (_, a) => node(i + (a & 1), j + (a >> 1 & 1), k + (a >> 2))); cn[c] = n; for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const x = Math.min(n[a], n[b]), y = Math.max(n[a], n[b]); ed.set(x * 1000 + y, [x, y]); } for (const t of (i + j + k) & 1 ? [[0, 1, 2, 4], [3, 2, 1, 7], [5, 4, 7, 1], [6, 7, 4, 2], [1, 2, 4, 7]] : [[1, 0, 5, 3], [2, 3, 6, 0], [4, 5, 0, 6], [7, 6, 3, 5], [0, 3, 5, 6]]) tets.push(t.map(a => n[a])); }
    const rest = new Float32Array(R), x = rest.slice(), n = R.length / 3, v = new Float32Array(R.length), cr = new Float32Array(R.length), prev = x.slice(), EA = [...ed.values()], el = EA.map(([a, b]) => Math.hypot(R[a * 3] - R[b * 3], R[a * 3 + 1] - R[b * 3 + 1], R[a * 3 + 2] - R[b * 3 + 2]));
    const vol = t => { const [a, b, c, d] = t.map(i => i * 3), q = (i, j) => x[i + j] - x[a + j], b0 = q(b, 0), b1 = q(b, 1), b2 = q(b, 2), c0 = q(c, 0), c1 = q(c, 1), c2 = q(c, 2), d0 = q(d, 0), d1 = q(d, 1), d2 = q(d, 2); return b0 * (c1 * d2 - c2 * d1) - b1 * (c0 * d2 - c2 * d0) + b2 * (c0 * d1 - c1 * d0); }, tv = tets.map(vol);
    const w = new Float32Array(nv * 8), wi = new Uint16Array(nv * 8); for (let u = 0; u < nv; u++) { const c = cell[u], i = c % G, j = (c / G | 0) % G, k = c / G / G | 0, a = [(vp[u * 3] - lo[0]) / cs[0] - i, (vp[u * 3 + 1] - lo[1]) / cs[1] - j, (vp[u * 3 + 2] - lo[2]) / cs[2] - k]; for (let q = 0; q < 8; q++) { w[u * 8 + q] = (q & 1 ? a[0] : 1 - a[0]) * (q >> 1 & 1 ? a[1] : 1 - a[1]) * (q >> 2 ? a[2] : 1 - a[2]); wi[u * 8 + q] = cn[c][q]; } }
    const floorY = lo[1] + .01, mt = { ...SOFT }; let hold = false; const con = [];
    function step(dt) {
      const K = mt.K, kp = mt.keep, c1 = Math.exp(-dt / mt.t1), c2 = Math.exp(-dt / mt.t2), dm = Math.exp(-dt * mt.damp); hold = con.length > 0;
      for (let i = 0; i < x.length; i++) { cr[i] = hold ? cr[i] * c1 + (x[i] - rest[i]) * kp * (1 - c1) : cr[i] * c2; prev[i] = x[i]; v[i] = (v[i] + (rest[i] + cr[i] - x[i]) * K * dt) * dm; if (i % 3 === 1) v[i] -= mt.g * dt; x[i] += v[i] * dt; }
      for (let it = 0; it < 5; it++) {
        for (const c of con) c(x);
        for (let e = 0; e < EA.length; e++) { const a = EA[e][0] * 3, b = EA[e][1] * 3, dx = x[b] - x[a], dy = x[b + 1] - x[a + 1], dz = x[b + 2] - x[a + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, s = l / el[e], q = (l - el[e]) / l * (s < .35 ? .4 : s > mt.lim ? .3 : mt.net); x[a] += dx * q; x[a + 1] += dy * q; x[a + 2] += dz * q; x[b] -= dx * q; x[b + 1] -= dy * q; x[b + 2] -= dz * q; }
        for (let t = 0; t < tets.length; t++) { const q = tets[t], a = q[0] * 3, b = q[1] * 3, c = q[2] * 3, d = q[3] * 3, b0 = x[b] - x[a], b1 = x[b + 1] - x[a + 1], b2 = x[b + 2] - x[a + 2], c0 = x[c] - x[a], c1_ = x[c + 1] - x[a + 1], c2_ = x[c + 2] - x[a + 2], d0 = x[d] - x[a], d1 = x[d + 1] - x[a + 1], d2 = x[d + 2] - x[a + 2];
          const B0 = c1_ * d2 - c2_ * d1, B1 = c2_ * d0 - c0 * d2, B2 = c0 * d1 - c1_ * d0, C0 = d1 * b2 - d2 * b1, C1 = d2 * b0 - d0 * b2, C2 = d0 * b1 - d1 * b0, D0 = b1 * c2_ - b2 * c1_, D1 = b2 * c0 - b0 * c2_, D2 = b0 * c1_ - b1 * c0, A0 = -B0 - C0 - D0, A1 = -B1 - C1 - D1, A2_ = -B2 - C2 - D2;
          const g = A0 * A0 + A1 * A1 + A2_ * A2_ + B0 * B0 + B1 * B1 + B2 * B2 + C0 * C0 + C1 * C1 + C2 * C2 + D0 * D0 + D1 * D1 + D2 * D2; if (g < 1e-9) continue; const s = Math.max(-2, Math.min(2, -(b0 * B0 + b1 * B1 + b2 * B2 - tv[t]) / (g + 1e-6) * .42)); x[a] += A0 * s; x[a + 1] += A1 * s; x[a + 2] += A2_ * s; x[b] += B0 * s; x[b + 1] += B1 * s; x[b + 2] += B2 * s; x[c] += C0 * s; x[c + 1] += C1 * s; x[c + 2] += C2 * s; x[d] += D0 * s; x[d + 1] += D1 * s; x[d + 2] += D2 * s; }
        for (let i = 1; i < x.length; i += 3) if (x[i] < floorY) x[i] = floorY;
      }
      for (let i = 0; i < x.length; i++) { v[i] = Math.max(-14, Math.min(14, (x[i] - prev[i]) / dt)); if (!(Math.abs(x[i]) < 9)) { x[i] = rest[i]; v[i] = cr[i] = 0; } }
    }
    const skin = out => { for (let u = 0; u < nv; u++) { let a = 0, b = 0, c = 0; for (let q = u * 8, e = q + 8; q < e; q++) { const s = w[q], i = wi[q] * 3; a += x[i] * s; b += x[i + 1] * s; c += x[i + 2] * s; } out[u * 3] = a; out[u * 3 + 1] = b; out[u * 3 + 2] = c; } };
    const volume = () => tets.reduce((s, t) => s + vol(t), 0) / tv.reduce((a, b) => a + b, 0); return { mt, x, rest, v, cr, n, con, step, skin, floorY, volume, top: hi[1] };
  }
  const mats = {}, matOf = full => { if (isGoo(full)) full = 'slime.slime'; const [b, f] = full.split('.'); return mats[full] ||= material(b, M3[b], f); };
  function make(id) {
    if (isGoo(id)) { goo(id); id = 'slime'; }
    if (cache[id]) { const c = cache[id]; c.sb.x.set(c.sb.rest); c.sb.v.fill(0); c.sb.cr.fill(0); c.sb.con.length = 0; return c; }
    const m = M3[id], f = sdf(m), g = mesh(f), geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(g.pos.slice(), 3).setUsage(T.DynamicDrawUsage)); geo.setAttribute('rest', new T.BufferAttribute(g.pos, 3)); geo.setIndex(g.ix); geo.computeVertexNormals();
    const o = new T.Mesh(geo, matOf(id)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; return cache[id] = { o, sb: soft(f, g.pos) };
  }

  // ===== הצגה ומגע =====
  function mount(el, id) {
    if (cur) cur.stop(); const { o, sb } = make(id.split('.')[0]), cv = ren.domElement, geo = o.geometry, P = geo.attributes.position; Object.assign(sb.mt, isGoo(id) ? GOO[slOf(id).v] : SOFT); const mat = o.material = matOf(id), dim = d => { UD.value = d; light.intensity = d ? .05 : 1.5; mat.envMapIntensity = mat.userData.env * (d ? .05 : 1); floor.visible = !d; el.classList.toggle('dark', !!d); }; dim(0); let on = 1, last = performance.now(), acc = 0, yaw = -.32, pit = .2, ty = yaw, tp = pit, act = null; scene.add(o); floor.position.y = sb.floorY; el.replaceChildren(cv);
    const ptr = new Map(), ray = new T.Raycaster(); const aim = e => { const b = cv.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: 1 - (e.clientY - b.top) / b.height * 2 }, cam); return b; };
    const S = { id, sb, ptr, skin(k) { goo(k); Object.assign(sb.mt, GOO[slOf(k).v]); }, dark() { dim(UD.value ? 0 : 1); return UD.value; }, stop() { on = 0; scene.remove(o); for (const h of ['down', 'move', 'up', 'cancel']) cv['onpointer' + h] = null; if (cur === S) cur = null; } }; cur = S;
    cv.onpointerdown = e => { e.preventDefault(); au(); try { cv.setPointerCapture(e.pointerId); } catch (_) {} const b = aim(e); geo.computeBoundingSphere(); const h = ray.intersectObject(o)[0]; if (!h) { ptr.set(e.pointerId, { rot: 1, x: e.clientX, y: e.clientY }); return; }
      const w = [], x0 = sb.x.slice(), s2 = 2 * .33 * .33; for (let i = 0; i < sb.n; i++) { const d = (x0[i * 3] - h.point.x) ** 2 + (x0[i * 3 + 1] - h.point.y) ** 2 + (x0[i * 3 + 2] - h.point.z) ** 2, q = Math.exp(-d / s2); if (q > .04) w.push([i * 3, q]); }
      const g = { x: e.clientX, y: e.clientY, t: 0, D: V(0, 0, 0), dr: V(0, 0, 0), fw: ray.ray.direction.clone(), k: 2 * Math.tan(cam.fov * Math.PI / 360) * h.distance / b.height }; g.c = x => { for (const [i, q] of w) { const s = Math.min(1, q * 1.3) * .7; x[i] += (x0[i] + g.D.x * q - x[i]) * s; x[i + 1] += (x0[i + 1] + g.D.y * q - x[i + 1]) * s; x[i + 2] += (x0[i + 2] + g.D.z * q - x[i + 2]) * s; } }; sb.con.push(g.c); ptr.set(e.pointerId, g); cv.style.cursor = 'grabbing'; sfx.sq(); };
    cv.onpointermove = e => { const g = ptr.get(e.pointerId); if (!g) return; if (g.rot) { ty += -(e.clientX - g.x) * .009; tp = Math.max(-.1, Math.min(1.2, tp + (e.clientY - g.y) * .007)); g.x = e.clientX; g.y = e.clientY; return; } const m = cam.matrixWorld.elements, a = (e.clientX - g.x) * g.k, b = -(e.clientY - g.y) * g.k; g.dr.set(m[0] * a + m[4] * b, m[1] * a + m[5] * b, m[2] * a + m[6] * b); if (g.dr.length() > sb.mt.pull) g.dr.setLength(sb.mt.pull); };
    cv.onpointerup = cv.onpointercancel = e => { const g = ptr.get(e.pointerId); if (!g) return; ptr.delete(e.pointerId); if (g.c) { sb.con.splice(sb.con.indexOf(g.c), 1); sfx.un(); } cv.style.cursor = 'grab'; };
    // כפתורים: מעיכה מלמעלה, מתיחה, סחיטה
    S.act = k => { if (act) return; const x0 = sb.rest, a = act = { t: 0, e: 0 }; a.c = x => { const e = a.e; for (let i = 0; i < x.length; i += 3) { if (k === 'press') { const y = sb.top + (sb.floorY + (sb.top - sb.floorY) * .3 - sb.top) * e; if (x[i + 1] > y) x[i + 1] = y; } else if (k === 'pull') { const u = x0[i], q = Math.min(1, Math.max(0, (Math.abs(u) - .3) / .3)); if (q) x[i] += (u + Math.sign(u) * (isGoo(id) ? 1.05 : .72) * e * q - x[i]) * q * .5; } else { const q = (x0[i + 1] - sb.floorY) / (sb.top - sb.floorY) - .5, r = q * 2.7 * e, c = Math.cos(r), s = Math.sin(r), k2 = Math.min(1, Math.abs(q) * 2.4) * .5, m = 1 - .12 * e; x[i] += ((x0[i] * c + x0[i + 2] * s) * m - x[i]) * k2; x[i + 2] += ((x0[i + 2] * c - x0[i] * s) * m - x[i + 2]) * k2; } } }; sb.con.push(a.c); sfx.sq(); };
    const tick = dt => { if (act) { act.t += dt; const q = Math.min(1, act.t / .55); act.e = q * q * (3 - 2 * q); if (act.t > 1.35) { sb.con.splice(sb.con.indexOf(act.c), 1); act = null; sfx.un(); } } for (const g of ptr.values()) if (g.c) { g.t += dt; const L = g.dr.length(), p = Math.min(1, g.t / .3) * .62 * Math.max(0, 1 - L / .55); const tx = g.dr.x + g.fw.x * p, tY = g.dr.y + g.fw.y * p, tz = g.dr.z + g.fw.z * p, s = 1 - Math.exp(-dt * 16); g.D.x += (tx - g.D.x) * s; g.D.y += (tY - g.D.y) * s; g.D.z += (tz - g.D.z) * s; } sb.step(dt); };
    S.tick = tick;
    (function go(n) { if (!on) return; if (!cv.isConnected || cv.parentNode !== el || !el.getClientRects().length) return S.stop(); requestAnimationFrame(go); acc = Math.min(.05, acc + Math.max(0, (n - last) / 1000)); last = n; while (acc >= 1 / 90) { tick(1 / 90); acc -= 1 / 90; }
      const w = el.clientWidth, h = el.clientHeight; if (S.w !== w || S.h !== h) { S.w = w; S.h = h; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } yaw += (ty - yaw) * .16; pit += (tp - pit) * .16; const D = (isGoo(id) ? 4.1 : 5.1) * Math.max(1, 1.08 / cam.aspect), my = (sb.top + sb.floorY) / 2; cam.position.set(Math.sin(yaw) * Math.cos(pit) * D, my + Math.sin(pit) * D, Math.cos(yaw) * Math.cos(pit) * D); cam.lookAt(0, my, 0);
      sb.skin(P.array); P.needsUpdate = true; geo.computeVertexNormals(); ren.render(scene, cam); })(last); return S;
  }
  // מחליף את הציור בתלת־ממד. אם המכשיר לא תומך, נשאר הציור הרגיל
  const upgrade = (box, id) => load().then(() => { if (!box.isConnected) return null; const S = mount(box, id); box.classList.add('ok'); return S; }).catch(() => null);
  return { upgrade, get cur() { return cur; } };
})();
