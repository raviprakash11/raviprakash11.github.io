import type { Badge, ContactItem, NavItem, Outcome, Project, Service, Skill, Social, Stat } from '@/types';

const BIN = 'https://raw.githubusercontent.com/raviprakash11/bin/master';

export const SITE = {
  name: 'Ravi Prakash',
  tagline: 'Software Engineer crafting fast, scalable web applications, with a growing focus on AI-driven solutions.',
  logo: `${BIN}/brandmainlogo.png`,
  heroImage: `${BIN}/banner.jpg`,
  aboutImage: `${BIN}/guitar1.jpg`,
  parallaxImage: `${BIN}/01.jpg`,
  cv: '', // add a path like '/Ravi_Prakash_CV.pdf' (file in /public) to enable the CV button
  copyright: `© ${new Date().getFullYear()} Ravi Prakash. All rights reserved.`,
} as const;

export const NAV: NavItem[] = [
  { label: 'Home', href: '#body' },
  { label: 'About', href: '#about' },
  { label: 'Tech Stack', href: '#techstack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIALS: Social[] = [
  { icon: 'icon-social-instagram', href: 'https://www.instagram.com/__raviprakash' },
  { icon: 'icon-social-github', href: 'https://www.github.com/raviprakash11/' },
  { icon: 'icon-social-linkedin', href: 'https://www.linkedin.com/in/raviprakash11/' },
];


// **double asterisks** = <strong>
export const ABOUT = {
  eyebrow: 'About Me',
  title: 'An engineer who sweats the details, for the people who use them.',
  paragraphs: [
    'I’m a **software engineer with 5+ years of experience** designing and building fast, scalable web applications. I hold a **B.Tech in Computer Science and Engineering** from **Manipal Institute of Technology**, and I specialise in **React.js, TypeScript and Vue.js**, backed by a strong grounding in **data structures and algorithms**.',
    'I write clean, maintainable code that serves business goals and makes the product better for the end user. I stay close to the craft by solving problems and sharing solutions with the **LeetCode** community, and I’m actively exploring how **AI** can be woven into modern products.',
  ],
  stats: [
    { value: '5+', label: 'Years of experience' },
    { value: 'B.Tech', label: 'Computer Science, Manipal Institute of Technology' },
    { value: 'DSA', label: 'Active problem solver on LeetCode' },
  ] as Stat[],
  beyondTitle: 'Beyond the code',
  beyond: 'Travelling, trekking, cooking, reading and music keep me curious and grounded. I’m also writing a self-help book that blends storytelling with practical life lessons.',
  interests: ['Travel', 'Trekking', 'Cooking', 'Reading', 'Music'],
  cta: 'Download CV',
};

export const SKILLS: Skill[] = [
  { label: 'UI Development', level: 80 },
  { label: 'Backend Development', level: 70 },
  { label: 'Full-Stack Development', level: 90 },
];

export const SERVICES: Service[] = [
  { icon: 'icon-mustache', colClass: 'col-md-3 col-sm-6 md-margin-b-4', title: 'Frontend Development', text: 'Responsive, accessible and polished interfaces built with React, Vue.js, TypeScript and modern CSS.' },
  { icon: 'icon-screen-tablet', colClass: 'col-md-3 col-sm-6 md-margin-b-4', featured: true, title: 'Software Consulting', text: 'Practical guidance on architecture, technology choices and engineering practices to improve scalability and performance.' },
  { icon: 'icon-chemistry', colClass: 'col-md-3 col-sm-6 sm-margin-b-4', title: 'Backend Development', text: 'Reliable server-side logic, databases and APIs using Node.js, Django or Spring Boot.' },
  { icon: 'icon-badge', colClass: 'col-md-3 col-sm-6', title: 'DevOps', text: 'CI/CD pipelines, automated deployments and cloud infrastructure with Docker, Kubernetes and AWS.' },
];

export const TECHSTACK_INTRO = {
  eyebrow: 'Tech Stack',
  title: 'The tools I reach for to ship real products.',
  text: 'From polished interfaces to dependable back ends and automated delivery, this is the toolbox behind the work.',
};

export const PROJECTS_INTRO = {
  eyebrow: 'Projects',
  title: 'Products and tools I’ve designed and built.',
  text: 'A selection of work, from web apps to developer tooling and machine learning.',
};

export const CERTIFICATES_INTRO = {
  eyebrow: 'Certificates',
  title: 'Credentials that back up the craft.',
  text: 'Cloud, data and systems certifications from AWS, Microsoft and Red Hat.',
};

export const PROJECTS: Project[] = [
  { title: 'My Online Editor', tag: 'Web Application', image: `${BIN}/imac.png`, repo: 'https://github.com/raviprakash11/CodeEditor', demo: 'https://myonlineeditor.vercel.app/', text: 'A browser-based code editor that supports many programming languages. Write, edit and share code through a clean, distraction-free interface, and download your work locally.' },
  { title: 'Soft Logger', tag: 'Maven Plugin', image: `${BIN}/desktop.jpg`, repo: 'https://github.com/raviprakash11/soft-logger', demo: 'https://github.com/raviprakash11/soft-logger', text: 'A Java Maven plugin that streamlines log management for automated test execution, making runs easier to track and debug.' },
  { title: 'CCFDS', tag: 'Machine Learning', image: 'https://raw.githubusercontent.com/raviprakash11/pics/master/imgs/pic5.jpg', repo: 'https://github.com/raviprakash11/CreditCardFraudDetectionSystem', demo: 'https://github.com/raviprakash11/CreditCardFraudDetectionSystem', text: 'A credit card fraud detection system. It learns from historical transactions and flags new ones as legitimate or potentially fraudulent.' },
];

export const BADGES: Badge[] = [
  { src: '/img/badges/aws-ccp.png', alt: 'AWS Certified Cloud Practitioner' },
  { src: '/img/badges/az-900.png', alt: 'Microsoft Azure Fundamentals (AZ-900)' },
  { src: '/img/badges/dp-203.png', alt: 'Microsoft Azure Data Engineer Associate (DP-203)' },
  { src: '/img/badges/az-tech.png', alt: 'Microsoft Azure Technical Workshop participant' },
  { src: '/img/badges/rhcsa.png', alt: 'Red Hat Certified System Administrator (RHCSA)' },
];

export const BANNER = {
  eyebrow: 'Selected Outcomes',
  title: 'From idea to working product',
  text: 'Across web, data and tooling, I focus on shipping solutions that are dependable, efficient and easy to maintain.',
  items: [
    { icon: 'icon-screen-desktop', title: 'React Applications', text: 'Responsive, high-performance interfaces that deliver a seamless user experience.' },
    { icon: 'icon-graph', title: 'Machine Learning', text: 'A predictive model that turns historical data into reliable decisions.' },
    { icon: 'icon-wrench', title: 'Build Automation', text: 'A custom Maven plugin that automates build processes and improves team efficiency.' },
  ] as Outcome[],
};

export const CONTACT = {
  eyebrow: 'Contact',
  title: 'Let’s build something great together',
  text: 'I’m currently open to freelance projects. Share a few details about what you have in mind and I’ll get back to you within 12–24 hours.',
  cta: 'Send me an email',
  ctaHref: 'mailto:workxravi@gmail.com',
};

export const CONTACT_ITEMS: ContactItem[] = [
  { label: 'Location', value: 'Bengaluru, India', icon: 'icon-location-pin' },
  { label: 'Email', value: 'workxravi@gmail.com', icon: 'icon-envelope', href: 'mailto:workxravi@gmail.com' },
  { label: 'LinkedIn', value: 'in/raviprakash11', icon: 'icon-social-linkedin', href: 'https://www.linkedin.com/in/raviprakash11/' },
  { label: 'Website', value: 'raviprakash.netlify.app', icon: 'icon-globe', href: 'https://raviprakash.netlify.app' },
];
