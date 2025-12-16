import React from "react";
import { motion } from "framer-motion";
import { skills } from "../data/skills";

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-white">
            <h2 className="text-4xl font-bold text-center mb-10">Skills</h2>
            <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                        <motion.div
                            key={skill.name}
                            className="p-4 bg-gray-50 rounded shadow text-center"
                            whileHover={{ scale: 1.05 }}
                        >
                            <Icon className={skill.className} />
                            <p className="font-semibold">{skill.name}</p>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    );
};

export default Skills;
