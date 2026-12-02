import { Project } from '../types';

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'ai-lab',
    title: 'MOSEB Student Lab',
    category: '3D / Interactive',
    secondaryCategories: ['AI Agents', 'Full-Stack', 'AI / ML'],
    description: 'A browser-based virtual chemistry laboratory with 3D simulations, AI-assisted experiment guidance, and autonomous multi-agent workflows.',
    longDescription: 'MOSEB_STUDENT_LAB combines a React and Three.js virtual laboratory with a FastAPI backend, ChromaDB hybrid search, YOLOv8 vision, SQLite, and more than ten specialized AI agents. Students can run chemistry experiments, analyze scientific data, monitor safety, generate reports, and interact with a coordinated agent system.',
    technologies: ['React 19', 'Three.js', 'TypeScript', 'FastAPI', 'ChromaDB', 'YOLOv8', 'SQLite', 'SQLAlchemy', 'Vite'],
    features: [
      'Interactive 3D chemistry laboratory with heating, cooling, stirring, and apparatus controls',
      'Ten-plus specialized agents for research, safety, vision, stoichiometry, spectroscopy, reporting, and quality analysis',
      'Hybrid semantic and keyword search over protocols, safety documents, and reports',
      'YOLOv8-powered lab optic and apparatus analysis',
      'Structured experiment reports and persistent SQLite records',
      'Light and dark portfolio presentation with responsive project details'
    ],
    architectureSummary: 'React / Three.js Frontend -> FastAPI -> Multi-Agent Orchestrator -> ChromaDB + YOLOv8 + SQLite',
    architectureNodes: [
      { id: 'lab-ui', label: 'Virtual Lab UI', role: '3D experiment and lab controls', highlight: true },
      { id: 'orchestrator', label: 'Master Orchestrator', role: 'Intent routing and agent coordination', highlight: true },
      { id: 'agents', label: 'Specialized Agents', role: 'Safety, research, chemistry, vision, and reporting', highlight: false },
      { id: 'knowledge', label: 'ChromaDB', role: 'Protocol and document retrieval', highlight: false },
      { id: 'vision', label: 'YOLOv8', role: 'Apparatus and fluid analysis', highlight: false },
      { id: 'data', label: 'SQLite', role: 'Experiment data and error telemetry', highlight: false }
    ],
    architectureFlow: ['React / Three.js Interface', 'FastAPI Request', 'Agent Orchestrator', 'Specialized Agents', 'ChromaDB / YOLOv8', 'SQLite Response'],
    githubUrl: 'https://github.com/123bruke/AI_lab',
    featured: true,
    type: 'multi-agent'
  },
  {
    id: 'ethio-football-digitals',
    title: 'PitchSide — Ethiopian Football Digitals',
    category: 'Full-Stack',
    secondaryCategories: ['AI / ML', 'Computer Vision', '3D / Interactive', 'Backend'],
    description: 'A two-frontend football platform combining a 3D 5v5 game, social networking, AI match assistance, match prediction, and private administration.',
    longDescription: 'PitchSide evolves an original 3D arcade football project into a complete player and administrator platform. It includes social feeds, profiles, follows, direct messages, an AI assistant, match predictions, PostgreSQL and Neo4j services, and a separate private admin frontend.',
    technologies: ['React 19', 'TypeScript', 'Three.js', 'FastAPI', 'PostgreSQL', 'Neo4j', 'scikit-learn', 'Docker', 'Nginx'],
    features: [
      'Public player app with signup, login, social feed, discovery, profiles, and direct messages',
      'Retained 3D 5v5 football game with tactical AI opponent and keyboard or touch controls',
      'CPU-trained match outcome prediction from documented pre-match features',
      'Optional local Ollama football assistant and symbolic MeTTa explanation rules',
      'Private administrator frontend with account and activity management',
      'Docker Compose deployment with FastAPI, PostgreSQL, Neo4j, and Nginx'
    ],
    architectureSummary: 'Player + Admin Frontends -> FastAPI -> PostgreSQL / Neo4j -> Prediction, Game AI, and Assistant Services',
    architectureNodes: [
      { id: 'player', label: 'Player App', role: 'Social, profile, chat, and 3D game', highlight: true },
      { id: 'admin', label: 'Admin App', role: 'Private account and activity management', highlight: false },
      { id: 'api', label: 'FastAPI', role: 'Authentication and application services', highlight: true },
      { id: 'prediction', label: 'Prediction MLP', role: 'Match outcome estimation', highlight: false },
      { id: 'postgres', label: 'PostgreSQL', role: 'Accounts and application records', highlight: false },
      { id: 'neo4j', label: 'Neo4j', role: 'Social relationships and graph data', highlight: false }
    ],
    architectureFlow: ['Player or Admin Frontend', 'FastAPI API', 'PostgreSQL / Neo4j', 'Prediction or AI Assistant', 'Secure Response'],
    githubUrl: 'https://github.com/123bruke/Ethio_Football_Digitals',
    featured: true,
    type: 'pipeline'
  },
  {
    id: 'visionrag',
    title: 'VisionRAG — Multimodal Retrieval-Augmented Generation',
    category: 'RAG',
    secondaryCategories: ['AI / ML', 'Computer Vision'],
    description: 'A multimodal retrieval system that grounds answers across diagrams, PDFs, images, video, and live camera input.',
    technologies: ['Python', 'FastAPI', 'ColPali', 'Vision LLMs', 'ChromaDB', 'React', 'TypeScript'],
    features: ['Multimodal document and image ingestion', 'Visual grounding and bounding-box citations', 'Streaming chat and voice mode', 'Live camera visual queries', 'Top-K multimodal retrieval'],
    githubUrl: 'https://github.com/123bruke/Gen_AI/tree/main/VisionRAG',
    featured: true,
    type: 'pipeline'
  },
  {
    id: 'moseb-job-portal',
    title: 'Moseb AI-Powered Job Portal',
    category: 'AI Agents',
    secondaryCategories: ['Full-Stack', 'AI / ML'],
    description: 'An AI-assisted job matching platform for resume analysis, candidate ranking, recommendations, and recruiter management.',
    technologies: ['React 19', 'TypeScript', 'Python', 'LangGraph', 'FastAPI', 'Firebase'],
    features: ['Multi-agent job and resume analysis', 'Semantic candidate matching', 'Recruiter applicant dashboard', 'Real-time job alerts', 'Interview preparation and salary assistance'],
    githubUrl: 'https://github.com/123bruke/Moseb_job_portal',
    featured: true,
    type: 'multi-agent'
  },
  {
    id: 'gust-house-management',
    title: 'Family Guest House Management System',
    category: 'Full-Stack',
    secondaryCategories: ['Backend'],
    description: 'A bilingual guest-house platform for rooms, reservations, payments, expenses, audit records, and role-based staff operations.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Vite'],
    features: ['Room and guest management', 'Reservation and check-in workflows', 'ETB and USD payment tracking', 'Financial reports and audit events', 'English and Amharic with light and dark themes'],
    githubUrl: 'https://github.com/123bruke/Gust_House_Management_System',
    featured: true,
    type: 'standard'
  },
  {
    id: 'icog-vendor-agent',
    title: 'Autonomous Vendor Assessment Agent',
    category: 'AI Agents',
    secondaryCategories: ['RAG', 'Backend', 'AI / ML'],
    description: 'A LangGraph ReAct agent that evaluates vendor requests against policies and produces auditable decisions.',
    technologies: ['Python', 'LangGraph', 'ChromaDB', 'RAG', 'SQLite', 'Flask', 'pytest'],
    features: ['ReAct agent execution loop', 'Policy retrieval and evidence validation', 'Deterministic approval and rejection decisions', 'Security and prompt-injection checks', 'Automated audit trail'],
    githubUrl: 'https://github.com/123bruke/icog_vendor/tree/main/vendor-assessment-agent',
    featured: true,
    type: 'react-agent'
  },
  {
    id: 'biocypher-research',
    title: 'BioCypher Knowledge Graph Research',
    category: 'Research',
    secondaryCategories: ['AI / ML'],
    description: 'Biomedical knowledge graph research combining BioCypher, Neo4j, ontologies, and KGX workflows.',
    technologies: ['Python', 'BioCypher', 'Neo4j', 'Ontologies', 'KGX', 'Graph Algorithms'],
    features: ['Biomedical ontology mapping', 'Entity extraction and normalization', 'Neo4j graph integration', 'KGX data harmonization', 'Multi-hop knowledge discovery'],
    githubUrl: 'https://github.com/123bruke/biocypher_intern_project',
    featured: true,
    type: 'knowledge-graph'
  },
  {
    id: '3d-chemistry-lab',
    title: 'Virtual 3D Chemistry Laboratory',
    category: '3D / Interactive',
    secondaryCategories: ['Full-Stack'],
    description: 'An interactive browser-based 3D chemistry laboratory for measurements, liquid transfers, and guided AI-supported experiments.',
    technologies: ['React 19', 'TypeScript', 'Three.js', 'React Three Fiber', 'Zustand', 'Vite'],
    features: ['Interactive 3D laboratory', 'Digital balance and graduated cylinders', 'Density and mass calculations', 'Guided experiment workflows', 'AI experiment assistance'],
    githubUrl: 'https://github.com/123bruke/3d_labs',
    featured: true,
    type: '3d-lab'
  },
  {
    id: 'chatflow-app',
    title: 'ChatFlow — Real-Time Messaging',
    category: 'Full-Stack',
    secondaryCategories: ['Backend'],
    description: 'A responsive real-time chat application with Firebase authentication, Firestore messaging, presence, and read receipts.',
    technologies: ['React 19', 'TypeScript', 'Firebase', 'Firestore', 'Vite', 'Tailwind CSS'],
    features: ['Real-time one-to-one messaging', 'Online presence and read receipts', 'Multi-provider authentication', 'Media and document messages', 'Firestore security rules'],
    githubUrl: 'https://github.com/123bruke/chat_app',
    featured: true,
    type: 'realtime-chat'
  }
];

