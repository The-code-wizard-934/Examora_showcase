import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FilePlus, 
  Trash2, 
  CheckCircle, 
  Users, 
  BookOpen, 
  LayoutDashboard, 
  Radio, 
  Plus, 
  ArrowRight, 
  Key, 
  Database, 
  Fingerprint 
} from "lucide-react";
import { Exam, Question } from "../types";

interface TeacherDemoProps {
  onPublishExam: (exam: Exam) => void;
  initialExam: Exam | null;
}

const DEFAULT_COURSES = [
  { course_id: 1, name: "Computer Science 101", code: "CS-101" },
  { course_id: 2, name: "Database Engineering Research", code: "DB-401" }
];

const DEFAULT_STUDENTS = [
  { student_id: "STU-2026-A", name: "Ananya Sharma", class_id: 1, marks_total: 14, password_hash: "$2b$12$.hJyG9W6hB2VpL/R4FszM.z6A84" },
  { student_id: "STU-2026-B", name: "Michael Vance", class_id: 1, marks_total: 18, password_hash: "$2b$12$Zp4Zidw8bV78Sg0zU3I7e.o9Z2M" },
  { student_id: "STU-2026-C", name: "Kunal Kapoor", class_id: 2, marks_total: 0, password_hash: "$2b$12$W9KzY0aB4D5eV0fG0H1j2.s3T4r" },
];

