"use client";

import { motion } from "framer-motion";

export default function About() {
  const skills = [
    "Python", "React", "Next.js", "Machine Learning",
    "TensorFlow", "PyTorch", "Docker", "Kubernetes",
    "Node.js", "PostgreSQL", "Tailwind CSS",
    "TypeScript", "Framer Motion", "GSAP", "Git"
  ];

  return (
    <main className="w-full min-h-screen pt-40 px-6 md:px-10 pb-32">
      <div className="container mx-auto flex flex-col gap-20">
        
        <div className="flex justify-between items-end border-b border-foreground/20 pb-10">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="text-6xl md:text-9xl font-medium tracking-tighter"
          >
            About Me
          </motion.h1>
        </div>

        <div className="flex flex-col md:flex-row gap-20 w-full relative">
          <div className="md:w-1/2 flex flex-col gap-10 lg:pr-20">
            <h2 className="text-3xl md:text-5xl font-light leading-tight">
              I'm Anoop, an engineering student merging AI mechanics with sleek frontend aesthetics.
            </h2>
            <p className="text-xl text-foreground/70 leading-relaxed font-light">
              Currently studying Computer Science with a specialization in Machine Learning, 
              I find joy in bridging the gap between heavy computational logic and lightweight, fluid user interfaces. 
              My approach focuses on building robust systems that feel effortless to interact with.
            </p>
            <p className="text-xl text-foreground/70 leading-relaxed font-light">
              When I'm not writing neural networks or optimizing React renders, you can find me exploring new deep learning papers, contributing to open source, or refining my UI/UX design skills.
            </p>
          </div>

          <div className="md:w-1/2 flex items-center justify-center">
            <motion.div 
              className="relative w-full max-w-[400px] aspect-square rounded-full border border-foreground/10 flex items-center justify-center overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Rotating inner grid/sphere simulation */}
              <motion.div 
                className="absolute inset-4 rounded-full border border-foreground/5"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-8 rounded-full border border-foreground/10 border-dashed"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-16 rounded-full border border-foreground/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Core center dot */}
              <div className="w-4 h-4 rounded-full bg-foreground group-hover:scale-150 transition-transform duration-500 shadow-[0_0_30px_10px_rgba(0,0,0,0.1)] dark:shadow-[0_0_30px_10px_rgba(255,255,255,0.1)]" />

              {/* Decorative crosshairs */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-foreground/5" />
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-foreground/5" />
              
              <div className="absolute bottom-10 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-xs uppercase tracking-[0.3em] font-medium text-foreground/50">Neural Core Active</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="pt-20 border-t border-foreground/20">
          <h2 className="text-4xl md:text-6xl font-light mb-10 tracking-tight">Tech Stack & Tooling</h2>
          <div className="flex flex-wrap gap-4 max-w-[900px]">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.76, 0, 0.24, 1] }}
                className="px-6 py-4 rounded-full border border-foreground/20 text-lg hover:bg-foreground hover:text-background transition-colors duration-300 cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="pt-20 border-t border-foreground/20">
          <h2 className="text-4xl md:text-6xl font-light mb-10 tracking-tight">Certifications & Achievements</h2>
          <div className="flex flex-col gap-6 lg:w-3/4">
            {[
              { title: "AWS Cloud Technical Essentials", issuer: "Amazon Web Services", date: "2024" },
              { title: "Azure AI Fundamentals", issuer: "Microsoft Azure", date: "2024" },
            ].map((cert, i) => (
              <div 
                key={i}
                className="group border-b border-foreground/10 pb-6 flex flex-col md:flex-row justify-between md:items-end hover:bg-foreground/5 -mx-4 px-4 transition-colors rounded-lg cursor-default"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight group-hover:translate-x-2 transition-transform duration-300">{cert.title}</h3>
                </div>
                <div className="flex items-center gap-4 mt-2 md:mt-0 text-foreground/60 font-medium tracking-wider text-sm uppercase group-hover:-translate-x-2 transition-transform duration-300">
                  <span>{cert.date}</span>
                  <span className="w-1 h-1 rounded-full bg-foreground/20" />
                  <span>{cert.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
