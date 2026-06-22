import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FolderTree, 
  Database, 
  FileCode, 
  ChevronRight, 
  ArrowRight, 
  Server, 
  Eye, 
  GitFork 
} from "lucide-react";

const FILE_TREE = [
  { name: "config.py", desc: "Manages waitress, postgres, and redis pools" },
  { name: "models.py", desc: "Declares psycopg2 schemas, password hashing & md5 dynamic option shuffle logic" },
  { name: "routes.py", desc: "Exposes Flask admin controls, student sessions, CSV results streams, and REST routes" },
  { name: "app.py", desc: "Primary entry point executing pool connects and schema setup checks on boot" },
  { name: "wsgi.py", desc: "Production application process wrapper for Waitress WSGI servers" },
  { name: "utils.py", desc: "Constructs custom CSV builders, grading models, and focus strike audit logging" },
  { name: "static/js/exam.js", desc: "Handles frontend tab focus blurs, browser warnings, and fullscreen enforcement" }
];

const SCHEMA_TABLES = [
  {
    name: "students",
    desc: "Maintains student logins and grades total",
    columns: [
      { name: "student_id", type: "VARCHAR(50) PRIMARY KEY", desc: "Unique Student login key" },
      { name: "name", type: "VARCHAR(255)", desc: "Student human name" },
      { name: "password", type: "VARCHAR(255)", desc: "bcrypt salted hash" },
      { name: "marks", type: "INT DEFAULT 0", desc: "Cumulative active score" },
      { name: "class_id", type: "INT FOREIGN KEY", desc: "Assigned class reference" }
    ]
  },
  {
    name: "exams",
    desc: "Exam titles, custom timings and states",
    columns: [
      { name: "exam_id", type: "SERIAL PRIMARY KEY", desc: "Auto increment unique database index" },
      { name: "title", type: "VARCHAR(255)", desc: "Name of the assessment" },
      { name: "description", type: "TEXT", desc: "Directions for candidates" },
      { name: "active_flag", type: "BOOLEAN DEFAULT FALSE", desc: "Is visual to student client portal" },
      { name: "subject", type: "VARCHAR(150)", desc: "Department categorization" },
      { name: "time_limit", type: "INT DEFAULT 0", desc: "Time limit in minutes (0 = custom no limit)" }
    ]
  },
  {
    name: "questions",
    desc: "Assessment questions and correct answers key",
    columns: [
      { name: "question_id", type: "SERIAL PRIMARY KEY", desc: "Question identifier" },
      { name: "exam_id", type: "INT FOREIGN KEY REFERENCES exams", desc: "Core examination mapping" },
      { name: "question_text", type: "TEXT", desc: "Assessment text content" },
      { name: "option1, option2, option3, option4", type: "TEXT", desc: "Multi choice options" },
      { name: "correct_option", type: "INT CHECK (1-4)", desc: "Key of the correct option choice" }
    ]
  },
  {
    name: "student_exam_records",
    desc: "Historic attempts, score logging, and cheating warning metrics",
    columns: [
      { name: "id", type: "SERIAL PRIMARY KEY", desc: "Attempt primary key" },
      { name: "student_id", type: "VARCHAR(50) REFERENCES students", desc: "Student session identity link" },
      { name: "exam_id", type: "INT REFERENCES exams", desc: "Active examination index" },
      { name: "marks", type: "INT", desc: "Grade score reached" },
      { name: "completed", type: "BOOLEAN DEFAULT FALSE", desc: "Full submission marker" },
      { name: "violations", type: "INT DEFAULT 0", desc: "Number of blurred view strikes tracked (max 3)" },
      { name: "start_time", type: "TIMESTAMP DEFAULT NOW()", desc: "Started timestamp" },
      { name: "end_time", type: "TIMESTAMP", desc: "Ended timestamp" }
    ]
  }
];

