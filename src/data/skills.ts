// import { ReactNode } from "react";
import { IconType } from "react-icons";
 import { FaReact, FaNodeJs, FaPython } from "react-icons/fa";
 import { SiTailwindcss, SiTypescript, SiNextdotjs } from "react-icons/si";

export type Skill = {
    name: string;
    icon: IconType;
    className: string;
}

export const skills: Skill[] = [
  { name: "React", icon: FaReact, className:"text-blue-500" },
  { name: "Next.js", icon: SiNextdotjs, className: "text-black" },
  { name: "TypeScript", icon: SiTypescript, className: "text-blue-700" },
  { name: "Tailwind CSS", icon: SiTailwindcss, className: "text-teal-400" },
  { name: "Node.js", icon: FaNodeJs, className: "text-green-500" },
  { name: "Python", icon: FaPython, className: "text-yellow-500" },
] 
