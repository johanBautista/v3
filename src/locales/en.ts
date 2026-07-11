export default {
  nav: {
    links: {
      about: "About",
      experience: "Experience",
      stack: "Stack",
      work: "Side Projects",
      contact: "Contact",
    },
    name: "Johan Bautista",
    role: "Frontend Engineer",
    cta: "Get in touch",
    toggleTheme: "Toggle theme",
    toggleLang: "Change language",
  },
  hero: {
    badge: "Open to new opportunities",
    name: "Johan Bautista",
    role: "Frontend Engineer",
    description:
      "Building scalable, accessible and high-performance web applications with Vue, TypeScript and modern tooling.",
    viewCV: "View CV",
    linkedin: "LinkedIn",
    email: "Email",
    githubLabel: "GitHub",
    github: "GitHub",
  },
  about: {
    title: "About",
    description:
      "I build interfaces that feel effortless — fast, accessible, and pixel-perfect from prototype to production.",
    points: [
      "5+ years crafting production web applications",
      "Specialized in Vue, TypeScript & design systems",
      "Experience across fintech, e-commerce & SaaS",
      "Passionate about accessibility and performance",
      "Currently open to Mid-Senior frontend roles",
    ],
  },
  highlights: {
    title: "Highlights",
    items: {
      loadTimes: {
        title: "Faster SPA load times",
        description:
          "Optimized bundle splitting, lazy loading and caching across large Vue apps.",
      },
      components: {
        title: "Reusable components shipped",
        description:
          "Authored a documented component library adopted across multiple product teams.",
      },
      coverage: {
        title: "Test coverage reached",
        description:
          "Increased automated testing with Jest and Cypress to ship with confidence.",
      },
      handoffs: {
        title: "Pixel-perfect handoffs",
        description:
          "Translated Figma designs into responsive, accessible interfaces down to the pixel.",
      },
    },
  },
  techStack: {
    title: "Tech Stack",
    groups: {
      frontend: "Frontend",
      backend: "Backend",
      testing: "Testing",
      tools: "Tools",
    },
  },
  projects: {
    title: "Featured Projects",
    items: {
      insight: {
        description:
          "Real-time analytics dashboard with customizable widgets and sub-second data updates.",
      },
      nova: {
        description:
          "Headless e-commerce storefront with a blazing-fast checkout and CMS-driven content.",
      },
      atlas: {
        description:
          "A documented, accessible component library powering products across multiple teams.",
      },
      r3_ikarios: {
        description: "Creative Clock — Firefox Extension based on p5.js",
      },
      sign2text: {
        description:
          "Mobile application that converts sign language to text in real-time using the device's camera.",
      },
    },
    liveDemo: "Live Demo",
    repository: "Repository",
    imageAlt: "{name} interface preview",
  },
  stats: {
    title: "GitHub Stats",
    totalContributions: "Total contributions",
    publicRepositories: "Public repositories",
    starsEarned: "Stars earned",
    currentStreak: "Current streak",
    mostUsedLanguages: "Most used languages",
  },
  resume: {
    title: "My Journey",
    tabs: { experience: "Experience", education: "Education" },
    techLabel: "Technologies used",
    experience: [
      {
        org: "Indra Group",
        period: "Jun 2026 – Present",
        role: "Frontend Engineer",
        points: [
          "Define UI architecture and implement a Design System based on Design Tokens and atomic styles, ensuring visual consistency, scalability and reusability across applications.",
          "Drive engineering best practices through code reviews, frontend architecture standards and agile development focused on maintainable, high-quality software.",
        ],
        tech: [
          "Vue 3",
          "TypeScript",
          "OpenAPI",
          "Design Tokens",
          "Atomic CSS",
          "Agile",
        ],
      },
      {
        org: "IT RECRUITER TALENT S.L.",
        period: "Mar 2025 – May 2026",
        role: "Frontend Engineer",
        points: [
          "Design and develop reusable Web Components to standardise interface patterns and accelerate internal tooling development.",
          "Analyse and resolve high-impact issues, prioritising functional improvements in collaboration with stakeholders and cross-functional teams.",
          "Develop and maintain frontend applications ensuring code quality through testing, version control and development best practices.",
        ],
        tech: [
          "JavaScript",
          "Web Components",
          "CSS",
          "TailwindCSS",
          "Testing",
          "Git",
          "Figma",
        ],
      },
      {
        org: "Larcier-Intersentia",
        period: "Jun 2023 – Dec 2024",
        role: "Frontend Engineer",
        points: [
          "Developed pixel-perfect interfaces from Figma designs, creating interactive widgets for a platform used by international clients.",
          "Implemented country-specific API integrations and managed complex state with Vuex, ensuring a consistent experience across markets.",
          "Automated deployments using Docker, EC2 and Portainer, collaborating in an Agile/Scrum environment to deliver scalable and maintainable applications.",
        ],
        tech: [
          "Vue.js 2",
          "Vuex",
          "JavaScript",
          "Sass",
          "Docker",
          "Portainer",
          "AWS EC2",
          "Figma",
          "Postman",
          "Google APIs",
          "Git",
        ],
      },
      {
        org: "SIRION Developers",
        period: "Mar 2021 – Mar 2023",
        role: "Frontend Engineer",
        points: [
          "Transformed UI/UX designs into production-ready responsive interfaces, developing reusable components that accelerated development across projects.",
          "Collaborated closely with design and backend teams to ensure seamless API integration and high fidelity to the original design.",
          "Optimised application performance and ensured cross-browser compatibility, delivering a consistent user experience in production.",
        ],
        tech: [
          "Vue 3",
          "TypeScript",
          "React",
          "Next.js",
          "Nuxt.js",
          "Sass",
          "Bootstrap",
          "Atomic CSS",
          "Agile",
        ],
      },
    ],
    education: [
      {
        org: "Universitat Oberta de Catalunya (UOC)",
        period: "2020 – 2026",
        institution: "Bachelor's Degree in Multimedia",
        points: [
          "Multidisciplinary training in web development, UI/UX design and digital product creation, combining technical fundamentals with user experience.",
          "Application of agile methodologies, interface architecture and development best practices to build scalable and maintainable web applications.",
          "Integration of design principles with frontend engineering, transforming user needs into accessible, functional and consistent interfaces.",
        ],
      },
      {
        org: "Ironhack",
        period: "2019",
        institution: "Full Stack Developer Bootcamp (Part-time)",
        points: [
          "Full Stack application development using the MERN ecosystem (MongoDB, Express.js, React.js and Node.js) with modern JavaScript (ES6+).",
          "Application of Clean Code principles, design patterns and Test-Driven Development (TDD) to build maintainable, quality software.",
          "Implementation of complete projects covering the full development cycle: design, development, integration, deployment and maintenance.",
        ],
      },
      {
        org: "IES Mare de Déu de la Mercè",
        period: "2011 – 2013",
        institution: "HNC in Sound for Audiovisuals and Shows",
        points: [
          "Specialisation in sound capture, editing, post-production and sound design for audiovisual productions and live events.",
          "Development of a strong attention to detail, technical precision and quality control — skills now applied to building consistent and polished frontend interfaces.",
        ],
      },
      {
        org: "IES Santa Eulalia",
        period: "2008 – 2010",
        institution: "HNC in Audiovisual and Show Production",
        points: [
          "Training in audiovisual production, multi-camera direction, video editing and technical direction with a focus on visual narrative and composition.",
          "Development of visual hierarchy, composition and graphic communication criteria now applied to interface design and intuitive user experiences.",
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    description:
      "Have a project in mind or want to talk tech and AI? Let's connect.",
    portfolio: "Portfolio",
    linkedin: "LinkedIn",
    email: "Email",
  },
  footer: {
    thanks: "Thanks for visiting my profile.",
    copyright: "© {year} Johan Bautista",
  },
};
