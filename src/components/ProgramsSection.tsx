import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACADEMIC_PROGRAMS, type ProgramDivision } from '../data/schoolContent';
import { SafeImage } from './SafeImage';

type FilterValue = 'All' | ProgramDivision;

interface ProgramsSectionProps {
  onSelectProgramForInquiry: (gradeLabel: string) => void;
}

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'All', label: 'All Divisions' },
  { value: 'Kindergarten', label: 'Kindergarten' },
  { value: 'Elementary', label: 'Elementary (Grades 1–6)' },
];

export function ProgramsSection({ onSelectProgramForInquiry }: ProgramsSectionProps) {
  const [selectedDivision, setSelectedDivision] = useState<FilterValue>('All');

  const visiblePrograms =
    selectedDivision === 'All'
      ? ACADEMIC_PROGRAMS
      : ACADEMIC_PROGRAMS.filter((p) => p.division === selectedDivision);

  return (
    <section
      id="programs"
      className="py-20 lg:py-28 bg-[#FAF7F1] border-b border-[#DCD4E4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header + segmented filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCD4E4]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#8F6B0B] mb-3">
              01. Academic Curriculum
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2566] tracking-tight text-balance">
              Kindergarten and Elementary programs built for lasting fluency.
            </h2>
            <p className="mt-4 text-base text-[#5B5463] leading-relaxed max-w-[62ch]">
              Our instruction follows Department of Education competencies strengthened by
              intentional reading mastery, disciplined arithmetic, and daily Christian character
              formation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter academic programs by division"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2ECE1] border border-[#DCD4E4] self-start lg:self-end rounded-sm"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedDivision === option.value;
              return (
                <button
                  key={option.value}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedDivision(option.value)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B88D14] ${
                    active
                      ? 'bg-[#5B3C91] text-[#FAF7F1]'
                      : 'text-[#5B5463] hover:text-[#3D2566]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating editorial program rows */}
        <div className="divide-y divide-[#DCD4E4]">
          {visiblePrograms.map((program, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={program.id}
                className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border border-[#DCD4E4] bg-[#F2ECE1]">
                    <SafeImage
                      src={program.image}
                      alt={program.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={program.gradeLabel}
                    />
                  </div>
                  <p className="mt-2.5 text-xs font-serif italic text-[#5B5463]">
                    {program.caption}
                  </p>
                </div>

                <div
                  className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5B5463] tabular-nums">
                    <span className="text-[#8F6B0B]">{program.division}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.gradeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.ageRange}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#3D2566] text-balance">
                    {program.title}
                  </h3>

                  <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#3E3947] max-w-[64ch]">
                    {program.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#DCD4E4] grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-[#3D2566] mb-2.5">
                        Core Areas of Study
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#3E3947]">
                        {program.coreSubjects.map((subject) => (
                          <li key={subject} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1 h-1 rounded-full bg-[#B88D14] shrink-0"
                            />
                            <span>{subject}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-4">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wide text-[#3D2566] mb-1.5">
                          Schedule Window
                        </h4>
                        <p className="text-sm text-[#5B5463] tabular-nums">
                          {program.schedule}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold tracking-wide text-[#3D2566] mb-1.5">
                          Character Emphasis
                        </h4>
                        <p className="text-sm text-[#5B5463] leading-relaxed">
                          {program.formationFocus}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectProgramForInquiry(program.gradeLabel)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#5B3C91] border-b border-[#B88D14] pb-0.5 hover:text-[#8F6B0B] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Inquire for {program.gradeLabel}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
