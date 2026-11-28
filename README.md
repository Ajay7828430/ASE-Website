

1. Tech Stack & Architecture (Django-Centered)

┌─────────────────────────────────────────────────────────────────────────────┐
│                       BROWSER CLIENT (Dark Theme)                           │
│  • Three.js / WebGL: Animated 3D Hero + Interactive Mouse-Shaking Bubbles   │
│  • Tailwind CSS / CSS3: Card "Pop" hover physics & Glassmorphism           │
│  • GSAP + ScrollTrigger: Top Scroll Progress Bar + Team Scroll Page Changer │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ Fetch / CSRF / REST
┌──────────────────────────────────────▼──────────────────────────────────────┐
│                            DJANGO BACKEND                                   │
│  • Django Auth: Master Login (Admin editing modal & full dashboard)         │
│  • Django ORM (SQLite / PostgreSQL): Announcements, Events, Team, Content   │
│  • Django Templates + Static Assets (or decoupled React frontend)           │
└─────────────────────────────────────────────────────────────────────────────┘

  - Backend: Python / Django 5.x with Django Admin and custom authentication for
    the Master Login.
  - Frontend: Django Templates + Tailwind CSS + Vanilla JS / Three.js (or
    React/Vite bundled into Django static).
  - 3D & Canvas Animations: Three.js (for the 3D Hero) and a lightweight 2D
    canvas physics loop for the mouse-shaking background bubbles.
  - Design References:
      - ecellnmit.in: Dark obsidian palette, glowing borders, typography
        hierarchy.
      - disenodivinoclub.netlify.app: Playful interactive block pops, artistic
        cards, and floating elements.
      - gdgnmit.vercel.app/about: Structural layout for Mission, Vision,
        Faculty, and Team domains.

2. Global Interactive Elements

A. Top Scroll Progress Bar & Fixed Header

  - ASE Logo: Placed at the top-left of the fixed header with a glowing backdrop
    filter.
  - Navigation Links: Home, About, I-Solve (Flagship), Join Us.
  - Master Login Trigger: A discrete key/lock icon or "Master Login" button at
    the top-right that opens an authentication modal.
  - Progress Bar: Positioned at top: 0, expanding width: 0% → 100% based on
    document scroll:
    window.addEventListener('scroll', () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      document.getElementById('scroll-progress').style.width = `${progress}%`;
    });

B. Interactive Background: "Mouse-Shaking Bubbles"

A fullscreen canvas background behind all content (pointer-events: none;
z-index: 0; position: fixed).

  - Multiple floating glowing orbs (bubbles) float naturally.
  - When the user moves the mouse, the cursor transmits velocity to nearby
    bubbles, causing them to shake, scatter, and oscillate with physics springs
    before returning to their paths:

// Canvas Particle Physics Concept
class Bubble {
  constructor(x, y, radius) {
    this.x = this.originX = x;
    this.y = this.originY = y;
    this.radius = radius;
    this.vx = 0; this.vy = 0;
  }
  update(mouse) {
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    // Repel and shake if mouse is within 120px
    if (dist < 120) {
      const force = (120 - dist) / 120;
      this.vx -= (dx / dist) * force * 4 + (Math.random() - 0.5) * 5;
      this.vy -= (dy / dist) * force * 4 + (Math.random() - 0.5) * 5;
    }
    // Spring back to origin
    this.vx += (this.originX - this.x) * 0.05;
    this.vy += (this.originY - this.y) * 0.05;
    this.vx *= 0.88; this.vy *= 0.88; // Damping
    this.x += this.vx; this.y += this.vy;
  }
}

C. "Pop-on-Hover" Block Physics

Applied to all cards, banners, and announcement blocks:

  - Tailwind Class: transition-all duration-300 ease-out hover:-translate-y-2
    hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(99,102,241,0.4)]
    hover:border-indigo-500/80
  - Style: High-contrast dark cards (#0e1017) with glass borders (border
    border-white/10) that snap toward the screen on mouse enter.

3. Page 1: Home Page Breakdown

