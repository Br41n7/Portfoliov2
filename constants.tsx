
import { Project, Skill, Experience } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nexus E-Commerce Pro',
    description: 'A robust e-commerce engine featuring a React-based dynamic storefront and a Django-powered multi-vendor management system. Supports real-time inventory tracking and secure Stripe payments.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Django', 'PostgreSQL', 'Stripe API', 'Bootstrap'],
    link: 'https://github.com/example/nexus-ecom'
  },
  {
    id: '2',
    title: 'Streamline SaaS Dashboard',
    description: 'An enterprise-grade analytical platform. Integrated Django Rest Framework for high-performance data processing and React for complex SVG-based visualization and real-time reporting.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Django RF', 'D3.js', 'Redis', 'Docker'],
    link: 'https://github.com/example/streamline-saas'
  },
  {
    id: '3',
    title: 'HealthTrack AI',
    description: 'A full-stack health monitoring application. Uses Django for secure patient data handling and React for a responsive, accessible patient portal. Includes custom health metric algorithms.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Django', 'SQLite', 'Tailwind', 'Chart.js'],
    link: 'https://github.com/example/healthtrack'
  },
  {
    id: '4',
    title: 'Real-Time Sync Tasks',
    description: 'A project management tool with collaborative boards. Implemented Django Channels for WebSockets and React-Query for efficient state management and zero-latency updates.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Django Channels', 'WebSockets', 'PostgreSQL'],
    link: 'https://github.com/example/sync-tasks'
  },
  {
    id: '5',
    title: 'ContentHub CMS',
    description: 'A custom-built headless CMS architecture. Designed a flexible Django backend to serve content via GraphQL to a lightning-fast React frontend, optimized for Core Web Vitals.',
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Django', 'GraphQL', 'Apollo', 'Bootstrap'],
    link: 'https://github.com/example/contenthub'
  }
];

export const SKILLS: Skill[] = [
  { name: 'ReactJS', level: 95, category: 'Frontend' },
  { name: 'Django', level: 92, category: 'Backend' },
  { name: 'Bootstrap 5', level: 95, category: 'Frontend' },
  { name: 'Python', level: 90, category: 'Backend' },
  { name: 'Tailwind CSS', level: 88, category: 'Frontend' },
  { name: 'PostgreSQL', level: 85, category: 'Backend' },
  { name: 'REST APIs', level: 94, category: 'Backend' },
  { name: 'Docker', level: 78, category: 'Tools' },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Senior Full Stack Developer',
    company: 'TechFlow Solutions',
    period: '2022 - Present',
    description: [
      'Engineered scalable microservices using Django and ReactJS, serving over 50k monthly active users.',
      'Refactored legacy Bootstrap applications into modern React components, improving maintainability by 60%.',
      'Developed complex financial reporting tools utilizing Django Rest Framework and D3.js.'
    ]
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Creative Logic Agency',
    period: '2020 - 2022',
    description: [
      'Built and deployed 15+ high-performance web applications using the Python/Django stack.',
      'Implemented responsive, mobile-first designs with Bootstrap and custom SCSS for diverse client portfolios.',
      'Collaborated in an Agile environment to deliver MVP features for early-stage startups.'
    ]
  }
];
