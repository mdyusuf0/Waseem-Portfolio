// ============================================================
// portfolioData.js — Centralized configuration for Waseem's Portfolio
// Positioned as Full-Stack Web Developer & Computer Science Student
// ============================================================

export const personalInfo = {
  name: "Waseem",
  firstName: "Waseem",
  brandName: "Waseem",
  title: "Full-Stack Web Developer & CS Student",
  location: "India",
  emails: {
    primary: "waseem.dev@example.com",
  },
  summary:
    "Full-Stack Web Developer and Computer Science student passionate about building modern web applications, solving real-world problems, and turning ideas into scalable digital experiences.",
};

// Social links — Only valid links included, icons conditionally rendered
export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  email: "waseem.dev@example.com",
  // instagram/twitter omitted as not verified
};

export const heroContent = {
  greeting: "Hi, I'm Waseem",
  titleHighlight: "Full-Stack Web Developer",
  subtitle:
    "Computer Science student passionate about building modern web applications, REST API backend architectures, and turning ideas into scalable digital experiences.",
  ctaPrimary: { text: "View Selected Builds", href: "#work" },
  ctaSecondary: {
    text: "Let's Connect",
    href: "#contact",
  },
};

export const aboutContent = {
  heading: "About Me",
  bio: `I am a <span class="text-white text-xl font-black mx-1 tracking-wide">Full-Stack Web Developer</span> and <span class="text-cyan-400 font-black">Computer Science student</span> with a strong foundation in modern web engineering. Driven by curiosity and a problem-solving mindset, I build responsive user interfaces, robust REST APIs, and database architectures. I focus on clean code, component modularity, and smooth user interactions while continuously expanding my technical capabilities across the full web stack.`,
  techStack: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "JavaScript", "TypeScript"],
};

// Developer Process Data
export const processContent = {
  badge: "Engineering Workflow",
  heading: "How I Build Web Applications",
  description:
    "I follow a structured, developer-driven pipeline to build full-stack web applications from initial requirements to deployed solutions.",
  cards: [
    {
      number: "01",
      title: "PLAN",
      text: "Analyze project goals, define system requirements, user flows, and technical stack selection."
    },
    {
      number: "02",
      title: "DESIGN",
      text: "Structure responsive UI layouts, component hierarchies, and database schema relationships."
    },
    {
      number: "03",
      title: "DEVELOP",
      text: "Write modular frontend components in React/Next.js and backend API controllers in Node.js."
    },
    {
      number: "04",
      title: "INTEGRATE",
      text: "Connect client UI to RESTful endpoints, state management, and database query handlers."
    },
    {
      number: "05",
      title: "TEST",
      text: "Debug edge cases, validate API contracts, test responsiveness, and optimize load performance."
    },
    {
      number: "06",
      title: "DEPLOY",
      text: "Ship full-stack web builds to cloud platforms like Vercel and Render with continuous iteration."
    }
  ],
  endText: "Ready for launch!"
};

// Technical Ecosystem (Grouped by domain)
export const technicalSkills = {
  categories: [
    {
      title: "Frontend Engineering",
      skills: ["React.js", "Next.js", "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS"]
    },
    {
      title: "Backend & APIs",
      skills: ["Node.js", "Express.js", "REST APIs", "Middleware", "JSON / Web Tokens"]
    },
    {
      title: "Database Systems",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Mongoose", "Database Modeling"]
    },
    {
      title: "Programming Languages",
      skills: ["JavaScript", "TypeScript", "Java", "Python Fundamentals"]
    },
    {
      title: "Tools & Environment",
      skills: ["Git", "GitHub", "VS Code", "Postman", "npm", "Vite", "Chrome DevTools"]
    },
    {
      title: "Deployment & Cloud",
      skills: ["Vercel", "Render", "Netlify", "AWS Fundamentals"]
    }
  ]
};

