import * as THREE from 'three';

export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 114 + Math.floor(Math.sin(y * 0.72) * 16 + (Math.random() - 0.5) * 18);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Generates a high-contrast dark obsidian + crisp platinum softbox studio environment
 * so metallic/liquid-chrome surfaces reflect sculpted light bands instead of flat gray.
 */
export function createChromeStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x07080d);

  const disposables: Array<{ dispose: () => void }> = [];

  // Subtle dark architectural studio enclosure gradient so shadows hold tonal depth rather than pitch black
  const domeGeo = new THREE.SphereGeometry(22, 24, 16);
  const domeMat = new THREE.MeshBasicMaterial({
    color: 0x0c0e16,
    side: THREE.BackSide,
  });
  envScene.add(new THREE.Mesh(domeGeo, domeMat));
  disposables.push(domeGeo, domeMat);

  const addPanel = (
    w: number,
    h: number,
    pos: [number, number, number],
    lookAt: [number, number, number],
    color: number,
    intensity = 1
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
    disposables.push(geo, mat);
  };

  // Front-upper platinum studio key softboxes (caught directly on camera-facing liquid chrome curves)
  addPanel(14, 4.8, [0, 9.5, 6.5], [0, 0, 0], 0xf6f8ff, 3.8);
  addPanel(4.5, 14, [-8.5, 3.5, 8.5], [0, 0, 0], 0xeaf1ff, 3.6);
  addPanel(4.2, 13, [8.5, 2.5, 8.2], [0, 0, 0], 0xdce8ff, 3.2);
  // Crisp narrow architectural rim strips left & right for liquid-metal edge definition
  addPanel(2.8, 17, [-11.5, 1.5, 1], [0, 0, 0], 0xe6eefc, 3.4);
  addPanel(2.8, 17, [11.5, 2.5, -1], [0, 0, 0], 0xd8e5ff, 3.1);
  // Cool ice horizon accent band across mid-background & lower front bounce
  addPanel(18, 2.6, [0, 1.8, -12], [0, 0, 0], 0xbdd9f2, 2.4);
  addPanel(16, 1.8, [0, -5.5, 10.5], [0, 0, 0], 0xc8d8ef, 1.9);
  // Deep plum/violet architectural bounce (subtle, never neon)
  addPanel(10, 7.5, [-8, -4.5, 5], [0, 0, 0], 0x8d6bd6, 2.1);
  addPanel(10, 7.5, [7.5, -4, -6], [0, 0, 0], 0x7c5bc4, 1.75);
  // Obsidian dark floor absorber for crisp high-contrast chrome horizon
  addPanel(30, 30, [0, -10.5, 0], [0, 0, 0], 0x050508, 1.0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromScene(envScene, 0.028);

  disposables.forEach((d) => d.dispose());
  pmrem.dispose();

  return rt;
}

export interface ChromeMaterialSet {
  polishedChrome: THREE.MeshPhysicalMaterial;
  liquidSilver: THREE.MeshPhysicalMaterial;
  darkChrome: THREE.MeshStandardMaterial;
  brushedPlatinum: THREE.MeshPhysicalMaterial;
  iridescentPlum: THREE.MeshPhysicalMaterial;
  translucentGlass: THREE.MeshPhysicalMaterial;
  softVioletAccent: THREE.MeshStandardMaterial;
  brushedTexture: THREE.CanvasTexture;
  dispose: () => void;
}

