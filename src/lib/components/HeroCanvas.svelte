<script>
  // Hero background: flowing wireframe terrain (Trapcode-Mir style) + an
  // Antigravity-style particle field that rises and swirls through a curl-noise
  // flow. Both layers run in ONE raw-WebGL context — zero dependencies, all
  // motion on the GPU (2 draw calls / frame). Pauses off-screen, respects
  // reduced-motion, recolors live with the theme.
  import { app } from '../store.svelte.js';
  import { untrack } from 'svelte';

  let container;
  let ready = $state(false);
  let colors = {
    a: [0, 0, 0], b: [0, 0, 0], c: [0, 0, 0], opacity: 0,
    pa: [0, 0, 0], pb: [0, 0, 0], pOpacity: 0, pSparkle: [1, 1, 1], pSize: 2.0, additive: true
  };

  const palettes = {
    dark: {
      a: 0x14143a, b: 0x38bdf8, c: 0xa78bfa, opacity: 0.55,
      pa: 0x38bdf8, pb: 0xa78bfa, pOpacity: 0.9, pSparkle: 0xffffff, pSize: 2.0, additive: true
    },
    light: {
      a: 0x3b3f6b, b: 0x312e81, c: 0x4c4fb0, opacity: 0.55,
      pa: 0x1e1b4b, pb: 0x312e81, pOpacity: 0.95, pSparkle: 0x4338ca, pSize: 2.7, additive: false
    }
  };
  const rgb = (hex) => [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
  function setPalette(theme) {
    const p = palettes[theme];
    colors = {
      a: rgb(p.a), b: rgb(p.b), c: rgb(p.c), opacity: p.opacity,
      pa: rgb(p.pa), pb: rgb(p.pb), pOpacity: p.pOpacity, pSparkle: rgb(p.pSparkle),
      pSize: p.pSize, additive: p.additive
    };
  }

  // --- tiny mat4 helpers (column-major) --------------------------------
  function perspective(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    const o = new Float32Array(16);
    o[0] = f / aspect; o[5] = f; o[10] = (far + near) * nf; o[11] = -1; o[14] = 2 * far * near * nf;
    return o;
  }
  function lookAt(eye, center, up) {
    let z0 = eye[0] - center[0], z1 = eye[1] - center[1], z2 = eye[2] - center[2];
    let len = 1 / Math.hypot(z0, z1, z2); z0 *= len; z1 *= len; z2 *= len;
    let x0 = up[1] * z2 - up[2] * z1, x1 = up[2] * z0 - up[0] * z2, x2 = up[0] * z1 - up[1] * z0;
    len = Math.hypot(x0, x1, x2) || 1; len = 1 / len; x0 *= len; x1 *= len; x2 *= len;
    const y0 = z1 * x2 - z2 * x1, y1 = z2 * x0 - z0 * x2, y2 = z0 * x1 - z1 * x0;
    return new Float32Array([
      x0, y0, z0, 0, x1, y1, z1, 0, x2, y2, z2, 0,
      -(x0 * eye[0] + x1 * eye[1] + x2 * eye[2]),
      -(y0 * eye[0] + y1 * eye[1] + y2 * eye[2]),
      -(z0 * eye[0] + z1 * eye[1] + z2 * eye[2]), 1
    ]);
  }
  function multiply(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++)
      for (let r = 0; r < 4; r++)
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  }

  // --- shared GLSL: Ashima simplex noise 3D ----------------------------
  const SNOISE = `
    vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
    vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
    float snoise(vec3 v){
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod(i, 289.0);
      vec4 p = permute(permute(permute(
                 i.z + vec4(0.0, i1.z, i2.z, 1.0))
               + i.y + vec4(0.0, i1.y, i2.y, 1.0))
               + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 1.0/7.0;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
      vec3 pp0 = vec3(a0.xy, h.x);
      vec3 pp1 = vec3(a0.zw, h.y);
      vec3 pp2 = vec3(a1.xy, h.z);
      vec3 pp3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(pp0,pp0), dot(pp1,pp1), dot(pp2,pp2), dot(pp3,pp3)));
      pp0 *= norm.x; pp1 *= norm.y; pp2 *= norm.z; pp3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(pp0,x0), dot(pp1,x1), dot(pp2,x2), dot(pp3,x3)));
    }
  `;

  // --- terrain (LINES) -------------------------------------------------
  const VERT_T = `
    attribute vec3 aPos;
    uniform mat4 uMVP;
    uniform float uTime, uAmp;
    varying float vElev, vDepth;
    ${SNOISE}
    void main(){
      vec3 p = aPos;
      float t = uTime * 0.16;
      float e = snoise(vec3(p.x*0.10, p.z*0.10 + t, t*0.6));
      e += snoise(vec3(p.x*0.26, p.z*0.26 + t*1.3, t)) * 0.4;
      p.y += e * uAmp;
      vElev = e; vDepth = p.z;
      gl_Position = uMVP * vec4(p, 1.0);
    }
  `;
  const FRAG_T = `
    precision mediump float;
    uniform vec3 uColorA, uColorB, uColorC;
    uniform float uOpacity;
    varying float vElev, vDepth;
    void main(){
      float h = smoothstep(-1.1, 1.1, vElev);
      vec3 col = mix(uColorA, uColorB, smoothstep(0.0, 0.55, h));
      col = mix(col, uColorC, smoothstep(0.5, 1.0, h));
      float fog = smoothstep(-100.0, 12.0, vDepth);
      gl_FragColor = vec4(col, uOpacity * fog);
    }
  `;

  // --- particles (POINTS) — rising curl-noise flow ---------------------
  const VERT_P = `
    attribute vec3 aSeed;
    attribute float aRnd;
    uniform mat4 uMVP;
    uniform float uTime, uSwirl, uRise, uSize, uDpr, uHeight;
    varying float vA, vRnd;
    ${SNOISE}
    void main(){
      vec3 p = aSeed;
      float H = uHeight;
      p.y = mod(aSeed.y + uTime * uRise, H);          // rise + wrap
      float s = uTime * 0.05;
      p.x += snoise(vec3(aSeed.x*0.07, p.y*0.07, s + aSeed.z*0.1)) * uSwirl;
      p.z += snoise(vec3(aSeed.z*0.07 + 11.0, p.y*0.07, s)) * uSwirl;
      vec3 world = vec3(p.x, p.y - 2.0, p.z);
      vec4 clip = uMVP * vec4(world, 1.0);
      gl_Position = clip;
      float wrapFade = smoothstep(0.0, 3.0, p.y) * (1.0 - smoothstep(H - 5.0, H, p.y));
      float depthFade = smoothstep(-72.0, 10.0, world.z);
      vA = wrapFade * depthFade;
      vRnd = aRnd;
      gl_PointSize = uSize * uDpr * (0.6 + aRnd) * (55.0 / max(clip.w, 0.1));
    }
  `;
  const FRAG_P = `
    precision mediump float;
    uniform vec3 uPColA, uPColB, uPSparkle;
    uniform float uPOpacity;
    varying float vA, vRnd;
    void main(){
      vec2 d = gl_PointCoord - 0.5;
      float r = length(d);
      if (r > 0.5) discard;
      float a = smoothstep(0.5, 0.0, r);
      a *= a;
      vec3 col = mix(uPColB, uPColA, vRnd);
      col = mix(col, uPSparkle, step(0.93, vRnd) * 0.7);   // rare bright sparkle
      gl_FragColor = vec4(col, a * vA * uPOpacity);
    }
  `;

  function program(gl, vsrc, fsrc) {
    const p = gl.createProgram();
    const vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, vsrc); gl.compileShader(vs);
    const fs = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fs, fsrc); gl.compileShader(fs);
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    return p;
  }

  $effect(() => {
    if (typeof window === 'undefined' || !container) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPalette(untrack(() => app.theme));

    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) return; // no WebGL → CSS gradient fallback stays
    container.appendChild(canvas);

    const small = window.innerWidth < 760;

    // terrain program + geometry
    const progT = program(gl, VERT_T, FRAG_T);
    const W = 64, D = 128;
    const nx = (small ? 64 : 110) + 1, nz = (small ? 80 : 128) + 1;
    const pos = new Float32Array(nx * nz * 3);
    let o = 0;
    for (let j = 0; j < nz; j++) {
      const z = 14 - (j / (nz - 1)) * D;
      for (let i = 0; i < nx; i++) { pos[o++] = -W / 2 + (i / (nx - 1)) * W; pos[o++] = 0; pos[o++] = z; }
    }
    const idx = [];
    for (let j = 0; j < nz; j++)
      for (let i = 0; i < nx; i++) {
        const a = j * nx + i;
        if (i < nx - 1) idx.push(a, a + 1);
        if (j < nz - 1) idx.push(a, a + nx);
      }
    const indices = new Uint16Array(idx);
    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(progT, 'aPos');
    const tU = (n) => gl.getUniformLocation(progT, n);
    const t_uMVP = tU('uMVP'), t_uTime = tU('uTime'), t_uAmp = tU('uAmp');
    const t_uA = tU('uColorA'), t_uB = tU('uColorB'), t_uC = tU('uColorC'), t_uOp = tU('uOpacity');

    // particle program + geometry
    const progP = program(gl, VERT_P, FRAG_P);
    const PH = 30; // wrap height
    const N = small ? 700 : 1700;
    const seeds = new Float32Array(N * 3);
    const rnds = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      seeds[i * 3] = (Math.random() - 0.5) * 56;      // x
      seeds[i * 3 + 1] = Math.random() * PH;           // y (within wrap range)
      seeds[i * 3 + 2] = 10 - Math.random() * 78;      // z (near → far)
      rnds[i] = Math.random();
    }
    const seedBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf); gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    const rndBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, rndBuf); gl.bufferData(gl.ARRAY_BUFFER, rnds, gl.STATIC_DRAW);
    const aSeed = gl.getAttribLocation(progP, 'aSeed');
    const aRnd = gl.getAttribLocation(progP, 'aRnd');
    const pU = (n) => gl.getUniformLocation(progP, n);
    const p_uMVP = pU('uMVP'), p_uTime = pU('uTime'), p_uSwirl = pU('uSwirl');
    const p_uRise = pU('uRise'), p_uSize = pU('uSize'), p_uDpr = pU('uDpr'), p_uHeight = pU('uHeight');
    const p_uPA = pU('uPColA'), p_uPB = pU('uPColB'), p_uPOp = pU('uPOpacity'), p_uPSpark = pU('uPSparkle');

    gl.clearColor(0, 0, 0, 0);
    let dpr = 1;
    let proj = perspective(1.012, 1, 0.1, 240);
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = container.clientWidth, h = container.clientHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      gl.viewport(0, 0, canvas.width, canvas.height);
      proj = perspective(1.012, w / h, 0.1, 240);
    }
    resize();
    const ro = new ResizeObserver(resize); ro.observe(container);

    let tX = 0, tY = 0, cX = 0, cY = 0;
    const onMove = (e) => { tX = e.clientX / window.innerWidth - 0.5; tY = e.clientY / window.innerHeight - 0.5; };
    window.addEventListener('mousemove', onMove);

    const start = performance.now();
    function render(now) {
      const t = (now - start) / 1000;
      cX += (tX - cX) * 0.04; cY += (tY - cY) * 0.04;
      const view = lookAt([cX * 4, 7 - cY * 2, 16], [0, 0, -8], [0, 1, 0]);
      const mvp = multiply(proj, view);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // terrain — normal alpha blend
      gl.useProgram(progT);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.BLEND);
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
      gl.uniformMatrix4fv(t_uMVP, false, mvp);
      gl.uniform1f(t_uTime, t); gl.uniform1f(t_uAmp, 2.6);
      gl.uniform3fv(t_uA, colors.a); gl.uniform3fv(t_uB, colors.b); gl.uniform3fv(t_uC, colors.c);
      gl.uniform1f(t_uOp, colors.opacity);
      gl.drawElements(gl.LINES, indices.length, gl.UNSIGNED_SHORT, 0);

      // particles — additive on dark, normal on light
      gl.useProgram(progP);
      gl.blendFunc(gl.SRC_ALPHA, colors.additive ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
      gl.enableVertexAttribArray(aSeed); gl.vertexAttribPointer(aSeed, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, rndBuf);
      gl.enableVertexAttribArray(aRnd); gl.vertexAttribPointer(aRnd, 1, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(p_uMVP, false, mvp);
      gl.uniform1f(p_uTime, t); gl.uniform1f(p_uSwirl, 4.0); gl.uniform1f(p_uRise, 1.1);
      gl.uniform1f(p_uSize, colors.pSize); gl.uniform1f(p_uDpr, dpr); gl.uniform1f(p_uHeight, PH);
      gl.uniform3fv(p_uPA, colors.pa); gl.uniform3fv(p_uPB, colors.pb);
      gl.uniform3fv(p_uPSpark, colors.pSparkle);
      gl.uniform1f(p_uPOp, colors.pOpacity);
      gl.drawArrays(gl.POINTS, 0, N);
    }

    let raf = 0, visible = true, running = false;
    function frame(now) {
      if (!visible || document.hidden) { running = false; return; }
      render(now);
      raf = requestAnimationFrame(frame);
    }
    function play() { if (!running && !reduce) { running = true; raf = requestAnimationFrame(frame); } }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play(); }, { threshold: 0 });
    io.observe(container);
    const onVis = () => { if (!document.hidden && visible) play(); };
    document.addEventListener('visibilitychange', onVis);

    ready = true;
    if (reduce) render(start + 9000); else play();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    };
  });

  // live recolor on theme switch
  $effect(() => {
    const theme = app.theme;
    if (ready) setPalette(theme);
  });
</script>

<div class="hero-canvas" bind:this={container} aria-hidden="true"></div>

<style>
  .hero-canvas {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    overflow: hidden;
  }
  .hero-canvas :global(canvas) {
    display: block;
  }
</style>
