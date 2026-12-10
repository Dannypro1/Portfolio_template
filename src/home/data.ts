// ---------- Edit your details here ----------
export const PROFILE = {
  name: 'Danny HATEGEKIMANA',
  shortName: 'Danny',
  role: 'Systems Administrator & Cybersecurity Analyst',
  city: 'Kigali, Rwanda',
  timezone: 'Africa/Kigali',
  email: 'himanadanny@gmail.com',
  phone: '+250 790 951 505',
  whatsapp: 'https://wa.me/250790951505',
  cv: '/CV_Updated.pdf',
};

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/dannypro1' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hategekimana-danny-17b227377/' },
  { label: 'Instagram', href: 'https://instagram.com/dannypro__' },
  { label: 'X', href: 'https://twitter.com/dannypro1' },
];

export const GREETINGS = ['Muraho', 'Hello', 'Jambo', 'Bonjour', 'Hola', 'Olá', 'Ciao', 'Salaam', 'Namaste', 'Hej'];

export type Category = 'security' | 'dev';


export type CoverKind = 'siem' | 'hardening' | 'car' | 'aiep' | 'eyelens' | 'rutoms';

export type Work = {
  title: string;
  /** short tag line under the card */
  meta: string;
  year?: string;
  cat: Category;
  href: string;
  /** label on the project's link; defaults to "Visit live project" */
  cta?: string;
  /** details shown when the card is opened */
  summary: string;
  did: string[];
  stack: string[];
  /** layout: grid span (of 12) + optional vertical offset, and cover aspect ratio */
  span: 5 | 6 | 7;
  offset?: boolean;
  ratio: string;
  bg: string;
  cover: CoverKind;
  /** screenshot shown instead of the drawn cover */
  image?: string;
};

const GITHUB = 'https://github.com/dannypro1';

