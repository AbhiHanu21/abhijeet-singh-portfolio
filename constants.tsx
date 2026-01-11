
import { Project, Skill, Experience } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Veloce ERP Engine',
    description: 'A robust Enterprise Resource Planning system focused on supply chain automation. Built to handle 10k+ concurrent transactions with real-time inventory synchronization.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    tags: ['Next.js', 'PostgreSQL', 'Redis', 'Docker'],
    link: '#',
    github: '#',
    features: ['Real-time inventory tracking', 'Automated purchase orders', 'Multi-tenant architecture']
  },
  {
    id: '2',
    title: 'Solis Marketplace',
    description: 'A high-end luxury real-estate marketplace featuring immersive 3D walkthroughs, geo-spatial search capabilities, and a proprietary mortgage calculator.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Three.js', 'Node.js', 'Google Maps API'],
    link: '#',
    github: '#',
    features: ['3D Property Tours', 'Geo-spatial Filtering', 'Advanced Lead CRM']
  },
  {
    id: '3',
    title: 'Cognify AI Core',
    description: 'An AI-powered knowledge management system that uses LLMs to index and query internal documentation. Integrated with Gemini for semantic search and auto-tagging.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    tags: ['Python', 'React', 'Gemini API', 'Vector DB'],
    link: '#',
    github: '#',
    features: ['Semantic Search', 'Automated Documentation', 'Natural Language Querying']
  }
];

export const SKILLS: Skill[] = [
  { name: 'React/Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Three.js', category: 'Frontend' },
  { name: 'Node.js/Express', category: 'Backend' },
  { name: 'Python/FastAPI', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MongoDB/Redis', category: 'Database' },
  { name: 'AWS (S3/EC2)', category: 'Tools' },
  { name: 'Docker/K8s', category: 'Tools' },
  { name: 'CI/CD Pipelines', category: 'Tools' },
  { name: 'Git/GitHub', category: 'Tools' }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'asup1',
    role: 'Web Developer',
    company: 'ASUP Records',
    companyUrl: 'https://asuprecords.com',
    location: 'Remote',
    period: '2020 - Present',
    description: [
      'Architected and maintained the official ASUP Records web ecosystem, increasing artist visibility and digital engagement by 45%.',
      'Developed custom interactive landing pages for album launches with integrated audio streaming and merch storefronts.',
      'Optimized high-traffic release platforms ensuring 99.9% uptime during global artist drops.',
      'Implemented automated metadata management systems for cataloging thousands of digital assets.'
    ],
    skills: ['Next.js', 'Node.js', 'E-commerce', 'Web Audio API']
  }
];