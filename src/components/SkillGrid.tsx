// src/components/SkillGrid.tsx
import { motion } from "framer-motion";
import { skills } from "../data/skills";

export default function SkillGrid() {
  return (
    <div className="w-full py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Skills</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: 1.08 }}
            className="flex flex-col items-center justify-center p-5 rounded-2xl shadow hover:shadow-lg
                       bg-white dark:bg-neutral-900 transition-all"
          >
            <div className="text-4xl mb-3">{skill.className}</div>
            <p className="font-medium">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
