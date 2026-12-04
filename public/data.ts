import {
  Briefcase,
  Cloud,
  Code2,
  Coffee,
  Database,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Palette,
  Phone,
  Server,
  Terminal,
} from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";

import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";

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
    title: "Advanced Full-Stack Web Development",
    company: "Programming Hero",
    period: "2026",
    description:
      "Advanced full-stack course focused on building production-style applications with type-safe code, relational databases, and modern deployment workflows.",
    technologies: ["TypeScript", "Next.js", "Node.js", "Prisma", "PostgreSQL"],
  },
  {
    type: "education",
    title: "Web Development (Frontend & Backend)",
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
    demoUrl: "https://book-warehouse-management.web.app",
    githubUrl: "https://github.com/aklimaakhter/book-warehouse-client-side11",
  },
];
export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: Code2 },
      { name: "Next.js", icon: Globe },
      { name: "TypeScript", icon: Terminal },
      { name: "Tailwind CSS", icon: Palette },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: Server },
      { name: "Express", icon: Layers },
      { name: "PostgreSQL", icon: Database },
      { name: "Prisma", icon: Database },
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "Docker", icon: Server },
      { name: "Vercel", icon: Cloud },
      { name: "VS Code", icon: Code2 },
    ],
  },
];