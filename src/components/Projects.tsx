import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered E-Commerce Platform",
      description:
        "Full-featured e-commerce platform built with Next.js + TypeScript. Integrated AI-driven recommendations, auto-tagging, and product chat assistant using OpenAI.",
      tech: ["Next.js", "TypeScript", "Tailwind", "OpenAI API", "Node.js"],
      link: "#",
      github: "#",
    },
    {
      title: "Fintech Mobile App",
      description:
        "React Native app with secure authentication, transaction analytics, and personalized insights. Optimized for both iOS & Android using Expo.",
      tech: ["React Native", "Expo", "Zustand", "TypeScript"],
      link: "#",
    },
    {
      title: "Travel Planner AI",
      description:
        "Web app that generates AI itineraries, route optimization, and recommended trips based on user preferences.",
      tech: ["React", "TypeScript", "Tailwind", "Google Cloud AI"],
      github: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