┌─────────────────────────────────────────────────────────────┐
│  1. 3D Animated Hero (Three.js Wireframe/Core + Taglines)   │
├─────────────────────────────────────────────────────────────┤
│  2. Latest Announcements (Live Ticker / Alert Cards)        │
├─────────────────────────────────────────────────────────────┤
│  3. Short About (ASE Identity & ISE Department Affiliation) │
├─────────────────────────────────────────────────────────────┤
│  4. I-Solve Banner & Upcoming Events                        │
├─────────────────────────────────────────────────────────────┤
│  5. Join Call-to-Action (Interactive Form / Discord Link)   │
└─────────────────────────────────────────────────────────────┘

1. Animated 3D Hero

  - 3D Visual: An interactive, continuously rotating 3D Wireframe Icosahedron /
    Cybernetic Software Core rendered via Three.js. It responds to mouse
    movement by tilting its rotational axis.
  - Hero Text:
      - Title: Advanced Software Engineering (ASE)
      - Subtitle: Department of Information Science and Engineering (ISE), Nitte
        Meenakshi Institute of Technology (NMIT)
      - Tagline Placeholder: [Crafting Scalable Code, Engineering Future
        Systems]
      - Action Buttons: Explore Events & Join the Club.

2. Latest Announcements

  - Floating alert cards pulling real-time posts from the Django backend.
  - Example items:
      - 📢 "Registrations opening soon for internal coding hackathon!"
      - 📢 [Blank space for latest circular / technical announcement]

3. Short About

  - A preview leading into the About page with 3 quick statistics:
      - [XX+] Active Student Developers
      - Dept of ISE, NMIT Yelahanka
      - 24-Hour Hackathons & Tech Workshops

4. Upcoming Events & Flagship I-SOLVE Banner

  - Prominent I-Solve Showcase Banner:
      - Header: I-SOLVE 24-Hour Offline Hackathon
      - Association Badges: Bengaluru Traffic Police (BTP), IEEE CS/IT Society
        NMIT, IEEE GRSS NMIT.
      - Official Sponsor & Event Link: Direct CTA button pointing to
        https://i-solve-final.vercel.app/#sponsors.
  - Other Upcoming Events Grid:
      - Card 1: [Event Name: Advanced Web & Microservices - Date: TBA]
      - Card 2: [Event Name: Open Source Git Bootcamp - Date: TBA]

5. Join Call to Action (CTA)

  - High-impact glowing glass banner:
      - "Ready to build scalable software with ASE?"
      - Button: Register as Member (opens student onboarding modal or Google
        Form link).

4. Page 2: About Page & Scroll-Swapping Team Breakdown

┌─────────────────────────────────────────────────────────────┐
│  1. Vision, Mission & Strategic Objectives (GDG NMIT Style) │
├─────────────────────────────────────────────────────────────┤
│  2. Faculty Coordinators (Cards with Department Roles)      │
├─────────────────────────────────────────────────────────────┤
│  3. The Team: "Page-Changing on Scroll" Engine              │
└─────────────────────────────────────────────────────────────┘

1. Vision, Mission & Objectives

  - Styled using glass cards with glowing icons (inspired by
    gdgnmit.vercel.app/about and disenodivinoclub.netlify.app):
      - Vision: [To establish a center of excellence in modern software
        engineering at NMIT...]
      - Mission: [To bridge academia and industry through hands-on hackathons,
        cloud computing, and real-world system architecture...]
      - Objectives:
        1.  Organize 24h hackathons tackling public and industrial challenges
            (e.g., I-Solve).
        2.  Foster peer-led open-source development in the ISE department.
        3.  [Blank space for third departmental objective].

2. Faculty Coordinators

  - Profile cards with dark glass borders that pop on hover:
      - Photo: [Faculty Image Placeholder]
      - Name: [Dr. / Prof. Faculty Coordinator Name]
      - Designation: Faculty Advisor, ASE Club | Dept. of ISE, NMIT
      - Profile links: LinkedIn [Placeholder], Official Email [Placeholder].

