/**
 * ───────────────────────────────────────────────────────────────
 *  CENTRAL PORTFOLIO CONFIGURATION
 *  Every piece of text on the site lives here. Edit this file and
 *  the whole portfolio updates. Values marked  ⟵ CONFIGURE  are
 *  placeholders: replace them with your verified details.
 * ───────────────────────────────────────────────────────────────
 */
import {
  Atom,
  Bell,
  Coffee,
  Globe,
  Blocks,
  Boxes,
  Braces,
  Cable,
  Code2,
  Compass,
  Component,
  CreditCard,
  Database,
  FileJson,
  Flame,
  GitBranch,
  KeyRound,
  Layers,
  LayoutTemplate,
  MapPin,
  Plug,
  Send,
  Server,
  Smartphone,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react'
import type {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  Highlight,
  ProcessStep,
  Profile,
  SkillCategory,
  SocialLink,
} from './types'

/* ───────────────────────────── PROFILE ───────────────────────────── */
export const profile: Profile = {
  name: 'Susidharan A', // ⟵ CONFIGURE (taken from your design mock-up and résumé)
  initials: 'SA',
  title: 'Flutter Developer | React & Java Developer',
  yearsOfExperience: '3+',
  location: 'Chennai, India', // ⟵ CONFIGURE
  email: 'your.email@example.com', // ⟵ CONFIGURE
  resumeUrl: '', // ⟵ CONFIGURE e.g. '/resume.pdf' (put the file in /public)
  available: true, // ⟵ CONFIGURE
  availabilityText: 'Available for Opportunities',
  heroHeadline: 'Building Beautiful Experiences Across Mobile & Web.',
  heroSupport:
    "I'm a Software Developer with 3 years of experience, specializing in Flutter, with additional expertise in React and Java. I turn ideas into scalable, user-friendly digital experiences.",
  photos: ['/photos/susidharan-1.jpg', '/photos/susidharan-2.jpg', '/photos/susidharan-3.jpg'], // ⟵ save your 3 photos here (public/photos)
  contactEndpoint: '', // ⟵ CONFIGURE e.g. 'https://formspree.io/f/xxxxxx'
}

export const socials: SocialLink[] = [
  { key: 'github', label: 'GitHub', href: 'https://github.com/your-username' }, // ⟵ CONFIGURE
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-profile' }, // ⟵ CONFIGURE
  { key: 'email', label: 'Email', href: `mailto:${profile.email}` },
]

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
] as const

/* ───────────────────────────── HERO ───────────────────────────── */
/** Order = display order. Flutter is the core specialization. */
export const techMarquee = [
  'Flutter',
  'Dart',
  'React',
  'Java',
  'Firebase',
  'REST APIs',
  'TypeScript',
  'Spring Boot',
  'Google Maps',
  'Payment Gateways',
  'Push Notifications',
  'PostgreSQL',
] as const

/* ───────────────────────────── ABOUT ───────────────────────────── */
export const about = {
  intro: [
    'I am a software developer with 3 years of experience, specializing in Flutter mobile application development, with additional knowledge of React and Java. My primary expertise is building cross-platform mobile applications using Flutter and Dart.',
    'I also work with React for frontend development and Java for backend development. I enjoy building scalable applications, developing responsive user interfaces, integrating APIs, implementing business logic and creating reliable software solutions.',
  ],
  /** Scroll-linked word-by-word reveal */
  philosophy:
    'Good software is quiet. It loads, it responds, it recovers gracefully from errors, and the codebase behind it is easy for the next developer to understand.',
  positioning:
    'Flutter is my core specialization. React and Java are additional capabilities that let me understand, and contribute to, the whole product.',
  specialises: [
    'Cross-platform mobile apps with Flutter and Dart (core)',
    'REST API integration and authentication flows',
    'Payment, maps, push-notification and SDK integrations',
    'React frontends and Java backend services (additional)',
  ],
  approach:
    'I start by understanding the real workflow behind a feature, break it into small reusable pieces, integrate the APIs early, and test the unhappy paths (slow networks, failed payments, expired sessions) before polishing the happy one.',
  production:
    'I enjoy the unglamorous half of shipping: managing builds and releases, handling edge cases, and keeping applications stable once real users depend on them.',
  stats: [
    { value: 3, suffix: '+', label: 'Years of Professional Experience' },
    { text: 'Flutter', label: 'Core specialization' },
    { text: 'React & Java', label: 'Additional capabilities' },
    { text: 'Real-world', label: 'Multiple projects delivered' },
  ],
} as const

