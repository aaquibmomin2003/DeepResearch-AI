"use client";
import { motion } from "framer-motion";
import { Search, CheckCircle2, Hourglass } from "lucide-react";

export default function WorkspacePreview() {
  const sources = [
    { name: "OpenAI Docs", url: "platform.openai.com" },
    { name: "Anthropic MCP", url: "anthropic.com" },
    { name: "LangGraph Docs", url: "langchain.com" }
  ];

  return (
    <section className="w-full py-24 px-4 bg-slate-50 dark:bg-[#0A0A0A]">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Inside the Workspace</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">An intuitive environment for real-time autonomous research.</p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] shadow-xl dark:shadow-2xl overflow-hidden"
        >
          <div className="h-14 border-b border-slate-200 dark:border-white/10 flex items-center px-6 gap-4 bg-slate-50 dark:bg-white/[0.02]">
            <div className="flex-1 max-w-md bg-white dark:bg-white/5 rounded-md px-3 py-1.5 text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none">
              <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              Explain Model Context Protocol
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 min-h-[400px]">
            <div className="border-r border-slate-200 dark:border-white/10 p-6 flex flex-col gap-6 bg-slate-50/50 dark:bg-white/[0.01]">
              <div>
                <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Task Progress</h5>
                <div className="space-y-3 text-sm font-medium">
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-4 h-4" /> Planning</div>
                  <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-4 h-4" /> Searching</div>
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 animate-pulse"><Hourglass className="w-4 h-4" /> Reading Sources</div>
                  <div className="flex items-center gap-2 text-slate-400 dark:text-slate-600"><Hourglass className="w-4 h-4" /> Writing Report</div>
                </div>
              </div>
              <div>
                <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Sources (3)</h5>
                <div className="space-y-3">
                  {sources.map((source, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + (idx * 0.15) }}
                      whileHover={{ scale: 1.02, x: 2 }}
                      className="p-3 bg-white dark:bg-white/5 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none flex flex-col cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{source.name}</span>
                      <span className="text-xs text-slate-500 truncate">{source.url}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2 p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full border-2 border-blue-500 border-t-transparent animate-spin mb-4" />
              <p className="text-slate-600 dark:text-slate-400 font-medium">Synthesizing information from 3 sources...</p>
              <p className="text-sm text-slate-500 mt-2">Generating section: "Architecture Overview"</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}