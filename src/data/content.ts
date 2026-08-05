// ─── Portfolio Content ──────────────────────────────────────────────
// All placeholder content lives here for easy swapping.
// Replace name, bio, projects, skills, and links with your own.

export const profile = {
  name: 'Rahul Sinha',
  role: 'Software Engineer',
  tagline: 'I build AI-powered, full-stack products — from RAG pipelines to real-time apps — with a focus on performance and clean architecture.',
  email: '2006rahulsinha@gmail.com',
  resumeUrl: '/rahul_sinha_resume.pdf',
  photo: '/rahul_sinha_photo.jpg',
  bio: [
    "I'm a Computer Science student at VIT Chennai (CGPA 8.85) and an aspiring software engineer who loves building at the intersection of AI/ML and full-stack engineering. My work spans RAG-based codebase assistants, predictive financial systems, and voice-first mobile apps for underserved communities.",
    "I previously interned at Appen AI, where I built a cross-platform wellness app MVP using React.js, React Native, and AI-driven recommendation logic. Outside of coursework, I compete in hackathons — I won VIT's Smart India Hackathon 2025 for a multilingual AI advisory app for farmers.",
  ],
  funFacts: [
    'Won VITSIH 2025, building a multilingual AI advisory app for farmers, solo.',
    'Oracle Cloud Infrastructure 2025 Generative AI Professional certified.',
  ],
};

export const projects = [
  {
    title: 'RepoChat',
    description:
      'An AI-powered codebase Q&A platform using hybrid retrieval (vector search, BM25, reciprocal rank fusion, cross-encoder reranking) to answer questions over ingested repositories.',
    techStack: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Groq', 'Nomic'],
    image:
      'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1200',
    liveUrl: 'https://rag-code-evaluator-frontend.vercel.app/',
    githubUrl: '',
    writeup:
      'Achieved a 0.803 composite RAG score (84% retrieval accuracy) through hybrid retrieval. Migrated from local ChromaDB to a multi-tenant, JWT-authenticated Supabase/pgvector setup, scoping ingestion and retrieval per user. Implemented real-time SSE streaming with conversational memory and query contextualization for follow-ups. Decoupled inference from local infrastructure by integrating Groq (GPT-OSS-120B) and Nomic embeddings, removing the GPU dependency. Built an interactive 3D UMAP visualization of the codebase embedding space with Plotly for exploring semantic code relationships.',
  },
  {
    title: 'Predictive Expense Management System',
    description:
      'A financial planning app that forecasts per-category spending with confidence intervals and generates AI-driven financial reports and recommendations.',
    techStack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'Prophet', 'Groq LLM'],
    image:
      'https://images.pexels.com/photos/3194519/pexels-photo-3194519.jpeg?auto=compress&cs=tinysrgb&w=1200',
    liveUrl: 'https://budget-tracker-eight-lemon.vercel.app/',
    githubUrl: '',
    writeup:
      'Architected a Python microservice using Facebook Prophet to train time-series models on user expense history, predicting next month\'s budget with confidence intervals. Integrated Groq\'s Llama 3.3 70B model to analyze spending summaries and surface actionable insights across five categories, including overview, trends, and recommendations. Improved API reliability and cost efficiency by ~60% by implementing per-user rate limiting via Upstash Redis across a two-layer protection architecture spanning Next.js and FastAPI.',
  },
  {
    title: 'Krishivani',
    description:
      'An AI-powered government scheme assistant helping farmers discover and understand agricultural schemes, built solo for Smart India Hackathon 2025.',
    techStack: ['React Native', 'Expo', 'Flask', 'FAISS', 'Gemini', 'Together AI'],
    image:
      'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    liveUrl: '',
    githubUrl: '',
    writeup:
      'Built an end-to-end mobile platform (frontend + backend), solo, at Smart India Hackathon 2025. Integrated Gemini and Together AI into a RAG-based backend, connecting the mobile frontend to scheme-query responses grounded in government documents. Built a voice-first query interface using Google Cloud Speech-to-Text and gTTS, supporting 8+ regional languages via Google Cloud Translate for low-literacy accessibility. Won VITSIH 2025 (VIT Smart India Hackathon).',
  },
];

export const skillCategories = [
  {
    name: 'Languages',
    skills: [
      { name: 'C++', icon: 'FileCode' },
      { name: 'Java', icon: 'Coffee' },
      { name: 'Python', icon: 'Terminal' },
      { name: 'JavaScript', icon: 'FileCode' },
      { name: 'TypeScript', icon: 'FileCode' },
      { name: 'HTML/CSS', icon: 'Code' },
    ],
  },
  {
    name: 'Frameworks',
    skills: [
      { name: 'React.js', icon: 'Atom' },
      { name: 'Next.js', icon: 'Globe' },
      { name: 'React Native', icon: 'Smartphone' },
      { name: 'Node.js', icon: 'Server' },
      { name: 'FastAPI', icon: 'Zap' },
    ],
  },
  {
    name: 'Tools & Other',
    skills: [
      { name: 'Git & GitHub', icon: 'GitBranch' },
      { name: 'Docker', icon: 'Container' },
      { name: 'SQL', icon: 'Database' },
      { name: 'Jira', icon: 'Kanban' },
      { name: 'Vercel', icon: 'Cloud' },
      { name: 'Railway', icon: 'CloudLightning' },
      { name: 'REST APIs', icon: 'Network' },
      { name: 'LLM Integration', icon: 'Sparkles' },
    ],
  },
];

export const socials = {
  github: 'https://github.com/2006rahulsinha',
  linkedin: 'https://linkedin.com/in/rahul-sinha-2a01aa293',
  email: '2006rahulsinha@gmail.com',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];