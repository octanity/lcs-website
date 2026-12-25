import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  FACULTY_DIRECTORY,
  type FacultyDepartment,
} from '../data/schoolContent';

const DEPARTMENTS: FacultyDepartment[] = [
  'All',
  'Leadership',
  'Kindergarten',
  'Primary',
  'Intermediate',
  'Support',
];

export function FacultySection() {
  const [department, setDepartment] = useState<FacultyDepartment>('All');
  const [query, setQuery] = useState('');

  const filteredFaculty = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACULTY_DIRECTORY.filter((member) => {
      const matchesDept = department === 'All' || member.department === department;
      const matchesQuery =
        q.length === 0 ||
        member.name.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q) ||
        member.credentials.toLowerCase().includes(q) ||
        member.focus.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [department, query]);

  return (
    <section
      id="faculty"
      className="py-20 lg:py-28 bg-[#F2ECE1] border-b border-[#DCD4E4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCD4E4]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#8F6B0B] mb-3">
              04. Leadership & Faculty
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D2566] tracking-tight text-balance">
              Attentive educators dedicated to every pupil.
            </h2>
            <p className="mt-4 text-base text-[#5B5463] leading-relaxed">
              Verified school leadership is shown alongside clearly marked faculty
              directory templates so you can insert your current roster inside the
              centralized content file.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="faculty-search" className="sr-only">
              Search faculty by name, role, or department
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#5B5463] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="faculty-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or subject area..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#DCD4E4] text-[#1F1B24] placeholder:text-[#766E7F] rounded-sm focus-visible:outline-2 focus-visible:outline-[#B88D14]"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5B5463] hover:text-[#3D2566] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Department filter controls */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter faculty by department"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F1] border border-[#DCD4E4] rounded-sm"
          >
            {DEPARTMENTS.map((dept) => {
              const active = department === dept;
              return (
                <button
                  key={dept}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setDepartment(dept)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap rounded-sm cursor-pointer ${
                    active
                      ? 'bg-[#5B3C91] text-[#FAF7F1]'
                      : 'text-[#5B5463] hover:text-[#3D2566]'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#5B5463] tabular-nums">
            Showing {filteredFaculty.length} of {FACULTY_DIRECTORY.length} directory entries
          </p>
        </div>

        {/* Faculty grid */}
        {filteredFaculty.length === 0 ? (
          <div className="py-16 text-center border border-[#DCD4E4] bg-[#FAF7F1]">
            <p className="font-display text-xl text-[#3D2566]">
              No matching faculty entries found.
            </p>
            <p className="mt-2 text-sm text-[#5B5463]">
              Try adjusting your search term or selecting a different department.
            </p>
            <button
              type="button"
              onClick={() => {
                setDepartment('All');
                setQuery('');
              }}
              className="mt-5 px-4 py-2 text-xs font-medium bg-[#5B3C91] text-[#FAF7F1] hover:bg-[#4A2F79] transition-colors rounded-sm cursor-pointer"
            >
              Reset Directory Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-2">
            {filteredFaculty.map((member) => (
              <article
                key={member.id}
                className="pt-6 border-t border-[#DCD4E4] flex flex-col"
              >
                <div className="flex items-start gap-4">
                  <div
                    aria-hidden="true"
                    className={`w-12 h-12 shrink-0 flex items-center justify-center font-display text-base font-semibold tracking-wide border ${
                      member.verified
                        ? 'bg-[#5B3C91] text-[#F3D97E] border-[#5B3C91]'
                        : 'bg-[#FAF7F1] text-[#3D2566] border-[#DCD4E4]'
                    }`}
                  >
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[#3D2566] leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-sm text-[#8F6B0B] font-medium mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-[#5B5463]">
                  {member.department}
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  {member.credentials}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#3E3947]">
                  {member.focus}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
