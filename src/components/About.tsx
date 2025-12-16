import React from "react";
import { motion } from "framer-motion"

const About = () => {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    className="text-4xl font-bold mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                >
                    About Me
                </motion.h2>
                <motion.p className="text-gray-700 text-lg leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Front-End and Mobile Developer with 8+ years of experience building high-quality web
                    and mobile applications for startups, product studios, and international companies.
                    Specialized in React, React Native, Tailwind CSS, TypeScript, and modern UI engineering.

                    <br /><br />

                    Strong background in full-stack development with Node.js, AWS, and cloud deployment.
                    Experienced with AI-powered features such as chat systems, auto-tagging, recommendation
                    engines, autocomplete UX, and custom data pipelines.

                    <br /><br />

                    Passionate about clean architecture, performance optimization, and delivering polished,
                    user-centered interfaces. I enjoy mentoring teams, designing scalable systems, and creating
                    high-quality digital experiences.

                </motion.p>
            </div>

        </section>
    )
}

export default About;
