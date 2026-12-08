export type DocumentKind = 'pdf' | 'image';
export type DocumentCollectionGroup = 'certification' | 'achievement' | 'resume';

export interface DocumentManifestEntry {
  id: string;
  title: string;
  issuingOrganization: string;
  category: string;
  documentType: DocumentKind;
  collection: DocumentCollectionGroup;
  originalDocumentPath: string;
  thumbnailPath: string;
  thumbnailFallbackPath: string;
  issueDate?: string;
  verificationUrl?: string;
  credentialCode?: string;
  description: string;
  aspectRatio: number;
}

export const DOCUMENT_ASSET_PATHS = {
  portrait: '/assets/photos/shahid-portrait.webp',
  portraitFallback: '/assets/photos/shahid-portrait.jpeg',
  resumePdf: '/assets/resume/Mohammed_Shahid_A_Resume.pdf',
  resumePreviewP1: '/assets/resume/resume-preview-p1.webp',
  resumePreviewP1Fallback: '/assets/resume/resume-preview-p1.jpg',
  certificates: {
    ociAi: '/assets/certificates/thumbnails/oci-ai-foundations.webp',
    ociAiFallback: '/assets/certificates/thumbnails/oci-ai-foundations.jpg',
    ociFoundations: '/assets/certificates/thumbnails/oci-foundations.webp',
    ociFoundationsFallback: '/assets/certificates/thumbnails/oci-foundations.jpg',
    ciscoCyber: '/assets/certificates/thumbnails/cisco-cybersecurity.webp',
    ciscoCyberFallback: '/assets/certificates/thumbnails/cisco-cybersecurity.jpg',
    ciscoCyberAlt: '/assets/certificates/thumbnails/cisco-cybersecurity-alt.webp',
    ciscoCyberAltFallback: '/assets/certificates/thumbnails/cisco-cybersecurity-alt.jpg',
    vlsiStrydo: '/assets/certificates/thumbnails/vlsi-strydo.webp',
    vlsiStrydoFallback: '/assets/certificates/thumbnails/vlsi-strydo.jpg',
    corizoInternship: '/assets/certificates/thumbnails/embedded-corizo-internship.webp',
    corizoInternshipFallback: '/assets/certificates/thumbnails/embedded-corizo-internship.jpg',
    corizoTraining: '/assets/certificates/thumbnails/embedded-corizo-training.webp',
    corizoTrainingFallback: '/assets/certificates/thumbnails/embedded-corizo-training.jpg',
    codsoftCyber: '/assets/certificates/thumbnails/cybersecurity-codsoft.webp',
    codsoftCyberFallback: '/assets/certificates/thumbnails/cybersecurity-codsoft.jpg',
    genAiOracle: '/assets/certificates/thumbnails/genai-oracle-adroit.webp',
    genAiOracleFallback: '/assets/certificates/thumbnails/genai-oracle-adroit.jpg',
  },
  certificatePdfs: {
    ociAi: '/assets/certificates/oci-ai-foundations.pdf',
    ociFoundations: '/assets/certificates/oci-foundations.pdf',
    ciscoCyber: '/assets/certificates/cisco-cybersecurity.pdf',
    ciscoCyberAlt: '/assets/certificates/cisco-cybersecurity-alt.pdf',
    vlsiStrydo: '/assets/certificates/vlsi-strydo.pdf',
    corizoInternship: '/assets/certificates/embedded-corizo-internship.pdf',
    corizoTraining: '/assets/certificates/embedded-corizo-training.pdf',
    codsoftCyber: '/assets/certificates/cybersecurity-codsoft.pdf',
    genAiOracle: '/assets/certificates/genai-oracle-adroit.pdf',
    nmEbpl: '/assets/achievements/nm-ebpl.pdf',
    nmIiot: '/assets/achievements/nm-iiot.pdf',
  },
  achievements: {
    nmEbpl: '/assets/achievements/thumbnails/nm-ebpl.webp',
    nmEbplFallback: '/assets/achievements/thumbnails/nm-ebpl.jpg',
    nmIiot: '/assets/achievements/thumbnails/nm-iiot.webp',
    nmIiotFallback: '/assets/achievements/thumbnails/nm-iiot.jpg',
  },
} as const;

