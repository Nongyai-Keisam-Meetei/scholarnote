export type SubjectCode =
  | 'MA1102'
  | 'EE1101'
  | 'EC1102'
  | 'CS1101'
  | 'ES1101'
  | 'CS LAB'
  | 'EE LAB';

export type SubjectIconName =
  | 'functions'
  | 'bolt'
  | 'cell_tower'
  | 'terminal'
  | 'eco'
  | 'computer'
  | 'memory';

export interface Subject {
  code: SubjectCode;
  name: string;
  shortName: string;
  sidebarLabel: string;
  professor: string;
  icon: SubjectIconName;
  attended: number;
  total: number;
  baseFileCount: number;
  pinned?: boolean;
  tone: 'pale-sky' | 'icy-blue' | 'error';
  barColor: 'secondary' | 'accent' | 'wisteria' | 'icy-blue' | 'error';
}

export interface ScheduleSession {
  id: string;
  time: string;
  timeRange: string;
  subjectCode: SubjectCode;
  title: string;
  location: string;
  instructor: string;
  attended: boolean;
}

export type ResourceCategory = 'notes' | 'slides' | 'books' | 'misc';

export interface ResourceItem {
  id: string;
  subject: SubjectCode;
  category: ResourceCategory;
  badgeLabel: string;
  badgeTone: 'secondary' | 'slides' | 'neutral' | 'youtube' | 'website';
  title: string;
  meta: string;
  updatedLabel: string;
  previewMeta: string;
  previewBody: string;
  formula?: string;
  pageLabel?: string;
  fileName: string;
  hasFullPdf?: boolean;
  externalUrl?: string;
  codeSnippet?: string;
  codeLanguage?: string;
}

export interface RecentFile {
  id: string;
  title: string;
  subject: SubjectCode;
  categoryLabel: string;
  categoryTone: 'secondary' | 'neutral' | 'slides';
  opened: string;
  previewMeta: string;
  previewBody: string;
  fileName: string;
  hasFullPdf?: boolean;
}

export type NoticeCategory = 'exam' | 'deadline' | 'dept';

export interface NoticeItem {
  id: string;
  category: NoticeCategory;
  categoryLabel: string;
  subject: SubjectCode;
  title: string;
  dateLabel: string;
  isUrgent?: boolean;
  body: string;
  postedBy: string;
  actionType: 'exam' | 'pin' | 'rsvp' | 'upload';
  calendarDay?: number;
  calendarChip?: string;
  pinnedToCalendar?: boolean;
  rsvpSaved?: boolean;
}

export interface RadarItem {
  id: string;
  title: string;
  meta: string;
  countdown: string;
  tone: 'error' | 'icy-blue' | 'pale-sky' | 'neutral';
}

export interface CalendarEvent {
  id: string;
  day: number; // Day of December 2026 (1-31)
  title: string;
  chipLabel: string;
  type: 'session' | 'deadline' | 'exam' | 'activity';
  detail: string;
}

export interface ChecklistItem {
  id: string;
  day: number;
  title: string;
  meta: string;
  completed: boolean;
}

export interface UserPreferences {
  attendanceAlerts: boolean;
  uploadNotifications: boolean;
}

