import React from "react";
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, FileDown } from "lucide-react";
import { EXPERIENCE_DATA, EDUCATION_DATA } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function ExperienceEducation() {
    return (
        <section id="resume" className="py-24 relative bg-[#090D16]/60 border-t border-white/5 w-full">
            <div className="max-w-6xl mx-auto px-5 w-full">
                {/* Section Header + Download CV Button */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                            04 // Credentials &amp; Journey
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                            Experience &amp; Education
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={handleResumeDownload}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20 w-fit shrink-0 cursor-pointer"
                    >
                        <FileDown className="w-4 h-4" /> Download Full CV (PDF)
                    </button>
                </div>

                {/* Clean 2-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start w-full">
                    {/* Left Column: Apprenticeship Experience */}
                    <div className="w-full space-y-6">
                        <div className="flex items-center gap-3 text-lg font-bold text-white">
                            <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                                <Briefcase className="w-4 h-4 text-emerald-400" />
                            </div>
                            <span>Industry Experience</span>
                        </div>

                        {EXPERIENCE_DATA.map((exp) => (
                            <div key={exp.id} className="glass-card rounded-2xl p-6 sm:p-7 w-full">
                                <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 mb-4">
                                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                                    <span>{exp.duration}</span>
                                </div>

                                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                <p className="text-emerald-400 font-semibold text-sm mt-1">{exp.company}</p>

                                <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1.5 mb-5">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                    <span>{exp.location}</span>
                                </div>

                                <ul className="space-y-3 border-t border-white/10 pt-4">
                                    {exp.responsibilities.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Education & Certifications */}
                    <div className="w-full space-y-6">
                        <div className="flex items-center gap-3 text-lg font-bold text-white">
                            <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0">
                                <GraduationCap className="w-4 h-4 text-cyan-400" />
                            </div>
                            <span>Education &amp; Certifications</span>
                        </div>

                        <div className="space-y-4 w-full">
                            {EDUCATION_DATA.map((edu, index) => (
                                <div key={index} className="glass-card rounded-2xl p-5 flex items-start justify-between gap-4 w-full">
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-base font-bold text-white">{edu.qualification}</h3>
                                        <p className="text-xs sm:text-sm text-slate-300 mt-1">{edu.institution}</p>
                                        <p className="text-xs text-slate-400 mt-1.5">{edu.highlight}</p>
                                    </div>
                                    <span className="shrink-0 text-xs font-mono font-semibold px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                                        {edu.year}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}