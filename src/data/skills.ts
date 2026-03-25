import { Skill } from "@/types";

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript", category: "languages", proficiency: 85 },
  { name: "Java",       category: "languages", proficiency: 80 },
  { name: "C#",         category: "languages", proficiency: 75 },
  { name: "C",          category: "languages", proficiency: 70 },

  // Frontend
  { name: "React",       category: "frontend", proficiency: 85 },
  { name: "HTML",        category: "frontend", proficiency: 90 },
  { name: "CSS",         category: "frontend", proficiency: 85 },
  { name: "Tailwind CSS",category: "frontend", proficiency: 80 },

  // Backend
  { name: "Node.js", category: "backend", proficiency: 80 },
  { name: "Express", category: "backend", proficiency: 75 },

  // Database
  { name: "MongoDB", category: "database", proficiency: 75 },
];

export const skillCategories: { key: string; label: string }[] = [
  { key: "all",      label: "All"      },
  { key: "frontend", label: "Frontend" },
  { key: "backend",  label: "Backend"  },
  { key: "languages",label: "Languages"},
  { key: "database", label: "Database" },
];
