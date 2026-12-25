import { ArrowRight } from 'lucide-react';
import {
  INSTITUTIONAL_METRICS,
  MEDIA_ASSETS,
  SCHOOL_PROFILE,
} from '../data/schoolContent';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onInquireClick: () => void;
}

export function HeroSection({ onInquireClick }: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#FAF7F1] border-b border-[#DCD4E4]">
      {/* Two-column editorial marquee hero split */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial statement column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#5B5463] mb-5">
                {SCHOOL_PROFILE.establishedLabel}
                <span aria-hidden="true" className="mx-2 text-[#B88D14]">
                  ·
                </span>
                {SCHOOL_PROFILE.shortAddress}
              </p>

              <h1 className="font-display text-[#3D2566] text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.1] tracking-tight font-semibold text-balance">
                {SCHOOL_PROFILE.tagline}.
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#3E3947] max-w-[54ch]">
                {SCHOOL_PROFILE.heroSubtitle}
              </p>

              <p className="mt-4 text-sm italic font-serif text-[#5B3C91] max-w-[54ch]">
                Mission: {SCHOOL_PROFILE.mission}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onInquireClick}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88D14]"
                >
                  Begin Admissions Inquiry
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#resources"
                  className="inline-flex items-center text-sm font-medium text-[#3D2566] border-b border-[#B88D14] pb-0.5 hover:text-[#8F6B0B] transition-colors whitespace-nowrap shrink-0"
                >
                  Student Resources
                </a>
                <a
                  href="#support"
                  className="inline-flex items-center text-sm font-medium text-[#5B5463] hover:text-[#3D2566] transition-colors whitespace-nowrap shrink-0"
                >
                  Support Our Mission
                </a>
              </div>
            </div>

            {/* Official 1980 school seal attribution */}
            <div className="mt-10 pt-6 border-t border-[#DCD4E4] flex items-center gap-4">
              <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden bg-white border border-[#DCD4E4] p-0.5">
                <SafeImage
                  src={MEDIA_ASSETS.logo}
                  alt="Official Lahug Christian School 1980 seal"
                  loading="eager"
                  className="w-full h-full object-contain rounded-full"
                  fallbackTitle="LCS"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#3D2566]">
                  {SCHOOL_PROFILE.legalName}
                </p>
                <p className="text-xs text-[#5B5463] mt-0.5">
                  {SCHOOL_PROFILE.recognition}
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  Administered by {SCHOOL_PROFILE.administrator}
                </p>
              </div>
            </div>
          </div>

          {/* Right dominant campus focal visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px] overflow-hidden bg-[#3D2566] border border-[#DCD4E4]">
              <SafeImage
                src={MEDIA_ASSETS.heroCampus}
                alt="Golden-hour morning view of the Lahug Christian School courtyard and academic building"
                loading="eager"
                className="w-full h-full object-cover"
                fallbackTitle="Lahug Christian School Campus"
              />
            </div>
            <p className="mt-2.5 text-xs font-serif italic text-[#5B5463]">
              Campus Courtyard — 448 Gorordo Avenue, Lahug, Cebu City
            </p>
          </div>
        </div>
      </div>

      {/* Full-width 4-column royal purple operational utility ribbon */}
      <div className="bg-[#3D2566] text-[#FAF7F1] border-t border-[#2D1A4D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x lg:divide-[#FAF7F1]/15">
            {INSTITUTIONAL_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={idx > 0 ? 'lg:pl-8' : ''}
              >
                <dt className="text-xs tracking-wide text-[#F3D97E]">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-display text-lg sm:text-xl font-medium text-[#FAF7F1] tabular-nums break-words">
                  {metric.value}
                </dd>
                <p className="mt-0.5 text-xs text-[#FAF7F1]/75">
                  {metric.detail}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
