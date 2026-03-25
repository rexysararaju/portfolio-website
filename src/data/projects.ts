import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "fitory",
    title: "Fitory App",
    description:
      "A full-stack fitness web application to track workouts, monitor progress, and stay consistent with health goals.",
    longDescription:
      "Built with the MERN stack, Fitory features secure authentication, personalized dashboards, and an intuitive interface that makes it easy to log exercises, track progress over time, and maintain consistency with your fitness routine.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JavaScript", "CSS"],
    featured: true,
  },
  {
    id: "freshtrace",
    title: "FreshTrace",
    description:
      "An innovative food management system that reduces household food waste by analyzing grocery receipts using OCR.",
    longDescription:
      "FreshTrace automatically categorizes grocery items from scanned receipts and assigns priority labels like \"Use First\" and \"Use Soon\" to help households minimize food waste. The OCR pipeline extracts item data from receipt images and intelligently estimates expiry windows.",
    tech: ["React", "Node.js", "Express", "MongoDB", "OCR", "JavaScript"],
    featured: true,
  },
];
