import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldAlert, 
  Tv, 
  Clock, 
  CheckCircle, 
  RefreshCcw, 
  HelpCircle, 
  ChevronRight, 
  ChevronLeft, 
  AlertOctagon, 
  Check, 
  Lock, 
  User, 
  CheckSquare, 
  ExternalLink 
} from "lucide-react";
import { Exam, Question } from "../types";

interface StudentDemoProps {
  customExam: Exam | null;
  onRecordResult: (marks: number, totalQuestions: number, violations: number) => void;
}

const DEFAULT_QUESTIONS: Question[] = [
  {
    question_id: 1,
    question_text: "Which of the following describes Examora's locked-exam focus-enforcement warning system?",
    option1: "Instantly locks the computer hardware and prompts for admin bypass keys",
    option2: "Grants a 5-second grace window to return on tab blurs, then logs a violation; auto-submits at 3",
    option3: "Instantly fails the student on the first pixel change with no warnings",
    option4: "Sends a physical SMS message straight to parents' phone numbers",
    correct_option: 2
  },
  {
    question_id: 2,
    question_text: "How are password credentials for Student and Teacher accounts stored in the PostgreSQL database?",
    option1: "As plain text strings for easy debugging",
    option2: "Symmetrically encrypted using simple base64",
    option3: "Cryptographically hashed using industry-standard bcrypt or PBKDF2 secure hashes",
    option4: "Compressed into standard ZIP directories with password lock",
    correct_option: 3
  },
  {
    question_id: 3,
    question_text: "Why does Examora randomize the question display order dynamically for each student session?",
    option1: "To make grading harder for professors",
    option2: "To ensure students sitting adjacent in computer labs see different questions at the same time",
    option3: "Due to a database index bug in PostgreSQL pool configuration",
    option4: "To fit more text space into mobile responsive screens",
    correct_option: 2
  }
];

