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

export interface ProofLink {
  label: string;
  url: string;
}

export interface CampusItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  location: string;
  description: string;
  meta: string[];
  proofLinks?: ProofLink[];
}

export interface AchievementItem {
  id: string;
  meet: string;
  year: string;
  event: string;
  result: string;
  category: 'Track' | 'Marathon' | 'Certification';
  meta: string;
  proofLinks?: ProofLink[];
}

export interface VerifiedPostItem {
  id: string;
  category:
    | 'Certification'
    | 'Athletics Certificate'
    | 'Hackathon'
    | 'Football'
    | 'Basketball & Volleyball'
    | 'Badminton & Table Tennis'
    | 'Marathon';
  title: string;
  author: string;
  url: string;
  ctaLabel?: string;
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
  heroPhotoSrc: '/assets/aistudio/opt/shans_suit_cutout.webp',
};

export const LINKEDIN_PROOFS: VerifiedPostItem[] = [
  {
    id: 'cert-outskill-genai',
    category: 'Certification',
    title: 'Generative AI Mastermind — Certificate of Completion',
    author: 'Outskill · Vaibhav Sisinty',
    url: '/assets/aistudio/Shans_Mohammed_Certificate_55c01a12.pdf',
    ctaLabel: 'OPEN PDF',
  },
  {
    id: 'cert-athletics-pdf',
    category: 'Athletics Certificate',
    title: 'Official Athletics Certificates Bundle (5 Pages)',
    author: 'SDSGA Kondotty & ATHLE MAX 2024',
    url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
    ctaLabel: 'OPEN PDF',
  },
  {
    id: 'proof-anavandi-karthik',
    category: 'Hackathon',
    title: 'Anavandi Hackathon 2026 — Teammate Feature',
    author: 'Karthik Krishnan · LinkedIn',
    url: 'https://www.linkedin.com/posts/karthik-krishnan-_do-dreams-come-trueeidk-maybe-yes-they-ugcPost-7517643136018341890-BeKE',
  },
  {
    id: 'proof-anavandi-fayas',
    category: 'Hackathon',
    title: 'Anavandi Hackathon — Unforgettable Journey',
    author: 'Fayas Ismael (Teammate) · LinkedIn',
    url: 'https://www.linkedin.com/posts/fayasismael_an-unforgettable-journey-at-anavandi-hackathon-ugcPost-7509296076147888128-HaID',
  },
  {
    id: 'proof-godha-football',
    category: 'Football',
    title: 'GODHA 2026 — Football Diaries & University Contribution',
    author: 'Shans Mohammed · LinkedIn',
    url: 'https://www.linkedin.com/posts/shans-mohammed-tharuvara-617b2539a_godha2026-footballdiaries-annualsportsandgames-activity-7523475382709157888-4yuf',
  },
  {
    id: 'proof-godha-vb-bb',
    category: 'Basketball & Volleyball',
    title: 'GODHA 2026 — Basketball & Volleyball Championship',
    author: 'JAIN University Kochi · LinkedIn',
    url: 'https://www.linkedin.com/posts/jain-university-kochi_godha2026-basketballandvolleyball-annualsportsandgames-ugcPost-7523999246476509185-BcIR',
  },
  {
    id: 'proof-godha-badminton-tt',
    category: 'Badminton & Table Tennis',
    title: 'GODHA 2026 — Badminton & Table Tennis',
    author: 'JAIN University Kochi · LinkedIn',
    url: 'https://www.linkedin.com/posts/jain-university-kochi_godha2026-badmintonchampionship-annualsportsandgames-ugcPost-7516451724178444288-6ncx',
  },
  {
    id: 'proof-nss-marathon',
    category: 'Marathon',
    title: 'Gandhi Jayanti Marathon 2026 — JAIN NSS Kochi',
    author: 'JAIN University Kochi · LinkedIn',
    url: 'https://www.linkedin.com/posts/jain-university-kochi_jainkochi-jainnss-gandhijayanti2026-ugcPost-7512758434262327296-655S',
  },
];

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

