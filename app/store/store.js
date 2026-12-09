import { defineStore } from "pinia";

export const useStore = defineStore("portfolio", () => {
  const socialLinks = [
    { name: "GitHub", url: "https://github.com/schumkov-maksim/" },
  ];

  const info = {
    Standort: "Deutschland",
  };

  const contact = {
    phone: "",
    email: "",
  };

  const language = {
    Russisch: 100,
    Deutsch: 80,
    Englisch: 50,
  };

  const skills = [
    { name: "HTML", icon: "html-5" },
    { name: "CSS", icon: "css-3" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript-icon" },
    { name: "Sass", icon: "sass" },
    { name: "Vue", icon: "vue" },
    { name: "Nuxt", icon: "nuxt-icon" },
    { name: "Tailwind CSS", icon: "tailwindcss-icon" },
    { name: "Bootstrap", icon: "bootstrap" },
    { name: "Git", icon: "git-icon" },
    { name: "Docker", icon: "docker-icon" },
    { name: "Node.js", icon: "nodejs-icon" },
    { name: "TYPO3", icon: "typo3-icon" },
    { name: "React", icon: "react" },
    { name: "WordPress", icon: "wordpress-icon" },
    { name: "Figma", icon: "figma" },
    { name: "AI", icon: "ai" },
  ];

  const portfolio = [
    {
      id: "kanban-desk",
      title: "Kanban Desk",
      description: "Kanban-Board mit Aufgaben, Prioritäten und Fortschrittsanzeige für einen Website-Relaunch.",
      technologies: "Vue und Nuxt",
      image: "/img/kanban-desk.png",
      width: 1440,
      height: 800,
      url: "https://desk-flow-beta.vercel.app/board/website-relaunch",
    },
    {
      id: "quiz-app",
      title: "Quiz-App",
      description: "Interaktives Quiz mit Multiple-Choice-Fragen.",
      technologies: "React, Sass und JavaScript",
      image: "/img/quiz.png",
      width: 632,
      height: 350,
      url: "https://schumkov-maksim.github.io/quiz/",
    },
    {
      id: "auto-website",
      title: "Auto-Website",
      description: "Statisches Website-Template für ein Carsharing-Angebot.",
      technologies: "HTML, SCSS und JavaScript",
      image: "/img/car.png",
      width: 1429,
      height: 750,
      url: "https://schumkov-maksim.github.io/cars/",
    },
  ];

  const menu = [
    { title: "Startseite", url: "/" },
    { title: "Projekte", url: "/projekte" },
  ];

  return { socialLinks, info, contact, language, skills, portfolio, menu };
});
