export interface SkillItem {
  id: string;
  name: string;
  category:
    | 'Programming'
    | 'Artificial Intelligence'
    | 'Electronics'
    | 'Embedded Systems'
    | 'VLSI'
    | 'Cloud Computing'
    | 'Cybersecurity'
    | 'Development Tools';
  summary: string;
  verifiedSource: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: 'AI Systems' | 'Embedded & Hardware';
  period: string;
  tagline: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  technologies: string[];
  features: string[];
  conceptualModelType: 'chatbot' | 'document-scanner' | 'traffic-city';
  conceptualLabel: string;
  screenshotPath?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  statusOrGrade: string;
  highlights: string[];
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  partnerLine?: string;
  resumePeriod: string;
  certificateDateNote: string;
  summary: string;
  skillsLearned: string[];
  certificateId?: string;
  certificateImage: string;
  certificatePdf: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Cloud & AI' | 'Cybersecurity' | 'Hardware & VLSI' | 'Skill Development';
  issuedDate: string;
  credentialCode?: string;
  description: string;
  previewImage: string;
  pdfPath: string;
  aspectRatio: number;
}

export interface AchievementItem {
  id: string;
  title: string;
  type: 'Certificate of Achievement' | 'Certification Recognition' | 'Academic & IEEE Participation';
  organization: string;
  date: string;
  description: string;
  previewImage?: string;
  pdfPath?: string;
}

export const ASSET_PATHS = {
  portrait: '/assets/photos/shahid-portrait.webp',
  portraitFallback: '/assets/photos/shahid-portrait.jpeg',
  resumePdf: '/assets/resume/Mohammed_Shahid_A_Resume.pdf',
  resumePreviewP1: '/assets/resume/resume-preview-p1.webp',
  certificates: {
    ociAi: '/assets/certificates/oci-ai-foundations.webp',
    ociFoundations: '/assets/certificates/oci-foundations.webp',
    ciscoCyber: '/assets/certificates/cisco-cybersecurity.webp',
    ciscoCyberAlt: '/assets/certificates/cisco-cybersecurity-alt.webp',
    vlsiStrydo: '/assets/certificates/vlsi-strydo.webp',
    corizoInternship: '/assets/certificates/embedded-corizo-internship.webp',
    corizoTraining: '/assets/certificates/embedded-corizo-training.webp',
    codsoftCyber: '/assets/certificates/cybersecurity-codsoft.webp',
    genAiOracle: '/assets/certificates/genai-oracle-adroit.webp',
  },
  certificatePdfs: {
    ociAi: '/assets/certificates/pdfs/oci-ai-foundations.pdf',
    ociFoundations: '/assets/certificates/pdfs/oci-foundations.pdf',
    ciscoCyber: '/assets/certificates/pdfs/cisco-cybersecurity.pdf',
    ciscoCyberAlt: '/assets/certificates/pdfs/cisco-cybersecurity-alt.pdf',
    vlsiStrydo: '/assets/certificates/pdfs/vlsi-strydo.pdf',
    corizoInternship: '/assets/certificates/pdfs/embedded-corizo-internship.pdf',
    corizoTraining: '/assets/certificates/pdfs/embedded-corizo-training.pdf',
    codsoftCyber: '/assets/certificates/pdfs/cybersecurity-codsoft.pdf',
    genAiOracle: '/assets/certificates/pdfs/genai-oracle-adroit.pdf',
    nmEbpl: '/assets/certificates/pdfs/nm-ebpl.pdf',
    nmIiot: '/assets/certificates/pdfs/nm-iiot.pdf',
  },
  achievements: {
    nmEbpl: '/assets/achievements/nm-ebpl.webp',
    nmIiot: '/assets/achievements/nm-iiot.webp',
  },
} as const;

