/**
 * Centralized editable content store for Lahug Christian School.
 *
 * All core facts, contacts, Est. 1980 branding, Student Resources,
 * 2026 news items, Facebook links, and GCash mission-support details
 * were migrated directly from https://lahugchristianschool.octanity.net/
 * and verified public DepEd/directory records.
 *
 * HOW TO UPDATE:
 * 1. Edit the values below (replace items marked [Editable] as needed).
 * 2. Commit and push to `main` on GitHub.
 * 3. GitHub Actions automatically builds `dist/` and deploys to Hostinger via FTPS/FTP.
 */

export const MEDIA_ASSETS = {
  logo: '/logo.png',
  gcashQr: '/qrcode.png',
  heroCampus: '/src/assets/images/hero_campus_courtyard_1798204596193.jpg',
  kindergartenRoom: '/src/assets/images/kindergarten_classroom_1798204596420.jpg',
  libraryRoom: '/src/assets/images/elementary_library_1798204596117.jpg',
  scienceRoom: '/src/assets/images/science_discovery_1798204592870.jpg',
  chapelHall: '/src/assets/images/chapel_music_hall_1798204597065.jpg',
} as const;

export const SCHOOL_PROFILE = {
  name: 'Lahug Christian School',
  legalName: 'Lahug Christian School Inc.',
  established: '1980',
  establishedLabel: 'Established 1980',
  tagline: 'Excellence in Education, Grounded in Faith',
  heroSubtitle:
    'Nurturing the minds and spirits of Cebu’s future leaders since 1980 through quality Christian Kindergarten and Elementary education in the heart of Lahug, Cebu City.',
  mission:
    'To provide quality Christian education that develops students academically, spiritually, and morally.',
  verse:
    '“Train up a child in the way he should go: and when he is old, he will not depart from it.”',
  verseReference: 'Proverbs 22:6',
  schoolYear: 'SY 2026–2027',
  address: '448 Gorordo Avenue, Lahug, Cebu City, 6000 Cebu, Philippines',
  shortAddress: '448 Gorordo Ave, Lahug, Cebu City',
  recognition: 'DepEd Recognized · Est. 1980',
  administrator: 'Teresita Vano',
  officeHours: 'Mon – Fri · 8:00 AM – 5:00 PM',
  landline: '(032) 233-9593',
  mobileNumbers: ['09275844520', '09435568686'],
  email: 'lcs1980@ymail.com',
  website: 'https://lahugchristianschool.octanity.net/',
  facebookLinks: [
    {
      label: 'Lahug Christian School (Main Page)',
      url: 'https://facebook.com/LahugChristianSchool',
    },
    {
      label: 'The Amazing LCS Official',
      url: 'https://www.facebook.com/theamazingLCS.official',
    },
  ],
  /**
   * Optional Formspree / Web3Forms / Hostinger PHP endpoint for live inquiry emails.
   * Leave empty string ('') to use the validated confirmation receipt + mailto fallback.
   * Example: 'https://formspree.io/f/your-form-id'
   */
  inquiryFormEndpoint: '',
} as const;

export const INSTITUTIONAL_METRICS = [
  { label: 'Established', value: 'Since 1980', detail: 'Lahug, Cebu City 6000' },
  { label: 'Divisions Offered', value: 'K – Grade 6', detail: 'Early Childhood & Elementary' },
  { label: 'Direct Telephone', value: '(032) 233-9593', detail: 'Mon – Fri · 8:00 AM – 5:00 PM' },
  { label: 'Admissions Email', value: 'lcs1980@ymail.com', detail: 'Inquiries & acknowledgments' },
] as const;

export type ProgramDivision = 'Kindergarten' | 'Elementary';

