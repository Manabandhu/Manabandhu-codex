import {
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  LockKeyhole,
  Rocket,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  TrendingUp,
} from 'lucide-react';

export const profile = {
  name: 'Rajesh Koyi',
  title: 'Senior Software Engineer | Full Stack Developer | AI-Augmented Engineering',
  location: 'Dallas, TX',
  email: 'koyirajesh97@gmail.com',
  linkedIn: 'linkedin.com/in/koyirajesh',
  summary:
    'Senior Software Engineer with 6+ years of full-stack development experience building enterprise cloud systems with React, Next.js, Java Spring Boot, Angular, AWS, micro-frontends, Nx monorepos, SSO/OAuth, and AI-assisted engineering workflows.',
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  { title: 'Frontend', icon: Code2, items: ['React 18', 'Next.js 14', 'Angular', 'TypeScript', 'Tailwind CSS', 'Material UI'] },
  { title: 'Backend', icon: TerminalSquare, items: ['Java 17', 'Spring Boot 3', 'Node.js', 'REST APIs', 'GraphQL', 'Kafka'] },
  { title: 'Cloud & Database', icon: Cloud, items: ['AWS S3', 'Lambda', 'EC2', 'MongoDB', 'Oracle DB', 'PostgreSQL', 'Redis'] },
  { title: 'DevOps', icon: Layers3, items: ['Jenkins', 'GitHub Actions', 'Docker', 'Kubernetes basics', 'SonarQube'] },
  { title: 'Security', icon: ShieldCheck, items: ['OAuth 2.0', 'SAML 2.0', 'JWT', 'OpenID Connect', 'OWASP'] },
  { title: 'AI Tools', icon: BrainCircuit, items: ['GitHub Copilot Agents', 'Claude AI Agents', 'Devin AI', 'LangChain basics'] },
];

export const experiences = [
  {
    company: 'Goldman Sachs',
    role: 'Senior Software Engineer',
    dates: 'Aug 2024 to Present',
    accent: 'from-indigo-500 to-amber-400',
    bullets: [
      'Delivered a Next.js and React micro-frontend platform for enterprise financial workflows with measurable performance wins.',
      'Reduced First Contentful Paint by 48% using Next.js React Server Components, route-level optimization, and CDN caching.',
      'Used Claude and GitHub Copilot AI agents to automate engineering workflows and save 20+ engineer-hours per sprint.',
      'Improved frontend and service test coverage from 58% to 93% with focused unit, integration, and regression suites.',
      'Maintained zero critical CVEs across production-facing applications through dependency governance and secure SDLC practices.',
    ],
  },
  {
    company: 'TIAA',
    role: 'Senior Software Developer',
    dates: 'Oct 2022 to Jun 2024',
    accent: 'from-sky-500 to-indigo-500',
    bullets: [
      'Built secure enterprise applications across Angular, React, Java Spring Boot, REST APIs, and cloud-integrated services.',
      'Reduced API latency from 320ms to 95ms through service optimization, caching, and query tuning.',
      'Implemented SSO/OAuth patterns using OAuth 2.0, SAML 2.0, JWT, and OpenID Connect for secure enterprise access.',
      'Developed reusable Angular component patterns that improved consistency and accelerated delivery across teams.',
      'Modernized CI quality checks with Jenkins, GitHub Actions, and SonarQube gates for more reliable releases.',
    ],
  },
  {
    company: 'Arkansas State University',
    role: 'Graduate Research Assistant',
    dates: 'Jan 2022 to May 2022',
    accent: 'from-emerald-500 to-sky-500',
    bullets: [
      'Supported research and software development initiatives while completing graduate coursework in computer and information sciences.',
      'Created data-driven tooling and documentation to improve research reproducibility and technical handoffs.',
      'Applied full-stack engineering fundamentals to university systems and research workflows.',
    ],
  },
  {
    company: 'Wipro Ltd.',
    role: 'Project Engineer',
    dates: 'Jun 2019 to Aug 2021',
    accent: 'from-violet-500 to-fuchsia-500',
    bullets: [
      'Engineered Java and enterprise web application features for large-scale client delivery environments.',
      'Reduced batch runtime from 4.5 hours to 55 minutes through backend optimization and job-processing improvements.',
      'Supported production releases with defect triage, regression testing, and cross-functional collaboration.',
      'Contributed to REST API development, database integrations, and maintainable service-layer implementations.',
    ],
  },
  {
    company: 'BHEL',
    role: 'Engineering Intern',
    dates: 'May 2017 to Jun 2017',
    accent: 'from-amber-400 to-orange-500',
    bullets: [
      'Completed an engineering internship focused on applied electronics, instrumentation, and industrial systems exposure.',
      'Built foundational engineering discipline through hands-on work with large-scale technical operations.',
      'Documented technical observations and collaborated with engineering mentors in a professional environment.',
    ],
  },
];

