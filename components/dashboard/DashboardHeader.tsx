"use client";

import { Leaf, LogOut, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { useDashboard } from "@/hooks/use-dashboard";
import { useRouter } from "next/navigation";

export function DashboardHeader() {
  const { clearData } = useDashboard();
  const router = useRouter();

  const handleLogout = () => {
    clearData();
    router.push("/");
  };

  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="fixed w-full z-50 top-0 border-b border-brand-100/50 bg-background/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30 border border-primary-hover group-hover:scale-105 transition-transform">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-lg tracking-tighter text-foreground hidden sm:block">Mint Habit</span>
          </Link>
          <div className="h-6 w-[1px] bg-brand-100 mx-2 hidden sm:block" />
          <span className="text-xs font-bold text-brand-900/40 uppercase tracking-widest hidden md:block">
            {today}
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-950 text-[10px] font-black uppercase tracking-widest">
                <CheckCircle2 className="w-3 h-3" />
                Live Sync Active
          </div>
          <ThemeToggle />
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-brand-900/60 hover:text-foreground transition-all border border-brand-100 rounded-full hover:bg-brand-50"
          >
            Reset <LogOut className="w-3 h-3" />
          </button>
        </div>
      </div>
    </header>
  );
}