export interface AcademicProgram {
  id: string;
  division: ProgramDivision;
  gradeLabel: string;
  title: string;
  ageRange: string;
  schedule: string;
  summary: string;
  coreSubjects: string[];
  formationFocus: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'kinder-foundation',
    division: 'Kindergarten',
    gradeLabel: 'Kindergarten',
    title: 'Early Childhood Readiness & Discovery',
    ageRange: 'Ages 4 – 6',
    schedule: 'Morning & Afternoon Sessions · 3 Hours Daily',
    summary:
      'A gentle, structured bridge from home to school emphasizing phonics readiness, number sense, creative expression, motor coordination, and joyful Bible storytelling in attentive classes.',
    coreSubjects: [
      'Early Literacy & Phonics',
      'Counting & Sensory Math',
      'Christian Values & Stories',
      'Music, Movement & Art',
      'Self-Care & Social Habits',
    ],
    formationFocus: 'Cultivating reverence, kindness, listening habits, and curiosity.',
    image: MEDIA_ASSETS.kindergartenRoom,
    imageAlt: 'Sunlit kindergarten classroom with wooden tables, bookshelves, and indoor plants',
    caption: 'Fig. 1 — Early Childhood learning environment designed for calm focus.',
  },
  {
    id: 'primary-grades',
    division: 'Elementary',
    gradeLabel: 'Grades 1 – 3',
    title: 'Primary Foundations in Reading & Numeracy',
    ageRange: 'Ages 6 – 9',
    schedule: 'Monday – Friday · 7:45 AM – 2:30 PM',
    summary:
      'Building fluent reading comprehension, neat penmanship, foundational arithmetic, and clear expression in English, Filipino, and Mother Tongue alongside guided weekly chapel gatherings.',
    coreSubjects: [
      'English Reading & Writing',
      'Mathematics Fundamentals',
      'Filipino & Mother Tongue',
      'Christian Living Education',
      'Araling Panlipunan & MAPEH',
    ],
    formationFocus: 'Instilling honesty, respectful speech, and steady study routines.',
    image: MEDIA_ASSETS.libraryRoom,
    imageAlt: 'Classic walnut reading tables and floor-to-ceiling bookshelves in the elementary library',
    caption: 'Fig. 2 — Dedicated reading room supporting independent literacy habits.',
  },
  {
    id: 'intermediate-grades',
    division: 'Elementary',
    gradeLabel: 'Grades 4 – 6',
    title: 'Intermediate Scholarship & Stewardship',
    ageRange: 'Ages 9 – 12',
    schedule: 'Monday – Friday · 7:45 AM – 3:15 PM',
    summary:
      'Preparing upper-elementary learners for Junior High School through analytical mathematics, hands-on science observation, structured essay writing, computer literacy, and servant leadership.',
    coreSubjects: [
      'Literature & Composition',
      'Applied Mathematics',
      'Science & Discovery Lab',
      'IT & Computer Literacy',
      'Bible Study, EPP & MAPEH',
    ],
    formationFocus: 'Strengthening integrity, accountability, and readiness for secondary school.',
    image: MEDIA_ASSETS.scienceRoom,
    imageAlt: 'Elementary science workbench with brass microscope, globe, and botanical specimens',
    caption: 'Fig. 3 — Hands-on science and observation room for upper elementary grades.',
  },
];

export interface AdmissionsStep {
  number: string;
  title: string;
  timeline: string;
  description: string;
}

export const ADMISSIONS_STEPS: AdmissionsStep[] = [
  {
    number: '01',
    title: 'Submit Inquiry & Schedule Visit',
    timeline: 'Step 1 · 10 Minutes',
    description:
      'Complete the parent inquiry form below or call (032) 233-9593 to confirm slot availability for your child’s grade level.',
  },
  {
    number: '02',
    title: 'Campus Tour & Readiness Conversation',
    timeline: 'Step 2 · Scheduled Weekday',
    description:
      'Meet school leadership, tour classrooms and the library, and participate in an informal grade-readiness conversation for incoming Kindergarten and transfer learners.',
  },
  {
    number: '03',
    title: 'Submit Documentary Requirements',
    timeline: 'Step 3 · Checklist Below',
    description:
      'Present the required PSA birth certificate, report card, and health/good moral clearances so the registrar can finalize learner records under DepEd guidelines.',
  },
  {
    number: '04',
    title: 'Confirm Enrollment & Orientation',
    timeline: 'Step 4 · Opening Week',
    description:
      'Complete fee assessment and section assignment, receive the school calendar and uniform guide, and attend the annual parent-student orientation before classes begin.',
  },
];

