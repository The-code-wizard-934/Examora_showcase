import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  ShieldAlert, 
  Tv, 
  Compass, 
  Lock, 
  BookOpen, 
  LayoutDashboard, 
  Award, 
  Fingerprint, 
  Download, 
  CheckCircle, 
  PhoneCall, 
  Mail, 
  ChevronRight, 
  Layers, 
  Smartphone, 
  Monitor, 
  ShieldCheck, 
  AlertTriangle,
  Sun,
  Moon
} from "lucide-react";

import { Exam, StudentResult } from "./types";
import StudentDemo from "./components/StudentDemo";
import TeacherDemo from "./components/TeacherDemo";
import AnalyticsDemo from "./components/AnalyticsDemo";
import ArchitectureView from "./components/ArchitectureView";
import PurchaseSection from "./components/PurchaseSection";

export default function App() {
  // Theme state synchronized with localStorage and user browser preference
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("examora_theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("examora_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("examora_theme", "light");
    }
  }, [isDark]);

  // Shared state connecting all demos for full-cycle simulation!
  const [customExam, setCustomExam] = useState<Exam | null>(null);
  const [realtimeResults, setRealtimeResults] = useState<StudentResult[]>([]);

  // Function to capture student exam completion and log it into the Analytics dashboard
  const handleAddNewResult = (marks: number, totalQuestions: number, violations: number) => {
    const elapsedSeconds = Math.floor(Math.random() * 240) + 120; // 2-6 min
    const idNum = Math.floor(Math.random() * 800) + 100;
    
    const newRecord: StudentResult = {
      student_id: `DEMO-STU-${idNum}`,
      name: "Playground Candidate (User)",
      class_name: customExam ? `${customExam.subject.substring(0, 4).toUpperCase()}` : "DEMO-1",
      marks: marks,
      total_marks: totalQuestions,
      duration_seconds: elapsedSeconds,
      completed: true,
      violations: violations,
      start_time: "Now (Simulated)",
      end_time: "Just Now"
    };

    setRealtimeResults(prev => [newRecord, ...prev]);
    
    // Smooth scroll to analytics dashboard
    const target = document.getElementById("analytics-hub");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Capture exam published from the teacher module
  const handlePublishExam = (exam: Exam) => {
    setCustomExam(exam);
    
    // Smooth scroll to the student demo
    const target = document.getElementById("student-client");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToId = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-teal-500 selection:text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-150">
      
      {/* 1. TOP INTERACTIVE HEADER & HUD */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-950/90 border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} id="header-logo">
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-teal-400 font-bold border border-slate-800 dark:bg-slate-950">
              E
            </div>
            <div>
              <span className="font-display font-black text-slate-950 dark:text-white tracking-tight leading-none text-base block">EXAMORA</span>
              <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-slate-400 dark:text-slate-500 block mt-0.5">ONLINE EXAMINATIONS</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: "overview", label: "Core Features" },
              { id: "teacher-board", label: "Teacher Controls" },
              { id: "student-client", label: "Locked Student Mode" },
              { id: "analytics-hub", label: "Platform Analytics" },
              { id: "technology", label: "Code Architecture" },
              { id: "purchase", label: "Licensing Buyout" }
            ].map((navItem) => (
              <button
                key={navItem.id}
                onClick={() => handleScrollToId(navItem.id)}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-900 rounded-lg transition-all cursor-pointer"
              >
                {navItem.label}
              </button>
            ))}
          </nav>

          {/* Contact Direct Hotlink & Theme Toggle */}
          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex px-2.5 py-1 text-[10px] bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50 font-mono font-bold rounded border border-emerald-200 uppercase animate-pulse">
              Available For Sale
            </span>
            
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-all cursor-pointer mr-1"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400 fill-amber-300/10" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>

            <button 
              id="header-contact-btn"
              onClick={() => handleScrollToId("purchase")}
              className="bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-xs font-bold px-4 py-2 rounded-xl transition-all shadow cursor-pointer font-sans"
            >
              Contact Owner
            </button>
          </div>
        </div>
      </header>

      {/* 2. PRODUCT HERO SECTION */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-b from-white via-white to-slate-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-400 tracking-wider uppercase">
                Stable Release V2 • Flask + PostgreSQL Production Ready
              </span>
            </div>

            {/* Display Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-slate-950 dark:text-white tracking-tight leading-tight transition-colors duration-300">
              A High-Security <span className="bg-gradient-to-r from-teal-600 to-indigo-600 dark:from-teal-400 dark:to-indigo-400 bg-clip-text text-transparent">Online Exam Framework</span> Crafted for Integrity.
            </h1>

            {/* Paragraph Subhead */}
            <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto transition-colors duration-300">
              Examora halts examination fraud using local window-blur focus tracking, context menu locks, fullscreen requirements, and dynamically shuffled questions. Complete with separate Student and Teacher controllers, live grade reporting, and CSV results export pipelines.
            </p>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
              <button
                onClick={() => handleScrollToId("teacher-board")}
                className="w-full sm:w-auto bg-slate-950 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 font-bold px-6 py-3.5 rounded-xl shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group cursor-pointer"
                id="hero-cta-demo"
              >
                <span>Interactive Live Demo tour</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => handleScrollToId("purchase")}
                className="w-full sm:w-auto bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 dark:bg-slate-900 dark:hover:bg-slate-850 dark:border-slate-800 dark:text-slate-100 transition-colors font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                id="hero-cta-purchase"
              >
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Purchase Source Code</span>
              </button>
            </div>

            {/* Devices Responsive check watermark banner */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-10 text-xs text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider transition-colors duration-300">
              <div className="flex items-center gap-1.5">
                <Monitor className="w-4 h-4 text-slate-300 dark:text-slate-700" />
                <span>Responsive on Desktop</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-slate-300 dark:text-slate-700" />
                <span>Responsive on Tablet & Mobile</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 dark:text-emerald-500" />
                <span>Zero Bypass Integrity Guarantee</span>
              </div>
            </div>

          </div>
        </div>

        {/* Ambient top lighting design accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-950/10 blur-3xl -z-10" />
      </section>

      {/* 3. CORE HIGHLIGHT SECTIONS (GRID WITH DETAILED DESCRIPTIONS) */}
      <section id="overview" className="scroll-mt-20 py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase block">Engineered For Education</span>
          <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">Highlighting Examora's Core Features</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Every design parameter is integrated with care to support secure, automated, and error-free examinations.</p>
        </div>

        {/* Features custom Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {[
            {
              title: "Locked Exam Mode Control",
              desc: "Secures browser viewport by enforcing fullscreen. Displays custom warning timers on client-focus loss; automatically submits the assessment if 3 strikes are logged",
              icon: Lock,
              accent: "bg-teal-50 text-teal-600 border-teal-100"
            },
            {
              title: "Anti-Cheating focus Tracking",
              desc: "Intercepts copy-paste shortcut keys, disables window right-clicks and alerts administrators of developers-tools popups, ensuring total environment focus",
              icon: ShieldAlert,
              accent: "bg-rose-50 text-rose-600 border-rose-100"
            },
            {
              title: "MD5 Option Randomization",
              desc: "Questions and multiple-choice order are dynamically rearranged using a salt unique to the student's session primary ID key, preventing side-by-side computer copying",
              icon: Fingerprint,
              accent: "bg-indigo-50 text-indigo-600 border-indigo-100"
            },
            {
              title: "Integrated Results Exporter",
              desc: "Includes simple WSGI controller logic to generate and stream structured assessment metrics files formatted directly as spreadsheet CSVs for teacher download",
              icon: Download,
              accent: "bg-emerald-50 text-emerald-600 border-emerald-100"
            },
            {
              title: "PostgreSQL Pool Architecture",
              desc: "Optimized connection pool logic (2-20 thread pools) using native psycopg2 models, resilient to high concurrent requests during exam start/submission rushes",
              icon: Layers,
              accent: "bg-sky-50 text-sky-600 border-sky-100"
            },
            {
              title: "Separate Portal Classes",
              desc: "Multi-user authentication checks. Student IDs mapped back to classes as foreign keys, while instructors get separate administration analytics tools",
              icon: BookOpen,
              accent: "bg-amber-50 text-amber-600 border-amber-100"
            }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-slate-350 dark:hover:border-slate-700 transition-all relative overflow-hidden group">
                <div className="flex gap-4 items-start">
                  <div className={`p-3 rounded-xl border shrink-0 ${
                    feat.accent === "bg-teal-50 text-teal-600 border-teal-100" ? "bg-teal-50 text-teal-600 border-teal-100 dark:bg-teal-950/40 dark:text-teal-400 dark:border-teal-900/40" :
                    feat.accent === "bg-rose-50 text-rose-600 border-rose-100" ? "bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/40" :
                    feat.accent === "bg-indigo-50 text-indigo-600 border-indigo-100" ? "bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-900/40" :
                    feat.accent === "bg-emerald-50 text-emerald-600 border-emerald-100" ? "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/40" :
                    feat.accent === "bg-sky-50 text-sky-600 border-sky-100" ? "bg-sky-50 text-sky-600 border-sky-100 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-900/40" :
                    "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/40"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{feat.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{feat.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* 4. SEPARATE SECTION: INTERACTIVE DEMO 1 - TEACHER ENGINE */}
      <section id="teacher-board" className="scroll-mt-20 py-16 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-4">
            <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 border border-indigo-150 dark:border-indigo-900/50 rounded-full w-fit mx-auto block">
              DEMO STATION 1
            </span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 dark:text-white tracking-tight">
              Interactive Teacher Controls
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Define custom multi-choice test papers, manage foreign-key class rosters, and securely hash simulated accounts! <strong className="text-slate-900 dark:text-white">Clicking 'Publish' updates active parameters live into the Student Client below.</strong>
            </p>
          </div>

          {/* Teacher Board Widget */}
          <TeacherDemo onPublishExam={handlePublishExam} initialExam={customExam} />

        </div>
      </section>

      {/* 5. SEPARATE SECTION: INTERACTIVE DEMO 2 - STUDENT CLIENT */}
      <section id="student-client" className="scroll-mt-20 py-16 md:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-4">
            <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 border border-emerald-150 dark:border-emerald-900/50 rounded-full w-fit mx-auto block">
              DEMO STATION 2
            </span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 dark:text-white tracking-tight">
              Locked Mock Student Client
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Experience the anti-cheating window blur guard in action. Choose 'Interactive Window Simulation' and then <strong className="text-slate-900 dark:text-white">try mouse hovering completely outside the simulator envelope</strong> to trigger the live warning countdown and log integrity strikes.
            </p>
          </div>

          {/* Student Client Widget */}
          <StudentDemo customExam={customExam} onRecordResult={handleAddNewResult} />

        </div>
      </section>

      {/* 6. SEPARATE SECTION: INTERACTIVE DEMO 3 - REPORTS & ANALYTICS */}
      <section id="analytics-hub" className="scroll-mt-20 py-16 md:py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-4">
            <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 border border-indigo-150 dark:border-indigo-900/50 rounded-full w-fit mx-auto block">
              DEMO STATION 3
            </span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 dark:text-white tracking-tight">
              Administrative Analytics & Exporter
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Monitor active papers, check integrity pass efficiencies, and inspect the logged results. <strong className="text-slate-900 dark:text-white">Click the 'Export Exam Results' button to receive a formatted, fully valid CSV file generated dynamically on the fly</strong>.
            </p>
          </div>

          {/* Analytics Dashboard Widget */}
          <AnalyticsDemo realtimeResults={realtimeResults} />

        </div>
      </section>

      {/* 7. SEPARATE SECTION: MOUNTED CODE BLUEPRINT & DB RELATIONS */}
      <section id="technology" className="scroll-mt-20 py-16 md:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-4">
            <span className="font-mono text-[10px] font-bold text-slate-600 dark:text-slate-400 tracking-wider uppercase bg-slate-100 dark:bg-slate-900 px-3 py-1 border border-slate-200 dark:border-slate-800 rounded-full w-fit mx-auto block">
              ARCHITECTURAL OVERVIEW
            </span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 dark:text-white tracking-tight">
              Database Constraints & Sources
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Review how Examora stores and parses parameters. Designed with explicit SQL relational tables and modular Python routing code.
            </p>
          </div>

          {/* Architecture Blueprint Widget */}
          <ArchitectureView />

        </div>
      </section>

      {/* 8. SEPARATE SECTION: ACQUISITION / PRICING / DEVELOPER CONTACT info */}
      <section id="purchase" className="scroll-mt-20 py-16 md:py-24 bg-gradient-to-b from-slate-50 via-slate-100 to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
            <span className="font-mono text-[10px] font-bold text-teal-600 dark:text-teal-400 tracking-wider uppercase bg-teal-50 dark:bg-teal-950/40 px-3 py-1 border border-teal-150 dark:border-teal-900/50 rounded-full w-fit mx-auto block">
              ACQUISITION & CUSTOM LICENSING
            </span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 dark:text-white tracking-tight">
              Examora is Offered for Sale
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Are you looking to deploy a tested, highly secure assessment solution? The full code repository, database migrate files, and custom implementation guarantees are available for commercial buyout. Contact the original developers for a live staging deployment or quote.
            </p>
          </div>

          {/* Contact with Form Widget */}
          <PurchaseSection />

        </div>
      </section>

      {/* 9. FOOTER WITH DETAILED META */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-slate-900">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-teal-400 font-bold border border-slate-800 text-sm">
                  E
                </div>
                <span className="font-display font-extrabold text-white text-base tracking-tight">EXAMORA</span>
              </div>
              <p className="text-xs text-slate-500 max-w-sm">
                Built and developed by Yash Kumar Kanojiya. High performance online assessment integrity dashboards with PostgreSQL database models and Python.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 text-xs font-mono">
              <div className="flex items-center gap-2 bg-slate-900/50 p-2.5 rounded-lg border border-slate-900 text-slate-300">
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>+91 6393960675</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/50 p-2.5 rounded-lg border border-slate-900 text-slate-300">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>yashkumarkanojiya01@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-650">
            <p>© {new Date().getFullYear()} Examora. All Proprietary Rights Reserved. Developed by Yash Kumar Kanojiya.</p>
            <div className="flex gap-4">
              <span className="text-emerald-500 font-semibold font-mono">Mobile responsive Verified</span>
              <span>•</span>
              <span className="text-indigo-400 font-semibold font-mono">Desktop polished Verified</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