3. Team Section: "Scroll-Driven Page Switching"

Instead of standard scrolling, this section locks the screen (scroll-jacking via
GSAP ScrollTrigger.create({ pin: true })) and flips pages/slides per
scroll-wheel tick:

  Scroll 1: Core Leads (President, Vice-President, Secretary)
       ▼
  Scroll 2: Technical Wing (Full-Stack, Cloud, Mobile Leads)
       ▼
  Scroll 3: Design & Media (UI/UX, Video, Branding)
       ▼
  Scroll 4: Operations & Logistics (Events, Outreach)

  - Member Card Features:
      - Circular avatar image with glowing neon ring.
      - Member Name & Sub-Role.
      - Orbital/surrounding social icons: LinkedIn, GitHub, and X (Twitter).
      - Unfilled positions display a clean [Position Open / TBA] placeholder.

5. Master Login & Dynamic Admin System

The Master Login allows privileged coordinators to modify announcements, events,
and team details without editing code.

       [ Master Login Button ]
                 │
                 ▼
       [ Password / OTP Modal ]
                 │
                 ▼
┌────────────────────────────────────────┐
│         Django Session Verified        │
├────────────────────────────────────────┤
│ 1. Inline Quick-Edit Mode:             │
│    Floating pencil icons appear on     │
│    Announcements, I-Solve banner text, │
│    and Team Cards to edit directly.    │
│ 2. One-Click Link to Full Admin:       │
│    `/admin/` panel for full DB CRUD.   │
└────────────────────────────────────────┘

Django Models Structure:

# models.py
from django.db import models