export const INITIAL_SUBJECTS: Subject[] = [
  {
    code: 'MA1102',
    name: 'Engineering Mathematics II',
    shortName: 'Eng. Mathematics II',
    sidebarLabel: 'MA1102 · Math II',
    professor: 'Prof. Hannah Cho',
    icon: 'functions',
    attended: 15,
    total: 16,
    baseFileCount: 10,
    pinned: true,
    tone: 'pale-sky',
    barColor: 'secondary',
  },
  {
    code: 'EE1101',
    name: 'Electrical Engineering',
    shortName: 'Electrical Engineering',
    sidebarLabel: 'EE1101 · Electrical',
    professor: 'Prof. Marcus Reid',
    icon: 'bolt',
    attended: 10,
    total: 11,
    baseFileCount: 9,
    pinned: true,
    tone: 'icy-blue',
    barColor: 'accent',
  },
  {
    code: 'EC1102',
    name: 'Electrical Eng. & Comm.',
    shortName: 'Electrical Eng. & Comm.',
    sidebarLabel: 'EC1102 · EE & Comm',
    professor: 'Prof. Nadia Patel',
    icon: 'cell_tower',
    attended: 12,
    total: 14,
    baseFileCount: 7,
    pinned: true,
    tone: 'pale-sky',
    barColor: 'wisteria',
  },
  {
    code: 'CS1101',
    name: 'Introduction to Computing',
    shortName: 'Introduction to Computing',
    sidebarLabel: 'CS1101 · Computing',
    professor: 'Prof. Elena Vance',
    icon: 'terminal',
    attended: 11,
    total: 12,
    baseFileCount: 10,
    pinned: true,
    tone: 'icy-blue',
    barColor: 'secondary',
  },
  {
    code: 'ES1101',
    name: 'Environmental Sustainability',
    shortName: 'Env. Sustainability',
    sidebarLabel: 'ES1101 · Sustainability',
    professor: 'Prof. Aris Thorne',
    icon: 'eco',
    attended: 7,
    total: 9,
    baseFileCount: 5,
    tone: 'error',
    barColor: 'error',
  },
  {
    code: 'CS LAB',
    name: 'CS Lab',
    shortName: 'CS Lab',
    sidebarLabel: 'CS LAB · Practical',
    professor: 'Lab Instructor · Lab 3B',
    icon: 'computer',
    attended: 8,
    total: 8,
    baseFileCount: 6,
    tone: 'pale-sky',
    barColor: 'secondary',
  },
  {
    code: 'EE LAB',
    name: 'EE Lab',
    shortName: 'EE Lab',
    sidebarLabel: 'EE LAB · Circuits',
    professor: 'Lab Session · Circuits 102',
    icon: 'memory',
    attended: 7,
    total: 8,
    baseFileCount: 4,
    tone: 'icy-blue',
    barColor: 'accent',
  },
];

export const INITIAL_SCHEDULE: ScheduleSession[] = [
  {
    id: 'sch-1',
    time: '09:30',
    timeRange: '09:30 – 10:45',
    subjectCode: 'MA1102',
    title: 'Engineering Mathematics II',
    location: 'Euler Hall 210',
    instructor: 'Prof. Hannah Cho',
    attended: true,
  },
  {
    id: 'sch-2',
    time: '11:15',
    timeRange: '11:15 – 12:30',
    subjectCode: 'EE1101',
    title: 'Electrical Engineering',
    location: 'Maxwell Hall 104',
    instructor: 'Prof. Marcus Reid',
    attended: false,
  },
  {
    id: 'sch-3',
    time: '14:00',
    timeRange: '14:00 – 15:15',
    subjectCode: 'CS1101',
    title: 'Introduction to Computing',
    location: 'Turing Hall 302',
    instructor: 'Prof. Elena Vance',
    attended: false,
  },
  {
    id: 'sch-4',
    time: '16:00',
    timeRange: '16:00 – 17:30',
    subjectCode: 'EE LAB',
    title: 'EE Lab',
    location: 'Circuits Lab 102',
    instructor: 'Lab Session',
    attended: false,
  },
];

export const WEEKLY_STUDY_HOURS = [
  { day: 'M', label: 'Monday', hours: 1.6, percent: 45, tone: 'container' as const },
  { day: 'T', label: 'Tuesday', hours: 2.4, percent: 70, tone: 'container' as const },
  { day: 'W', label: 'Wednesday', hours: 3.3, percent: 92, tone: 'secondary' as const },
  { day: 'T', label: 'Thursday', hours: 1.9, percent: 55, tone: 'container' as const },
  { day: 'F', label: 'Friday', hours: 2.2, percent: 64, tone: 'icy' as const },
  { day: 'S', label: 'Saturday', hours: 1.3, percent: 38, tone: 'accent' as const },
  { day: 'S', label: 'Sunday', hours: 1.8, percent: 50, tone: 'secondary' as const },
];