/* ───────────────────────────── SKILLS ───────────────────────────── */
export const skillCategories: SkillCategory[] = [
  {
    title: 'Mobile Development',
    blurb: 'My core specialization: fluid, responsive cross-platform apps.',
    icon: Smartphone,
    level: 'core',
    items: [
      { label: 'Flutter', icon: Smartphone },
      { label: 'Dart', icon: Code2 },
      { label: 'Cross-platform Apps', icon: Layers },
      { label: 'Responsive UI', icon: LayoutTemplate },
    ],
  },
  {
    title: 'Frontend Development',
    blurb: 'Additional capability: building for the web.',
    icon: Globe,
    level: 'additional',
    items: [
      { label: 'React', icon: Atom },
      { label: 'JavaScript', icon: Braces },
      { label: 'TypeScript', icon: Code2 },
      { label: 'HTML', icon: Component },
      { label: 'CSS', icon: LayoutTemplate },
      { label: 'Responsive Web Design', icon: Compass },
    ],
  },
  {
    title: 'Backend Development',
    blurb: 'Additional capability: services behind the screens.',
    icon: Server,
    level: 'additional',
    items: [
      { label: 'Java', icon: Coffee },
      { label: 'REST API Integration', icon: Cable },
      { label: 'JSON', icon: FileJson },
      { label: 'Backend Fundamentals', icon: Database },
    ],
  },
  {
    title: 'Integrations & Services',
    blurb: 'Features that make an application feel complete.',
    icon: Plug,
    level: 'core',
    items: [
      { label: 'Firebase', icon: Flame },
      { label: 'Authentication', icon: KeyRound },
      { label: 'Payment Gateways', icon: CreditCard },
      { label: 'Google Maps', icon: MapPin },
      { label: 'Push Notifications', icon: Bell },
      { label: 'Third-party SDKs', icon: Workflow },
    ],
  },
  {
    title: 'Development Tools',
    blurb: 'The everyday toolkit.',
    icon: Wrench,
    level: 'core',
    items: [
      { label: 'Git', icon: GitBranch },
      { label: 'GitHub', icon: GitBranch },
      { label: 'Android Studio', icon: Boxes },
      { label: 'VS Code', icon: Braces },
      { label: 'Postman', icon: Send },
    ],
  },
]

/* ───────────────────────────── EXPERIENCE ───────────────────────────── */
export const experience: ExperienceEntry[] = [
  {
    role: 'Software Developer · Flutter specialist',
    company: 'Company name', // ⟵ CONFIGURE
    period: '3 years · dates to be added', // ⟵ CONFIGURE
    summary:
      'Building cross-platform mobile applications with Flutter and Dart as my main focus, alongside React frontend and Java backend work on additional projects.',
    responsibilities: [
      'Developing scalable, responsive Flutter applications (primary focus)',
      'Integrating REST APIs and handling errors and edge cases',
      'Implementing authentication, including Google Sign-In and OTP flows',
      'Integrating payment gateways, maps, push notifications and third-party SDKs',
      'Developing Java (Spring Boot) REST endpoints and microservices on full-stack projects',
      'Debugging, testing and optimizing application performance, with Git and GitHub',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'React', 'Java', 'Git'],
    areas: ['Mobile apps (core)', 'API integration', 'Payments', 'React & Java (additional)'],
  },
]

/* ───────────────────────────── PROCESS ───────────────────────────── */
export const processSteps: ProcessStep[] = [
  {
    title: 'Understand Requirements',
    description:
      'Clarify the user, the workflow and the edge cases before a single widget is written.',
  },
  {
    title: 'Plan Architecture',
    description:
      'Decide on structure, state management and data flow so the app stays easy to extend.',
  },
  {
    title: 'Design and Develop UI',
    description: 'Build responsive screens from small, reusable, well-named widgets.',
  },
  {
    title: 'Integrate APIs and Services',
    description:
      'Connect REST APIs, authentication, payments, maps and notifications, with errors handled.',
  },
  {
    title: 'Test and Debug',
    description: 'Exercise unhappy paths on real devices and fix root causes, not symptoms.',
  },
  {
    title: 'Optimize and Deliver',
    description: 'Profile, polish and ship through staging to production builds.',
  },
]

/* ───────────────────────────── HIGHLIGHTS ───────────────────────────── */
export const highlights: Highlight[] = [
  {
    title: 'Cross-platform development',
    description: 'Shipping mobile applications from a single Flutter and Dart codebase.',
    icon: Smartphone,
  },
  {
    title: 'Mobile, web and backend exposure',
    description: 'Flutter first, with React frontends and Java services on full-stack projects.',
    icon: Layers,
  },
  {
    title: 'Multiple application modules',
    description: 'Separate Customer and Business applications within one platform.',
    icon: Blocks,
  },
  {
    title: 'Third-party integrations',
    description: 'Google Sign-In, MSG91, Google Maps, Google ML Kit, KYC and payment services.',
    icon: Plug,
  },
  {
    title: 'Payment gateway integration',
    description: 'Cashfree wallet top-ups and Razorpay payments in production apps.',
    icon: CreditCard,
  },
  {
    title: 'Real-time application workflows',
    description: 'Order tracking, delivery status, rider tracking and push notifications.',
    icon: Zap,
  },
]

/* ───────────────────────────── EDUCATION ───────────────────────────── */
export const education: EducationEntry[] = [
  {
    title: 'Degree / Qualification', // ⟵ CONFIGURE
    institution: 'Institution name',
    period: 'Year – Year',
    note: 'Add your education details in src/content/portfolio.ts.',
  },
]
export const certifications: CertificationEntry[] = [
  {
    title: 'Certification name', // ⟵ CONFIGURE (leave the list empty if none)
    issuer: 'Issuing organization',
    year: 'Year',
    note: 'Add only certifications you have actually earned.',
  },
]
/* PROJECTS live in ./projects.ts */
export { projects } from './projects'

