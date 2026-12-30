/**
 * The burning bush of Exodus 3: a real shrub, on fire, and not consumed.
 *
 * The shrub is grown once on a small 2D canvas from a fixed seed. The fire is a WebGL shader that
 * uses the shrub itself as fuel, so flames rise from the leaves and branches rather than from a
 * shape. The canvas is transparent: whatever is behind it shows between the flames.
 */
import type { AgentMode } from '@/components/AgentPresence';

const TEXTURE_SIZE = 256;
const FRAME_MS = 1000 / 30;
const MAX_PIXEL_RATIO = 2;

/** How hard the fire burns, and how fast, for each state of the companion. */
const FIRE: Record<AgentMode, { power: number; speed: number }> = {
  idle: { power: 0.66, speed: 1 },
  listening: { power: 0.82, speed: 0.85 },
  thinking: { power: 0.76, speed: 1.55 },
  speaking: { power: 0.62, speed: 1.2 },
  muted: { power: 0.36, speed: 0.6 },
  disabled: { power: 0.22, speed: 0.4 },
  error: { power: 0.3, speed: 0.7 },
};
/** What a full voice adds to the fire while speaking. */
const VOICE_POWER = 0.5;

const VERTEX = `
attribute vec2 a; varying vec2 v;
void main() { v = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform sampler2D uBush, uFuel;
uniform float uTime, uPower;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.1 + 7.3) * 0.29 + noise(p * 4.3 + 2.9) * 0.16; }

// Heat carried up from the fuel below this point, leaning and thinning as it climbs.
float fire(vec2 p, float seed) {
  float t = uTime;
  vec2 q = vec2(p.x * 7.0 + seed, p.y * 3.4 - t * 1.25);
  float lean = (fbm(q * 0.55 + seed) - 0.5) * 0.3 + sin(t * 0.7 + seed) * 0.02;
  float reach = 0.18 + 0.52 * uPower;
  float body = 0.0;
  for (int i = 0; i < 12; i++) {
    float s = float(i) / 11.0;
    body += texture2D(uFuel, vec2(p.x + lean * s, p.y - s * reach)).r * (1.0 - s * 0.8);
  }
  body /= 7.2;
  // Ridges of noise, stretched upward, are the tongues. The dark between them is air.
  float a = fbm(vec2(q.x * 1.3 + lean * 6.0, q.y));
  float b = fbm(vec2(p.x * 15.0 + lean * 13.0 - seed, p.y * 5.2 - t * 2.3));
  float tongues = 1.0 - abs(a * 2.0 - 1.0) * 1.9;
  float licks = 1.0 - abs(b * 2.0 - 1.0) * 1.7;
  // The fire gathers toward the middle, and some places burn taller than others from moment to moment.
  float side = abs(p.x - 0.5) * 2.0;
  float swell = noise(vec2(p.x * 4.5 + seed, t * 0.55)) - 0.5;
  float climb = smoothstep(0.42, 1.0, p.y + side * side * 0.62 - swell * 0.4);
  return max(0.0, body * (0.55 + 0.75 * uPower) + (tongues * 0.4 + licks * 0.26 - 0.4) * (0.35 + body) - climb * 0.46 - 0.3 + 0.2 * uPower);
}

vec3 burn(float h) {
  vec3 c = mix(vec3(0.42, 0.06, 0.01), vec3(0.88, 0.3, 0.05), smoothstep(0.0, 0.2, h));
  c = mix(c, vec3(0.98, 0.58, 0.14), smoothstep(0.16, 0.44, h));
  return mix(c, vec3(1.0, 0.9, 0.6), smoothstep(0.42, 0.85, h));
}

void over(inout vec4 base, vec3 colour, float a) { base = vec4(colour * a + base.rgb * (1.0 - a), a + base.a * (1.0 - a)); }

void main() {
  vec2 p = v;
  vec2 c = p - vec2(0.5, 0.4);
  float edge = smoothstep(0.5, 0.36, abs(p.x - 0.5)) * smoothstep(1.0, 0.86, p.y) * smoothstep(0.0, 0.07, p.y);
  float flicker = 0.9 + 0.1 * noise(vec2(uTime * 3.0, 4.0));

  float halo = pow(max(0.0, 1.0 - length(c) / 0.4), 1.6) * (0.08 + 0.3 * uPower) * flicker;
  vec4 col = vec4(vec3(0.85, 0.4, 0.12) * halo, halo * 0.6);

  float back = fire(p, 0.0) * edge;
  over(col, burn(back), smoothstep(0.0, 0.2, back) * 0.95);

  // Heat bends what is seen through it.
  vec2 shimmer = vec2(noise(vec2(p.x * 9.0, p.y * 9.0 - uTime * 1.6)) - 0.5, 0.0) * 0.012 * p.y;
  vec4 bush = texture2D(uBush, p + shimmer);
  if (bush.a > 0.01) {
    float glow = texture2D(uFuel, p - vec2(0.0, 0.05)).r;
    float light = (0.25 + uPower) * (0.35 + 0.9 * noise(vec2(p.x * 7.0, p.y * 6.0 - uTime * 1.3)));
    vec3 leaf = bush.rgb / bush.a;
    leaf = leaf * (0.45 + light * vec3(0.95, 0.72, 0.4)) + vec3(0.42, 0.13, 0.01) * light * glow * 0.4;
    over(col, leaf, bush.a);
  }

  // In front of the leaves only the strongest tongues show, so the bush is never hidden.
  float front = max(0.0, fire(p + vec2(0.0, 0.02), 19.7) - 0.24 - 0.3 * uPower) * edge;
  over(col, burn(0.1 + front * 1.6), smoothstep(0.0, 0.2, front) * 0.75);

  for (int i = 0; i < 9; i++) {
    float n = float(i);
    float life = fract(uTime * (0.1 + 0.05 * hash(vec2(n, 3.1))) + hash(vec2(n, 1.7)));
    float turn = floor(uTime * (0.1 + 0.05 * hash(vec2(n, 3.1))) + hash(vec2(n, 1.7)));
    vec2 at = vec2(0.28 + 0.44 * hash(vec2(n, turn)), 0.36 + life * 0.6);
    at.x += sin(life * 7.0 + n * 2.0) * 0.035;
    float spark = smoothstep(0.0085, 0.001, length(p - at)) * smoothstep(1.0, 0.55, life) * smoothstep(0.0, 0.1, life);
    over(col, vec3(1.0, 0.7, 0.3), spark * edge * smoothstep(0.2, 0.6, uPower));
  }

  gl_FragColor = col;
}`;

