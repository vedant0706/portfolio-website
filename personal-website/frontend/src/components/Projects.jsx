import { Link } from "react-router-dom";
import { FaReact, FaNodeJs, FaFontAwesome } from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiRazorpay,
  SiAxios,
  SiGooglegemini,
  SiFramer,
  SiShadcnui,
  SiPostman,
  SiReact,
} from "react-icons/si";
import { GiQuill } from "react-icons/gi";
import { TfiArrowCircleRight } from "react-icons/tfi";

import Gem_AI from "../assets/Gem-AI.png";
import AURA_Website from "../assets/AURA-ecommerce.png";
import gymWebsite from "../assets/gym-website.png";
import AICRMDashboard from "../assets/AI_CRM_Dashboard.png";
import portfolio from "../assets/portfolio.png";
import ReactBits from "../assets/react-bits-logo-small.svg";
import lucide from "../assets/lucide.jpg";
import job_portal from "../assets/job-portal.png";
import clerk_auth from "../assets/clerk_auth.jpeg";
import imageKit from "../assets/imagekit_io_logo.jpg";

import CurvedLoop from "./ThemeComponents/CurvedLoop";
import DecryptedText from "./ThemeComponents/DecryptedText";
import GradientText from "./ThemeComponents/GradientText";

const PROJECTS = [
  {
    title: "Job Portal",
    url: "https://job-portal-client-eight-sigma.vercel.app",
    cardClass:
      "bg-gradient-to-r from-purple-900 to-purple-950 shadow-lg sm:shadow-xl shadow-purple-800 hover:shadow-white/70",
    cardTextClass: "text-white",
    arrowClass: "text-white",
    bulletColorClass: "text-purple-700",
    imagePaddingClass: "pt-[50px] px-2.5 pb-2.5",
    cardDescription:
      "A modern recruitment platform for secure authentication, job search, application tracking, and recruiter-managed job postings with a clean, scalable, and user-friendly design.",
    image: job_portal,
    imageAlt: "Job-Portal Project",
    description:
      "JOB PORTAL is a full-stack recruitment web application designed to connect job seekers and recruiters through a secure and user-friendly platform with production-ready architecture and scalable backend services. The platform focuses on simplifying the hiring process while providing efficient job management and application tracking features for recruiters.",
    highlights: [
      "Authentication using Google/email login with Clerk, JWT sessions, and HTTP-only cookies.",
      "Role-based access control for Applicants and Recruiters with protected routes.",
      "Built complete workflows for job posting, job listing, application submission, and application status tracking (Accept / Reject / Pending).",
      "Developed a recruiter dashboard for job management, application review, and status updates.",
      "Created a responsive MERN application with REST APIs, MongoDB integration, error handling, and production deployment.",
    ],
    tech: [
      { label: "React", icon: <FaReact />, iconClass: "text-cyan-400" },
      { label: "Tailwind", icon: <SiTailwindcss />, iconClass: "text-cyan-400" },
      { label: "Node", icon: <FaNodeJs />, iconClass: "text-lime-500" },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb />, iconClass: "text-green-500" },
      { label: "Axios", icon: <SiAxios />, iconClass: "text-blue-500 bg-white" },
      {
        label: "Clerk Auth",
        icon: <img src={clerk_auth} className="h-5 w-5" alt="" />,
      },
    ],
  },
  {
    title: "E-Commerce",
    url: "https://aurawebsite-eight.vercel.app",
    cardClass:
      "bg-[#837767] shadow-lg sm:shadow-xl shadow-[#837767] hover:shadow-white/70",
    cardTextClass: "text-black",
    arrowClass: "text-black",
    bulletColorClass: "text-[#837767]",
    imagePaddingClass: "pt-[50px] px-2.5 pb-2.5",
    cardDescription:
      "A modern e-commerce platform for secure shopping, cart management, and admin-controlled order handling with a clean design.",
    image: AURA_Website,
    imageAlt: "E-Commerce Project",
    description:
      "AURA is a full-stack e-commerce web application designed to simulate a real-world online shopping platform with production-ready architecture and security practices. The platform focuses on delivering a smooth user shopping experience while supporting admin-level business operations.",
    highlights: [
      "JWT-based authentication with HTTP-only cookies.",
      "Email verification and protected routes.",
      "Role-based access control (User / Admin).",
      "Built complete cart, checkout, order history, and admin product/order management workflows.",
      "Developed a responsive MERN application with REST APIs, error handling, and production deployment.",
    ],
    tech: [
      { label: "React", icon: <FaReact />, iconClass: "text-cyan-400" },
      { label: "Tailwind", icon: <SiTailwindcss />, iconClass: "text-cyan-400" },
      { label: "Node", icon: <FaNodeJs />, iconClass: "text-lime-500" },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb />, iconClass: "text-green-500" },
      { label: "Axios", icon: <SiAxios />, iconClass: "text-blue-500 bg-white" },
      { label: "Razorpay", icon: <SiRazorpay />, iconClass: "text-blue-600" },
    ],
  },
  {
    title: "Gem AI Blog",
    url: "https://gem-ai-bay.vercel.app",
    cardClass:
      "bg-[#540863] shadow-lg sm:shadow-xl shadow-[#540863] hover:shadow-white",
    cardTextClass: "text-white",
    arrowClass: "text-white",
    bulletColorClass: "text-[#540863] dark:text-[#d501ff]",
    imagePaddingClass: "pt-[30px] px-2.5 pb-2.5",
    cardDescription:
      "A fast and intuitive blogging platform for writers to create, publish, and share their stories with a modern, responsive design",
    image: Gem_AI,
    imageAlt: "Quick-Blog Project",
    description:
      "Gem AI is a comprehensive full-stack AI-blogging platform engineered to deliver an enterprise-grade content creation and management experience. The application features robust authentication architecture, role-based authorization, and an intelligent dashboard ecosystem that empowers users to create, publish, and engage with content seamlessly.",
    highlights: [
      "Secure multi-layer authentication system with JWT-based session management and OTP email verification.",
      "Advanced rich-text editor with real-time preview and Markdown rendering.",
      "Comprehensive analytics dashboard with content metrics and engagement tracking.",
      "Multi-tiered admin panel with granular content moderation controls.",
    ],
    tech: [
      { label: "React", icon: <FaReact />, iconClass: "text-cyan-500" },
      { label: "Tailwind", icon: <SiTailwindcss />, iconClass: "text-cyan-400" },
      { label: "Node", icon: <FaNodeJs />, iconClass: "text-lime-500" },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb />, iconClass: "text-green-500" },
      { label: "Axios", icon: <SiAxios />, iconClass: "text-blue-500 bg-white" },
      { label: "Quill", icon: <GiQuill />, iconClass: "bg-white text-black rounded-full p-1" },
      { label: "Framer-Motion", icon: <SiFramer />, iconClass: "text-blue-500" },
      {
        label: "Google",
        icon: <SiGooglegemini />,
        iconClass: "bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500",
      },
      { label: "Image Kit", icon: <img src={imageKit} className="w-5 h-5" alt="" /> },
    ],
  },
  {
    title: "SP-Fitness GYM",
    onlyOnProjectsPage: true,
    url: "https://sp-fitness-world.vercel.app",
    cardClass:
      "bg-zinc-800 shadow-lg sm:shadow-xl shadow-cyan-400/50 hover:shadow-cyan-400/70",
    cardTextClass: "text-white",
    arrowClass: "text-white",
    bulletColorClass: "dark:text-cyan-400 text-cyan-800",
    imagePaddingClass: "pt-[50px] px-2.5 pb-2.5",
    cardDescription:
      "Your ultimate fitness companion offering personalized workout plans, progress tracking, and community support in one powerful platform",
    image: gymWebsite,
    imageAlt: "SP-Fitness",
    description:
      "A comprehensive gym and fitness platform designed to help members achieve their health goals. Features personalized workout routines, real-time progress tracking, class scheduling, trainer connections, and a vibrant community for motivation and accountability.",
    highlights: [
      "Personalized workout recommendations based on fitness level and goals.",
      "Real-time progress tracking with visual analytics and performance metrics.",
      "Seamless class booking and trainer scheduling with push notifications.",
    ],
    tech: [
      { label: "React", icon: <FaReact />, iconClass: "text-cyan-500" },
      { label: "Tailwind", icon: <SiTailwindcss />, iconClass: "text-cyan-400" },
      { label: "Font Awesome", icon: <FaFontAwesome />, iconClass: "text-sky-500" },
      { label: "React Bits", icon: <img src={ReactBits} className="w-5 h-5" alt="" /> },
    ],
  },
  {
    title: "AI CRM Dashboard",
    url: "https://ai-crm-dashboard-frontend-six.vercel.app",
    cardClass:
      "bg-violet-800 shadow-lg sm:shadow-xl shadow-violet-800/80 hover:shadow-white",
    cardTextClass: "text-black",
    arrowClass: "text-white",
    bulletColorClass: "text-violet-800",
    imagePaddingClass: "pt-[50px] px-2.5 pb-2.5",
    cardDescription:
      "A modern AI-powered CRM platform for lead management, visual pipeline tracking, real-time sales analytics, and smart AI insights with a clean, professional, and user-friendly design.",
    image: AICRMDashboard,
    imageAlt: "AI-CRM-Dashboard",
    description:
      "A modern AI-powered CRM dashboard designed to help sales teams track leads, manage their sales pipeline, and close more deals efficiently. It combines real-time analytics, visual pipeline tracking, and AI-driven insights in a clean and intuitive interface, making it easy to monitor revenue, conversion rate, and team performance from a single dashboard.",
    highlights: [
      "Interactive dashboard with KPIs like pipeline value, revenue won, conversion rate, and open tasks",
      "Visual analytics using Recharts — Pipeline Engagement bar chart, Revenue Goal area chart, and Leads by Source donut chart",
      "Drag-and-drop Pipeline board built with @dnd-kit to move leads across stages like New, Qualified, Proposal, Won, and Lost",
      "AI-powered features with Gemini AI for sales insights, lead summary, next-best-action suggestions, and AI email generation",
      "Complete CRM management for Leads, Contacts, Tasks, and Notes with secure JWT authentication",
    ],
    tech: [
      { label: "React", icon: <FaReact />, iconClass: "text-cyan-500" },
      { label: "Tailwind", icon: <SiTailwindcss />, iconClass: "text-cyan-400" },
      { label: "Node", icon: <FaNodeJs />, iconClass: "text-green-500" },
      { label: "Express", icon: <SiExpress /> },
      { label: "MongoDB", icon: <SiMongodb />, iconClass: "text-green-500" },
      { label: "Postman", icon: <SiPostman />, iconClass: "text-orange-500" },
      { label: "Recharts" },
      { label: "Sonner" },
      {
        label: "Gemini-AI",
        icon: <SiGooglegemini />,
        iconClass: "bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500",
      },
    ],
  },
  {
    title: "Personal Portfolio",
    url: "https://portfolio-website-lwtl.vercel.app",
    cardClass:
      "bg-zinc-900 shadow-lg sm:shadow-xl shadow-zinc-200/50 hover:shadow-zinc-200/70",
    cardTextClass: "text-white",
    arrowClass: "text-white",
    bulletColorClass: "dark:text-zinc-500 text-black",
    imagePaddingClass: "pt-[50px] px-2.5 pb-2.5",
    cardDescription:
      "A Captivating Portfolio Showcasing Innovative Web Development and UI/UX",
    image: portfolio,
    imageAlt: "Personal Portfolio",
    description:
      "A personal portfolio showcasing modern web design and user experience with sleek layouts, smooth animations, and highlights of my skills and projects.",
    highlights: [
      "Implemented efficient state management for seamless data flow across components",
      "Built with React for performance and scalability.",
      "Project showcase with detailed case studies, technologies used, and live links.",
      "Secured authentication for user account management.",
    ],
    tech: [
      { label: "React", icon: <FaReact />, iconClass: "text-cyan-500" },
      { label: "Tailwind", icon: <SiTailwindcss />, iconClass: "text-cyan-400" },
      { label: "shadcn", icon: <SiShadcnui /> },
      { label: "React Bits", icon: <img src={ReactBits} className="w-5 h-5" alt="" /> },
      { label: "React Icons", icon: <SiReact />, iconClass: "text-pink-600" },
      { label: "Lucid React", icon: <img src={lucide} className="w-7 h-7" alt="" /> },
    ],
  },
];

