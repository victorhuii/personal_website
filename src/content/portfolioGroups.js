import projects from "./portfolioProjects.json" with { type: "json" };

const categories = [
  ["software-engineering", "Software Engineering"],
  ["data-science", "Data Science"],
  ["quant", "Quant"],
  ["creative-coding", "Creative Coding"],
];

const featured = projects.filter(project => project.featured).sort((a, b) => a.featured - b.featured);

export default [
  { id: "featured", title: "Featured projects", projects: featured },
  ...categories.map(([id, title]) => ({
    id,
    title,
    projects: projects.filter(project => project.category === title && !project.featured),
  })),
];
