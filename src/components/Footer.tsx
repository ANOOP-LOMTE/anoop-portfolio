"use client";

import Magnetic from "./Magnetic";
import { MoveUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full min-h-[500px] bg-[#141516] text-white flex flex-col justify-end pt-20 overflow-hidden rounded-t-[40px] mt-20">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" />
      
      <div className="container mx-auto px-6 md:px-10 pb-10 flex flex-col h-full justify-between z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full pb-20 border-b border-white/20 mb-10 gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="text-6xl md:text-8xl font-light tracking-tighter w-full max-w-[800px]">
              Let's work together
            </h2>
          </div>
          <Magnetic>
            <a
              href="mailto:connectanoop02@gmail.com"
              className="w-[150px] h-[150px] bg-white text-black rounded-full flex items-center justify-center text-lg font-medium hover:scale-105 transition-transform duration-300"
            >
              Get in touch
            </a>
          </Magnetic>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/50">
          <div className="flex gap-4">
            <a href="mailto:connectanoop02@gmail.com" className="hover:text-white transition-colors">connectanoop02@gmail.com</a>
            <span className="hover:text-white transition-colors cursor-default">Hyderabad, India</span>
          </div>
          <div className="flex gap-6">
            <Magnetic><a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">LinkedIn <MoveUpRight size={14} /></a></Magnetic>
            <Magnetic><a href="https://github.com/ANOOP-LOMTE" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">GitHub <MoveUpRight size={14} /></a></Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
