import React, { useMemo, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  ASSET_PATHS,
  CERTIFICATES_DATA,
  NAVIGATION_ITEMS,
  PROJECTS_DATA,
} from '../../data/portfolioData';
import { useExperience } from '../../context/ExperienceContext';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    scrollToSection,
    setSelectedProject,
    setLightboxCert,
    setGraphicsPanelOpen,
  } = useExperience();
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [
      ...NAVIGATION_ITEMS.map((nav) => ({
        id: `nav-${nav.id}`,
        group: 'Sections',
        label: `${nav.index} · ${nav.label}`,
        action: () => scrollToSection(nav.id),
      })),
      ...PROJECTS_DATA.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: `Project ${p.number} · ${p.title}`,
        action: () => setSelectedProject(p),
      })),
      ...CERTIFICATES_DATA.slice(0, 5).map((c) => ({
        id: `cert-${c.id}`,
        group: 'Credentials',
        label: `${c.title} (${c.issuer})`,
        action: () => setLightboxCert(c),
      })),
      {
        id: 'act-graphics',
        group: 'Controls',
        label: 'Open Graphics Quality Settings',
        action: () => setGraphicsPanelOpen(true),
      },
      {
        id: 'act-resume',
        group: 'Controls',
        label: 'Download Resume PDF',
        action: () => {
          const a = document.createElement('a');
          a.href = ASSET_PATHS.resumePdf;
          a.download = 'Mohammed_Shahid_A_Resume.pdf';
          a.click();
        },
      },
    ];
    if (!q) return list;
    return list.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [query, scrollToSection, setSelectedProject, setLightboxCert, setGraphicsPanelOpen]);

  if (!commandPaletteOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/75 p-4 pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0A0A0C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#9B7BDF]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or certificate..."
            aria-label="Search sections, projects, and certificates"
            className="w-full bg-transparent text-sm text-white placeholder-[#8E94A0] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(false)}
            aria-label="Close command palette"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#C4C8D0] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="p-6 text-center text-sm text-[#8E94A0]">No matching destinations.</p>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.action();
                  setCommandPaletteOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-[#E5E7EB] transition-colors hover:bg-white/10 hover:text-white"
              >
                <div className="min-w-0">
                  <span className="mr-3 font-mono-label text-[11px] text-[#9B7BDF]">
                    {item.group}
                  </span>
                  <span className="truncate">{item.label}</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8E94A0]" aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
