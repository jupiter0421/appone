import React from "react";
import { motion } from "framer-motion";

const Timeline = () => {
  const experience = [
    {
      company: "QuantumApps",
      role: "Senior Front-End Developer",
      period: "Jul 2023 – Present",
      items: [
        "Leading front-end development across web and mobile projects.",
        "Architecting Next.js + TypeScript web apps.",
        "Implementing AI features (chat, auto-tagging, personalization).",
        "Mentoring junior devs and reviewing pull requests.",
        "Building scalable component libraries & design systems.",
        "Ensuring accessibility, SEO, and performance optimization.",
      ],
    },
    {
      company: "NovaByte Solutions",
      role: "Mid-Level Front-End Developer",
      period: "Mar 2021 – Jun 2023",
      items: [
        "Developed React + TypeScript + Next.js applications.",
        "Created SEO-optimized SSR pages.",
        "Worked on internal mobile tools using React Native.",
        "Built AI-driven components (autocomplete, recommendations).",
        "Improved design systems and UI consistency.",
        "Optimized performance and accessibility.",
      ],
    },
    {
      company: "PixelWave Studio",
      role: "Front-End Developer",
      period: "Oct 2019 – Feb 2021",
      items: [
        "Built responsive interfaces with React & modern JavaScript.",
        "Converted Figma designs into pixel-perfect components.",
        "Improved cross-browser compatibility and accessibility.",
        "Implemented reusable UI components.",
        "Integrated lightweight AI features (smart search).",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12">Work Experience</h2>

      <div className="max-w-4xl mx-auto">
        {experience.map((exp, index) => (
          <motion.div
            key={exp.company}
            className="border-l-4 border-blue-500 pl-6 mb-12"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h3 className="text-2xl font-semibold">{exp.role}</h3>
            <p className="text-blue-600 font-medium">{exp.company}</p>
            <p className="text-gray-500 mb-4">{exp.period}</p>

            <ul className="list-disc ml-4 space-y-2 text-gray-700">
              {exp.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