class Announcement(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Event(models.Model):
    title = models.CharField(max_length=200) # e.g. I-Solve Hackathon
    badge = models.CharField(max_length=100, default="Flagship")
    description = models.TextField()
    external_link = models.URLField(blank=True, null=True) # https://i-solve-final.vercel.app/#sponsors
    date = models.CharField(max_length=100, blank=True)

class TeamMember(models.Model):
    DOMAINS = [
        ('core', 'Core Leads'),
        ('tech', 'Technical'),
        ('design', 'Design & Media'),
        ('ops', 'Operations'),
    ]
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    domain = models.CharField(max_length=20, choices=DOMAINS)
    image = models.ImageField(upload_to='team/', blank=True, null=True)
    linkedin_url = models.URLField(blank=True, null=True)
    github_url = models.URLField(blank=True, null=True)
    x_url = models.URLField(blank=True, null=True)

6. Step-by-Step Implementation Roadmap

| Phase                                   | Tasks                                                                                                                                                    |
| :-------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Phase 1: Django Setup**               | Initialize Django project, configure static files, set up models (`Announcement`, `Event`, `TeamMember`), and configure the Master Login authentication. |
| **Phase 2: Visual Canvas**              | Build the fixed header with the **ASE logo** and **scroll progress bar**; create the **mouse-shaking background bubbles** on a canvas layer.             |
| **Phase 3: 3D Hero**                    | Build the Three.js animated wireframe/mesh hero on the Home page with ambient rotation and mouse tracking.                                               |
| **Phase 4: Home Sections**              | Build the pop-on-hover blocks for Announcements, Short About, the **I-Solve banner** (linking to sponsors), and the Join CTA.                            |
| **Phase 5: About & Team Page Switcher** | Create Vision/Mission and Faculty cards; implement GSAP ScrollTrigger to lock and switch team pages on scroll with orbital social buttons.               |
| **Phase 6: Admin Integration**          | Wire up the Master Login modal to enable inline content editing for club leads.                                                                          |

ASE WEBSITE REFINEMENT PROPOSAL AND FRONTEND WORK DIVISION 8-MEMBER TEAM

============================================================ PART 1:
RECOMMENDED WEBSITE REFINEMENTS
============================================================

1.  OVERALL DIRECTION

The existing ASE website concept is strong and should be retained. The
recommended direction is a modern, dark, futuristic technology-club
website that feels professional, interactive, and easy to navigate.

Keep the following existing ideas: - Dark futuristic visual theme. -
Glowing glass-style cards and subtle hover effects. - Three.js animated
hero visual. - Floating interactive background bubbles, used subtly. -
Scroll progress indicator. - Announcements section. - ASE
introduction. - I-Solve flagship event showcase. - Upcoming events. -
Join ASE call-to-action. - Vision, Mission, and Objectives. - Faculty
coordinator profiles. - Student team profiles grouped by domains.

The refinements below improve clarity, usability, consistency, and
performance without changing the main concept.

2.  GLOBAL DESIGN AND NAVIGATION

Recommended navigation: - Home - About - I-Solve - Join Us

Refinements: - Keep the header fixed or sticky, with a clear ASE logo. -
Make the active navigation item visually identifiable. - Use one
consistent font family or a carefully paired heading/body font. - Define
a shared colour palette, spacing scale, card style, border radius, and
button style before development. - Keep the same header, footer,
background treatment, and interaction style across both pages. - Make
the navigation usable on mobile with a compact menu. - Add a clear
footer with ASE identity, department affiliation, useful links, and
social links where available.

3.  HOME PAGE REFINEMENTS

Recommended section order:

A. HERO SECTION - Main heading: Advanced Software Engineering (ASE). -
Subtitle: Department of Information Science and Engineering, NMIT. -
Suggested tagline: “Crafting Scalable Code, Engineering Future
Systems.” - Include two clear buttons: “Explore Events” and “Join
ASE”. - Retain the Three.js wireframe/core animation. - Keep the text
readable and make sure the 3D visual does not compete with it. - Provide
a lightweight fallback for devices that cannot run the animation
smoothly.

B. LATEST ANNOUNCEMENTS - Display the latest three announcements as
cards. - Include a title, short description, date, and category where
relevant. - Add a “View All” link if there are more announcements. -
Avoid a fast-moving ticker if it makes information difficult to read.

C. ABOUT ASE PREVIEW - Add a short, clear introduction explaining what
ASE is and what it does. - Include a button linking to the full About
page. - Use only verified statistics. Possible statistics include active
members, events conducted, and projects completed. - If reliable figures
are not available, omit the statistics rather than displaying invented
numbers.

D. I-SOLVE FLAGSHIP SHOWCASE - Give I-Solve a visually prominent
banner. - Include a short description, event highlights, and suitable
photographs. - Include a button linking to the official I-Solve
website. - Show partner or association logos only when their use and
affiliation are confirmed.

E. UPCOMING EVENTS - Use a consistent event-card design. - Include event
name, date or “Date to be announced”, a short description, and a
relevant link. - Do not show sample events as confirmed events.

F. JOIN ASE CALL-TO-ACTION - End the page with a clear invitation to
join or participate. - Link to the approved registration form or
official contact channel. - Do not display a non-functional registration
button.

4.  ABOUT PAGE REFINEMENTS

Recommended section order:

A. ABOUT ASE - Explain the purpose of ASE. - State its connection to the
Information Science and Engineering department. - Describe the
activities and learning opportunities it supports.

B. VISION, MISSION, AND OBJECTIVES - Present Vision and Mission in
separate cards. - Add three or four concise, meaningful objectives. -
Use simple icons and short text rather than long paragraphs. - Ensure
the wording is approved by the club or faculty coordinator.

C. FACULTY COORDINATORS - Use consistent profile cards. - Include
photograph, name, designation, and approved contact or profile links. -
Use the same image dimensions and text alignment for every card. - Do
not publish personal contact information without permission.

D. CORE TEAM - Present leadership roles such as President,
Vice-President, and Secretary. - Include name, role, photograph, and
approved social links. - Keep card dimensions consistent.

E. TECHNICAL TEAM - Group relevant roles such as Full-Stack Development,
Cloud Computing, and Mobile Development. - Show team leads and members
only where details are confirmed.

F. DESIGN, MEDIA, AND OPERATIONS - Group UI/UX, video, media, branding,
events, logistics, and outreach roles as applicable. - Use clear domain
headings so visitors can understand the team structure.

G. TEAM NAVIGATION - Prefer normal page scrolling with smooth section
transitions or scroll snapping. - Avoid forcing visitors to move through
locked, scroll-controlled slides. - Ensure all team sections remain
accessible by keyboard, touch, and ordinary scrolling.

5.  INTERACTION AND VISUAL REFINEMENTS

-   Use hover effects as subtle feedback, not as the only way to reveal
    important information.
-   Keep animations short and consistent.
-   Avoid excessive glow, movement, or parallax effects.
-   Make buttons visibly interactive and provide clear hover/focus
    states.
-   Ensure text has sufficient contrast against dark backgrounds.
-   Respect reduced-motion preferences.
-   Make all sections responsive for desktop, tablet, and mobile.
-   Optimize photographs and 3D assets so the website loads quickly.
-   Ensure cards do not jump or change size unpredictably on hover.
-   Keep content readable even when animations are disabled.

6.  CONTENT AND QUALITY CHECKS

Before publishing: - Verify all faculty and student names, designations,
and photographs. - Verify event dates, descriptions, partner names, and
external links. - Replace every placeholder with approved information or
remove it. - Check spelling, grammar, capitalization, and consistent use
of “ASE” and “I-Solve”. - Test every button and navigation link. - Check
the website at desktop, tablet, and mobile screen sizes. - Test keyboard
navigation and visible focus indicators. - Check that the website
remains understandable when animations are disabled.

============================================================ PART 2:
FRONTEND WORK DIVISION – 8 MEMBERS
============================================================

SCOPE: This division covers only the frontend design and implementation
of the Home and About pages. Backend development, database models,
authentication, admin dashboard, and API integration are intentionally
excluded for now.

HOME PAGE – 3 MEMBERS

MEMBER 1: HEADER, NAVIGATION, HERO, AND GLOBAL VISUAL STYLE

Responsibilities: 1. Create the ASE logo placement and website header.
2. Build the navigation links: Home, About, I-Solve, and Join Us. 3.
Make the header responsive, including a mobile navigation menu. 4.
Create the hero section with the ASE title, department subtitle,
tagline, and action buttons. 5. Build the Three.js animated
wireframe/core visual. 6. Add the scroll progress indicator. 7. Define
shared visual styles such as fonts, colours, buttons, spacing, and card
styling. 8. Coordinate the shared visual style with all other members.

Deliverables: - Responsive header and navigation. - Completed hero
section. - Scroll progress indicator. - Shared visual-style guide or CSS
variables.

MEMBER 2: ANNOUNCEMENTS, ABOUT PREVIEW, AND STATISTICS

Responsibilities: 1. Design the Latest Announcements section. 2. Create
reusable announcement cards with title, date, category, and short
description. 3. Add a View All link or section navigation where
appropriate. 4. Create the short About ASE preview. 5. Add a link or
button to the full About page. 6. Design statistics cards using verified
information only. 7. Ensure the section works on desktop, tablet, and
mobile.

Deliverables: - Announcements section. - About ASE preview. - Statistics
section. - Responsive card layouts.

MEMBER 3: I-SOLVE, UPCOMING EVENTS, AND JOIN ASE

Responsibilities: 1. Design the main I-Solve showcase banner. 2. Add
event highlights and suitable photographs. 3. Add a link to the official
I-Solve website. 4. Design the Upcoming Events section and event cards.
5. Create the Join ASE call-to-action section. 6. Add approved
registration, contact, or social links. 7. Ensure all buttons and
external links work.

Deliverables: - I-Solve showcase. - Upcoming Events section. - Join ASE
call-to-action. - Responsive event layouts.

ABOUT PAGE – 5 MEMBERS

MEMBER 4: ABOUT ASE, VISION, MISSION, AND OBJECTIVES

Responsibilities: 1. Create the About ASE introduction section. 2.
Explain ASE’s purpose and department affiliation using approved content.
3. Design separate Vision and Mission cards. 4. Create the Objectives
section. 5. Use consistent icons, typography, spacing, and card styles.
6. Make the layout responsive.

Deliverables: - About ASE introduction. - Vision and Mission sections. -
Objectives section.

MEMBER 5: FACULTY COORDINATORS

Responsibilities: 1. Design the Faculty Coordinators section. 2. Create
reusable faculty profile cards. 3. Add approved photographs, names, and
designations. 4. Add official email or professional profile links where
permitted. 5. Maintain consistent image sizes and card layouts. 6. Make
the section responsive.

Deliverables: - Faculty coordinator section. - Consistent faculty
profile cards.

MEMBER 6: CORE TEAM

Responsibilities: 1. Design the Core Team section. 2. Create profile
cards for President, Vice-President, Secretary, and other approved
leadership roles. 3. Add names, roles, photographs, and approved social
links. 4. Use a consistent card layout. 5. Ensure the section is
responsive.

Deliverables: - Core Team section. - Reusable leadership profile cards.

MEMBER 7: TECHNICAL TEAM

Responsibilities: 1. Design the Technical Team section. 2. Organize the
team into relevant domains. 3. Include Full-Stack Development, Cloud
Computing, and Mobile Development where applicable. 4. Create consistent
member and team-lead cards. 5. Add approved profile links. 6. Ensure the
layout works on different screen sizes.

Deliverables: - Technical Team section. - Domain headings and profile
cards.

MEMBER 8: DESIGN, MEDIA, AND OPERATIONS TEAMS

Responsibilities: 1. Design the Design and Media team section. 2.
Include UI/UX, Video, and Branding roles where applicable. 3. Design the
Operations and Logistics team section. 4. Include Events and Outreach
roles where applicable. 5. Create consistent profile cards and section
headings. 6. Add approved social links. 7. Ensure the sections are
responsive.

Deliverables: - Design and Media section. - Operations and Logistics
section. - Reusable profile-card layouts.

============================================================ PART 3:
TEAM COORDINATION AND INTEGRATION
============================================================

1.  COMMON DESIGN RULES

-   All eight members must follow the same colour palette, typography,
    spacing, and button styles.
-   Use consistent section headings and card designs.
-   Agree on the same page width and responsive breakpoints.
-   Share reusable CSS classes or components instead of creating
    different versions of the same element.
-   Use the same header and footer across the website.

2.  FILE AND COMPONENT ORGANIZATION

-   Keep Home page sections in clearly named files or components.
-   Keep About page sections in clearly named files or components.
-   Avoid editing another member’s component without coordinating first.
-   Agree on file names, class names, and component interfaces before
    implementation.
-   Keep images and other assets organized in shared folders.

3.  SUGGESTED WORK ORDER

Stage 1 – Planning: - Agree on the design reference and colour
palette. - Finalize the content and section order. - Decide common
fonts, buttons, cards, and spacing. - Agree on the project folder
structure.

Stage 2 – Individual Development: - Members 1–3 develop the Home page
sections. - Members 4–8 develop the About page sections. - Each member
tests their own section before integration.

Stage 3 – Integration: - Combine all sections into the two pages. -
Ensure the header and footer are consistent. - Resolve CSS conflicts and
layout differences. - Check that navigation and section links work.

Stage 4 – Testing: - Test desktop, tablet, and mobile layouts. - Check
all buttons, links, images, and animations. - Check loading speed and
readability. - Fix visual inconsistencies and broken layouts.

4.  IMPORTANT DIVISION RULE

Each member owns the frontend section listed under their role. Shared
styling and final integration must be coordinated, not independently
redesigned by each person.

Backend work is outside the scope of this current eight-member frontend
division and can be planned separately later.

============================================================ FINAL
RECOMMENDATION
============================================================

Retain the original ASE website concept and implement the refinements in
this document. The strongest version of the website will combine a
visually engaging Home page with an informative About page, consistent
design across all sections, responsive layouts, and restrained
animations.

The proposed division gives all eight members a clear frontend
contribution: - 3 members for Home. - 5 members for About.

Backend responsibilities are deliberately left unassigned for now.

