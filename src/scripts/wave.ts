/* The wave of real project screenshots on the home page. One texture, one draw call, no library.
   It rolls in once, settles, then only moves when the visitor scrolls or moves the pointer. */
const COLS = 9, ROWS = 6, SX = 10, SY = 5, AC = 5, AR = 5;
export type Cam = { fov: number; dist: number; tiltX: number; tiltZ: number; x: number; y: number };
export const WIDE: Cam = { fov: 0.62, dist: 9.6, tiltX: -0.86, tiltZ: 0.2, x: 0.3, y: -0.1 };
export const TALL: Cam = { fov: 0.62, dist: 7.0, tiltX: -0.72, tiltZ: 0.16, x: 0.2, y: 0.1 };

const VS = `#version 300 es
in vec2 p; in vec2 t; in vec2 c; uniform mat4 m; uniform float ph; out vec2 uv; out vec2 cell; out float lit; out float dep;
void main(){ float a = p.x*.62 + p.y*.75 + ph; float b = p.x*.31 - p.y*.4 + ph*.6;
 float z = .62*sin(a) + .26*sin(b);
 float dx = .62*.62*cos(a) + .26*.31*cos(b), dy = .62*.75*cos(a) - .26*.4*cos(b);
 vec3 n = normalize(vec3(-dx,-dy,1.)); lit = dot(n, normalize(vec3(-.35,.55,.8)));
 gl_Position = m*vec4(p, z, 1.); dep = p.y; uv = t; cell = c; }`;
const FS = `#version 300 es
precision highp float; in vec2 uv; in vec2 cell; in float lit; in float dep; uniform sampler2D s; out vec4 o;
void main(){ vec2 q = abs(uv-.5)*vec2(2.087,1.); vec2 d = q - (vec2(1.0435,.5)-.045); float r = length(max(d,0.)) - .045;
 float e = fwidth(r); float al = 1.-smoothstep(-e, e, r);
 vec3 k = texture(s, (cell + clamp(uv,.004,.996))/vec2(${AC}.,${AR}.)).rgb;
 float l = clamp((lit-.28)*1.75, 0., 1.14); k = mix(k*vec3(.10,.20,.52), k, min(l,1.)) + max(l-1.,0.)*.5;
 al *= smoothstep(3.4, 1.7, dep); o = vec4(k*al, al); }`;

const mul = (a: number[], b: number[]) => { const o = Array(16).fill(0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; };
const rx = (t: number) => { const c = Math.cos(t), s = Math.sin(t); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
const ry = (t: number) => { const c = Math.cos(t), s = Math.sin(t); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
const rz = (t: number) => { const c = Math.cos(t), s = Math.sin(t); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };
const tr = (x: number, y: number, z: number) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const persp = (f: number, a: number) => { const t = 1 / Math.tan(f / 2), n = 0.1, z = 60; return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, (2 * z * n) / (n - z), 0]; };

export function makeWave(canvas: HTMLCanvasElement, img: HTMLImageElement, cam: Cam = WIDE) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const sh = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const v: number[] = [], W = 2.087, H = 1, G = 0.13;
  // farthest row first, so nearer cards are painted over it
  for (let j = ROWS - 1; j >= 0; j--) for (let i = 0; i < COLS; i++) {
    const n = (i + j * 7) % (AC * AR), cx = n % AC, cy = Math.floor(n / AC), x0 = (i - COLS / 2) * (W + G) + (j % 2 ? 1.05 : 0) - 0.5, y0 = (j - ROWS / 2) * (H + G);
    for (let a = 0; a < SX; a++) for (let b = 0; b < SY; b++) for (const [u, w] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) {
      const s = (a + u) / SX, t = (b + w) / SY; v.push(x0 + s * W, y0 + t * H, s, 1 - t, cx, cy);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  (['p', 't', 'c'] as const).forEach((k, i) => { const l = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 24, i * 8); });
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const ani = gl.getExtension('EXT_texture_filter_anisotropic'); if (ani) gl.texParameterf(gl.TEXTURE_2D, ani.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const um = gl.getUniformLocation(pr, 'm'), uph = gl.getUniformLocation(pr, 'ph');
  return (ph: number, px = 0, py = 0) => {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    let m = mul(persp(cam.fov, canvas.width / canvas.height), tr(cam.x, cam.y, -cam.dist));
    m = mul(m, mul(rx(cam.tiltX + py * 0.06), mul(ry(px * 0.09), rz(cam.tiltZ))));
    gl.uniformMatrix4fv(um, false, new Float32Array(m)); gl.uniform1f(uph, ph);
    gl.drawArrays(gl.TRIANGLES, 0, v.length / 6);
  };
}

/* Runs the wave on the page. The still picture underneath is the same first frame, so the switch is not visible. */
export const START = 0.4;
export async function run(box: HTMLElement) {
  const img = new Image(); img.src = box.dataset.atlas!; await img.decode();
  const cv = document.createElement('canvas'); cv.width = Math.min(1920, Math.round(box.clientWidth * Math.min(devicePixelRatio, 1.5))); cv.height = Math.round(cv.width * 0.5); cv.setAttribute('aria-hidden', 'true');
  const draw = makeWave(cv, img); if (!draw) return;
  let ph = START, tx = 0, ty = 0, x = 0, y = 0, base = scrollY, seen = true, busy = false; const t0 = performance.now();
  draw(ph); box.append(cv); box.classList.add('live');
  const frame = (now: number) => {
    const s = Math.min(1, (now - t0) / 5200), intro = 2.4 * (1 - Math.pow(1 - s, 3));
    const goal = START + intro + (scrollY - base) * 0.0032; ph += (goal - ph) * 0.12; x += (tx - x) * 0.07; y += (ty - y) * 0.07;
    draw(ph, x, y);
    busy = seen && (s < 1 || Math.abs(goal - ph) + Math.abs(tx - x) + Math.abs(ty - y) > 0.002);
    if (busy) requestAnimationFrame(frame);
  };
  const wake = () => { if (!busy && seen) { busy = true; requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(box);
  addEventListener('scroll', wake, { passive: true });
  box.closest('section')!.addEventListener('pointermove', (e) => { tx = (e as PointerEvent).clientX / innerWidth - 0.5; ty = (e as PointerEvent).clientY / innerHeight - 0.5; wake(); });
  wake();
}
