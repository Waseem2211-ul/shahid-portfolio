import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useExperience } from '../context/ExperienceContext';
import { createChromeMaterials } from './materials/chromeMaterials';

interface ProjectExhibitCanvasProps {
  modelType: 'chatbot' | 'document-scanner' | 'traffic-city';
}

export const ProjectExhibitCanvas: React.FC<ProjectExhibitCanvasProps> = ({ modelType }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isSoftwareGl, graphics } = useExperience();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || graphics.quality === 'minimal') return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      return;
    }

    const width = Math.max(240, container.clientWidth);
    const height = Math.max(200, container.clientHeight);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070709);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 1.35, 5.2);
    camera.lookAt(0, 0, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    envScene.dispose();
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xbdd9f2, 0x0a0a0c, 0.9);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x9b7bdf, 5, 16);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const materials = createChromeMaterials(isSoftwareGl);
    const disposables: THREE.BufferGeometry[] = [];
    const extraMaterials: THREE.Material[] = [];

    const root = new THREE.Group();
    scene.add(root);

    // Pedestal base
    const baseGeo = new THREE.CylinderGeometry(2.1, 2.25, 0.14, 36);
    disposables.push(baseGeo);
    const baseMesh = new THREE.Mesh(baseGeo, materials.darkChrome);
    baseMesh.position.y = -1.15;
    root.add(baseMesh);

    const animatedRefs: {
      scanBar?: THREE.Mesh;
      signalLights?: THREE.Mesh[];
      pulseRing?: THREE.Mesh;
      nodes?: THREE.Mesh[];
    } = {};

    if (modelType === 'chatbot') {
      // Interconnected chrome neural spheres & floating glass dialogue plates
      const coreGeo = new THREE.SphereGeometry(0.55, 28, 28);
      const satGeo = new THREE.SphereGeometry(0.2, 20, 20);
      const plateGeo = new THREE.BoxGeometry(1.15, 0.34, 0.06);
      disposables.push(coreGeo, satGeo, plateGeo);

      const core = new THREE.Mesh(coreGeo, materials.polishedChrome);
      root.add(core);

      const nodes: THREE.Mesh[] = [];
      const offsets: Array<[number, number, number]> = [
        [-1.3, 0.65, 0.3],
        [1.3, 0.55, -0.25],
        [-1.1, -0.55, -0.4],
        [1.2, -0.45, 0.45],
      ];
      offsets.forEach(([x, y, z], idx) => {
        const node = new THREE.Mesh(
          satGeo,
          idx % 2 === 0 ? materials.brushedPlatinum : materials.softVioletAccent
        );
        node.position.set(x, y, z);
        root.add(node);
        nodes.push(node);

        const curve = new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z));
        const linkGeo = new THREE.TubeGeometry(curve, 8, 0.018, 6, false);
        disposables.push(linkGeo);
        root.add(new THREE.Mesh(linkGeo, materials.brushedPlatinum));
      });

      const plate1 = new THREE.Mesh(plateGeo, materials.translucentGlass);
      plate1.position.set(-0.95, 0.9, 0.7);
      plate1.rotation.y = 0.28;
      const plate2 = new THREE.Mesh(plateGeo, materials.translucentGlass);
      plate2.position.set(1.0, -0.65, 0.75);
      plate2.rotation.y = -0.28;
      root.add(plate1, plate2);

      animatedRefs.nodes = nodes;
    } else if (modelType === 'document-scanner') {
      // Suspended translucent document sheets + sweeping chrome scan gantry
      const sheetGeo = new THREE.BoxGeometry(1.65, 2.05, 0.035);
      const railGeo = new THREE.BoxGeometry(2.3, 0.06, 0.06);
      const beamGeo = new THREE.BoxGeometry(1.9, 0.045, 0.14);
      disposables.push(sheetGeo, railGeo, beamGeo);

      for (let i = 0; i < 3; i++) {
        const sheet = new THREE.Mesh(
          sheetGeo,
          i === 1 ? materials.translucentGlass : materials.brushedPlatinum
        );
        sheet.position.set((i - 1) * 0.25, 0.05, (i - 1) * -0.35);
        sheet.rotation.y = (i - 1) * 0.08;
        root.add(sheet);
      }

      const topRail = new THREE.Mesh(railGeo, materials.darkChrome);
      topRail.position.set(0, 1.25, 0.45);
      const botRail = new THREE.Mesh(railGeo, materials.darkChrome);
      botRail.position.set(0, -0.95, 0.45);
      root.add(topRail, botRail);

      const scanBar = new THREE.Mesh(beamGeo, materials.softVioletAccent);
      scanBar.position.set(0, 0, 0.52);
      root.add(scanBar);
      animatedRefs.scanBar = scanBar;
    } else {
      // Smart Traffic City: architectural intersection + signal masts + ultrasonic cones
      const roadGeo = new THREE.BoxGeometry(3.4, 0.04, 0.95);
      const bldgGeo = new THREE.BoxGeometry(0.85, 1.1, 0.85);
      const bldgTallGeo = new THREE.BoxGeometry(0.75, 1.65, 0.75);
      const poleGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8);
      const headGeo = new THREE.BoxGeometry(0.14, 0.34, 0.12);
      const bulbGeo = new THREE.SphereGeometry(0.042, 10, 10);
      const waveGeo = new THREE.TorusGeometry(0.32, 0.015, 8, 28, Math.PI);
      disposables.push(roadGeo, bldgGeo, bldgTallGeo, poleGeo, headGeo, bulbGeo, waveGeo);

      const roadX = new THREE.Mesh(roadGeo, materials.darkChrome);
      roadX.position.y = -1.04;
      const roadZ = new THREE.Mesh(roadGeo, materials.darkChrome);
      roadZ.rotation.y = Math.PI / 2;
      roadZ.position.y = -1.03;
      root.add(roadX, roadZ);

      const bCoords: Array<[number, number, boolean]> = [
        [-1.15, -1.15, false],
        [1.15, -1.15, true],
        [-1.15, 1.15, true],
        [1.15, 1.15, false],
      ];
      bCoords.forEach(([bx, bz, tall]) => {
        const b = new THREE.Mesh(
          tall ? bldgTallGeo : bldgGeo,
          tall ? materials.brushedPlatinum : materials.polishedChrome
        );
        b.position.set(bx, tall ? -0.25 : -0.52, bz);
        root.add(b);
      });

      const redMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      const amberMat = new THREE.MeshBasicMaterial({ color: 0x4b5563 });
      const greenMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
      extraMaterials.push(redMat, amberMat, greenMat);

      const pole = new THREE.Mesh(poleGeo, materials.brushedPlatinum);
      pole.position.set(0.65, -0.6, 0.65);
      const head = new THREE.Mesh(headGeo, materials.darkChrome);
      head.position.set(0.65, -0.2, 0.65);
      const redBulb = new THREE.Mesh(bulbGeo, redMat);
      redBulb.position.set(0.65, -0.1, 0.72);
      const amberBulb = new THREE.Mesh(bulbGeo, amberMat);
      amberBulb.position.set(0.65, -0.2, 0.72);
      const greenBulb = new THREE.Mesh(bulbGeo, greenMat);
      greenBulb.position.set(0.65, -0.3, 0.72);
      root.add(pole, head, redBulb, amberBulb, greenBulb);

      const pulseRing = new THREE.Mesh(waveGeo, materials.softVioletAccent);
      pulseRing.position.set(-0.25, -0.82, 0.15);
      pulseRing.rotation.x = Math.PI / 2;
      root.add(pulseRing);

      animatedRefs.signalLights = [redBulb, amberBulb, greenBulb];
      animatedRefs.pulseRing = pulseRing;
    }

    // Drag-to-orbit interaction
    let isDragging = false;
    let prevX = 0;
    let targetRotY = 0.25;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.01;
      prevX = e.clientX;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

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
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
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
      const nowMs = performance.now();
      const delta = Math.min(0.05, Math.max(0.001, (nowMs - prevMs) / 1000));
      const elapsed = (nowMs - startMs) / 1000;
      prevMs = nowMs;

      if (!isDragging) {
        targetRotY += delta * 0.28;
      }
      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 5, delta);

      if (animatedRefs.nodes) {
        animatedRefs.nodes.forEach((n, idx) => {
          n.position.y += Math.sin(elapsed * 1.5 + idx) * 0.002;
        });
      }
      if (animatedRefs.scanBar) {
        animatedRefs.scanBar.position.y = Math.sin(elapsed * 1.4) * 0.9;
      }
      if (animatedRefs.signalLights) {
        const phase = Math.floor(elapsed % 4.5);
        const [r, a, g] = animatedRefs.signalLights;
        (r.material as THREE.MeshBasicMaterial).color.setHex(phase < 2 ? 0xef4444 : 0x374151);
        (a.material as THREE.MeshBasicMaterial).color.setHex(phase === 2 ? 0xf59e0b : 0x374151);
        (g.material as THREE.MeshBasicMaterial).color.setHex(phase >= 3 ? 0x22c55e : 0x374151);
      }
      if (animatedRefs.pulseRing) {
        const s = 0.6 + ((elapsed * 0.9) % 1) * 1.2;
        animatedRefs.pulseRing.scale.setScalar(s);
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
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      disposables.forEach((g) => g.dispose());
      extraMaterials.forEach((m) => m.dispose());
      materials.dispose();
      envRT.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [modelType, isSoftwareGl, graphics.quality]);

  if (graphics.quality === 'minimal') {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-white/10 bg-[#0A0A0C] p-6 text-center">
        <p className="text-sm text-[#C4C8D0]">
          3D exhibit paused in Minimal graphics mode. Switch to Balanced or Performance to inspect the interactive 3D architecture.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing rounded-xl overflow-hidden border border-white/10 bg-[#070709]"
      aria-label="Interactive 3D conceptual project model — drag to rotate"
    />
  );
};
