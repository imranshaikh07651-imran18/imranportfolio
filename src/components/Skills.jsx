import React, { useState } from "react";
import { SKILLS_DATA } from "../data/portfolioData";

export default function Skills() {
    const [activeTab, setActiveTab] = useState("All");
    const categories = ["All", "Backend", "Database", "Frontend", "Tools"];

    const filteredSkills =
        activeTab === "All"
            ? SKILLS_DATA
            : SKILLS_DATA.filter((skill) => skill.category === activeTab);

    return (
        <section id="skills" className="py-24 relative bg-[#090D16]/60 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                            02 // Technical Arsenal
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                            Skills & Technologies
                        </h2>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeTab === cat
                                        ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25"
                                        : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Skills Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {filteredSkills.map((skill) => (
                        <div key={skill.name} className="glass-card rounded-2xl p-5 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/5 text-emerald-300 border border-white/10">
                                        {skill.category}
                                    </span>
                                    <span className="text-xs font-mono text-slate-400">{skill.level}%</span>
                                </div>
                                <h3 className="text-base font-bold text-white mt-3">{skill.name}</h3>
                                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{skill.desc}</p>
                            </div>

                            {/* Animated Progress Bar */}
                            <div className="mt-5">
                                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-linear-to-r from-emerald-400 to-cyan-400 rounded-full transition-all duration-700"
                                        style={{ width: `${skill.level}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}