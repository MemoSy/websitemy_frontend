interface AIProjectData {
  price: string;                    // Project cost
  clientType: string;              // Type of client
  complexity: "بسيط" | "متوسط" | "متقدم" | "معقد";
  teamSize: string;                // Development team size
  keyFeatures: string[];           // Main project features
  clientFeedback: string;          // Client testimonial
  maintenance?: string;            // Maintenance info
  specialRequirements?: string[];  // Special requirements
}

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  imageAlt?: string;
  youtubeVideo: string;
  category: string;
  technologies: string[];
  duration?: string;
  rating?: number;
  status?: string;
  delivery?: string;
  gallery?: Array<{ src: string; alt: string }>;
  reviews: Review[];
  liveUrl?: string;
  liveUrlLabel?: string;
  liveUrlIsPlaceholder?: boolean;
  operatingSystem?: string;
  applicationCategory?: string;
  githubUrl?: string;
  objectives: string[];
  challenges: string[];
  features: string[];
  aiData?: AIProjectData;
  /** Optional, project-detail page only. Up to 4 short one-line facts shown in the hero. */
  facts?: Array<{ label: string; value: string }>;
  /** Optional three-card summary shown at the top of the overview. */
  highlights?: { idea: string; built: string; result: string };
  /** Optional features grouped by audience or module (e.g. teacher / student). */
  featureGroups?: Array<{ key: string; title: string; items: Array<{ title: string; text: string }> }>;
  /** Optional challenges paired with how they were solved. */
  challengeDetails?: Array<{ title: string; problem: string; solution: string }>;
}

export interface Review {
  id: string;
  name: string;
  email: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  description: string;
  projects: Project[];
}
