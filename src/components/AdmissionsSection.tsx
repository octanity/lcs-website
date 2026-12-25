import { useEffect, useState } from 'react';
import { Check, Printer, RotateCcw } from 'lucide-react';
import { ADMISSIONS_CHECKLIST, ADMISSIONS_STEPS } from '../data/schoolContent';

type ChecklistFilter = 'All' | 'All Applicants' | 'Kindergarten' | 'Transferees';

const STORAGE_KEY = 'lcs_admissions_checklist_v1';

const FILTER_TABS: ChecklistFilter[] = [
  'All',
  'All Applicants',
  'Kindergarten',
  'Transferees',
];

export function AdmissionsSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  const [filter, setFilter] = useState<ChecklistFilter>('All');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const visibleItems =
    filter === 'All'
      ? ADMISSIONS_CHECKLIST
      : ADMISSIONS_CHECKLIST.filter((item) => item.appliesTo === filter);

  const completedCount = checkedIds.length;
  const totalCount = ADMISSIONS_CHECKLIST.length;

  return (
    <section
      id="admissions"
      className="py-20 lg:py-28 bg-[#F2ECE1] border-b border-[#DCD4E4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-12">
          <p className="text-xs font-medium tracking-wider text-[#8F6B0B] mb-3">
            02. Admissions & Enrollment
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2566] tracking-tight text-balance">
            A calm, transparent path to joining our school family.
          </h2>
          <p className="mt-4 text-base text-[#5B5463] leading-relaxed">
            Follow our four-step process below and use the interactive document checklist
            to track requirements before your campus visit. Progress saves automatically in
            your browser.
          </p>
        </div>

        {/* 4-step enrollment timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-[#DCD4E4]">
          {ADMISSIONS_STEPS.map((step) => (
            <div key={step.number} className="flex flex-col">
              <div className="flex items-baseline justify-between pb-3 border-b border-[#5B3C91]/25">
                <span className="font-display text-2xl font-semibold text-[#8F6B0B] tabular-nums">
                  {step.number}
                </span>
                <span className="text-xs text-[#5B5463] tabular-nums">
                  {step.timeline}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#3D2566]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3E3947]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive document checklist */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold text-[#3D2566]">
              Documentary Checklist
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5B5463]">
              Tick off items as you gather them for the Registrar’s Office at 448 Gorordo
              Avenue. Requirements follow standard DepEd basic education documentation.
            </p>

            <div className="mt-6 pt-5 border-t border-[#DCD4E4]">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-[#3D2566]">Preparation Progress</span>
                <span className="font-semibold text-[#8F6B0B] tabular-nums">
                  {completedCount} of {totalCount} ready
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full bg-[#DCD4E4] overflow-hidden">
                <div
                  className="h-full bg-[#5B3C91] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${completedCount / totalCount})` }}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                Print Checklist
              </button>
              <button
                type="button"
                onClick={resetChecklist}
                disabled={completedCount === 0}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B5463] hover:text-[#3D2566] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F1] border border-[#DCD4E4] mb-6 w-fit rounded-sm no-print">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap rounded-sm cursor-pointer ${
                      active
                        ? 'bg-[#5B3C91] text-[#FAF7F1]'
                        : 'text-[#5B5463] hover:text-[#3D2566]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <ul className="bg-[#FAF7F1] border border-[#DCD4E4] divide-y divide-[#DCD4E4]">
              {visibleItems.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <label className="flex items-start gap-4 p-4 sm:p-5 cursor-pointer hover:bg-[#F2ECE1]/50 transition-colors">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(item.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center border transition-colors ${
                          checked
                            ? 'bg-[#5B3C91] border-[#5B3C91] text-[#FAF7F1]'
                            : 'bg-white border-[#B88D14]/75'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span
                          className={`block text-sm sm:text-[15px] font-medium leading-snug ${
                            checked
                              ? 'text-[#5B5463] line-through'
                              : 'text-[#3D2566]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 block text-xs text-[#5B5463]">
                          {item.appliesTo}
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          {item.note}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
