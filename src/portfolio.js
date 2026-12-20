import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";
export const asset = name => (process.env.PUBLIC_URL || "") + "/portfolio-assets/public/portfolio-assets/" + name;
export const splashScreen = {enabled:true, animation:splashAnimation,duration:2000};
export const illustration = {animated:true};
export const greeting = {
  "username": "Riddhika Paliwal",
  "title": "Hey, I'm Riddhika.",
  "resumeLink": asset("resume.pdf"),
  "displayGreeting": true
};
export const socialMediaLinks = {
  "github": "https://github.com/Riddhikapaliwal",
  "linkedin": "https://www.linkedin.com/in/riddhika-paliwal/",
  "gmail": "paliwalriddhika24@gmail.com",
  "twitter": "https://x.com/dev404Riddhika",
  "leetcode": "https://leetcode.com/u/riddhikapaliwal/",
  "display": true
};
export const educationInfo = {
  "display": true,
  "schools": [
    {
      "schoolName": "JECRC University, Jaipur",
      "logo": asset("jecrc.webp"),
      "subHeader": "B.Tech Computer Science and Engineering",
      "duration": "2023–2027",
      "desc": "CGPA: 9.53/10"
    },
    {
      "schoolName": "ALLEN Career Institute, Kota",
      "logo": asset("allen.webp"),
      "subHeader": "JEE Preparation",
      "duration": "2022–2023",
      "desc": ""
    },
    {
      "schoolName": "Alok International School",
      "logo": asset("alok.webp"),
      "subHeader": "CBSE Senior Secondary",
      "duration": "2023",
      "desc": ""
    },
    {
      "schoolName": "Birla Shiksha Kendra",
      "logo": asset("birla.webp"),
      "subHeader": "CBSE Secondary",
      "duration": "2021",
      "desc": ""
    }
  ]
};
export const techStack = {
  "viewSkillBars": false,
  "experience": [],
  "displayCodersrank": false
};
export const workExperiences = {
  "display": true,
  "experience": [
    {
      "company": "MediSetu — Appoint My Doctors",
      "companylogo": asset("medisetu.webp"),
      "role": "Full Stack Web & App Developer",
      "date": "November 2026 – Present",
      "desc": "Healthcare technology · Jaipur",
      "descBullets": [
        "Application redesign, feature development and API integrations across web and mobile.",
        "Testing, debugging and improving application usability."
      ]
    },
    {
      "company": "MediSetu — Appoint My Doctors",
      "companylogo": asset("medisetu.webp"),
      "role": "Backend Developer Intern",
      "date": "February – June 2026",
      "desc": "Modular backend architecture for an ABHA-ready healthcare platform.",
      "descBullets": [
        "REST APIs for authentication, appointments, doctor availability, slots, clinic profiles, media and notifications.",
        "Relational database design, Firebase Cloud Messaging, Cloudinary and React Native contributions."
      ]
    }
  ]
};
export const openSource = {
  "showGithubProfile": "false",
  "display": true
};
export const blogSection = {
  "title": "Thinking Out Loud",
  "subtitle": "Not everything I learn ends up in a GitHub repository. Some things are worth writing about.",
  "displayMediumBlogs": "false",
  "blogs": [],
  "display": false
};
export const talkSection = {
  "display": false,
  "talks": []
};
export const podcastSection = {
  "display": false,
  "podcast": []
};
export const twitterDetails = {
  "display": false,
  "userName": ""
};
export const resumeSection = {
  "display": false,
  "title": "Resume",
  "subtitle": ""
};
export const contactInfo = {
  "title": "Let's Have a Conversation.",
  "subtitle": "Have something interesting to discuss? A project, an opportunity, a technology worth exploring, or simply a good conversation? I'd love to hear from you.",
  "number": "",
  "email_address": "paliwalriddhika24@gmail.com"
};
export const bigProjects = {
  "title": "Beyond Personal Projects",
  "subtitle": "Applications I have contributed to professionally.",
  "display": true,
  "projects": [
    {
      "projectName": "AppointMyDoctor",
      "image": asset("appoint-my-doctor.webp"),
      "stack": "React Native · Node.js · PostgreSQL",
    "projectDesc": "Healthcare appointment platform. REST APIs, mobile redesign and feature integration.",
      "footerLink": [
        {
          "name": "Play Store",
          "url": "https://play.google.com/store/apps/details?id=com.appointmydoctor.patient"
        }
      ]
    },
    {
      "projectName": "JUPU Dating",
      "image": asset("jupu.webp"),
      "stack": "Backend development",
    "projectDesc": "Backend contributions to a university dating application serving 250+ users.",
      "footerLink": [
        {
          "name": "Play Store",
          "url": "https://play.google.com/store/apps/details?id=com.jupudating.app"
        }
      ]
    },
    {
      "projectName": "Loading...",
      "projectDesc": "Something else is in the making.",
      "loading": true
    }
  ]
};
export const achievementSection = {
  "title": "Beyond the Resume",
  "subtitle": "Milestones beyond coursework.",
  "display": true,
  "achievementsCards": [
    {
      "title": "350+ DSA problems",
      "subtitle": "LeetCode",
      "footerLink": [
        {
          "name": "Profile",
          "url": "https://leetcode.com/u/riddhikapaliwal/"
        }
      ]
    },
    {
      "title": "4th place",
      "subtitle": "Smart India Hackathon — university-level selection",
      "footerLink": []
    },
    {
      "title": "Top 8",
      "subtitle": "Capgemini HackQuest — university level",
      "footerLink": []
    },
    {
      "title": "Student Representative",
      "subtitle": "University Grievance Redressal Committee",
      "footerLink": []
    },
    {
      "title": "Lead Cajonist",
      "subtitle": "Swaraag university music club",
      "footerLink": []
    }
  ]
};
export const skillsSection = {
  "title": "What I do",
  "subTitle": "FROM WHAT YOU SEE ON THE SCREEN TO EVERYTHING THAT MAKES IT WORK BEHIND THE SCENES.",
  "skills": [
    "⚡ Develop interactive web and mobile applications, connecting intuitive interfaces with functional backend systems.",
    "⚡ Design REST APIs, database architectures, authentication systems and real-time application workflows.",
    "⚡ Integrate third-party services for cloud storage, push notifications and real-time communication.",
    "⚡ Leverage AI to accelerate development without compromising independent thinking, technical understanding, or problem-solving skills."
  ],
  "softwareSkills": [
    {
      "skillName": "C++",
      "fontAwesomeClassname": "fas fa-code"
    },
    {
      "skillName": "JavaScript",
      "fontAwesomeClassname": "fab fa-js"
    },
    {
      "skillName": "TypeScript",
      "fontAwesomeClassname": "fas fa-code"
    },
    {
      "skillName": "SQL",
      "fontAwesomeClassname": "fas fa-database"
    },
    {
      "skillName": "HTML5",
      "fontAwesomeClassname": "fab fa-html5"
    },
    {
      "skillName": "CSS3",
      "fontAwesomeClassname": "fab fa-css3-alt"
    },
    {
      "skillName": "React.js",
      "fontAwesomeClassname": "fab fa-react"
    },
    {
      "skillName": "Next.js",
      "fontAwesomeClassname": "fas fa-code"
    },
    {
      "skillName": "Tailwind",
      "fontAwesomeClassname": "fas fa-wind"
    },
    {
      "skillName": "Bootstrap",
      "fontAwesomeClassname": "fab fa-bootstrap"
    },
    {
      "skillName": "React Native",
      "fontAwesomeClassname": "fab fa-react"
    },
    {
      "skillName": "Node.js",
      "fontAwesomeClassname": "fab fa-node"
    },
    {
      "skillName": "Express.js",
      "fontAwesomeClassname": "fas fa-server"
    },
    {
      "skillName": "PostgreSQL",
      "fontAwesomeClassname": "fas fa-database"
    },
    {
      "skillName": "MySQL",
      "fontAwesomeClassname": "fas fa-database"
    },
    {
      "skillName": "MongoDB",
      "fontAwesomeClassname": "fas fa-database"
    },
    {
      "skillName": "Firebase",
      "fontAwesomeClassname": "fas fa-fire"
    },
    {
      "skillName": "Prisma",
      "fontAwesomeClassname": "fas fa-database"
    },
    {
      "skillName": "Cloudinary",
      "fontAwesomeClassname": "fas fa-cloud"
    },
    {
      "skillName": "Pusher",
      "fontAwesomeClassname": "fas fa-bolt"
    },
    {
      "skillName": "Git",
      "fontAwesomeClassname": "fab fa-git-alt"
    },
    {
      "skillName": "GitHub",
      "fontAwesomeClassname": "fab fa-github"
    },
    {
      "skillName": "Postman",
      "fontAwesomeClassname": "fas fa-paper-plane"
    },
    {
      "skillName": "Docker",
      "fontAwesomeClassname": "fab fa-docker"
    },
    {
      "skillName": "Vercel",
      "fontAwesomeClassname": "fas fa-cloud"
    },
    {
      "skillName": "Railway",
      "fontAwesomeClassname": "fas fa-server"
    },
    {
      "skillName": "Render",
      "fontAwesomeClassname": "fas fa-cloud"
    }
  ],
  "display": true
};
greeting.subTitle = emoji("A passionate Full Stack Software Developer 🚀 having an experience of building Web and Mobile applications with JavaScript / Reactjs / Nodejs / Express.js / PostgreSQL / React Native and some other cool libraries and frameworks.");
skillsSection.skills = skillsSection.skills.map(s => emoji(s));
export const isHireable = false;
export const personalProjects = [
  {
    "projectName": "AntiU",
    "image": asset("antiu.png"),
    "stack": "React · Node.js · Express · PostgreSQL · Tailwind",
    "projectDesc": "Campus networking platform for discovering peers, sharing posts and exchanging skills.",
    "footerLink": [
      {
        "name": "GitHub",
        "url": "https://github.com/Riddhikapaliwal/AntiU-version2"
      },
      {
        "name": "Live Demo",
        "url": "https://anti-u.vercel.app/"
      }
    ]
  },
  {
    "projectName": "Real-Time Messenger",
    "image": asset("messenger.png"),
    "stack": "Next.js · TypeScript · Prisma · MongoDB · Pusher",
    "projectDesc": "Real-time private and group messaging with presence, read receipts and OAuth.",
    "footerLink": [
      {
        "name": "GitHub",
        "url": "https://github.com/Riddhikapaliwal/Messenger"
      },
      {
        "name": "Live Demo",
        "url": "https://messenger-riddhika.vercel.app/"
      }
    ]
  },
  {
    "projectName": "Sable & Syn",
    "image": asset("sable-sin.png"),
    "stack": "JavaScript · Generative AI",
    "projectDesc": "Interactive 3D fashion showroom built through AI-assisted development.",
    "footerLink": [
      {
        "name": "GitHub",
        "url": "https://github.com/Riddhikapaliwal/Sable-Sin"
      },
      {
        "name": "Live Demo",
        "url": "https://sable-sin.vercel.app/"
      }
    ]
  },
  {
    "projectName": "Loading...",
    "projectDesc": "Curiosity hasn't run out yet.",
    "loading": true
  }
];
export const certifications = [
  {
    "title": "The Complete Full-Stack Web Development Bootcamp",
    "subtitle": "Udemy · Dr. Angela Yu · May 2026",
    "footerLink": [
      {
        "name": "Credential",
        "url": "https://ude.my/UC-435fa477-6ede-4592-95d9-66013bdd481e"
      }
    ]
  },
  {
    "title": "Responsive Web Design",
    "subtitle": "freeCodeCamp · January 2026",
    "footerLink": [{"name":"Credential","url":"https://freecodecamp.org/certification/riddhikapaliwal/responsive-web-design-v9"}]
  },
  {
    "title": "Python",
    "subtitle": "freeCodeCamp · January 2026",
    "footerLink": [{"name":"Credential","url":"https://freecodecamp.org/certification/riddhikapaliwal/python-v9"}]
  },
{
  "title": "Google Cloud — Foundations badge",
  "subtitle": "Google Cloud · Credly",
  "footerLink": [
    {
      "name": "View badge",
      "url": "https://www.credly.com/badges/66b7d951-443e-409c-a4db-df34741501d3/public_url"
    }
  ]
},
{
  "title": "Google Cloud — Additional badge",
  "subtitle": "Google Cloud · Credly",
  "footerLink": [
    {
      "name": "View badge",
      "url": "https://www.credly.com/badges/9c9c9689-ed42-455e-bd73-9118742401bc/public_url"
    }
  ]
},
  {
    "title": "Product and Brand Management",
    "subtitle": "NPTEL · November 2025",
    "footerLink": [{"name":"Credential","url":"https://1drv.ms/b/c/9b2a95b185550d82/IQAg2YNldI04T7OfpQY6ocxAAUsdiGoUn5fUujMpWTdzAI8"}]
  },
  {
    "title": "Business Development: From Start to Scale",
    "subtitle": "NPTEL · June 2025",
    "footerLink": [{"name":"Credential","url":"https://1drv.ms/b/c/9b2a95b185550d82/IQAJz38HLCaxRIJ_paG4sbIiAZi7COMAzkpeKQiAyrUS5Gk"}]
  }
];
