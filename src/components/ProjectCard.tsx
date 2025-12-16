import React from "react";
import { motion } from "framer-motion";

interface ProjectProps {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  image?: string;
}

const ProjectCard: React.FC<ProjectProps> = ({ title, description, tech, link, github, image }) => {
  return (
    <motion.div
      className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition"
      whileHover={{ scale: 1.02 }}
    >
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      )}

      <div className="p-6 space-y-3">
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="text-gray-600">{description}</p>

        <div className="flex flex-wrap gap-2 pt-2">
          {tech.map((t) => (
            <span key={t} className="px-3 py-1 text-sm bg-gray-100 rounded-full">
              {t}
            </span>
          ))}
        </div>

        <div className="flex space-x-4 pt-3">
          {link && (
            <a href={link} target="_blank" className="text-blue-600 hover:underline">
              Live Demo
            </a>
          )}
          {github && (
            <a href={github} target="_blank" className="text-gray-700 hover:underline">
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
