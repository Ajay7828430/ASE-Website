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
  domain: 'Core' | 'Technical' | 'Design & Media' | 'Operations & Logistics';
  image: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface FacultyCoordinator {
  id: string;
  name: string;
  designation: string;
  department: string;
  image: string;
  email: string;
  linkedin?: string;
}

export interface VisionMission {
  vision: string;
  mission: string;
  objectives: string[];
}

export interface SiteContent {
  announcements: Announcement[];
  events: EventItem[];
  team: TeamMember[];
  faculty: FacultyCoordinator[];
  visionMission: VisionMission;
}
