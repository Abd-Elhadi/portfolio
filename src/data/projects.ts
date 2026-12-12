import type { DiagramSpec } from "@/types/diagram";

/**
 * Project metadata. Long-form case study text lives in
 * src/content/projects/<slug>.mdx.
 *
 * Links render in production only when `verified` is true. Set it after
 * confirming the URL loads and the repository is public.
 */

export type ProjectLink = { label: string; url: string; verified: boolean };

export type Motif = "constellation" | "waves" | "lattice" | "rows" | "stack";

export type Project = {
  slug: string;
  index: string;
  title: string;
  /** Used where space is tight, e.g. capability evidence links. */
  shortTitle?: string;
  category: string;
  /** YYYY-MM */
  date: string;
  context: string;
  summary: string;
  highlights: string[];
  stack: string[];
  motif: Motif;
  tone: "accent" | "action";
  featured: boolean;
  links: { repo?: ProjectLink; demo?: ProjectLink };
  /** Real screenshots only. Missing images fall back to the diagram. */
  images: { src: string; alt: string; width: number; height: number }[];
  diagram: DiagramSpec;
};

export const projects: Project[] = [
  {
    slug: "ai-interview-coach",
    index: "01",
    title: "AI Interview Coach",
    category: "Agentic AI / Multi-Agent Systems",
    date: "2026-10",
    context: "Team project, MIU CS529 AI Engineering",
    summary:
      "An interview practice system where specialized agents run the session, call tools through an MCP server, keep memory between turns and return structured feedback with a PDF report.",
    highlights: [
      "CrewAI orchestration across specialized agents",
      "FastMCP server exposing eight tools",
      "Pydantic models for structured outputs",
      "SQLite-backed memory",
      "PII redaction and prompt-injection safeguards",
      "Automated feedback and PDF report generation",
    ],
    stack: ["Python", "CrewAI", "FastMCP", "Pydantic", "SQLite", "Gradio"],
    motif: "constellation",
    tone: "accent",
    featured: true,
    links: {
      repo: {
        label: "GitHub repository",
        url: "https://github.com/Abd-Elhadi/ai-interview-coach",
        verified: true,
      },
      demo: {
        label: "Live demo on Hugging Face",
        url: "https://huggingface.co/spaces/abdelhadiOM/ai-interview-coach",
        verified: true,
      },
    },
    images: [],
    diagram: {
      id: "ai-interview-coach",
      title: "AI Interview Coach architecture",
      summary:
        "Candidate input passes through guardrails into a CrewAI orchestration layer. Agents call tools on a FastMCP server, the crew reads and writes SQLite memory, and results are validated by Pydantic models before feedback and a PDF report return to the candidate.",
      width: 960,
      height: 400,
      nodes: [
        {
          id: "candidate",
          label: "Candidate",
          sub: "Gradio interface",
          x: 20,
          y: 170,
          kind: "actor",
          description:
            "The person practicing. Answers questions and receives feedback through a Gradio interface.",
        },
        {
          id: "guard",
          label: "Guardrails",
          sub: "PII · injection checks",
          x: 260,
          y: 170,
          kind: "guard",
          description:
            "Input is screened before it reaches any agent: personal information is redacted and prompt-injection attempts are checked.",
        },
        {
          id: "crew",
          label: "CrewAI orchestration",
          sub: "Tasks and sequencing",
          x: 500,
          y: 170,
          kind: "core",
          description:
            "Coordinates the interview: which agent acts next, what context it receives and when the session ends.",
        },
        {
          id: "agents",
          label: "Specialized agents",
          sub: "One role each",
          x: 500,
          y: 30,
          kind: "core",
          description:
            "Each agent has a narrow responsibility, which keeps prompts focused and outputs easier to validate.",
        },
        {
          id: "mcp",
          label: "FastMCP server",
          sub: "8 tools",
          x: 770,
          y: 30,
          kind: "service",
          description:
            "Tools are exposed through the Model Context Protocol, so agents call well-defined functions instead of improvising them.",
        },
        {
          id: "memory",
          label: "SQLite memory",
          sub: "Session state",
          x: 770,
          y: 170,
          kind: "store",
          description: "Persistent memory lets the session refer back to earlier answers.",
        },
        {
          id: "schema",
          label: "Pydantic models",
          sub: "Structured outputs",
          x: 500,
          y: 310,
          kind: "guard",
          description:
            "Agent outputs are parsed into typed models, so malformed responses fail loudly instead of reaching the candidate.",
        },
        {
          id: "report",
          label: "Feedback + PDF",
          sub: "Report generation",
          x: 260,
          y: 310,
          kind: "output",
          description: "Validated results become written feedback and a downloadable PDF report.",
        },
      ],
      edges: [
        { from: "candidate", to: "guard", label: "answer" },
        { from: "guard", to: "crew" },
        { from: "crew", to: "agents", bidirectional: true },
        { from: "agents", to: "mcp", label: "tool calls" },
        { from: "crew", to: "memory", label: "state", bidirectional: true },
        { from: "crew", to: "schema" },
        { from: "schema", to: "report" },
        { from: "report", to: "candidate", label: "feedback" },
      ],
    },
  },
  {
    slug: "pulse",
    index: "02",
    title: "Pulse",
    category: "Real-Time Systems / Cloud Engineering",
    date: "2026-03",
    context: "Final project, MIU Modern Web Applications",
    summary:
      "A collaborative study platform with real-time study rooms, and an asynchronous pipeline that turns uploaded documents into AI-generated quizzes.",
    highlights: [
      "Angular standalone architecture with Signals",
      "WebSocket chat and presence",
      "JWT authentication and role-based access control",
      "S3 uploads, SQS queueing and Lambda text extraction",
      "Gemini-powered quiz generation",
    ],
    stack: [
      "Angular",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "WebSockets",
      "AWS S3",
      "AWS SQS",
      "AWS Lambda",
      "Gemini",
    ],
    motif: "waves",
    tone: "action",
    featured: true,
    links: {},
    images: [],
    diagram: {
      id: "pulse",
      title: "Pulse architecture",
      summary:
        "The Angular client talks to an Express REST API and a WebSocket server for chat and presence. Uploaded documents go to S3 and into an SQS queue; a Lambda function extracts text, Gemini generates a quiz and the result is stored in MongoDB Atlas.",
      width: 940,
      height: 470,
      nodes: [
        {
          id: "client",
          label: "Angular client",
          sub: "Standalone · Signals",
          x: 30,
          y: 130,
          kind: "actor",
          description: "Standalone components with Signals for reactive state.",
        },
        {
          id: "api",
          label: "REST API",
          sub: "Express · JWT · RBAC",
          x: 280,
          y: 40,
          kind: "service",
          description:
            "Handles authentication, role-based access control and application requests.",
        },
        {
          id: "ws",
          label: "WebSocket server",
          sub: "Chat · presence",
          x: 280,
          y: 220,
          kind: "service",
          description:
            "Keeps the real-time path separate from request/response traffic: messages and who is in the room.",
        },
        {
          id: "db",
          label: "MongoDB Atlas",
          sub: "Application data",
          x: 740,
          y: 130,
          kind: "store",
          description: "Application data, including generated quizzes.",
        },
        {
          id: "s3",
          label: "Amazon S3",
          sub: "Document uploads",
          x: 30,
          y: 380,
          kind: "store",
          description: "Uploaded study documents are stored in S3.",
        },
        {
          id: "sqs",
          label: "Amazon SQS",
          sub: "Job queue",
          x: 280,
          y: 380,
          kind: "service",
          description:
            "A queue decouples the upload from processing, so slow AI work never blocks the request.",
        },
        {
          id: "lambda",
          label: "AWS Lambda",
          sub: "Text extraction",
          x: 510,
          y: 380,
          kind: "service",
          description: "Pulls jobs from the queue and extracts text from the document.",
        },
        {
          id: "gemini",
          label: "Gemini",
          sub: "Quiz generation",
          x: 740,
          y: 380,
          kind: "external",
          description: "Generates quiz questions from the extracted text.",
        },
      ],
      edges: [
        { from: "client", to: "api", label: "HTTPS" },
        { from: "client", to: "ws", label: "WebSocket", bidirectional: true },
        { from: "api", to: "db" },
        { from: "api", to: "s3", label: "upload", dashed: true },
        { from: "s3", to: "sqs" },
        { from: "sqs", to: "lambda" },
        { from: "lambda", to: "gemini" },
        { from: "gemini", to: "db", label: "quiz" },
      ],
    },
  },
  {
    slug: "spensepal",
    index: "03",
    title: "SpensePal",
    category: "Microservices / FinTech",
    date: "2025-12",
    context: "Personal project",
    summary:
      "A personal expense and budget platform built as Spring Boot microservices, each owning its own PostgreSQL database, with receipt processing on AWS.",
    highlights: [
      "API gateway and service discovery",
      "Database per service on PostgreSQL",
      "JWT authentication and Feign service-to-service calls",
      "Receipt processing with S3 and Textract",
      "Notifications through SES",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Feign",
      "MapStruct",
      "Thymeleaf",
      "AWS S3",
      "AWS Textract",
      "AWS SES",
      "Docker",
      "Terraform",
    ],
    motif: "lattice",
    tone: "accent",
    featured: true,
    links: {},
    images: [],
    diagram: {
      id: "spensepal",
      title: "SpensePal service topology",
      summary:
        "Requests enter through an API gateway that resolves services through a discovery registry. Auth, account, expense, budget, receipt and notification services each own their data in PostgreSQL. Expense and budget services communicate over Feign. The receipt service uses S3 and Textract; the notification service sends email through SES.",
      width: 940,
      height: 500,
      nodes: [
        {
          id: "client",
          label: "Web client",
          sub: "Thymeleaf",
          x: 30,
          y: 222,
          kind: "actor",
          description: "Server-rendered Thymeleaf views.",
        },
        {
          id: "gateway",
          label: "API gateway",
          sub: "Single entry point",
          x: 250,
          y: 222,
          kind: "core",
          description:
            "Routes every request to the right service so clients never address services directly.",
        },
        {
          id: "discovery",
          label: "Service discovery",
          sub: "Registry",
          x: 250,
          y: 60,
          kind: "core",
          description:
            "Services register here; the gateway resolves them by name instead of fixed addresses.",
        },
        {
          id: "auth",
          label: "Auth & users",
          sub: "JWT",
          x: 490,
          y: 20,
          kind: "service",
          description: "Registration, login and token issuing.",
        },
        {
          id: "account",
          label: "Account",
          x: 490,
          y: 100,
          kind: "service",
          description: "Account management.",
        },
        {
          id: "expense",
          label: "Expense",
          x: 490,
          y: 180,
          kind: "service",
          description: "Expense records.",
        },
        {
          id: "budget",
          label: "Budget",
          x: 490,
          y: 260,
          kind: "service",
          description: "Budget management.",
        },
        {
          id: "receipt",
          label: "Receipt",
          x: 490,
          y: 340,
          kind: "service",
          description: "Receipt processing.",
        },
        {
          id: "notify",
          label: "Notification",
          x: 490,
          y: 420,
          kind: "service",
          description: "Sends email notifications.",
        },
        {
          id: "pg",
          label: "PostgreSQL",
          sub: "Database per service",
          x: 740,
          y: 100,
          kind: "store",
          description: "Each service owns its own database. No service reads another's tables.",
        },
        {
          id: "aws",
          label: "S3 + Textract",
          sub: "Storage · OCR",
          x: 740,
          y: 340,
          kind: "external",
          description: "Receipt images are stored in S3 and read with Textract.",
        },
        {
          id: "ses",
          label: "Amazon SES",
          sub: "Email",
          x: 740,
          y: 420,
          kind: "external",
          description: "Outbound email.",
        },
      ],
      edges: [
        { from: "client", to: "gateway" },
        { from: "gateway", to: "discovery", label: "resolve", dashed: true },
        { from: "gateway", to: "auth" },
        { from: "gateway", to: "account" },
        { from: "gateway", to: "expense" },
        { from: "gateway", to: "budget" },
        { from: "gateway", to: "receipt" },
        { from: "gateway", to: "notify" },
        { from: "expense", to: "budget", label: "Feign" },
        { from: "account", to: "pg", dashed: true },
        { from: "auth", to: "pg", dashed: true },
        { from: "expense", to: "pg", dashed: true },
        { from: "receipt", to: "aws" },
        { from: "notify", to: "ses" },
      ],
    },
  },
  {
    slug: "employee-expense-management",
    index: "04",
    title: "Employee Expense Management System",
    shortTitle: "Expense Management API",
    category: "Backend Engineering",
    date: "2025-10",
    context: "",
    summary:
      "A Spring Boot REST API for managing employee expenses, focused on relational modeling and secured endpoints.",
    highlights: [
      "Spring Boot REST API",
      "JWT authentication",
      "Relational data model with many-to-many relationships",
      "MySQL persistence",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "JWT"],
    motif: "rows",
    tone: "action",
    featured: false,
    links: {},
    images: [],
    diagram: {
      id: "employee-expense-management",
      title: "Employee Expense Management architecture",
      summary:
        "An API client calls a Spring Boot REST API secured with JWT. The API maps a relational model with many-to-many relationships onto MySQL.",
      width: 940,
      height: 200,
      nodes: [
        {
          id: "client",
          label: "API client",
          x: 30,
          y: 72,
          kind: "actor",
          description: "Any HTTP client calling the API.",
        },
        {
          id: "api",
          label: "REST API",
          sub: "Spring Boot · JWT",
          x: 260,
          y: 72,
          kind: "service",
          description:
            "Endpoints for expenses and the entities they relate to, protected by JWT authentication.",
        },
        {
          id: "model",
          label: "Relational model",
          sub: "Many-to-many",
          x: 500,
          y: 72,
          kind: "core",
          description:
            "The data model is the core of the project: entities connected through many-to-many relationships.",
        },
        {
          id: "db",
          label: "MySQL",
          x: 740,
          y: 72,
          kind: "store",
          description: "Relational persistence.",
        },
      ],
      edges: [
        { from: "client", to: "api", label: "HTTP" },
        { from: "api", to: "model" },
        { from: "model", to: "db" },
      ],
    },
  },
  {
    slug: "react-book-library",
    index: "05",
    title: "React Book Library",
    category: "Frontend Engineering",
    date: "2026-01",
    context: "",
    summary:
      "A CRUD book library in React that started with the Context API and was migrated to Jotai.",
    highlights: [
      "CRUD functionality",
      "Client-side routing",
      "Context API, then Jotai",
      "Component organization",
    ],
    stack: ["React", "Context API", "Jotai", "React Router"],
    motif: "stack",
    tone: "accent",
    featured: false,
    links: {},
    images: [],
    diagram: {
      id: "react-book-library",
      title: "React Book Library state architecture",
      summary:
        "Client-side routing renders feature components. State originally lived in React Context and was migrated to Jotai atoms, which back the CRUD operations on books.",
      width: 940,
      height: 250,
      nodes: [
        {
          id: "router",
          label: "Client-side routing",
          x: 30,
          y: 97,
          kind: "actor",
          description: "Maps URLs to views without full page loads.",
        },
        {
          id: "components",
          label: "Components",
          sub: "Organized by feature",
          x: 260,
          y: 97,
          kind: "service",
          description: "Views and reusable pieces grouped by what they do.",
        },
        {
          id: "context",
          label: "Context API",
          sub: "Version 1",
          x: 500,
          y: 20,
          kind: "legacy",
          description: "The first version kept shared state in React Context.",
        },
        {
          id: "jotai",
          label: "Jotai atoms",
          sub: "Version 2",
          x: 500,
          y: 174,
          kind: "core",
          description: "State was migrated to Jotai atoms.",
        },
        {
          id: "crud",
          label: "Book CRUD",
          sub: "Create · read · update · delete",
          x: 740,
          y: 97,
          kind: "output",
          description: "Operations on the book collection.",
        },
      ],
      edges: [
        { from: "router", to: "components" },
        { from: "components", to: "context", dashed: true },
        { from: "context", to: "jotai", label: "migrated", dashed: true },
        { from: "components", to: "jotai" },
        { from: "jotai", to: "crud" },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    previous: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  };
}
