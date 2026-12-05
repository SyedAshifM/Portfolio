import profileImage from '../assets/profile-original.jpg';
import hrmsImage from '../assets/hrms-dashboard.jpg';
import hrmsTasks from '../assets/hrms-tasks.jpg';
import hrmsEmployees from '../assets/hrms-employees.jpg';
import hrmsReports from '../assets/hrms-reports.jpg';
import hrmsAssets from '../assets/hrms-it-assets.jpg';
import hrmsChecklist from '../assets/hrms-it-checklist.jpg';
import hrmsDocuments from '../assets/hrms-documents.jpg';
import orbitImage from '../assets/orbit-uat-analytics.png';
import orbitConfiguration from '../assets/orbit-uat-configuration.png';
import orbitProjects from '../assets/orbit-uat-projects.png';
import orbitDashboard from '../assets/orbit-uat-dashboard.png';
import orbitRoles from '../assets/orbit-admin-roles.png';
import orbitWorkflow from '../assets/orbit-admin-workflow.png';
import orbitAssist from '../assets/orbit-assist-overview.png';
import orbitAssistResponse from '../assets/orbit-assist-workflow.png';

export const portfolio = {
  name: 'Syed Ashif',
  shortName: 'Ashif.',
  role: 'Software Developer | Node.js | Python | Linux',
  roleLines: ['Software Developer | Node.js', 'Python | Linux'],
  email: 'syedashif71@gmail.com',
  phone: '+91 9360508926',
  location: 'Salem, India',
  linkedin: 'https://www.linkedin.com/in/syed-ashif',
  github: 'https://github.com/SyedAshifM',
  resume: '/SyedAshif%20Resume.pdf',
  profileImage,
  intro:
    'I build enterprise web applications and data integration workflows, from React interfaces and backend APIs to SAP connectivity and cloud deployments. 3+ years of professional experience at Sierra Digital Inc.',
  about:
    'Software Developer with 3+ years of professional experience building enterprise web applications, ETL and data-integration solutions, and business workflows. Strong frontend experience with React.js, Angular, TypeScript, JavaScript, and Tailwind CSS, plus backend and API work with Node.js, Express.js, Python, FastAPI, SQL databases, Redis, SAP integrations, and cloud deployment environments.',
  highlights: ['3+ Years Experience', 'Full Stack Delivery', 'React & Angular', 'Node.js', 'ETL & Data Migration', 'Cloud Deployment', 'HRMS', 'ORBit AI Migration', 'REST APIs'],
  skills: [
    { group: 'Frontend', items: ['React.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS', 'Tailwind CSS', 'Vite', 'React Hook Form', 'Zod', 'TanStack Query'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'SQLAlchemy', 'Pydantic'] },
    { group: 'Database', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'SAP HANA Cloud'] },
    { group: 'Tools / Infrastructure', items: ['Git', 'GitHub', 'Azure DevOps', 'Linux', 'Redis', 'RabbitMQ', 'Docker', 'Nginx', 'PM2', 'Postman'] },
    { group: 'Cloud & Integration', items: ['SAP BTP', 'Cloud Foundry', 'AWS', 'OData', 'SAP Cloud Connector', 'SAP RFC/BAPI', 'Celery'] },
  ],
  experience: [
    {
      company: 'Sierra Digital Inc',
      title: 'Software Developer',
      period: 'Oct 2023 - Present',
      responsibilities: [
        'Develop enterprise web applications with React.js, TypeScript, JavaScript, Python, FastAPI, and REST APIs.',
        'Build reusable UI components, dynamic forms, data tables, dashboards, and multi-step workflows for HRMS and migration platforms.',
        'Integrate frontend modules with APIs, SQL-backed services, SAP HANA Cloud, PostgreSQL, Redis, and enterprise connectivity layers.',
        'Work on data migration flows covering extraction, staging, mapping, validation, cleansing, loading, monitoring, and logging.',
        'Configure and troubleshoot SAP BTP Cloud Foundry, AWS, Docker, Linux, environment variables, service bindings, routes, and application logs.',
        'Collaborate with developers, QA teams, and business stakeholders through Git, Azure DevOps, and release workflows.',
      ],
    },
  ],
  projects: [
    {
      title: 'ORBit AI Migration Platform',
      subtitle: 'Enterprise Data Migration & Integration',
      image: orbitImage,
      gallery: [
        { image: orbitImage, caption: 'Migration analytics' },
        { image: orbitConfiguration, caption: 'Object configuration' },
        { image: orbitProjects, caption: 'Migration projects' },
        { image: orbitDashboard, caption: 'Command center' },
        { image: orbitRoles, caption: 'Roles & access' },
        { image: orbitWorkflow, caption: 'Workflow monitor' },
        { image: orbitAssist, caption: 'Ask ORBit' },
        { image: orbitAssistResponse, caption: 'Live approval assistance' },
      ],
      period: 'Apr 2024 - Present',
      contribution: 'Frontend, backend APIs, integrations, and deployment',
      problem: 'Enterprise migrations need configurable connections, consistent field mapping, data quality checks, and visibility into each processing step across SAP and non-SAP systems.',
      approach: 'Worked on React and TypeScript workflow interfaces alongside FastAPI services. Celery and Redis support long-running processing, while SAP HANA Cloud stores application data. SAP BTP connectivity services and a Java/JCo bridge support access to on-premise SAP systems.',
      delivery: 'Contributed to frontend and backend deployment on SAP BTP Cloud Foundry and Docker-based AWS environments, including service bindings, environment configuration, application logs, and connectivity troubleshooting.',
      description:
        'An enterprise data migration and integration platform for SAP and non-SAP systems, supporting migration pipelines, connector configuration, mapping, cleansing, monitoring, and cloud deployment.',
      features: [
        'Migration project, connector, and pipeline management UI',
        'Field mapping, validation, staging, transformation, cleansing, and loading flows',
        'FastAPI services with SAP HANA Cloud, SQLAlchemy, Pydantic, Celery, and Redis',
        'SAP BTP, Cloud Foundry, SAP Cloud Connector, RFC/BAPI, Docker, and AWS deployment support',
      ],
      details:
        'Built the React and TypeScript frontend for migration projects, connector configuration, field mapping, pipeline management, execution monitoring, and data-processing workflows. Created dynamic forms, data tables, dashboards, visual pipeline interfaces, and reusable components with React Hook Form, Zod, TanStack Query, React Flow, and Recharts. Developed and supported FastAPI services using SQLAlchemy, Pydantic, SAP HANA Cloud, Celery, and Redis. Worked on extraction, staging, transformation, validation, cleansing, loading, SAP BTP Destinations, SAP Cloud Connector, Java/JCo RFC/BAPI communication, AI-assisted field mapping, AI data-cleansing workflows, Docker, AWS, SAP BTP Cloud Foundry deployment, service bindings, runtime configuration, logs, and troubleshooting.',
      tech: ['React.js', 'TypeScript', 'Python', 'FastAPI', 'SAP HANA Cloud', 'SAP BTP', 'SQLAlchemy', 'Pydantic', 'Celery', 'Redis', 'Cloud Foundry', 'SAP Cloud Connector', 'RFC/BAPI', 'Docker', 'AWS', 'React Hook Form', 'Zod', 'TanStack Query', 'React Flow', 'Recharts'],
      github: '',
      live: '',
    },
    {
      title: 'HRMS',
      subtitle: 'Employee Onboarding & Digital HR Workflow',
      image: hrmsImage,
      gallery: [
        { image: hrmsImage, caption: 'Dashboard' },
        { image: hrmsTasks, caption: 'Task board' },
        { image: hrmsEmployees, caption: 'Employees' },
        { image: hrmsReports, caption: 'Reports' },
        { image: hrmsAssets, caption: 'Employee IT assets' },
        { image: hrmsChecklist, caption: 'Onboarding checklist' },
        { image: hrmsDocuments, caption: 'Employee documents' },
      ],
      period: 'May 2025 - Jan 2026',
      contribution: 'React frontend and REST API integration',
      problem: 'Employee onboarding requires collecting multiple categories of information and documents while keeping validation, progress, and navigation consistent.',
      approach: 'Built reusable React form components and stepper-based navigation for personal, address, emergency contact, bank, document, and employment information. Added field validation, input sanitization, and file type and size checks before API submission.',
      delivery: 'Integrated frontend modules with REST APIs, adapted the interface for different screen sizes, and worked with backend developers and business teams to resolve onboarding and API integration issues.',
      description:
        'A Human Resources Management System that digitizes employee onboarding, information collection, validation, document submission, and HR workflows.',
      features: [
        'Multi-step onboarding workflow for employee information collection',
        'Reusable form components with field-level validation and input sanitization',
        'Document upload with file type and file size validation',
        'REST API integration, responsive UI, Git collaboration, and frontend/API debugging',
      ],
      details:
        'Developed the employee onboarding application using React.js and Tailwind CSS. Implemented multi-step onboarding flows for personal, address, emergency contact, bank, document, and employment information. Built reusable form components, field-level validation, stepper-based navigation, onboarding progress tracking, document upload and validation workflows, file type and size validation, input sanitization, REST API integration, responsive UI components for different screen sizes, Git collaboration, and frontend/API debugging with backend developers and business teams.',
      tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'Git'],
      github: '',
      live: '',
    },
  ],
};

export type Project = (typeof portfolio.projects)[number];