export const DOCUMENTS_MANIFEST: DocumentManifestEntry[] = [
  {
    id: 'cert-oci-ai',
    title: 'OCI 2025 Certified AI Foundations Associate',
    issuingOrganization: 'Oracle University',
    category: 'Cloud & AI',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.ociAi,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.ociAi,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.ociAiFallback,
    issueDate: 'May 03, 2025',
    credentialCode: '101579492OCI25AICFA',
    description:
      'Oracle Corporation Certificate of Recognition for Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.',
    aspectRatio: 1.29,
  },
  {
    id: 'cert-oci-foundations',
    title: 'OCI 2025 Certified Foundations Associate',
    issuingOrganization: 'Oracle University',
    category: 'Cloud & AI',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.ociFoundations,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.ociFoundations,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.ociFoundationsFallback,
    issueDate: 'May 04, 2025',
    credentialCode: '101579492OCI25FNDCFA',
    description:
      'Oracle Corporation Certificate of Recognition for Oracle Cloud Infrastructure 2025 Certified Foundations Associate.',
    aspectRatio: 1.29,
  },
  {
    id: 'cert-genai-adroit',
    title: 'Generative AI Internship Certificate',
    issuingOrganization: 'Oracle University / AdroIT Technologies',
    category: 'Cloud & AI',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.genAiOracle,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.genAiOracle,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.genAiOracleFallback,
    issueDate: 'May 2025',
    description:
      'Internship in Gen AI conducted online on behalf of Oracle under the Naan Mudhalvan initiative, facilitated by AdroIT Technologies.',
    aspectRatio: 1.41,
  },
  {
    id: 'cert-cisco-cyber',
    title: 'Introduction to Cybersecurity',
    issuingOrganization: 'Cisco Networking Academy',
    category: 'Cybersecurity',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.ciscoCyber,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.ciscoCyber,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.ciscoCyberFallback,
    issueDate: 'Aug 01, 2026',
    credentialCode: '822f0718-eba7-409e-8f69-afca762a8cf2',
    description:
      'Student-level verified credential covering online safety, cyber threats, vulnerabilities, and organizational defense fundamentals.',
    aspectRatio: 1.29,
  },
  {
    id: 'cert-codsoft-cyber',
    title: 'Cyber Security Internship Completion',
    issuingOrganization: 'CodSoft',
    category: 'Cybersecurity',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.codsoftCyber,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.codsoftCyber,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.codsoftCyberFallback,
    issueDate: 'Aug 01, 2026',
    credentialCode: '9a64b36',
    description:
      '4-week virtual internship in Cyber Security covering threat analysis, network security, and ethical hacking basics.',
    aspectRatio: 1.41,
  },
  {
    id: 'cert-vlsi-strydo',
    title: 'VLSI Internship Certificate',
    issuingOrganization: 'Strydo Technologies Pvt. Ltd.',
    category: 'Hardware & VLSI',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.vlsiStrydo,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.vlsiStrydo,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.vlsiStrydoFallback,
    issueDate: 'Jul 25, 2026',
    credentialCode: '2026832',
    description:
      'Internship training in VLSI design flow, RTL design fundamentals, and digital verification.',
    aspectRatio: 1.41,
  },
  {
    id: 'cert-corizo-internship',
    title: 'Embedded Systems Internship',
    issuingOrganization: 'Corizo · IIT Bombay Mood Indigo',
    category: 'Hardware & VLSI',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.corizoInternship,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.corizoInternship,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.corizoInternshipFallback,
    issueDate: 'Sep 30, 2025',
    credentialCode: 'CRZ120546',
    description:
      'Embedded Systems internship (06 Aug 2025 – 30 Sep 2025) focused on microcontrollers and real-time hardware applications.',
    aspectRatio: 1.41,
  },
  {
    id: 'cert-corizo-training',
    title: 'Embedded Systems Training Certificate',
    issuingOrganization: 'Corizo · IIT Bombay Mood Indigo',
    category: 'Hardware & VLSI',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.corizoTraining,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.corizoTraining,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.corizoTrainingFallback,
    issueDate: 'Sep 04, 2025',
    description:
      'Certificate of Training in Embedded Systems recognizing active participation and practical engineering execution.',
    aspectRatio: 1.41,
  },
  {
    id: 'cert-nm-iiot',
    title: 'Industrial IoT & Industry 4.0',
    issuingOrganization: 'Naan Mudhalvan · InGage',
    category: 'Skill Development',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.nmIiot,
    thumbnailPath: DOCUMENT_ASSET_PATHS.achievements.nmIiot,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.achievements.nmIiotFallback,
    issueDate: 'Nov 17, 2025',
    description:
      'Tamil Nadu Skill Development Corporation Certificate of Achievement for Industrial IoT and Industry 4.0.',
    aspectRatio: 1.41,
  },
  {
    id: 'cert-nm-ebpl',
    title: 'EBPL — Employability Based Project Learning',
    issuingOrganization: 'Naan Mudhalvan · AdroIT Technologies',
    category: 'Skill Development',
    documentType: 'pdf',
    collection: 'certification',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.nmEbpl,
    thumbnailPath: DOCUMENT_ASSET_PATHS.achievements.nmEbpl,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.achievements.nmEbplFallback,
    issueDate: 'Oct 05, 2025',
    description:
      'Tamil Nadu Skill Development Corporation Certificate of Achievement for successful completion of EBPL.',
    aspectRatio: 1.41,
  },
  {
    id: 'ach-nm-iiot',
    title: 'Industrial IoT and Industry 4.0 — Certificate of Achievement',
    issuingOrganization: 'Tamil Nadu Skill Development Corporation (Naan Mudhalvan) · InGage',
    category: 'Certificate of Achievement',
    documentType: 'pdf',
    collection: 'achievement',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.nmIiot,
    thumbnailPath: DOCUMENT_ASSET_PATHS.achievements.nmIiot,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.achievements.nmIiotFallback,
    issueDate: 'November 17, 2025',
    description:
      'Awarded Certificate of Achievement under the Government of Tamil Nadu Naan Mudhalvan Scheme for completing Industrial IoT and Industry 4.0.',
    aspectRatio: 1.41,
  },
  {
    id: 'ach-nm-ebpl',
    title: 'EBPL — Certificate of Achievement',
    issuingOrganization: 'Tamil Nadu Skill Development Corporation (Naan Mudhalvan) · AdroIT Technologies',
    category: 'Certificate of Achievement',
    documentType: 'pdf',
    collection: 'achievement',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.nmEbpl,
    thumbnailPath: DOCUMENT_ASSET_PATHS.achievements.nmEbpl,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.achievements.nmEbplFallback,
    issueDate: 'October 05, 2025',
    description:
      'Awarded Certificate of Achievement under the Naan Mudhalvan Scheme for completing Employability Based Project Learning (EBPL).',
    aspectRatio: 1.41,
  },
  {
    id: 'ach-oracle-dual',
    title: 'Dual Oracle Cloud Infrastructure 2025 Associate Certifications',
    issuingOrganization: 'Oracle University',
    category: 'Certification Recognition',
    documentType: 'pdf',
    collection: 'achievement',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.certificatePdfs.ociAi,
    thumbnailPath: DOCUMENT_ASSET_PATHS.certificates.ociAi,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.certificates.ociAiFallback,
    issueDate: 'May 2025',
    credentialCode: '101579492OCI25AICFA',
    description:
      'Earned both OCI 2025 Certified AI Foundations Associate and OCI 2025 Certified Foundations Associate recognitions in consecutive days.',
    aspectRatio: 1.29,
  },
  {
    id: 'resume-cv',
    title: 'Mohammed Shahid A — Curriculum Vitae',
    issuingOrganization: 'Mohammed Shahid A',
    category: 'Curriculum Vitae',
    documentType: 'pdf',
    collection: 'resume',
    originalDocumentPath: DOCUMENT_ASSET_PATHS.resumePdf,
    thumbnailPath: DOCUMENT_ASSET_PATHS.resumePreviewP1,
    thumbnailFallbackPath: DOCUMENT_ASSET_PATHS.resumePreviewP1Fallback,
    description:
      'Complete academic and engineering resume of Mohammed Shahid A covering education, internships, certifications, and projects.',
    aspectRatio: 0.707,
  },
];

export function isPdfAssetPath(path: string): boolean {
  return path.split('?')[0].trim().toLowerCase().endsWith('.pdf');
}

/**
 * Ensures an image element or WebGL texture NEVER receives a raw .pdf URL.
 */
export function resolveSafeThumbnailSrc(
  primaryPath?: string,
  fallbackImagePath?: string
): string | null {
  if (primaryPath && !isPdfAssetPath(primaryPath)) {
    return primaryPath;
  }
  if (fallbackImagePath && !isPdfAssetPath(fallbackImagePath)) {
    return fallbackImagePath;
  }
  return null;
}