export const WORKS: Work[] = [
  {
    title: 'SIEM monitoring and incident response lab',
    meta: 'Security · Detection',
    year: '2026',
    cat: 'security',
    href: GITHUB,
    cta: 'See my work on GitHub',
    summary: 'A security lab for practising how a SOC analyst detects, investigates and escalates real attack patterns.',
    did: [
      'Configured a SIEM to monitor authentication events, including failed and successful logons.',
      'Practised log analysis, security alert monitoring and detection workflows.',
      'Simulated credential-dumping and lateral-movement attacks, then worked through detection and escalation.',
      'Installed host-based and network-based intrusion detection and prevention (IDS/IPS).',
    ],
    stack: ['SIEM', 'Linux', 'Kali Linux', 'IDS/IPS', 'Log analysis'],
    span: 7,
    ratio: '4 / 3',
    bg: '#0B0D14',
    cover: 'siem',
  },
  {
    title: 'RADIUS server and automated hardening',
    meta: 'Systems · Automation',
    cat: 'security',
    href: GITHUB,
    cta: 'See my work on GitHub',
    summary: 'Centralised authentication plus a script that applies the same security baseline to every server.',
    did: [
      'Managed a RADIUS server setup to centralise authentication for network and system access.',
      'Wrote an automation script that applies server-hardening configurations and cuts repetitive manual work.',
      'Strengthened access control and made server security configuration consistent.',
    ],
    stack: ['RADIUS', 'Linux', 'Bash', 'cron'],
    span: 5,
    offset: true,
    ratio: '4 / 5',
    bg: '#12141B',
    cover: 'hardening',
  },
  {
    title: 'Academic and Innovation Ecosystem Platform',
    meta: 'Backend · Final-year project',
    year: '2026',
    cat: 'dev',
    href: 'https://academic-and-innovation-ecosystem.vercel.app/',
    summary: 'A platform connecting academic projects, innovation activities and funding opportunities.',
    did: [
      'Building REST APIs with Node.js, Prisma and PostgreSQL.',
      'Implementing AI-assisted document extraction and similarity detection.',
      'Implementing role-based workflows for the different users of the platform.',
    ],
    stack: ['Node.js', 'Prisma', 'PostgreSQL', 'AI'],
    span: 5,
    ratio: '4 / 5',
    bg: '#141A2E',
    cover: 'aiep',
  },
  {
    title: 'Car Everywhere: car rental platform',
    meta: 'Backend · HI Tech Ltd',
    year: '2023 –',
    cat: 'dev',
    href: 'https://care-cfq992u5m-dannypro1s-projects.vercel.app/',
    summary: 'The backend of a web-based car-rental management system.',
    did: [
      'Built backend services and REST APIs with Node.js and Express.js.',
      'Designed and managed the PostgreSQL database with Prisma ORM.',
      'Implemented JWT authentication and role-based access control.',
      'Developed vehicle-listing, booking and rental-request workflows, and coordinated API integration with the frontend developers.',
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT'],
    span: 7,
    offset: true,
    ratio: '4 / 3',
    bg: '#0F1A33',
    cover: 'car',
  },
  {
    title: 'EyeLens: online AI lens try-on',
    meta: 'Full-stack · DevsLab',
    year: '2026 –',
    cat: 'dev',
    href: 'https://opt-ai-sigma.vercel.app/',
    cta: 'See my work on GitHub',
    summary: 'An online lens try-on powered by AI. Built at DevsLab.',
    did: [],
    stack: ['NestJS', 'Next.js', 'AI'],
    span: 6,
    ratio: '5 / 4',
    bg: '#1A1712',
    cover: 'eyelens',
  },
  {
    title: 'Rutoms for RITCO',
    meta: 'Full-stack · DevsLab',
    year: '2026 –',
    cat: 'dev',
    href: 'https://rutoms.ritco.rw/',
    summary: 'RITCO Transport Operations: a live operations system for RITCO, built at DevsLab.',
    did: [],
    stack: ['NestJS', 'Next.js'],
    span: 6,
    offset: true,
    ratio: '5 / 4',
    bg: '#2E4A10',
    cover: 'rutoms',
    image: '/projects/rutoms.png',
  },
  {
    title: 'Integrova Website',
    meta: 'Full-stack · Freelance',
    year: '2026 –',
    cat: 'dev',
    href: 'https://integrova.rw/',
    summary: 'Explore support across tax, finance, risk and governance, procurement, business advisory, technology, research and training.',
    did: [],
    stack: ['NestJS', 'Next.js'],
    span: 6,
    offset: true,
    ratio: '5 / 5',
    bg: '#02234e',
    cover: 'eyelens'
  },
];

export const SERVICES = [
  {
    title: 'Systems administration',
    desc: 'Linux/UNIX servers that stay up: maintenance, performance monitoring, user access management and troubleshooting.',
    tools: 'Linux/UNIX · Bash · cron · RADIUS · Git',
  },
  {
    title: 'Security monitoring and SOC',
    desc: 'Log analysis, alert tracking and detection rules, so a failed logon or a strange process gets noticed, not buried.',
    tools: 'SIEM · Splunk · VirusTotal · IDS/IPS · Kali Linux',
  },
  {
    title: 'Incident response',
    desc: 'Triage an alert, contain the threat, find the root cause, and record every step in a ticket until it is closed.',
    tools: 'Incident handling · Ticketing systems · Threat intelligence · Malware analysis',
  },
  {
    title: 'Penetration testing',
    desc: 'I test your servers, networks and web apps the way an attacker would, then give you a clear report of what I found and how to fix it.',
    tools: 'CEH · Kali Linux · Vulnerability assessment · Malware analysis',
  },
  {
    title: 'Security consulting',
    desc: 'Practical advice on where your risks are and what to fix first: access control, firewall rules, server hardening and monitoring.',
    tools: 'Risk review · Hardening baselines · Role-based access · Threat intelligence',
  },
  {
    title: 'Virtualization and infrastructure',
    desc: 'Deploying and managing virtual machines and lab environments, including sandboxes for examining suspicious files.',
    tools: 'VMware · Proxmox VE · KVM · VirtualBox',
  },
  {
    title: 'Backend engineering',
    desc: 'REST APIs and database-driven applications with authentication and access control built in from the start.',
    tools: 'Node.js · NestJS · Express · Next.js · PostgreSQL · Prisma · JWT',
  },
];

export const TIMELINE = [
  { year: '2026 – now', title: 'System Administration & Cloud Ops', place: 'Kigali, Rwanda' },
  { year: '2026', title: 'Cybersecurity Trainee: SOC & System Administration', place: 'Cyber Hub (NCSA training)' },
  { year: '2023 – now', title: 'Backend Engineer', place: 'HI Tech Ltd' },
  { year: '2022 – 2026', title: 'BSc Information Technology', place: 'University of Rwanda' },
  { year: '2018 – 2020', title: 'Advanced Level: Mathematics, Computer Science, Economics', place: 'Groupe Scolaire de Gihundwe' },
];

export const CERTIFICATIONS = [
  'Certified Ethical Hacker (CEH)',
  'IBM AI Developer',
  'Google UX Designer',
  'Cybersecurity Essentials',
  'IT Essentials',
  'Networking',
  'Cyber Hub SOC training',
];

export const STATS = [
  { label: 'Years in industry', value: '3+' },
  { label: 'Certifications', value: String(CERTIFICATIONS.length) },
  { label: 'Languages spoken', value: '3' },
];

// Answers use only facts from the CV; edit freely.
export const FAQ = [
  {
    q: 'What roles are you looking for?',
    a: 'Systems administration, SOC analyst, incident response and penetration testing roles, plus security consulting and backend engineering work where security matters.',
  },
  {
    q: 'Which SIEM and ticketing tools do you use?',
    a: 'I have hands-on SIEM experience with log analysis, alert tracking and detection rules, plus Splunk and VirusTotal for investigation. I learn a new SIEM or ticketing system quickly, because the workflow stays the same: detect, triage, contain, document and close.',
  },
  {
    q: 'Can you harden and monitor an existing server?',
    a: 'Yes. I audit access and firewall rules, apply a repeatable hardening baseline with Bash, set up log monitoring and alerts, and hand over clear notes on what changed.',
  },
  {
    q: 'What languages do you work in?',
    a: 'Kinyarwanda, English and Swahili.',
  },
  {
    q: 'How quickly do you reply?',
    a: 'Usually within two working days. WhatsApp is the fastest way to reach me.',
  },
];