export default function ArchitectureView() {
  const [activeSchemaTab, setActiveSchemaTab] = useState("students");
  const [hoveredFile, setHoveredFile] = useState<string | null>(null);

  const selectedTable = SCHEMA_TABLES.find(t => t.name === activeSchemaTab) || SCHEMA_TABLES[0];

  return (
    <div id="architecture-portal-container" className="scroll-mt-20 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-xl overflow-hidden p-6 md:p-8 transition-colors duration-300">
      <div>
        <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">Technical Blueprint & Source Code Layout</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
          Examora is built using structured, lightweight, and modern software paradigms. Below is the exact module hierarchy and database layout shipped in the source files.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Python Flask Directory Explorer */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50/10 dark:bg-slate-950/10">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm mb-4">
            <FolderTree className="w-4 h-4 text-emerald-600" />
            <span>Flask Server Module Hierarchy</span>
          </div>
          
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 font-sans leading-relaxed">
            Hover over any filename below to map its function in the application architecture:
          </p>

          <div className="space-y-2 font-mono text-xs text-slate-700">
            {FILE_TREE.map((file) => (
              <div 
                key={file.name}
                onMouseEnter={() => setHoveredFile(file.name)}
                onMouseLeave={() => setHoveredFile(null)}
                className={`p-3 rounded-lg border transition-all flex items-center justify-between cursor-help ${
                  hoveredFile === file.name 
                    ? "bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 translate-x-1 shadow-sm" 
                    : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:border-slate-400 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileCode className={`w-4 h-4 ${hoveredFile === file.name ? "text-emerald-400" : "text-slate-400"}`} />
                  <span className="font-semibold">{file.name}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </div>
            ))}
          </div>

          <div className="mt-5 min-h-[50px] p-3 text-xs bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-400 rounded-lg">
            {hoveredFile ? (
              <p className="leading-snug">
                📂 <span className="font-semibold text-slate-900 dark:text-slate-100">{hoveredFile}:</span>{" "}
                {FILE_TREE.find(f => f.name === hoveredFile)?.desc}
              </p>
            ) : (
              <p className="text-slate-400 dark:text-slate-500 italic">
                💡 Tip: Put your cursor on any code file listed above to see its technical description.
              </p>
            )}
          </div>
        </div>

        {/* PostgreSQL Schema relational viewer */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50/10 dark:bg-slate-950/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-slate-900 dark:text-white font-bold text-sm mb-4">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-505" />
                <span>PostgreSQL Database Relational Schema</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 border border-emerald-150 dark:border-emerald-900/40 rounded-full">
                Referential Integrity OK
              </span>
            </div>

            {/* Scheme selectors */}
            <div className="flex flex-wrap gap-2 mb-5">
              {SCHEMA_TABLES.map((table) => (
                <button
                  key={table.name}
                  onClick={() => setActiveSchemaTab(table.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                    activeSchemaTab === table.name 
                      ? "bg-indigo-600 border-indigo-700 text-white shadow-sm"
                      : "bg-white dark:bg-slate-950 border-slate-250 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900"
                  }`}
                >
                  {table.name}
                </button>
              ))}
            </div>

            {/* Selected schema columns layout */}
            <div className="border border-slate-250 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
              <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex justify-between items-center text-slate-700 dark:text-slate-350">
                <span className="text-xs font-mono font-bold uppercase">Table: {selectedTable.name}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 italic font-sans">{selectedTable.desc}</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-900">
                {selectedTable.columns.map((column, idx) => (
                  <div key={idx} className="p-3.5 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors flex flex-wrap justify-between items-center text-xs gap-2">
                    <div className="space-y-1">
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100 block">{column.name}</span>
                      <span className="text-slate-500 dark:text-slate-400 font-sans">{column.desc}</span>
                    </div>
                    <span className="font-mono text-[10px] bg-indigo-50 dark:bg-indigo-950/45 border border-indigo-100 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded-md font-semibold shrink-0">
                      {column.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 p-3 text-[11px] text-slate-500 dark:text-slate-450 leading-normal bg-indigo-50/45 dark:bg-slate-950/45 border border-indigo-100/50 dark:border-slate-800 rounded-lg flex items-center gap-2">
            <Server className="w-4 h-4 text-indigo-500 shrink-0 animate-pulse" />
            <span>Connection pools are optimized using dynamic DB pooling (Min: 2, Max: 20 connections) to withstand excessive concurrent student submissions.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
