export interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'Hackathon' | 'Workshop' | 'General' | 'Recruitment';
  link?: string;
  linkText?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  description: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  category: string;
  location?: string;
  badge?: string;
  registerUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  domain: 'Tech' | 'PR and Marketing' | 'Media' | 'Design' | 'Documentation' | 'Research' | 'Core';
  dept: string;
  year: string;
  image?: string;
  github?: string;
  linkedin?: string;
}

export interface FacultyCoordinator {
  id: string;
  name: string;
  designation: string;
  department: string;
  image?: string;
  email: string;
  linkedin?: string;
}

export interface VisionMission {
  introduction: string;
  vision: string;
  mission: string;
  objectives: string[];
}

export interface ContactInfo {
  instagram: string;
  linkedin: string;
  email: string;
  contactPerson: string;
  clubWebsite: string;
}

export interface SiteContent {
  announcements: Announcement[];
  events: EventItem[];
  team: TeamMember[];
  faculty: FacultyCoordinator[];
  visionMission: VisionMission;
  contact: ContactInfo;
}