export const PROFILE_DATA = {
  brand: 'SHAHID / CHROME',
  brandMark: 'SHAHID MD',
  monogram: 'MS',
  fullName: 'Mohammed Shahid A',
  displayFirst: 'MOHAMMED',
  displayLast: 'SHAHID A.',
  title: 'Electronics & Communication Engineering',
  roleShort: 'ECE Student',
  academicStatus: 'Final-Year B.E. ECE Student (7th Semester)',
  institution: 'C. Abdul Hakeem College of Engineering & Technology',
  primaryTagline: 'Engineering Beyond Boundaries.',
  secondaryTagline: 'Where Engineering Meets Intelligence.',
  heroSupporting:
    'Exploring the intersection of electronics, artificial intelligence and intelligent engineering systems.',
  introduction:
    'Highly motivated Final Year Electronics and Communication Engineering student with strong foundations across Artificial Intelligence, Embedded Systems, VLSI Design, Oracle Cloud Infrastructure, and Cybersecurity. Focused on bridging hardware-level precision with intelligent software architectures through practical engineering builds.',
  careerFocus:
    'Bridging silicon-level digital electronics and microcontroller hardware with retrieval-augmented AI systems, cloud foundations, and secure network engineering.',
  interests: [
    'Artificial Intelligence',
    'Embedded Systems',
    'VLSI Design',
    'Cloud Computing',
    'Cybersecurity',
    'Digital Electronics',
  ],
  languages: ['English', 'Tamil', 'Urdu'],
  personalStrengths: [
    'Problem Solving',
    'Team Collaboration',
    'Time Management',
    'Quick Learner',
    'Adaptability',
    'Communication',
  ],
  contact: {
    email: 'alanjishahid05@gmail.com',
    region: 'Tamil Nadu, India',
    linkedin: 'https://www.linkedin.com/in/shahid-mohammed-340606363',
    linkedinLabel: 'linkedin.com/in/shahid-mohammed-340606363',
    github: 'https://github.com/shahidzzp',
    githubLabel: 'github.com/shahidzzp',
  },
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary: 'Core language for AI workflows, OpenAI API integrations, LangChain pipelines, and automation.',
    verifiedSource: 'Resume · Projects 01 & 02',
  },
  {
    id: 'sql',
    name: 'SQL (Basics)',
    category: 'Programming',
    summary: 'Structured relational querying fundamentals for data retrieval and storage.',
    verifiedSource: 'Resume · Technical Skills',
  },
  {
    id: 'cpp-arduino',
    name: 'C / C++ (Arduino)',
    category: 'Programming',
    summary: 'Microcontroller firmware logic for ultrasonic sensing and real-time signal control.',
    verifiedSource: 'Resume · Project 03',
  },
  {
    id: 'ai-genai',
    name: 'Artificial Intelligence & Generative AI',
    category: 'Artificial Intelligence',
    summary: 'Conversational LLM architectures, prompt engineering, and retrieval-augmented document QA.',
    verifiedSource: 'Oracle OCI AI Associate · AdroIT GenAI Internship',
  },
  {
    id: 'rag-faiss',
    name: 'LangChain & FAISS Retrieval',
    category: 'Artificial Intelligence',
    summary: 'Document chunking, vector similarity indexing, and PDF question-answering workflows.',
    verifiedSource: 'Resume · Project 02',
  },
  {
    id: 'digital-electronics',
    name: 'Digital Electronics',
    category: 'Electronics',
    summary: 'Combinational and sequential logic design, timing fundamentals, and circuit analysis.',
    verifiedSource: 'B.E. & Diploma ECE Curriculum',
  },
  {
    id: 'embedded-systems',
    name: 'Embedded Systems',
    category: 'Embedded Systems',
    summary: 'Microcontroller interfacing, sensor calibration, and real-time hardware-software control.',
    verifiedSource: 'Corizo Internship · Smart Traffic Project',
  },
  {
    id: 'iiot',
    name: 'Industrial IoT & Industry 4.0',
    category: 'Embedded Systems',
    summary: 'Connected industrial sensing architectures and smart automation workflows.',
    verifiedSource: 'Naan Mudhalvan · InGage Certificate',
  },
  {
    id: 'vlsi',
    name: 'VLSI Design Fundamentals',
    category: 'VLSI',
    summary: 'VLSI design flow, RTL design basics, and functional verification concepts.',
    verifiedSource: 'Strydo Technologies VLSI Internship',
  },
  {
    id: 'oci',
    name: 'Oracle Cloud Infrastructure (OCI)',
    category: 'Cloud Computing',
    summary: 'Cloud core architecture, AI services foundations, identity, and compute concepts.',
    verifiedSource: 'OCI 2025 Foundations & AI Foundations Associate',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity Fundamentals',
    category: 'Cybersecurity',
    summary: 'Threat analysis, network security principles, online safety, and ethical hacking basics.',
    verifiedSource: 'Cisco Networking Academy · CodSoft Internship',
  },
  {
    id: 'linux-git',
    name: 'Linux, Git & GitHub',
    category: 'Development Tools',
    summary: 'Command-line environment proficiency, version control, and collaborative repository management.',
    verifiedSource: 'Resume · Technical Skills',
  },
];

