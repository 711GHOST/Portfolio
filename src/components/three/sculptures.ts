import {
  BufferAttribute,
  BufferGeometry,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

// Each sample holds xyz in signed 16-bit fixed point and a signed 8-bit normal.
function portrait(data: ArrayBuffer) {
  const view = new DataView(data);
  const count = data.byteLength / 9;
  const positions = new Float32Array(count * 3);
  const normals = new Int8Array(count * 3);
  for (let i = 0; i < count; i++) {
    for (let axis = 0; axis < 3; axis++) {
      positions[i * 3 + axis] =
        view.getInt16(i * 9 + 2 * axis, true) * (0.32 / 32767);
      normals[i * 3 + axis] = view.getInt8(i * 9 + 6 + axis);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new BufferAttribute(normals, 3, true));
  return geometry;
}

const vertexShader = `
  uniform float uTime, uScale;
  uniform int uShape;
  uniform vec2 uPointer;
  varying vec4 ink;
  const float tau = 6.283185307;
  mat2 rot(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
  float random(uint seed) {
    seed ^= seed >> 16u;
    seed *= 0x7feb352du;
    seed ^= seed >> 15u;
    seed *= 0x846ca68bu;
    seed ^= seed >> 16u;
    return float(seed) / 4294967295.;
  }
  void main() {
    uint id = uint(gl_VertexID) * 5u;
    float a = random(id+1u), b = random(id+2u), c = random(id+3u), d = random(id+4u);
    float t = uTime;
    vec3 p = position, n = normal;
    float fade = 1., size = 1.02 + b*b * 1.2, strength = .6;
    if (uShape == 0) {
      float yaw = 1.14 - uPointer.x*.21 + .055*sin(t*.38);
      float tilt = .08 + uPointer.y*.12 + .024*sin(t*.5);
      p.y += .042;
      p.yz = rot(-tilt)*p.yz;
      n.yz = rot(-tilt)*n.yz;
      p.xz = rot(yaw)*p.xz;
      n.xz = rot(yaw)*n.xz;
      float back = smoothstep(-.028,.125,p.x);
      float bottom = 1.-smoothstep(-.23,-.088,p.y);
      float wind = back + .46*bottom;
      float dispersion = pow(a,4.) * wind * (.72+.27*sin(p.y*68.+t*.52));
      float drift = dispersion * (.14+.045*sin(t*.46 + c*6.));
      p.x += drift + (d-.5)*.02*wind*wind;
      p.y += drift*(.45*sin(p.y*45.+p.x*15.+t*.32)+(c-.5)*1.3) + (c-.5)*.007*wind;
      p.z += drift*(b-.5);
      p.x -= .004;
      p.y += .017;
      fade = smoothstep(-.192,-.072,p.y) * (1.-smoothstep(.12,.214,abs(p.x)));
      float frontal = smoothstep(-.04,.31,n.z);
      float shadow = clamp(dot(n,normalize(vec3(.9,-.6,.09))),0.,1.);
      strength = .32+.82*shadow+.26*back+.33*pow(1.-abs(n.z),3.);
      fade *= mix(.005,1.,frontal) * (1.-dispersion*.52);
      size += dispersion*1.3;
    } else if (uShape == 1) {
      float h = a*tau;
      float k = floor(b*90.)/90.*tau + h*3. + .26*t;
      float r = .097+.036*cos(3.*h);
      vec3 center = vec3(r*cos(2.*h),r*sin(2.*h),.063*sin(3.*h));
      vec3 tangent = normalize(vec3(-2.*center.y,2.*center.x,.189*cos(3.*h))-.108*sin(3.*h)*vec3(cos(2.*h),sin(2.*h),0));
      vec3 side = normalize(cross(tangent,vec3(0,0,1)));
      n = side*cos(k) + cross(side,tangent)*sin(k);
      p = center + n * (.035+.002*d+.018*pow(c,16.));
      p.yz = rot(.55+uPointer.y*.5)*p.yz;
      p.xz = rot(t*.22+uPointer.x*.6)*p.xz;
      p.xy = rot(.36)*p.xy;
      strength = .48+ .38*n.y;
      fade = .56+p.z*3.;
    } else {
      float u = a-.5, v = floor(b*145.)/145.-.5;
      float w = sin(12.*u+v*5.+t*.6)*.032 + cos(10.*v-5.*u+t*.36)*.031;
      p = vec3(u*.38,w,v*.29);
      p.y += pow(c,18.)*(d-.5)*.05;
      p.yz = rot(-.58+uPointer.y*.28)*p.yz;
      p.xz = rot(.32+uPointer.x*.36)*p.xz;
      p.xy = rot(.23)*p.xy;
      strength = .5 + 5.*w;
      fade = (.7+p.z*2.) * (1.-smoothstep(.28,.51,abs(u)));
    }
    if (d < .019) {
      p = vec3((a-.48)*.47, (b-.5)*.4, c*.2);
      p.y += .01*sin(p.x*23.+t*.4);
      fade = .66*pow(c,3.);
      size = 1.1 + 1.8*c;
      strength = c;
    }
    fade *= 1.-smoothstep(.155,.2,abs(p.y));
    fade *= 1.-smoothstep(.174,.225,abs(p.x));
    vec3 pigment = mix(vec3(.11,.34,1.),vec3(.006,.08,.54),smoothstep(.35,1.32,strength+c*.17));
    ink = vec4(pigment,clamp(fade*strength*1.44,0.,.97));
    gl_PointSize = max(1.,size*uScale);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`;

const fragmentShader = `
  varying vec4 ink;
  void main() {
    float edge = 1.-smoothstep(.28,.5,length(gl_PointCoord-.5));
    gl_FragColor = vec4(ink.rgb,ink.a * edge);
  }
`;

export function createSculpture(canvas: HTMLCanvasElement, data: ArrayBuffer) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-0.225, 0.225, 0.2, -0.2, 0.1, 4);
  camera.position.z = 1;
  const uniforms = {
    uScale: { value: 1 },
    uTime: { value: 0 },
    uShape: { value: 0 },
    uPointer: { value: [0, 0] },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
  });
  const geometry = portrait(data);
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false;
  scene.add(cloud);
  return {
    resize(width: number) {
      const size = Math.round(
        Math.min(1600, width * Math.min(Math.max(devicePixelRatio, 1.5), 2)),
      );
      renderer.setSize(size, Math.round((size * 8) / 9), false);
      uniforms.uScale.value = Math.max(0.68, size / 710);
    },
    draw(time: number, shape: number, x: number, y: number) {
      uniforms.uTime.value = time;
      uniforms.uShape.value = shape;
      uniforms.uPointer.value[0] = x;
      uniforms.uPointer.value[1] = y;
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
