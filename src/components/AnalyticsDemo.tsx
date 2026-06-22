import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  TrendingUp, 
  Download, 
  Users, 
  Award, 
  Activity, 
  ShieldAlert, 
  Smile, 
  Briefcase 
} from "lucide-react";
import { StudentResult } from "../types";

interface AnalyticsDemoProps {
  realtimeResults: StudentResult[];
}

const SEEDED_RESULTS: StudentResult[] = [
  { student_id: "STU-2026-A", name: "Ananya Sharma", class_name: "CS-101", marks: 3, total_marks: 3, duration_seconds: 412, completed: true, violations: 0, start_time: "10:04 AM", end_time: "10:11 AM" },
  { student_id: "STU-2026-B", name: "Michael Vance", class_name: "CS-101", marks: 2, total_marks: 3, duration_seconds: 520, completed: true, violations: 1, start_time: "10:15 AM", end_time: "10:24 AM" },
  { student_id: "STU-2026-C", name: "David Kim", class_name: "DB-401", marks: 1, total_marks: 3, duration_seconds: 680, completed: true, violations: 2, start_time: "11:00 AM", end_time: "11:11 AM" },
  { student_id: "STU-2026-D", name: "Selena Gomez", class_name: "CS-101", marks: 0, total_marks: 3, duration_seconds: 220, completed: true, violations: 3, start_time: "11:30 AM", end_time: "11:33 AM" }, // auto submitted due to cheating!
  { student_id: "STU-2026-E", name: "Rajat Sen", class_name: "DB-401", marks: 3, total_marks: 3, duration_seconds: 350, completed: true, violations: 0, start_time: "11:45 AM", end_time: "11:51 AM" }
];

