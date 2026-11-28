import { SiteContent } from '../types';

export const initialSiteContent: SiteContent = {
  announcements: [
    {
      id: 'ann-1',
      title: 'I-SOLVE 24-Hour Offline Hackathon Registrations Open',
      description: 'Join the premier 24-hour coding challenge in association with Bengaluru Traffic Police & IEEE CS/IT. Solve real-world urban and tech problems.',
      date: 'March 15-16, 2026',
      category: 'Hackathon',
      link: 'https://i-solve-final.vercel.app',
      linkText: 'Register Now'
    },
    {
      id: 'ann-2',
      title: 'Advanced Git & Open Source DevOps Workshop',
      description: 'Master branch strategies, CI/CD pipelines, and contributing to large-scale open source repositories with senior student leads.',
      date: 'April 02, 2026',
      category: 'Workshop',
      linkText: 'Details Soon'
    },
    {
      id: 'ann-3',
      title: 'ASE Core & Technical Team Recruitment 2026',
      description: 'Passionate developers, UI/UX designers, and cloud architects from ISE department can apply to join the executive wing.',
      date: 'Open Until April 10',
      category: 'Recruitment',
      linkText: 'Apply Here'
    }
  ],
  events: [
    {
      id: 'evt-1',
      title: 'I-SOLVE Flagship 24-Hour Hackathon',
      date: 'March 15 - 16, 2026',
      description: 'Our annual flagship hackathon bringing together 500+ developers, innovators, and industry mentors at NMIT campus.',
      status: 'Upcoming',
      category: 'Flagship Hackathon',
      location: 'NMIT Campus, Bengaluru',
      badge: '50K+ Prize Pool',
      registerUrl: 'https://i-solve-final.vercel.app'
    },
    {
      id: 'evt-2',
      title: 'Cloud Native Microservices Bootcamp',
      date: 'April 18, 2026',
      description: 'Hands-on session on Docker, Kubernetes, and scalable Go/Node backend architectures.',
      status: 'Upcoming',
      category: 'Technical Workshop',
      location: 'ISE Seminar Hall, NMIT'
    },
    {
      id: 'evt-3',
      title: 'AI Code Generation & LLM Fine-Tuning Seminar',
      date: 'May 05, 2026',
      description: 'Exploring modern transformer models, RAG systems, and efficient prompt engineering for software engineering.',
      status: 'Upcoming',
      category: 'Guest Lecture',
      location: 'Auditorium Block 2'
    }
  ],
  team: [
    // Core Leads
    {
      id: 'tm-1',
      name: 'Aditya Sharma',
      role: 'President & Founder Lead',
      domain: 'Core',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    },
    {
      id: 'tm-2',
      name: 'Ananya Rao',
      role: 'Vice-President',
      domain: 'Core',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'tm-3',
      name: 'Rohan Verma',
      role: 'Secretary & Operations Lead',
      domain: 'Core',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com'
    },
    // Technical Wing
    {
      id: 'tm-4',
      name: 'Karthik Hegde',
      role: 'Lead Full-Stack Architect',
      domain: 'Technical',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'tm-5',
      name: 'Shruthi Patil',
      role: 'Cloud & DevOps Lead',
      domain: 'Technical',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'tm-6',
      name: 'Varun Kumar',
      role: 'Systems & Algorithms Lead',
      domain: 'Technical',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com'
    },
    // Design & Media
    {
      id: 'tm-7',
      name: 'Sneha Nambiar',
      role: 'UI/UX Design Lead',
      domain: 'Design & Media',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'tm-8',
      name: 'Manoj Gowda',
      role: 'Media & Video Production Head',
      domain: 'Design & Media',
      image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400',
      linkedin: 'https://linkedin.com'
    },
    // Operations & Logistics
    {
      id: 'tm-9',
      name: 'Pooja Nayak',
      role: 'Events & Sponsorship Head',
      domain: 'Operations & Logistics',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'tm-10',
      name: 'Nikhil Kashyap',
      role: 'Outreach & Logistics Lead',
      domain: 'Operations & Logistics',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      linkedin: 'https://linkedin.com'
    }
  ],
  faculty: [
    {
      id: 'fac-1',
      name: 'Dr. Pushpa S.',
      designation: 'Professor & Head of Department',
      department: 'Dept. of Information Science & Engineering, NMIT',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      email: 'pushpa.s@nmit.ac.in',
      linkedin: 'https://linkedin.com'
    },
    {
      id: 'fac-2',
      name: 'Prof. Rajesh Kumar M.',
      designation: 'Faculty Advisor, ASE Club',
      department: 'Dept. of Information Science & Engineering, NMIT',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
      email: 'rajesh.kumar@nmit.ac.in',
      linkedin: 'https://linkedin.com'
    }
  ],
  visionMission: {
    vision: 'To establish a premier center of excellence in modern software engineering, cloud architecture, and open-source innovation at Nitte Meenakshi Institute of Technology.',
    mission: 'To bridge academia and industry by empowering student developers with hands-on systems design, robust coding practices, and real-world hackathon problem-solving.',
    objectives: [
      'Organize high-impact 24-hour hackathons (such as I-SOLVE) addressing civic and industrial engineering challenges.',
      'Foster peer-led open-source software development and cloud-native systems mastery within the ISE department.',
      'Connect students with industry leaders through technical workshops, mentorship programs, and architectural design reviews.'
    ]
  }
};
