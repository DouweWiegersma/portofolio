/**
 * Pas dit bestand aan om je site te vullen.
 *
 * Skills
 *   Alleen de homepage toont deze lijst. Voeg een regel toe, bijvoorbeeld:
 *   { name: "HTML", group: "Frontend", logo: "/skills/html.svg" }
 *   De groepsnaam wordt de kop.
 *
 * Socials
 *   Plak een volledige url bij url. Een lege url wordt nergens getoond.
 *
 * Projecten
 *   Zet objecten in de lijst projects. Een voorbeeld staat onderaan
 *   in een comment.
 *   De foto van de website zet je in public, bijvoorbeeld
 *   public/projecten/naam.jpg, en vul je in bij image.
 *   Een klik op de foto opent live. Is live leeg, dan opent de klik GitHub.
 *
 * Certificaten
 *   Zet de foto's in de map public/certificaten:
 *   webdeveloper.jpg en backend.jpg.
 *   Of verander het pad bij image. Zonder foto blijft het kader leeg.
 */

export const profile = {
  name: "Douwe Wiegersma",
  role: "Full stack developer",
  place: "Rinsumageast",
  phoneDisplay: "06 3030 5094",
  phoneHref: "tel:+31630305094",
  email: "douwewiegersma17@hotmail.nl",
  initials: "DW",
  intro:
    "In 2025 heb ik de opleiding webdeveloper behaald aan de Novi Hogeschool. In 2026 heb ik daar de opleiding backend developer behaald.",
  about: [
    "Ik ben Douwe Wiegersma, full stack developer uit Rinsumageast. In 2012 rondde ik de mavo af, en in 2017 het middelbaar beroepsonderwijs aan het Nordwin College. Daarna ben ik bij ons thuis op de boerderij gaan werken. We hebben daar een melkveebedrijf.",
    "Ik wilde graag iets anders doen en heb daarom twee bootcamps behaald bij de Novi Hogeschool in Utrecht. In 2025 rondde ik daar de opleiding webdeveloper af, en in 2026 de opleiding backend developer.",
    "Daar wil ik nu graag mee verder. Mijn voorkeur gaat uit naar de backend, omdat ik dat iets interessanter vind dan de frontend. Een mooie interface maken vind ik ook zeker leuk om te doen.",
  ],
};

export const skills = [
  { name: "HTML", group: "Frontend", logo: "/skills/html.svg" },
  { name: "CSS", group: "Frontend", logo: "/skills/css.svg" },
  { name: "JavaScript", group: "Frontend", logo: "/skills/javascript.svg" },
  { name: "Tailwind", group: "Frontend", logo: "/skills/tailwind.svg" },
  { name: "React", group: "Frontend", logo: "/skills/react.svg" },
  { name: "Figma", group: "Ontwerp", logo: "/skills/figma.svg" },
  { name: "Visual Paradigm", group: "Ontwerp", logo: "/skills/visualparadigm.svg" },
  { name: "Java", group: "Backend", logo: "/skills/java.svg" },
  { name: "Spring Boot", group: "Backend", logo: "/skills/spring.svg" },
  { name: "SQL", group: "Database", logo: "/skills/sql.svg" },
  { name: "PostgreSQL", group: "Database", logo: "/skills/postgresql.svg" },
  { name: "Git", group: "Tools", logo: "/skills/git.svg" },
  { name: "GitHub", group: "Tools", logo: "/skills/github.svg" },
  { name: "Postman", group: "Tools", logo: "/skills/postman.svg" },
  { name: "IntelliJ IDEA", group: "Tools", logo: "/skills/intellij.svg?v=2" },
  { name: "Cursor AI", group: "Tools", logo: "/skills/cursor.svg" },
];

export const education = [
  {
    iso: "2012-06-15",
    date: "15 juni 2012",
    title: "MAVO",
    detail: "",
  },
  {
    iso: "2017-06-26",
    date: "26 juni 2017",
    title: "Middelbaar beroepsonderwijs",
    detail: "Nordwin College",
  },
  {
    iso: "2025-12-10",
    date: "10 december 2025",
    title: "Webdeveloper",
    detail: "Novi Hogeschool",
  },
  {
    iso: "2026-08-04",
    date: "4 augustus 2026",
    title: "Backend developer",
    detail: "Novi Hogeschool",
  },
];

export const socials = [
  { id: "github", label: "GitHub", url: "" },
  { id: "linkedin", label: "LinkedIn", url: "" },
  { id: "instagram", label: "Instagram", url: "" },
  { id: "overig", label: "Overig", url: "" },
];