export const INITIAL_RESOURCES: ResourceItem[] = [
  // MA1102
  {
    id: 'res-ma-1',
    subject: 'MA1102',
    category: 'notes',
    badgeLabel: 'Class Notes',
    badgeTone: 'secondary',
    title: 'Week 9: Laplace Transforms & Convolution',
    meta: 'MA1102 · Uploaded by Priya N. · 2.4 MB',
    updatedLabel: 'Updated Dec 5',
    previewMeta: 'MA1102 · Class Notes · Priya N.',
    previewBody:
      'The Laplace transform converts linear differential equations into algebraic equations in s-space. Convolution theorem: L{f * g} = F(s)G(s).',
    formula: "L{f''(t)} = s^2 F(s) - s f(0) - f'(0)",
    pageLabel: 'Page 1 of 6',
    fileName: 'MA1102_Laplace_Notes.pdf',
    hasFullPdf: true,
  },
  {
    id: 'res-ma-2',
    subject: 'MA1102',
    category: 'slides',
    badgeLabel: 'Lecture Slides',
    badgeTone: 'slides',
    title: 'Lecture 14 Slides: Fourier Series & Harmonics',
    meta: 'MA1102 · Prof. Hannah Cho · 4.1 MB',
    updatedLabel: 'Updated Dec 4',
    previewMeta: 'MA1102 · Lecture Slides · Prof. Hannah Cho',
    previewBody:
      'Slide deck covering periodic functions, even/odd symmetry, half-range expansions, and Parseval identity.',
    formula: 'f(x) = a0/2 + Σ [an cos(nπx/L) + bn sin(nπx/L)]',
    pageLabel: 'Slide 1 of 28',
    fileName: 'MA1102_Lecture_14_Fourier.pdf',
  },
  {
    id: 'res-ma-3',
    subject: 'MA1102',
    category: 'books',
    badgeLabel: 'Reference PDF',
    badgeTone: 'neutral',
    title: 'Kreyszig Ch. 6 — Laplace & PDE Applications',
    meta: 'MA1102 · Reference Textbook PDF · 11.8 MB',
    updatedLabel: 'Updated Nov 29',
    previewMeta: 'MA1102 · Reference Book PDF · 38 pages',
    previewBody:
      'Core engineering mathematics reference covering unit step functions, Dirac delta impulses, and coupled ODE systems.',
    formula: 'L{u(t - a) f(t - a)} = e^(-as) F(s)',
    pageLabel: 'Page 1 of 38',
    fileName: 'Kreyszig_Ch6_Laplace.pdf',
  },
  {
    id: 'res-ma-4',
    subject: 'MA1102',
    category: 'misc',
    badgeLabel: 'YouTube',
    badgeTone: 'youtube',
    title: '3Blue1Brown — Differential Equations & Laplace',
    meta: 'MA1102 · YouTube Playlist · 8 videos',
    updatedLabel: 'Added by Maya Lin',
    previewMeta: 'MA1102 · YouTube Lecture Series · 2h 15m total',
    previewBody:
      'Visual intuition for phase space, matrix exponentials, Fourier series, and Laplace transforms.',
    pageLabel: '8 Videos',
    fileName: '3Blue1Brown_Laplace_Playlist.txt',
    externalUrl: 'https://www.youtube.com/@3blue1brown',
  },
  {
    id: 'res-ma-5',
    subject: 'MA1102',
    category: 'misc',
    badgeLabel: 'Website',
    badgeTone: 'website',
    title: "Paul's Online Math Notes — Laplace & PDEs",
    meta: 'MA1102 · Learning Website · Worked Examples',
    updatedLabel: 'Added by Arjun K.',
    previewMeta: 'MA1102 · External Study Website · tutorial.math.lamar.edu',
    previewBody:
      'Step-by-step worked problems for inverse Laplace transforms, Heaviside step functions, and heat equations.',
    pageLabel: 'Reference Site',
    fileName: 'Pauls_Online_Math_Notes.txt',
    externalUrl: 'https://tutorial.math.lamar.edu',
  },
  // EE1101
  {
    id: 'res-ee-1',
    subject: 'EE1101',
    category: 'books',
    badgeLabel: 'Reference PDF',
    badgeTone: 'neutral',
    title: 'Alexander & Sadiku Ch. 4 — Circuit Theorems',
    meta: 'EE1101 · Reference Textbook PDF · 14.2 MB',
    updatedLabel: 'Updated Dec 3',
    previewMeta: 'EE1101 · Reference Book PDF · 28 pages',
    previewBody:
      'Superposition, Thevenin and Norton equivalents, source transformation, and maximum power transfer.',
    formula: 'P_max = V_th^2 / (4 · R_th)',
    pageLabel: 'Page 1 of 28',
    fileName: 'Sadiku_Ch4_Theorems.pdf',
  },
  {
    id: 'res-ee-2',
    subject: 'EE1101',
    category: 'misc',
    badgeLabel: 'YouTube',
    badgeTone: 'youtube',
    title: 'Neso Academy — Circuit Theory & Phasors',
    meta: 'EE1101 · YouTube Playlist · 18 lectures',
    updatedLabel: 'Added by Priya N.',
    previewMeta: 'EE1101 · YouTube Lecture Series · 18 videos',
    previewBody:
      'Nodal analysis, mesh analysis, Thevenin theorems, and AC steady-state phasor diagrams.',
    pageLabel: '18 Videos',
    fileName: 'Neso_Academy_Phasors.txt',
    externalUrl: 'https://www.youtube.com/@nesoacademy',
  },
  // EC1102
  {
    id: 'res-ec-1',
    subject: 'EC1102',
    category: 'notes',
    badgeLabel: 'Class Notes',
    badgeTone: 'secondary',
    title: 'AM / FM Modulation & Signal-to-Noise Summary',
    meta: 'EC1102 · Uploaded by Daniel R. · 1.9 MB',
    updatedLabel: 'Updated Dec 4',
    previewMeta: 'EC1102 · Class Notes · Daniel R.',
    previewBody:
      'Comprehensive exam sheet comparing DSB-SC, envelope detection, Carson bandwidth rule, and pre-emphasis filtering.',
    formula: 'BW_FM ≈ 2 (Δf + f_m)',
    pageLabel: 'Page 1 of 5',
    fileName: 'EC1102_Modulation_Notes.pdf',
  },
  {
    id: 'res-ec-2',
    subject: 'EC1102',
    category: 'slides',
    badgeLabel: 'Lecture Slides',
    badgeTone: 'slides',
    title: 'Lecture 12: Active Op-Amp Butterworth Filters',
    meta: 'EC1102 · Prof. Nadia Patel · 3.6 MB',
    updatedLabel: 'Updated Dec 1',
    previewMeta: 'EC1102 · Lecture Slides · Prof. Nadia Patel',
    previewBody:
      'Frequency response, cutoff roll-off at -20 dB/decade per pole, and Sallen-Key second-order filter topologies.',
    formula: '|H(jω)| = 1 / sqrt(1 + (ω / ω_c)^(2n))',
    pageLabel: 'Slide 1 of 24',
    fileName: 'EC1102_OpAmp_Filters.pdf',
  },
  // CS1101
  {
    id: 'res-cs-1',
    subject: 'CS1101',
    category: 'slides',
    badgeLabel: 'Lecture Slides',
    badgeTone: 'slides',
    title: 'Lecture 13 Slides: Recursion & Dynamic Arrays',
    meta: 'CS1101 · Prof. Elena Vance · 3.2 MB',
    updatedLabel: 'Updated Dec 4',
    previewMeta: 'CS1101 · Prof. Elena Vance · 32 slides',
    previewBody:
      'Call stack activation frames, amortized O(1) doubling strategy, memoization, and base-case verification patterns.',
    formula: 'T(n) = 2T(n/2) + O(n) => O(n log n)',
    pageLabel: 'Slide 1 of 32',
    fileName: 'CS1101_Lecture_13.pdf',
  },
  {
    id: 'res-cs-2',
    subject: 'CS1101',
    category: 'notes',
    badgeLabel: 'Class Notes',
    badgeTone: 'secondary',
    title: 'Pointers, Heap Allocation & Complexity Sheet',
    meta: 'CS1101 · Uploaded by Maya Lin · 1.4 MB',
    updatedLabel: 'Updated Dec 2',
    previewMeta: 'CS1101 · Class Notes · Maya Lin',
    previewBody:
      'Concise guide to stack vs heap lifetimes, valgrind leak checks, and Big-O comparisons for sorting algorithms.',
    pageLabel: 'Page 1 of 4',
    fileName: 'CS1101_Pointers_Complexity.pdf',
  },
  // ES1101
  {
    id: 'res-es-1',
    subject: 'ES1101',
    category: 'notes',
    badgeLabel: 'Class Notes',
    badgeTone: 'secondary',
    title: 'Lifecycle Carbon Assessment Framework (LCA)',
    meta: 'ES1101 · Uploaded by Sofia M. · 2.1 MB',
    updatedLabel: 'Updated Dec 2',
    previewMeta: 'ES1101 · Class Notes · Sofia M.',
    previewBody:
      'Cradle-to-grave emission scopes, ISO 14040 inventory boundaries, and embodied energy tables for the Dec 12 brief.',
    pageLabel: 'Page 1 of 7',
    fileName: 'ES1101_LCA_Framework.pdf',
  },
  {
    id: 'res-es-2',
    subject: 'ES1101',
    category: 'books',
    badgeLabel: 'Reference PDF',
    badgeTone: 'neutral',
    title: 'Renewable Grid Integration — Policy Reader',
    meta: 'ES1101 · Reference Reader PDF · 6.4 MB',
    updatedLabel: 'Updated Nov 27',
    previewMeta: 'ES1101 · Prof. Aris Thorne · 22 pages',
    previewBody:
      'Case studies on utility-scale battery storage, demand response curves, and regional decarbonization targets.',
    pageLabel: 'Page 1 of 22',
    fileName: 'ES1101_Grid_Reader.pdf',
  },
  // CS LAB
  {
    id: 'res-cslab-1',
    subject: 'CS LAB',
    category: 'notes',
    badgeLabel: 'Class Notes',
    badgeTone: 'secondary',
    title: 'Lab 6 Guide: Hash Tables & Collision Probing',
    meta: 'CS LAB · Uploaded by Arjun K. · 1.2 MB',
    updatedLabel: 'Updated Dec 5',
    previewMeta: 'CS LAB · Lab Manual · Lab 3B',
    previewBody:
      'Starter test vectors for linear probing vs separate chaining, plus benchmark script setup for Monday practical.',
    pageLabel: 'Page 1 of 4',
    fileName: 'CSLAB_06_HashTables.pdf',
  },
  {
    id: 'res-cslab-2',
    subject: 'CS LAB',
    category: 'misc',
    badgeLabel: 'Website',
    badgeTone: 'website',
    title: 'VisuAlgo — Interactive Sorting & Hashing',
    meta: 'CS LAB · Interactive Visualizer · Practice Tool',
    updatedLabel: 'Added by Maya Lin',
    previewMeta: 'CS LAB · External Tool · visualgo.net',
    previewBody:
      'Step-by-step animated visualizations for binary heaps, hash probing sequences, and recursive call trees.',
    pageLabel: 'Web App',
    fileName: 'VisuAlgo_Reference.txt',
    externalUrl: 'https://visualgo.net',
  },
  // EE LAB
  {
    id: 'res-eelab-1',
    subject: 'EE LAB',
    category: 'notes',
    badgeLabel: 'Class Notes',
    badgeTone: 'secondary',
    title: 'Lab 4 Bench Dataset: AC Circuits & RLC Resonance',
    meta: 'EE LAB · Uploaded by Prof. Marcus Reid · 3.8 MB',
    updatedLabel: 'Updated Dec 4',
    previewMeta: 'EE LAB · Reference Dataset · Circuits Lab 102',
    previewBody:
      'Oscilloscope CSV captures, phase shift measurements, and expected resonant frequency calculations for Report 4.',
    formula: 'f_0 = 1 / (2π · sqrt(L · C))',
    pageLabel: 'Page 1 of 6',
    fileName: 'EELAB_04_RLC_Dataset.pdf',
  },
  {
    id: 'res-eelab-2',
    subject: 'EE LAB',
    category: 'slides',
    badgeLabel: 'Lecture Slides',
    badgeTone: 'slides',
    title: 'Oscilloscope Bode Plot Calibration Walkthrough',
    meta: 'EE LAB · Lab Safety & Setup · 2.5 MB',
    updatedLabel: 'Updated Nov 30',
    previewMeta: 'EE LAB · Setup Deck · 14 slides',
    previewBody:
      'Probe attenuation settings (10x), trigger coupling, and exporting clean PNG traces for lab report submissions.',
    pageLabel: 'Slide 1 of 14',
    fileName: 'EELAB_Bode_Calibration.pdf',
  },
];