export const MORE_PROJECTS: Project[] = [
  {
    id: 'smart-ai-hospital', title: 'SMART AI Hospital', category: 'AI / ML', secondaryCategories: ['Full-Stack', 'Backend'],
    description: 'Intelligent healthcare management and clinical decision support.',
    technologies: ['Python', 'Machine Learning', 'FastAPI', 'React', 'PostgreSQL'], features: ['Patient triage', 'Electronic health records', 'Clinical decision support'],
    githubUrl: 'https://github.com/123bruke', featured: false, type: 'standard'
  },
  {
    id: 'astu-ai-assistant', title: 'ASTU AI Assistant', category: 'RAG', secondaryCategories: ['AI Agents', 'Full-Stack'],
    description: 'Campus RAG assistant for university regulations, curricula, and student guides.',
    technologies: ['Python', 'LangChain', 'ChromaDB', 'FastAPI', 'React'], features: ['Semantic university document retrieval', 'Source-cited responses', 'Academic question assistance'],
    githubUrl: 'https://github.com/123bruke', featured: false, type: 'standard'
  },
  {
    id: 'photo-maths', title: 'Photo Maths', category: 'Computer Vision', secondaryCategories: ['AI / ML', 'Full-Stack'],
    description: 'Vision-based equation solver using OCR, LaTeX parsing, and computation.',
    technologies: ['Python', 'OpenCV', 'SymPy', 'React'], features: ['Math symbol segmentation', 'LaTeX extraction', 'Step-by-step solutions'],
    githubUrl: 'https://github.com/123bruke', featured: false, type: 'standard'
  },
  {
    id: 'smart-resume-checker', title: 'Smart Resume Checker', category: 'AI / ML', secondaryCategories: ['RAG', 'Full-Stack'],
    description: 'Automated resume scoring for keyword relevance, readability, and job alignment.',
    technologies: ['Python', 'NLP', 'Vector Embeddings', 'FastAPI'], features: ['Job-description similarity', 'Resume metric scoring', 'Actionable recommendations'],
    githubUrl: 'https://github.com/123bruke', featured: false, type: 'standard'
  }
];
