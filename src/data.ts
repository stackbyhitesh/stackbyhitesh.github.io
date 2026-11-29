// All website content lives here. Edit this file to update the site.
import type { Achievement, Degree, Step, HeroCopy, Job, Pair, Profile, Project, Service, SkillGroup, Stat, Testimonial } from './types';

export const profile: Profile = {
  name: 'Hitesh Chaudhari',
  location: 'Bengaluru',
  hometown: 'Mumbai',
  email: 'chaudharihitesh57@gmail.com',
  phone: '+91 82689 46878',
  status: 'Open to new full-time roles',
  tel: '+918268946878',
  // WhatsApp opens with this message already typed.
  whatsapp: 'https://wa.me/918268946878?text=' + encodeURIComponent('Hi Hitesh, I came across your portfolio and would like to connect.'),
  linkedin: 'https://linkedin.com/in/eng-hitesh-chaudhari',
  // The resume PDF lives in the public folder. To update it, replace public/Hitesh_Chaudhari_Resume.pdf (same name).
  // Set this to '' to hide every resume button.
  resume: './Hitesh_Chaudhari_Resume.pdf',
  // Optional: add full https links to show them automatically.
  github: '',    // e.g. 'https://github.com/your-username'
  calendar: '',  // e.g. 'https://cal.com/your-name/15min' adds a "Book a 15-min call" link
};

// The contact form sends mail to profile.email through FormSubmit (free, no key or sign-up).
// One-time step after the site is live: send yourself a test message from the form, then open the
// email FormSubmit sends to this address and click "Activate Form". After that it works for everyone.

export const roles: string[] = [
  'Full-Stack Senior Software Engineer',
  'Tech Lead',
  'AI-assisted developer',
];

