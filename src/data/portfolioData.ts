export interface ProjectItem {
  number: string;
  id: string;
  title: string;
  category: 'Web Apps' | 'Hackathons' | 'AI Experiments';
  summary: string;
  details: string;
  techStack: string[];
  year: string;
  location: string;
  highlights: string[];
  repoUrl?: string;
}

export interface CampusItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  location: string;
  description: string;
  meta: string[];
}

export interface AchievementItem {
  id: string;
  meet: string;
  year: string;
  event: string;
  result: string;
  category: 'Track' | 'Marathon';
  meta: string;
}

export interface SkillItem {
  index: string;
  title: string;
  description: string;
  focus: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  location: string;
  year: string;
  category: 'Highlights' | 'Hackathon' | 'Sports';
  src: string;
  isGrayscale?: boolean;
  objectPositionClass?: string;
  aspectClass: string;
  featured: boolean;
}

export const PROFILE = {
  fullName: 'SHANS MOHAMMED THARUVARA',
  shortName: 'SHANS MOHAMMED',
  displaySignature: 'SHANS MOHAMMED. T',
  roleTitle: 'Student at JAIN University Kochi — JAIN School of Future Tech (JSOFT)',
  subtitleRole: 'Aspiring Software Engineer & AI Builder',
  taglines: ['NOT JUST CODE. CODE THAT SHIPS.', 'BUILT FAST. SHIPPED REAL.'],
  location: 'Kochi, Kerala, India',
  email: 'shansmohammedtharuvara@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/shans-mohammed-tharuvara-617b2539a',
  githubUrl: 'https://github.com/shansmohammedtharuvara-ship-it/personal-task-manger',
  instagramUrl: 'https://www.instagram.com/shans_mohammed/',
  instagramHandle: '@shans_mohammed',
  heroPhotoSrc: '/assets/aistudio/image_ed55407d.png',
};

export const MARQUEE_ITEMS = [
  'BUILD',
  'RUN',
  'SHIP',
  'REPEAT',
  'AI',
  'WEB',
  'HACKATHONS',
  'ATHLETICS',
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    id: 'personal-task-manager',
    title: 'Personal Task Manager',
    category: 'Web Apps',
    summary:
      'A personal task manager web app built to plan, track, and finish daily tasks with speed and zero clutter.',
    details:
      'Designed around crisp daily execution rather than bloated project boards. Helps organize priorities, track active tasks, and build consistent shipping momentum.',
    techStack: ['Web', 'JavaScript', 'GitHub'],
    year: '2026',
    location: 'Kochi, Kerala',
    highlights: [
      'Clean task creation, tracking, and daily completion flow',
      'Built for fast keyboard-friendly browser execution',
      'Open-source repository hosted on GitHub',
    ],
    repoUrl: 'https://github.com/shansmohammedtharuvara-ship-it/personal-task-manger',
  },
  {
    number: '02',
    id: 'anavandi-hackathon-project',
    title: 'Anavandi Hackathon Project',
    category: 'Hackathons',
    summary:
      'Public Transport, Water & Coast, and Public Welfare solution built in 24 hours from Kochi to Munnar.',
    details:
      'Built during the 24-hour Anavandi Hackathon 2026 organized by JAIN School of Future Tech, focusing on practical civic innovation for a better Kerala.',
    techStack: ['Public Transport', 'Water & Coast', 'Public Welfare'],
    year: 'Sept 2026',
    location: 'Kochi to Munnar',
    highlights: [
      '24-hour rapid prototyping sprint across Kochi and Munnar',
      'Focused on real-world Kerala public welfare challenges',
      'Presented live to faculty and hackathon jury',
    ],
  },
  {
    number: '03',
    id: 'ai-builder-projects',
    title: 'AI Builder Projects',
    category: 'AI Experiments',
    summary:
      'AI tools, prompt systems, and workflow automation experiments built rapidly and shared in public.',
    details:
      'Continuous hands-on exploration with generative AI interfaces, structured prompt workflows, and lightweight developer productivity tools.',
    techStack: ['AI Tools', 'Prompts', 'Automation'],
    year: '2026',
    location: 'JSOFT Kochi',
    highlights: [
      'Rapid prompt engineering and structured AI workflows',
      'Lightweight web utilities shipped directly from ideas',
      'Built in public with iterative feedback loops',
    ],
  },
];

