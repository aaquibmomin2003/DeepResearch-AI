"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, CheckCircle2, Hourglass } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function HeroSection() {
  return (
    <section className="relative w-full pt-32 pb-20 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 dark:from-blue-900/20 via-slate-50 dark:via-[#0A0A0A] to-slate-50 dark:to-[#0A0A0A] -z-10" />
      
      <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-start gap-6">
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-white/5 border border-blue-100 dark:border-white/10 text-xs font-medium text-blue-600 dark:text-blue-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Production AI SaaS Framework v1.0
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
            Autonomous Research <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Powered by AI
            </span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Search the web, analyze sources, and generate citation-backed reports in seconds. Experience the next generation of autonomous intelligence.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-4">
            <Link href="/app" className="group flex items-center gap-2 bg-blue-600 dark:bg-white text-white dark:text-black px-6 py-3 rounded-full font-medium hover:bg-blue-700 dark:hover:bg-slate-200 transition-all shadow-md">
              Start Research
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="flex items-center gap-2 px-6 py-3 rounded-full font-medium bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all text-slate-700 dark:text-white">
              <PlayCircle className="w-5 h-5" />
              Watch Demo
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full aspect-square md:aspect-video lg:aspect-square max-w-lg mx-auto rounded-2xl bg-gradient-to-b from-slate-200 dark:from-white/10 to-slate-100 dark:to-white/5 p-[1px]"
        >
          <div className="absolute inset-0 bg-blue-500/10 blur-[100px] -z-10" />
          <div className="w-full h-full rounded-2xl bg-white dark:bg-[#0A0A0A] p-6 flex flex-col gap-4 border border-slate-100 dark:border-white/10 overflow-hidden relative shadow-2xl">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <div className="ml-4 text-xs text-slate-500 font-mono">/app/workspace</div>
            </div>
            <div className="flex-1 flex flex-col gap-4 font-mono text-sm mt-4">
              <div className="text-slate-600 dark:text-slate-300">Agent initialized. Received query: "Latest advancements in solid-state batteries"</div>
              <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> <span>Planning research strategy...</span>
              </div>
              <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> <span>Searching Web (24 sources found)...</span>
              </div>
              <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400 animate-pulse">
                <Hourglass className="w-4 h-4" /> <span>Reading & Analyzing Sources...</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500">
                <Hourglass className="w-4 h-4" /> <span>Writing final report...</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}