export default function AnalyticsDemo({ realtimeResults }: AnalyticsDemoProps) {
  // Combine static outcomes with live clicks
  const combinedResults = useMemo(() => {
    return [...realtimeResults, ...SEEDED_RESULTS];
  }, [realtimeResults]);

  // Aggregate states
  const totalAttempts = combinedResults.length;
  
  const averagePercentage = useMemo(() => {
    if (combinedResults.length === 0) return 0;
    const scores = combinedResults.map(r => r.marks / r.total_marks);
    const sum = scores.reduce((acc, curr) => acc + curr, 0);
    return Math.round((sum / combinedResults.length) * 100);
  }, [combinedResults]);

  const cleanNoCheatAttempts = useMemo(() => {
    return combinedResults.filter(r => r.violations === 0).length;
  }, [combinedResults]);

  const totalViolationsRecorded = useMemo(() => {
    return combinedResults.reduce((acc, curr) => acc + curr.violations, 0);
  }, [combinedResults]);

  // Download real generated CSV of the data!
  const triggerCsvDownload = () => {
    try {
      let csvContent = "data:text/csv;charset=utf-8,";
      
      // Header row
      csvContent += "Student ID,Full Name,Class,Score Obtained,Max Score,Percentage,Time Elapsed (Seconds),Strikes / Violations,Completed Status,Start Time,End Time\n";
      
      // Data matching model fields
      combinedResults.forEach((row) => {
        const percentage = Math.round((row.marks / row.total_marks) * 100);
        const csvRow = [
          `"${row.student_id}"`,
          `"${row.name}"`,
          `"${row.class_name}"`,
          row.marks,
          row.total_marks,
          `"${percentage}%"`,
          row.duration_seconds,
          row.violations,
          row.completed ? "COMPLETED" : "IN_PROGRESS",
          `"${row.start_time}"`,
          `"${row.end_time}"`
        ].join(",");
        csvContent += csvRow + "\n";
      });

      const encodedUri = encodeURI(csvContent);
      const tempLink = document.createElement("a");
      tempLink.setAttribute("href", encodedUri);
      tempLink.setAttribute("download", `Examora_Test_Results_${Date.now()}.csv`);
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    } catch (err) {
      alert("Error building CSV stream exports. Code error triggers detailed logs.");
      console.error(err);
    }
  };

  return (
    <div id="analytics-portal-container" className="scroll-mt-20 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-xl overflow-hidden transition-colors duration-300">
      {/* Stats Executive Top banner */}
      <div className="bg-gradient-to-r from-slate-900 dark:from-slate-950 to-indigo-950 dark:to-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800 dark:border-slate-800 transition-colors duration-300">
        <div>
          <h3 className="text-xl font-display font-bold text-white">Examora Real-time Analytics</h3>
          <p className="text-xs text-indigo-200 dark:text-slate-400 mt-1">Automatic grading and cheating-violation logging statistics</p>
        </div>

        <button
          onClick={triggerCsvDownload}
          className="bg-teal-500 hover:bg-teal-600 text-slate-900 font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg hover:shadow-teal-500/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Exam Results (CSV)</span>
        </button>
      </div>

      <div className="p-6 md:p-8">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Active Test Papers", val: totalAttempts, sub: "Student papers graded", icon: Award, color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 border-indigo-150 dark:border-indigo-900/50" },
            { label: "Average Test Score", val: `${averagePercentage}%`, sub: "Overall syllabus average", icon: TrendingUp, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/45 border-emerald-150 dark:border-emerald-900/50" },
            { label: "Clear Pass Rate", val: `${Math.round((cleanNoCheatAttempts / Math.max(1, totalAttempts)) * 100)}%`, sub: "Zero-strike integrity percent", icon: Activity, color: "text-sky-600 bg-sky-50 dark:bg-sky-950/40 border-sky-150 dark:border-sky-900/50" },
            { label: "Total Cheat Alerts", val: totalViolationsRecorded, sub: "Strikes & tab-focus violations", icon: ShieldAlert, color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40 border-rose-150 dark:border-rose-900/50" }
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{card.label}</span>
                  <div className={`p-2.5 rounded-xl border ${card.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-1">{card.val}</h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-tight">{card.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Custom High-Fidelity SVG Charts Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Visual Bar Distribution Chart */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/20 dark:bg-slate-950/20">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider mb-5">Grade Frequency Distribution</h4>
            
            <div className="h-48 flex items-end gap-6 pt-4 px-2 border-b border-slate-200 dark:border-slate-800 relative">
              {/* background axis gridlines */}
              <div className="absolute inset-x-0 top-0 border-t border-slate-100 dark:border-slate-800/60 text-[9px] font-mono text-slate-400 dark:text-slate-500 pt-0.5 leading-none">A (100%)</div>
              <div className="absolute inset-x-0 top-1/3 border-t border-dashed border-slate-100 dark:border-slate-800/40 text-[9px] font-mono text-slate-400 dark:text-slate-500 pt-0.5 leading-none">B (66%)</div>
              <div className="absolute inset-x-0 top-2/3 border-t border-dashed border-slate-100 dark:border-slate-800/40 text-[9px] font-mono text-slate-400 dark:text-slate-500 pt-0.5 leading-none">C (33%)</div>

              {/* Dynamic rendering */}
              {[
                { gr: "Fails (0%)", count: combinedResults.filter(r => (r.marks/r.total_marks) === 0).length, col: "from-rose-400 to-rose-500 shadow-rose-200" },
                { gr: "Pass (33%)", count: combinedResults.filter(r => (r.marks/r.total_marks) > 0 && (r.marks/r.total_marks) <= 0.4).length, col: "from-amber-400 to-amber-500 shadow-amber-200" },
                { gr: "Merit (66%)", count: combinedResults.filter(r => (r.marks/r.total_marks) > 0.4 && (r.marks/r.total_marks) <= 0.75).length, col: "from-indigo-400 to-indigo-500 shadow-indigo-200" },
                { gr: "Distinction (100%)", count: combinedResults.filter(r => (r.marks/r.total_marks) > 0.75).length, col: "from-emerald-400 to-emerald-500 shadow-emerald-200" }
              ].map((bar, bidx) => {
                const maxCount = Math.max(...combinedResults.map(() => 4), 5);
                const pctHeight = (bar.count / maxCount) * 100;
                return (
                  <div key={bidx} className="flex-1 flex flex-col justify-end items-center h-full gap-2 z-10 group">
                    <div className="text-[10px] bg-slate-900 text-white px-1.5 py-0.5 rounded font-mono font-bold opacity-0 group-hover:opacity-100 transition-opacity absolute mb-16 shadow">
                      {bar.count} paper{bar.count !== 1 ? "s" : ""}
                    </div>
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(8, pctHeight)}%` }}
                      transition={{ type: "spring", stiffness: 100, delay: bidx * 0.1 }}
                      className={`w-full rounded-t-lg bg-gradient-to-t ${bar.col} shadow-lg shrink-0`}
                    />
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate w-full text-center mt-1">{bar.gr}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Integrity Statistics Tracker */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/20 dark:bg-slate-950/20">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-wider mb-5">Locked Mode Efficiency Meter</h4>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="text-slate-600 dark:text-slate-400">Zero Warning Sessions (PERFECT INTEGRITY)</span>
                  <span className="font-mono text-slate-800 dark:text-slate-100 font-bold">
                    {combinedResults.filter(r => r.violations === 0).length} / {totalAttempts}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-950 rounded-lg overflow-hidden border border-slate-200/50 dark:border-slate-800/80">
                  <div 
                    className="h-full bg-emerald-500" 
                    style={{ width: `${(combinedResults.filter(r => r.violations === 0).length / Math.max(1, totalAttempts)) * 100}%` }} 
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="text-slate-600 dark:text-slate-400">Minor Infractions (1-2 warnings)</span>
                  <span className="font-mono text-slate-800 dark:text-slate-105 font-bold">
                    {combinedResults.filter(r => r.violations > 0 && r.violations < 3).length} / {totalAttempts}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-950 rounded-lg overflow-hidden border border-slate-200/50 dark:border-slate-800/80">
                  <div 
                    className="h-full bg-amber-400" 
                    style={{ width: `${(combinedResults.filter(r => r.violations > 0 && r.violations < 3).length / Math.max(1, totalAttempts)) * 100}%` }} 
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="text-slate-600 dark:text-slate-400">Exceeded Focus Strike Limits (Cheating Auto-logged)</span>
                  <span className="font-mono text-slate-800 dark:text-slate-105 font-bold">
                    {combinedResults.filter(r => r.violations >= 3).length} / {totalAttempts}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-950 rounded-lg overflow-hidden border border-slate-200/50 dark:border-slate-800/80">
                  <div 
                    className="h-full bg-rose-500" 
                    style={{ width: `${(combinedResults.filter(r => r.violations >= 3).length / Math.max(1, totalAttempts)) * 100}%` }} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Live Log and Audit Table */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm bg-white dark:bg-slate-900 mt-6">
          <div className="px-5 py-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 font-mono uppercase">Database Row Log (student_exam_records)</span>
            <span className="text-[10px] text-green-600 font-mono font-bold animate-pulse">● SQL STREAM LISTENER</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-950/45 border-b border-slate-200 dark:border-slate-800 font-mono text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <th className="px-6 py-3">Student Name</th>
                  <th className="px-6 py-3">Class Route</th>
                  <th className="px-6 py-3">Correct Percentage</th>
                  <th className="px-6 py-3">Time Spent (min)</th>
                  <th className="px-6 py-3">Violations Strike Count</th>
                  <th className="px-6 py-3">Integrity Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
                {combinedResults.map((r, index) => {
                  const scorePercentage = Math.round((r.marks / r.total_marks) * 100);
                  const minutesVal = (r.duration_seconds / 60).toFixed(1);
                  return (
                    <tr key={index} className="text-xs hover:bg-slate-50/50 dark:hover:bg-slate-955/20 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <span className="font-semibold text-slate-900 dark:text-slate-100 block">{r.name}</span>
                          <span className="font-mono text-[9px] text-slate-400 dark:text-slate-500">{r.student_id}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{r.class_name}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{scorePercentage}%</span>
                          <span className="text-slate-450 dark:text-slate-500">({r.marks}/{r.total_marks})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-slate-500 dark:text-slate-450">
                        {minutesVal} Mins
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-mono font-bold px-2.5 py-1 rounded-full text-[10px] ${
                          r.violations === 0 
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                            : r.violations < 3 
                              ? "bg-amber-50 text-amber-700 border border-amber-100" 
                              : "bg-red-50 text-red-700 border border-red-100"
                        }`}>
                          {r.violations} warning{r.violations !== 1 ? "s" : ""}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {r.violations === 0 ? (
                          <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1">
                            ✔ Trusted Pass
                          </span>
                        ) : r.violations === 3 ? (
                          <span className="text-red-700 font-bold text-[11px] flex items-center gap-1 uppercase tracking-tight">
                            ❌ Cheat Submission
                          </span>
                        ) : (
                          <span className="text-slate-500 font-medium text-[11px] flex items-center gap-1">
                            ⚠ Audited Pass
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
