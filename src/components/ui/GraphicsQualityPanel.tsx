import React from 'react';
import { Briefcase, RotateCcw, Sparkles, X } from 'lucide-react';
import { useExperience } from '../../context/ExperienceContext';
import type { GraphicsQuality, ReflectionQuality } from '../../utils/portfolioLogic';

const MODES: Array<{ id: GraphicsQuality; title: string; detail: string }> = [
  {
    id: 'cinematic',
    title: 'Cinematic',
    detail: 'High-detail 3D sculpture, denser dust, high clearcoat, up to 1.75x DPR.',
  },
  {
    id: 'balanced',
    title: 'Balanced',
    detail: 'Optimized 3D geometry, studio reflections, smooth scroll choreography.',
  },
  {
    id: 'performance',
    title: 'Performance',
    detail: 'Streamlined geometry & 1.0x DPR for integrated GPUs & battery life.',
  },
  {
    id: 'minimal',
    title: 'Minimal',
    detail: 'Lightweight obsidian CSS backdrop with active WebGL disabled.',
  },
];

const REFLECTION_MODES: Array<{ id: ReflectionQuality; label: string }> = [
  { id: 'high', label: 'High' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'standard', label: 'Standard' },
];

export const GraphicsQualityPanel: React.FC = () => {
  const {
    graphicsPanelOpen,
    setGraphicsPanelOpen,
    graphics,
    experienceMode,
    setExperienceMode,
    setQuality,
    setAnimationIntensity,
    setParticleDensity,
    setCameraIntensity,
    setReflectionQuality,
    toggleParticles,
    toggleSound,
    toggleReducedMotion,
    resetGraphics,
    replayIntro,
  } = useExperience();

  if (!graphicsPanelOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Experience and graphics control panel"
      onClick={() => setGraphicsPanelOpen(false)}
    >
      <div
        className="my-auto w-full max-w-xl rounded-2xl border border-white/15 bg-[#0A0A0C] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Experience Control Center
            </h2>
            <p className="text-xs text-[#8E94A0]">
              Adjust rendering quality, camera motion, particle density, or switch to Recruiter Mode.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setGraphicsPanelOpen(false)}
            aria-label="Close experience settings"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#C4C8D0] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Experience View Mode: Immersive vs Recruiter */}
          <div>
            <p className="mb-2 text-xs font-medium text-[#C4C8D0]">Portfolio View Mode</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setExperienceMode('immersive')}
                aria-pressed={experienceMode === 'immersive'}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  experienceMode === 'immersive'
                    ? 'border-[#9B7BDF] bg-[#9B7BDF]/15 text-white'
                    : 'border-white/10 bg-[#121216] text-[#C4C8D0] hover:border-white/25'
                }`}
              >
                <Sparkles className="h-4 w-4 shrink-0 text-[#9B7BDF]" aria-hidden="true" />
                <div>
                  <div className="font-semibold">Immersive 3D</div>
                  <div className="text-[11px] text-[#8E94A0]">Full Liquid Chrome dimension</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setExperienceMode('recruiter')}
                aria-pressed={experienceMode === 'recruiter'}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  experienceMode === 'recruiter'
                    ? 'border-[#9B7BDF] bg-[#9B7BDF]/15 text-white'
                    : 'border-white/10 bg-[#121216] text-[#C4C8D0] hover:border-white/25'
                }`}
              >
                <Briefcase className="h-4 w-4 shrink-0 text-[#BDD9F2]" aria-hidden="true" />
                <div>
                  <div className="font-semibold">Recruiter Mode</div>
                  <div className="text-[11px] text-[#8E94A0]">Fast minimal structured view</div>
                </div>
              </button>
            </div>
          </div>

          {/* Rendering Quality Modes */}
          <div>
            <p className="mb-2 text-xs font-medium text-[#C4C8D0]">Graphics Quality</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {MODES.map((m) => {
                const active = graphics.quality === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setQuality(m.id)}
                    aria-pressed={active}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#9B7BDF] bg-[#9B7BDF]/15 text-white'
                        : 'border-white/10 bg-[#121216] text-[#C4C8D0] hover:border-white/25'
                    }`}
                  >
                    <div className="text-sm font-semibold">{m.title}</div>
                    <div className="mt-1 text-[11px] leading-relaxed text-[#8E94A0]">
                      {m.detail}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders: Animation Intensity, Particle Density, Camera Movement */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="anim-intensity" className="text-[11px] font-medium text-[#C4C8D0]">
                  Animation
                </label>
                <span className="font-mono-label text-[11px] text-white tabular-nums">
                  {Math.round(graphics.animationIntensity * 100)}%
                </span>
              </div>
              <input
                id="anim-intensity"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={graphics.animationIntensity}
                onChange={(e) => setAnimationIntensity(parseFloat(e.target.value))}
                className="w-full accent-[#9B7BDF]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="particle-density" className="text-[11px] font-medium text-[#C4C8D0]">
                  Particle Density
                </label>
                <span className="font-mono-label text-[11px] text-white tabular-nums">
                  {Math.round(graphics.particleDensity * 100)}%
                </span>
              </div>
              <input
                id="particle-density"
                type="range"
                min={0.2}
                max={1}
                step={0.1}
                value={graphics.particleDensity}
                onChange={(e) => setParticleDensity(parseFloat(e.target.value))}
                className="w-full accent-[#9B7BDF]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="camera-intensity" className="text-[11px] font-medium text-[#C4C8D0]">
                  Camera Motion
                </label>
                <span className="font-mono-label text-[11px] text-white tabular-nums">
                  {Math.round(graphics.cameraIntensity * 100)}%
                </span>
              </div>
              <input
                id="camera-intensity"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={graphics.cameraIntensity}
                onChange={(e) => setCameraIntensity(parseFloat(e.target.value))}
                className="w-full accent-[#9B7BDF]"
              />
            </div>
          </div>

          {/* Reflection Quality */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#121216] px-4 py-2.5">
            <span className="text-xs font-medium text-[#C4C8D0]">Reflection Quality</span>
            <div className="flex items-center gap-1.5">
              {REFLECTION_MODES.map((rm) => {
                const active = graphics.reflectionQuality === rm.id;
                return (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => setReflectionQuality(rm.id)}
                    aria-pressed={active}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-[#9B7BDF] text-white'
                        : 'text-[#C4C8D0] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {rm.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={toggleParticles}
              aria-pressed={graphics.particlesEnabled}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121216] px-3.5 py-2.5 text-xs font-medium text-white hover:border-white/25"
            >
              <span>Particles</span>
              <span className="font-mono-label text-[#9B7BDF]">
                {graphics.particlesEnabled ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={graphics.soundEnabled}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121216] px-3.5 py-2.5 text-xs font-medium text-white hover:border-white/25"
            >
              <span>Ambient Sound</span>
              <span className="font-mono-label text-[#9B7BDF]">
                {graphics.soundEnabled ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={graphics.reducedMotionOverride}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121216] px-3.5 py-2.5 text-xs font-medium text-white hover:border-white/25"
            >
              <span>Reduced Motion</span>
              <span className="font-mono-label text-[#9B7BDF]">
                {graphics.reducedMotionOverride ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setGraphicsPanelOpen(false);
                replayIntro();
              }}
              className="text-xs text-[#C4C8D0] underline underline-offset-4 hover:text-white"
            >
              Replay Genesis Introduction
            </button>

            <button
              type="button"
              onClick={resetGraphics}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-[#E5E7EB] hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
