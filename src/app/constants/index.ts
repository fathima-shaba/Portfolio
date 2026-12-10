import type {
  NavItem,
  SkillCategory,
  ExperienceItem,
  CertificationItem,
  ProjectData,
  ContactItem,
} from "@/app/types";
import {
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaNodeJs,
  FaWordpress,
  FaGithub,
  FaJava,
  FaPhp,
  FaLinkedin,
  FaMobileAlt,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import {
  SiDjango,
  SiMysql,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiCplusplus,
  SiC,
  SiVercel,
} from "react-icons/si";
import { TbBrandNextjs, TbBrandVscode } from "react-icons/tb";

export const SITE_CONFIG = {
  name: "Fathima Saba K",
  title: "Full Stack Developer",
  location: "Malappuram, Kerala, India",
  email: "fathimashaba674@gmail.com",
  phone: "+91 8089888450",
  phoneHref: "tel:+918089888450",
  emailHref: "mailto:fathimashaba674@gmail.com",
  linkedin: "https://www.linkedin.com/in/fathima-shaba",
  github: "https://github.com/fathima-shaba",
  resumePath: "/resume.pdf",
  profileImage: "/images/profile-original.jpeg",
  siteUrl: "https://fathima-shaba.vercel.app",
};

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming",
    items: [
      { name: "JavaScript", icon: FaJsSquare, color: "text-amber-500" },
      { name: "Python", icon: FaPython, color: "text-sky-500" },
      { name: "Java", icon: FaJava, color: "text-red-500" },
      { name: "C", icon: SiC, color: "text-blue-500" },
      { name: "C++", icon: SiCplusplus, color: "text-indigo-500" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: FaReact, color: "text-cyan-400" },
      { name: "Next.js", icon: TbBrandNextjs, color: "text-zinc-900 dark:text-white" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
      { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
      { name: "CSS3", icon: FaCss3Alt, color: "text-blue-400" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500" },
      { name: "Framer Motion", icon: SiFramer, color: "text-pink-500" },
      { name: "Responsive Web Design", icon: FaMobileAlt, color: "text-emerald-500" },
    ],
  },
  {
    category: "Backend & Database",
    items: [
      { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
      { name: "Django", icon: SiDjango, color: "text-emerald-600 dark:text-emerald-400" },
      { name: "PHP", icon: FaPhp, color: "text-indigo-400" },
      { name: "MySQL", icon: SiMysql, color: "text-sky-600 dark:text-sky-400" },
    ],
  },
  {
    category: "CMS & Tools",
    items: [
      { name: "WordPress", icon: FaWordpress, color: "text-sky-500" },
      { name: "GitHub", icon: FaGithub, color: "text-zinc-900 dark:text-white" },
      { name: "VS Code", icon: TbBrandVscode, color: "text-blue-500" },
      { name: "Vercel", icon: SiVercel, color: "text-zinc-900 dark:text-white" },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Federation Technologies",
    period: "August 2026 – Present",
    type: "Part-time",
    highlights: [
      "Collaborate with a four-member software development team.",
      "Contribute to software development and application implementation.",
      "Participate in collaborative problem-solving and project development.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "PRODEV Info Solutions",
    period: "June 2026 – Present",
    type: "Part-time",
    highlights: [
      "Develop web applications with a primary focus on frontend development.",
      "Work with React.js and WordPress.",
      "Contribute to responsive websites and user-friendly interfaces.",
      "Apply full stack development concepts to practical projects.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "SkillUno Academy",
    period: "June 2026 – August 2026",
    type: "Internship",
    highlights: [
      "Gained hands-on experience in full stack web development.",
      "Worked with frontend and backend technologies.",
      "Applied software development concepts through practical development tasks.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Full Stack Development",
    issuer: "Course Completion Certificate",
    year: "2026",
    details: "Completed structured training in full stack web application development.",
  },
  {
    title: "Digital Marketing Certification",
    issuer: "Two-Credit Course",
    year: "2025",
    details: "Grade A, GPA 4.0 — two-credit certification course.",
  },
  {
    title: "Industrial Visit — Luminar Technohub",
    issuer: "Luminar Technohub",
    year: "2025",
    details: "Exposure to SDLC, Python, Django, and AI/ML industry workflows.",
  },
];

export const FEATURED_PROJECTS: ProjectData[] = [
  {
    title: "FAREMO — Bus Ticketing Application",
    description:
      "A digital bus ticketing application focused on providing a user-friendly travel and ticketing experience.",
    image: "/images/projects/faremo-bus-ticketing.png",
    tags: ["React.js", "Mobile UI/UX"],
    category: "Web & Mobile UI/UX",
    status: "Completed",
  },
  {
    title: "TRP — Fashion Brand Website",
    description:
      "A responsive fashion brand website focused on product presentation and modern storefront interfaces.",
    image: "/images/projects/trp-fashion-showcase.png",
    tags: ["React.js", "JavaScript", "Tailwind CSS"],
    category: "E-Commerce / Brand",
    status: "Completed",
  },
  {
    title: "MES ITI Mundur — Educational Institution Website",
    description:
      "An educational institution website focused on structured institutional content, accessible information and user-friendly navigation.",
    image: "/images/projects/mes-iti-mundur.png",
    tags: ["Web Development", "Responsive Design"],
    category: "Education",
    status: "Completed",
  },
  {
    title: "Retreat — Hostel Website",
    description:
      "A hostel website focused on accommodation information and a welcoming web experience.",
    image: "/images/projects/retreat-hostel-showcase.png",
    tags: ["React.js", "HTML", "CSS", "JavaScript"],
    category: "Hospitality",
    status: "Completed",
  },
];

export const ADDITIONAL_PROJECTS: ProjectData[] = [
  {
    title: "Multi-Vendor E-Commerce Website",
    description:
      "A multi-vendor e-commerce platform featuring product listings, shopping cart, and responsive storefront design.",
    image: "/images/projects/ecommerce-showcase.png",
    tags: ["React.js", "Node.js", "Tailwind CSS"],
    category: "E-Commerce",
  },
  {
    title: "TES — Talent Extraction System",
    description:
      "A platform designed for students to showcase their talents with personalized profiles and skills assessment dashboards.",
    image: "/images/projects/tes-student-dashboard.png",
    tags: ["Web", "Dashboard", "Education"],
    category: "Education Tech",
  },
  {
    title: "NeedleWork — Clothing Brand",
    description:
      "An e-commerce website for the NeedleWork clothing brand with clean product presentation and responsive layouts.",
    image: "/images/projects/needlework-clothing.png",
    tags: ["E-Commerce", "Fashion"],
    category: "Brand Website",
  },
  {
    title: "PRODEV Info Solutions",
    description:
      "Corporate website for PRODEV Info Solutions showcasing IT services and business solutions.",
    image: "/images/projects/prodev-info-solutions.png",
    tags: ["Corporate", "IT Services"],
    category: "Corporate Website",
  },
  {
    title: "MES Kerala — Educational Site",
    description:
      "An educational portal for MES Kerala designed to organize academic programs and student resources.",
    image: "/images/projects/mes-kerala.png",
    tags: ["Education", "Portal"],
    category: "Educational Portal",
  },
];

export const CONTACT_INFO: ContactItem[] = [
  {
    label: "Email",
    icon: FaEnvelope,
    value: SITE_CONFIG.email,
    href: SITE_CONFIG.emailHref,
  },
  {
    label: "Phone",
    icon: FaPhone,
    value: SITE_CONFIG.phone,
    href: SITE_CONFIG.phoneHref,
  },
  {
    label: "LinkedIn",
    icon: FaLinkedin,
    value: "linkedin.com/in/fathima-shaba",
    href: SITE_CONFIG.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    icon: FaGithub,
    value: "github.com/fathima-shaba",
    href: SITE_CONFIG.github,
    external: true,
  },
  {
    label: "Location",
    icon: FaMapMarkerAlt,
    value: SITE_CONFIG.location,
    href: "#contact",
  },
];
