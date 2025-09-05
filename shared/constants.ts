// Sample data for projects
export const projects = [
  {
    id: 1,
    name: "Tutor-Based Application",
    description:
      "AI-powered tutoring application that provides personalized learning experiences.",
    image: "/lovable-uploads/b1e382c0-b1aa-40d6-ad3d-193f157fd612.png",
    fixedPrice: 1000,
    hourlyPrice: 20,
    category: "llm",
    testLiveLink: "/projects/tutor-based",
    detailsLink: "/projects/tutor-based",
    technologies: ["React", "Node.js", "OpenAI", "PostgreSQL"],
    position: 2,
  },
  {
    id: 2,
    name: "RAGs Support Chatbot",
    description:
      "Retrieval-Augmented Generation chatbot for intelligent customer support.",
    image: "/lovable-uploads/350e8594-5ac8-48b6-8647-854a8481a0a3.png",
    fixedPrice: 1500,
    hourlyPrice: 20,
    category: "llm",
    testLiveLink: "/projects/rags",
    detailsLink: "/projects/rags",
    technologies: ["Python", "LLaMA", "RAG", "Groq"],
    position: 3,
  },
  {
    id: 3,
    name: "Unstructured → Structured Data",
    description:
      "Convert unstructured data into structured formats for better analysis.",
    image: "/lovable-uploads/fcbbc496-5159-4813-9ccd-4c4df82c3b8c.png",
    fixedPrice: 1200,
    hourlyPrice: 22,
    category: "llm",
    testLiveLink: "/projects/unstructured-to-structured-data",
    detailsLink: "/projects/unstructured-to-structured-data",
    technologies: ["Python", "NLP", "pandas", "FastAPI"],
    position: 5,
  },
  {
    id: 4,
    name: "Multi-Agent UI Tool",
    description:
      "Multiple AI agents working together to provide comprehensive solutions.",
    image: "/lovable-uploads/c477fbc7-8092-4ea6-8dfd-7e6e50962c82.png",
    fixedPrice: 1000,
    hourlyPrice: 20,
    category: "rl",
    testLiveLink: "/simple-ai-flow-builder",
    detailsLink: "/multi-agent-ui-tool-project",
    technologies: ["React", "Node.js", "OpenAI", "WebSockets"],
    position: 4,
  },
  {
    id: 5,
    name: "Vehicle Recommendation System",
    description:
      "ML-based system for recommending vehicles based on user preferences.",
    image: "/lovable-uploads/27154417-afa2-4477-a1f8-a35c12553236.png",
    fixedPrice: 2200,
    hourlyPrice: 20,
    category: "rl",
    testLiveLink: "/vehicle-recommendation-system",
    detailsLink: "/vehicle-recommendation-system",
    technologies: ["Python", "TensorFlow", "React", "MongoDB"],
    position: 6,
  },
  {
    id: 6,
    name: "E-commerce Recommendation Engine",
    description: "Smart product recommendations for e-commerce platforms.",
    image: "/lovable-uploads/56afba23-4952-400b-8722-a556aaf6311e.png",
    fixedPrice: 1800,
    hourlyPrice: 20,
    category: "rl",
    testLiveLink: "/projects/ecommerce-recommendation-engine",
    demoLink: "/projects/ecommerce-recommendation-engine",
    detailsLink: "/projects/ecommerce-recommendation-engine",
    technologies: ["Python", "Scikit-learn", "React", "Redis"],
    position: 1,
  },
  {
    id: 7,
    name: "Dynamic Pricing",
    description: "AI-driven pricing strategy that adapts to market conditions.",
    image: "/lovable-uploads/1351c22e-65ba-4068-924c-1918d7e90511.png",
    fixedPrice: 1500,
    hourlyPrice: 20,
    category: "logistics",
    testLiveLink: "/dynamic-pricing",
    detailsLink: "/dynamic-pricing",
    technologies: ["Python", "Machine Learning", "React", "PostgreSQL"],
    position: 8,
  },
  {
    id: 8,
    name: "Demand Forecasting (Heat Maps)",
    description:
      "Predict demand patterns with visual heat maps for better planning.",
    image: "/lovable-uploads/73295f70-cf27-4514-98d8-af7ac363d66e.png",
    fixedPrice: 1200,
    hourlyPrice: 20,
    category: "logistics",
    testLiveLink: "/demand-forecasting",
    demoLink: "/projects/demand-forecasting-project",
    detailsLink: "/projects/demand-forecasting-project",
    technologies: ["Python", "TensorFlow", "D3.js", "PostgreSQL"],
    position: 0,
  },
  {
    id: 9,
    name: "Driver Dispatch Matching",
    description:
      "Optimize driver assignments for deliveries using advanced algorithms.",
    image: "/lovable-uploads/445a4762-6740-4465-8fe1-79538cc9be4f.png",
    fixedPrice: 1800,
    hourlyPrice: 20,
    category: "logistics",
    testLiveLink: null,
    detailsLink: "/driver-dispatch-matching",
    technologies: ["Python", "Optimization", "React", "Redis"],
    position: 7,
  },
];

export const categories = [
  "all",
  "education",
  "ai",
  "automation",
  "automotive",
  "ecommerce",
  "analytics",
  "data",
  "pricing",
  "logistics",
];

export const timeOptions = Array.from({ length: 96 }, (_, i) => {
  const hour = Math.floor(i / 4);
  const minute = (i % 4) * 15;
  return {
    value: hour * 60 + minute, // total minutes since midnight
    label: `${hour.toString().padStart(2, "0")}:${minute
      .toString()
      .padStart(2, "0")}`,
  };
});

// Convert "HH:MM" to minutes since midnight
export const timeStringToMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// Convert minutes since midnight to "HH:MM"
export const minutesToTimeString = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

export const weekDays = [
  { label: "Sunday", value: "sun" },
  { label: "Monday", value: "mon" },
  { label: "Tuesday", value: "tue" },
  { label: "Wednesday", value: "wed" },
  { label: "Thursday", value: "thu" },
  { label: "Friday", value: "fri" },
  { label: "Saturday", value: "sat" },
];

export const gradeOptions = [
  { label: "Class 10", value: "class10" },
  { label: "Class 11", value: "class11" },
  { label: "Class 12", value: "class12" },
];

export const subjectOptions = [
  { label: "Mathematics", value: "math" },
  { label: "Physics", value: "Physics" },
  { label: "Psychology", value: "Psychology" },
  { label: "Biology", value: "Biology" },
  { label: "Chemistry-1 & 2", value: "Chemistry12" },
  { label: "English", value: "English" },
];

export const class10Subjects = [
  { label: "Mathematics", value: "math" },
  { label: "Science", value: "science" },
  { label: "Social Science", value: "socialscience" },
];

export const class11Subjects = [
  { label: "Biology", value: "Biology" },
  { label: "Chemistry-1 & 2", value: "Chemistry12" },
  { label: "Psychology", value: "Psychology" },
];

export const class12Subjects = [
  { label: "Biology", value: "Biology" },
  { label: "Chemistry-1 & 2", value: "Chemistry12" },
  { label: "Psychology", value: "Psychology" },
];
