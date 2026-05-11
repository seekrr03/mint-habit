"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf, Wind, Menu, Heart, TrendingUp, Target, Compass, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LandingPage() {
  const ecosystemModules = [
    {
      title: "Health, Fitness & Wellbeing",
      icon: <Heart className="w-6 h-6" />,
      description: "Physical and mental optimization grids.",
      features: [
        "Gym & Hypertrophy Tracker",
        "Nutrition & Macro Calculator",
        "Pregnancy & Postpartum Tracker",
        "Sleep & Recovery Log",
        "Mental Health & Mood Journal",
        "Intermittent Fasting & Hydration",
        "Women's Cycle & Symptom Log"
      ]
    },
    {
      title: "Personal Finance & Wealth",
      icon: <TrendingUp className="w-6 h-6" />,
      description: "Protect and grow your capital.",
      features: [
        "Credit Card & Debt Avalanche",
        "Sales Goal & Commission Tracker",
        "Insurance Policy Vault",
        "Zero-Based Budgeting Dashboard",
        "Investment & Net Worth Visualizers"
      ]
    },
    {
      title: "Productivity & Career",
      icon: <Target className="w-6 h-6" />,
      description: "Targeted workflows for the ambitious.",
      features: [
        "Side-Hustle & SaaS Planner",
        "Job Hunt & Interview Pipeline",
        "Deep Work & Pomodoro Log",
        "Content Creator Calender",
        "Student & Exam Revision Hub"
      ]
    },
    {
      title: "Lifestyle, Travel & Hobbies",
      icon: <Compass className="w-6 h-6" />,
      description: "Organize your passions without the clutter.",
      features: [
        "Travel & Tourism Itinerary Planner",
        "Vehicle Maintenance & Mod Log",
        "Reading TBR & Book Log",
        "Language Learning retention",
        "Pet Care & Vet Dashboard",
        "Home Renovation Planner"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-brand-950 font-sans selection:bg-primary/40 overflow-hidden relative">
      
      {/* Brilliant, Airy Background Glows linked to dynamic primary */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/30 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[30%] h-[50%] bg-brand-200/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[20%] w-[40%] h-[40%] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />

      {/* Fresh Clean Navigation */}
      <nav className="fixed w-full z-50 top-0 border-b border-brand-100/50 bg-background/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 relative z-50">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 border border-primary-hover">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-2xl tracking-tighter text-foreground">Mint Habit</span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-10 text-sm font-bold text-brand-900/60 uppercase tracking-widest">
                <a href="#platform" className="hover:text-primary transition-colors duration-300">Platform Features</a>
                <a href="#community" className="hover:text-primary transition-colors duration-300">Community</a>
            </div>
            <div className="flex items-center gap-4">
                <ThemeToggle />
                <button className="p-2 rounded-full text-foreground hover:bg-brand-50 transition-all flex items-center justify-center">
                    <Menu className="w-6 h-6" />
                </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 relative z-10">
        {/* HERO SECTION - Crisp, Clean, Bright */}
        <section className="max-w-7xl mx-auto px-6 pt-8 pb-20 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-900 text-xs font-bold uppercase tracking-widest mb-6 shadow-sm"
          >
            <Wind className="w-4 h-4 text-primary" />
            Design your life.
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-[5.5rem] font-extrabold tracking-tighter text-foreground max-w-4xl mx-auto leading-[1.05] mb-4"
          >
             Hyper-Curated. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-900 to-primary drop-shadow-sm">
              Completely Yours.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xl md:text-2xl text-brand-900/70 max-w-xl mx-auto mb-8 leading-relaxed font-medium"
          >
            Select your focuses. Unlock a seamlessly tailored, incredibly powerful dashboard instantly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <Link href="/onboarding" className="group flex items-center gap-3 px-10 py-5 bg-primary hover:bg-primary-hover text-primary-foreground rounded-full font-extrabold text-lg transition-all shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-primary-hover">
              Build Your Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </section>

        {/* ECOSYSTEM PLATFORM MODULES SECTION */}
        <section id="platform" className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6">
              100+ Trackers.<br/>Zero Clutter.
            </h2>
            <p className="text-xl text-brand-900/70 font-medium leading-relaxed">
              From mastering your net worth to optimizing deep work—select exactly what you need for this chapter of your life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {ecosystemModules.map((module, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-10 rounded-3xl border border-brand-100 bg-brand-50/30 hover:bg-brand-50/80 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                   <div className="w-32 h-32 rounded-full border-[20px] border-primary" />
                </div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-8 border border-primary text-brand-900 shadow-sm">
                     {module.icon}
                  </div>
                  <h3 className="text-2xl font-extrabold mb-3 text-foreground tracking-tight">{module.title}</h3>
                  <p className="text-brand-900/70 font-medium mb-8 pb-8 border-b border-brand-100/50">{module.description}</p>
                  
                  <ul className="space-y-4">
                     {module.features.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-4 text-brand-900/90 font-medium text-sm md:text-base">
                           <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                           {item}
                        </li>
                     ))}
                  </ul>
                  
                  <div className="mt-10">
                     <button className="flex items-center gap-2 text-sm font-bold text-brand-900 group-hover:text-primary transition-colors">
                        Unlock Module <ArrowRight className="w-4 h-4" />
                     </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
