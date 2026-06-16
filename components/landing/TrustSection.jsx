export default function TrustSection() {
  return (
    <section className="w-full py-10 border-y border-slate-200 dark:border-white/5 bg-slate-100/50 dark:bg-white/[0.02]">
      <div className="container mx-auto px-4 max-w-7xl flex flex-col items-center">
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6 text-center">Trusted Technologies</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale">
          {["OpenAI", "LangGraph", "FastAPI", "PostgreSQL"].map((tech, i) => (
            <span key={i} className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-300">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}