"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="w-full py-32 px-4 relative overflow-hidden bg-slate-50 dark:bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-blue-100/50 dark:bg-blue-900/10 blur-[120px] -z-10" />
      <div className="container mx-auto max-w-4xl text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Ready to automate research?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto"
        >
          Start generating AI-powered research reports today. Stop searching, start understanding.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/app" className="inline-flex items-center gap-2 bg-blue-600 dark:bg-white text-white dark:text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-blue-700 dark:hover:bg-slate-200 transition-all hover:scale-105 active:scale-95 shadow-lg">
            Start Research
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}