export default function TeacherDemo({ onPublishExam, initialExam }: TeacherDemoProps) {
  const [activeTab, setActiveTab] = useState<"builder" | "students" | "courses">("builder");

  // Exam Builder states
  const [examTitle, setExamTitle] = useState("Database Cryptography Midterm");
  const [examSubject, setExamSubject] = useState("Database Security");
  const [timeLimit, setTimeLimit] = useState(15);
  const [examDesc, setExamDesc] = useState("Covers password hashing, salts, bcrypt protocols, and randomized option rendering standards.");
  
  const [questions, setQuestions] = useState<Question[]>([
    {
      question_id: 1,
      question_text: "What makes bcrypt resilient against modern raw database dictionary leak copy-paste attacks?",
      option1: "It uses standard non-salted MD5 hashes for raw speed",
      option2: "It integrates random salting and supports adjustable execution work factors",
      option3: "It keeps files locked on optical disk drives inside vaults",
      option4: "It uses transparent text symbols in high contrast colors",
      correct_option: 2
    },
    {
      question_id: 2,
      question_text: "In database theory, which command must be pre-planned to store hashed credentials?",
      option1: "CREATE TABLE credentials (password VARCHAR(255))",
      option2: "SELECT * FROM credentials WHERE plain_password = '...' ",
      option3: "ALTER DATABASE Examora RENAME TO Examora_Old",
      option4: "DELETE FROM pg_shadow",
      correct_option: 1
    }
  ]);

  // New Question Form state
  const [qText, setQText] = useState("");
  const [opt1, setOpt1] = useState("");
  const [opt2, setOpt2] = useState("");
  const [opt3, setOpt3] = useState("");
  const [opt4, setOpt4] = useState("");
  const [correctOpt, setCorrectOpt] = useState<number>(1);

  // Student list simulation states
  const [studentList, setStudentList] = useState(DEFAULT_STUDENTS);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentID, setNewStudentID] = useState("");
  const [assignedClass, setAssignedClass] = useState(1);

  // Status indicators
  const [publishStatus, setPublishStatus] = useState<"idle" | "publishing" | "success">("idle");

  const handleAddQuestion = (e: FormEvent) => {
    e.preventDefault();
    if (!qText || !opt1 || !opt2 || !opt3 || !opt4) {
      alert("Please fill out the question text and all four multiple choice options!");
      return;
    }

    const newQuestion: Question = {
      question_id: Date.now(),
      question_text: qText,
      option1: opt1,
      option2: opt2,
      option3: opt3,
      option4: opt4,
      correct_option: correctOpt
    };

    setQuestions([...questions, newQuestion]);
    setQText("");
    setOpt1("");
    setOpt2("");
    setOpt3("");
    setOpt4("");
    setCorrectOpt(1);
  };

  const handleRemoveQuestion = (id: number) => {
    setQuestions(questions.filter(q => q.question_id !== id));
  };

  const publishExamToStudentDemo = () => {
    if (questions.length === 0) {
      alert("⚠️ Error: You must attach at least 1 question to compile and deploy the exam!");
      return;
    }

    setPublishStatus("publishing");
    
    // Simulate server route API pipeline delay (reproducing the Flask API write delay)
    setTimeout(() => {
      const compiledExam: Exam = {
        exam_id: Math.floor(Math.random() * 900) + 100,
        title: examTitle,
        description: examDesc,
        subject: examSubject,
        time_limit: timeLimit,
        active_flag: true,
        questions: questions
      };

      onPublishExam(compiledExam);
      setPublishStatus("success");

      // Reset indicators
      setTimeout(() => {
        setPublishStatus("idle");
      }, 3000);
    }, 1200);
  };

  const handleAddStudent = (e: FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newStudentID) return;

    // Simulate standard bcrypt hashing on the Flask server
    const randsalt = Math.random().toString(36).substring(7);
    const simulatedBcryptHash = `$2b$12$${randsalt}simulatedhashedpassword`;

    setStudentList([
      ...studentList,
      {
        student_id: newStudentID.toUpperCase(),
        name: newStudentName,
        class_id: Number(assignedClass),
        marks_total: 0,
        password_hash: simulatedBcryptHash
      }
    ]);

    setNewStudentName("");
    setNewStudentID("");
  };

  return (
    <div id="teacher-portal-container" className="scroll-mt-20 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-xl overflow-hidden transition-colors duration-300">
      {/* Control Title Bar */}
      <div className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-6 flex flex-wrap justify-between items-center border-b border-slate-700 dark:border-slate-800 transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/10 border border-indigo-400/30 rounded-lg text-indigo-400">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-display font-bold text-white">Examora Administration Board</h3>
            <p className="text-xs text-slate-400">Manage courses, seed student tables, and compile examinations</p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-slate-800 dark:bg-slate-900 p-1.5 rounded-lg border border-slate-700 dark:border-slate-800 mt-4 md:mt-0 transition-colors duration-300">
          {[
            { id: "builder", label: "Exam Builder", icon: FilePlus },
            { id: "students", label: "Students Portal", icon: Users },
            { id: "courses", label: "Course Listings", icon: BookOpen }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium font-sans transition-all cursor-pointer ${
                  active 
                    ? "bg-slate-900 border border-slate-700 text-white shadow-md font-semibold" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          {activeTab === "builder" && (
            <motion.div
              key="builder-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-8"
            >
              {/* EXAM PARAMETERS REGISTRY */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="text-sm font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase font-mono">1. Assessment Parameters</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Exam Title</label>
                      <input
                        type="text"
                        value={examTitle}
                        onChange={(e) => setExamTitle(e.target.value)}
                        className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-800 dark:focus:border-slate-700 focus:outline-none rounded-xl px-4 py-2.5 transition-all font-medium text-slate-800 dark:text-slate-100"
                        placeholder="e.g., Computer Networks Final"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Subject / Department</label>
                      <input
                        type="text"
                        value={examSubject}
                        onChange={(e) => setExamSubject(e.target.value)}
                        className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-800 dark:focus:border-slate-700 focus:outline-none rounded-xl px-4 py-2.5 transition-all font-medium text-slate-800 dark:text-slate-100"
                        placeholder="e.g., Computer Science"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Exam Instructions / Description</label>
                    <textarea
                      value={examDesc}
                      onChange={(e) => setExamDesc(e.target.value)}
                      rows={2}
                      className="w-full text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-800 dark:focus:border-slate-700 focus:outline-none rounded-xl px-4 py-2.5 transition-all font-medium text-slate-800 dark:text-slate-100"
                      placeholder="Add rules, anti-cheating reminders, etc."
                    />
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between transition-colors duration-300">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 dark:text-slate-500 block mb-3">Time Settings</span>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Time Limit (Minutes)</label>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mb-3">0 = Unrestricted exam time parameters</p>
                    
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        value={timeLimit}
                        onChange={(e) => setTimeLimit(Number(e.target.value))}
                        className="w-24 text-center text-sm font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-lg py-2 focus:ring-1 focus:ring-slate-900 dark:focus:ring-white focus:outline-none"
                      />
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-450 font-sans">Minutes total duration</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <button
                      id="btn-publish-simulated"
                      onClick={publishExamToStudentDemo}
                      disabled={publishStatus === "publishing"}
                      className={`w-full font-semibold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        publishStatus === "success" 
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white" 
                          : "bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-950 text-white disabled:opacity-40"
                      }`}
                    >
                      {publishStatus === "publishing" ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span className="text-xs">Compiling & Seeding...</span>
                        </>
                      ) : publishStatus === "success" ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-xs">Live on Student Portal!</span>
                        </>
                      ) : (
                        <>
                          <Radio className="w-4 h-4 text-emerald-400 dark:text-emerald-500" />
                          <span className="text-xs">Publish Live Exam (to Demo)</span>
                        </>
                      )}
                    </button>
                    <p className="text-center text-[10px] text-slate-400 dark:text-slate-505 font-mono mt-2">
                      Injects the exam questions into the Student Client above!
                    </p>
                  </div>
                </div>
              </div>

              {/* QUESTIONS LISTING */}
              <div className="mt-8 border-t border-slate-150 dark:border-slate-800 pt-8">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-semibold text-slate-400 dark:text-slate-500 tracking-wider uppercase font-mono">2. Attached Questions ({questions.length})</h4>
                  <span className="text-xs bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800">
                    Auto-shuffled at client presentation Layer
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  {questions.length === 0 ? (
                    <div className="text-center py-6 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950/40 text-slate-400 text-xs text-slate-400 dark:text-slate-500">
                      No questions compiled yet. Use the question editor below to attach the options dynamically!
                    </div>
                  ) : (
                    questions.map((q, qIndex) => (
                      <div key={q.question_id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 md:p-5 flex items-start justify-between gap-4 bg-slate-50/50 dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                        <div className="space-y-2">
                          <span className="text-xs font-mono font-bold text-slate-400">QUESTION {qIndex + 1}</span>
                          <h5 className="text-sm font-semibold text-slate-900">{q.question_text}</h5>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 pt-2">
                            {[q.option1, q.option2, q.option3, q.option4].map((opt, oIdx) => (
                              <div key={oIdx} className="flex items-center gap-2 text-xs">
                                <span className={`w-5 h-5 rounded flex items-center justify-center font-mono ${
                                  q.correct_option === oIdx + 1 
                                    ? "bg-emerald-100 text-emerald-800 font-bold border border-emerald-200" 
                                    : "bg-slate-200/80 text-slate-500"
                                }`}>
                                  {oIdx + 1}
                                </span>
                                <span className={q.correct_option === oIdx + 1 ? "font-semibold text-emerald-800" : "text-slate-600"}>
                                  {opt}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => handleRemoveQuestion(q.question_id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                          title="Remove Question"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* ADD QUESTION SUB-FORM */}
                <form onSubmit={handleAddQuestion} className="bg-slate-50/30 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-350">
                    <Plus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>NATIVE COMPILER QUESTION GENERATOR</span>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={qText}
                      onChange={(e) => setQText(e.target.value)}
                      className="w-full text-sm bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 focus:border-slate-800 dark:focus:border-slate-705 focus:outline-none rounded-xl px-4 py-3 transition-colors font-sans text-slate-800 dark:text-white"
                      placeholder="Write the multiple choice question text..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { state: opt1, set: setOpt1, label: "Option 1" },
                      { state: opt2, set: setOpt2, label: "Option 2" },
                      { state: opt3, set: setOpt3, label: "Option 3" },
                      { state: opt4, set: setOpt4, label: "Option 4" }
                    ].map((optField, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
                        <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 w-16">{optField.label}</span>
                        <input
                          type="text"
                          value={optField.state}
                          onChange={(e) => optField.set(e.target.value)}
                          className="flex-1 text-sm focus:outline-none bg-transparent text-slate-800 dark:text-white"
                          placeholder={`Text for option ${idx + 1}`}
                        />
                        <button
                          type="button"
                          onClick={() => setCorrectOpt(idx + 1)}
                          className={`w-6 h-6 rounded-full border text-xs font-mono font-bold flex items-center justify-center transition-all cursor-pointer ${
                            correctOpt === idx + 1 
                              ? "bg-emerald-500 border-emerald-600 text-white shadow-sm" 
                              : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-850 text-slate-400 hover:border-slate-400"
                          }`}
                        >
                          ✔
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[10px] text-slate-400 font-mono">
                      Selected correct answer key: Option <span className="font-bold text-indigo-600 dark:text-indigo-400">{correctOpt}</span>
                    </span>
                    <button
                      type="submit"
                      className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-550 dark:hover:bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Attach to Exam Paper</span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}

          {activeTab === "students" && (
            <motion.div
              key="students-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-semibold text-slate-900 dark:text-white">Registered Students Table</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Student accounts are persisted in SQL and secure password hashed</p>
                </div>
                <div className="text-xs font-mono text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-950 px-3 py-1 rounded border border-slate-200 dark:border-slate-800 flex items-center gap-1">
                  <Database className="w-3 h-3 text-slate-500" />
                  <span>db_pool_conn: Active</span>
                </div>
              </div>

              {/* Add Mock Student Form */}
              <form onSubmit={handleAddStudent} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">Student Name</label>
                  <input
                    type="text"
                    required
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="e.g., Emily Rose"
                    className="w-full text-xs font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">Student ID (Postgres PK)</label>
                  <input
                    type="text"
                    required
                    value={newStudentID}
                    onChange={(e) => setNewStudentID(e.target.value)}
                    placeholder="e.g., STU-940"
                    className="w-full text-xs font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">Class Assignment</label>
                  <select
                    value={assignedClass}
                    onChange={(e) => setAssignedClass(Number(e.target.value))}
                    className="w-full text-xs font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:outline-none"
                  >
                    <option value={1}>CS-101 (Introductory Compiler Theory)</option>
                    <option value={2}>DB-401 (Database security audits)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-550 dark:hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Account</span>
                </button>
              </form>

              {/* Simulated Student SQL Table layout */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 font-mono text-[10px] text-slate-500 uppercase tracking-tight">
                      <th className="px-5 py-3">Student ID</th>
                      <th className="px-5 py-3">Full Name</th>
                      <th className="px-5 py-3">Assigned Class Room</th>
                      <th className="px-5 py-3">Password Credentials Hashing (PostgreSQL Secure)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
                    {studentList.map((st) => (
                      <tr key={st.student_id} className="text-xs hover:bg-slate-50/50 dark:hover:bg-slate-950/50 transition-colors">
                        <td className="px-5 py-3.5 font-mono font-medium text-slate-900 dark:text-white">{st.student_id}</td>
                        <td className="px-5 py-3.5 font-semibold text-slate-800 dark:text-slate-200">{st.name}</td>
                        <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400 font-medium">
                          {st.class_id === 1 ? "Class A (CS-101)" : "Class B (DB-401)"}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2 font-mono text-[10px] bg-slate-100 dark:bg-slate-950 leading-normal text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded border border-transparent dark:border-slate-800 w-fit max-w-[280px] overflow-hidden text-ellipsis whitespace-nowrap">
                            <Fingerprint className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                            <span className="select-all">{st.password_hash}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === "courses" && (
            <motion.div
              key="courses-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              <div>
                <h4 className="text-base font-semibold text-slate-900 dark:text-white">Current Academic Curriculum</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Courses linked back as primary database foreign keys</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DEFAULT_COURSES.map((course) => (
                  <div key={course.course_id} className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 bg-slate-50/50 dark:bg-slate-950/40 flex justify-between items-start transition-colors">
                    <div className="space-y-2">
                      <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-150 dark:border-indigo-900/45">
                        {course.code}
                      </span>
                      <h5 className="font-display font-bold text-slate-900 dark:text-slate-150 text-sm">{course.name}</h5>
                      <span className="text-[11px] text-slate-400 dark:text-slate-505 block font-sans">Database Index: courses_pkey ({course.course_id})</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">2 registered</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
