"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Web3Forms API Request (Requires Access Key)
    data.access_key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatus("idle"), 5000); // Reset after 5s
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <main className="w-full min-h-screen pt-40 px-6 md:px-10 pb-32">
      <div className="container mx-auto flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/2">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="text-6xl md:text-9xl font-medium tracking-tighter mb-20 leading-[0.85]"
          >
            Let's start <br/>a project
          </motion.h1>

          <div className="flex flex-col gap-4 text-xl font-light border-t border-foreground/20 pt-10">
            <p className="text-foreground/50 mb-4 text-sm uppercase tracking-widest">Contact Details</p>
            <Magnetic><a href="mailto:connectanoop02@gmail.com" className="hover:opacity-50 transition-opacity max-w-max">connectanoop02@gmail.com</a></Magnetic>
            <p className="max-w-max cursor-default">Hyderabad, India</p>
          </div>
          
          <div className="flex flex-col gap-4 text-xl font-light border-t border-foreground/20 pt-10 mt-10">
            <p className="text-foreground/50 mb-4 text-sm uppercase tracking-widest">Socials</p>
            <div className="flex gap-6">
              <Magnetic><a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity">LinkedIn</a></Magnetic>
              <Magnetic><a href="https://github.com/ANOOP-LOMTE" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity">GitHub</a></Magnetic>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 mt-10 lg:mt-0">
           <form onSubmit={handleSubmit} className="flex flex-col gap-10 lg:pl-20">
             <div className="flex items-center gap-6 border-b border-foreground/30 relative py-6">
               <span className="text-foreground/50 text-xl w-6">01</span>
               <input type="text" name="name" required placeholder="What's your name?" className="w-full bg-transparent text-2xl outline-none font-light placeholder:text-foreground/30" />
             </div>
             <div className="flex items-center gap-6 border-b border-foreground/30 relative py-6">
               <span className="text-foreground/50 text-xl w-6">02</span>
               <input type="email" name="email" required placeholder="What's your email?" className="w-full bg-transparent text-2xl outline-none font-light placeholder:text-foreground/30" />
             </div>
             <div className="flex items-center gap-6 border-b border-foreground/30 relative py-6">
               <span className="text-foreground/50 text-xl w-6">03</span>
               <input type="text" name="organization" placeholder="What's the name of your organization?" className="w-full bg-transparent text-2xl outline-none font-light placeholder:text-foreground/30" />
             </div>
             <div className="flex items-start gap-6 border-b border-foreground/30 relative py-6">
               <span className="text-foreground/50 text-xl w-6">04</span>
               <textarea name="message" required placeholder="Hello Anoop, can you help me with..." className="w-full bg-transparent text-2xl outline-none font-light placeholder:text-foreground/30 resize-none h-32" />
             </div>
             
             <button 
                type="submit" 
                disabled={status === "loading" || status === "success"}
                className="w-[180px] h-[180px] bg-foreground text-background rounded-full flex items-center justify-center text-xl font-medium hover:scale-105 transition-transform duration-300 self-end mt-10 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
             >
               <span className="relative z-10 group-hover:-translate-y-full transition-transform duration-500 block">
                 {status === "idle" && "Send it"}
                 {status === "loading" && "Sending..."}
                 {status === "success" && "Sent!"}
                 {status === "error" && "Error!"}
               </span>
               <span className="absolute top-full left-0 w-full h-full flex items-center justify-center group-hover:-translate-y-full transition-transform duration-500 z-10">
                 {status === "idle" && "Send it"}
                 {status === "loading" && "Sending..."}
                 {status === "success" && "Sent!"}
                 {status === "error" && "Error!"}
               </span>
             </button>
             
             {status === "success" && (
                <p className="text-green-500 text-right mt-4">Your message was sent successfully!</p>
             )}
             {status === "error" && (
                <p className="text-red-500 text-right mt-4">Something went wrong. Please try again or email directly.</p>
             )}
           </form>
        </div>
      </div>
    </main>
  );
}
