"use client";
import { motion } from "framer-motion";
import { Search, Network, Quote, Cpu, Shield, FileDown } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    { icon: Search, title: "Live Web Search", desc: "Search trusted sources in real time to gather the most up-to-date context." },
    { icon: Network, title: "Multi-Agent System", desc: "Planner, Researcher, and Writer agents collaborate to synthesize information." },
    { icon: Quote, title: "Citation Engine", desc: "Every statement is strictly backed by indexed sources for full traceability." },
    { icon: Cpu, title: "MCP Integration", desc: "Seamless tool interoperability using the Model Context Protocol." },
    { icon: Shield, title: "Sandbox Execution", desc: "Securely execute code and validate data structures within a managed environment." },
    { icon: FileDown, title: "PDF Export", desc: "Download beautifully structured reports ready for distribution and presentation." }
  ];

  return (
    <section id="features" className="w-full py-24 px-4 bg-slate-50 dark:bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Enterprise-Grade Architecture</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Built from the ground up to handle complex reasoning tasks with verifiable accuracy.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none hover:border-blue-500/30 dark:hover:bg-white/10 transition-colors group cursor-default"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}