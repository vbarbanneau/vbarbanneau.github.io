// Le ciel, dessiné en code (WebGL2, sans bibliothèque). Thème sombre seulement.
// 1. La Voie lactée est calculée une seule fois, dans une texture, par bandes pour ne pas bloquer la page.
// 2. Ensuite, chaque image affiche cette texture, les étoiles et parfois une étoile filante.
// La graine est fixe : tout le monde voit le même ciel. Sans WebGL2, ou avec « moins d'animations » : une image fixe.
(() => {
  const root = document.documentElement, box = document.querySelector('.deep'); if (!box) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), hero = document.querySelector('.hero');
  const M = [24, 24, 176]; // marges autour de l'écran pour la profondeur : côtés, haut, bas
  const HEAD = `#version 300 es
precision highp float; precision highp int;
`;
  const NOISE = `
uvec2 pcg(uvec2 v){v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;return v;}
vec2 h2(ivec2 p){return vec2(pcg(uvec2(p+40000)))/4294967295.;}
float gn(vec2 p){ivec2 i=ivec2(floor(p));vec2 f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
 #define G(a,b) dot(normalize(h2(i+ivec2(a,b))-.5+1e-4),f-vec2(a,b))
 return mix(mix(G(0,0),G(1,0),u.x),mix(G(0,1),G(1,1),u.x),u.y)*1.5;}
const mat2 R2=mat2(.8,.6,-.6,.8);
float fb(vec2 p,int n,float g){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*gn(p);p=R2*p*2.03+17.3;a*=g;}return s;}
float fbm(vec2 p,int n){return fb(p,n,.52);}
float ridge(vec2 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){float v=1.-abs(gn(p))*1.7;s+=a*v*v;p=R2*p*2.07+9.1;a*=.5;}return s;}
`;
  const QUAD = HEAD + `out vec2 v; void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}`;
  // La bande : lumière des étoiles lointaines, puis poussière qui l'absorbe, le bleu avant le rouge. D'où les bords bruns.
  const MILKY = HEAD + `in vec2 v; out vec4 o; uniform vec2 S,V; uniform float A; ${NOISE}
void main(){
 vec2 px=vec2(v.x,1.-v.y)*S-vec2(${M[0]}.,${M[1]}.)-.5*V, q=px/sqrt(V.x*V.y);
 float c=cos(A),s=sin(A); vec2 b=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);
 vec2 w=vec2(fbm(b*2.3+vec2(3.1,7.7),5),fbm(b*2.3+vec2(11.9,2.3),5));
 vec2 d=b+.07*w; d.y+=.022*sin(b.x*3.1+.6);
 float bulge=exp(-pow((b.x+.06)/.27,2.)), wd=.07+.06*bulge;
 float y=d.y/wd, glow=exp(-pow(abs(y),1.3)*.95)*(.44+.62*bulge);
 glow*=.6+1.1*max(0.,.42+fb(d*vec2(6.5,10.)+4.,7,.56));
 glow+=.62*exp(-pow((b.x+.05)/.105,2.)-pow((y-.42)/.5,2.));
 float halo=exp(-pow(b.y/.34,2.));
 vec2 e=vec2(d.x*4.6,d.y*11.5)+w*.55;
 float big=fb(e+vec2(21.,5.),9,.64), mid=fb(vec2(d.x*13.,d.y*25.)+w*.9+77.,7,.62), thin=ridge(vec2(d.x*8.,d.y*18.)+w*.9+31.,7);
 float lane=smoothstep(.0,.52,big+.24-.66*abs(y+.16)), rag=smoothstep(.02,.5,mid+.1-.1*abs(y)), veil=smoothstep(.68,1.08,thin)*exp(-y*y*.3);
 float far=smoothstep(.0,.55,fb(b*6.+vec2(41.,13.),7,.6)+.1)*exp(-pow(b.y/.28,2.));
 float tau=2.6*lane*(.55+.9*rag)+.9*rag+.8*veil*(.4+lane)+.5*far;
 vec3 T=exp(-tau*vec3(.74,1.,1.28));
 vec3 warm=vec3(1.,.8,.6), cool=vec3(.78,.72,.92), tint=mix(cool,warm,clamp(bulge*1.05*exp(-y*y*.35)+.08+.45*w.x,0.,1.));
 float dust=.84+.32*fbm(px*.06,4)+.2*(h2(ivec2(px*1.25)).x-.5);
 vec3 L=tint*glow*.165*dust*T;
 L+=vec3(.95,.45,.56)*.16*pow(max(0.,fbm(d*vec2(9.,14.)+60.,5)-.1),2.)*glow*T.x;
 L+=vec3(.017,.0155,.021)*halo*(.55+.8*max(0.,.4+fbm(b*4.+70.,5)))*(.45+.55*T);
 o=vec4(sqrt(clamp(L*3.,0.,1.))+(h2(ivec2(gl_FragCoord.xy)+9).x-.5)/255.,T.y);
}`;
  const SHOW = HEAD + `in vec2 v; out vec4 o; uniform sampler2D N; uniform vec2 S,V,P; uniform float I; ${NOISE}
void main(){
 vec2 px=vec2(v.x,1.-v.y)*V+vec2(${M[0]}.,${M[1]}.)-P*.16;
 vec3 c=texture(N,vec2(px.x/S.x,1.-px.y/S.y)).rgb; c=c*c/3.*I+vec3(3.,3.,5.)/255.;
 vec2 r=h2(ivec2(gl_FragCoord.xy)); o=vec4(c+(r.x+r.y-1.)/255.,1);
}`;
  // Une étoile : x, y, profondeur | éclat, rayon, teinte, scintillement
  const STAR_V = HEAD + `layout(location=0) in vec3 a; layout(location=1) in vec4 b; uniform vec2 S,V,P; uniform float D,t,I; uniform sampler2D N;
out vec3 col; out float sg,hal,ps;
void main(){
 vec2 p=a.xy+P*a.z; vec2 uv=(a.xy+vec2(${M[0]}.,${M[1]}.))/S;
 float dim=mix(.28,1.,textureLod(N,vec2(uv.x,1.-uv.y),0.).a); dim=mix(dim,1.,smoothstep(.45,.9,b.x));
 float f=b.x*dim, w=b.w>0.?1.-b.w*(.5+.5*sin(t*(1.1+fract(a.x)*2.2)+a.y)*sin(t*(.37+fract(a.y)*.8)+a.x)):1.;
 float s=b.y*D, m=max(s,.56); f*=(s*s)/(m*m)*w*I; sg=m; hal=smoothstep(.55,1.,b.x)*.13;
 vec3 hot=vec3(.76,.86,1.),mid=vec3(1.,.97,.93),old=vec3(1.,.77,.54);
 col=(b.z<.5?mix(hot,mid,b.z*2.):mix(mid,old,b.z*2.-1.))*f;
 ps=ceil(m*(hal>0.?15.:5.5))+1.; gl_PointSize=ps; gl_Position=vec4(p/V*vec2(2,-2)+vec2(-1,1),0,1);
}`;
  const STAR_F = HEAD + `in vec3 col; in float sg,hal,ps; out vec4 o; void main(){
 float r=length((gl_PointCoord-.5)*ps); o=vec4(col*(exp(-r*r/(2.*sg*sg))+hal*exp(-r/(sg*2.1))*smoothstep(ps*.5,ps*.2,r)),1);}`;
  const SHOT_V = HEAD + `uniform vec2 V; uniform vec4 L; out vec2 q; void main(){vec2 k=vec2(gl_VertexID&1,(gl_VertexID>>1)&1);
 vec2 d=normalize(L.zw-L.xy),n=vec2(-d.y,d.x); q=vec2(k.x,(k.y-.5)*12.); vec2 p=mix(L.xy,L.zw+d*4.,k.x)+n*q.y; gl_Position=vec4(p/V*vec2(2,-2)+vec2(-1,1),0,1);}`;
  const SHOT_F = HEAD + `in vec2 q; uniform float F; out vec4 o; void main(){float w=mix(.35,1.05,q.x);
 vec3 c=mix(vec3(1.,.74,.5),vec3(.93,.96,1.),q.x); o=vec4(c*F*pow(q.x,2.4)*(exp(-q.y*q.y/(w*w))+.1*exp(-abs(q.y)/2.2)),1);}`;

  let cv, gl, pr, tex, fbo, vao, count = 0, W = 0, H = 0, D = 1, SW = 0, SH = 0, band = 0, raf = 0, seen = true, ready = false, shot = null, next = 5200, t0 = 0, last = 0, slow = 0, frames = 0, sparkle = true, heroH = 900;
  const to = [0, 0], at = [0, 0]; // décalage voulu, décalage actuel
  const day = () => root.dataset.theme === 'light';
  const still = () => { if (cv) { cv.remove(); cv = null; } ready = false; box.classList.add('fixe'); };

  function program(vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); });
    gl.linkProgram(p); return p;
  }
  function finish(p) {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.warn('ciel', gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('\n')); return null; }
    const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    return { p, u };
  }
  const use = (x) => { gl.useProgram(x.p); return x.u; };

  // Beaucoup de faibles, très peu de brillantes, plus serrées dans la bande.
  function sow() {
    let s = 20261; const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    const area = W * H, n = Math.round(Math.min(30000, area / (W < 700 ? 74 : 62))), k = Math.sqrt(area), c = Math.cos(band), q = Math.sin(band), out = new Float32Array(n * 7);
    for (let i = 0; i < n;) {
      const x = rnd() * SW - M[0], y = rnd() * SH - M[1], u = (x - W / 2) / k, v = (y - H / 2) / k, along = c * u + q * v, off = (-q * u + c * v) / (.13 + .07 * Math.exp(-(((along + .06) / .34) ** 2)));
      if (rnd() > .2 + .8 * Math.exp(-off * off * .55)) continue;
      const e = Math.min(1, .04 * Math.pow(1 - rnd(), -.5)), heat = rnd();
      out.set([x, y, .22 + .78 * Math.min(1, e * 1.1 + rnd() * .22), Math.min(1, .07 + e * 1.02), .34 + .72 * Math.pow(e, .62), heat < .5 ? heat * .8 : .4 + (heat - .5) ** 1.5 * 1.7, e > .2 && rnd() < .5 ? .35 + rnd() * .4 : 0], i * 7); i++;
    }
    count = n; return out;
  }

  function build() {
    const cw = innerWidth, ch = box.clientHeight; if (!cw || !ch) return;
    W = cw; H = ch; D = Math.min(devicePixelRatio || 1, 2) * (slow > 1 ? .6 : 1); band = -Math.atan(H / W) * .93; heroH = hero ? hero.offsetHeight : 700;
    SW = W + 2 * M[0]; SH = H + M[1] + M[2];
    cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    const k = Math.min(1.25, D, 2200 / Math.max(SW, SH)), tw = Math.round(SW * k), th = Math.round(SH * k);
    if (tex) gl.deleteTexture(tex); if (fbo) gl.deleteFramebuffer(fbo);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, tw, th);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
    fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    if (vao) gl.deleteVertexArray(vao);
    vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, sow(), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12); gl.bindVertexArray(null);
    // La nébuleuse, bande par bande : la page reste fluide pendant le calcul.
    const rows = 12, mine = tex; let i = 0;
    (function strip() {
      if (!gl || gl.isContextLost() || mine !== tex) return;
      const u = use(pr.milky); gl.uniform2f(u.S, SW, SH); gl.uniform2f(u.V, W, H); gl.uniform1f(u.A, band);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, tw, th); gl.disable(gl.BLEND); gl.enable(gl.SCISSOR_TEST);
      const a = Math.floor(th * i / rows), b = Math.floor(th * (i + 1) / rows); gl.scissor(0, a, tw, b - a); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST);
      if (++i < rows) requestAnimationFrame(strip); else { ready = true; aim(); at[1] = to[1]; draw(performance.now()); box.classList.add('la'); wake(); }
    })();
  }

  function draw(now) {
    if (!ready || gl.isContextLost()) return;
    const deep = Math.min(1, scrollY / (heroH * .9)), I = 1 - .42 * deep, t = (now / 1000) % 3600;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.disable(gl.BLEND); let u = use(pr.show); gl.uniform2f(u.S, SW, SH); gl.uniform2f(u.V, W, H); gl.uniform2f(u.P, at[0], at[1]); gl.uniform1f(u.I, I); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    u = use(pr.star); gl.uniform2f(u.S, SW, SH); gl.uniform2f(u.V, W, H); gl.uniform2f(u.P, at[0], at[1]); gl.uniform1f(u.D, D); gl.uniform1f(u.t, t); gl.uniform1f(u.I, 1 - .3 * deep);
    gl.bindVertexArray(vao); gl.drawArrays(gl.POINTS, 0, count); gl.bindVertexArray(null);
    if (shot) {
      const q = (now - shot.t) / shot.d;
      if (q >= 1) shot = null;
      else {
        const e = q * (1.6 - .6 * q), x = shot.x + shot.dx * e, y = shot.y + shot.dy * e, l = shot.l * Math.min(1, q * 4), n = Math.hypot(shot.dx, shot.dy);
        u = use(pr.shot); gl.uniform2f(u.V, W, H); gl.uniform4f(u.L, x - shot.dx / n * l, y - shot.dy / n * l, x, y); gl.uniform1f(u.F, .95 * Math.sin(Math.PI * Math.min(1, q * 1.02)) ** .8); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
  }
  function aim() { const end = Math.max(1, root.scrollHeight - innerHeight); to[1] = -Math.min(1, scrollY / end) * Math.min(150, end * .07) + mouse[1]; to[0] = mouse[0]; }
  const mouse = [0, 0];
  function star() { if (!ready || shot || day()) return; const r = Math.random; shot = { t: performance.now(), d: 700 + r() * 500, x: W * (.32 + r() * .42), y: H * (.02 + r() * .12), dx: Math.min(560, W * .62) * (r() < .3 ? -1 : 1), dy: 110 + r() * 130, l: Math.min(230, W * .4) }; wake(); }
  // En haut de page, le ciel vit. Plus bas, il ne se redessine que si la page ou la souris bouge.
  function tick(now) {
    raf = 0; if (!ready || document.hidden || day()) return;
    const gap = now - last; last = now;
    if (gap < 200 && frames < 90 && ++frames > 10) { slow += 0; tick.sum = (tick.sum || 0) + gap; if (frames === 90) measure(tick.sum / 80); }
    t0 ||= now; if (seen && sparkle && !ciel.calm && now - t0 > next) { next = now - t0 + 15000 + Math.random() * 14000; star(); }
    const m = 1 - Math.pow(.9, Math.min(4, gap / 16.7)); at[0] += (to[0] - at[0]) * m; at[1] += (to[1] - at[1]) * m;
    draw(now);
    if ((seen && sparkle && !ciel.calm) || shot || Math.abs(to[0] - at[0]) + Math.abs(to[1] - at[1]) > .08) raf = requestAnimationFrame(tick);
  }
  // Machine lente : d'abord moins de points, puis plus de scintillement.
  function measure(ms) { if (ms < 24) return; slow++; if (slow === 1) { slow = 2; frames = 0; tick.sum = 0; build(); } else sparkle = false; }
  function wake() { if (!raf && ready && !document.hidden && !day()) { last = performance.now(); raf = requestAnimationFrame(tick); } }

  function start() {
    if (cv || calm.matches) { if (calm.matches) still(); return; }
    if (day()) return;
    box.classList.remove('fixe'); cv = document.createElement('canvas');
    gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    if (!gl) { still(); return; }
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ready = false; tex = fbo = vao = null; box.classList.remove('la'); });
    cv.addEventListener('webglcontextrestored', compile);
    box.append(cv); compile();
  }
  function compile() {
    const raw = { milky: program(QUAD, MILKY), show: program(QUAD, SHOW), star: program(STAR_V, STAR_F), shot: program(SHOT_V, SHOT_F) }, x = gl.getExtension('KHR_parallel_shader_compile');
    (function wait() {
      if (gl.isContextLost()) return;
      if (x && Object.values(raw).some((p) => !gl.getProgramParameter(p, x.COMPLETION_STATUS_KHR))) { setTimeout(wait, 30); return; }
      pr = {}; for (const k in raw) if (!(pr[k] = finish(raw[k]))) { still(); return; }
      build();
    })();
  }

  let size = 0;
  addEventListener('resize', () => { clearTimeout(size); size = setTimeout(() => { if (cv && pr && !gl.isContextLost() && (innerWidth !== W || Math.abs(box.clientHeight - H) > 2)) build(); }, 180); });
  addEventListener('scroll', () => { if (!ready) return; aim(); wake(); }, { passive: true });
  addEventListener('pointermove', (e) => { if (!ready || e.pointerType !== 'mouse') return; mouse[0] = (.5 - e.clientX / W) * 26; mouse[1] = (.5 - e.clientY / H) * 16; aim(); wake(); }, { passive: true });
  document.addEventListener('visibilitychange', wake);
  if (hero) new IntersectionObserver((es) => { seen = es.at(-1).isIntersecting; wake(); }).observe(hero);
  calm.addEventListener('change', () => { if (calm.matches) still(); else start(); });
  new MutationObserver(() => { if (!day()) { start(); wake(); } }).observe(root, { attributeFilter: ['data-theme'] });
  window.ciel = { star, wake, calm: false }; // calm : un film joue, le ciel se tait
  // Le texte d'abord, le ciel ensuite.
  const go = () => (window.requestIdleCallback || setTimeout)(start, { timeout: 600 });
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
