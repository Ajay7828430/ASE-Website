import { SiteContent } from '../types';

export const initialSiteContent: SiteContent = {
  announcements: [
    {
      id: 'ann-1',
      title: 'I-SOLVE 24-Hour Offline Hackathon Registrations Open',
      description: 'Join the premier 24-hour coding challenge in association with Bengaluru Traffic Police & IEEE CS/IT Society.',
      date: 'March 15-16, 2026',
      category: 'Hackathon',
      link: 'https://i-solve-final.vercel.app',
      linkText: 'Register Now'
    },
    {
      id: 'ann-2',
      title: 'Advanced Git & Open Source DevOps Workshop',
      description: 'Master branch strategies, CI/CD pipelines, and contributing to open source repositories.',
      date: 'April 02, 2026',
      category: 'Workshop',
      linkText: 'Details Soon'
    },
    {
      id: 'ann-3',
      title: 'ASE Core & Technical Team Recruitment 2026',
      description: 'Passionate developers, designers, and researchers from ISE department can apply.',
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
    }
  ],
  visionMission: {
    introduction: 'The ASE Club at NMIT is a student-focused technical community that aims to encourage learning, collaboration and technical exploration of trending technologies. Through events, technical sessions and collaborative activities, the club provides students with opportunities to develop technical knowledge, creativity, teamwork and problem-solving skills.',
    vision: 'To build an active and collaborative student tech community that promotes excellence, innovation and continuous learning.',
    mission: 'To provide students with opportunities to learn trending technologies, gain practical experience, collaborate across domains and participate in meaningful technical activities.',
    objectives: [
      'Encourage hands-on learning through workshops, projects and technical events.',
      'Create opportunities for students to explore different technology domains.',
      'Promote teamwork, innovation, communication and problem-solving.',
      'To Initiate leadership qualities in students.'
    ]
  },
  faculty: [
    {
      id: 'fac-1',
      name: 'Deepika K M',
      designation: 'Assistant Professor',
      department: 'Information Science Engineering',
      email: 'deepika.km@nmit.ac.in',
      linkedin: 'https://linkedin.com'
    }
  ],
  team: [
    // Core Committee
    { id: 'c-1', name: 'AKSHAT SHAURYA', role: 'PRESIDENT', domain: 'Core', dept: 'ISE', year: '3' },
    { id: 'c-2', name: 'SRAYA DUTTA', role: 'VICE PRESIDENT', domain: 'Core', dept: 'CSE', year: '3' },
    { id: 'c-3', name: 'RUTVI ANIL GOKAK', role: 'GENERAL SECRETARY', domain: 'Core', dept: 'ISE', year: '3' },

    // Tech
    { id: 't-1', name: '[Domain lead]', role: 'Domain Lead', domain: 'Tech', dept: '-', year: '-' },
    { id: 't-2', name: 'YANGALA KRISHNA HARSHITH', role: 'MEMBER', domain: 'Tech', dept: 'CSE', year: '1' },
    { id: 't-3', name: 'SUHAS B', role: 'MEMBER', domain: 'Tech', dept: 'ISE', year: '1' },
    { id: 't-4', name: 'MOKSH KARAMCHANDANI', role: 'MEMBER', domain: 'Tech', dept: 'CSE', year: '1' },
    { id: 't-5', name: 'SNEHANS PRADEEP', role: 'MEMBER', domain: 'Tech', dept: 'CSE', year: '1' },
    { id: 't-6', name: 'ANSHIKA SAH', role: 'MEMBER', domain: 'Tech', dept: 'ISE', year: '1' },
    { id: 't-7', name: 'MUKTHAPURAM VIHARIKA', role: 'MEMBER', domain: 'Tech', dept: 'CSE', year: '1' },
    { id: 't-8', name: 'SHREYA KABADI', role: 'MEMBER', domain: 'Tech', dept: 'CSE', year: '3' },
    { id: 't-9', name: 'SUKHI A GOGI', role: 'MEMBER', domain: 'Tech', dept: 'AIML', year: '2' },
    { id: 't-10', name: 'RUPHA SREE PRAHARSHITHA', role: 'MEMBER', domain: 'Tech', dept: 'CSE', year: '2' },
    { id: 't-11', name: 'AJAY MS', role: 'MEMBER', domain: 'Tech', dept: 'ISE', year: '2' },
    { id: 't-12', name: 'ANIK RAUNIYAR', role: 'MEMBER', domain: 'Tech', dept: 'CSE', year: '3' },

    // PR and Marketing
    { id: 'pr-1', name: '[Domain lead]', role: 'Domain Lead', domain: 'PR and Marketing', dept: '-', year: '-' },
    { id: 'pr-2', name: 'SHIVASHISH', role: 'MEMBER', domain: 'PR and Marketing', dept: 'CSE', year: '2' },
    { id: 'pr-3', name: 'SPANDANA C', role: 'MEMBER', domain: 'PR and Marketing', dept: 'VLSI', year: '1' },
    { id: 'pr-4', name: 'KRISHNA JHA', role: 'MEMBER', domain: 'PR and Marketing', dept: 'ECE', year: '2' },
    { id: 'pr-5', name: 'ANANYA R', role: 'MEMBER', domain: 'PR and Marketing', dept: 'ISE', year: '2' },
    { id: 'pr-6', name: 'SWAYAM V RAO', role: 'MEMBER', domain: 'PR and Marketing', dept: 'CSE', year: '2' },
    { id: 'pr-7', name: 'MANYA PR', role: 'MEMBER', domain: 'PR and Marketing', dept: 'ECE', year: '2' },
    { id: 'pr-8', name: 'KAVYA PATIL', role: 'MEMBER', domain: 'PR and Marketing', dept: 'ECE', year: '2' },
    { id: 'pr-9', name: 'AAYUS RAJ', role: 'MEMBER', domain: 'PR and Marketing', dept: 'ISE', year: '3' },
    { id: 'pr-10', name: 'MANIKYA SHIVANSH', role: 'MEMBER', domain: 'PR and Marketing', dept: 'ISE', year: '3' },
    { id: 'pr-11', name: 'HARSHIT', role: 'MEMBER', domain: 'PR and Marketing', dept: 'MEC', year: '2' },

    // Media
    { id: 'm-1', name: 'AKSHAT SHAURYA', role: 'Domain Lead', domain: 'Media', dept: 'ISE', year: '3' },
    { id: 'm-2', name: 'ETASHA KABATE', role: 'MEMBER', domain: 'Media', dept: 'ISE', year: '2' },
    { id: 'm-3', name: 'SANJANA', role: 'MEMBER', domain: 'Media', dept: 'ISE', year: '2' },
    { id: 'm-4', name: 'MADINENI NEA', role: 'MEMBER', domain: 'Media', dept: 'AIDS', year: '2' },
    { id: 'm-5', name: 'JYOTHSNA M', role: 'MEMBER', domain: 'Media', dept: 'ISE', year: '2' },
    { id: 'm-6', name: 'SHISTI KUMARI', role: 'MEMBER', domain: 'Media', dept: 'CSE', year: '3' },
    { id: 'm-7', name: 'SUVIDHA HEGDE', role: 'MEMBER', domain: 'Media', dept: 'ECE', year: '2' },
    { id: 'm-8', name: 'AAKANKSHA SINGH', role: 'MEMBER', domain: 'Media', dept: 'CSE', year: '1' },
    { id: 'm-9', name: 'CHANDAN', role: 'MEMBER', domain: 'Media', dept: 'ECE', year: '2' },
    { id: 'm-10', name: 'ISHIKA RAJPUT', role: 'MEMBER', domain: 'Media', dept: 'ISE', year: '2' },
    { id: 'm-11', name: 'RAKSHITA HEGDE', role: 'MEMBER', domain: 'Media', dept: 'CSBS', year: '2' },
    { id: 'm-12', name: 'DIVYA', role: 'MEMBER', domain: 'Media', dept: 'CSBS', year: '2' },

    // Design
    { id: 'd-1', name: '[Domain lead]', role: 'Domain Lead', domain: 'Design', dept: '-', year: '-' },
    { id: 'd-2', name: 'M SHRUTHI', role: 'MEMBER', domain: 'Design', dept: 'ISE', year: '2' },
    { id: 'd-3', name: 'KONANKI SUHITHA', role: 'MEMBER', domain: 'Design', dept: 'ISE', year: '2' },
    { id: 'd-4', name: 'LIKITHA S', role: 'MEMBER', domain: 'Design', dept: 'ISE', year: '2' },
    { id: 'd-5', name: 'UDAYKIRAN K', role: 'MEMBER', domain: 'Design', dept: 'VLSI', year: '1' },
    { id: 'd-6', name: 'MANIRATHNA', role: 'MEMBER', domain: 'Design', dept: 'ISE', year: '2' },
    { id: 'd-7', name: 'SOUMYA', role: 'MEMBER', domain: 'Design', dept: 'ISE', year: '2' },
    { id: 'd-8', name: 'SANSKRITI', role: 'MEMBER', domain: 'Design', dept: 'CSE', year: '3' },
    { id: 'd-9', name: 'SARVESH', role: 'MEMBER', domain: 'Design', dept: 'AIDS', year: '2' },
    { id: 'd-10', name: 'HEMANTH KUMAR V', role: 'MEMBER', domain: 'Design', dept: 'CSE', year: '2' },
    { id: 'd-11', name: 'ANOUSHA NOUSHAD', role: 'MEMBER', domain: 'Design', dept: 'AIML', year: '2' },
    { id: 'd-12', name: 'TIYA JAISWAL', role: 'MEMBER', domain: 'Design', dept: 'CSE', year: '1' },
    { id: 'd-13', name: 'KETHEPALLI SHREE', role: 'MEMBER', domain: 'Design', dept: 'ISE', year: '2' },

    // Documentation
    { id: 'doc-1', name: 'SHREEYA ATTRI', role: 'Domain Lead', domain: 'Documentation', dept: '-', year: '-' },
    { id: 'doc-2', name: 'PRADHYUN KUMAR', role: 'MEMBER', domain: 'Documentation', dept: 'ISE', year: '1' },
    { id: 'doc-3', name: 'ANANYA', role: 'MEMBER', domain: 'Documentation', dept: 'ISE', year: '2' },
    { id: 'doc-4', name: 'SYED MOHAMMED RAIHAN', role: 'MEMBER', domain: 'Documentation', dept: 'CSE', year: '2' },
    { id: 'doc-5', name: 'TANUDEEP', role: 'MEMBER', domain: 'Documentation', dept: 'CSE', year: '2' },
    { id: 'doc-6', name: 'JANAVI', role: 'MEMBER', domain: 'Documentation', dept: 'ISE', year: '2' },
    { id: 'doc-7', name: 'PRAKHAR SINGH', role: 'MEMBER', domain: 'Documentation', dept: 'ISE', year: '2' },
    { id: 'doc-8', name: 'ADITYA KR GUPTA', role: 'MEMBER', domain: 'Documentation', dept: 'CSE', year: '3' },

    // Research
    { id: 'res-1', name: '[Domain lead]', role: 'Domain Lead', domain: 'Research', dept: '-', year: '-' },
    { id: 'res-2', name: 'CHETAN SURYA', role: 'MEMBER', domain: 'Research', dept: 'ISE', year: '2' },
    { id: 'res-3', name: 'ANANYA', role: 'MEMBER', domain: 'Research', dept: 'ISE', year: '2' },
    { id: 'res-4', name: 'SHAMBHAVI KUMARI', role: 'MEMBER', domain: 'Research', dept: 'ISE', year: '1' },
    { id: 'res-5', name: 'ADITYA RAJ', role: 'MEMBER', domain: 'Research', dept: 'CSE', year: '1' },
    { id: 'res-6', name: 'ARYAN KUMAR', role: 'MEMBER', domain: 'Research', dept: 'CSE', year: '3' },
    { id: 'res-7', name: 'ANANYA GOYAL', role: 'MEMBER', domain: 'Research', dept: 'CSE', year: '3' },
    { id: 'res-8', name: 'JANAVI ASHOK KAMEPALLI', role: 'MEMBER', domain: 'Research', dept: 'CSE', year: '2' },
    { id: 'res-9', name: 'ANUSHKA YADAV', role: 'MEMBER', domain: 'Research', dept: 'ISE', year: '3' }
  ],
  contact: {
    instagram: 'https://www.instagram.com/ase.nmit/',
    linkedin: 'https://www.linkedin.com/in/ase-nmit-48b2b52b2/',
    email: 'ase.ise@nmit.ac.in',
    contactPerson: 'Deepika K M (Faculty Advisor)',
    clubWebsite: 'https://ais-dev-att5e3flvuugpjqkqpbb5h-924322689984.asia-east1.run.app'
  }
};