export function createChromeMaterials(
  isSoftwareGl: boolean,
  highSpecReflections = true
): ChromeMaterialSet {
  const brushedTexture = createBrushedMetalTexture();
  const enableClearcoat = !isSoftwareGl && highSpecReflections;

  const polishedChrome = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xc2cedc),
    metalness: 1.0,
    roughness: 0.075,
    clearcoat: enableClearcoat ? 0.95 : 0.25,
    clearcoatRoughness: 0.05,
    envMapIntensity: highSpecReflections ? 1.25 : 0.95,
  });

  const liquidSilver = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xa6b2c4),
    metalness: 0.99,
    roughness: 0.09,
    clearcoat: enableClearcoat ? 1.0 : 0.2,
    clearcoatRoughness: 0.04,
    iridescence: enableClearcoat ? 0.42 : 0,
    iridescenceIOR: 1.32,
    envMapIntensity: highSpecReflections ? 1.3 : 0.98,
  });

  liquidSilver.userData.uniforms = {
    uTime: { value: 0 },
    uMorph: { value: 0.25 },
    uCalm: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
  };

  liquidSilver.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = liquidSilver.userData.uniforms.uTime;
    shader.uniforms.uMorph = liquidSilver.userData.uniforms.uMorph;
    shader.uniforms.uCalm = liquidSilver.userData.uniforms.uCalm;
    shader.uniforms.uPointer = liquidSilver.userData.uniforms.uPointer;

    shader.vertexShader =
      `
      uniform float uTime;
      uniform float uMorph;
      uniform float uCalm;
      uniform vec2 uPointer;

      vec3 chromeFlowDisplace(vec3 p, vec3 n) {
        float freq = 1.95 + uMorph * 1.35;
        float amp = mix(0.18, 0.035, uCalm);
        float w1 = sin(p.x * freq + uTime * 0.95 + uPointer.x * 1.1) * cos(p.y * (freq * 0.9) - uTime * 0.78 + uPointer.y * 0.9);
        float w2 = sin(p.z * (freq * 1.25) - uTime * 0.85) * 0.55;
        float crest = sin((p.x + p.y) * 2.8 - uTime * 1.2) * 0.25;
        float disp = (w1 * 0.58 + w2 * 0.32 + crest * 0.1) * amp;
        vec3 res = p + n * disp;
        res.y *= mix(1.0, 0.26, uCalm);
        res.xz *= mix(1.0, 1.58, uCalm);
        return res;
      }
      ` + shader.vertexShader;

    // Analytical finite-difference normal recomputation so ripples catch studio highlights accurately
    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `
      #include <beginnormal_vertex>
      vec3 baseN = normalize(normal);
      vec3 helperAxis = abs(baseN.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
      vec3 tVec = normalize(cross(helperAxis, baseN));
      vec3 bVec = normalize(cross(baseN, tVec));
      float eps = 0.04;
      vec3 pCenter = chromeFlowDisplace(position, baseN);
      vec3 pT = chromeFlowDisplace(position + tVec * eps, baseN);
      vec3 pB = chromeFlowDisplace(position + bVec * eps, baseN);
      objectNormal = normalize(cross(pT - pCenter, pB - pCenter));
      `
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      transformed = chromeFlowDisplace(transformed, normalize(normal));
      `
    );
  };

  const darkChrome = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x13141a),
    metalness: 0.92,
    roughness: 0.22,
    bumpMap: brushedTexture,
    bumpScale: 0.01,
    envMapIntensity: 1.15,
  });

  const brushedPlatinum = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xd2d7e0),
    metalness: 0.96,
    roughness: 0.24,
    bumpMap: brushedTexture,
    bumpScale: 0.007,
    anisotropy: enableClearcoat ? 0.8 : 0,
    envMapIntensity: 1.2,
  });

  const iridescentPlum = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x281a38),
    metalness: 0.9,
    roughness: 0.16,
    iridescence: enableClearcoat ? 0.92 : 0,
    iridescenceIOR: 1.38,
    envMapIntensity: 1.25,
  });

  const translucentGlass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xdbe8f8),
    metalness: 0.06,
    roughness: 0.09,
    transmission: enableClearcoat ? 0.85 : 0,
    transparent: true,
    opacity: isSoftwareGl ? 0.28 : 0.9,
    ior: 1.5,
    thickness: 0.85,
    depthWrite: false,
    envMapIntensity: 1.2,
  });

  const softVioletAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x9b7bdf),
    emissive: new THREE.Color(0x5b3fa3),
    emissiveIntensity: 0.55,
    metalness: 0.7,
    roughness: 0.25,
  });

  return {
    polishedChrome,
    liquidSilver,
    darkChrome,
    brushedPlatinum,
    iridescentPlum,
    translucentGlass,
    softVioletAccent,
    brushedTexture,
    dispose: () => {
      brushedTexture.dispose();
      polishedChrome.dispose();
      liquidSilver.dispose();
      darkChrome.dispose();
      brushedPlatinum.dispose();
      iridescentPlum.dispose();
      translucentGlass.dispose();
      softVioletAccent.dispose();
    },
  };
}
