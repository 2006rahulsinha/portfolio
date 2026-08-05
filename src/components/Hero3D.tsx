import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

// ─── Procedural noise (classic simplex, GLSL) shared by shaders ──
const NOISE_GLSL = `
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0);
    const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy));
    vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);
    vec3 l=1.0-g;
    vec3 i1=min(g.xyz,l.zxy);
    vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;
    vec3 x2=x0-i2+C.yyy;
    vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(
      i.z+vec4(0.0,i1.z,i2.z,1.0))
      +i.y+vec4(0.0,i1.y,i2.y,1.0))
      +i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857;
    vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z);
    vec4 x_=floor(j*ns.z);
    vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy;
    vec4 y=y_*ns.x+ns.yyyy;
    vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);
    vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0;
    vec4 s1=floor(b1)*2.0+1.0;
    vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
    vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);
    vec3 p1=vec3(a0.zw,h.y);
    vec3 p2=vec3(a1.xy,h.z);
    vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
    m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
  float fbm(vec3 p){
    float f=0.0; float amp=0.5;
    for(int i=0;i<5;i++){ f+=amp*snoise(p); p*=2.02; amp*=0.5; }
    return f;
  }
`;

// ─── Jupiter: banded, turbulent gas-giant surface with a great red spot ──
function JupiterPlanet({
  scrollData,
  mouse,
}: {
  scrollData: React.MutableRefObject<number>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => new THREE.SphereGeometry(1.6, 256, 256), []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLightDir: { value: new THREE.Vector3(3, 5, 2).normalize() },
    }),
    [],
  );

  const vertexShader = `
    varying vec3 vNormalW;
    varying vec3 vPosW;
    varying vec2 vUv;
    void main() {
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vPosW = (modelMatrix * vec4(position, 1.0)).xyz;
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec3 vNormalW;
    varying vec3 vPosW;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec3 uLightDir;
    ${NOISE_GLSL}

    // Jupiter-ish palette: cream, tan, rust, pale bands
    vec3 bandColor(float lat, float turb) {
      float b = lat * 9.0 + turb * 1.4;
      float f = fract(b * 0.5 + 0.5);
      vec3 c1 = vec3(0.93, 0.85, 0.72); // pale cream
      vec3 c2 = vec3(0.80, 0.62, 0.42); // tan
      vec3 c3 = vec3(0.62, 0.38, 0.26); // rust brown
      vec3 c4 = vec3(0.87, 0.74, 0.58); // sandy
      vec3 col = mix(c1, c2, smoothstep(0.2, 0.5, f));
      col = mix(col, c3, smoothstep(0.55, 0.8, f) * smoothstep(1.0, 0.8, f));
      col = mix(col, c4, smoothstep(0.85, 1.0, f));
      return col;
    }

    // Height function reused for both color banding and derivative-based bump normals
    float surfaceHeight(float lat, float lon, float t) {
      // domain warp: displace the sampling coordinate with its own noise
      // field so bands curl into eddies rather than sitting as flat stripes
      vec2 warp = vec2(
        fbm(vec3(lon * 1.4, lat * 3.0, t * 0.03)),
        fbm(vec3(lon * 1.4 + 5.2, lat * 3.0, t * 0.03))
      );
      float warpedLon = lon + warp.x * 0.35;
      float warpedLat = lat + warp.y * 0.06;
      float flow = fbm(vec3(warpedLon * 2.0 - t * 0.05, warpedLat * 6.0, t * 0.02));
      float fine = fbm(vec3(warpedLon * 6.0 + t * 0.04, warpedLat * 16.0, 4.2));
      return flow * 0.6 + fine * 0.15;
    }

    void main() {
      vec3 n = normalize(vNormalW);
      float lat = asin(clamp(n.y, -1.0, 1.0)) / 3.14159265; // -0.5..0.5
      float lon = atan(n.z, n.x);
      float t = uTime;

      float flow = surfaceHeight(lat, lon, t);
      vec3 base = bandColor(lat, flow);

      // Great Red Spot: an elliptical swirl at a fixed lat/lon
      vec2 spotCenter = vec2(0.9, -0.18);
      vec2 d = vec2(lon - spotCenter.x, (lat - spotCenter.y) * 2.4);
      float dist = length(d);
      float swirl = fbm(vec3(d * 6.0, t * 0.04));
      float spotMask = smoothstep(0.34, 0.05, dist + swirl * 0.05);
      vec3 spotColor = vec3(0.72, 0.30, 0.20);
      base = mix(base, spotColor, spotMask * 0.85);

      // Screen-space derivatives of the height field give a cheap but
      // effective bump-mapped normal, so lighting actually reacts to the
      // turbulent surface instead of the flat sphere normal
      float hC = flow;
      float hX = dFdx(hC);
      float hY = dFdy(hC);
      vec3 bumpN = normalize(n - (hX * 6.0) * vec3(1.0, 0.0, 0.0) - (hY * 6.0) * vec3(0.0, 1.0, 0.0));
      bumpN = normalize(mix(n, bumpN, 0.6));

      float diff = max(dot(bumpN, uLightDir), 0.0);

      // limb darkening: gas giants dim noticeably toward the visible edge
      // because we're seeing shallower, cooler atmosphere at glancing angles
      vec3 viewDir = normalize(cameraPosition - vPosW);
      float centerDot = max(dot(viewDir, n), 0.0);
      float limbDark = mix(0.55, 1.0, pow(centerDot, 0.7));

      vec3 lit = base * (0.3 + diff * 0.85) * limbDark;

      // soft specular sheen catching the light, as if off high cloud tops
      vec3 halfDir = normalize(uLightDir + viewDir);
      float spec = pow(max(dot(bumpN, halfDir), 0.0), 24.0);
      lit += spec * vec3(1.0, 0.95, 0.85) * 0.35;

      float rim = pow(1.0 - centerDot, 2.8);
      lit += rim * vec3(0.95, 0.78, 0.55) * 0.3;

      gl_FragColor = vec4(lit, 1.0);
    }
  `;

  useFrame((state, delta) => {
    if (matRef.current) matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    if (!meshRef.current) return;
    const damp = 1 - Math.exp(-delta * 3);
    meshRef.current.rotation.y += delta * 0.045 + scrollData.current * delta * 0.04;
    const targetX = mouse.current.y * 0.12;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, damp);
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

// ─── Galilean moons: Io, Europa, Ganymede, Callisto — each its own orbit ──
function Moon({
  distance,
  size,
  color,
  tilt,
  speed,
  phase,
}: {
  distance: number;
  size: number;
  color: string;
  tilt: number;
  speed: number;
  phase: number;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!orbitRef.current) return;
    orbitRef.current.rotation.y = state.clock.elapsedTime * speed + phase;
  });
  return (
    <group ref={orbitRef} rotation={[tilt, 0, 0]}>
      <mesh position={[distance, 0, 0]}>
        <sphereGeometry args={[size, 24, 24]} />
        <meshStandardMaterial color={color} roughness={0.65} metalness={0.05} />
      </mesh>
    </group>
  );
}