export const navLinks: Pair[] = [
  ['top', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['work', 'Experience'],
  ['projects', 'Projects'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
];
// Every section, in page order. Used by the command menu (Ctrl/⌘ + K).
export const sections: Pair[] = [
  ['top', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['work', 'Experience'],
  ['process', 'How I work'],
  ['projects', 'Projects'],
  ['edu', 'Education'],
  ['achievements', 'Achievements'],
  ['faq', 'Hiring FAQ'],
  ['contact', 'Contact'],
];
// Sections the menu highlights as you scroll. Sections without a menu item of their own light up their parent.
export const spyIds: string[] = ['top', 'about', 'skills', 'work', 'process', 'projects', 'edu', 'achievements', 'faq', 'contact'];
export const spyMap: Record<string, string> = { process: 'work', edu: 'achievements', faq: 'achievements' };

export const badges: Pair[] = [
  ['110M+', 'users reached'],
  ['−18%', 'API response time'],
  ['85%+', 'test coverage'],
];

export const companies: string[] = ['OpenText', 'Bajaj Finserv', 'Chetu India', 'EasyNow', 'Fleet Solution'];

export const services: Service[] = [
  { icon: '⚡', title: 'Performance engineering', text: 'Multi-layer caching, query tuning and smooth rendering of large datasets.', result: 'Up to 18% faster API responses' },
  { icon: '👥', title: 'Tech leadership', text: 'Architecture decisions, sprint planning, code reviews and mentoring.', result: '6 engineers led, 20+ releases' },
  { icon: '🤝', title: 'Payments and sign-in', text: 'Secure payment and single sign-on integrations in enterprise and fintech products.', result: 'Stripe, Razorpay, Bajaj Pay, SSO' },
  { icon: '🤖', title: 'AI-assisted development', text: 'I use AI coding tools such as GitHub Copilot every day to write, review and test code faster, and I review everything that ships.', result: 'Faster delivery, same quality bar' },
];

// Experience counter is calculated automatically (see src/lib/experience.js).
export const stats: Stat[] = [
  { n: 110, s: 'M+', label: 'users on modules I led', short: 'Users Impacted' },
  { n: 20, s: '+', label: 'production releases', short: 'Production Releases' },
  { n: 35, s: 'K+', label: 'records rendered smoothly', short: 'Records Processed' },
];

export const jobs: Job[] = [
  {
    company: 'OpenText', role: 'Senior Software Engineer', meta: 'Enterprise data platform · Full-stack',
    period: 'Nov 2025 – Present', start: '2025-11', now: true,
    summary: 'I own a large enterprise data platform end to end, from Node.js APIs and Redis caching to a smooth user interface.',
    results: [
      { value: '−18%', label: 'API response time' },
      { value: '35K+', label: 'records shown smoothly' },
      { value: 'Node.js', label: 'REST APIs and microservices' },
      { value: '85%+', label: 'automated test coverage' },
    ],
    points: [
      'Own delivery across the whole stack: Node.js REST APIs and microservices for global enterprise customers, and the screens that sit on top of them.',
      'Made the platform load data up to 18% faster by caching results on the server (Redis) and in the browser.',
      'Fixed a screen that froze when showing 35,000+ records. It now stays smooth (using virtual scrolling, lazy loading and delayed input handling).',
      'Rebuilt key screens with Material UI and Tailwind CSS for a consistent, more accessible look.',
      'Keep the whole stack reliable, with 85%+ automated test coverage, CI/CD pipelines and regular code reviews.',
    ],
    tags: ['Node.js', 'REST APIs', 'Microservices', 'Redis', 'MUI', 'Tailwind', 'Virtual scroll'],
  },
  {
    company: 'Bajaj Finserv', role: 'Tech Lead', meta: 'Fintech · Full-stack',
    period: 'Mar 2023 – Nov 2025', start: '2023-03', end: '2025-11',
    summary: 'I led a team of 6 engineers building full-stack modules used by over 110 million people, from planning to release.',
    results: [
      { value: '110M+', label: 'users on my modules' },
      { value: '6', label: 'engineers led' },
      { value: '20+', label: 'production releases' },
      { value: '−14%', label: 'API response time' },
    ],
    points: [
      'Delivered 6 business-critical modules end to end (backend services, APIs, database and screens) across 20+ releases with minimal defects.',
      'Led and mentored 6 engineers: planning sprints, making architecture decisions and delivering work for modules used by 110M+ users.',
      'Added secure payments (Bajaj Pay SDK) in the backend services and single sign-on (SSO) login across core modules.',
      'Sped up APIs by up to 14% with database indexing, query tuning and caching (Redis and browser).',
      'Adopted Module Federation with a single codebase for the frontend, recognised with the Tech Titan Award.',
      'Built an internal Engineering CRM from scratch (Node.js backend and a web UI) to track sprints and automate workflows. The whole team adopted it.',
      'Built and maintained CI/CD pipelines and set best practices through code reviews and mentoring.',
    ],
    tags: ['Node.js', 'Redis', 'Module Federation', 'PWA', 'SSO', 'Bajaj Pay SDK', 'CI/CD'],
  },
  {
    company: 'Chetu India', role: 'Senior Software Engineer', meta: 'Enterprise solutions',
    period: 'Oct 2021 – Mar 2023', start: '2021-10', end: '2023-03',
    summary: 'I designed backend services for enterprise customers and built a mobile app that keeps working without internet.',
    results: [
      { value: 'Offline', label: 'mobile app that syncs later' },
      { value: '−11%', label: 'API response time' },
      { value: 'Stripe', label: 'secure online payments' },
    ],
    points: [
      'Designed scalable backend services (Node.js microservices) for enterprise customers.',
      'Built a mobile app (Ionic, iOS and Android) that keeps working offline and syncs when the connection returns.',
      'Added secure online payments with Stripe and safe login (OAuth 2.0, JWT).',
      'Load-tested the APIs and tuned them for 11% faster responses, keeping 85%+ test coverage.',
    ],
    tags: ['Node.js', 'Ionic', 'Stripe', 'OAuth 2.0', 'JWT', 'Microservices'],
  },
  {
    company: 'VPGP (EasyNow)', role: 'Software Developer',
    period: 'Apr 2019 – Jun 2021', start: '2019-04', end: '2021-06',
    summary: 'I built a complete customer-management system with role-based logins, subscription plans and online payments.',
    results: [
      { value: 'CRM', label: 'built from scratch' },
      { value: 'Razorpay', label: 'online payments' },
    ],
    points: [
      'Built a complete CRM (customer-management system) from scratch, with logins by role, to automate customer workflows.',
      "Added a user portfolio feature and subscription logins that unlock features based on each customer's plan.",
      'Added online payments with Razorpay and sped up the database with indexing.',
      'Designed responsive dashboards and the backend APIs, with automation that reduces manual and bulk work.',
    ],
    tags: ['Node.js', 'Razorpay', 'RBAC', 'JWT', 'DB indexing'],
  },
  {
    company: 'Fleet Solution', role: 'Junior Software Developer',
    period: 'Sep 2018 – Apr 2019', start: '2018-09', end: '2019-04',
    summary: 'My first role: building responsive, accessible websites and turning business needs into working features.',
    results: [{ value: 'Web apps', label: 'responsive and accessible' }],
    points: [
      'Built responsive websites that work across browsers and follow accessibility best practices.',
      'Worked with stakeholders to turn business requirements into working features.',
    ],
    tags: ['Responsive web', 'Accessibility', 'Cross-browser'],
  },
];

export const steps: Step[] = [
  {
    title: 'Understand', icon: 'users', text: 'Turn customer and business needs into a clear technical scope.',
    does: ['Translate business requirements into a clear technical scope', 'Work with stakeholders across the whole feature lifecycle', 'Plan sprints and break the work into deliverable pieces'],
    proof: { value: '6', label: 'engineers I planned sprints and delivery for', where: 'Bajaj Finserv' },
  },
  {
    title: 'Design', icon: 'layers', text: 'Plan a scalable architecture and make the right trade-offs early.',
    does: ['Choose the architecture and design patterns before building', 'Design microservices in Node.js with clean contracts between backend and UI', 'Split large frontends into micro frontends with Module Federation'],
    proof: { value: '1', label: 'codebase for the micro frontends, a Tech Titan Award', where: 'Bajaj Finserv' },
  },
  {
    title: 'Build', icon: 'code', text: 'Ship full-stack features with code reviews and automated tests.',
    does: ['Deliver features end to end: services, APIs, database and UI', 'Review code in a structured way and follow test-driven development', 'Keep unit test coverage high on every change'],
    proof: { value: '85%+', label: 'unit test coverage kept across the stack', where: 'OpenText' },
  },
  {
    title: 'Optimize', icon: 'bolt', text: 'Fix caching, queries and rendering based on measured results.',
    does: ['Add caching in the browser and in Redis', 'Tune database queries and indexes', 'Use virtual scroll, lazy loading and debounced input for big screens'],
    proof: { value: '−18%', label: 'average API response time', where: 'OpenText' },
  },
  {
    title: 'Support', icon: 'shield', text: 'Own CI/CD and production issues, and mentor the team.',
    does: ['Build and maintain CI/CD pipelines', 'Resolve production issues quickly', 'Mentor engineers and set good practices through code reviews'],
    proof: { value: '20+', label: 'production releases with minimal defects', where: 'Bajaj Finserv' },
  },
];

export const projects: Project[] = [
  {
    slug: 'caching', title: 'Multi-layer caching',
    text: 'Faster API responses on a high-volume enterprise data platform, using caching in the browser and in Redis.',
    companies: ['OpenText'], period: 'Nov 2025 – Present',
    big: '−18%', bigLabel: 'average API response time', visual: 'caching',
    challenge: 'Cut API response times on a high-volume enterprise data platform used by global customers.',
    approach: 'Designed a multi-layer caching strategy: Redis on the backend and caching in the browser, along with query and index tuning.',
    outcome: 'Average API response time down by up to 18%, the largest gain across my recent roles.',
    tags: ['Redis', 'Node.js', 'REST APIs', 'Performance'], categories: ['Performance', 'Backend'],
  },
  {
    slug: 'large-data', title: 'Smooth UI for 35K+ records',
    text: 'A data screen that stays responsive however many records it has to show.',
    companies: ['OpenText'], period: 'Nov 2025 – Present',
    big: '35K+', bigLabel: 'records rendered smoothly', visual: 'virtual-list',
    challenge: 'A page froze when it had to show 35K+ records.',
    approach: 'Virtual scrolling draws only the rows in view. Lazy loading and debounced input keep everything else light.',
    outcome: 'The page stays smooth with 35K+ records and the freezing issue is gone.',
    tags: ['Frontend', 'MUI', 'Tailwind', 'Virtual scroll'], categories: ['Performance', 'Frontend'],
  },
  {
    slug: 'micro-frontends', title: 'Micro frontends with one codebase',
    text: 'The frontend of a large fintech platform, split into modules that load through Module Federation.',
    companies: ['Bajaj Finserv'], period: 'Mar 2023 – Nov 2025',
    big: 'Award', bigLabel: 'Tech Titan Award, Bajaj Finance', visual: 'microfrontends',
    challenge: 'Structure the frontend of a large fintech platform as micro frontends.',
    approach: 'Adopted Module Federation with a single codebase for the frontend.',
    outcome: 'Recognised with the Tech Titan Award for Module Federation and a single codebase.',
    tags: ['Module Federation', 'Angular', 'React', 'CI/CD'], categories: ['Frontend'],
  },
  {
    slug: 'crm', title: 'Engineering CRM',
    text: 'An internal tool that gives the team one place for sprint tracking, workflow automation and reporting.',
    companies: ['Bajaj Finserv'], period: 'Mar 2023 – Nov 2025',
    big: 'Team-wide', bigLabel: 'adoption', visual: 'crm',
    challenge: 'Give the engineering team one place to track sprints and automate workflow steps.',
    approach: 'Designed and built it from scratch: a Node.js backend and a web UI covering sprint tracking, workflow automation and reporting.',
    outcome: 'Adopted by the whole team.',
    tags: ['Node.js', 'Automation', 'Reporting'], categories: ['Frontend', 'Backend'],
  },
  {
    slug: 'offline', title: 'Offline-first mobile app',
    text: 'A cross-platform app that keeps working when the network does not.',
    companies: ['Chetu India'], period: 'Oct 2021 – Mar 2023',
    big: 'Offline', bigLabel: 'iOS and Android app that syncs later', visual: 'offline',
    challenge: 'Keep a mobile app usable on unreliable networks.',
    approach: 'An Ionic app for iOS and Android with a Node.js backend, local persistence and background sync.',
    outcome: 'The app keeps working without internet and syncs when the connection returns.',
    tags: ['Ionic', 'iOS / Android', 'Node.js', 'Sync'], categories: ['Mobile', 'Backend'],
  },
  {
    slug: 'payments', title: 'Payments and single sign-on',
    text: 'Secure billing and sign-in, built into three different products.',
    companies: ['Bajaj Finserv', 'Chetu India', 'VPGP (EasyNow)'], period: '2019 – 2025',
    big: '3', bigLabel: 'payment providers integrated', visual: 'payments',
    challenge: 'Take secure payments and single sign-on live in enterprise and fintech products.',
    approach: 'Bajaj Pay SDK and SSO at Bajaj Finserv, Stripe with OAuth 2.0 and JWT at Chetu, and Razorpay billing and subscriptions at EasyNow.',
    outcome: 'Secure online billing and sign-in shipped at three companies.',
    tags: ['Bajaj Pay SDK', 'Stripe', 'Razorpay', 'SSO', 'OAuth 2.0', 'JWT'], categories: ['Backend', 'Payments'],
  },
  {
    slug: 'subscription-crm', title: 'Subscription CRM',
    text: 'A customer-management system where what each customer can use depends on their plan.',
    companies: ['VPGP (EasyNow)'], period: 'Apr 2019 – Jun 2021',
    big: 'CRM', bigLabel: 'built from scratch', visual: 'rbac',
    challenge: 'Automate customer workflows and give each customer plan its own level of access.',
    approach: 'A full-stack CRM on Node.js with role-based access control (RBAC), subscription-based logins, a user portfolio module and JWT authentication.',
    outcome: 'Features unlock by customer plan, and automated workflows reduce manual effort.',
    tags: ['Node.js', 'RBAC', 'JWT', 'Razorpay', 'DB indexing'], categories: ['Backend', 'Frontend', 'Payments'],
  },
];

export const marquee: string[][] = [
  ['React', 'Angular', 'Next.js', 'TypeScript', 'Node.js', 'PWA', 'Tailwind CSS', 'Material UI', 'GraphQL', 'Microservices'],
  ['Redis', 'PostgreSQL', 'MongoDB', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'OAuth 2.0', 'GitHub Copilot'],
];

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', tags: ['React', 'Angular', 'Next.js', 'TypeScript', 'RxJS', 'NgRx', 'Redux Toolkit', 'Module Federation'] },
  { title: 'Backend and APIs', tags: ['Node.js', 'REST', 'GraphQL', 'Microservices'] },
  { title: 'AI-assisted development', tags: ['GitHub Copilot', 'AI-assisted coding'] },
  { title: 'Data and cloud', tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'AWS', 'Azure', 'Docker', 'Kubernetes'] },
  { title: 'Payments and security', tags: ['Stripe', 'Razorpay', 'Bajaj Pay SDK', 'OAuth 2.0', 'JWT', 'SSO'] },
  { title: 'Quality and delivery', tags: ['Jasmine', 'Karma', 'Cypress', 'TDD', 'SonarQube', 'CI/CD', 'Agile'] },
];

// Listed oldest first: the section reads as a path from the bachelor's degree to the master's.
export const education: Degree[] = [
  { degree: 'Bachelor of Science', abbr: 'BSc', field: 'Information Technology', college: 'Patkar College', university: 'University of Mumbai', startYear: 2015, endYear: 2018 },
  { degree: 'Master of Science', abbr: 'MSc', field: 'Information Technology', university: 'University of Mumbai', startYear: 2019, endYear: 2021 },
];

// Image for each award: add a file named after the slug to src/assets/achievements (for example prodigy.jpg).
export const achievements: Achievement[] = [
  { slug: 'heros', title: "Hero's Award", note: 'Recognised for exceptional contribution' },
  { slug: 'prodigy', title: 'Prodigy Award', note: 'Certified Mobile and Web App Developer' },
  { slug: 'tech-titan', title: 'Tech Titan Award', note: 'Recognised for Module Federation and Single CodeBase' },
  { slug: 'office-olympix', title: 'Office Olympix - 1st Place', note: 'Awarded for exceptional performance in Office Olympix' },
];


// Hero copy. The highlighted word is wrapped in <em> by the Hero component, so keep `accent` identical to a word in `headline`.
export const hero: HeroCopy = {
  badge: 'Open to Opportunities',
  headline: ['Building scalable products.', 'Solving complex problems.'],
  accent: 'complex',
  roles: 'Senior Software Engineer | Full Stack Developer | Tech Lead',
  lede: 'I craft high-performance web applications using Angular, React and Node.js, with a passion for building innovative solutions.',
};

// Skills strip under the hero: core technologies first, then the rest. Names must match src/lib/techIcons.ts.
export const coreSkills: string[] = ['Angular', 'React', 'Node.js', 'TypeScript'];
export const moreSkills: string[] = ['Redis', 'MongoDB', 'AWS', 'Docker', 'Git'];

// About section: what the work looks like in practice. Facts come from the roles above.
export const strengths: string[] = [
  'Angular and React front ends',
  'Node.js APIs and microservices',
  'Full-stack delivery, from schema to screen',
  'Scalable application architecture',
  'Performance optimization',
  'Technical leadership',
  'AI-assisted development',
];

// Shown as small tags in the contact section.
export const topics: string[] = ['Full-stack performance', 'AI-assisted development', 'Engineering leadership'];

// Options in the "What's it about?" menu of the contact form.
export const topicOptions: string[] = ['A job opportunity', 'Just saying hello', 'Collaboration', 'A question about my work', 'Something else'];

// Optional: add quotes (for example from LinkedIn recommendations, with permission) and a section appears.
// Example: { quote: 'Hitesh made our dashboard fast again.', name: 'Name Surname', role: 'Role, Company' }
export const testimonials: Testimonial[] = [];
