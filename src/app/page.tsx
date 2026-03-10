"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { MoveDownRight, ArrowUpRight, Languages } from "lucide-react";
import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import Marquee from "@/components/Marquee";

export default function Home() {
  const greetings = [
    { text: "Hello", lang: "English" },
    { text: "नमस्ते", lang: "Hindi" },
    { text: "வணக்கம்", lang: "Tamil" },
    { text: "నమస్కారం", lang: "Telugu" },
    { text: "ಸ್ವಾಗತ", lang: "Kannada" },
    { text: "Hola", lang: "Spanish" }
  ];

  const [currentGreeting, setCurrentGreeting] = useState(0);

  const quotes = [
    { native: "I write code so that one day, my code can write itself and I can finally take a nap.", english: "I write code so that one day, my code can write itself and I can finally take a nap.", lang: "English" },
    { native: "मेरा कोड काम कर रहा है, मुझे नहीं पता क्यों। मेरा कोड काम नहीं कर रहा है, मुझे नहीं पता क्यों।", english: "My code works, I don't know why. My code doesn't work, I don't know why.", lang: "Hindi" },
    { native: "Hay 10 tipos de personas en el mundo: los que entienden binario y los que no.", english: "There are 10 types of people in the world: those who understand binary, and those who don't.", lang: "Spanish" },
    { native: "C'est pas un bug, c'est une fonctionnalité non documentée.", english: "It's not a bug. It's an undocumented feature.", lang: "French" },
    { native: "Un développeur est un organisme qui transforme le café en code.", english: "A developer is an organism that turns coffee into code.", lang: "French" },
    { native: "ฉันไม่ได้ขี้เกียจ ฉันแค่กำลังโหลด", english: "I'm not lazy, I'm just buffering.", lang: "Thai" },
    { native: "O melhor de um booleano é que, mesmo se você estiver errado, estará apenas um bit fora.", english: "The best thing about a boolean is even if you are wrong, you are only off by a bit.", lang: "Portuguese" },
    { native: "ハードウェアとは、蹴ることができるコンピュータの部分である。", english: "Hardware is the part of a computer that you can kick.", lang: "Japanese" },
    { native: "En SQL-fråga går in på en bar, går fram till två bord och frågar... 'Får jag joina er?'", english: "A SQL query goes into a bar, walks up to two tables and asks... 'Can I join you?'", lang: "Swedish" }
  ];

  const [randomQuote, setRandomQuote] = useState<{native: string, english: string, lang: string} | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);

  useEffect(() => {
    setRandomQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGreeting((prev) => (prev + 1) % greetings.length);
    }, 2000); // Change greeting every 2 seconds

    return () => clearInterval(interval);
  }, [greetings.length]);

  return (
    <main className="w-full min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-end pb-20 px-6 md:px-10 pt-40">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 w-full">
          <div className="flex flex-col flex-1">
            <div className="flex flex-col">
              <motion.div
                key={currentGreeting}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-4xl md:text-6xl font-light text-foreground/50 mb-4"
              >
                {greetings[currentGreeting].text} <span className="text-xl md:text-2xl opacity-50 ml-2">({greetings[currentGreeting].lang})</span>
              </motion.div>
              <motion.h1
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                className="text-6xl md:text-[10vw] font-medium leading-[0.85] tracking-tighter"
              >
                Software
                <br />
                Engineer
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col gap-4 text-lg md:text-xl max-w-[350px] md:pb-8"
          >
            <MoveDownRight size={32} strokeWidth={1} />
            <p>
              Hi, I'm Anoop. A software engineer and AI/ML student passionate about creating scalable tools and beautiful digital experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Ribbon */}
      <section className="w-full border-y border-foreground/20 py-8 overflow-hidden bg-background">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="container mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-center items-center gap-6 text-foreground/50 tracking-widest text-sm font-medium"
        >
          <span className="text-center italic overflow-hidden pr-2">
            {randomQuote ? `"${showTranslation ? randomQuote.english : randomQuote.native}"` : ""}
          </span>
          {randomQuote && randomQuote.lang !== "English" && (
            <button 
              onClick={() => setShowTranslation(!showTranslation)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/20 hover:bg-foreground hover:text-background transition-colors flex-shrink-0 cursor-pointer"
            >
              <Languages size={16} />
              <span className="text-xs uppercase whitespace-nowrap">{showTranslation ? "Show Original" : `Translate from ${randomQuote.lang}`}</span>
            </button>
          )}
        </motion.div>
      </section>

      {/* About Preview Section */}
      <section className="py-32 px-6 md:px-10 bg-[#141516] text-white rounded-[40px] md:mx-4 my-10 relative z-10">
        <div className="container mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-3/5 text-3xl md:text-5xl leading-tight font-light">
            <p className="indent-20 md:indent-[150px]">
              Fusing logic with creativity to build tools that matter. Operating at the intersection of artificial intelligence and interactive digital design.
            </p>
          </div>
          <div className="lg:w-2/5 flex flex-col items-start gap-10 lg:pl-10">
            <p className="text-lg md:text-xl text-white/70 max-w-[400px]">
              The combination of my passion for machine learning, code, and interaction positions me in a unique place in the web development world.
            </p>
            <Magnetic>
              <Link
                href="/about"
                className="w-40 h-40 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition-colors duration-500 text-lg"
              >
                About me
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-32 px-6 md:px-10 bg-background text-foreground relative z-10">
        <div className="container mx-auto">
          <div className="flex justify-between items-end border-b border-foreground/20 pb-10 mb-10">
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter">Education</h2>
            <div className="hidden md:flex items-center gap-3 bg-foreground text-background px-6 py-2 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-sm font-medium uppercase tracking-widest">Open for Internships</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-10 lg:w-3/4 ml-auto">
            <div className="group border-b border-foreground/20 pb-10 flex flex-col md:flex-row gap-6 justify-between">
              <div className="flex flex-col gap-2">
                <h3 className="text-3xl md:text-5xl font-medium tracking-tighter group-hover:translate-x-4 transition-transform duration-500">B.Tech in Computer Science</h3>
                <p className="text-xl font-light text-foreground/70">Specialization in AI & Machine Learning (AIML)</p>
              </div>
              <div className="flex flex-col md:items-end md:text-right gap-2">
                <span className="text-lg font-medium">Expected 2027</span>
                <div className="md:hidden flex items-center justify-start gap-2 text-foreground/70 mt-4">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm uppercase tracking-wider font-medium">Open for Interns</span>
                </div>
              </div>
            </div>
            
            <div className="group border-b border-foreground/20 pb-10 flex flex-col md:flex-row gap-6 justify-between">
              <div className="flex flex-col gap-2">
                <h3 className="text-3xl md:text-5xl font-medium tracking-tighter group-hover:translate-x-4 transition-transform duration-500">Related Coursework</h3>
              </div>
              <div className="flex flex-wrap md:justify-end gap-2 md:w-1/2">
                {["Data Structures", "Algorithms", "Deep Learning", "Database Management", "Web Technologies", "Operating Systems"].map((course, idx) => (
                  <span key={idx} className="px-4 py-2 border border-foreground/20 rounded-full text-sm hover:bg-foreground hover:text-background transition-colors cursor-default">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section className="py-20 px-6 md:px-10 bg-[#141516] text-white rounded-[40px] md:mx-4 my-10 relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col gap-4">
          <h2 className="text-4xl md:text-6xl font-light tracking-tighter">My Résumé</h2>
          <p className="text-lg text-white/70 max-w-xl font-light">
            A comprehensive look at my academic background, technical skills, core certifications, and the full scope of my projects.
          </p>
        </div>
        <Magnetic>
          <a
            href="/Anoop_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-40 h-40 rounded-full border border-white/30 flex flex-col items-center justify-center gap-2 hover:bg-white hover:text-black transition-colors duration-500 text-lg group cursor-pointer"
          >
            <span>Download</span>
            <ArrowUpRight size={24} strokeWidth={1.5} className="group-hover:rotate-45 transition-transform duration-300" />
          </a>
        </Magnetic>
      </section>

      {/* Infinite Marquee */}
      <div className="my-20">
        <Marquee text="Available for freelance • Creative Development • AI Integration" />
      </div>

      {/* Recent Work Preview */}
      <section className="py-20 px-6 md:px-10 bg-background text-foreground relative z-10">
        <div className="container mx-auto">
          <div className="flex justify-between items-end border-b border-foreground/20 pb-10 mb-10">
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter">Recent Work</h2>
            <Link href="/work" className="text-lg border-b border-foreground pb-1 hover:opacity-50 transition-opacity">
              More work
            </Link>
          </div>

          <div className="flex flex-col">
            {[
              { title: "Project Revival AI", category: "AI / Full Stack" },
              { title: "Career Guidance System", category: "Web App / Firebase" },
              { title: "ShadowFox", category: "Python Development" },
            ].map((project, i) => (
              <Link 
                href="/work" 
                key={i} 
                className="group relative border-b border-foreground/20 py-10 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:bg-foreground/5 px-4 -mx-4 transition-colors duration-300 rounded-lg cursor-pointer"
              >
                <div className="overflow-hidden">
                  <h3 className="text-4xl md:text-6xl font-medium tracking-tighter group-hover:translate-x-4 transition-transform duration-500 ease-out">
                    {project.title}
                  </h3>
                </div>
                <div className="flex items-center gap-10">
                  <p className="text-lg md:text-xl opacity-70 group-hover:-translate-x-4 transition-transform duration-500 ease-out">
                    {project.category}
                  </p>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-50 group-hover:scale-100 hidden md:block bg-foreground text-background p-4 rounded-full">
                    <ArrowUpRight size={24} strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