export const achievements = [
  { metric: '48%', title: 'FCP Reduction', description: 'Reduced FCP using Next.js RSC and CDN caching.', icon: Rocket },
  { metric: '20+', title: 'Hours Saved', description: 'Saved engineer-hours per sprint using Claude and Copilot AI agents.', icon: Sparkles },
  { metric: '93%', title: 'Test Coverage', description: 'Improved test coverage from 58% to 93%.', icon: BadgeCheck },
  { metric: '95ms', title: 'API Latency', description: 'Reduced API latency from 320ms to 95ms.', icon: TrendingUp },
  { metric: '0', title: 'Critical CVEs', description: 'Maintained zero critical CVEs for 18 months.', icon: LockKeyhole },
  { metric: '55m', title: 'Batch Runtime', description: 'Reduced batch runtime from 4.5 hours to 55 minutes.', icon: Database },
];

export const projects = [
  {
    name: 'Enterprise Micro-Frontend Platform',
    problem: 'Enterprise teams needed faster release autonomy and a modern UI foundation for financial workflows.',
    solution: 'Built a React and Next.js micro-frontend platform with shared design patterns, route optimization, and CDN caching.',
    tech: ['React 18', 'Next.js 14', 'TypeScript', 'Nx monorepo', 'Tailwind CSS'],
    impact: 'Improved delivery consistency and accelerated product development for enterprise engineering teams.',
    metrics: '48% FCP reduction',
  },
  {
    name: 'SSO/OAuth Authentication Platform',
    problem: 'Applications required secure single sign-on and standardized access controls across enterprise environments.',
    solution: 'Implemented OAuth 2.0, SAML 2.0, JWT, and OpenID Connect patterns with secure session and token handling.',
    tech: ['OAuth 2.0', 'SAML 2.0', 'JWT', 'OpenID Connect', 'Spring Boot'],
    impact: 'Strengthened authentication posture and improved secure user access across applications.',
    metrics: 'Zero critical CVEs for 18 months',
  },
  {
    name: 'AWS Lambda Financial Processing Pipeline',
    problem: 'Batch processing workflows were too slow for operational reporting and downstream financial systems.',
    solution: 'Optimized backend processing with event-driven services, AWS Lambda patterns, and database/query improvements.',
    tech: ['AWS Lambda', 'Java', 'Spring Boot', 'Oracle DB', 'Kafka'],
    impact: 'Reduced operational wait times and improved reliability of financial processing workflows.',
    metrics: '4.5 hours to 55 minutes',
  },
  {
    name: 'Angular Component Library',
    problem: 'Teams needed consistent enterprise UI components and reusable interaction patterns.',
    solution: 'Created reusable Angular and Material UI components with documented states, validation, and accessibility patterns.',
    tech: ['Angular', 'TypeScript', 'Material UI', 'SonarQube'],
    impact: 'Improved UI consistency while reducing duplicated frontend implementation effort.',
    metrics: 'Reusable library for multi-team delivery',
  },
  {
    name: 'Spring Boot Financial APIs',
    problem: 'Service endpoints needed lower latency and stronger reliability under enterprise workloads.',
    solution: 'Tuned Spring Boot services, REST API contracts, caching, and data-access paths for faster response times.',
    tech: ['Java 17', 'Spring Boot 3', 'REST APIs', 'PostgreSQL', 'Redis'],
    impact: 'Improved application responsiveness and created a stronger foundation for downstream integrations.',
    metrics: '320ms to 95ms API latency',
  },
  {
    name: 'React + Node.js University Portal',
    problem: 'University workflows needed a maintainable web experience for information access and user interaction.',
    solution: 'Built full-stack portal features with React, Node.js, REST APIs, and structured data flows.',
    tech: ['React', 'Node.js', 'REST APIs', 'MongoDB'],
    impact: 'Improved usability and maintainability for academic web workflows.',
    metrics: 'Full-stack graduate research delivery',
  },
];

export const education = [
  { degree: 'MS in Computer and Information Sciences', school: 'Arkansas State University', detail: 'GPA 3.8/4.0', icon: GraduationCap },
  { degree: 'B.Tech in Electronics and Communications Engineering', school: 'KL University', detail: 'Engineering foundation in electronics, communications, and software systems.', icon: BookOpen },
];

export const certifications = [
  'AWS Certified Developer – Associate, In Progress Q3 2026',
  'Next.js Foundations — Vercel 2024',
  'NI LabVIEW Certified Training',
  'Maze-Solving Robot peer-reviewed publication',
];

export const stats = [
  { value: '6+', label: 'Years building enterprise systems' },
  { value: '93%', label: 'Test coverage achieved' },
  { value: '48%', label: 'FCP performance improvement' },
  { value: '18mo', label: 'Zero critical CVEs maintained' },
];

export const sectionEyebrows = {
  about: BriefcaseBusiness,
};