export const INITIAL_RECENT_FILES: RecentFile[] = [
  {
    id: 'rf-1',
    title: 'Week 9: Laplace Transforms & Convolution',
    subject: 'MA1102',
    categoryLabel: 'Class Notes',
    categoryTone: 'secondary',
    opened: 'Today, 08:15',
    previewMeta: 'MA1102 · Class Notes · Uploaded by Priya N.',
    previewBody:
      'Key definitions, lecture diagrams, and annotated examples covering the unilateral Laplace transform, frequency shifting, and the convolution theorem.',
    fileName: 'MA1102_Laplace_Notes.pdf',
    hasFullPdf: true,
  },
  {
    id: 'rf-2',
    title: 'Alexander & Sadiku Ch. 4 — Circuit Theorems',
    subject: 'EE1101',
    categoryLabel: 'Reference PDF',
    categoryTone: 'neutral',
    opened: 'Yesterday, 21:40',
    previewMeta: 'EE1101 · Reference Book PDF · 14.2 MB',
    previewBody:
      'Superposition, Thevenin and Norton equivalents, source transformation, and maximum power transfer with worked end-of-chapter problems.',
    fileName: 'Sadiku_Ch4_Theorems.pdf',
  },
  {
    id: 'rf-3',
    title: 'Lecture 13 Slides: Recursion & Dynamic Arrays',
    subject: 'CS1101',
    categoryLabel: 'Lecture Slides',
    categoryTone: 'slides',
    opened: 'Dec 4, 16:05',
    previewMeta: 'CS1101 · Prof. Elena Vance · 32 slides',
    previewBody:
      'Annotated slide deck covering stack activation frames, recurrence relations, amortized array resizing, and dynamic memory allocation.',
    fileName: 'CS1101_Lecture_13.pdf',
  },
];

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'not-1',
    category: 'exam',
    categoryLabel: 'Final Exam',
    subject: 'MA1102',
    title: 'MA1102 Engineering Mathematics II — Final Exam Details',
    dateLabel: 'Dec 16 · 09:00',
    body: 'Held in Euler Hall Auditorium (Seats A1–A60). Covers Laplace Transforms, Fourier Series, Partial Differential Equations, and Vector Calculus. Non-programmable calculators permitted.',
    postedBy: 'Posted by Prof. Hannah Cho · Dec 5',
    actionType: 'exam',
    calendarDay: 16,
    calendarChip: 'MA1102 Exam',
  },
  {
    id: 'not-2',
    category: 'deadline',
    categoryLabel: 'Deadline',
    subject: 'EE LAB',
    title: 'EE Lab Report 4: AC Circuits & RLC Resonance',
    dateLabel: 'Due Dec 9 · 23:59',
    isUrgent: true,
    body: 'Submit your lab report PDF with oscilloscope traces and bode plots. Reference bench datasets are posted in the EE LAB Subject Notes folder.',
    postedBy: 'Posted by Prof. Marcus Reid · Dec 4',
    actionType: 'pin',
    calendarDay: 9,
    calendarChip: 'EE LAB',
  },
  {
    id: 'not-3',
    category: 'dept',
    categoryLabel: 'Departmental',
    subject: 'EC1102',
    title: 'TA-Led Electrical Eng. & Comm. Review Session',
    dateLabel: 'Dec 10 · 17:00',
    body: 'Open walkthrough of past final problems covering AM/FM modulation, signal-to-noise ratio, and op-amp filters in Hertz Hall 208. Slides will be uploaded afterward.',
    postedBy: 'Posted by ECE Dept · Dec 3',
    actionType: 'rsvp',
    calendarDay: 10,
    calendarChip: 'EC1102 Rev',
  },
  {
    id: 'not-4',
    category: 'deadline',
    categoryLabel: 'Deadline',
    subject: 'ES1101',
    title: 'Environmental Sustainability Impact Brief',
    dateLabel: 'Due Dec 12 · 18:00',
    body: 'Upload your lifecycle carbon assessment brief to the ES1101 shared folder so your peer group can leave margin feedback before finals week.',
    postedBy: 'Posted by Prof. Aris Thorne · Dec 2',
    actionType: 'upload',
    calendarDay: 12,
    calendarChip: 'ES1101',
  },
];

