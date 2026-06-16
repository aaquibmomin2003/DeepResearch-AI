"use client";
import { motion } from "framer-motion";

export default function TechStack() {
  const techs = [
    "Next.js 15", "FastAPI", "LangGraph", "PostgreSQL", "OpenAI", 
    "Docker", "Tavily", "TailwindCSS", "Zustand", "React Query"
  ];

  return (
    <section className="w-full py-16 px-4 border-t border-slate-200 dark:border-white/5">
      <div className="container mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">Built With Modern Tools</p>
        <div className="flex flex-wrap justify-center gap-3">
          {techs.map((tech, i) => (
            <motion.span 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 hover:text-black dark:hover:text-white transition-colors cursor-default shadow-sm dark:shadow-none"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}