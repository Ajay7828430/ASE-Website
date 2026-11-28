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
<<<<<<< HEAD
  domain: 'Core' | 'Technical' | 'Design & Media' | 'Operations & Logistics';
  image: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
=======
  domain: 'Tech' | 'PR and Marketing' | 'Media' | 'Design' | 'Documentation' | 'Research' | 'Core';
  dept: string;
  year: string;
  image?: string;
  github?: string;
  linkedin?: string;
>>>>>>> home-ajay
}

export interface FacultyCoordinator {
  id: string;
  name: string;
  designation: string;
  department: string;
<<<<<<< HEAD
  image: string;
=======
  image?: string;
>>>>>>> home-ajay
  email: string;
  linkedin?: string;
}

export interface VisionMission {
<<<<<<< HEAD
=======
  introduction: string;
>>>>>>> home-ajay
  vision: string;
  mission: string;
  objectives: string[];
}

<<<<<<< HEAD
=======
export interface ContactInfo {
  instagram: string;
  linkedin: string;
  email: string;
  contactPerson: string;
  clubWebsite: string;
}

>>>>>>> home-ajay
export interface SiteContent {
  announcements: Announcement[];
  events: EventItem[];
  team: TeamMember[];
  faculty: FacultyCoordinator[];
  visionMission: VisionMission;
<<<<<<< HEAD
=======
  contact: ContactInfo;
>>>>>>> home-ajay
}