// ─── Lesser moons: a scattered field of tiny irregular moonlets ──
function LesserMoons() {
  const moons = useMemo(() => {
    const arr: { distance: number; size: number; color: string; tilt: number; speed: number; phase: number }[] = [];
    const palette = ['#c9baa6', '#a89684', '#8f8070', '#d6c8b0', '#9a8b78'];
    for (let i = 0; i < 14; i++) {
      arr.push({
        distance: 1.85 + Math.random() * 0.9,
        size: 0.02 + Math.random() * 0.035,
        color: palette[i % palette.length],
        tilt: (Math.random() - 0.5) * 1.4,
        speed: 0.15 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  return (
    <>
      {moons.map((m, i) => (
        <Moon key={i} {...m} />
      ))}
    </>
  );
}

// ─── Starfield: distant points for depth and context behind the planet ──
function Starfield() {
  const geometry = useMemo(() => {
    const count = 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // distribute on a large sphere shell around the scene
      const r = 40 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.002;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#fff8ec"
        size={0.12}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
        fog={false}
      />
    </points>
  );
}

function Scene({
  scrollData,
  mouse,
}: {
  scrollData: React.MutableRefObject<number>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera } = useThree();

  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-delta * 2);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 0.6, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -mouse.current.y * 0.4, damp);
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      5.6 - Math.min(scrollData.current, 1.5) * 0.8,
      damp,
    );
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 2]} intensity={1.15} color="#fff5e6" />
      <pointLight position={[-3, -1, 2]} intensity={0.25} color="#e8b894" />

      <Starfield />
      <JupiterPlanet scrollData={scrollData} mouse={mouse} />

      {/* Four small Galilean-style moons, distinct orbits/speeds/tilts */}
      <Moon distance={1.95} size={0.045} color="#e8d6a0" tilt={0.15} speed={0.55} phase={0} />
      <Moon distance={2.15} size={0.038} color="#d9c9b8" tilt={-0.22} speed={0.4} phase={1.8} />
      <Moon distance={2.35} size={0.05} color="#b8a68f" tilt={0.35} speed={0.28} phase={3.6} />
      <Moon distance={2.55} size={0.042} color="#8f7a68" tilt={-0.12} speed={0.2} phase={5.1} />

      {/* Scattered field of tiny lesser moons for a busier, ornamental orbit system */}
      <LesserMoons />

      <EffectComposer multisampling={4}>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.78}
          luminanceSmoothing={0.3}
          mipmapBlur
          radius={0.55}
        />
        <Vignette eskil={false} offset={0.3} darkness={0.45} />
      </EffectComposer>

      {/* Fog colour is the page background, so anything drifting to the far
          edge of the scene dissolves into the page instead of the void */}
      <fog attach="fog" args={['#F5F0E8', 8, 16]} />
    </>
  );
}

export default function Hero3D({
  scrollData,
  mouse,
}: {
  scrollData: React.MutableRefObject<number>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.6], fov: 45 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{ pointerEvents: 'none' }}
    >
      <Scene scrollData={scrollData} mouse={mouse} />
    </Canvas>
  );
}