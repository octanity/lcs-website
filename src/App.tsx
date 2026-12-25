/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { StudentResourcesSection } from './components/StudentResourcesSection';
import { FacultySection } from './components/FacultySection';
import { NewsSection } from './components/NewsSection';
import { SupportMissionSection } from './components/SupportMissionSection';
import { HistoryGallerySection } from './components/HistoryGallerySection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';

const SECTION_IDS = [
  'programs',
  'admissions',
  'resources',
  'faculty',
  'news',
  'support',
  'gallery',
  'inquire',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [preselectedGrade, setPreselectedGrade] = useState<string>('Kindergarten');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToInquiry = (grade?: string) => {
    if (grade) {
      setPreselectedGrade(grade);
    }
    const target = document.getElementById('inquire');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F1] text-[#1F1B24]">
      <Navbar
        activeSection={activeSection}
        onInquireClick={() => scrollToInquiry()}
      />

      <main className="flex-1">
        <HeroSection onInquireClick={() => scrollToInquiry()} />
        <ProgramsSection
          onSelectProgramForInquiry={(gradeLabel) => scrollToInquiry(gradeLabel)}
        />
        <AdmissionsSection />
        <StudentResourcesSection />
        <FacultySection />
        <NewsSection />
        <SupportMissionSection />
        <HistoryGallerySection />
        <InquirySection preselectedGrade={preselectedGrade} />
      </main>

      <Footer />
    </div>
  );
}
