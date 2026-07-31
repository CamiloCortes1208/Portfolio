import { ProjectDTO } from "@/types/project";

export const projects: ProjectDTO[] = [
  {
    id: "1",
    title: "Learn Together",
    description: "Plataforma educativa para gestión de cursos, estudiantes y actividades.",
    tech: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL"],
    image: "/learnTogether.jpeg",
    featured: true,

    links: [
      {
        label: "Demo",
        url: "https://learn-together-frontend-202ouxcgy-juanccortesd-9871s-projects.vercel.app",
      },
      {
        label: "GitHub - Backend",
        url: "https://github.com/CamiloCortes1208/StudentManagementSystem",
      },
      {
        label: "GitHub - Frontend",
        url: "https://github.com/CamiloCortes1208/LearnTogether-frontend",
      },
    ],
  },
    {
    id: "2",
    title: "TaskFriend",
    description: "Página web para la gestión personal de proyectos, con sus respectivas actividades y tareas.",
    tech: ["Next.js", "TypeScript", "JavaScript"],
    image: "/taskFriend.png",
    featured: true,

    links: [
      {
        label: "Demo",
        url: "https://task-friend-henna.vercel.app",
      },
      {
        label: "GitHub",
        url: "https://github.com/CamiloCortes1208/task-friend",
      },
    ],
  },
];