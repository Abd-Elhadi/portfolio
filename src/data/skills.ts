/**
 * Technical skills, grouped by area. Add, remove or reorder names freely.
 */

export type SkillGroup = { id: string; title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Angular",
      "Redux",
      "Zustand",
      "Jotai",
      "React Query",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "Java",
      "Spring Boot",
      "REST APIs",
      "JWT",
      "JPA",
      "Microservices",
    ],
  },
  {
    id: "data",
    title: "Data",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Amazon Aurora"],
  },
  {
    id: "cloud",
    title: "Cloud and infrastructure",
    skills: [
      "AWS Lambda",
      "Amazon S3",
      "Amazon SQS",
      "Amazon SNS",
      "Amazon SES",
      "Docker",
      "Terraform",
      "OpenTofu",
    ],
  },
  {
    id: "ai",
    title: "AI",
    skills: [
      "CrewAI",
      "Model Context Protocol",
      "FastMCP",
      "OpenAI Agents SDK",
      "Gemini API",
      "Structured outputs",
      "Guardrails",
    ],
  },
  {
    id: "quality",
    title: "Testing and quality",
    skills: ["Jest", "React Testing Library", "Vitest", "Debugging", "Performance optimization"],
  },
  {
    id: "cs",
    title: "Computer science",
    skills: [
      "Algorithms",
      "Data structures",
      "System design",
      "Distributed systems",
      "CQRS",
      "Event sourcing",
      "Eventual consistency",
    ],
  },
];
