"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";
import { Paintbrush } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    
    // Handle click outside to close dropdown
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  if (!mounted) {
    return <div className="p-2 w-10 h-10 rounded-full border border-primary/20 bg-background shadow-sm animate-pulse" />;
  }

  const themes = [
    { name: "mint", color: "bg-[#98FB98]" },
    { name: "pink", color: "bg-[#fbcfe8]" },
    { name: "blue", color: "bg-[#93c5fd]" },
    { name: "yellow", color: "bg-[#fde047]" },
    { name: "black", color: "bg-[#09090b]" }
  ];

  return (
    <div className="relative z-50" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full border border-gray-200 bg-white shadow-sm flex items-center gap-2 hover:shadow-md transition-all hover:bg-gray-50"
        aria-label="Toggle Theme"
      >
        <Paintbrush className="w-4 h-4 text-gray-700" />
        <span 
          className="w-4 h-4 rounded-full border border-gray-200 shadow-inner" 
          style={{ backgroundColor: themes.find(t => t.name === theme)?.color.replace('bg-[', '').replace(']', '') || '#98FB98' }} 
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 bg-white opacity-100 isolate border border-gray-200 shadow-xl rounded-xl p-2 flex flex-col gap-1 w-32 z-[999] animate-in fade-in slide-in-from-top-2 duration-200">
          {themes.map((t) => (
            <button
              key={t.name}
              onClick={() => {
                setTheme(t.name);
                setIsOpen(false);
              }}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors w-full text-left font-medium text-sm capitalize ${theme === t.name ? 'bg-gray-100 text-gray-900 font-bold' : 'text-gray-600'}`}
            >
              <div className={`w-3 h-3 rounded-full border border-gray-200 shadow-sm ${t.color}`} />
              {t.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
