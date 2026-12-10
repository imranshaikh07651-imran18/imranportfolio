import React, { useState } from "react";
import { ExternalLink, FolderGit2, Eye, Database, Globe } from "lucide-react";
import { PROJECTS_DATA } from "../data/portfolioData";

const GitHubIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
    </svg>
);

export default function Projects({ onSelectProject }) {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const categories = [
        "All",
        "CRM & SaaS",
        "E-Commerce",
        "Real Estate",
        "Healthcare",
        "Creative & Agency",
        "Hospitality"
    ];

    const filtered =
        selectedCategory === "All"
            ? PROJECTS_DATA
            : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

    return (
        <section id="projects" className="py-24 relative border-t border-white/5">
            <div className="max-w-6xl mx-auto px-5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                            03 // Featured Work
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                            Full-Stack &amp; Web Applications
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${selectedCategory === cat
                                        ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25"
                                        : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filtered.map((project) => (
                        <div
                            key={project.id}
                            className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
                        >
                            {/* Browser Frame Top Preview */}
                            <div className={`bg-linear-to-br ${project.gradient} border-b border-white/10`}>
                                {/* Mini Browser Bar */}
                                <div className="px-4 py-2.5 bg-slate-950/75 border-b border-white/10 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                    </div>
                                    <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/5 text-[10px] font-mono text-slate-400 truncate">
                                        <Globe className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                                        <span className="truncate">{project.previewDomain}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="p-1.5 rounded-md hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                                            title="GitHub Repository"
                                        >
                                            <GitHubIcon className="w-3.5 h-3.5" />
                                        </a>
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="p-1.5 rounded-md hover:bg-emerald-500 text-slate-300 hover:text-slate-950 transition-colors"
                                            title="Open Live Site"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </div>

                                {/* Screenshot if provided, otherwise clean title banner */}
                                {project.image ? (
                                    <div className="h-40 overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                ) : (
                                    <div className="p-6">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-slate-950/70 text-white border border-white/10">
                                                <FolderGit2 className={`w-3.5 h-3.5 ${project.accent}`} />
                                                {project.category}
                                            </span>
                                            {project.dbArchitecture && (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                                    <Database className="w-3 h-3" /> MySQL + MVC
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-xl font-bold text-white mt-4 group-hover:text-emerald-300 transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{project.tagline}</p>
                                    </div>
                                )}
                            </div>

                            {/* Body */}
                            <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="space-y-4">
                                    {/* Tech Badges */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-white/10"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => onSelectProject(project)}
                                            className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-xs border border-white/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                        >
                                            <Eye className="w-3.5 h-3.5" /> Architecture
                                        </button>
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 font-semibold text-xs border border-emerald-500/30 hover:border-emerald-500 transition-all flex items-center justify-center gap-1.5"
                                        >
                                            Live Demo <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}