export interface ChecklistItem {
  id: string;
  label: string;
  appliesTo: 'All Applicants' | 'Transferees' | 'Kindergarten';
  note: string;
}

export const ADMISSIONS_CHECKLIST: ChecklistItem[] = [
  {
    id: 'psa-birth',
    label: 'PSA-authenticated Birth Certificate (photocopy + original for verification)',
    appliesTo: 'All Applicants',
    note: 'Required for DepEd Learner Reference Number verification.',
  },
  {
    id: 'id-photos',
    label: 'Two (2) recent 2x2 ID photographs on plain white background',
    appliesTo: 'All Applicants',
    note: 'Write learner’s full name softly on the back.',
  },
  {
    id: 'parent-interview',
    label: 'Completed Student Information & Family Covenant Form',
    appliesTo: 'All Applicants',
    note: 'Provided at the Registrar’s Office during your campus visit.',
  },
  {
    id: 'health-record',
    label: 'Medical / Immunization Clearance Summary',
    appliesTo: 'Kindergarten',
    note: 'Helps teachers support allergies, nutrition, and safety needs.',
  },
  {
    id: 'report-card',
    label: 'Original Report Card (SF9 / Form 138) from previous school',
    appliesTo: 'Transferees',
    note: 'Must show passing marks and complete grading periods.',
  },
  {
    id: 'good-moral',
    label: 'Certificate of Good Moral Character from prior institution',
    appliesTo: 'Transferees',
    note: 'Dated within the current or immediately preceding school year.',
  },
  {
    id: 'esc-transfer',
    label: 'Learner Reference Number (LRN) & SF10 transfer request slip',
    appliesTo: 'Transferees',
    note: 'School registrar will coordinate official record transfer.',
  },
];

export interface StudentResource {
  id: string;
  title: string;
  category: string;
  summary: string;
  actionLabel: string;
  /** Optional external URL — when empty, clicking opens the guided access modal */
  url?: string;
  accessInstructions: string[];
  contactNote: string;
}

export const STUDENT_RESOURCES: StudentResource[] = [
  {
    id: 'digital-library',
    title: 'Digital Library',
    category: 'Research & Reading',
    summary:
      'Access e-books, research materials, and academic journals curated to support classroom reading and assignments.',
    actionLabel: 'Access Portal',
    accessInstructions: [
      'Digital reading lists and approved grade-level materials are shared through each homeroom adviser at the start of the quarter.',
      'To request access to archived research folders or recommend a student title, email the school office with your child’s grade level and section.',
      'Once your online library URL is ready, paste it into the `url` field for Digital Library in `src/data/schoolContent.ts`.',
    ],
    contactNote: 'Request reading access via lcs1980@ymail.com or (032) 233-9593.',
  },
  {
    id: 'e-learning-hub',
    title: 'E-Learning Hub',
    category: 'Modules & Grades',
    summary:
      'Login to view learning modules, submit assignments, and track quarterly academic updates with teachers.',
    actionLabel: 'Student Login',
    accessInstructions: [
      'Enrolled families receive active student portal credentials or class group links during Parent Orientation.',
      'If your child needs a password reset or updated class code, reach out to the school registrar during weekday office hours (8:00 AM – 5:00 PM).',
      'To link this button directly to your LMS or portal, update the `url` property in `src/data/schoolContent.ts`.',
    ],
    contactNote: 'Need login assistance? Email lcs1980@ymail.com.',
  },
  {
    id: 'school-calendar',
    title: 'School Calendar',
    category: 'Schedules & Events',
    summary:
      'Stay updated with quarterly exam schedules, holidays, chapel celebrations, and key family events.',
    actionLabel: 'View Calendar',
    accessInstructions: [
      'July 04, 2026 — Annual Foundation Day Celebration (week of activities, worship, and community service).',
      'June 20, 2026 — New Computer Lab Inauguration (30 new student workstations funded by generous alumni).',
      'June 10, 2026 — Faculty Development Workshop (teacher training on modern pedagogical strategies).',
      'Printed academic calendars are issued at the Registrar’s Office and posted on both official Facebook pages.',
    ],
    contactNote: 'Confirm event schedules at (032) 233-9593.',
  },
  {
    id: 'guidance-support',
    title: 'Guidance & Support',
    category: 'Student Well-Being',
    summary:
      'Counseling services, pastoral encouragement, and peer support dedicated to student well-being and growth.',
    actionLabel: 'Get Help',
    accessInstructions: [
      'Parents and guardians may schedule a private consultation with the student’s adviser or guidance representative Monday through Friday, 8:00 AM – 5:00 PM.',
      'All academic, behavioral, and pastoral inquiries are handled with confidentiality, compassion, and care.',
      'Call our office landline or mobile numbers directly for urgent student support needs.',
    ],
    contactNote: 'Direct line: (032) 233-9593 · Mobile: 09275844520 / 09435568686.',
  },
];