export const TOOLS_LIST = [
  { name: 'Python', category: 'Language' },
  { name: 'OpenAI API', category: 'AI Platform' },
  { name: 'Oracle Cloud', category: 'Cloud' },
  { name: 'Arduino IDE', category: 'Embedded' },
  { name: 'Proteus', category: 'Circuit Sim' },
  { name: 'Google Colab', category: 'Notebooks' },
  { name: 'VS Code', category: 'Editor' },
  { name: 'Git', category: 'VCS' },
  { name: 'GitHub', category: 'Platform' },
  { name: 'Linux', category: 'OS' },
  { name: 'SQL', category: 'Database' },
  { name: 'MS Office', category: 'Productivity' },
] as const;

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ai-chatbot-openai',
    number: '01',
    title: 'AI Chatbot using OpenAI API',
    category: 'AI Systems',
    period: 'Jan 2025 – Feb 2025',
    tagline: 'Context-aware conversational interface powered by prompt engineering and Python.',
    overview:
      'Developed an intelligent conversational chatbot using the OpenAI API and Streamlit, delivering natural language understanding and context-retaining dialogue flows.',
    problemStatement:
      'Static rule-based FAQ bots fail to maintain multi-turn conversational context or interpret nuanced user queries cleanly.',
    proposedSolution:
      'Built a structured Python and Streamlit application integrating the OpenAI API with curated system prompts and session-level conversation history management.',
    technologies: ['Python', 'OpenAI API', 'Streamlit', 'Prompt Engineering'],
    features: [
      'Natural language understanding with multi-turn context awareness',
      'Prompt-engineered response framing for consistent accuracy',
      'Interactive Streamlit web interface for rapid conversation testing',
    ],
    conceptualModelType: 'chatbot',
    conceptualLabel: 'Conceptual 3D Neural Dialogue Architecture (Not an actual screenshot)',
  },
  {
    id: 'ai-document-assistant',
    number: '02',
    title: 'AI Document Assistant',
    category: 'AI Systems',
    period: 'Mar 2025 – Apr 2025',
    tagline: 'Retrieval-based PDF summarization and question-answering engine with FAISS & LangChain.',
    overview:
      'Built an AI-powered document assistant capable of ingesting uploaded PDF files, summarizing dense technical passages, and answering user queries grounded in document context.',
    problemStatement:
      'Manual inspection of lengthy technical reports and multi-page PDFs slows down engineering research and knowledge extraction.',
    proposedSolution:
      'Implemented a retrieval-augmented generation pipeline using LangChain, FAISS vector indexing, PDF text extraction, and the OpenAI API inside a Streamlit workspace.',
    technologies: ['Python', 'OpenAI API', 'LangChain', 'FAISS', 'Streamlit', 'PDF Processing'],
    features: [
      'Automated PDF parsing and semantic text chunking',
      'FAISS vector similarity search for grounded answer retrieval',
      'Document summarization and direct question answering',
    ],
    conceptualModelType: 'document-scanner',
    conceptualLabel: 'Conceptual 3D Document Indexing & Scan Rig (Not an actual screenshot)',
  },
  {
    id: 'smart-traffic-light',
    number: '03',
    title: 'Smart Traffic Light Management System',
    category: 'Embedded & Hardware',
    period: 'May 2025 – Jun 2025',
    tagline: 'Density-adaptive Arduino intersection controller with ultrasonic vehicle sensing.',
    overview:
      'Designed and simulated an intelligent traffic light control system using Arduino Uno and HC-SR04 ultrasonic sensors to dynamically measure lane vehicle density and optimize signal timing.',
    problemStatement:
      'Fixed-timer traffic signals waste green-light intervals on empty lanes while congested approaches accumulate delays.',
    proposedSolution:
      'Engineered C/C++ microcontroller control logic reading ultrasonic distance thresholds in real time to prioritize congested lanes, validated end-to-end in Wokwi Simulation.',
    technologies: ['Arduino Uno', 'HC-SR04', 'C/C++', 'Wokwi Simulation'],
    features: [
      'Real-time lane vehicle density detection via HC-SR04 ultrasonic sensors',
      'Adaptive green-phase timing based on measured queue presence',
      'Full circuit and firmware validation inside Wokwi hardware simulator',
    ],
    conceptualModelType: 'traffic-city',
    conceptualLabel: 'Conceptual 3D Intersection & Ultrasonic Array (Not an actual screenshot)',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'be-ece',
    period: '2024 – 2027',
    degree: 'Bachelor of Engineering — Electronics & Communication Engineering',
    institution: 'C. Abdul Hakeem College of Engineering & Technology',
    location: 'Tamil Nadu, India',
    statusOrGrade: 'Currently pursuing · 7th Semester',
    highlights: [
      'Core focus on VLSI Design, Embedded Systems, Digital Electronics, and AI integration.',
      'Completed industry-aligned internships across Generative AI, VLSI, Embedded Systems, and Cybersecurity.',
      'Active participant in technical workshops and college IEEE events.',
    ],
  },
  {
    id: 'diploma-ece',
    period: '2020 – 2023',
    degree: 'Diploma in Electronics & Communication Engineering',
    institution: 'Shree Sitheswarar Polytechnic College',
    location: 'Ranipet District, Tamil Nadu',
    statusOrGrade: '81% Aggregate',
    highlights: [
      'Built strong hands-on foundation in electronic circuits, microcontrollers, and communication hardware.',
      'Graduated with 81% marks before advancing directly into B.E. ECE.',
    ],
  },
  {
    id: 'sslc',
    period: '2020',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Sree Venkateswara Matric HR Sec School',
    location: 'Chennai, Tamil Nadu',
    statusOrGrade: 'Completed in 2020',
    highlights: [
      'Completed secondary education with core strength in mathematics and physical sciences.',
    ],
  },
];

