import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useExperience } from '../context/ExperienceContext';
import {
  computeSculptureState,
  getQualityBudget,
} from '../utils/portfolioLogic';
import {
  createChromeMaterials,
  createChromeStudioEnvironment,
} from './materials/chromeMaterials';

const _vec3 = new THREE.Vector3();
const _dummy = new THREE.Object3D();

export const InfiniteChromeDimension: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const {
    graphics,
    isSoftwareGl,
    effectiveReducedMotion,
    scrollProgressRef,
    pointerRef,
    introCompleted,
    experienceMode,
  } = useExperience();

  const graphicsRef = useRef(graphics);
  const introRef = useRef(introCompleted);
  const reducedRef = useRef(effectiveReducedMotion);

  useEffect(() => {
    graphicsRef.current = graphics;
  }, [graphics]);

  useEffect(() => {
    introRef.current = introCompleted;
  }, [introCompleted]);

  useEffect(() => {
    reducedRef.current = effectiveReducedMotion;
  }, [effectiveReducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (
      !container ||
      graphics.quality === 'minimal' ||
      experienceMode === 'recruiter'
    ) {
      return;
    }

    const budget = getQualityBudget(
      graphics.quality,
      isSoftwareGl,
      graphics.particleDensity,
      graphics.reflectionQuality
    );
    if (!budget.webglActive) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && graphics.quality === 'cinematic',
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(budget.dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = false;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030303);
    scene.fog = new THREE.FogExp2(0x030303, 0.044);

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.35, 7.2);

    // High-contrast dark obsidian & platinum studio reflection environment
    const envRT = createChromeStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    // Studio key & subtle atmospheric rim lights
    const hemiLight = new THREE.HemisphereLight(0xa6bddb, 0x040406, 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6f8ff, 1.45);
    keyLight.position.set(5.5, 7.5, 6.5);
    scene.add(keyLight);

    const rimVioletLight = new THREE.PointLight(0x9b7bdf, 6.5, 24, 1.6);
    rimVioletLight.position.set(-4.8, 2.8, -3.2);
    scene.add(rimVioletLight);

    const rimIceLight = new THREE.PointLight(0xbdd9f2, 5.2, 24, 1.6);
    rimIceLight.position.set(4.8, -1.8, -2.2);
    scene.add(rimIceLight);

    const materials = createChromeMaterials(isSoftwareGl, budget.highSpecReflections);
    const disposables: THREE.BufferGeometry[] = [];

    // =========================================================================
    // SIGNATURE SCULPTURAL LIQUID CHROME CHAMBER
    // =========================================================================
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0.9, 0.05, -0.35);
    scene.add(sculptureGroup);

    // 1. Primary Organic Flowing Liquid-Chrome Core (recomputed surface normals)
    const coreDetail = graphics.quality === 'cinematic' && !isSoftwareGl ? 5 : isSoftwareGl ? 3 : 4;
    const coreGeo = new THREE.IcosahedronGeometry(1.16, coreDetail);
    disposables.push(coreGeo);
    const coreMesh = new THREE.Mesh(coreGeo, materials.liquidSilver);
    sculptureGroup.add(coreMesh);

    // 2. Flowing Closed-Spline Sculpture Ribbon around core
    const ribbonLoopPoints: THREE.Vector3[] = [];
    for (let i = 0; i < 48; i++) {
      const t = (i / 48) * Math.PI * 2;
      ribbonLoopPoints.push(
        new THREE.Vector3(
          Math.sin(t) * 1.65 + Math.cos(2 * t) * 0.28,
          Math.sin(2 * t) * 0.65,
          Math.cos(t) * 1.45 + Math.sin(3 * t) * 0.22
        )
      );
    }
    const sculptedLoopCurve = new THREE.CatmullRomCurve3(ribbonLoopPoints, true);
    const loopGeo = new THREE.TubeGeometry(
      sculptedLoopCurve,
      isSoftwareGl ? 64 : 112,
      0.068,
      isSoftwareGl ? 10 : 16,
      true
    );
    disposables.push(loopGeo);
    const loopSculptureMesh = new THREE.Mesh(loopGeo, materials.polishedChrome);
    sculptureGroup.add(loopSculptureMesh);

    // 3. Segmented Precision Chrome Layers (separate organically in Capabilities section)
    const layersGroup = new THREE.Group();
    sculptureGroup.add(layersGroup);
    const layerGeo = new THREE.CylinderGeometry(
      1.48,
      1.52,
      0.045,
      isSoftwareGl ? 28 : 48,
      1,
      true
    );
    disposables.push(layerGeo);
    const layerMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(
        layerGeo,
        i % 2 === 0 ? materials.brushedPlatinum : materials.darkChrome
      );
      m.position.y = (i - 2) * 0.07;
      layersGroup.add(m);
      layerMeshes.push(m);
    }

    // 4. Reflective Sculpted Orbital Rings
    const ringsGroup = new THREE.Group();
    sculptureGroup.add(ringsGroup);
    const ringGeo1 = new THREE.TorusGeometry(2.02, 0.022, 12, isSoftwareGl ? 48 : 88);
    const ringGeo2 = new THREE.TorusGeometry(2.42, 0.016, 12, isSoftwareGl ? 48 : 88);
    disposables.push(ringGeo1, ringGeo2);

    const ring1 = new THREE.Mesh(ringGeo1, materials.polishedChrome);
    ring1.rotation.set(Math.PI * 0.34, 0.3, 0);
    const ring2 = new THREE.Mesh(ringGeo2, materials.brushedPlatinum);
    ring2.rotation.set(-Math.PI * 0.28, -0.45, 0.2);
    const ring3 = new THREE.Mesh(ringGeo1, materials.iridescentPlum);
    ring3.scale.setScalar(1.32);
    ring3.rotation.set(Math.PI * 0.48, 0.75, -0.2);
    ringsGroup.add(ring1, ring2, ring3);

    // 5. Floating Glass Refraction Lens framing sculpture
    const glassArcGeo = new THREE.TorusGeometry(1.75, 0.055, 14, isSoftwareGl ? 36 : 64, Math.PI * 1.15);
    disposables.push(glassArcGeo);
    const glassArc = new THREE.Mesh(glassArcGeo, materials.translucentGlass);
    glassArc.rotation.set(0.55, -0.45, 0.2);
    sculptureGroup.add(glassArc);

    // 6. Communication Globe Wireframe Lattice (swells smoothly in Connection section)
    const globeGeo = new THREE.IcosahedronGeometry(1.68, 2);
    const globeEdges = new THREE.EdgesGeometry(globeGeo);
    disposables.push(globeGeo, globeEdges);
    const globeLineMat = new THREE.LineBasicMaterial({
      color: 0xbdd9f2,
      transparent: true,
      opacity: 0.0,
    });
    const globeWireframe = new THREE.LineSegments(globeEdges, globeLineMat);
    sculptureGroup.add(globeWireframe);

    // 7. Sweeping Architectural Silk-Metal Background Ribbons
    const ribbonsGroup = new THREE.Group();
    scene.add(ribbonsGroup);
    if (budget.showRibbons) {
      const curve1 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-9.5, 3.1, -5.5),
        new THREE.Vector3(-3.0, -1.4, -3.4),
        new THREE.Vector3(3.2, 2.1, -4.4),
        new THREE.Vector3(9.5, -1.8, -6.5),
      ]);
      const curve2 = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-8.5, -3.4, -6.5),
        new THREE.Vector3(-1.8, 2.5, -4.8),
        new THREE.Vector3(4.6, -2.3, -3.8),
        new THREE.Vector3(10.0, 2.8, -7.2),
      ]);
      const tubeGeo1 = new THREE.TubeGeometry(curve1, isSoftwareGl ? 40 : 72, 0.055, 10, false);
      const tubeGeo2 = new THREE.TubeGeometry(curve2, isSoftwareGl ? 40 : 72, 0.038, 10, false);
      disposables.push(tubeGeo1, tubeGeo2);
      ribbonsGroup.add(
        new THREE.Mesh(tubeGeo1, materials.darkChrome),
        new THREE.Mesh(tubeGeo2, materials.brushedPlatinum)
      );
    }

    // 8. Instanced Floating Platinum Shards (max capacity allocated, live drawCount adjustable without rebuild)
    const maxFragments = 56;
    const fragGeo = new THREE.OctahedronGeometry(0.16, 0);
    disposables.push(fragGeo);
    const fragmentsInstanced = new THREE.InstancedMesh(
      fragGeo,
      materials.brushedPlatinum,
      maxFragments
    );
    const fragmentMeta: Array<{
      pos: THREE.Vector3;
      rotSpeed: number;
      phase: number;
      scale: number;
    }> = [];
    for (let i = 0; i < maxFragments; i++) {
      const angle = (i / maxFragments) * Math.PI * 2;
      const radius = 3.6 + (i % 7) * 1.15;
      const pos = new THREE.Vector3(
        Math.cos(angle) * radius * 1.38,
        ((i % 9) - 4) * 1.2,
        -2.6 - (i % 6) * 1.65
      );
      const scale = 0.5 + (i % 5) * 0.24;
      fragmentMeta.push({
        pos,
        rotSpeed: 0.18 + (i % 4) * 0.1,
        phase: i * 0.72,
        scale,
      });
      _dummy.position.copy(pos);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      fragmentsInstanced.setMatrixAt(i, _dummy.matrix);
    }
    fragmentsInstanced.instanceMatrix.needsUpdate = true;
    fragmentsInstanced.frustumCulled = false;
    fragmentsInstanced.count = budget.fragmentCount;
    scene.add(fragmentsInstanced);

    // 9. Obsidian Architectural Monoliths in deep Z plane
    const monolithGeo = new THREE.BoxGeometry(0.62, 6.8, 0.62);
    disposables.push(monolithGeo);
    const monolithPositions = [
      [-6.8, -1.6, -7.8],
      [7.1, 1.4, -8.5],
      [-4.4, 2.6, -11.4],
      [5.0, -2.6, -10.8],
    ];
    monolithPositions.forEach(([x, y, z], idx) => {
      const mono = new THREE.Mesh(
        monolithGeo,
        idx % 2 === 0 ? materials.darkChrome : materials.iridescentPlum
      );
      mono.position.set(x, y, z);
      mono.rotation.set(0.08 * idx, 0.38 * idx, 0.04);
      scene.add(mono);
    });

    // 10. Fine Metallic Dust Particles (max capacity allocated, live drawRange updated from particleDensity slider)
    const maxParticles = 620;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(maxParticles * 3);
    for (let i = 0; i < maxParticles; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 21;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setDrawRange(0, budget.particleCount);
    disposables.push(pGeo);

    const particleMat = new THREE.PointsMaterial({
      color: 0xd9dee8,
      size: 0.03,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const particlesPoints = new THREE.Points(pGeo, particleMat);
    scene.add(particlesPoints);

    // 11. Calm Liquid Chrome Pool (rises gently in Footer)
    const poolGeo = new THREE.PlaneGeometry(36, 26, 1, 1);
    disposables.push(poolGeo);
    const poolMesh = new THREE.Mesh(poolGeo, materials.darkChrome);
    poolMesh.rotation.x = -Math.PI / 2;
    poolMesh.position.set(0, -3.8, -2);
    scene.add(poolMesh);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let prevMs = startMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state =
          sync && gl.getSyncParameter
            ? gl.getSyncParameter(sync, gl.SYNC_STATUS)
            : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;

      if (document.hidden) {
        prevMs = performance.now();
        frameId = window.setTimeout(tick, 250);
        return;
      }

      const nowMs = performance.now();
      const delta = Math.min(0.05, Math.max(0.001, (nowMs - prevMs) / 1000));
      const elapsed = (nowMs - startMs) / 1000;
      prevMs = nowMs;

      const g = graphicsRef.current;
      const intensity = reducedRef.current ? 0.1 : g.animationIntensity;
      const camFactor = reducedRef.current ? 0.15 : g.cameraIntensity;
      const progress = scrollProgressRef.current;
      const morphState = computeSculptureState(progress);
      const isCompact = window.innerWidth < 768;

      // Live update particle & fragment budgets without rebuilding WebGL context
      const liveBudget = getQualityBudget(
        g.quality,
        isSoftwareGl,
        g.particleDensity,
        g.reflectionQuality
      );
      pGeo.setDrawRange(0, g.particlesEnabled ? liveBudget.particleCount : 0);
      fragmentsInstanced.count = liveBudget.fragmentCount;
      particlesPoints.visible = g.particlesEnabled && liveBudget.particleCount > 0;

      // Live reflection intensity scaling
      const refMult =
        g.reflectionQuality === 'high' ? 1.28 : g.reflectionQuality === 'balanced' ? 1.08 : 0.85;
      materials.liquidSilver.envMapIntensity = refMult;
      materials.polishedChrome.envMapIntensity = refMult;

      // Liquid Silver vertex ripple shader uniforms
      if (materials.liquidSilver.userData.uniforms) {
        materials.liquidSilver.userData.uniforms.uTime.value =
          elapsed * (0.35 + intensity * 0.72);
        materials.liquidSilver.userData.uniforms.uMorph.value = morphState.morphBlend;
        materials.liquidSilver.userData.uniforms.uCalm.value = morphState.calmSurfaceStrength;
        materials.liquidSilver.userData.uniforms.uPointer.value.set(
          pointerRef.current.x * intensity,
          pointerRef.current.y * intensity
        );
      }

      const targetScale = isCompact ? 0.54 : 0.94;
      sculptureGroup.scale.setScalar(
        THREE.MathUtils.damp(sculptureGroup.scale.x, targetScale, 4, delta)
      );

      const heroDesktopX = progress < 0.08 ? 0.28 : Math.sin(progress * Math.PI * 2.2) * 1.15 + 0.95;
      const targetX = introRef.current
        ? isCompact
          ? Math.sin(progress * Math.PI * 2.0) * 0.35 + 0.38
          : heroDesktopX
        : 0;
      const targetY = introRef.current && isCompact ? (progress < 0.08 ? -1.42 : -1.02) : 0.06;
      sculptureGroup.position.x = THREE.MathUtils.damp(
        sculptureGroup.position.x,
        targetX,
        3.2,
        delta
      );
      sculptureGroup.position.y = THREE.MathUtils.damp(
        sculptureGroup.position.y,
        targetY,
        3.2,
        delta
      );

      const px = pointerRef.current.x * 0.24 * intensity;
      const py = pointerRef.current.y * 0.16 * intensity;

      sculptureGroup.rotation.y = THREE.MathUtils.damp(
        sculptureGroup.rotation.y,
        elapsed * 0.13 * intensity + px + progress * Math.PI * 1.45,
        3.5,
        delta
      );
      sculptureGroup.rotation.x = THREE.MathUtils.damp(
        sculptureGroup.rotation.x,
        py + Math.sin(progress * Math.PI) * 0.24,
        3.5,
        delta
      );

      // Segmented Layers separation during Capabilities section
      layerMeshes.forEach((layer, idx) => {
        const offset = (idx - 2) * (0.075 + morphState.layerSeparation * 0.54);
        layer.position.y = THREE.MathUtils.damp(layer.position.y, offset, 4, delta);
        layer.rotation.y = elapsed * 0.16 * (idx % 2 === 0 ? 1 : -1) * intensity;
        const layerScale = 0.66 + morphState.layerSeparation * 0.5;
        layer.scale.setScalar(THREE.MathUtils.damp(layer.scale.x, layerScale, 4, delta));
      });

      // Flowing Sculpted Loop & Glass Arc modulation
      const loopScale =
        0.78 + Math.sin(progress * Math.PI * 1.5) * 0.18 - morphState.calmSurfaceStrength * 0.42;
      loopSculptureMesh.scale.setScalar(Math.max(0.2, loopScale));
      loopSculptureMesh.rotation.z = elapsed * 0.11 * intensity;
      glassArc.rotation.y = -0.45 + Math.sin(elapsed * 0.24 * intensity) * 0.22;

      // Orbital Chrome Rings
      ring1.rotation.z = elapsed * 0.16 * intensity;
      ring2.rotation.z = -elapsed * 0.13 * intensity;
      ring3.rotation.x = Math.PI * 0.48 + Math.sin(elapsed * 0.28 * intensity) * 0.12;
      ringsGroup.scale.setScalar(0.84 + morphState.ringSpread * 0.28);

      // Communication Globe wireframe opacity
      globeLineMat.opacity = THREE.MathUtils.damp(
        globeLineMat.opacity,
        morphState.globeStrength * 0.58,
        4,
        delta
      );
      globeWireframe.rotation.y = -elapsed * 0.14 * intensity;

      // Calm liquid pool elevation in Footer
      poolMesh.position.y = THREE.MathUtils.damp(
        poolMesh.position.y,
        -3.8 + morphState.calmSurfaceStrength * 2.25,
        3.5,
        delta
      );

      // Choreographed continuous camera movement modulated by cameraIntensity
      _vec3.set(
        morphState.cameraTargetX * camFactor + px * 0.85 * camFactor,
        THREE.MathUtils.lerp(0.25, morphState.cameraTargetY, camFactor) + py * 0.55 * camFactor,
        introRef.current
          ? THREE.MathUtils.lerp(7.2, morphState.cameraTargetZ, camFactor)
          : 5.35
      );
      camera.position.lerp(_vec3, 1 - Math.exp(-3.4 * delta));
      camera.lookAt(sculptureGroup.position.x * 0.26, 0, 0);

      ribbonsGroup.rotation.z = Math.sin(elapsed * 0.18 * intensity) * 0.055;

      // Instanced platinum fragments (update active count only)
      const activeFrags = fragmentsInstanced.count;
      for (let i = 0; i < activeFrags; i++) {
        const meta = fragmentMeta[i];
        _dummy.position.set(
          meta.pos.x,
          meta.pos.y + Math.sin(elapsed * 0.55 + meta.phase) * 0.26 * intensity,
          meta.pos.z
        );
        _dummy.rotation.set(
          elapsed * meta.rotSpeed * intensity,
          elapsed * meta.rotSpeed * 0.65 * intensity,
          0
        );
        _dummy.scale.setScalar(meta.scale);
        _dummy.updateMatrix();
        fragmentsInstanced.setMatrixAt(i, _dummy.matrix);
      }
      if (activeFrags > 0) {
        fragmentsInstanced.instanceMatrix.needsUpdate = true;
      }

      if (particlesPoints.visible) {
        particlesPoints.rotation.y = elapsed * 0.022 * intensity;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((g) => g.dispose());
      globeLineMat.dispose();
      particleMat.dispose();
      materials.dispose();
      envRT.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [graphics.quality, experienceMode, isSoftwareGl, pointerRef, scrollProgressRef]);

  if (graphics.quality === 'minimal' || experienceMode === 'recruiter') {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none bg-[#030303]"
        aria-hidden="true"
        data-testid="chrome-dimension-minimal"
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 72% 32%, rgba(155, 123, 223, 0.14), transparent 45%), radial-gradient(circle at 22% 70%, rgba(189, 217, 242, 0.08), transparent 50%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
      data-testid="chrome-dimension-canvas"
    />
  );
};
