'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Monitor, 
  Layers, 
  SlidersHorizontal, 
  History, 
  User, 
  ChevronDown, 
  Mic, 
  LayoutGrid
} from 'lucide-react';

export default function AutonomousResearchAgentApp() {
  const [input, setInput] = useState('');

  return (
    <div className="flex h-screen w-full bg-[#FAFAFA] text-[#191A19] font-sans antialiased selection:bg-zinc-200/60 overflow-hidden">
      
      {/* SIDEBAR PANEL (Matches image_3f3752.png exactly) */}
      <aside className="w-[224px] bg-[#F3F3F3] border-r border-[#E3E3E3]/60 flex flex-col justify-between p-4 select-none flex-shrink-0">
        <div className="space-y-6">
          
          {/* Top Logo and Sidebar Control Grid Toggle */}
          <div className="flex items-center justify-between px-1.5 pt-1">
            <div className="text-zinc-800 hover:opacity-80 transition cursor-pointer">
              {/* Custom abstract logo matching the Perplexity asterisk layout */}
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 2v20M17.66 6.34L6.34 17.66M22 12H2M17.66 17.66L6.34 6.34"/>
              </svg>
            </div>
            
            <button className="text-zinc-400 hover:text-zinc-600 transition cursor-pointer">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M9 3v18"/>
              </svg>
            </button>
          </div>

          {/* Sidebar Menu Items */}
          <div className="space-y-[3px]">
            <button className="w-full flex items-center justify-between px-3 py-2 bg-[#EAEAEA] text-zinc-900 rounded-lg text-[13px] font-normal tracking-wide transition cursor-pointer">
              <span className="flex items-center gap-3">
                <Plus className="w-4 h-4 text-zinc-500 stroke-[2.5]" />
                <span>New</span>
              </span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-zinc-500 hover:bg-[#EAEAEA]/50 hover:text-zinc-900 rounded-lg text-[13px] font-normal transition cursor-pointer">
              <Monitor className="w-4 h-4 text-zinc-400/90" />
              <span>Computer</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-zinc-500 hover:bg-[#EAEAEA]/50 hover:text-zinc-900 rounded-lg text-[13px] font-normal transition cursor-pointer">
              <Layers className="w-4 h-4 text-zinc-400/90" />
              <span>Spaces</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-zinc-500 hover:bg-[#EAEAEA]/50 hover:text-zinc-900 rounded-lg text-[13px] font-normal transition cursor-pointer">
              <LayoutGrid className="w-4 h-4 text-zinc-400/90" />
              <span>Artifacts</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-zinc-500 hover:bg-[#EAEAEA]/50 hover:text-zinc-900 rounded-lg text-[13px] font-normal transition cursor-pointer">
              <SlidersHorizontal className="w-4 h-4 text-zinc-400/90" />
              <span>Customise</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-zinc-500 hover:bg-[#EAEAEA]/50 hover:text-zinc-900 rounded-lg text-[13px] font-normal transition cursor-pointer">
              <History className="w-4 h-4 text-zinc-400/90" />
              <span>History</span>
            </button>
          </div>

          {/* Session Log Label */}
          <div className="px-3 pt-1">
            <span className="text-[12px] text-zinc-400 font-normal">No recent sessions</span>
          </div>
        </div>

        {/* Footer Account Actions */}
        <div className="pt-2 border-t border-zinc-200/50">
          <button className="w-full flex items-center justify-between px-2.5 py-1.5 text-zinc-600 hover:bg-[#EAEAEA]/50 hover:text-zinc-900 rounded-lg text-[13px] font-normal transition cursor-pointer">
            <span className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-[#0A6C58]/80 text-white flex items-center justify-center text-[10px] overflow-hidden">
                <User className="w-3 h-3 fill-current" />
              </div>
              <span className="text-zinc-700 font-medium text-[13px]">Sign In</span>
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400 -rotate-90 stroke-[2.5]" />
          </button>
        </div>
      </aside>

      {/* CORE WORKSPACE PANEL */}
      <main className="flex-1 flex flex-col items-center justify-start p-6 overflow-y-auto bg-white relative">
        
        {/* Top Segment Sub-Navigation Links */}
        <div className="flex items-center justify-center gap-6 text-[13.5px] font-normal text-zinc-500 select-none w-full max-w-2xl pt-5">
          {['Discover', 'Finance', 'Health', 'Academic', 'Patents'].map((category) => (
            <span key={category} className="hover:text-zinc-900 cursor-pointer transition duration-150">
              {category}
            </span>
          ))}
        </div>

        {/* Central Search Element Alignment Engine */}
        <div className="w-full max-w-[720px] mx-auto flex-1 flex flex-col justify-center pb-28 space-y-6">
          
          {/* Main Typography Branding Header */}
          <div className="text-center pb-1">
            <h1 className="text-[42px] font-normal tracking-tight text-[#191A19] font-sans lowercase select-none">
              autonomous research agent
            </h1>
          </div>

          {/* Focus Search Container Block */}
          <div className="w-full border border-zinc-200 bg-white rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-zinc-300 transition-all space-y-4">
            
            {/* Input Element Area */}
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type @ for connectors and sources"
              className="w-full bg-transparent resize-none outline-none border-none text-[15px] text-zinc-800 placeholder-zinc-400/90 leading-relaxed font-sans"
              style={{ minHeight: '32px' }}
            />
            
            {/* Bottom Controls Panel Bar within Focus Box */}
            <div className="flex items-center justify-between pt-0.5">
              
              {/* Left Action Control Pills */}
              <div className="flex items-center gap-2 select-none">
                <button type="button" className="p-1.5 text-zinc-400 hover:text-zinc-600 transition cursor-pointer">
                  <Plus className="w-[18px] h-[18px] stroke-[2.5]" />
                </button>

                <button type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200/80 bg-white text-[12.5px] text-zinc-700 font-normal hover:bg-zinc-50 transition cursor-pointer">
                  <Search className="w-3.5 h-3.5 text-zinc-400 stroke-[2.5]" />
                  <span>Search</span>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400 stroke-[2.5]" />
                </button>

                <button type="button" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200/80 bg-white text-[12.5px] text-zinc-700 font-normal hover:bg-zinc-50 transition cursor-pointer">
                  <Monitor className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Computer</span>
                </button>
              </div>

              {/* Right Settings and Custom Waveform Button Group */}
              <div className="flex items-center gap-3">
                <button type="button" className="inline-flex items-center gap-1 text-[13px] text-zinc-400 font-normal hover:text-zinc-700 px-1 py-1 transition cursor-pointer">
                  <span>Model</span>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                </button>
                
                <button type="button" className="p-1 text-zinc-400 hover:text-zinc-600 transition cursor-pointer">
                  <Mic className="w-4 h-4 stroke-[2.5]" />
                </button>

                {/* Styled circular button block mimicking audio/waveform trigger layout */}
                <button 
                  type="submit" 
                  disabled={!input.trim()}
                  className="w-7 h-7 rounded-full bg-zinc-900 disabled:bg-[#EAEAEA] text-white disabled:text-zinc-400 flex items-center justify-center transition cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="6" width="2" height="12" rx="1"/>
                    <rect x="8" y="2" width="2" height="20" rx="1"/>
                    <rect x="14" y="9" width="2" height="6" rx="1"/>
                    <rect x="19" y="5" width="2" height="14" rx="1"/>
                  </svg>
                </button>
              </div>

            </div>
          </div>

          {/* Quick Option Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            
            {/* Left Card */}
            <div className="p-4 border border-zinc-200/60 bg-[#F3F3F3]/30 rounded-xl hover:bg-[#F3F3F3]/60 transition duration-150 text-left space-y-1 cursor-pointer">
              <div className="flex items-center gap-2 text-[13px] font-normal text-zinc-800">
                <Search className="w-3.5 h-3.5 text-zinc-500 stroke-[2.5]" />
                <span>Search anything</span>
              </div>
              <p className="text-[12px] text-zinc-400 font-light leading-normal">
                Get fast and accurate answers from the most trusted sources.
              </p>
            </div>

            {/* Right Card with "New" badge */}
            <div className="p-4 border border-zinc-200/60 bg-[#F3F3F3]/30 rounded-xl hover:bg-[#F3F3F3]/60 transition duration-150 text-left space-y-1 cursor-pointer">
              <div className="flex items-center flex-wrap gap-2 text-[13px] font-normal text-zinc-800">
                <Monitor className="w-3.5 h-3.5 text-zinc-500" />
                <span>Get work done with Computer</span>
                <span className="text-[9px] font-bold tracking-wider bg-[#D2F4EC] text-[#0A6C58] px-1.5 py-0.5 rounded-xs uppercase">
                  New
                </span>
              </div>
              <p className="text-[12px] text-zinc-400 font-light leading-normal">
                Hand over your projects to get polished, reliable deliverables around the clock.
              </p>
            </div>

          </div>

        </div>
      </main>

    </div>
  );
}