export type FacultyDepartment =
  | 'All'
  | 'Leadership'
  | 'Kindergarten'
  | 'Primary'
  | 'Intermediate'
  | 'Support';

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  department: Exclude<FacultyDepartment, 'All'>;
  initials: string;
  credentials: string;
  focus: string;
  verified?: boolean;
}

export const FACULTY_DIRECTORY: FacultyMember[] = [
  {
    id: 'teresita-vano',
    name: 'Teresita Vano',
    role: 'School Administrator',
    department: 'Leadership',
    initials: 'TV',
    credentials: 'Educational Leadership & Administration',
    focus:
      'Oversees institutional direction, DepEd compliance, academic stewardship, and parent-school partnership at Lahug Christian School.',
    verified: true,
  },
  {
    id: 'sample-academic-coord',
    name: 'Academic Coordinator',
    role: 'Curriculum & Instruction Head [Editable]',
    department: 'Leadership',
    initials: 'AC',
    credentials: 'MAEd Elementary Education',
    focus:
      'Guides K–6 lesson alignment, teacher mentoring, literacy assessment, and periodic curriculum review with DepEd standards.',
  },
  {
    id: 'sample-kinder-lead',
    name: 'Kindergarten Lead Teacher',
    role: 'Early Childhood Adviser [Editable]',
    department: 'Kindergarten',
    initials: 'KL',
    credentials: 'BEEd Early Childhood Education',
    focus:
      'Leads phonics readiness, sensory numeracy, structured play routines, and daily Bible stories for incoming young learners.',
  },
  {
    id: 'sample-kinder-assoc',
    name: 'Early Childhood Associate',
    role: 'Kindergarten Support Teacher [Editable]',
    department: 'Kindergarten',
    initials: 'EA',
    credentials: 'Child Development & Care',
    focus:
      'Supports individualized learning stations, student safety transitions, and parent daily communication updates.',
  },
  {
    id: 'sample-grade-1-2',
    name: 'Primary Grades Faculty',
    role: 'Grades 1 – 2 Adviser [Editable]',
    department: 'Primary',
    initials: 'PG',
    credentials: 'BEEd General Education · LPT',
    focus:
      'Fosters fluent reading, neat cursive and print penmanship, arithmetic confidence, and respectful classroom fellowship.',
  },
  {
    id: 'sample-grade-3',
    name: 'Grade 3 Homeroom Teacher',
    role: 'Primary Literacy & Math [Editable]',
    department: 'Primary',
    initials: 'G3',
    credentials: 'BEEd General Education · LPT',
    focus:
      'Bridges early elementary fluency into independent comprehension, multiplication mastery, and written summaries.',
  },
  {
    id: 'sample-grade-4-6-sci',
    name: 'Intermediate Science & Math',
    role: 'Grades 4 – 6 Subject Lead [Editable]',
    department: 'Intermediate',
    initials: 'SM',
    credentials: 'BSEd Science / Mathematics · LPT',
    focus:
      'Mentors upper-elementary students through problem solving, lab observation journals, and IT computer literacy.',
  },
  {
    id: 'sample-grade-4-6-eng',
    name: 'English & Values Adviser',
    role: 'Grade 6 Homeroom Teacher [Editable]',
    department: 'Intermediate',
    initials: 'EV',
    credentials: 'BEEd English & Christian Ed · LPT',
    focus:
      'Prepares graduating pupils for Junior High School writing, public speaking, and faithful servant leadership.',
  },
  {
    id: 'sample-registrar',
    name: 'School Registrar',
    role: 'Admissions & Records [Editable]',
    department: 'Support',
    initials: 'SR',
    credentials: 'Records & Student Services',
    focus:
      'Assists families with enrollment requirements, DepEd LIS verification, transfer clearances, and official school certificates.',
  },
];

