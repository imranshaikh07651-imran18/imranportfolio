import React from "react";
import { FolderCheck, Briefcase, Code2, Globe, ExternalLink } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";

export default function StatsAndGithub() {
    const stats = [
        { icon: FolderCheck, value: "10+", label: "Web & Laravel Projects", color: "text-emerald-400" },
        { icon: Briefcase, value: "6 Mos", label: "Industry Apprenticeship", color: "text-cyan-400" },
        { icon: Code2, value: "PHP 8+", label: "Laravel & MySQL Stack", color: "text-indigo-400" },
        { icon: Globe, value: "8 Live", label: "Deployed Production Apps", color: "text-amber-400" }
    ];

    return (
        <section className="py-12 relative border-t border-white/5 bg-[#090D16]/70">
            <div className="max-w-6xl mx-auto px-5 space-y-8">
                {/* 4 Key Metric Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div key={stat.label} className="glass-card rounded-2xl p-5 flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                    <Icon className={`w-5 h-5 ${stat.color}`} />
                                </div>
                                <div>
                                    <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                                        {stat.value}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Live GitHub Contributions Strip */}
                <div className="glass-card rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
                    <div className="space-y-1.5 text-center lg:text-left shrink-0">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400">
                            Open Source &amp; Version Control
                        </span>
                        <h3 className="text-lg font-bold text-white">
                            GitHub Activity (@moimran1703-eng)
                        </h3>
                        <p className="text-xs text-slate-400 max-w-xs">
                            Consistent commits across PHP, Laravel, MySQL, React, and responsive frontend builds.
                        </p>
                        <a
                            href={DEVELOPER_INFO.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 pt-1"
                        >
                            View GitHub Profile <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    </div>

                    <div className="w-full overflow-x-auto bg-slate-950/80 border border-white/10 rounded-xl p-4 flex justify-center">
                        <img
                            src="https://ghchart.rshah.org/10b981/moimran1703-eng"
                            alt="Mo Imran GitHub Contribution Graph"
                            className="min-w-155 max-w-full h-auto"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}