const Projects = ({ showAll = false }) => {
  const visibleProjects = showAll
    ? PROJECTS
    : PROJECTS.filter((project) => !project.onlyOnProjectsPage);

  return (
    <div className="pb-8 pt-20 sm:pb-12 md:pb-16 lg:pb-24 sm:px-6 md:px-10 lg:px-10">
      <p className="roboto-para flex items-center justify-center text-xs sm:text-sm md:text-base lg:text-xl text-black dark:text-gray-300 mb-2 sm:mb-3 tracking-wide font-semibold drop-shadow-[0_0_10px_rgba(147,197,253,0.5)] hover:drop-shadow-[0_0_20px_rgba(147,197,253,0.8)] transition-all duration-300">
        FEATURED CASE STUDIES
      </p>
      <h1 className="heading text-black dark:text-white text-xl sm:text-3xl md:text-3xl lg:text-5xl xl:text-6xl 2xl:text-7xl flex flex-wrap items-center justify-center pt-2 sm:pt-3 md:pt-5">
        Curated
        <span className="italic">
          <GradientText
            colors={["#ff1cf7", "#00f0ff", "#ff1cf7", "#00f0ff", "#ff1cf7"]}
            animationSpeed={3}
            showBorder={false}
            className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
          >
            Work
          </GradientText>
        </span>
      </h1>

      {visibleProjects.map((project) => (
        <div
          key={project.title}
          className="pt-8 sm:pt-12 md:pt-16 lg:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-24 flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 px-2"
        >
          <div className="p-1.5 sm:p-2 md:p-3 rounded-lg sm:rounded-2xl md:rounded-3xl lg:rounded-4xl bg-zinc-950 w-full max-w-sm md:max-w-md lg:max-w-none lg:w-auto">
            <div
              className={`${project.cardClass} rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer transition-shadow duration-300`}
            >
              <Link to={project.url} target="_blank" rel="noopener noreferrer">
                <div className="flex flex-col sm:flex-row items-center justify-between p-3 sm:p-4 md:p-6 lg:p-8">
                  <p
                    className={`text-md sm:text-sm md:text-lg lg:text-xl ${project.cardTextClass} font-semibold text-center sm:text-left max-w-xs md:max-w-sm lg:max-w-lg`}
                  >
                    {project.cardDescription}
                  </p>
                  <p
                    className={`${project.arrowClass} text-lg sm:text-xl md:text-2xl lg:text-3xl mt-2 sm:mt-0 sm:ml-3 md:ml-4 lg:ml-8`}
                  >
                    <TfiArrowCircleRight />
                  </p>
                </div>
                <div className={project.imagePaddingClass}>
                  <img
                    src={project.image}
                    className="w-full h-full object-cover rounded-lg sm:rounded-lg md:rounded-xl hover:scale-105 md:hover:scale-110 duration-500 hover:-rotate-1 md:hover:-rotate-2 lg:hover:-rotate-5 shadow-lg md:shadow-2xl transition-transform"
                    alt={project.imageAlt}
                  />
                </div>
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-auto max-w-2xl lg:max-w-xl px-2">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl heading">
              <DecryptedText
                text={project.title}
                animateOn="view"
                revealDirection="center"
              />
            </h3>
            <br />
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-black dark:text-gray-300 roboto-para leading-relaxed">
              {project.description}
            </p>
            <br />
            <ul className="space-y-1.5 sm:space-y-2 md:space-y-3 mb-4 sm:mb-6 md:mb-8 roboto-para text-xs sm:text-sm md:text-base lg:text-lg">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex gap-2 items-start">
                  <span
                    className={`${project.bulletColorClass} text-sm sm:text-base md:text-lg mt-0.5 flex-shrink-0`}
                  >
                    ✦
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-3 mt-3 md:mt-6">
              {project.tech.map((t) => (
                <p
                  key={t.label}
                  className="flex text-white items-center justify-center gap-1 text-xs sm:text-md md:text-lg font-semibold border border-gray-600 bg-gray-950 px-2 sm:px-2.5 md:px-3 py-1 sm:py-1.5 md:py-2 rounded-lg"
                >
                  {t.icon && (
                    <span className={`${t.iconClass || ""} text-xs md:text-lg`}>
                      {t.icon}
                    </span>
                  )}
                  {t.label}
                </p>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Curved Loop Marquee */}
      <div className="pt-24 pb-24">
        <CurvedLoop
          marqueeText="DYNAMIC ✦ SCALABLE ✦ SEARCH ✦ OPTIMIZED ✦ INTERACTIVE ✦ SECURE ✦ RELIABLE ✦ ENGAGING ✦ ACCESSIBLE ✦ RESPONSIVE ✦"
          speed={3}
          interactive={true}
        />
      </div>
    </div>
  );
};

export default Projects;
