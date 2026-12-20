export type EventStatus = "upcoming" | "completed" | "closed";

export type EventCategory =
  | "Hackathon"
  | "Coding Competition"
  | "Speaker Session"
  | "Workshop"
  | "Series";

export interface EventScheduleItem {
  time: string;
  title: string;
  detail: string;
}

export interface EventFaqItem {
  question: string;
  answer: string;
}

export interface EventResultItem {
  position: string;
  winner: string;
  projectOrScore: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: EventCategory;
  status: EventStatus;
  featured: boolean;
  date: string;
  time: string;
  venue: string;
  teamSizeMin: number;
  teamSizeMax: number;
  fee: string;
  registrationOpen: boolean;
  posterUrl: string;
  summary: string;
  description: string;
  schedule: EventScheduleItem[];
  eligibility: string[];
  rules: string[];
  faqs: EventFaqItem[];
  results: EventResultItem[];
  galleryAlbum?: string;
  isPlaceholder?: boolean;
}

export interface RegistrationMember {
  name: string;
  email: string;
  prn: string;
}

export type RegistrationStatus = "confirmed" | "waitlisted" | "cancelled";

export interface Registration {
  id: string;
  confirmationCode: string;
  eventId: string;
  eventSlug: string;
  eventTitle: string;
  registrationType: "individual" | "team";
  teamName?: string;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  branch: string;
  year: string;
  prn: string;
  members: RegistrationMember[];
  notes?: string;
  status: RegistrationStatus;
  createdAt: string;
}

export type TeamVertical =
  | "faculty"
  | "leadership"
  | "core"
  | "technical"
  | "operations"
  | "creative";

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  vertical: TeamVertical;
  designation: string;
  yearBranch: string;
  bio: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  avatarUrl?: string;
  isPlaceholder?: boolean;
}

export interface SecretaryVertical {
  id: string;
  slug: string;
  title: string;
  description: string;
  displayOrder: number;
}

export interface ManagementSecretary {
  id: string;
  name: string;
  designation: string;
  verticalId: string;
  photoUrl?: string;
  displayOrder: number;
  published: boolean;
}

export type DomainKey =
  | "Development"
  | "AI & Machine Learning"
  | "Cybersecurity"
  | "Competitive Programming"
  | "Emerging Technologies";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  problemStatement: string;
  techStack: string[];
  contributors: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  domain: DomainKey;
  featured: boolean;
  isPlaceholder?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  album: string;
  eventSlug?: string;
  caption: string;
  imageUrl: string;
  aspect: "tall" | "wide" | "square";
  date: string;
  isPlaceholder?: boolean;
}

export type ResourceCategory =
  | "Tutorial"
  | "Presentation"
  | "Documentation"
  | "Developer Tool"
  | "Workshop Resource";

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  domain: DomainKey | "General";
  description: string;
  url: string;
  author: string;
  updatedAt: string;
  isPlaceholder?: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  category: "Event" | "Community" | "Notice";
  date: string;
  pinned: boolean;
  author: string;
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  metric?: string;
  verified: boolean;
  isPlaceholder?: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  resolved: boolean;
}

export interface SiteSettings {
  academicYear: string;
  contactEmail: string;
  campusAddress: string;
  instagramUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
}

export type AdminRole = "super_admin" | "event_manager" | "content_editor";

export interface AdminSession {
  email: string;
  name: string;
  role: AdminRole;
  authMode: "supabase" | "local-session";
}

export interface CsaDatabase {
  events: EventItem[];
  registrations: Registration[];
  team: TeamMember[];
  secretaryVerticals: SecretaryVertical[];
  secretaries: ManagementSecretary[];
  projects: ProjectItem[];
  gallery: GalleryItem[];
  resources: ResourceItem[];
  announcements: AnnouncementItem[];
  achievements: AchievementItem[];
  messages: ContactMessage[];
  settings: SiteSettings;
}
