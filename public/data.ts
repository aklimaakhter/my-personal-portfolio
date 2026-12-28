import {
  Briefcase,
  Coffee,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaFacebook, FaLinkedin} from "react-icons/fa6";
import { FaReact, FaNodeJs, FaGitAlt, FaDocker, FaGithub } from "react-icons/fa";
import {
  SiNextdotjs, SiTypescript, SiTailwindcss, SiExpress, SiPostgresql,
  SiPrisma, SiMongodb, SiFirebase, SiJsonwebtokens, SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const NEUTRAL = "#4ade80";

export const stats = [
  { label: "Training Courses", value: "2" },
  { label: "Projects Built", value: "3+" },
  { label: "Technologies", value: "10+" },
  { label: "Open to Work", value: "100%" },
];

export const highlights = [
  { icon: MapPin, text: "Based in Kishoregonj, Bangladesh" },
  { icon: Briefcase, text: "Open for freelance work" },
  { icon: GraduationCap, text: "BBS & MBS, National University" },
  { icon: Coffee, text: "Powered by coffee & curiosity" },
];



export const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "aklima00191@gmail.com",
    href: "mailto:aklima00191@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "01913674638",
    href: "tel:+8801913674638",
  },
  
  {
    icon: MapPin,
    label: "Location",
    value: "Kishoregonj, Bangladesh",
    href: "#",
  },
];

export const socialLinks = [
  { icon: FaGithub, href: "https://github.com/aklimaakhter", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/aklima-akhter-3b9b1a140/", label: "LinkedIn" },
  { icon: FaFacebook, href: "https://www.facebook.com/aklima.akhter.3532/", label: "Facebook" },
];

export const educations = [
  {
    type: "education",
    title: "Full-Stack Developer",
    company: "Programming Hero",
    period: "2026",
    description:
      "Advanced full-stack course focused on building production-style applications with type-safe code, relational databases, and modern deployment workflows.",
    technologies: ["TypeScript", "Next.js", "Node.js", "Prisma", "PostgreSQL"],
  },
  {
    type: "education",
    title: "Junior Developer",
    company: "Programming Hero",
    period: "2022 - 2023",
    description:
      "Completed a hands-on web development course covering both frontend and backend. Built real-world projects and learned modern development workflows.",
    technologies: ["JavaScript", "React", "Node.js", "MongoDB"],
  },
  {
    type: "education",
    title: "Web Design",
    company: "Creative IT",
    period: "2021",
    description:
      "Learned the fundamentals of web design, including layout, responsive design, and building clean, user-friendly interfaces.",
    technologies: ["HTML", "CSS", "Responsive Design", "UI Design"],
  },
  {
    type: "education",
    title: "Master of Business Studies (MBS)",
    company: "Govt. Gurudayal College (National University)",
    period: "2013",
    description:
      "Completed postgraduate studies in business, building strong analytical, management, and communication skills.",
    technologies: ["Business Studies", "Management", "Communication"],
  },
  {
    type: "education",
    title: "Bachelor of Business Studies (BBS)",
    company: "Govt. Gurudayal College (National University)",
    period: "2009",
    description:
      "Completed undergraduate studies in business, building a strong foundation in management and business principles.",
    technologies: ["Business Studies", "Management", "Teamwork"],
  },
];

export const footerSocialLinks = [
  { icon: FaGithub, href: "https://github.com/aklimaakhter", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/aklima-akhter-3b9b1a140/", label: "LinkedIn" },
  { icon: FaFacebook, href: "https://www.facebook.com/aklima.akhter.3532/", label: "Facebook" },
  { icon: Mail, href: "mailto:aklima00191@gmail.com", label: "Email" },
];

export const projects = [
  {
    title: "Rent Nest Website",
    description:
      "A full-stack house rental platform where tenants can browse and book listings, and landlords can post and manage properties, with secure payments and an admin dashboard.",
    image: "/images/p1.png",
    techStack: ["TypeScript", "Next.js", "Stripe", "Prisma", "PostgreSQL"],
    demoUrl: "https://rent-nest-frontend-dusky.vercel.app",
    githubUrl: "https://github.com/aklimaakhter/rent-nest-frontend",
  },
  {
    title: "Blood Donation & Emergency Platform",
    description:
      "An emergency blood donation platform that connects donors with people in urgent need, with donor search by blood group and location, secure authentication, and fast request handling.",
    image: "/images/p2.png",
    techStack: ["TypeScript", "Node.js","Next.js", "Stripe", "PostgreSQL", "Prisma"],
    demoUrl: "https://blood-donation-emergency-platform-f.vercel.app",
    githubUrl: "https://github.com/aklimaakhter/blood-donation-emergency-platform-frontend",
  },
  {
    title: "Book Warehouse Management Website",
    description:
      "An inventory management app for a book warehouse, where users can add, update, and delete books, track stock levels, and manage deliveries through a simple dashboard.",
    image: "/images/p3.png",
    techStack: ["React", "Node.js", "MongoDB"],
    demoUrl: "https://book-warehouse-client-side11.vercel.app",
    githubUrl: "https://github.com/aklimaakhter/book-warehouse-client-side11",
  },
];

export const skills = [
  { title: "Frontend", items: [
    { name: "React", icon: FaReact, color: "#61dafb" },
    { name: "Next.js", icon: SiNextdotjs, color: NEUTRAL },
    { name: "TypeScript", icon: SiTypescript, color: "#3b82f6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  ]},
  { title: "Backend", items: [
    { name: "Node.js", icon: FaNodeJs, color: "#68a063" },
    { name: "Express", icon: SiExpress, color: NEUTRAL },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#5b9bd5" },
    { name: "Prisma", icon: SiPrisma, color: "#2dd4bf" },
  ]},
  { title: "Database and auth", items: [
    { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
    { name: "Firebase", icon: SiFirebase, color: "#ffca28" },
    { name: "JWT", icon: SiJsonwebtokens, color: "#f472b6" },
    { name: "Vercel", icon: SiVercel, color: NEUTRAL },
  ]},
  { title: "Tools", items: [
    { name: "Git", icon: FaGitAlt, color: "#f05032" },
    { name: "GitHub", icon: FaGithub, color: NEUTRAL },
    { name: "Docker", icon: FaDocker, color: "#2496ed" },
    { name: "VS Code", icon: VscVscode, color: "#38a3f5" },
  ]},
];