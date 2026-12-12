/**
 * Professional experience and the impact metrics tied to it.
 * Dates use YYYY-MM. Set `end: null` to mark a role as current.
 */

export type Metric = {
  id: string;
  value: string;
  label: string;
  context: string;
  experienceId: string;
};

export type Experience = {
  id: string;
  organization: string;
  shortName: string;
  descriptor: string;
  role: string;
  location: string;
  start: string;
  end: string | null;
  summary: string;
  highlights: string[];
  stack: string[];
  metricIds: string[];
};

export const experience: Experience[] = [
  {
    id: "amanleek",
    organization: "Amanleek",
    shortName: "Amanleek",
    descriptor: "A leading digital insurance aggregator",
    role: "Software Engineer",
    location: "Remote",
    start: "2023-08",
    end: "2025-04",
    summary:
      "Built and maintained the customer-facing insurance comparison experience, from provider integrations and pricing flows to the move onto AWS.",
    highlights: [
      "Built React, TypeScript and Tailwind customer-facing applications supporting more than 100,000 monthly active users.",
      "Integrated insurance-provider APIs and built dynamic pricing workflows on Redux and TypeScript.",
      "Built OCR-enabled workflows into the customer journey.",
      "Instrumented product analytics with Mixpanel.",
      "Reduced funnel drop-off by 25%.",
      "Led the migration to AWS, moving backend logic to Node.js Lambda functions and the database to Amazon Aurora.",
      "Reduced backend latency by 37.5%.",
      "Worked across product and engineering to take features from requirements to production.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "AWS Lambda",
      "Amazon Aurora",
      "Mixpanel",
    ],
    metricIds: ["mau", "latency", "funnel"],
  },
  {
    id: "wael-el-taweel",
    organization: "Wael El-Taweel for Society Development",
    shortName: "Wael El-Taweel",
    descriptor: "Software consultancy",
    role: "Software Engineer",
    location: "Remote",
    start: "2020-04",
    end: "2023-07",
    summary: "Full-stack development for clients across finance, education and e-commerce.",
    highlights: [
      "Built React and Node.js applications for finance, education and e-commerce clients.",
      "Designed and implemented REST APIs consumed by web front ends.",
      "Introduced React Query caching, reducing redundant API calls by 40%.",
      "Built a reusable component library, reducing development time by approximately 30%.",
    ],
    stack: ["React", "Node.js", "Express", "React Query", "REST APIs", "JavaScript"],
    metricIds: ["api-calls"],
  },
];

export const metrics: Metric[] = [
  {
    id: "mau",
    value: "100K+",
    label: "monthly active users",
    context: "Customer-facing insurance comparison applications at Amanleek.",
    experienceId: "amanleek",
  },
  {
    id: "latency",
    value: "37.5%",
    label: "backend latency reduction",
    context: "Amanleek backend, alongside the AWS migration to Lambda and Aurora.",
    experienceId: "amanleek",
  },
  {
    id: "funnel",
    value: "25%",
    label: "less funnel drop-off",
    context: "Amanleek customer funnel.",
    experienceId: "amanleek",
  },
  {
    id: "api-calls",
    value: "40%",
    label: "fewer redundant API calls",
    context: "React Query caching introduced across client applications.",
    experienceId: "wael-el-taweel",
  },
];

export function getExperience(id: string) {
  return experience.find((e) => e.id === id);
}
