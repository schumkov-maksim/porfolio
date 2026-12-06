import { defineStore } from "pinia";

export const useStore = defineStore("beruf", () => {
  const beruf = [
    {
      id: 1,
      firma: "Einmahl WebSolutions",
      date: "2023 - Jetzt",
      stelle: "Frontend Developer",
      beschreibung:
        "Entwicklung von Webanwendungen mit Vue.js und Nuxt.js. Integration von TYPO3.",
    },
    {
      id: 2,
      firma: "Sysberry GmbH",
      date: "2021 - 2022",
      stelle: "Praktikant",
      beschreibung:
        "Optimierung der Sysberry-Website, Anpassung der Datenschutzerklärung an die DSGVO und Anbindung des Feedbackformulars an AgilePoint. Suchmaschinenoptimierung und technische Dokumentation.",
    },
    {
      id: 3,
      firma: "Digital Agency Totschka.ru",
      date: "2015 - 2017",
      stelle: "Spezialist für die Webseitenpromotion SEO",
      beschreibung:
        "Keywordanalysen und SEO-Audits, Definition und Kontrolle technischer Aufgaben, Analyse von Besucherzahlen und Nutzerverhalten, Conversion-Tracking, Beobachtung von Rankings, Linkaufbau und SEO-Reports.",
    },
    {
      id: 4,
      firma: "Digital Agency „Aweb Systems“",
      date: "2013 - 2015",
      stelle: "Fachmann für die interne Optimierung",
      beschreibung:
        "Technische Änderungen und Optimierung von Websites.",
    },
  ];

  const study = [
    {
      id: 1,
      institution:
        "BBQ – Baumann Bildung und Qualifizierung GmbH, Anwendungsentwicklung – Köln",
      stelle: "Fachinformatiker für Anwendungsentwicklung",
      date: "2020 - 2022",
      description: "Umschulung",
    },
    {
      id: 2,
      institution:
        "Staatliche Universität Wladimir, Informationssysteme und Technologien (Fachinformatiker) - Wladimir (Russland)",
      stelle: "Ingenieur für Informationstechnologien",
      date: "2005 - 2010",
      description: "Studium",
    },
  ];
  return { beruf, study };
});
