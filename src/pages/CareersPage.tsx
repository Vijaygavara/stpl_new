import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as XLSX from 'xlsx';

// --- Types ---
interface Job {
  title: string;
  loc: string;
  type: string;
  degree: string;
  role: string;
  responsibilities: string[];
}

const CareersPage: React.FC = () => {
  // State for Navigation and Form
  const [view, setView] = useState<'list' | 'form'>('list');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  
  // Job Data with Details
  const jobs: Job[] = [
    { 
      title: "Sales Executive", 
      loc: "Hyderabad, Telangana", 
      type: "Bsc, Bcom Finance",
      degree: "B.Sc or B.Com in Finance",
      role: "Sales & Business Development",
      responsibilities: ["Client acquisition", "Meeting sales targets", "Financial reporting"]
    },
    { 
      title: "Admin Assistant", 
      loc: "Hyderabad, Telangana", 
      type: "admin",
      degree: "Any Graduate",
      role: "Administrative Support",
      responsibilities: ["Office coordination", "Data entry", "Managing schedules"]
    },
    { 
      title: "Technical Support Specialist", 
      loc: "Hyderabad, Telangana", 
      type: "L-1 Network Engineers",
      degree: "B.Tech/B.E in CS/IT",
      role: "L1 Support Engineer",
      responsibilities: ["Network troubleshooting", "Resolving hardware issues", "Customer support"]
    },
    { 
      title: "Network Engineer Support", 
      loc: "Hyderabad, Telangana", 
      type: "Network Engineering",
      degree: "B.E/B.Tech (ECE/CSE)",
      role: "Network Infrastructure",
      responsibilities: ["Maintaining routers/switches", "Network security", "Server monitoring"]
    },
    { 
      title: "NOC Support", 
      loc: "Hyderabad, Telangana", 
      type: "Network Engineering - L2",
      degree: "Bachelor's in Engineering",
      role: "L2 Network Operations",
      responsibilities: ["Incident management", "Advanced troubleshooting", "Traffic analysis"]
    },
  ];

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Prepare Data for Excel
    const data = {
      "Full Name": formData.get('fullName'),
      "Email": formData.get('email'),
      "Phone": formData.get('phone'),
      "Degree": formData.get('degree'),
      "Experience": formData.get('experience'),
      "Job Title": selectedJob?.title,
      "Resume File": (formData.get('resume') as File).name,
      "Submission Date": new Date().toLocaleString()
    };

    // Excel Auto-Save Logic using SheetJS
    const worksheet = XLSX.utils.json_to_sheet([data]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Applications");
    XLSX.writeFile(workbook, `Application_${data["Full Name"]}.xlsx`);

    alert("Application Submitted Successfully! Excel file generated.");
    setView('list');
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-20 text-slate-300">
      <AnimatePresence mode="wait">
        {view === 'list' ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <section className="relative px-6 py-24 text-center">
              <h1 className="mb-6 text-5xl font-extrabold text-white">Build the Extraordinary</h1>
              <p className="mx-auto max-w-2xl text-lg text-slate-400 mb-10">
                Join a community of solvers, dreamers, and doers. At STPL, your work shapes the future.
              </p>
              <button className="rounded-full bg-blue-600 px-8 py-3 font-bold text-white hover:bg-blue-500 transition-all">
                View All Positions
              </button>
            </section>

            {/* Jobs List Section */}
            <section className="px-6 pb-32">
              <div className="mx-auto max-w-5xl">
                <div className="rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-md overflow-hidden">
                  <div className="border-b border-slate-800 p-6 bg-slate-900">
                    <h2 className="text-xl font-bold text-white">Open Roles</h2>
                  </div>
                  <div className="divide-y divide-slate-800">
                    {jobs.map((job, i) => (
                      <div key={i} className="p-6 transition-colors hover:bg-slate-800/30">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-white">{job.title}</h3>
                            <div className="flex gap-4 mt-1 text-sm text-blue-400 font-medium">
                              <span>{job.loc}</span>
                              <span>•</span>
                              <span>{job.type}</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => handleApplyClick(job)}
                            className="mt-4 sm:mt-0 rounded-full border border-slate-600 px-6 py-2 text-sm font-semibold text-white hover:bg-white hover:text-black transition-all"
                          >
                            Apply Now
                          </button>
                        </div>

                        {/* Requirement Details Section */}
                        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm border-t border-slate-800 pt-6">
                          <div>
                            <span className="block text-slate-500 uppercase tracking-wider text-xs font-bold mb-1">Required Degree</span>
                            <p className="text-white">{job.degree}</p>
                          </div>
                          <div>
                            <span className="block text-slate-500 uppercase tracking-wider text-xs font-bold mb-1">Role</span>
                            <p className="text-white">{job.role}</p>
                          </div>
                          <div>
                            <span className="block text-slate-500 uppercase tracking-wider text-xs font-bold mb-1">Responsibilities</span>
                            <ul className="list-disc list-inside text-slate-400">
                              {job.responsibilities.map((item, index) => (
                                <li key={index}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          /* Application Form Page */
          <motion.section 
            key="form"
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="px-6 py-12"
          >
            <div className="mx-auto max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
              <button 
                onClick={() => setView('list')}
                className="mb-6 text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors"
              >
                ← Back to Job Listings
              </button>
              
              <h2 className="text-3xl font-bold text-white mb-2">Application Form</h2>
              <p className="text-slate-400 mb-8">Applying for: <span className="text-blue-400 font-semibold">{selectedJob?.title}</span></p>
              
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input required name="fullName" type="text" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input required name="email" type="email" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input required name="phone" type="tel" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Highest Degree</label>
                    <input required name="degree" type="text" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Years of Experience</label>
                  <input required name="experience" type="number" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Resume Upload (PDF/DOC)</label>
                  <input required name="resume" type="file" accept=".pdf,.doc,.docx" className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-500" />
                </div>

                <button type="submit" className="w-full mt-4 rounded-xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-500 shadow-lg shadow-blue-900/20 transition-all">
                  Submit Application
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Footer Contact Section */}
      <section className="px-6 py-20 bg-slate-900/50">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Our Team?</h2>
          <p className="text-slate-400 mb-8">We're always looking for talented individuals to help us build the future.</p>
          <button className="rounded-full bg-blue-600 px-8 py-3 font-bold text-white hover:bg-blue-500 transition-all">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
