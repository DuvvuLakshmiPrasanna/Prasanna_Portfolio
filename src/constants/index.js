import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  freelance,
  shopify,
  sheryians,
  macbookpro,
  falverra,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "experience",
  },

  {
    id: "skills",
    title: "skills",
  },

  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Data Science",
    icon: creator,
  },
];

const technologies = [
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },

  {
    name: "Node JS",
    icon: nodejs,
  },

  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },

  {
    name: "Redux Toolkit",
    icon: redux,
  },

  {
    name: "MongoDB",
    icon: mongodb,
  },

  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Full Stack Developer Intern",
    company_name: "Technical Hub",
    icon: freelance, // Replace with any icon you like
    iconBg: "#0188E3",
    date: "May 2025 – Present",
    points: [
      "Built full stack applications with a focus on React Native for mobile platforms.",
      "Developed and deployed modern landing pages and portfolio websites",
      "Integrated APIs and handled form validation, animations, and smooth scroll effects.",
      "Optimized application performance with a focus on responsiveness and load times.",
    ],
  },
  {
    title: "Member, Technical Club",
    company_name: "Aditya College of Engineering and Technology",
    icon: sheryians, // Or institute logo
    iconBg: "#ffff",
    date: "January 2024 – Present",
    points: [
      "Strengthened technical skills through active participation in workshops and collaborative projects.",
      "Organized campus-wide coding competitions and provided mentorship to junior members.",
      "Contributed to various initiatives like hackathons, tech talks, and open-source projects.",
      "Developed strong teamwork and leadership skills through event management and community building.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "AI World",
    description:
      "AI World is a multi-feature web platform that showcases different AI-powered tools and modules in a single unified interface. It includes interactive sections, clean UI design, and smooth navigation to explore AI concepts and utilities. The project focuses on frontend architecture, modular design, and user-friendly experience.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: macbookpro,
    source_code_link: "",
    live_website_link: "https://duvvulakshmiprasanna.github.io/AI_World/",
  },
  {
    name: "Placify",
    description:
      "Placify is a student-focused career guidance website that provides information about jobs, internships, and courses in one place. It is designed as a simple and clean static website to help students easily explore career opportunities and learning resources.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: falverra,
    source_code_link: "",
    live_website_link: "https://duvvulakshmiprasanna.github.io/placify/",
  },
  {
    name: "Notice Hub",
    description:
      "Notice Hub is a centralized digital notice board web application designed to share announcements and updates efficiently. It provides a clean interface for viewing notices and helps reduce dependency on physical notice boards.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "",
    live_website_link: "https://duvvulakshmiprasanna.github.io/Notice_Hub/",
  },
];

export { services, technologies, experiences, testimonials, projects };
