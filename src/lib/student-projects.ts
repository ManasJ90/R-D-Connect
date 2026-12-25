export interface StudentProject {
  id: string;
  title: string;
  department_id: string;
  title_cropped?: boolean;
}

// Titles marked cropped end where the supplied spreadsheet screenshot cuts off.
const aiTitles: [string, boolean?][] = [
  ['Prepwise AI'],
  ['Glitch hunter: an autonomous game tester'],
  ['The Yellow Line: An AI-based platform edge safety monitoring', true],
  ['Nexus Smart Campus: An integrated real-time academic, IoT tra…', true],
  ['STRIDE: An AI-powered mock interview system'],
  ['Adaptive multi-agent path planning for vehicles'],
  ['AI-based driver monitoring and automated emergency response', true],
  ['GenomeAI: An AI-based DNA sequence analysis and disease', true],
  ['AI-based smart navigation system for visually impaired individuals', true],
  ['AI Based Ayurvedic Dosha Analysis – Early Cancer Risk', true],
  ['VERITAS AI-Driven Framework for Multi-Techn… Detection', true],
  ['AI-Powered Secure Medical Image Protection System'],
  ['AI-Based Smart Civic Issue Reporting System for Road Infrastructure', true],
  ['AI Based Cyber Threat Simulation and Detection using Red Team', true],
];

const cseTitles: [string, boolean?][] = [
  ['A Unified Haptic Glove for Multi-Domain Train…', true],
  ['AI-Based Secure Border Intrusion Detection', true],
  ['Carbon Footprint Tracking in Logistics System', true],
  ['Privacy-Preserving Intelligent Collaboratio… Searchable Encryption and Client-Side AI', true],
  ['AI Powered Smart Banking Assistant'],
  ['AI-Powered Deepfake Audio Detection in Hindi', true],
];

export const STUDENT_PROJECTS: StudentProject[] = [
  ...aiTitles.map(([title, cropped], i) => ({
    id: `student-aids-${i + 1}`, title, department_id: 'dept-aids', title_cropped: cropped,
  })),
  ...cseTitles.map(([title, cropped], i) => ({
    id: `student-cse-${i + 1}`, title, department_id: 'dept-cse', title_cropped: cropped,
  })),
];