function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Grows the shrub: stems fan out from one root, fork, and carry leaves near their tips. */
function growBush(ctx: CanvasRenderingContext2D) {
  const random = seeded(33);
  const size = TEXTURE_SIZE;
  const leaves: Array<{ x: number; y: number; r: number; turn: number; shade: number }> = [];
  ctx.lineCap = 'round';

  const grow = (x: number, y: number, angle: number, length: number, width: number, depth: number) => {
    const bend = angle + (random() - 0.5) * 0.5;
    const mx = x + Math.cos(angle) * length * 0.5;
    const my = y - Math.sin(angle) * length * 0.5;
    const ex = mx + Math.cos(bend) * length * 0.5;
    const ey = my - Math.sin(bend) * length * 0.5;
    const tone = 30 + random() * 16;
    ctx.strokeStyle = `rgb(${tone + 14}, ${tone}, ${tone - 14})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(mx, my, ex, ey);
    ctx.stroke();

    if (depth <= 2) {
      for (let i = 0; i < 7; i += 1) {
        const along = random();
        leaves.push({
          x: x + (ex - x) * along + (random() - 0.5) * 15,
          y: y + (ey - y) * along + (random() - 0.5) * 15,
          r: 2.2 + random() * 2.2,
          turn: random() * Math.PI,
          shade: random(),
        });
      }
    }
    if (depth === 0) return;
    const forks = depth > 2 ? 3 : 2;
    for (let i = 0; i < forks; i += 1) {
      const spread = (i - (forks - 1) / 2) * 0.62 + (random() - 0.5) * 0.34;
      grow(ex, ey, bend + spread, length * (0.7 + random() * 0.16), width * 0.66, depth - 1);
    }
  };

  const stems = 7;
  for (let i = 0; i < stems; i += 1) {
    const share = i / (stems - 1);
    grow(size * (0.475 + share * 0.05), size * 0.955, Math.PI * (0.8 - share * 0.6), size * (0.115 + 0.055 * Math.sin(share * Math.PI)), 5, 3);
  }
  for (const leaf of leaves) {
    ctx.fillStyle = `rgb(${40 + leaf.shade * 40}, ${72 + leaf.shade * 60}, ${26 + leaf.shade * 26})`;
    ctx.beginPath();
    ctx.ellipse(leaf.x, leaf.y, leaf.r, leaf.r * 0.5, leaf.turn, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The shrub's coverage, softened, is what the fire feeds on. */
function fuelFrom(pixels: Uint8ClampedArray): Uint8Array {
  const n = TEXTURE_SIZE;
  let field = new Float32Array(n * n);
  for (let i = 0; i < field.length; i += 1) field[i] = pixels[i * 4 + 3] / 255;
  const radius = 5;
  for (let pass = 0; pass < 4; pass += 1) {
    const next = new Float32Array(n * n);
    const step = pass % 2 ? n : 1;
    for (let y = 0; y < n; y += 1) {
      for (let x = 0; x < n; x += 1) {
        let sum = 0;
        for (let k = -radius; k <= radius; k += 1) {
          const at = (pass % 2 ? y : x) + k;
          if (at >= 0 && at < n) sum += field[y * n + x + k * step];
        }
        next[y * n + x] = sum / (radius * 2 + 1);
      }
    }
    field = next;
  }
  const out = new Uint8Array(n * n);
  for (let i = 0; i < out.length; i += 1) out[i] = Math.min(255, field[i] * 330);
  return out;
}

let shrub: { bush: HTMLCanvasElement; fuel: Uint8Array } | null = null;
function getShrub() {
  if (shrub) return shrub;
  const bush = document.createElement('canvas');
  bush.width = TEXTURE_SIZE;
  bush.height = TEXTURE_SIZE;
  const ctx = bush.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  growBush(ctx);
  shrub = { bush, fuel: fuelFrom(ctx.getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE).data) };
  return shrub;
}

export interface BurningBushOptions {
  getMode: () => AgentMode;
  /** Loudness of the companion's voice, 0 to 1. */
  getVoice?: () => number;
  /** Called with true once the fire is drawn, and with false if the device takes the GPU away. */
  onLit: (lit: boolean) => void;
}

/** Lights the bush inside `host`. Returns null when the device cannot draw it. */
export function lightBurningBush(host: HTMLElement, options: BurningBushOptions): (() => void) | null {
  if (typeof WebGLRenderingContext === 'undefined') return null;
  // A canvas whose context was released can never draw again, so each lighting gets a new one.
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  const source = gl && getShrub();
  if (!gl || !source) return null;

  const program = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const texture = (unit: number, name: string, upload: () => void) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    upload();
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  };
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  texture(0, 'uBush', () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source.bush));
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  texture(1, 'uFuel', () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, TEXTURE_SIZE, TEXTURE_SIZE, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, source.fuel));
  const uTime = gl.getUniformLocation(program, 'uTime');
  const uPower = gl.getUniformLocation(program, 'uPower');

  host.appendChild(canvas);
  let frame = 0;
  let last = 0;
  let time = 10;
  let power = FIRE[options.getMode()].power;
  let visible = true;
  let lit = false;

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    if (!visible || now - last < FRAME_MS - 2) return;
    const seconds = Math.min((now - last) / 1000, 0.1);
    last = now;

    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    const width = Math.round(host.clientWidth * ratio);
    const height = Math.round(host.clientHeight * ratio);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }

    const mode = options.getMode();
    const voice = mode === 'speaking' ? Math.min(1, options.getVoice?.() ?? 0.4) : 0;
    const target = FIRE[mode].power + voice * VOICE_POWER;
    power += (target - power) * Math.min(1, seconds * (mode === 'speaking' ? 9 : 2.5));
    // Kept small so the shader's noise stays precise on phones left open for hours.
    time = (time + seconds * FIRE[mode].speed) % 1000;
    gl.uniform1f(uTime, time);
    gl.uniform1f(uPower, power);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!lit) {
      lit = true;
      options.onLit(true);
    }
  };
  frame = requestAnimationFrame(draw);

  const watcher =
    typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  watcher?.observe(host);

  const onLost = () => {
    cancelAnimationFrame(frame);
    options.onLit(false);
  };
  canvas.addEventListener('webglcontextlost', onLost);

  return () => {
    cancelAnimationFrame(frame);
    watcher?.disconnect();
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
