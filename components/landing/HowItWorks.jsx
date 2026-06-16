"use client";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    { step: "01", title: "Ask a Question", desc: "Provide a prompt or topic." },
    { step: "02", title: "Search the Web", desc: "Agents gather raw data." },
    { step: "03", title: "Analyze Sources", desc: "Filtering noise from signal." },
    { step: "04", title: "Generate Report", desc: "Drafting with citations." },
    { step: "05", title: "Export & Share", desc: "Download the final asset." }
  ];

  return (
    <section className="w-full py-24 px-4 bg-slate-100/50 dark:bg-white/[0.02] border-y border-slate-200 dark:border-white/5">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">How It Works</h2>
        
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-8 max-w-5xl mx-auto">
          <div className="hidden md:block absolute top-6 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent -z-10" />
          
          {steps.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-row md:flex-col items-center gap-4 md:gap-6 w-full md:w-48 text-left md:text-center"
            >
              <div className="w-12 h-12 rounded-full bg-white dark:bg-[#0A0A0A] border border-blue-200 dark:border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.1)] dark:shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                {item.step}
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}