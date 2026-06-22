import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle, 
  CheckSquare, 
  ShieldCheck, 
  CreditCard, 
  Code2, 
  UserPlus 
} from "lucide-react";
import { DeveloperContact } from "../types";

export default function PurchaseSection() {
  const DEVELOPER: DeveloperContact = {
    name: "Yash Kumar Kanojiya (Owner/Author / Developer)",
    primaryEmail: "yashkumarkanojiya01@gmail.com",
    alternativeEmail: "yashbose35@gmail.com",
    phone: "6393960675"
  };

  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string>("source");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sendingState, setSendingState] = useState(false);

  const handleSubmitInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMsg) {
      alert("Please fill out all inquiry fields!");
      return;
    }

    setSendingState(true);
    // Simulate real communication channel setup delay
    setTimeout(() => {
      setSendingState(false);
      setFormSubmitted(true);
      
      // Reset after a long window
      setTimeout(() => {
        setFormSubmitted(false);
        setInquiryName("");
        setInquiryEmail("");
        setInquiryMsg("");
      }, 5000);
    }, 1500);
  };

  return (
    <div id="selling-portal-container" className="scroll-mt-20 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 shadow-xl overflow-hidden transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* Licensing & Pitch Panel */}
        <div className="lg:col-span-7 p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-2.5 py-1 border border-teal-150 dark:border-teal-900/30 rounded-full">
              AVAILABLE FOR PURCHASE & BRANDING
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight">
              Get Full Source Code Ownership
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-normal">
              This repository is built with high standards of academic security, database connectivity, and administrative dashboard analytics. We offer the full platform (Flask core + PostgreSQL migrations + locked student viewport engines) for commercial sale, custom staging deployments, or educational rebranding.
            </p>
          </div>

          <div className="space-y-3.5">
            {[
              "Complete ownership of core Flask controller routes & psycopg2 database models",
              "Pre-packaged locked web client code preventions (FS, blur, copy protection)",
              "Optimized database seeding with pg connection pool config (.env)",
              "Easy production WSGI setup via pre-configured Waitress channels",
              "Ready-to-use results parser with secure results CSV export pipelines",
              "Support for custom features creation & direct dev deployment guidance"
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-350">
                <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Core licenses packages cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <button
              onClick={() => setSelectedPlan("source")}
              className={`p-4 border rounded-2xl text-left transition-all relative cursor-pointer ${
                selectedPlan === "source" 
                  ? "bg-slate-50 dark:bg-slate-800 border-slate-900 dark:border-slate-100 shadow-sm" 
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-850/40"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <Code2 className="w-5 h-5 text-indigo-500" />
                <span className="text-[10px] font-mono text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/45 px-2 py-0.5 border border-indigo-150 dark:border-indigo-900/30 rounded">RECOMMENDED</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Full Source Code License</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-1">Get the complete Examora Flask, waitresses, static scripts, and schema tables to host on your own servers.</p>
            </button>

            <button
              onClick={() => setSelectedPlan("hosted")}
              className={`p-4 border rounded-2xl text-left transition-all cursor-pointer ${
                selectedPlan === "hosted" 
                  ? "bg-slate-50 dark:bg-slate-800 border-slate-900 dark:border-slate-100 shadow-sm" 
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-850/40"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <Building className="w-5 h-5 text-emerald-555" />
                <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/45 px-2 py-0.5 border border-emerald-150 dark:border-emerald-900/30 rounded font-semibold">ENTERPRISE</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Custom Deployment Packages</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-1">Our development team sets up PostgreSQL pools, deploys the product on your institutional servers, and adjusts logo assets.</p>
            </button>
          </div>
        </div>

        {/* Dynamic Contact Inbox Panel */}
        <div className="lg:col-span-5 bg-slate-900 dark:bg-slate-950 text-white p-6 md:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 dark:border-slate-900">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono text-teal-400 font-bold uppercase tracking-wider block mb-1">DIRECT CONTACT DEVELOPER</span>
              <h4 className="text-lg font-display font-bold">Request Demo / Custom Quote</h4>
            </div>

            {/* Direct developer references */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <div className="overflow-hidden">
                  <span className="text-slate-400 text-[10px] block font-mono">Primary Email</span>
                  <a href={`mailto:${DEVELOPER.primaryEmail}`} className="font-semibold text-slate-100 hover:underline hover:text-teal-300 block truncate">
                    {DEVELOPER.primaryEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <div className="overflow-hidden">
                  <span className="text-slate-400 text-[10px] block font-mono">Alternative Email</span>
                  <a href={`mailto:${DEVELOPER.alternativeEmail}`} className="font-semibold text-slate-100 hover:underline hover:text-indigo-300 block truncate">
                    {DEVELOPER.alternativeEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-slate-400 text-[10px] block font-mono">Phone (Calls / WhatsApp)</span>
                  <a href={`tel:${DEVELOPER.phone}`} className="font-semibold text-slate-100 hover:underline block font-mono tracking-wide">
                    +91 {DEVELOPER.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive contact simulation */}
          <form onSubmit={handleSubmitInquiry} className="mt-8 pt-6 border-t border-slate-800 space-y-4">
            <span className="text-[10px] font-semibold text-slate-400 block font-mono">INBOX QUOTE SIMULATOR</span>
            
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.div
                  key="form-inputs"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-2.5"
                >
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full text-xs bg-slate-800 border border-slate-700 focus:border-teal-500 focus:outline-none rounded-lg px-3.5 py-2.5"
                    placeholder="Your Name"
                  />
                  
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    className="w-full text-xs bg-slate-800 border border-slate-700 focus:border-teal-500 focus:outline-none rounded-lg px-3.5 py-2.5"
                    placeholder="Your Email Address"
                  />

                  <textarea
                    required
                    value={inquiryMsg}
                    onChange={(e) => setInquiryMsg(e.target.value)}
                    rows={2}
                    className="w-full text-xs bg-slate-800 border border-slate-700 focus:border-teal-500 focus:outline-none rounded-lg px-3.5 py-2.5"
                    placeholder={`Interested in acquiring Examora for ${selectedPlan === "source" ? "Source Code License" : "Custom Deployment"}...`}
                  />

                  <button
                    type="submit"
                    disabled={sendingState}
                    className="w-full bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {sendingState ? (
                      <>
                        <div className="w-3 h-3 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                        <span>Sending message to server...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Purchase Inquiry</span>
                      </>
                    )}
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-950 border border-emerald-800 p-4 rounded-xl text-center space-y-2"
                >
                  <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                  <h5 className="text-xs font-bold text-emerald-300">Inquiry Received Successfully!</h5>
                  <p className="text-[10px] text-emerald-200">
                    A connection link was seeded on local state. Our development team (Yash / Yash Bose) will get in touch with you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  );
}