export const CAMPUS_LIFE: CampusItem[] = [
  {
    id: 'anavandi-2026',
    title: 'ANAVANDI HACKATHON 2026',
    organization: 'JAIN School of Future Tech',
    date: '23–24 September 2026',
    location: 'Kochi to Munnar',
    description:
      '24-hour hackathon by JAIN School of Future Tech. Participated in the Public Transport / Water & Coast / Public Welfare track with Certificate of Participation.',
    meta: ['24-Hour Sprint', 'Public Welfare Track', 'Certificate of Participation'],
  },
  {
    id: 'godha-2026',
    title: 'JAIN UNIVERSITY KOCHI — GODHA 2026',
    organization: 'Annual Sports and Games',
    date: '2026',
    location: 'Kochi Campus',
    description:
      'Competed across multiple team and court disciplines at JAIN University Kochi Annual Sports and Games.',
    meta: ['Football', 'Basketball & Volleyball', 'Badminton'],
  },
  {
    id: 'nss-gandhi-jayanti-2026',
    title: 'NSS — GANDHI JAYANTI 2026',
    organization: 'JAIN NSS, Kochi',
    date: 'October 2026',
    location: 'Kochi, Kerala',
    description:
      'Participated in the Gandhi Jayanti Marathon 2026 alongside JAIN National Service Scheme (NSS) volunteers in Kochi.',
    meta: ['Marathon Run', 'JAIN NSS', 'Community Spirit'],
  },
];

export const ATHLETIC_STATS = [
  { label: 'Middle Distance', value: '1500M' },
  { label: 'Endurance Track', value: '3000M' },
  { label: 'Fast Track', value: '800M' },
  { label: 'Road Endurance', value: 'Marathon Runner' },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'kondotty-3000m',
    meet: 'Kondotty Sub District School Games 2024–25',
    year: '2024–25',
    event: '3000M Senior Boys',
    result: '2nd Place (Second)',
    category: 'Track',
    meta: 'Sub District Athletics · Senior Boys',
  },
  {
    id: 'kondotty-1500m',
    meet: 'Kondotty Sub District School Games 2024–25',
    year: '2024–25',
    event: '1500M Senior Boys',
    result: '3rd Place (Third)',
    category: 'Track',
    meta: 'Sub District Athletics · Senior Boys',
  },
  {
    id: 'athle-max-800m',
    meet: 'EMEA HSS Kondotty — ATHLE MAX 2024 Annual Sports Meet',
    year: '2024',
    event: '800M Race Senior Boys',
    result: 'Position Holder',
    category: 'Track',
    meta: 'Green House · Class C2-C',
  },
  {
    id: 'athle-max-1500m',
    meet: 'EMEA HSS Kondotty — ATHLE MAX 2024',
    year: '2024',
    event: '1500M Race Boys (Senior)',
    result: 'Position Holder',
    category: 'Track',
    meta: 'Annual Sports Meet · Senior Boys',
  },
  {
    id: 'gandhi-jayanti-marathon',
    meet: 'Gandhi Jayanti Marathon 2026',
    year: '2026',
    event: 'Road Marathon',
    result: 'Finisher / Participant',
    category: 'Marathon',
    meta: 'JAIN University Kochi · NSS',
  },
];

