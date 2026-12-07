export interface ProjectItem {
  title: string;
  category: string;
  thumbnail: string;
  tech: string[];
  role: string;
  description: string;
  outcome: string;
  github?: string;
  demo?: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  result: string;
  description: string;
  certificate: string;
}

export const portfolioData = {
  personal: {
    name: "Miftachussurur",
    avatar: "/surur.JPG",
    role: "D4 Computer Engineering Technology Student",
    headline: "Miftachussurur — Applied Bachelor (D4) in Computer Engineering Technology",
    subHeadline: "Active 6th-semester student at Polytechnic State of Semarang (Polines). Passionate about full-stack web, mobile development, AI, and IoT.",
    contact: {
      email: "mailto:miftachussurur1993@gmail.com",
      github: "https://github.com/mftaa",
      linkedin: "https://www.linkedin.com/in/miftachussurur/",
      resume: "/cv.pdf",
    },
  },
  skills: {
    web: ["Next.js","Laravel", "Express.js", "Tailwind CSS", "REST APIs"],
    mobile: ["Flutter", "Dart"],
    game: ["Unity", "C#"],
    IoT: ["ESP32", "MQTT", "Arduino"],
    ai: ["Python", "TensorFlow", "scikit-learn"],
    databases: ["MySQL", "Firebase"],
    tools: ["Git", "GitHub"],
    soft: ["Leadership", "Communication"],
  },
  experience: [
    {
      role: "Part-time Programming Teacher",
      company: "Timedoor Academy",
      period: "Feb 2026 - Present",
      description: "Delivered programming lessons by simplifying complex concepts for diverse learners. Monitored student progress and provided technical guidance.",
    },
    {
      role: "Quality Assurance Intern",
      company: "PT BDA",
      period: "June – December 2022",
      description: "Responsible for ensuring software quality and reliability.",
    },
    {
      role: "Fullstack Developer Intern",
      company: "PT Carakan",
      period: "January – March 2023",
      description: "Developed and maintained full-stack web applications.",
    },
    {
      role: "IT Support",
      company: "Soerojo Hospital",
      period: "May – July 2023",
      description: "Provided technical support and maintenance for hospital IT systems.",
    },
  ],
  organizations: [
    {
      role: "Chief Dept Maintenance",
      name: "Polytechnic Computer Club",
      period: "2024/2025",
      description: "Leading the maintenance department and overseeing technical operations.",
    },
    {
      role: "Research & Development",
      name: "Polytechnic Computer Club",
      period: "2025/2026",
      description: "Research and Development (R&D) is tasked with carrying out supervision, research, and development to advance and improve human resources and the performance of the Polytechnic Computer Club organization.",
    },
  ],
  achievements: [
    {
      title: "Programming Competition",
      event: "BDA",
      result: "Finalist",
      description: "Programming competition at BDA.",
      certificate: "/certificate-placeholder.png"
    },
    {
      title: "Web Development",
      event: "Ifest Universitas Atma Jaya Yogyakarta",
      result: "Finalist",
      description: "Web development competition at Ifest UAJY.",
      certificate: "/certificate-placeholder.png"
    },
    {
      title: "UMKM Web Design",
      event: "Jakarta Global University",
      result: "2nd Winner",
      description: "Web design for UMKM competition.",
      certificate: "/certificate-placeholder.png"
    },
    {
      title: "Software Development",
      event: "Universitas Amikom Yogyakarta",
      result: "3rd Winner",
      description: "Innovative software development.",
      certificate: "/certificate-placeholder.png"
    },
  ] as AchievementItem[],
  projects: [
    {
      title: "Flutter Weather App",
      category: "Mobile App, AI & IoT",
      thumbnail: "/weather.jpg",
      tech: ["Flutter", "Dart", "Weather API", "TensorFlow"],
      role: "Frontend Developer & Team Leader",
      description: "Led a development team to build a comprehensive weather forecasting mobile application. Integrated AI-driven predictive models using TensorFlow to provide highly accurate micro-climate forecasts, ensuring a seamless user experience with a responsive Flutter interface.",
      outcome: "Successfully delivered a functional prototype that improved prediction accuracy by 20% compared to standard APIs.",
    },
    {
      title: "IoT Dashboard",
      category: "Mobile App & IoT",
      thumbnail: "/iot.jpg",
      tech: ["C++", "ESP32", "MQTT", "Next.js"],
      role: "Fullstack & Sole Developer",
      description: "Engineered a robust end-to-end IoT monitoring solution. Designed the hardware firmware in C++ for ESP32 and built a responsive Next.js web dashboard to visualize real-time sensor data over the MQTT protocol.",
      outcome: "Achieved highly stable data transmission, maintaining <1s latency even during peak load, enabling real-time critical monitoring.",
    },
    {
      title: "Dondon Invitation",
      category: "Web Profile",
      thumbnail: "/invitation.png",
      tech: [ "Next.js", "Tailwind CSS"],
      role: "Fullstack & Sole Developer",
      description: "Developed a modern, high-performance digital profile and invitation platform for UMKM Dondon. Focused on SEO optimization, mobile responsiveness, and creating an elegant UI/UX design to attract more customers.",
      outcome: "Boosted the client's online visibility, resulting in a 40% increase in digital customer engagement and inquiry rates.",
    },
     {
      title: "GG Florist",
      category: "Web Profile",
      thumbnail: "/ggflorist.png",
      tech: [ "Next.js", "Tailwind CSS"],
      role: "Frontend Developer",
      description: "Collaborated in a team environment to develop a visually appealing web presence for GG Florist. Translated design mockups into pixel-perfect, responsive Next.js components tailored for an e-commerce-like experience.",
      outcome: "Enhanced the brand's digital footprint and streamlined the product showcasing process for a better user experience.",
    },
    {
      title: "SiAMI Polines",
      category: "Web Application",
      thumbnail: "/siami.png",
      tech: [ "Laravel","Tailwind CSS", "MySQL"],
      role: "Fullstack Developer & Team Leader",
      description: "Spearheaded the development of a complex academic auditing system (SiAMI) for Polines. Architected the database schema, developed secure backend logic using Laravel, and implemented dynamic reporting interfaces.",
      outcome: "Streamlined institutional audit processes, significantly reducing manual paperwork and improving data accuracy by 95%.",
    },
  ] as ProjectItem[],
};