export type NewsCategory = 'All' | 'Event' | 'Announcement' | 'Academic' | 'Community';

export interface NewsItem {
  id: string;
  title: string;
  category: Exclude<NewsCategory, 'All'>;
  date: string;
  readTime: string;
  featured?: boolean;
  summary: string;
  body: string[];
  image?: string;
  imageAlt?: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'foundation-day-2026',
    title: 'Annual Foundation Day Celebration',
    category: 'Event',
    date: 'July 04, 2026',
    readTime: '2 min read',
    featured: true,
    summary:
      'Join us as we celebrate our school’s anniversary since 1980 with a week of activities, worship, and community service across campus.',
    body: [
      'Lahug Christian School celebrates another faithful year of nurturing minds and spirits in the heart of Cebu City since its founding in 1980.',
      'Throughout Foundation Week, students, parents, teachers, and alumni gather for thanksgiving worship, classroom showcases, friendly fellowship games, and community outreach reflecting Christ-like service.',
      'Watch our official Facebook pages or contact the school office at (032) 233-9593 for the complete daily schedule of activities.',
    ],
    image: MEDIA_ASSETS.chapelHall,
    imageAlt: 'Sunlit school chapel and music assembly hall ready for Foundation Day worship',
  },
  {
    id: 'computer-lab-2026',
    title: 'New Computer Lab Inauguration',
    category: 'Academic',
    date: 'June 20, 2026',
    readTime: '2 min read',
    summary:
      'Thanks to our generous alumni, we have upgraded our IT facilities with 30 new workstations for students.',
    body: [
      'With deep gratitude to our alumni community, Lahug Christian School has inaugurated an upgraded Computer Laboratory equipped with 30 modern workstations.',
      'The enhanced facility expands hands-on digital literacy, guided research, and keyboarding fluency for elementary learners while maintaining responsible, values-centered stewardship of technology.',
    ],
    image: MEDIA_ASSETS.scienceRoom,
    imageAlt: 'Organized learning room representing upgraded student discovery and IT facilities',
  },
  {
    id: 'faculty-workshop-2026',
    title: 'Faculty Development Workshop',
    category: 'Community',
    date: 'June 10, 2026',
    readTime: '2 min read',
    summary:
      'Our teachers underwent training on modern pedagogical strategies to enhance classroom engagement and student care.',
    body: [
      'Committed to continuous excellence in Christian education, Lahug Christian School faculty participated in a pre-opening development workshop focused on active reading strategies, differentiated instruction, and formative assessment.',
      'These practical refinements help every teacher support diverse learners with clarity, patience, and high academic expectations.',
    ],
    image: MEDIA_ASSETS.libraryRoom,
    imageAlt: 'Warm classic reading room where faculty conduct curriculum preparation',
  },
  {
    id: 'admissions-open-2026',
    title: 'Admissions Open for SY 2026–2027 (Kindergarten & Grades 1–6)',
    category: 'Announcement',
    date: 'April 15, 2026',
    readTime: '2 min read',
    summary:
      'New and returning families are invited to inquire, schedule a weekday campus tour, and prepare documentary requirements.',
    body: [
      'The Registrar’s Office welcomes enrollment inquiries for Kindergarten and Elementary Grades 1–6 for School Year 2026–2027.',
      'Use the interactive Admissions Checklist above to track your PSA birth certificate, ID photos, and transfer documents before visiting Monday to Friday between 8:00 AM and 5:00 PM.',
    ],
  },
];

