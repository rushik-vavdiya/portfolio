// Draws a picture as tens of thousands of small particles. All movement is worked out on the graphics card.
const VERTEX = `
attribute vec2 home;
attribute float tone;
attribute vec4 seed;
uniform vec2 view;
uniform vec4 frame;
uniform float time;
uniform float density;
uniform vec3 mouse;
uniform vec2 tilt;
uniform float onLight;
varying vec4 color;

void main() {
  vec2 goal = frame.xy + home * frame.zw;
  float wait = 0.35 + (home.x * 0.4 + home.y * 0.6) * 1.0 + seed.z * 0.9;
  float t = clamp((time - wait) / (2.1 + seed.w * 0.7), 0.0, 1.0);
  float s = t * t * (3.0 - 2.0 * t);
  float e = 1.0 - pow(1.0 - s, 2.4);

  // At first everything floats freely over the page.
  vec2 start = seed.xy * view + 16.0 * vec2(sin(time * 0.6 + seed.z * 6.28), cos(time * 0.5 + seed.w * 6.28));
  vec2 p = mix(start, goal, e);

  // Neighbours share the same current, so they travel in streams instead of straight lines.
  float bend = 4.0 * e * (1.0 - e);
  float angle = 1.9 * (sin(p.x * 0.0062 + time * 0.5) + cos(p.y * 0.0071 - time * 0.4) + sin((p.x - p.y) * 0.0043 + 1.7));
  p += vec2(cos(angle), sin(angle)) * bend * (45.0 + 55.0 * seed.w);

  // Once in place the picture breathes a little and has some depth.
  p += e * 0.3 * vec2(sin(time * 1.2 + seed.z * 40.0), cos(time * 1.0 + seed.w * 40.0));
  p += e * tilt * (tone - 0.3) * 9.0;

  vec2 away = p - mouse.xy;
  float far = max(length(away), 1.0);
  float push = smoothstep(95.0, 0.0, far) * mouse.z;
  p += (away * 34.0 + vec2(-away.y, away.x) * 16.0) / far * push * (0.5 + seed.w);

  gl_Position = vec4(p.x / view.x * 2.0 - 1.0, 1.0 - p.y / view.y * 2.0, 0.0, 1.0);
  gl_PointSize = density * (mix(0.85, 1.5, tone) + (1.0 - e) * seed.w * 0.7);

  // The lower part and the right side dissolve into the page.
  float hold = smoothstep(1.0, 0.7, home.y + (seed.z - 0.5) * 0.12) * smoothstep(1.0, 0.84, home.x);
  float dust = smoothstep(0.0, 0.9, time) * (seed.w > 0.82 ? 0.55 : 0.07);
  float alpha = mix(dust, mix(0.3, 1.0, tone) * hold, e);
  vec3 silver = mix(vec3(0.42, 0.48, 0.6), vec3(0.97, 0.98, 1.0), smoothstep(0.0, 0.85, tone));
  vec3 shade = mix(vec3(0.8, 0.84, 0.92), silver, e);

  // On a light page the dots work like ink on paper: the darker the photo, the more ink. They are blue-grey and fine,
  // which keeps the picture soft while the hair and features still read clearly.
  float dark = 1.0 - smoothstep(0.16, 0.86, tone);
  vec3 ink = mix(vec3(0.42, 0.51, 0.68), vec3(0.19, 0.26, 0.43), dark);
  float inked = mix(dust, mix(0.1, 0.86, dark) * hold, e);
  shade = mix(shade, ink, onLight);
  alpha = mix(alpha, inked, onLight);
  gl_PointSize = mix(gl_PointSize, density * (mix(1.25, 1.65, dark) + (1.0 - e) * seed.w * 0.5), onLight);
  color = vec4(shade * alpha, alpha);
}`

const FRAGMENT = `
precision mediump float;
varying vec4 color;
void main() {
  gl_FragColor = color * smoothstep(0.5, 0.28, length(gl_PointCoord - 0.5));
}`

// When the last particle has landed, in seconds.
export const SETTLED = 5

// Starts preparing the graphics card. The returned function takes the particles once they are known,
// so the shaders are ready by then instead of holding up the page.
export function prepareParticles(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'high-performance' })
  if (!gl) throw new Error('No WebGL')
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return (points) => createParticles(canvas, gl, program, points)
}

function createParticles(canvas, gl, program, points) {
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Shader failed')
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
  for (const [name, size, offset] of [['home', 2, 0], ['tone', 1, 8], ['seed', 4, 12]]) {
    const at = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(at)
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 28, offset)
  }
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const at = Object.fromEntries(['view', 'frame', 'time', 'density', 'mouse', 'tilt', 'onLight'].map((name) => [name, gl.getUniformLocation(program, name)]))
  const count = points.length / 7
  let sized = ''

  return {
    count,
    // `box` is the picture's place inside the canvas.
    resize(viewWidth, viewHeight, box) {
      const key = `${viewWidth}x${viewHeight}x${box.x}x${box.y}x${box.width}x${box.height}`
      if (key === sized) return false
      sized = key
      // Always drawn at double size, so the particles stay fine on ordinary screens too.
      const density = 2
      canvas.width = Math.round(viewWidth * density)
      canvas.height = Math.round(viewHeight * density)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(at.view, viewWidth, viewHeight)
      gl.uniform4f(at.frame, box.x, box.y, box.width, box.height)
      gl.uniform1f(at.density, density)
      return true
    },
    draw(time, mouse) {
      gl.uniform1f(at.time, time)
      gl.uniform1f(at.onLight, document.documentElement.dataset.theme === 'dark' ? 0 : 1)
      gl.uniform3f(at.mouse, mouse.x, mouse.y, mouse.power)
      gl.uniform2f(at.tilt, mouse.tiltX, mouse.tiltY)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, count)
    },
    destroy() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