export const SKILLS: SkillItem[] = [
  {
    index: '01',
    title: 'Web Development',
    description:
      'Responsive interfaces, clean front-end architecture, and fast browser applications built with modern JavaScript and TypeScript.',
    focus: 'Frontend · UI Engineering',
  },
  {
    index: '02',
    title: 'AI Tools & Prompts',
    description:
      'Designing practical AI workflows, structured prompt pipelines, and rapid model-assisted utilities that solve everyday problems.',
    focus: 'Applied AI · Workflows',
  },
  {
    index: '03',
    title: 'Task & Productivity Apps',
    description:
      'Focused personal software built around speed, clear daily priorities, and friction-free execution.',
    focus: 'Execution · Personal Tools',
  },
  {
    index: '04',
    title: 'Hackathon Prototyping',
    description:
      'Taking raw concepts from problem statement to working live prototype inside intense 24-hour build windows.',
    focus: '24h Sprints · Rapid Shipping',
  },
  {
    index: '05',
    title: 'Public Welfare Tech',
    description:
      'Applying software thinking to civic mobility, coastal sustainability, and community-centered initiatives across Kerala.',
    focus: 'Civic Impact · Kerala',
  },
  {
    index: '06',
    title: 'Teamwork & Leadership',
    description:
      'Forged across competitive athletics, university sports squads, NSS drives, and collaborative engineering sprints.',
    focus: 'Athletics · Collaboration',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'suit-car',
    title: 'Grey Suit Portrait',
    caption: 'Shans Mohammed in a tailored grey suit — monochrome aesthetic with orange edge glow.',
    location: 'Kerala, India',
    year: '2026',
    category: 'Highlights',
    src: '/assets/aistudio/image_ed55407d.png',
    isGrayscale: true,
    objectPositionClass: 'object-[60%_65%]',
    aspectClass: 'md:col-span-5 aspect-[4/5] md:aspect-auto md:h-[460px]',
    featured: true,
  },
  {
    id: 'football-stadium',
    title: 'Stadium Football Ground',
    caption: 'On the pitch at Jawaharlal Nehru Stadium, Kochi — pure stadium atmosphere.',
    location: 'Kochi Stadium',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/image_4dbf59d1.png',
    objectPositionClass: 'object-[50%_35%]',
    aspectClass: 'md:col-span-7 aspect-[4/3] md:aspect-auto md:h-[460px]',
    featured: true,
  },
  {
    id: 'marathon-finish',
    title: 'Gandhi Jayanti Marathon 2026',
    caption: 'At the Gandhi Jayanti Marathon 2026 finish arch representing JAIN NSS Kochi.',
    location: 'Kochi, Kerala',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/image_b461f7ff.png',
    objectPositionClass: 'object-[50%_40%]',
    aspectClass: 'md:col-span-7 aspect-[4/3] md:aspect-auto md:h-[440px]',
    featured: true,
  },
  {
    id: 'hackathon-stage',
    title: 'Receiving Anavandi Certificate',
    caption: 'Receiving the Anavandi Hackathon 2026 Certificate of Participation on stage.',
    location: 'Munnar · JSOFT',
    year: 'Sept 2026',
    category: 'Hackathon',
    src: '/assets/aistudio/image_f5ae0db6.png',
    objectPositionClass: 'object-[50%_20%]',
    aspectClass: 'md:col-span-5 aspect-[4/5] md:aspect-auto md:h-[440px]',
    featured: true,
  },
  {
    id: 'volleyball-court',
    title: 'Night Sand Volleyball',
    caption: 'Under the floodlights with the Kondotty Municipality squad on the sand court.',
    location: 'Kondotty, Kerala',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/image_a4c827ed.png',
    objectPositionClass: 'object-[50%_25%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'anavandi-certificate',
    title: 'Certificate of Participation',
    caption: 'Official Anavandi Hackathon 2026 certificate — Public Transport / Water & Coast / Public Welfare track.',
    location: 'JAIN School of Future Tech',
    year: 'Sept 2026',
    category: 'Hackathon',
    src: '/assets/aistudio/image_2c8aa4ac.png',
    objectPositionClass: 'object-center',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'hackathon-coding',
    title: '24-Hour Build Sprint',
    caption: 'Deep in the code editor during the 24-hour Anavandi Hackathon build session.',
    location: 'Kochi Campus',
    year: 'Sept 2026',
    category: 'Hackathon',
    src: '/assets/aistudio/image_11da6404.png',
    objectPositionClass: 'object-center',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'github-laptop',
    title: 'Shipping to GitHub',
    caption: 'Pushing code and organizing repositories with the Anavandi participant band.',
    location: 'JSOFT Lab',
    year: 'Sept 2026',
    category: 'Hackathon',
    src: '/assets/aistudio/image_758d0eeb.png',
    objectPositionClass: 'object-center',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'team-table',
    title: 'Hackathon Squad Table',
    caption: 'Collaborating with teammates between build checkpoints during Anavandi 2026.',
    location: 'JSOFT Kochi',
    year: 'Sept 2026',
    category: 'Hackathon',
    src: '/assets/aistudio/image_6a3bfad4.png',
    objectPositionClass: 'object-[50%_35%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'anavandi-frame',
    title: 'Anavandi Hackathon Crew',
    caption: 'Group moment inside the JAIN School of Future Tech Anavandi Hackathon frame.',
    location: 'JAIN University Kochi',
    year: 'Sept 2026',
    category: 'Hackathon',
    src: '/assets/aistudio/image_7809b4cb.png',
    objectPositionClass: 'object-[50%_30%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
];