export const INTERNSHIPS_DATA: InternshipItem[] = [
  {
    id: 'oracle-genai',
    role: 'Generative AI Internship',
    organization: 'Oracle University / AdroIT Technologies',
    partnerLine: 'Naan Mudhalvan Initiative · Conducted on behalf of Oracle',
    resumePeriod: 'May 2025',
    certificateDateNote: 'Verified Internship Certificate (Oracle University & AdroIT Technologies)',
    summary:
      'Completed an online Generative AI internship conducted on behalf of Oracle under the Naan Mudhalvan initiative, facilitated by AdroIT Technologies.',
    skillsLearned: ['Generative AI Foundations', 'Prompt Design', 'OCI AI Concepts', 'Applied LLM Workflows'],
    certificateImage: ASSET_PATHS.certificates.genAiOracle,
    certificatePdf: ASSET_PATHS.certificatePdfs.genAiOracle,
  },
  {
    id: 'strydo-vlsi',
    role: 'VLSI Internship',
    organization: 'Strydo Technologies Pvt. Ltd.',
    partnerLine: 'MSME · ISO 9001:2015 · NASSCOM · AICTE Recognized',
    resumePeriod: 'Jun 2025 – Jul 2025',
    certificateDateNote: '25th June to 25th July · Cert Issue Date: 25-07-2026',
    summary:
      'Completed intensive internship training in VLSI covering the semiconductor VLSI design flow, RTL design fundamentals, and digital verification concepts.',
    skillsLearned: ['VLSI Design Flow', 'RTL Design Basics', 'Digital Verification Concepts', 'Logic Architecture'],
    certificateId: '2026832',
    certificateImage: ASSET_PATHS.certificates.vlsiStrydo,
    certificatePdf: ASSET_PATHS.certificatePdfs.vlsiStrydo,
  },
  {
    id: 'corizo-embedded',
    role: 'Embedded Systems Internship',
    organization: 'Corizo',
    partnerLine: 'In association with IIT Bombay Mood Indigo',
    resumePeriod: 'Aug 2025 – Sep 2025',
    certificateDateNote: '06 August 2025 to 30 September 2025 (Training cert: 04 Sep 2025)',
    summary:
      'Completed hands-on training and internship in Embedded Systems, working with microcontroller architectures, interfacing, and real-time embedded applications.',
    skillsLearned: ['Microcontrollers', 'Embedded C / Firmware', 'Real-Time Interfacing', 'Hardware Prototyping'],
    certificateId: 'CRZ120546',
    certificateImage: ASSET_PATHS.certificates.corizoInternship,
    certificatePdf: ASSET_PATHS.certificatePdfs.corizoInternship,
  },
  {
    id: 'codsoft-cyber',
    role: 'Cybersecurity Virtual Internship',
    organization: 'CodSoft',
    partnerLine: '4-Week Virtual Internship Program · ISO 9001:2015',
    resumePeriod: 'May 2025 – Jun 2025',
    certificateDateNote: '01/07/2026 to 31/07/2026 on Certificate (Issued 01/08/2026)',
    summary:
      'Completed a 4-week virtual internship in Cyber Security focusing on cybersecurity fundamentals, ethical hacking concepts, network security, and threat analysis.',
    skillsLearned: ['Cybersecurity Fundamentals', 'Network Security', 'Threat Analysis', 'Ethical Hacking Basics'],
    certificateId: '9a64b36',
    certificateImage: ASSET_PATHS.certificates.codsoftCyber,
    certificatePdf: ASSET_PATHS.certificatePdfs.codsoftCyber,
  },
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'cert-oci-ai',
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    category: 'Cloud & AI',
    issuedDate: 'May 03, 2025',
    credentialCode: '101579492OCI25AICFA',
    description:
      'Oracle Corporation Certificate of Recognition for Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.',
    previewImage: ASSET_PATHS.certificates.ociAi,
    pdfPath: ASSET_PATHS.certificatePdfs.ociAi,
    aspectRatio: 1.29,
  },
  {
    id: 'cert-oci-foundations',
    title: 'OCI 2025 Certified Foundations Associate',
    issuer: 'Oracle University',
    category: 'Cloud & AI',
    issuedDate: 'May 04, 2025',
    credentialCode: '101579492OCI25FNDCFA',
    description:
      'Oracle Corporation Certificate of Recognition for Oracle Cloud Infrastructure 2025 Certified Foundations Associate.',
    previewImage: ASSET_PATHS.certificates.ociFoundations,
    pdfPath: ASSET_PATHS.certificatePdfs.ociFoundations,
    aspectRatio: 1.29,
  },
  {
    id: 'cert-genai-adroit',
    title: 'Generative AI Internship Certificate',
    issuer: 'Oracle University / AdroIT Technologies',
    category: 'Cloud & AI',
    issuedDate: 'May 2025',
    description:
      'Internship in Gen AI conducted online on behalf of Oracle under the Naan Mudhalvan initiative, facilitated by AdroIT Technologies.',
    previewImage: ASSET_PATHS.certificates.genAiOracle,
    pdfPath: ASSET_PATHS.certificatePdfs.genAiOracle,
    aspectRatio: 1.41,
  },
  {
    id: 'cert-cisco-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    category: 'Cybersecurity',
    issuedDate: 'Aug 01, 2026',
    credentialCode: '822f0718-eba7-409e-8f69-afca762a8cf2',
    description:
      'Student-level verified credential covering online safety, cyber threats, vulnerabilities, and organizational defense fundamentals.',
    previewImage: ASSET_PATHS.certificates.ciscoCyber,
    pdfPath: ASSET_PATHS.certificatePdfs.ciscoCyber,
    aspectRatio: 1.29,
  },
  {
    id: 'cert-codsoft-cyber',
    title: 'Cyber Security Internship Completion',
    issuer: 'CodSoft',
    category: 'Cybersecurity',
    issuedDate: 'Aug 01, 2026',
    credentialCode: '9a64b36',
    description:
      '4-week virtual internship in Cyber Security covering threat analysis, network security, and ethical hacking basics.',
    previewImage: ASSET_PATHS.certificates.codsoftCyber,
    pdfPath: ASSET_PATHS.certificatePdfs.codsoftCyber,
    aspectRatio: 1.41,
  },
  {
    id: 'cert-vlsi-strydo',
    title: 'VLSI Internship Certificate',
    issuer: 'Strydo Technologies Pvt. Ltd.',
    category: 'Hardware & VLSI',
    issuedDate: 'Jul 25, 2026',
    credentialCode: '2026832',
    description:
      'Internship training in VLSI design flow, RTL design fundamentals, and digital verification.',
    previewImage: ASSET_PATHS.certificates.vlsiStrydo,
    pdfPath: ASSET_PATHS.certificatePdfs.vlsiStrydo,
    aspectRatio: 1.41,
  },
  {
    id: 'cert-corizo-internship',
    title: 'Embedded Systems Internship',
    issuer: 'Corizo · IIT Bombay Mood Indigo',
    category: 'Hardware & VLSI',
    issuedDate: 'Sep 30, 2025',
    credentialCode: 'CRZ120546',
    description:
      'Embedded Systems internship (06 Aug 2025 – 30 Sep 2025) focused on microcontrollers and real-time hardware applications.',
    previewImage: ASSET_PATHS.certificates.corizoInternship,
    pdfPath: ASSET_PATHS.certificatePdfs.corizoInternship,
    aspectRatio: 1.41,
  },
  {
    id: 'cert-corizo-training',
    title: 'Embedded Systems Training Certificate',
    issuer: 'Corizo · IIT Bombay Mood Indigo',
    category: 'Hardware & VLSI',
    issuedDate: 'Sep 04, 2025',
    description:
      'Certificate of Training in Embedded Systems recognizing active participation and practical engineering execution.',
    previewImage: ASSET_PATHS.certificates.corizoTraining,
    pdfPath: ASSET_PATHS.certificatePdfs.corizoTraining,
    aspectRatio: 1.41,
  },
  {
    id: 'cert-nm-iiot',
    title: 'Industrial IoT & Industry 4.0',
    issuer: 'Naan Mudhalvan · InGage',
    category: 'Skill Development',
    issuedDate: 'Nov 17, 2025',
    description:
      'Tamil Nadu Skill Development Corporation Certificate of Achievement for Industrial IoT and Industry 4.0.',
    previewImage: ASSET_PATHS.achievements.nmIiot,
    pdfPath: ASSET_PATHS.certificatePdfs.nmIiot,
    aspectRatio: 1.41,
  },
  {
    id: 'cert-nm-ebpl',
    title: 'EBPL — Employability Based Project Learning',
    issuer: 'Naan Mudhalvan · AdroIT Technologies',
    category: 'Skill Development',
    issuedDate: 'Oct 05, 2025',
    description:
      'Tamil Nadu Skill Development Corporation Certificate of Achievement for successful completion of EBPL.',
    previewImage: ASSET_PATHS.achievements.nmEbpl,
    pdfPath: ASSET_PATHS.certificatePdfs.nmEbpl,
    aspectRatio: 1.41,
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'ach-nm-iiot',
    title: 'Industrial IoT and Industry 4.0 — Certificate of Achievement',
    type: 'Certificate of Achievement',
    organization: 'Tamil Nadu Skill Development Corporation (Naan Mudhalvan) · InGage',
    date: 'November 17, 2025',
    description:
      'Awarded Certificate of Achievement under the Government of Tamil Nadu Naan Mudhalvan Scheme for completing Industrial IoT and Industry 4.0.',
    previewImage: ASSET_PATHS.achievements.nmIiot,
    pdfPath: ASSET_PATHS.certificatePdfs.nmIiot,
  },
  {
    id: 'ach-nm-ebpl',
    title: 'EBPL — Certificate of Achievement',
    type: 'Certificate of Achievement',
    organization: 'Tamil Nadu Skill Development Corporation (Naan Mudhalvan) · AdroIT Technologies',
    date: 'October 05, 2025',
    description:
      'Awarded Certificate of Achievement under the Naan Mudhalvan Scheme for completing Employability Based Project Learning (EBPL).',
    previewImage: ASSET_PATHS.achievements.nmEbpl,
    pdfPath: ASSET_PATHS.certificatePdfs.nmEbpl,
  },
  {
    id: 'ach-oracle-dual',
    title: 'Dual Oracle Cloud Infrastructure 2025 Associate Certifications',
    type: 'Certification Recognition',
    organization: 'Oracle University',
    date: 'May 2025',
    description:
      'Earned both OCI 2025 Certified AI Foundations Associate and OCI 2025 Certified Foundations Associate recognitions in consecutive days.',
    previewImage: ASSET_PATHS.certificates.ociAi,
    pdfPath: ASSET_PATHS.certificatePdfs.ociAi,
  },
  {
    id: 'ach-ieee-workshops',
    title: 'Technical Workshops & College IEEE Participation',
    type: 'Academic & IEEE Participation',
    organization: 'C. Abdul Hakeem College of Engineering & Technology',
    date: '2024 – 2026',
    description:
      'Active participant in technical engineering workshops and college IEEE events, complemented by sustained analytical problem-solving.',
  },
];

export const NAVIGATION_ITEMS = [
  { id: 'identity', index: '01', label: 'Identity' },
  { id: 'about', index: '02', label: 'About' },
  { id: 'capabilities', index: '03', label: 'Capabilities' },
  { id: 'selected-works', index: '04', label: 'Selected Works' },
  { id: 'evolution', index: '05', label: 'Evolution' },
  { id: 'experience', index: '06', label: 'Experience' },
  { id: 'credentials', index: '07', label: 'Credentials' },
  { id: 'distinctions', index: '08', label: 'Distinctions' },
  { id: 'archive', index: '09', label: 'Archive' },
  { id: 'connection', index: '10', label: 'Connection' },
] as const;

export type SectionId = (typeof NAVIGATION_ITEMS)[number]['id'];