// Selected Projects & Featured Builds (Conceptual UI visuals & honest project types)
export const projects = [
  {
    id: "fullstack-web-platform",
    number: "01",
    badge: "🚀 Full-Stack Web App",
    projectType: "Personal Build",
    title: "Modern Web Platform & Data Dashboard",
    description:
      "A full-stack web application featuring dynamic user interfaces, secure RESTful API routing, state management, and MongoDB database integration.",
    techTags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST API"],
    conceptualType: "dashboard", // Drives the custom UI diagram component
    features: [
      "Modular React UI component architecture",
      "RESTful backend API routes with CRUD operations",
      "Database schema modeling and persistence",
      "Responsive layout optimized across all screen sizes"
    ],
    learnings: "Deepened expertise in full-stack data flow, async middleware, and MongoDB Mongoose ORM.",
    links: {
      github: socialLinks.github,
      demo: null
    },
    isFlagship: true,
  },
  {
    id: "nextjs-dashboard-app",
    number: "02",
    badge: "⚡ Next.js & TypeScript",
    projectType: "Academic & Experimental Build",
    title: "Interactive Web Application & Analytics UI",
    description:
      "A fast, modern web application built with Next.js App Router and TypeScript, featuring server-rendered pages and structured component patterns.",
    techTags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Component Design"],
    conceptualType: "analytics",
    features: [
      "Server-side rendering & optimized page loads",
      "TypeScript static typing for component safety",
      "Clean UI component design system",
      "Relational data model representation"
    ],
    learnings: "Mastered Next.js layout patterns, strict TypeScript interfaces, and SQL query modeling.",
    links: {
      github: socialLinks.github,
      demo: null
    },
    isFlagship: false,
  },
  {
    id: "express-api-service",
    number: "03",
    badge: "⚙️ Backend API Architecture",
    projectType: "Developer Learning Build",
    title: "RESTful API Engine & Microservice",
    description:
      "A robust Node.js and Express backend API service handling client authentication, JSON parsing, error handling middleware, and database connections.",
    techTags: ["Node.js", "Express.js", "REST APIs", "Postman", "Vercel"],
    conceptualType: "api",
    features: [
      "Structured endpoint design and HTTP routing",
      "Centralized error handling & validation middleware",
      "API testing suite formatted in Postman collections",
      "Cloud deployment on Vercel/Render"
    ],
    learnings: "Gained strong hands-on experience in API security, status codes, and serverless hosting.",
    links: {
      github: socialLinks.github,
      demo: null
    },
    isFlagship: false,
  },
];

// Technologies currently exploring
export const currentlyExploring = [
  { title: "Next.js 15 App Router", category: "Frontend", level: "Advanced" },
  { title: "TypeScript Architecture", category: "Language", level: "Focus" },
  { title: "PostgreSQL & Prisma ORM", category: "Database", level: "Focus" },
  { title: "Docker & Containerization", category: "DevOps", level: "Exploring" },
  { title: "AWS Cloud Fundamentals", category: "Cloud", level: "Exploring" },
  { title: "Web Security & JWT", category: "Security", level: "Active" }
];

// Honest Student Developer Journey (Replacing fake corporate experience)
export const developerJourney = [
  {
    phase: "Academic Foundations",
    role: "Computer Science Student",
    organization: "Computer Science Degree Program",
    duration: "Ongoing",
    description:
      "Studying core computer science curriculum including Data Structures, Algorithms, Object-Oriented Programming (Java/C++), Operating Systems, and Database Management Systems.",
    tech: ["Computer Science", "Data Structures", "Algorithms", "Java", "OOP", "DBMS"]
  },
  {
    phase: "Full-Stack Development Focus",
    role: "Independent Full-Stack Web Developer",
    organization: "Self-Directed Projects & Exploration",
    duration: "Current Focus",
    description:
      "Designing and building modern web applications, implementing REST APIs in Node.js/Express, creating frontend interfaces with React/Next.js, and integrating MongoDB & SQL databases.",
    tech: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "TypeScript", "Git/GitHub"]
  }
];

// Education Data (Verified CS Student status)
export const educationList = [
  {
    degree: "Bachelor of Science in Computer Science / Engineering",
    institution: "University Computer Science Program",
    duration: "Present",
    location: "India",
    status: "Currently Enrolled",
    details: "Core Coursework: Web Development, Data Structures & Algorithms, Software Engineering, Database Systems, Computer Networks."
  }
];

export const footerContent = {
  taglines: [
    "Full-Stack Web Developer",
    "Computer Science Student",
    "React · Next.js · Node.js · REST APIs",
  ],
  credential: "Computer Science Student · Web Development Specialist",
  copyright: `© ${new Date().getFullYear()} Waseem. Built with React & Modern Web Technologies.`,
};

// EmailJS Configuration (Optional fallback to mailto)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
