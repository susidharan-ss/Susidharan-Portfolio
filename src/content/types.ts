import type { LucideIcon } from 'lucide-react'

export type SocialKey = 'github' | 'linkedin' | 'email'

export interface SocialLink {
  key: SocialKey
  label: string
  href: string
}

export interface Profile {
  name: string
  initials: string
  title: string
  yearsOfExperience: string
  location: string
  email: string
  phone?: string
  resumeUrl: string // leave '' until a resume file is available (e.g. '/resume.pdf')
  available: boolean
  availabilityText: string
  heroHeadline: string
  heroSupport: string
  /** Photo paths in /public (e.g. '/photos/me-1.jpg'). First is the main portrait. Missing files are skipped. */
  photos: string[]
  /** Optional endpoint (Formspree, Getform, your API). Leave '' to use the mailto fallback. */
  contactEndpoint: string
}

export interface SkillItem {
  label: string
}
export interface SkillCategory {
  title: string
  blurb: string
  icon: LucideIcon
  /** 'core' = primary specialization, 'additional' = broader capability */
  level: 'core' | 'additional'
  items: { label: string; icon: LucideIcon }[]
}

export interface ExperienceEntry {
  role: string
  company: string // configurable placeholder until verified
  period: string // configurable placeholder until verified
  summary: string
  responsibilities: string[]
  technologies: string[]
  areas: string[]
}

export interface ProcessStep {
  title: string
  description: string
}

export interface Highlight {
  title: string
  description: string
  icon: LucideIcon
}

export interface EducationEntry {
  title: string
  institution: string
  period: string
  note: string
}
export interface CertificationEntry {
  title: string
  issuer: string
  year: string
  note: string
}

export interface FeatureGroup {
  heading: string
  icon: LucideIcon
  items: string[]
}

export interface ChallengeItem {
  challenge: string
  solution: string
}

export interface ArchNode {
  label: string
  detail: string
  kind: 'client' | 'api' | 'service' | 'data'
}

export interface ScreenPlaceholder {
  caption: string
  /** Replace with a real screenshot path, e.g. '/screens/onemeal-home.png' */
  image?: string
  /** True for a bare app screenshot with no status bar: the phone frame adds a notch for consistency. */
  bare?: boolean
}

export type ProjectKind = 'flutter' | 'fullstack'

export interface Project {
  slug: string
  kind: ProjectKind
  /** Device frame used for the real screens: a phone (default) or a Mac-style laptop for web apps. */
  screenDevice?: 'phone' | 'laptop'
  /** 'backend' draws an API → services → database illustration instead of a UI mock-up. */
  coverStyle?: 'backend'
  name: string
  category: string
  tagline: string
  description: string
  tech: string[]
  responsibilities: string[]
  status?: string
  /** Role shown on the case study, e.g. 'Flutter Developer' */
  role: string
  /** Facts taken from the source material (team size, tools...) */
  facts?: { label: string; value: string }[]
  /** Icons used by the generated cover art */
  coverIcons: LucideIcon[]
  /** Optional real cover image in /public (e.g. '/projects/onemeal.png'). Overrides the generated art. */
  cover?: string
  accent: 'orange' | 'green' | 'navy'
  /** Case study content */
  intro: string[]
  problem: string[]
  solution: string[]
  architecture: ArchNode[]
  architectureNote: string
  featureGroups: FeatureGroup[]
  /** What the platform does overall, vs. what the developer personally built */
  platformScope?: string[]
  contributions: string[]
  contributionNote?: string
  implementation: { title: string; body: string }[]
  challenges: ChallengeItem[]
  /** Set true on challenges/learnings that are drafted from project scope and should be refined */
  draftNotes: boolean
  screens: ScreenPlaceholder[]
  lessons: string[]
}
