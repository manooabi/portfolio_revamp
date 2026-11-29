/* =============================================================
   YOUR PORTFOLIO CONTENT — edit this file to update the website.
   -------------------------------------------------------------
   Rules to remember:
   • Keep text inside "double quotes".
   • Put a comma after every item, except you may leave one after the last.
   • To add a project / job / skill, copy an existing { ... } block,
     paste it next to it, and change the text.
   • Images go in the "images" folder. Your CV goes in the main folder as cv.pdf.
   ============================================================= */

window.PORTFOLIO = {

  name: "Manoo Abhillash",
  fullName: "Ranjith Krishnaraj Manoo Abhillash",
  initials: "MA",
  title: "Software Engineer & Project Manager",
  available: true,                      // set to false to hide the "Available" badge
  location: "Wattala, Sri Lanka",

  // Short intro shown at the top
  about: "I build web platforms, admin dashboards, APIs and mobile apps with Laravel, PHP and React — and I've managed delivery for global design teams. I'm looking for a team where I can keep growing as an engineer and take on bigger problems.",

  // Photo: put your picture at images/profile.jpg (square works best).
  // If the file is missing, your initials are shown instead.
  photo: "images/profile.jpg",

  // CVs: upload your PDFs to the main folder with these exact names
  // (or change the file names here). The first one is the main download.
  // To show only one CV, delete the second { ... } line.
  cvs: [
    { label: "ATS-friendly", note: "Plain format for hiring systems", file: "Manoo-Abhillash-CV.pdf" },
    { label: "Designed version", note: "Visual layout for reading", file: "Manoo-Abhillash-CV-Designed.pdf" }
  ],

  email: "manoo.abhillash@gmail.com",
  // Contact form: leave "" and messages open the visitor's email app.
  // For a real inbox form, make a free form at formspree.io and paste its URL here.
  formEndpoint: "https://formspree.io/f/xgakbyjp",

  // Titles that type out one after another under your name
  roles: ["Software Engineer", "Project Manager", "Laravel & PHP Developer", "React & React Native Developer"],

  // Small tags floating next to your photo
  heroStack: ["Laravel", "React", "MySQL","Ai intergration"],

  // Numbers that count up under the top section: [number, suffix, label]
  //   "since:2020"      = years since 2020 (updates itself every year)
  //   "count:projects"  = how many projects are listed below
  //   text like "1st" is shown as-is (no counting)
  // stats: [
  //   ["since:2020", "+", "Years building software"],
  //   ["count:projects", "", "Projects delivered"],
  //   [5, "", "Companies & clients"],
  //   ["1st", "", "Class Honours, BSc Computing"]
  // ],

  links: {
    linkedin: "https://www.linkedin.com/in/manoo-abhillash-95b3b21b7",
    github: "https://github.com/manooabi"
  },

  /* ---------------- WORK EXPERIENCE (newest first) ---------------- */
  experience: [
    {
      company: "Self-employed",
      roles: [
        { title: "Software Engineer (Freelance)", from: "Sep 2023", to: "Present",
          text: "Led end-to-end development for an Australian client using PHP, Laravel, and MySQL—built an admin web app and a mobile app for task assignment. Handled requirements analysis, API development, debugging, and technical guidance,support service,maintenance" }
      ]
    },
    {
      company: "Webxpay",
      roles: [
        { title: "Software Engineer", from: "Jan 2025", to: "Sep 2025",
          text: "Leveraged adaptability and problem-solving skills in a fast-paced environment at Webxpay, contributing to the development of AI-powered onboarding systems, dashboards, subscription modules, and APIs for mobile applications, delivering scalable and reliable solutions under tight deadlines." }
      ]
    },
    {
      company: "KIMP",
      roles: [
        { title: "Project Manager", from: "Jan 2024", to: "Dec 2024",
          text: "Bridged the gap between clients and designers by interpreting briefs, coordinating tasks, and ensuring projects were delivered on time. Prioritized issue resolution, adherence to timelines, and client satisfaction through proactive communication and structured project management." }
      ]
    },
    {
      company: "Stalione Lanka",
      roles: [
        { title: "Software Developer", from: "Jul 2023", to: "Sep 2023",
          text: "Experienced in PHP, Laravel, React Native, and MySQL, with a track record of delivering scalable applications such as accounting systems, POS platforms, APIs, and a React Native app targeting Australian backpackers. Contributed across the entire SDLC and provided mentorship to junior developers, fostering knowledge sharing and best practices" },
        { title: "Associate Software Developer", from: "Jan 2023", to: "Jul 2023",
          text: "Assisted in feature development, bug fixes, and performance improvements while collaborating with senior developers and gaining hands-on experience in coding, testing, and documentation." }
      ]
    },
    {
      company: "Blue Lotus 360",
      roles: [
        { title: "Software Engineer Intern", from: "Nov 2020", to: "May 2021",
          text: "Played a key role in optimizing a .NET-based ERP system by implementing new features, fixing complex bugs, and creating dynamic label generation solutions with Telerik Reporting, improving system reliability and operational efficiency.." }
      ]
    }
  ],

  /* ---------------- PROJECTS ----------------
     image (optional): e.g. "images/hippos.jpg" to show a screenshot instead.
     url (optional): leave as "" if there is no public link. */
  projects: [
    { name: "Merchant Dashboard, AI Onboarding & API Development", company: "Webxpay", url: "", image: "",
      text: "Contributed to the development of multiple high-impact solutions at Webxpay, including an AI-powered onboarding system, merchant dashboards, and backend APIs for mobile applications. Demonstrated adaptability and problem-solving in a fast-paced, high-pressure environment, ensuring the timely delivery of scalable, reliable, and high-quality solutions. (All projects and products mentioned are the property of the respective employer. My contributions reflect the work I performed as an employee during my tenure).",
      tech: ["Laravel", "APIs","OpenAi", "Google OCR"] },
    { name: "DUBPC", company: "Stalione Lanka", url: "https://dubpcars.com/", image: "",
      text: "During my time at Stalione Group, I contributed to the development of DUBPC, a mobile application designed for backpackers traveling across Australia and New Zealand. The app aims to provide a seamless experience for users exploring the region. My involvement focused on building and enhancing the front-end using React Native and developing the backend API using Laravel, collaborating closely with the team to ensure smooth integration and functionality. (All projects and products mentioned are the property of the respective employer. My contributions reflect the work I performed as an employee during my tenure).",
      tech: ["React Native", "Laravel API"] },
    { name: "Hippos POS", company: "Stalione Lanka", url: "https://stalionehippos.com.au/", image: "",
      text: "During my time at Stalione Group, I contributed to the development and improvement of HiPPOS, a proprietary cloud-based Point of Sale (POS) system designed for businesses across Australia. HiPPOS focuses on delivering a user-friendly, cost-effective, and efficient way to manage sales, operations, and customer interactions. The system replicates traditional POS workflows while simplifying processes to reduce time consumption and enhance customer satisfaction. My involvement was part of a collaborative development team working to refine features and optimize system performance. (All projects and products mentioned are the property of the respective employer. My contributions reflect the work I performed as an employee during my tenure).",
      tech: ["Laravel", "MySQL"] },
    { name: "Pasofin", company: "Stalione Lanka", url: "https://pasofin.com.au/", image: "",
      text: "During my time at Stalione Group, I contributed to the development and enhancement of Pasofin, the company’s proprietary cloud-based finance management system. Pasofin is designed to streamline business financial operations, offering features such as invoice creation and tracking, bill and expense management, inventory monitoring, employee hour tracking, payroll processing, and more (All projects and products mentioned are the property of the respective employer. My contributions reflect the work I performed as an employee during my tenure).",
      tech: ["Laravel", "MySQL"] },
    { name: "Rata Mithuro admin & API", company: "Freelance", url: "https://ratamithuro.com/", image: "",
      text: "Developed a custom web application for Rata Mithuro Support Services, a Sri Lankan home care and in-home support provider. Designed and implemented frontend interfaces, backend functionality, and database management tailored to meet the client’s specific requirements. Delivered a scalable, user-friendly solution that streamlined service management and improved operational efficiency..",
      tech: ["Laravel", "PHP", "MySQL"] },
    { name: "Global design campaigns", company: "KIMP", url: "", image: "",
      text: "Managed multiple end-to-end creative projects for international clients, acting as the bridge between clients and design teams. Simplified briefs into actionable tasks, coordinated workflows, resolved issues, and ensured on-time delivery of high-quality design assets. Oversaw brand campaigns, identity revamps, and marketing initiatives, focusing on timeline management, communication, and client satisfaction. (All projects and products mentioned are the property of the respective employer. My contributions reflect the work I performed as an employee during my tenure).",
      tech: ["Own dedicated system"] },
    { name: "ERP label generation", company: "Blue Lotus 360", url: "", image: "",
      text: "Worked on enhancing a comprehensive .NET-based ERP system designed to streamline core business operations. Contributed to developing new features, resolving critical system bugs, and improving overall performance and user experience. Implemented label generation functionality using Telerik Reporting, enabling dynamic and accurate document creation. Collaborated closely with the development team throughout the SDLC to ensure timely delivery of robust and scalable solutions. (All projects and products mentioned are the property of the respective employer. My contributions reflect the work I performed as an employee during my tenure).",
      tech: [".NET", "Telerik Reporting"] },
  { name: "Portfolio CMS", company: "Freelance",
  url: "https://fantastic-claudetta-manooabhillash-c8150b90.koyeb.app/",
  repo: "https://github.com/manooabi/my-portfolio",
  image: "",
  text: "Full-stack Laravel portfolio with a login-protected admin panel. Built CRUD modules to manage personal info, work experience, employers, projects, education and skills, with validated image uploads. Integrated the Google Drive API (OAuth 2.0 refresh-token flow) to store and serve the profile photo, skill icons and CV. The public site is rendered with Blade and includes a dark/light theme, project tabs by employer and scroll animations. Containerised with Docker and deployed on Koyeb.",
  tech: ["Laravel", "PHP", "Blade", "MySQL", "Google Drive API", "OAuth 2.0", "Docker", "Koyeb"] },
  ],

  /* ---------------- SKILLS ----------------
     level: 3 = Advanced, 2 = Intermediate, 1 = Beginner */
  skills: [
    { group: "Languages & frameworks", items: [
      ["Laravel", 3], ["PHP", 3], ["JavaScript", 3], ["React", 3], ["HTML", 3], ["CSS", 3], ["Bootstrap", 3],
      ["React Native", 2], ["TypeScript", 2], ["Android", 1], ["Kendo UI", 1] ] },
    { group: "Databases", items: [
      ["MySQL", 3], ["MSSQL", 3], ["MariaDB", 3], ["SQLite", 3], ["MongoDB", 3], ["Firebase", 2], ["Oracle", 1] ] },
    { group: "Version control", items: [ ["GitHub", 3], ["Bitbucket", 3] ] },
    { group: "Project management", items: [ ["Jira", 2], ["ClickUp", 2] ] },
    { group: "Design tools", items: [
      ["Figma", 2], ["Adobe XD", 1], ["Sketch", 1], ["Miro", 1], ["InVision", 1] ] },
    { group: "ETL", items: [ ["SSIS", 1], ["ODI", 1] ] }
  ],

  /* ---------------- EDUCATION (newest first) ---------------- */
  education: [
    { years: "2020 – 2023", title: "BSc (Hons) Computing", place: "NIBM(National Institute of Business Management), affiliated with Coventry University (UK)", grade: "First Class Honours" },
    { years: "2019 – 2020", title: "Higher National Diploma in Software Engineering", place: "NIBM(National Institute of Business Management)", grade: "GPA 3.70 / 4.0" },
    { years: "2018 – 2019", title: "Diploma in Computer System Design", place: "NIBM(National Institute of Business Management)", grade: "GPA 3.48 / 4.0" },
    { years: "2018", title: "Certificate in Java Programming", place: " Nottingham College of London", grade: "" },
    { years: "2018", title: "Certificate in PHP Programming", place: "Nottingham College of London", grade: "" },
    { years: "2018", title: "Certificate in Software Engineering", place: "NIBM(National Institute of Business Management)", grade: "" },
    { years: "2014", title: "Diploma in Software Engineering and Networking", place: "Turnkey IT", grade: "" },
    { years: "2003 – 2017", title: "Primary to Advanced Level", place: "Hindu College, Colombo 4", grade: "" }
  ]
};