export const CAMPUS_LIFE: CampusItem[] = [
  {
    id: 'anavandi-2026',
    title: 'ANAVANDI HACKATHON 2026',
    organization: 'JAIN School of Future Tech',
    date: '23–24 SEPT 2026',
    location: 'Kochi to Munnar',
    description:
      '24-hour hackathon by JAIN School of Future Tech. Public Transport / Water & Coast / Public Welfare track.',
    meta: ['24-Hour Sprint', 'Certificate of Participation'],
    proofLinks: [
      {
        label: 'Proof 1',
        url: 'https://www.linkedin.com/posts/karthik-krishnan-_do-dreams-come-trueeidk-maybe-yes-they-ugcPost-7517643136018341890-BeKE',
      },
      {
        label: 'Proof 2',
        url: 'https://www.linkedin.com/posts/fayasismael_an-unforgettable-journey-at-anavandi-hackathon-ugcPost-7509296076147888128-HaID',
      },
    ],
  },
  {
    id: 'godha-football-2026',
    title: 'GODHA 2026 — FOOTBALL',
    organization: 'JAIN University Kochi Annual Sports',
    date: '2026',
    location: 'Kochi',
    description: 'University football representation and matchday squad contributions.',
    meta: ['Football Diaries'],
    proofLinks: [
      {
        label: 'LinkedIn Post',
        url: 'https://www.linkedin.com/posts/shans-mohammed-tharuvara-617b2539a_godha2026-footballdiaries-annualsportsandgames-activity-7523475382709157888-4yuf',
      },
    ],
  },
  {
    id: 'godha-court-2026',
    title: 'GODHA 2026 — BASKETBALL & VOLLEYBALL',
    organization: 'JAIN University Kochi Annual Sports',
    date: '2026',
    location: 'Kochi',
    description: 'Multi-sport squad participation across basketball and volleyball.',
    meta: ['Basketball & Volleyball'],
    proofLinks: [
      {
        label: 'LinkedIn Post',
        url: 'https://www.linkedin.com/posts/jain-university-kochi_godha2026-basketballandvolleyball-annualsportsandgames-ugcPost-7523999246476509185-BcIR',
      },
    ],
  },
  {
    id: 'godha-racket-2026',
    title: 'GODHA 2026 — BADMINTON & TABLE TENNIS',
    organization: 'JAIN University Kochi Annual Sports',
    date: '2026',
    location: 'Kochi',
    description: 'Racquet sports competition across badminton and table tennis events.',
    meta: ['Badminton & Table Tennis'],
    proofLinks: [
      {
        label: 'LinkedIn Post',
        url: 'https://www.linkedin.com/posts/jain-university-kochi_godha2026-badmintonchampionship-annualsportsandgames-ugcPost-7516451724178444288-6ncx',
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'outskill-genai-mastermind',
    meet: 'Outskill — Generative AI Mastermind',
    year: '2026',
    event: 'Generative AI Mastermind',
    result: 'Certificate of Completion',
    category: 'Certification',
    meta: 'Signed by Vaibhav Sisinty, Founder, Outskill',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/Shans_Mohammed_Certificate_55c01a12.pdf',
      },
    ],
  },
  {
    id: 'kondotty-individual-champion',
    meet: 'Kondotty Sub-District School Games',
    year: '2024–25',
    event: 'Overall Individual Championship',
    result: 'Individual Champion',
    category: 'Track',
    meta: 'Individual Champion — Kondotty Sub-District',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
    ],
  },
  {
    id: 'emea-school-individual-champion',
    meet: 'EMEA Higher Secondary School, Kondotty',
    year: '2024–25',
    event: 'Annual Sports Meet — Overall Championship',
    result: 'Individual Champion',
    category: 'Track',
    meta: 'School Individual Champion · Green House · Class C2-C',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
    ],
  },
  {
    id: 'kondotty-3000m',
    meet: 'Kondotty Sub District School Games 2024–25',
    year: '2024–25',
    event: '3000M Senior Boys',
    result: '2nd Place (Second)',
    category: 'Track',
    meta: '16 Oct 2024 · EMEA HSS Kondotty · Class 12',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
    ],
  },
  {
    id: 'kondotty-1500m',
    meet: 'Kondotty Sub District School Games 2024–25',
    year: '2024–25',
    event: '1500M Senior Boys',
    result: '3rd Place (Third)',
    category: 'Track',
    meta: '16 Oct 2024 · EMEA HSS Kondotty · Class 12',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
    ],
  },
  {
    id: 'athle-max-5000m',
    meet: 'EMEA HSS Kondotty — ATHLE MAX 2024',
    year: '2024–25',
    event: '5000M Race Senior Boys',
    result: '1st Place (First)',
    category: 'Track',
    meta: 'Green House · Class C2-C · Annual Sports Meet',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
    ],
  },
  {
    id: 'athle-max-1500m',
    meet: 'EMEA HSS Kondotty — ATHLE MAX 2024',
    year: '2024–25',
    event: '1500M Race Boys (Senior)',
    result: '1st Place (First)',
    category: 'Track',
    meta: 'Green House · Class C2-C · Annual Sports Meet',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
    ],
  },
  {
    id: 'athle-max-800m',
    meet: 'EMEA HSS Kondotty — ATHLE MAX 2024',
    year: '2024–25',
    event: '800M Race Senior Boys',
    result: '1st Place (First)',
    category: 'Track',
    meta: 'Green House · Class C2-C · Annual Sports Meet',
    proofLinks: [
      {
        label: 'Certificate PDF',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
    ],
  },
  {
    id: 'gandhi-jayanti-marathon',
    meet: 'Gandhi Jayanti Marathon 2026',
    year: '2026',
    event: 'Road Marathon',
    result: 'Finisher / Participant',
    category: 'Marathon',
    meta: 'JAIN University Kochi · NSS',
    proofLinks: [
      {
        label: 'NSS Post',
        url: 'https://www.linkedin.com/posts/jain-university-kochi_jainkochi-jainnss-gandhijayanti2026-ugcPost-7512758434262327296-655S',
      },
    ],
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
    src: '/assets/aistudio/opt/image_ed55407d.webp',
    isGrayscale: true,
    objectPositionClass: 'object-[72%_54%]',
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
    src: '/assets/aistudio/opt/image_4dbf59d1.webp',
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
    src: '/assets/aistudio/opt/image_b461f7ff.webp',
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
    src: '/assets/aistudio/opt/image_f5ae0db6.webp',
    objectPositionClass: 'object-[50%_20%]',
    aspectClass: 'md:col-span-5 aspect-[4/5] md:aspect-auto md:h-[440px]',
    featured: true,
  },
  {
    id: 'stadium-night-goal',
    title: 'Floodlight Stadium Goalpost',
    caption: 'Malappuram jersey under stadium floodlights in front of the goal net at night.',
    location: 'Kochi Stadium',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_37d05dd5.webp',
    objectPositionClass: 'object-[50%_45%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'stadium-wide-pitch',
    title: 'Center Pitch — Kochi Stadium',
    caption: 'Wide view across the stadium pitch during football sessions.',
    location: 'JLN Stadium, Kochi',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_4b0a2c13.webp',
    objectPositionClass: 'object-[50%_55%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'turf-football-night',
    title: 'Night Turf Football',
    caption: 'Match-ready on the turf pitch with boots in hand.',
    location: 'Kerala Turf',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_5f3af38a.webp',
    objectPositionClass: 'object-[50%_40%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'badminton-court',
    title: 'Indoor Badminton Session',
    caption: 'On the indoor court competing across badminton and racquet events for GODHA 2026.',
    location: 'Kochi Indoor Court',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_9162dbe0.webp',
    objectPositionClass: 'object-[50%_30%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'basketball-night-23',
    title: 'Night Court Basketball',
    caption: 'Outdoor basketball under court lights in jersey #23.',
    location: 'Campus Court',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_88a6a992.webp',
    objectPositionClass: 'object-[50%_35%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'basketball-shooting',
    title: 'Courtyard Jump Shot Practice',
    caption: 'Putting up shots in the campus courtyard.',
    location: 'Campus Courtyard',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_d489ee46.webp',
    objectPositionClass: 'object-[50%_45%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'football-freestyle-golden',
    title: 'Golden Hour Ball Work',
    caption: 'Solo ball control and footwork training in golden hour light.',
    location: 'Kerala',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_4aa99e48.webp',
    objectPositionClass: 'object-[50%_45%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
  {
    id: 'volleyball-court',
    title: 'Night Sand Volleyball',
    caption: 'Under the floodlights with the Kondotty Municipality squad on the sand court.',
    location: 'Kondotty, Kerala',
    year: '2026',
    category: 'Sports',
    src: '/assets/aistudio/opt/image_a4c827ed.webp',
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
    src: '/assets/aistudio/opt/image_2c8aa4ac.webp',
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
    src: '/assets/aistudio/opt/image_11da6404.webp',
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
    src: '/assets/aistudio/opt/image_758d0eeb.webp',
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
    src: '/assets/aistudio/opt/image_6a3bfad4.webp',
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
    src: '/assets/aistudio/opt/image_7809b4cb.webp',
    objectPositionClass: 'object-[50%_30%]',
    aspectClass: 'md:col-span-4 aspect-[4/5] md:aspect-auto md:h-[380px]',
    featured: false,
  },
];
