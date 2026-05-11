"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROBLEM_CATEGORIES, PROBLEMS, PROGRESS_TRACKERS, PROBLEM_TRIGGER_MAP, CategoryId } from "@/lib/core-data";
import { TRACKERS } from "@/lib/trackers";

import { ArrowRight, Leaf, Sparkles, ChevronLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { useRouter } from "next/navigation";
import { useDashboard } from "@/hooks/use-dashboard";
import type { PrescribedProblem } from "@/hooks/use-dashboard";
import { getIconForProblem } from "@/lib/problem-icons";

type WizardStep = "categories" | "problems" | "analyzing" | "prescription";



export default function OnboardingWizard() {
  const router = useRouter();
  const { savePrescription } = useDashboard();
  const [step, setStep] = useState<WizardStep>("categories");

  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>([]);
  const [selectedProblems, setSelectedProblems] = useState<string[]>([]);
  
  // Handlers
  const toggleCategory = (id: CategoryId) => {
    setSelectedCategories(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const toggleProblem = (probText: string) => {
    setSelectedProblems(prev => 
      prev.includes(probText) ? prev.filter(p => p !== probText) : [...prev, probText]
    );
  };


  const calculatePrescription = () => {
    setStep("analyzing");
    setTimeout(() => {
      setStep("prescription");
    }, 2800); // Wait 2.8s for synthetic processing UX
  };

  // The Algorithm
  const prescribedModules = useMemo(() => {
    const prescribedIds = new Set<string>();
    
    // Check aggressive hardcoded problem triggers
    selectedProblems.forEach(p => {
       if (PROBLEM_TRIGGER_MAP[p]) {
         PROBLEM_TRIGGER_MAP[p].forEach(tId => prescribedIds.add(tId));
       }
    });

    // Check category correlation maps
    selectedCategories.forEach(catId => {
       PROGRESS_TRACKERS.forEach(tracker => {
         if (tracker.problemMap.includes(catId)) {
           prescribedIds.add(tracker.id);
         }
       });
    });

    // If somehow empty, guarantee at least the Habit Tracker
    if (prescribedIds.size === 0) prescribedIds.add('habit');

    return PROGRESS_TRACKERS.filter(t => prescribedIds.has(t.id));
  }, [selectedCategories, selectedProblems]);

  // Build prescribed problems — each problem retains its full 3 linked trackers
  const prescribedProblems = useMemo((): PrescribedProblem[] => {
    const result: PrescribedProblem[] = [];
    selectedCategories.forEach(catId => {
      const categoryProblems = PROBLEMS[catId] || [];
      categoryProblems.forEach(p => {
        if (selectedProblems.includes(p.text)) {
          result.push({ text: p.text, category: catId, trackerIds: p.trackerIds });
        }
      });
    });
    return result;
  }, [selectedCategories, selectedProblems]);

  // Flat list of all unique tracker IDs across all selected problems (no cap)
  const granularTrackers = useMemo(() => {
    const seen = new Set<string>();
    prescribedProblems.forEach(p => p.trackerIds.forEach(id => seen.add(id)));
    return Array.from(seen).map(id => {
      const tracker = TRACKERS[id as keyof typeof TRACKERS];
      return tracker ? { id, ...tracker } : { id, title: "Custom Tracker", description: "Personalized habit refinement" };
    });
  }, [prescribedProblems]);


  return (
    <div className="min-h-screen bg-background text-brand-950 font-sans selection:bg-primary/40 flex flex-col relative overflow-hidden">
      
      {/* Background Artifacts */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-15%] right-[-10%] w-[50%] h-[50%] bg-brand-200/10 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* Navigation */}
      <nav className="relative z-50 w-full h-20 flex items-center justify-between px-6 max-w-5xl mx-auto">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 border border-primary-hover group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-extrabold text-xl tracking-tighter text-foreground hidden sm:block">Mint Habit</span>
        </Link>
        <ThemeToggle />
      </nav>

      {/* Main Wizard Container */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12 relative z-10 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: CATEGORY SELECTION */}
          {step === "categories" && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20, filter: "blur(5px)" }}
              className="w-full"
            >
              <div className="mb-10">
                <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Phase 1: Diagnosis</span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">What's hurting right now?</h1>
                <p className="text-brand-900/70 text-lg">Select the areas of life you are struggling with the most.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {PROBLEM_CATEGORIES.map(cat => {
                  const isSelected = selectedCategories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      className={`text-left p-6 rounded-3xl border-2 transition-all duration-300 ${
                        isSelected 
                          ? 'border-primary bg-primary/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] shadow-primary/20 scale-[1.02]' 
                          : 'border-brand-100 bg-brand-50/50 hover:bg-brand-50 hover:border-brand-200'
                      }`}
                    >
                      <h3 className={`font-extrabold text-lg mb-2 ${isSelected ? 'text-foreground' : 'text-foreground'}`}>{cat.title}</h3>
                      <p className="text-sm font-medium text-brand-900/60 leading-relaxed">{cat.description}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  disabled={selectedCategories.length === 0}
                  onClick={() => setStep("problems")}
                  className="flex items-center gap-3 px-10 py-5 bg-foreground text-background hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 rounded-full font-extrabold text-lg transition-all shadow-xl disabled:cursor-not-allowed"
                >
                  Continue <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: PROBLEM SELECTION */}
          {step === "problems" && (
            <motion.div
              key="problems"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20, filter: "blur(5px)" }}
              className="w-full"
            >
              <div className="mb-10">
                <button onClick={() => setStep("categories")} className="flex items-center gap-2 text-brand-900/60 hover:text-foreground font-bold text-sm mb-6 pb-2 border-b border-transparent hover:border-foreground transition-all w-fit">
                  <ChevronLeft className="w-4 h-4" /> Back to Categories
                </button>
                <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Phase 2: Specifics</span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">Let's get specific.</h1>
                <p className="text-brand-900/70 text-lg">Select the exact pain points you experience daily.</p>
              </div>

              <div className="space-y-12 mb-12">
                {selectedCategories.map(catId => {
                  const category = PROBLEM_CATEGORIES.find(c => c.id === catId);
                  const problems = PROBLEMS[catId] || [];
                  
                  return (
                    <div key={catId} className="bg-brand-50/30 border border-brand-100 rounded-3xl p-8">
                      <h2 className="text-xl font-extrabold text-foreground mb-6 pb-4 border-b border-brand-100">{category?.title}</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {problems.map(prob => {
                           const isSelected = selectedProblems.includes(prob.text);
                           const Icon = getIconForProblem(prob.text);
                           
                           return (
                             <button
                               key={prob.text}
                               onClick={() => toggleProblem(prob.text)}
                               className={`relative group flex flex-col items-start justify-between p-5 rounded-2xl border-2 transition-all text-left min-h-[140px] w-full ${
                                 isSelected
                                   ? 'border-primary bg-primary/10 shadow-[0_4px_20px_-10px] shadow-primary/30 scale-[1.02]'
                                   : 'border-brand-100 bg-background hover:border-brand-200 hover:bg-brand-50/50'
                               }`}
                             >
                               <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                                 isSelected 
                                   ? 'bg-primary text-primary-foreground shadow-sm' 
                                   : 'bg-brand-100/50 text-brand-900/60 group-hover:bg-brand-200/50 group-hover:text-brand-900'
                               }`}>
                                  <Icon className="w-5 h-5" />
                               </div>
                               <span className={`font-extrabold leading-snug tracking-tight text-sm sm:text-base ${isSelected ? 'text-foreground' : 'text-brand-950'}`}>
                                  {prob.text}
                               </span>
                             </button>
                           );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between items-center bg-background/80 backdrop-blur-md pb-6 sticky bottom-0 border-t border-brand-100/50 pt-6">
                <p className="text-sm font-bold text-brand-900/50">{selectedProblems.length} targeted areas selected</p>
                <button
                  disabled={selectedProblems.length === 0}
                  onClick={calculatePrescription}
                  className="flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground hover:brightness-110 disabled:opacity-50 disabled:hover:scale-100 rounded-full font-extrabold text-lg transition-all shadow-xl shadow-primary/20 disabled:cursor-not-allowed border border-primary-hover"
                >
                  Diagnose & Build <Sparkles className="w-5 h-5 fill-current" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: ANALYZING LOADER */}
          {step === "analyzing" && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              className="w-full flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="relative mb-12">
                <motion.div 
                  className="absolute inset-0 bg-primary/40 blur-[40px] rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="w-24 h-24 rounded-[2rem] bg-primary flex items-center justify-center shadow-2xl relative z-10 border-2 border-primary-hover">
                  <Leaf className="w-12 h-12 text-primary-foreground animate-pulse" />
                </div>
              </div>
              
              <h2 className="text-3xl font-extrabold text-foreground mb-4">Constructing Protocol...</h2>
              <p className="text-brand-900/60 font-medium">Cross-referencing {selectedProblems.length} data points against core algorithms.</p>
            </motion.div>
          )}

          {/* STEP 4: THE PRESCRIPTION */}
          {step === "prescription" && (
            <motion.div
              key="prescription"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <div className="text-center mb-16">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary mb-6 ring-8 ring-primary/5">
                   <CheckCircle className="w-8 h-8" />
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">Your Solution is Ready.</h1>
                <p className="text-brand-900/70 text-lg max-w-2xl mx-auto">
                  Based on your physiological and emotional profile, we have activated {granularTrackers.length} custom trackers across {prescribedProblems.length} targeted life problems.
                </p>

              </div>

              <div className="bg-brand-50/50 border border-brand-100 rounded-[2rem] p-8 md:p-12 mb-12 shadow-sm">
                 <h3 className="font-bold text-brand-900/50 tracking-widest uppercase text-xs mb-8">Generated Dashboard Protocol</h3>
                 <div className="space-y-6">
                    {granularTrackers.map((t, idx) => (
                       <motion.div 
                          key={t.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-4 p-4 rounded-xl bg-background border border-brand-100 hover:border-primary-hover transition-colors shadow-sm"
                       >
                         <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 text-primary">
                            <span className="font-black text-sm">{t.id}</span>
                         </div>
                         <div className="flex-1">
                            <h4 className="font-extrabold text-brand-950 mb-0.5">{t.title}</h4>
                            <p className="text-brand-900/60 text-xs font-medium leading-tight">{t.description}</p>
                         </div>
                       </motion.div>
                    ))}

                 </div>
              </div>

              <div className="flex flex-col items-center justify-center text-center">
                 <button 
                  onClick={() => {
                    savePrescription({
                      moduleIds: prescribedModules.map(m => m.id),
                      trackerIds: granularTrackers.map(t => t.id),
                      selectedProblems: prescribedProblems,
                    });
                    router.push("/dashboard");
                  }}
                  className="group flex flex-col items-center justify-center gap-2 px-12 py-6 w-full md:w-auto bg-foreground hover:bg-brand-900 text-background rounded-full font-extrabold text-xl transition-all shadow-2xl hover:-translate-y-1 active:translate-y-0"
                 >
                    <span className="flex items-center gap-3">Enter Dashboard <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" /></span>
                 </button>
                 <p className="mt-6 text-sm font-semibold text-brand-900/50">Save your custom configuration to your device securely.</p>
              </div>


            </motion.div>
          )}

        </AnimatePresence>
      </main>

    </div>
  );
}
