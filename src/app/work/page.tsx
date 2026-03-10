"use client";

import { motion } from "framer-motion";

export default function Work() {
  const projects = [
    { title: "Project Revival AI", category: "AI / Full Stack (Python, React)", year: "2025" },
    { title: "AI Career Guidance System", category: "Web App (JS, Firebase)", year: "2024" },
    { title: "ShadowFox Core", category: "Python Development", year: "2025" },
  ];

  return (
    <main className="w-full min-h-screen pt-40 px-6 md:px-10 pb-32">
      <div className="container mx-auto flex flex-col gap-20 relative">
        <div className="flex justify-between items-end border-b border-foreground/20 pb-10">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="text-6xl md:text-9xl font-medium tracking-tighter"
          >
            Work
          </motion.h1>
        </div>

        <div className="flex flex-col relative w-full">
          {projects.map((proj, i) => (
            <div
              key={i}
              className="group border-b border-foreground/20 py-12 flex flex-col md:flex-row justify-between md:items-center cursor-pointer hover:opacity-50 transition-opacity duration-300"
            >
              <h2 className="text-4xl md:text-7xl font-medium tracking-tighter group-hover:-translate-x-4 transition-transform duration-500 ease-out">
                {proj.title}
              </h2>
              <div className="flex gap-10 items-center mt-4 md:mt-0 opacity-70 group-hover:translate-x-4 transition-transform duration-500 ease-out font-light">
                <p className="text-lg md:text-xl">{proj.category}</p>
                <p className="text-sm md:text-lg">{proj.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