export const RADAR_ITEMS: RadarItem[] = [
  {
    id: 'rad-1',
    title: 'EE LAB Report 4',
    meta: 'Dec 9 · 23:59 · Portal',
    countdown: '3d left',
    tone: 'error',
  },
  {
    id: 'rad-2',
    title: 'EC1102 Review',
    meta: 'Dec 10 · 17:00 · Hertz 208',
    countdown: '4d left',
    tone: 'icy-blue',
  },
  {
    id: 'rad-3',
    title: 'ES1101 Impact Brief',
    meta: 'Dec 12 · 18:00 · Notes',
    countdown: '6d left',
    tone: 'pale-sky',
  },
  {
    id: 'rad-4',
    title: 'MA1102 Final Exam',
    meta: 'Dec 16 · 09:00 · Euler Aud.',
    countdown: '10d left',
    tone: 'neutral',
  },
  {
    id: 'rad-5',
    title: 'CS1101 Final Exam',
    meta: 'Dec 18 · 13:30 · Turing 302',
    countdown: '12d left',
    tone: 'neutral',
  },
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-6',
    day: 6,
    title: 'Sunday, Dec 6',
    chipLabel: '4 Sessions',
    type: 'session',
    detail: 'MA1102, EE1101, CS1101 lectures · EE LAB at 16:00',
  },
  {
    id: 'cal-7',
    day: 7,
    title: 'Monday, Dec 7',
    chipLabel: 'CS LAB',
    type: 'activity',
    detail: 'CS LAB Practical Session at Lab 3B · 17:00',
  },
  {
    id: 'cal-9',
    day: 9,
    title: 'Wednesday, Dec 9',
    chipLabel: 'EE LAB',
    type: 'deadline',
    detail: 'EE LAB Report 4 Due at 23:59',
  },
  {
    id: 'cal-10',
    day: 10,
    title: 'Thursday, Dec 10',
    chipLabel: 'EC1102 Rev',
    type: 'activity',
    detail: 'EC1102 TA Final Review · Hertz 208 at 17:00',
  },
  {
    id: 'cal-12',
    day: 12,
    title: 'Saturday, Dec 12',
    chipLabel: 'ES1101',
    type: 'deadline',
    detail: 'ES1101 Impact Brief Due at 18:00',
  },
  {
    id: 'cal-16',
    day: 16,
    title: 'Wednesday, Dec 16',
    chipLabel: 'MA1102 Exam',
    type: 'exam',
    detail: 'MA1102 Final Exam · Euler Hall Auditorium at 09:00',
  },
  {
    id: 'cal-18',
    day: 18,
    title: 'Friday, Dec 18',
    chipLabel: 'CS1101 Exam',
    type: 'exam',
    detail: 'CS1101 Final Exam · Turing Hall 302 at 13:30',
  },
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-1',
    day: 6,
    title: 'Review Laplace Transform Notes',
    meta: 'MA1102 · 15:30',
    completed: true,
  },
  {
    id: 'chk-2',
    day: 6,
    title: 'Finalize EE LAB RLC Plots',
    meta: 'Due Dec 9 · 23:59',
    completed: false,
  },
  {
    id: 'chk-3',
    day: 6,
    title: 'EE Lab Bench Session',
    meta: 'EE LAB · 16:00 – 17:30',
    completed: false,
  },
];

export const DECEMBER_DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function formatDecemberDayTitle(day: number): string {
  // Dec 1, 2026 is a Tuesday (index 2)
  const weekday = DECEMBER_DAY_NAMES[(day + 1) % 7];
  return `${weekday}, Dec ${day}`;
}

export function triggerFileDownload(fileName: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