export const certificates = [
  {
    id: "webdeveloper",
    title: "Webdeveloper",
    date: "10 december 2025",
    image: "/certificaten/webdeveloper.jpg",
  },
  {
    id: "backend",
    title: "Backend developer",
    date: "augustus 2026",
    image: "/certificaten/backend.jpg",
  },
];

export const projects = [
  {
    slug: "ip-address-tracker",
    title: "IP address tracker",
    summary: "Zoek een IP-adres of domein en bekijk de locatie op een kaart.",
    description:
      "Een tracker waarmee je een IP-adres of domein opzoekt. De locatie verschijnt op een kaart, gebouwd met React, Tailwind en Leaflet.",
    year: "2025",
    tags: ["React", "Tailwind", "JavaScript"],
    image: "/projecten/ip-address-tracker.jpg",
    live: "https://ip-map-tracker.netlify.app",
    github: "https://github.com/DouweWiegersma/IP-address-tracker",
  },
  {
    slug: "weather-app",
    title: "Weather app",
    summary: "Zoek een plaats en bekijk het weer van nu, per uur en per dag.",
    description:
      "Een weer-app waarmee je een plaats opzoekt. Je ziet de temperatuur, het gevoel, de luchtvochtigheid, de wind en de neerslag, plus een verwachting per uur en per dag. Gebouwd met React en Tailwind.",
    year: "2026",
    tags: ["React", "Tailwind", "JavaScript"],
    image: "/projecten/weather-app.jpg",
    live: "https://buienradars.netlify.app",
    github: "https://github.com/DouweWiegersma/Weather-App",
  },
  {
    slug: "webshop",
    title: "Webshop",
    summary: "Productpagina voor sneakers, met foto's en een winkelwagen.",
    description:
      "Een productpagina voor Fall Limited Edition Sneakers. Je wisselt de foto's, kiest een aantal en legt het product in de winkelwagen. Gebouwd met React en Tailwind.",
    year: "2025",
    tags: ["React", "Tailwind", "JavaScript"],
    image: "/projecten/webshop.jpg?v=2",
    live: "https://schoenen.netlify.app",
    github: "https://github.com/DouweWiegersma/Webshop",
  },
  {
    slug: "medicijnregistratie",
    title: "Medicijnregistratie",
    summary: "Leg koeien, medicijnen en behandelingen vast.",
    login: {
      username: "test",
      password: "test",
    },
    description:
      "Een applicatie om koeien, ziektes, medicijnen, voorraad en behandelingen te registreren, inclusief de geschiedenis van klauwbehandelingen. Gebouwd met React en Tailwind.",
    year: "2026",
    tags: ["React", "Tailwind", "JavaScript"],
    image: "/projecten/medicijnregistratie.jpg",
    live: "https://www.melkveebedrijfbuitenwiek.nl",
    github: "https://github.com/DouweWiegersma/Frontend-Medicijn-Registratie-Applicatie",
  },
  {
    slug: "medicijnregistratie-backend",
    title: "Medicijnregistratie backend",
    summary: "De server achter de medicijnregistratie.",
    login: {
      username: "test",
      password: "test",
    },
    description:
      "De backend van de medicijnregistratie, voor koeien, ziektes, medicijnen, voorraad en behandelingen.",
    year: "2026",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    image: "/projecten/medicijnregistratie.jpg",
    live: "https://www.melkveebedrijfbuitenwiek.nl",
    github: "https://github.com/DouweWiegersma/DairyFarmManagmentSystem",
  },
  {
    slug: "takenbeheer-backend",
    title: "Takenbeheer backend",
    summary: "API voor projecten, taken, gebruikers en reacties.",
    description:
      "De backend van het takenbeheer. Projecten, taken, gebruikers en reacties worden opgeslagen in PostgreSQL, met Spring Boot en beveiligde toegang.",
    year: "2026",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    image: "",
    live: "",
    github: "https://github.com/DouweWiegersma/Backend-TaskManagement",
  },
];

/*
  Voorbeeld. Kopieer het object hieronder in de lijst projects
  en vul het met je eigen werk. Laat een veld leeg als je het niet hebt.

  {
    slug: "naam-van-het-project",
    title: "Naam van het project",
    summary: "Korte zin over wat het project doet.",
    description: "Langere tekst over wat je hebt gemaakt.",
    year: "2026",
    tags: ["React", "Java"],
    image: "/projecten/naam.jpg",
    live: "https://jouw-website.nl",
    github: "https://github.com/jouw-naam/het-project",
  },
*/