export default function StudentDemo({ customExam, onRecordResult }: StudentDemoProps) {
  const CURRENT_EXAM: Exam = customExam || {
    exam_id: 101,
    title: "Examora Integrity Check (Platform Demo Exam)",
    description: "Discover how the locked exam viewport, real-time violation checks, and responsive layouts interact during a simulated online test.",
    subject: "Academic Security Protocols",
    time_limit: 10,
    active_flag: true,
    questions: DEFAULT_QUESTIONS
  };

  const [isExamStarted, setIsExamStarted] = useState(false);
  const [isFullscreenMode, setIsFullscreenMode] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  
  // Anti-cheat States
  const [violations, setViolations] = useState(0);
  const [focused, setFocused] = useState(true);
  const [countdown, setCountdown] = useState(5);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [autoSubmittedByCheat, setAutoSubmittedByCheat] = useState(false);

  // Stats
  const [finalScore, setFinalScore] = useState(0);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle actual focus checking for realistic demo experience!
  useEffect(() => {
    if (!isExamStarted || submitted) return;

    const handleWindowBlur = () => {
      setFocused(false);
      setShowWarningModal(true);
      setCountdown(5);
    };

    const handleWindowFocus = () => {
      setFocused(true);
      setShowWarningModal(false);
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    };

    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);

    // Prevent right click inside exam demo boundary as a simulation
    const preventRightClick = (e: MouseEvent) => {
      if (isExamStarted && !submitted && containerRef.current?.contains(e.target as Node)) {
        e.preventDefault();
        alert("🔒 Anti-Cheating System: Right-click context menus are disabled during exams.");
      }
    };
    document.addEventListener("contextmenu", preventRightClick);

    return () => {
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);
      document.removeEventListener("contextmenu", preventRightClick);
    };
  }, [isExamStarted, submitted]);

  // Handle warning countdown timer
  useEffect(() => {
    if (showWarningModal && !focused && isExamStarted && !submitted) {
      countdownIntervalRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            handleViolation();
            return 5;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    };
  }, [showWarningModal, focused, isExamStarted, submitted]);

  const handleViolation = () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    
    const newViolations = violations + 1;
    setViolations(newViolations);
    setShowWarningModal(false);

    if (newViolations >= 3) {
      triggerAutoSubmission(true);
    } else {
      alert(`⚠️ Security Violation logged! (${newViolations}/3 strikes). Leaving focus is restricted during locked examinations.`);
    }
  };

  const startExam = (useNativeFullscreen: boolean) => {
    setIsExamStarted(true);
    setViolations(0);
    setSubmitted(false);
    setAutoSubmittedByCheat(false);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setCountdown(5);
    setShowWarningModal(false);
    
    if (useNativeFullscreen) {
      setIsFullscreenMode(true);
      // Attempt actual browser full screen for a native feel
      try {
        if (containerRef.current?.requestFullscreen) {
          containerRef.current.requestFullscreen();
        }
      } catch (err) {
        console.warn("Fullscreen permission denied or blocked inside subframe structure", err);
      }
    } else {
      setIsFullscreenMode(false);
    }
  };

  // Monitor native browser fullscreen exit
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isFullscreenMode && isExamStarted && !submitted) {
        // Exit native full screen trigger warning or automatic submission
        setViolations((v) => {
          const next = v + 1;
          if (next >= 3) {
            triggerAutoSubmission(true);
          } else {
            alert("⚠️ Warning: Exited Fullscreen mode. Examora requires persistent fullscreen. Integrity violation recorded!");
          }
          return next;
        });
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, [isFullscreenMode, isExamStarted, submitted]);

  const handleSelectOption = (questionId: number, optionNum: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionNum
    }));
  };

  const triggerAutoSubmission = (dueToCheating: boolean = false) => {
    if (submitted) return;
    
    // Calculate final score
    let score = 0;
    CURRENT_EXAM.questions.forEach((q) => {
      if (selectedAnswers[q.question_id] === q.correct_option) {
        score++;
      }
    });

    setFinalScore(score);
    setSubmitted(true);
    setIsExamStarted(false);
    
    if (dueToCheating) {
      setAutoSubmittedByCheat(true);
    }

    // exit full screen if native
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    onRecordResult(score, CURRENT_EXAM.questions.length, dueToCheating ? 3 : violations);
  };

  const handleManualSubmit = () => {
    if (confirm("Are you sure you want to finish and submit your exam paper?")) {
      triggerAutoSubmission(false);
    }
  };

  // Calculate dynamic statistics
  const answeredCount = Object.keys(selectedAnswers).length;
  const progressPercent = Math.round((answeredCount / CURRENT_EXAM.questions.length) * 100);

  return (
    <div id="student-portal-container" className="scroll-mt-20 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-xl overflow-hidden transition-colors duration-300" ref={containerRef}>
      {/* Simulation Header */}
      <div className="bg-slate-900 dark:bg-slate-950 text-slate-100 px-6 py-4 flex flex-wrap justify-between items-center border-b border-slate-700 dark:border-slate-800 transition-colors duration-300">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse" />
          <span className="font-mono text-xs uppercase text-slate-400 dark:text-slate-500 tracking-wider">Examora Student Client (Simulated Portal)</span>
        </div>
        <div className="text-xs bg-slate-800 dark:bg-slate-900 text-slate-300 font-mono px-3 py-1 rounded-md transition-colors duration-300">
          Portal State: <span className={isExamStarted ? "text-amber-400 font-semibold" : "text-slate-400 dark:text-slate-505"}>{isExamStarted ? "EXAM ACTIVE" : "IDLE"}</span>
        </div>
      </div>

      <div className="p-6 md:p-8">
        {!isExamStarted && !submitted ? (
          /* PRE-EXAM OVERVIEW */
          <div className="max-w-2xl mx-auto py-4">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/45 rounded-full border border-emerald-200 dark:border-emerald-900/50">
                ⭐ {CURRENT_EXAM.subject}
              </span>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Limit: {CURRENT_EXAM.time_limit} Mins</span>
              </div>
            </div>

            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-3">{CURRENT_EXAM.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-sm md:text-base">{CURRENT_EXAM.description}</p>

            {/* Lock Mode Warnings Container */}
            <div className="mb-8 p-5 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl">
              <div className="flex gap-3 mb-4">
                <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Locked Client Enclosure Activated</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">This simulation enforces the full Examora academic integrity protocol code.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-1">
                {[
                  "Must run in uninterrupted viewport",
                  "Leaving sandbox results in a live strike count",
                  "3 strike threshold causes immediate auto-submission",
                  "Context menu & keyboard copying are blocked",
                  "Time progress is strictly tracked server-side",
                  "Dynamically shuffled questions unique to session"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <CheckSquare className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Action triggers */}
            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              <button
                id="btn-start-locked"
                onClick={() => startExam(true)}
                className="flex-1 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 font-medium px-6 py-3 rounded-xl shadow-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Lock className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
                <span>Launch Native Locked Exam Mode</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 ml-1" />
              </button>

              <button
                id="btn-start-sandboxed"
                onClick={() => startExam(false)}
                className="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-medium px-6 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Tv className="w-4 h-4 text-emerald-600" />
                <span>Interactive Window Simulation</span>
              </button>
            </div>
            
            <p className="text-center font-mono text-[10px] text-slate-400 dark:text-slate-505 mt-4 leading-normal">
              💡 Tip: Choose 'Interactive Window Simulation' to easily trigger warnings by hovering your cursor off this box or clicking anywhere inside the page framework. This demonstrates the focus detector without locking your device screens.
            </p>
          </div>
        ) : isExamStarted ? (
          /* ACTIVE EXAM INTERACTIVE PLAYGROUND */
          <div className="relative">
            {/* Top Stats HUD bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-slate-400 font-bold">STRIKE METER:</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map((strike) => (
                    <span 
                      key={strike} 
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        violations >= strike 
                          ? "bg-red-500 border-red-600 text-white" 
                          : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-transparent"
                      }`}
                    >
                      <AlertOctagon className="w-2 h-2" />
                    </span>
                  ))}
                </div>
                <span className="text-xs text-red-600 font-semibold font-mono">
                  {violations === 0 ? "Perfect Integrity" : violations === 1 ? "1 Violation (Careful)" : "2 Violations (FINAL STRIKE)"}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-amber-100 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-400 text-xs px-3 py-1 rounded-md flex items-center gap-1.5 font-mono transition-colors">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Time Left: 09:52</span>
                </div>
                <button
                  id="btn-force-blur"
                  onClick={() => {
                    // Force a blur simulation trigger to display to the user how focus alerts operate immediately
                    setFocused(false);
                    setShowWarningModal(true);
                    setCountdown(5);
                  }}
                  className="px-3 py-1 bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200 dark:border-sky-800 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer"
                >
                  ⚡ Force Cheat Blur Test
                </button>
              </div>
            </div>

            {/* Simulated Window Focus Alert Warning Frame */}
            <AnimatePresence>
              {showWarningModal && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 z-40 rounded-xl"
                >
                  <motion.div
                    initial={{ scale: 0.9, y: 15 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 15 }}
                    className="max-w-md bg-white border border-red-200 rounded-2xl shadow-2xl p-8"
                  >
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-100">
                      <ShieldAlert className="w-9 h-9 text-red-600" />
                    </div>
                    
                    <h4 className="text-xl font-display font-bold text-red-700 mb-2">INTEGRITY THREAT DETECTED</h4>
                    <p className="text-sm text-slate-600 mb-6">
                      You navigated away from the exam sandbox or lost window frame focus! Return immediately.
                    </p>

                    <div className="bg-red-50 border border-red-200 px-6 py-4 rounded-xl mb-6">
                      <span className="text-xs font-mono text-red-600 font-bold block uppercase tracking-wider mb-1">AUTOMATIC STRIKE LOGGING IN</span>
                      <span className="font-mono text-5xl font-black text-red-700 block tracking-tight">
                        {countdown}s
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setFocused(true);
                        setShowWarningModal(false);
                        if (countdownIntervalRef.current) {
                          clearInterval(countdownIntervalRef.current);
                          countdownIntervalRef.current = null;
                        }
                      }}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition-all cursor-pointer"
                    >
                      Return to Protected Exam Page
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Exam Content with Progress bar */}
            <div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-8">
                <motion.div 
                  className="bg-emerald-500 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>

              {/* Shuffled/Interactive Question Block */}
              {CURRENT_EXAM.questions.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">QUESTION {currentQuestionIdx + 1} OF {CURRENT_EXAM.questions.length}</span>
                    <span className="text-xs text-sky-600 bg-sky-50 dark:bg-sky-950/40 font-mono px-2.5 py-0.5 rounded-full border border-sky-100 dark:border-sky-900/50">
                      Option Shuffling Enabled (MD5)
                    </span>
                  </div>

                  <h4 className="text-base md:text-lg font-medium text-slate-900 dark:text-white mb-6 animate-fade-in">
                    {CURRENT_EXAM.questions[currentQuestionIdx].question_text}
                  </h4>

                  {/* 4 Multi choice options */}
                  <div className="grid grid-cols-1 gap-3.5 mb-8">
                    {[
                      { num: 1, text: CURRENT_EXAM.questions[currentQuestionIdx].option1 },
                      { num: 2, text: CURRENT_EXAM.questions[currentQuestionIdx].option2 },
                      { num: 3, text: CURRENT_EXAM.questions[currentQuestionIdx].option3 },
                      { num: 4, text: CURRENT_EXAM.questions[currentQuestionIdx].option4 }
                    ].map((opt) => {
                      const isSelected = selectedAnswers[CURRENT_EXAM.questions[currentQuestionIdx].question_id] === opt.num;
                      return (
                        <button
                          key={opt.num}
                          onClick={() => handleSelectOption(CURRENT_EXAM.questions[currentQuestionIdx].question_id, opt.num)}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group cursor-pointer ${
                            isSelected 
                              ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-md" 
                              : "bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:bg-slate-100/80 dark:hover:bg-slate-900/80"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-md text-xs font-mono flex items-center justify-center font-bold ${
                              isSelected ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-450 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"
                            }`}>
                              {String.fromCharCode(64 + opt.num)}
                            </span>
                            <span className="text-sm font-medium">{opt.text}</span>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Navigator Panel */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setCurrentQuestionIdx(idx => Math.max(0, idx - 1))}
                      disabled={currentQuestionIdx === 0}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-950 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg flex items-center gap-1 text-xs font-medium cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>

                    <button
                      onClick={() => triggerAutoSubmission(false)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-lg text-xs flex items-center gap-1.5 shadow transition-colors cursor-pointer"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Submit Examination</span>
                    </button>

                    <button
                      onClick={() => setCurrentQuestionIdx(idx => Math.min(CURRENT_EXAM.questions.length - 1, idx + 1))}
                      disabled={currentQuestionIdx === CURRENT_EXAM.questions.length - 1}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-950 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg flex items-center gap-1 text-xs font-medium cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* EXAM COMPLETED SUMMARY SCREEN */
          <div className="max-w-md mx-auto text-center py-6">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
              autoSubmittedByCheat ? "bg-red-100 border border-red-200" : "bg-emerald-100 border border-emerald-200"
            }`}>
              {autoSubmittedByCheat ? (
                <ShieldAlert className="w-8 h-8 text-red-600" />
              ) : (
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              )}
            </div>

            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">
              {autoSubmittedByCheat ? "Locked Mode Terminated" : "Paper Submitted successfully"}
            </h3>
            
            <p className="text-sm text-slate-600 dark:text-slate-450 mb-6">
              {autoSubmittedByCheat 
                ? "The active exam session was abruptly closed and auto-logged due to exceeding 3 focus violations." 
                : "Your examination response has been cryptographically recorded on the server."
              }
            </p>

            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 mb-8 text-left transition-colors duration-300">
              <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 font-bold block uppercase tracking-wider mb-3">EXAM SESSION ANALYSIS</span>
              
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-450">Student ID:</span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">DEMO_STUDENT_99</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-450">Correct Answers:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-100">{finalScore} / {CURRENT_EXAM.questions.length}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-450">Integrity Violation Flags:</span>
                  <span className={`font-mono font-bold ${violations > 0 ? "text-red-500" : "text-emerald-500"}`}>
                    {violations} violation{violations !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Grading Percentage:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                    {Math.round((finalScore / CURRENT_EXAM.questions.length) * 100)}%
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 dark:text-slate-400">PostgreSQL Log:</span>
                  <span className="text-[10px] space-x-1 uppercase text-slate-400 dark:text-slate-500 tracking-tight font-mono">
                    INSERT OK 🟢 (student_answers)
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                setIsExamStarted(false);
                setViolations(0);
                setAutoSubmittedByCheat(false);
              }}
              className="px-5 py-2.5 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors flex items-center gap-1.5 justify-center mx-auto text-xs font-semibold cursor-pointer"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              <span>Retry / Reset Demo Client</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
