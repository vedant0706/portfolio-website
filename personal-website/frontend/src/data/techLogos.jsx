import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFramer,
  SiNpm,
  SiPostman,
  SiFigma,
} from "react-icons/si";

const TECH_STACK = [
  { Icon: SiJavascript, title: "JavaScript", bg: "bg-[#F7DF1E] text-black" },
  { Icon: SiReact, title: "React", bg: "bg-[#61DAFB] text-black" },
  { Icon: SiTailwindcss, title: "Tailwind CSS", bg: "bg-[#06B6D4] text-white" },
  { Icon: SiNodedotjs, title: "Node.js", bg: "bg-[#339933] text-white" },
  { Icon: SiExpress, title: "Express.js", bg: "bg-[#000000] text-white" },
  { Icon: SiMysql, title: "MySQL", bg: "bg-[#4479A1] text-white" },
  { Icon: SiMongodb, title: "MongoDB", bg: "bg-[#47A248] text-white" },
  { Icon: SiGit, title: "Git", bg: "bg-[#F05032] text-white" },
  { Icon: SiGithub, title: "GitHub", bg: "bg-[#181717] text-white" },
  {
    Icon: SiFigma,
    title: "Figma",
    bg: "bg-gradient-to-r from-[#F24E1E] via-[#A259FF] to-[#1ABCFE] text-white",
  },
  { Icon: SiFramer, title: "Framer-Motion", bg: "bg-[#0055FF] text-white" },
  { Icon: SiNpm, title: "NPM", bg: "bg-[#CB3837] text-white" },
  { Icon: SiPostman, title: "Postman", bg: "bg-[#FF6C37] text-white" },
];

export function getTechLogos(iconClassName = "w-5 h-5 sm:w-8 sm:h-8 md:w-12 md:h-12") {
  return TECH_STACK.map((item) => {
    const IconComponent = item.Icon;
    return {
      node: (
        <span className={`${item.bg} p-2 sm:p-3 md:p-4 rounded`} title={item.title}>
          <IconComponent className={iconClassName} />
        </span>
      ),
      title: item.title,
    };
  });
}
