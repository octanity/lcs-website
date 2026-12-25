import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  HeartHandshake,
  Mail,
  X,
} from 'lucide-react';
import {
  SCHOOL_PROFILE,
  STUDENT_RESOURCES,
  type StudentResource,
} from '../data/schoolContent';

function getResourceIcon(id: string) {
  switch (id) {
    case 'digital-library':
      return <BookOpen className="w-5 h-5" aria-hidden="true" />;
    case 'e-learning-hub':
      return <GraduationCap className="w-5 h-5" aria-hidden="true" />;
    case 'school-calendar':
      return <CalendarDays className="w-5 h-5" aria-hidden="true" />;
    default:
      return <HeartHandshake className="w-5 h-5" aria-hidden="true" />;
  }
}

export function StudentResourcesSection() {
  const [activeResource, setActiveResource] = useState<StudentResource | null>(null);

  useEffect(() => {
    if (!activeResource) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveResource(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeResource]);

  const handleOpenResource = (resource: StudentResource) => {
    if (resource.url) {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
      return;
    }
    setActiveResource(resource);
  };

  return (
    <section
      id="resources"
      className="py-20 lg:py-28 bg-[#FAF7F1] border-b border-[#DCD4E4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-12 border-b border-[#DCD4E4]">
          <p className="text-xs font-medium tracking-wider text-[#8F6B0B] mb-3">
            03. Student Resources
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2566] tracking-tight text-balance">
            Academic tools, schedules, and student support in one place.
          </h2>
          <p className="mt-4 text-base text-[#5B5463] leading-relaxed">
            Built to keep learners and parents informed throughout the school year with
            quick access to reading materials, calendar updates, and guidance care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
          {STUDENT_RESOURCES.map((resource) => (
            <article
              key={resource.id}
              className="flex flex-col justify-between bg-white border border-[#DCD4E4] p-6"
            >
              <div>
                <div className="w-10 h-10 flex items-center justify-center bg-[#F4F0F9] text-[#5B3C91] border border-[#DCD4E4]">
                  {getResourceIcon(resource.id)}
                </div>

                <p className="mt-5 text-xs text-[#8F6B0B] font-medium">
                  {resource.category}
                </p>

                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#3D2566]">
                  {resource.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#3E3947]">
                  {resource.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCD4E4]">
                <button
                  type="button"
                  onClick={() => handleOpenResource(resource)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B3C91] hover:text-[#8F6B0B] transition-colors cursor-pointer"
                >
                  {resource.actionLabel}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Resource guided access modal */}
      {activeResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2A1847]/75 backdrop-blur-xs"
          onClick={() => setActiveResource(null)}
        >
          <div
            className="w-full max-w-lg bg-[#FAF7F1] border border-[#DCD4E4] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCD4E4]">
              <div>
                <p className="text-xs font-medium text-[#8F6B0B]">
                  {activeResource.category}
                </p>
                <h3
                  id="resource-modal-title"
                  className="mt-1 font-display text-2xl font-semibold text-[#3D2566]"
                >
                  {activeResource.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close resource details"
                onClick={() => setActiveResource(null)}
                className="p-1.5 text-[#5B5463] hover:text-[#3D2566] hover:bg-[#F2ECE1] rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#3E3947]">
              {activeResource.summary}
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#1F1B24]">
              {activeResource.accessInstructions.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B88D14] shrink-0"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 pt-4 border-t border-[#DCD4E4] text-xs text-[#5B5463]">
              {activeResource.contactNote}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${SCHOOL_PROFILE.email}?subject=${encodeURIComponent(
                  `${activeResource.title} Access Inquiry`
                )}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Email School Office
              </a>
              <button
                type="button"
                onClick={() => setActiveResource(null)}
                className="px-4 py-2 text-xs font-medium border border-[#DCD4E4] text-[#3D2566] hover:bg-[#F2ECE1] transition-colors rounded-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
