export const personalInfo = {
  name: "Mahak Gupta",
  role: "Java Full Stack Developer",
  intro:
    "I build web applications with Java, Spring Boot and React.js, and I am looking for an entry-level developer role.",
  about:
    "I am an MCA graduate with hands-on knowledge of Java, Spring Boot, REST APIs, Hibernate, JPA, SQL and React.js. I want to contribute to backend and frontend development, solve real-world technical problems and write clean, maintainable software.",
  email: "guptamahak388@gmail.com",
  github: "https://github.com/mahak08-lab",
  linkedin: "https://www.linkedin.com/in/mahak-gupta-a9635a2a7/",
  resume: "/Mahak_Gupta_Resume.pdf",
};

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export const skillGroups = [
  { title: "Programming", skills: ["Java", "JavaScript"] },
  { title: "Backend", skills: ["Spring Boot", "Hibernate", "JPA", "JDBC", "REST APIs"] },
  { title: "Frontend", skills: ["HTML5", "CSS3", "React.js", "Bootstrap"] },
  { title: "Database", skills: ["MySQL", "Oracle Database", "SQL"] },
  { title: "Tools", skills: ["Git", "GitHub", "Eclipse", "VS Code", "IntelliJ IDEA"] },
];

export const softSkills = [
  "Problem Solving",
  "Communication",
  "Team Collaboration",
  "Analytical Thinking",
];

export const projects = [
  {
    title: "E-commerce Website",
    description:
      "A full-stack application for product browsing, cart and order management, with role-based access for customers and admins.",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "Hibernate", "REST APIs"],
    github: "",
    demo: "",
  },
  {
    title: "Banking Management System",
    description:
      "A banking application supporting account creation, deposits, withdrawals and fund transfers, secured with role-based access control.",
    tags: ["Java", "Spring Boot", "MySQL", "Spring Security", "Hibernate", "REST APIs"],
    github: "",
    demo: "",
  },
  {
    title: "Digital Library Management System",
    type: "Java Full Stack",
    description:
      "A web-based library application with separate admin and user access for managing books, issuing and returning them, and tracking overdue fines.",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Spring Security", "JWT", "MySQL", "HTML", "CSS", "Bootstrap", "JavaScript"],
    features: [
      "User registration and login",
      "Role-based access for admins and users",
      "Admin dashboard and member management",
      "Add, update, delete and search books",
      "Book issuing and returning",
      "Automatic overdue fine calculation",
      "Advance booking for unavailable books",
      "User query submission and resolution",
    ],
    github: "https://github.com/mahak08-lab/DigitalLibraryManagementSystem",
    demo: "",
  },
  {
    title: "Online Railway Reservation System",
    type: "Java Desktop Application",
    description:
      "A desktop application built with Java Swing for booking, viewing and cancelling train tickets, using JDBC to store data in MySQL.",
    tags: ["Java", "Java Swing", "JDBC", "MySQL"],
    features: [
      "User login and authentication",
      "Train selection from the database",
      "Journey date selection",
      "Ticket reservation",
      "Automatic PNR generation",
      "View a reservation using its PNR",
      "Ticket cancellation",
    ],
    github: "https://github.com/mahak08-lab/OIBSIP",
    demo: "",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "",
    board: "Awadhesh Pratap Singh University, Rewa",
    year: "2023 – 2025",
    score: "CGPA: 8.37",
  },
  {
        degree: "Bachelor of Science (B.Sc.) in Computer Science",
    school: "Govt. M.S. Golwalkar College, Rewa",
    board: "Awadhesh Pratap Singh University, Rewa",
    year: "2023",
    score: "60.73% (1002/1650), First Division",
  },
  {
    degree: "Class 12th (Higher Secondary)",
    school: "Saraswati H.S. School, Lalgaon, Rewa",
    board: "Board of Secondary Education, Madhya Pradesh",
    year: "2020",
    score: "72.80% (364/500), First Division",
  },
  {
    degree: "Class 10th (High School)",
    school: "Saraswati H.S. School, Lalgaon, Rewa",
    board: "Board of Secondary Education, Madhya Pradesh",
    year: "2018",
    score: "72.00% (360/500), First Division",
  },
];

export const certifications = [
  {
    title: "Java Full Stack Development",
    issuer: "Naresh i Technologies, Hyderabad",
    period: "Jan 2026 – Sep 2026",
  },
];