"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Brain, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <nav className="sticky top-0 z-50 h-16 border-b border-slate-200 dark:border-white/10 bg-white/60 dark:bg-[#0A0A0A]/60 backdrop-blur-md">
      <div className="container mx-auto px-4 h-full flex items-center justify-between max-w-7xl">
        <Link href="/" className="flex items-center gap-2 group">
          <Brain className="w-6 h-6 text-blue-500 dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors" />
          <span className="font-semibold text-lg tracking-tight">DeepResearch AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link href="#features" className="hover:text-black dark:hover:text-white transition-colors">Features</Link>
          <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Documentation</Link>
          <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Github</Link>
        </div>

        <div className="flex items-center gap-4">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}
          <Link href="/sign-in" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors hidden sm:block">
            Sign In
          </Link>
          <Link href="/sign-up" className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shadow-sm">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}