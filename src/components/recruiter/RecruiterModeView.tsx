import React from 'react';
import {
  Award,
  Box,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Sparkles,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import {
  ACHIEVEMENTS_DATA,
  ASSET_PATHS,
  CERTIFICATES_DATA,
  EDUCATION_DATA,
  INTERNSHIPS_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../../data/portfolioData';
import { useExperience } from '../../context/ExperienceContext';
import { getVerifiedStats } from '../../utils/portfolioLogic';
import { SafeImage } from '../ui/SafeImage';

/**
 * RecruiterModeView — High-contrast black, obsidian, platinum & silver fast-scan mode.
 * Shares the exact same single source of truth (`portfolioData.ts`) with zero WebGL overhead.
 */
export const RecruiterModeView: React.FC = () => {
  const { setExperienceMode, setSelectedProject, setLightboxCert } = useExperience();
  const stats = getVerifiedStats();

  return (
    <div className="min-h-screen bg-[#030303] text-[#E5E7EB]">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050507]/95 px-5 py-3.5 backdrop-blur-sm sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-[#121216] font-display text-xs font-bold text-white">
              {PROFILE_DATA.monogram}
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">
                {PROFILE_DATA.fullName}
              </p>
              <p className="font-mono-label text-[11px] text-[#8E94A0]">
                RECRUITER MODE · {PROFILE_DATA.roleShort}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={ASSET_PATHS.resumePdf}
              download="Mohammed_Shahid_A_Resume.pdf"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-[#030303] transition-colors hover:bg-[#E5E7EB] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume PDF
            </a>
            <button
              type="button"
              onClick={() => setExperienceMode('immersive')}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#9B7BDF]/50 bg-[#9B7BDF]/15 px-4 text-xs font-medium text-white transition-colors hover:bg-[#9B7BDF]/25 whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#9B7BDF]" aria-hidden="true" />
              Immersive 3D Mode
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-5 py-10 sm:px-8 sm:py-14">
        {/* Executive Candidate Overview */}
        <section aria-label="Candidate summary" className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8 space-y-4">
            <p className="font-mono-label text-xs tracking-[0.16em] text-[#9B7BDF]">
              {PROFILE_DATA.academicStatus} · {PROFILE_DATA.institution}
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {PROFILE_DATA.fullName}
            </h1>
            <p className="text-base font-medium text-[#BDD9F2]">{PROFILE_DATA.title}</p>
            <p className="max-w-2xl text-sm leading-relaxed text-[#C4C8D0] sm:text-base">
              {PROFILE_DATA.introduction}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
              <a
                href={`mailto:${PROFILE_DATA.contact.email}`}
                className="inline-flex items-center gap-1.5 text-white underline underline-offset-4 hover:text-[#BDD9F2]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE_DATA.contact.email}
              </a>
              <a
                href={PROFILE_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C4C8D0] hover:text-white"
              >
                <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={PROFILE_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#C4C8D0] hover:text-white"
              >
                <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col items-start md:items-end gap-4">
            <div className="w-44 overflow-hidden rounded-2xl border border-white/15 bg-[#0A0A0C]">
              <SafeImage
                src={ASSET_PATHS.portrait}
                fallbackSrc={ASSET_PATHS.portraitFallback}
                alt="Portrait of Mohammed Shahid A"
                fallbackLabel="Portrait of Mohammed Shahid A"
                loading="eager"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <p className="font-mono-label text-[11px] text-[#8E94A0]">
              {stats.projectsCount} Projects · {stats.internshipsCount} Internships ·{' '}
              {stats.certificationsCount} Certifications
            </p>
          </div>
        </section>

        {/* Technical Skills */}
        <section aria-label="Technical capabilities" className="space-y-4">
          <h2 className="font-display text-xl font-bold text-white">Technical Skills</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS_DATA.map((skill) => (
              <div
                key={skill.id}
                className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4"
              >
                <p className="font-mono-label text-[11px] text-[#9B7BDF]">{skill.category}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C4C8D0]">{skill.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Projects */}
        <section aria-label="Selected projects" className="space-y-4">
          <h2 className="font-display text-xl font-bold text-white">Selected Engineering Projects</h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PROJECTS_DATA.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A0A0C] p-5"
              >
                <div className="space-y-2.5">
                  <p className="font-mono-label text-[11px] text-[#9B7BDF]">
                    {proj.number} · {proj.period}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">{proj.title}</h3>
                  <p className="text-xs leading-relaxed text-[#C4C8D0]">{proj.overview}</p>
                  <p className="font-mono-label text-[11px] text-[#BDD9F2]">
                    {proj.technologies.join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className="mt-4 inline-flex items-center gap-1.5 self-start rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-[#9B7BDF]"
                >
                  <Box className="h-3.5 w-3.5 text-[#9B7BDF]" aria-hidden="true" />
                  Inspect Details &amp; 3D
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Internships */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <section aria-label="Education" className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">Education</h2>
            <div className="space-y-3">
              {EDUCATION_DATA.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4 space-y-1"
                >
                  <p className="font-mono-label text-[11px] text-[#9B7BDF]">
                    {edu.period} · {edu.statusOrGrade}
                  </p>
                  <h3 className="font-display text-sm font-semibold text-white">{edu.degree}</h3>
                  <p className="flex items-center gap-1.5 text-xs text-[#C4C8D0]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#BDD9F2]" aria-hidden="true" />
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-label="Internships" className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-white">Industry Internships</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTERNSHIPS_DATA.map((intern) => (
                <div
                  key={intern.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A0A0C] p-4"
                >
                  <div className="space-y-1.5">
                    <p className="font-mono-label text-[11px] text-[#9B7BDF]">
                      {intern.resumePeriod} · {intern.organization}
                    </p>
                    <h3 className="font-display text-sm font-semibold text-white">{intern.role}</h3>
                    <p className="text-xs leading-relaxed text-[#C4C8D0]">{intern.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const found = CERTIFICATES_DATA.find(
                        (c) => c.previewImage === intern.certificateImage
                      );
                      if (found) setLightboxCert(found);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 self-start text-xs font-medium text-[#BDD9F2] hover:text-white"
                  >
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Certificate
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Certifications & Achievements Compact Index */}
        <section aria-label="Certifications and achievements" className="space-y-4 border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-white">
              Verified Certifications &amp; Distinctions
            </h2>
            <span className="font-mono-label text-xs text-[#8E94A0]">
              Click any credential to open full preview &amp; PDF
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES_DATA.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setLightboxCert(cert)}
                className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4 text-left transition-colors hover:border-[#9B7BDF]"
              >
                <p className="font-mono-label text-[11px] text-[#9B7BDF]">
                  {cert.issuer} · {cert.issuedDate}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-white">{cert.title}</p>
              </button>
            ))}
          </div>

          <div className="pt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div
                key={ach.id}
                className="rounded-xl border border-white/10 bg-[#0A0A0C] p-4"
              >
                <p className="font-mono-label text-[11px] text-[#BDD9F2]">
                  {ach.type} · {ach.date}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-white">{ach.title}</p>
                <p className="mt-1 text-xs text-[#C4C8D0]">{ach.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
