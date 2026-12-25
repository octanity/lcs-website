import { ExternalLink } from 'lucide-react';
import { MEDIA_ASSETS, SCHOOL_PROFILE } from '../data/schoolContent';
import { SafeImage } from './SafeImage';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2E1B4E] text-[#FAF7F1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
        {/* Closing Scripture verse */}
        <div className="pb-10 mb-12 border-b border-[#FAF7F1]/15 text-center">
          <blockquote className="font-display italic text-lg sm:text-xl text-[#FAF7F1] max-w-2xl mx-auto leading-relaxed">
            {SCHOOL_PROFILE.verse}
          </blockquote>
          <p className="mt-2 text-xs tracking-wider text-[#F3D97E]">
            — {SCHOOL_PROFILE.verseReference}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF7F1]/15">
          {/* School identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 rounded-full bg-white p-0.5 overflow-hidden">
                <SafeImage
                  src={MEDIA_ASSETS.logo}
                  alt="Official Lahug Christian School 1980 seal"
                  className="w-full h-full object-contain rounded-full"
                  fallbackTitle="LCS"
                />
              </div>
              <div>
                <p className="font-display text-xl font-semibold tracking-tight text-[#FAF7F1]">
                  {SCHOOL_PROFILE.name}
                </p>
                <p className="text-xs text-[#F3D97E] mt-0.5">
                  Est. {SCHOOL_PROFILE.established} · {SCHOOL_PROFILE.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#FAF7F1]/80 max-w-md">
              {SCHOOL_PROFILE.mission}
            </p>
            <p className="mt-3 text-xs text-[#FAF7F1]/70">
              {SCHOOL_PROFILE.address}
            </p>
          </div>

          {/* Navigation mirror */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#F3D97E] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF7F1]/80">
              <li>
                <a href="#programs" className="hover:text-[#FAF7F1] transition-colors">
                  Academic Programs
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-[#FAF7F1] transition-colors">
                  Admissions & Checklist
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-[#FAF7F1] transition-colors">
                  Student Resources
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-[#FAF7F1] transition-colors">
                  News & Updates
                </a>
              </li>
              <li>
                <a href="#support" className="hover:text-[#FAF7F1] transition-colors">
                  Support Our Mission
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FAF7F1] transition-colors">
                  History & Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Facebook */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#F3D97E] mb-4">
              Connect With Us
            </p>
            <ul className="space-y-2.5 text-sm text-[#FAF7F1]/80 tabular-nums">
              <li>
                <a
                  href={`tel:${SCHOOL_PROFILE.landline.replace(/[^0-9+]/g, '')}`}
                  className="hover:text-[#FAF7F1] transition-colors"
                >
                  {SCHOOL_PROFILE.landline}
                </a>
                <span aria-hidden="true" className="mx-2 text-[#FAF7F1]/40">
                  ·
                </span>
                <span>{SCHOOL_PROFILE.officeHours}</span>
              </li>
              <li className="break-all">
                <a
                  href={`mailto:${SCHOOL_PROFILE.email}`}
                  className="hover:text-[#FAF7F1] underline underline-offset-4 decoration-[#F3D97E]/60 transition-colors"
                >
                  {SCHOOL_PROFILE.email}
                </a>
              </li>
              {SCHOOL_PROFILE.facebookLinks.map((fb) => (
                <li key={fb.url}>
                  <a
                    href={fb.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FAF7F1] transition-colors"
                  >
                    {fb.label}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FAF7F1]/65">
          <p className="tabular-nums">
            © {year} {SCHOOL_PROFILE.legalName}. All rights reserved.
          </p>
          <p>
            Administrator: {SCHOOL_PROFILE.administrator}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            {SCHOOL_PROFILE.recognition}
          </p>
        </div>
      </div>
    </footer>
  );
}
