export type Education = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  /** Expected or actual completion, YYYY-MM. */
  completion: string;
  status: "in-progress" | "completed";
  areas: string[];
};

export const education: Education[] = [
  {
    id: "miu",
    institution: "Maharishi International University",
    degree: "Master of Science",
    field: "Computer Science",
    location: "Fairfield, Iowa",
    completion: "2027-12",
    status: "in-progress",
    areas: [
      "Software engineering",
      "Web application development",
      "Algorithms and data structures",
      "System design",
      "Enterprise application development",
      "Software architecture",
      "Database systems",
    ],
  },
  {
    id: "cairo",
    institution: "Cairo University",
    degree: "Bachelor of Science",
    field: "Computer Science and Artificial Intelligence",
    location: "Cairo, Egypt",
    completion: "",
    status: "completed",
    areas: [],
  },
];
