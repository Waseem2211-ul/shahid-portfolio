import React, { useEffect, useRef, useState } from 'react';
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import type { GalleryReadyCertificate } from '../../utils/portfolioLogic';
import { isPdfAssetPath } from '../../data/documentsManifest';

interface OglWebGLCircularStageProps {
  items: GalleryReadyCertificate[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onSelect: (cert: GalleryReadyCertificate) => void;
  onWebGLFailure: (reason: string) => void;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uBend;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += sin(p.x * 1.4 + uTime * 0.4) * 0.04 * uBend;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform sampler2D tMap;
  uniform float uHasTexture;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(tMap, vUv);
    vec3 fallback = vec3(0.08, 0.08, 0.11);
    vec3 color = mix(fallback, tex.rgb, uHasTexture);
    gl_FragColor = vec4(color, uOpacity);
  }
`;

export const OglWebGLCircularStage: React.FC<OglWebGLCircularStageProps> = ({
  items,
  activeIndex,
  onActiveChange,
  onSelect,
  onWebGLFailure,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [loadedCount, setLoadedCount] = useState(0);
  const activeIdxRef = useRef(activeIndex);
  activeIdxRef.current = activeIndex;

  useEffect(() => {
    const container = hostRef.current;
    if (!container || items.length === 0) return;

    let renderer: Renderer | null = null;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch {
      onWebGLFailure('WebGL context could not be initialized.');
      return;
    }

    const gl = renderer.gl;
    if (!gl) {
      onWebGLFailure('WebGL rendering context unavailable.');
      return;
    }

    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(gl.canvas);

    const camera = new Camera(gl, { fov: 42 });
    camera.position.set(0, 0, 6.2);

    const scene = new Transform();
    const geometry = new Plane(gl, { width: 1.6, height: 1.14, widthSegments: 14, heightSegments: 8 });

    const meshes: Array<{
      mesh: Mesh;
      program: Program;
      texture: Texture;
      index: number;
    }> = [];

    let aborted = false;
    let failedTextures = 0;

    const handleResize = () => {
      if (!renderer || !container) return;
      const width = Math.max(320, container.clientWidth);
      const height = Math.max(260, container.clientHeight);
      renderer.setSize(width, height);
      camera.perspective({ aspect: width / height });
    };
    handleResize();

    items.forEach((cert, idx) => {
      if (isPdfAssetPath(cert.resolvedThumbnail)) {
        failedTextures += 1;
        return;
      }

      const texture = new Texture(gl, {
        generateMipmaps: true,
      });

      const program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        transparent: true,
        uniforms: {
          tMap: { value: texture },
          uHasTexture: { value: 0 },
          uOpacity: { value: 1 },
          uTime: { value: 0 },
          uBend: { value: 1 },
        },
      });

      const mesh = new Mesh(gl, { geometry, program });
      mesh.setParent(scene);
      meshes.push({ mesh, program, texture, index: idx });

      const loadThumb = (src: string, allowRetry: boolean) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (aborted || img.naturalWidth === 0 || img.naturalHeight === 0) return;
          texture.image = img;
          const aspect = img.naturalWidth / img.naturalHeight;
          const baseHeight = 1.55;
          mesh.scale.set(baseHeight * Math.max(0.8, Math.min(1.8, aspect)) / 1.6, baseHeight / 1.14, 1);
          program.uniforms.uHasTexture.value = 1;
          setLoadedCount((c) => c + 1);
        };
        img.onerror = () => {
          if (aborted) return;
          if (
            allowRetry &&
            cert.fallbackImage &&
            !isPdfAssetPath(cert.fallbackImage) &&
            src !== cert.fallbackImage
          ) {
            loadThumb(cert.fallbackImage, false);
            return;
          }
          failedTextures += 1;
          if (failedTextures >= Math.max(1, Math.ceil(items.length / 2))) {
            onWebGLFailure('Certificate image textures failed to load inside WebGL.');
          }
        };
        img.src = src;
      };

      loadThumb(cert.resolvedThumbnail, true);
    });

    if (meshes.length === 0) {
      onWebGLFailure('No valid non-PDF thumbnails available for WebGL stage.');
      return;
    }

    let targetAngle = -activeIndex * ((Math.PI * 2) / items.length);
    let currentAngle = targetAngle;
    let rafId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      if (aborted || !renderer) return;
      const t = (now - start) * 0.001;
      const step = (Math.PI * 2) / Math.max(1, items.length);
      targetAngle = -activeIdxRef.current * step;
      currentAngle += (targetAngle - currentAngle) * 0.1;

      const radius = Math.max(2.6, Math.min(3.8, items.length * 0.42));
      meshes.forEach(({ mesh, program, index }) => {
        const theta = index * step + currentAngle;
        const x = Math.sin(theta) * radius;
        const z = Math.cos(theta) * radius - radius;
        mesh.position.set(x, Math.sin(t + index) * 0.04, z);
        mesh.rotation.y = theta * 0.55;
        const distNorm = Math.max(0.25, (z + radius * 1.4) / (radius * 1.8));
        program.uniforms.uOpacity.value = Math.min(1, distNorm);
        program.uniforms.uTime.value = t;
      });

      renderer.render({ scene, camera });
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    window.addEventListener('resize', handleResize);

    return () => {
      aborted = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      container.innerHTML = '';
    };
  }, [items, activeIndex, onWebGLFailure]);

  const currentCert = items[Math.min(activeIndex, Math.max(0, items.length - 1))];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#070709]/95 p-4">
      <div
        ref={hostRef}
        data-testid="circular-webgl-canvas-host"
        onClick={() => {
          if (currentCert) onSelect(currentCert);
        }}
        className="h-[320px] w-full cursor-pointer sm:h-[380px] md:h-[420px]"
        aria-label={`WebGL certificate showcase (${loadedCount}/${items.length} textures ready). Click active certificate to inspect.`}
      />
      {currentCert && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 px-2">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-white">
              {currentCert.title}
            </p>
            <p className="truncate text-xs text-[#C4C8D0]">
              {currentCert.issuer} · {currentCert.issuedDate}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onActiveChange((activeIndex - 1 + items.length) % items.length)
              }
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#E5E7EB] hover:border-[#9B7BDF]"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => onActiveChange((activeIndex + 1) % items.length)}
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#E5E7EB] hover:border-[#9B7BDF]"
            >
              Next
            </button>
            <button
              type="button"
              onClick={() => onSelect(currentCert)}
              className="rounded-lg border border-[#9B7BDF]/60 bg-[#9B7BDF]/20 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#9B7BDF]/30"
            >
              Inspect PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OglWebGLCircularStage;
