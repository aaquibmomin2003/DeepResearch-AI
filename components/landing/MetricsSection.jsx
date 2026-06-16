"use client";
import { motion } from "framer-motion";

export default function MetricsSection() {
  return (
    <section className="w-full py-16 border-b border-slate-200 dark:border-white/5 bg-white dark:bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-200 dark:divide-white/5">
          {[
            { label: "Faster Research", value: "10x" },
            { label: "Sources Analyzed", value: "50+" },
            { label: "Citation Accuracy", value: "100%" },
            { label: "Report Generation", value: "<30s" }
          ].map((metric, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-b from-slate-900 to-slate-500 dark:from-white dark:to-white/50 bg-clip-text text-transparent mb-2">
                {metric.value}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}