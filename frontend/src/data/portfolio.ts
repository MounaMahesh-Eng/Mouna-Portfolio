export const portfolio = {
  name: "Mouna Mahesh",
  headline: "Aspiring Software Developer & AI/ML Enthusiast",
  email: "1mouna.mahesh@gmail.com",
  github: "https://github.com/MounaMahesh-Eng",
  linkedin: "https://www.linkedin.com/in/mouna-m-5b77572a6",
  resume: "/documents/mouna-resume.pdf",
  education: [
    { degree: "Master of Computer Applications", short: "MCA", institution: "National College, Bangalore", status: "Currently pursuing", year: null },
    { degree: "Bachelor of Computer Applications", short: "BCA", institution: "Maharani’s Science College for Women, Mysore", status: "Completed", year: "2022" },
  ],
  skills: [
    { name: "Python", area: "Programming" }, { name: "Java", area: "Programming" }, { name: "C", area: "Programming" },
    { name: "HTML", area: "Frontend" }, { name: "CSS", area: "Frontend" }, { name: "JavaScript", area: "Frontend" }, { name: "SQL", area: "Database" },
  ],
  interests: ["Artificial intelligence", "Machine learning", "Software development", "Web development"],
  skillContexts: [
    { title: "Java & programming", description: "Object-oriented programming, arrays, exception handling, collections, and logical programming." },
    { title: "Databases & connectivity", description: "SQL queries, subqueries, views and stored procedures, plus JDBC CRUD and Hibernate connection steps." },
    { title: "Web & project tools", description: "HTML and CSS for frontend layouts, with project exposure to Python, OpenCV, TensorFlow, image processing and IoT." },
  ],
  certification: { title: "Java Full Stack Development", institution: "JSpiders, Rajajinagar", period: "January – August 2023" },
  projects: [
    {
      id: "gesture-home-automation", number: "01", title: "Optimise Hand Gesture-Based Home Automation for People with Limited Mobility",
      shortTitle: "Gesture-based smart home", category: "Academic Projects", description: "An accessibility-focused academic project using hand gestures to control household appliances, including lights and fans.", technologies: ["Python", "OpenCV", "TensorFlow", "Image processing", "IoT"], art: "gesture", demo: null,
      problem: "People with limited mobility can face barriers when interacting with household appliances through conventional controls.", objective: "Explore hand gestures as an accessible interaction mechanism for household appliance control.", approach: "The project combines Python, OpenCV, TensorFlow, image processing and IoT to recognize hand gestures for appliance control. It was intended to make everyday interactions more accessible to older adults and people with physical disabilities.", learnings: "",
    },
    {
      id: "bmw-website-clone", number: "02", title: "BMW Website Clone", shortTitle: "BMW website clone", category: "Web Development",
      description: "A personal frontend recreation inspired by BMW’s automotive website, focused on webpage layout and visual styling.", technologies: ["HTML", "CSS"], art: "bmw", demo: "/demos/bmw",
      problem: "Recreate the look and structure of an automotive website as a frontend project.", objective: "Build a frontend website inspired by BMW’s automotive website.", approach: "HTML and CSS were used to recreate the website’s visual layout and styling. This is a personal project and is not affiliated with BMW.", learnings: "The project provided practice in webpage layout and visual styling with HTML and CSS.",
    },
    {
      id: "netflix-website-clone", number: "03", title: "Netflix Website Clone", shortTitle: "Netflix website clone", category: "Web Development",
      description: "Frontend website recreation inspired by Netflix’s streaming platform.", technologies: ["HTML", "CSS"], art: "netflix", demo: "/demos/netflix",
      problem: "Recreate the look and structure of a streaming platform interface as a frontend project.", objective: "Build a frontend website inspired by Netflix’s streaming platform.", approach: "HTML and CSS were used to create a frontend recreation inspired by the streaming platform.", learnings: "",
    },
  ],
} as const;

export type PortfolioProject = (typeof portfolio.projects)[number];