export const SUPPORT_MISSION = {
  heading: 'Support Our Mission',
  lead:
    'Help us maintain our digital presence and keep our virtual doors open. Your contributions go directly toward domain registration, secure hosting, and website maintenance to keep our community connected.',
  appreciation: 'Any amount will be greatly appreciated!',
  gcashNumber: '0917 620 3908',
  gcashNumberRaw: '09176203908',
  accountName: 'Wilson Gayo',
  portfolioUrl: 'https://wilschoy78.github.io/',
  qrImage: MEDIA_ASSETS.gcashQr,
  whyTitle: 'Why support us?',
  whyIntro:
    'Lahug Christian School started its website with no dedicated funds — this site was created to serve families, students, and alumni on a shoestring budget. Your donations help us:',
  impactPoints: [
    'Keep the website online (domain & hosting)',
    'Improve site security and automated backups',
    'Fund accessibility and performance improvements',
    'Provide digital resources for students and teachers',
  ],
  closingNote:
    'Even small contributions help us grow sustainably and reach more learners in Lahug and beyond. After sending, please send a screenshot to our email for acknowledgment.',
  acknowledgmentEmail: 'lcs1980@ymail.com',
} as const;

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: '1980',
    title: 'Founded in Lahug, Cebu City',
    description:
      'Established along Gorordo Avenue to nurture minds and spirits through quality Christian education rooted in biblical values and community care.',
  },
  {
    year: 'Recognition',
    title: 'DepEd Kindergarten & Elementary Accreditation',
    description:
      'Registered as Lahug Christian School Inc., aligning classroom standards, student record-keeping, and daily instruction with Department of Education benchmarks.',
  },
  {
    year: '2026',
    title: 'Alumni-Backed Campus Growth',
    description:
      'Continuing to invest in learners through our 30-workstation Computer Lab inauguration, ongoing faculty workshops, and community-supported digital resources.',
  },
  {
    year: 'Ongoing',
    title: 'Faithful Stewardship for Future Generations',
    description:
      'Combining nearly five decades of Christian heritage with modern communication, transparent admissions, and lasting parent-school partnership.',
  },
];

export type GalleryCategory = 'All' | 'Campus' | 'Learning' | 'Community';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-courtyard',
    title: 'Morning Courtyard Walkway',
    category: 'Campus',
    image: MEDIA_ASSETS.heroCampus,
    alt: 'Warm golden-hour wide-angle view of the Lahug Christian School courtyard and cream stucco buildings',
    caption: 'Shaded tropical grounds providing a peaceful welcome along Gorordo Avenue.',
  },
  {
    id: 'gal-kinder',
    title: 'Early Childhood Classroom',
    category: 'Learning',
    image: MEDIA_ASSETS.kindergartenRoom,
    alt: 'Sunlit kindergarten room with natural wood tables and bookshelves',
    caption: 'Organized natural-wood spaces tailored for young readers and early discovery.',
  },
  {
    id: 'gal-library',
    title: 'Elementary Reading Room',
    category: 'Learning',
    image: MEDIA_ASSETS.libraryRoom,
    alt: 'Walnut reading tables and floor-to-ceiling shelves inside the elementary library',
    caption: 'Quiet study tables encouraging daily reading fluency and research habits.',
  },
  {
    id: 'gal-science',
    title: 'Science & Discovery Corner',
    category: 'Learning',
    image: MEDIA_ASSETS.scienceRoom,
    alt: 'Natural wood science workbench with brass microscope, globe, and plants',
    caption: 'Hands-on observation tools for Grades 4–6 science exploration.',
  },
  {
    id: 'gal-chapel',
    title: 'Chapel & Music Assembly Hall',
    category: 'Community',
    image: MEDIA_ASSETS.chapelHall,
    alt: 'Peaceful timber-pew chapel and assembly hall lit by arched windows',
    caption: 'Gathering place for Foundation Day worship, devotions, and family orientations.',
  },
  {
    id: 'gal-seal',
    title: 'Official School Seal (Est. 1980)',
    category: 'Campus',
    image: MEDIA_ASSETS.logo,
    alt: 'Official circular Lahug Christian School 1980 Cebu City emblem featuring cross, lamp, and open Bible',
    caption: 'Our official seal since 1980 — symbolizing Christ, guiding light, and Scripture.',
  },
];
