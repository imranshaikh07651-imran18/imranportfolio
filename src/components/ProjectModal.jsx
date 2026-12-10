import React from "react";
import { X, CheckCircle2, ExternalLink, Database, Table2 } from "lucide-react";

const GitHubIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
    </svg>
);

export default function ProjectModal({ project, onClose }) {
    if (!project) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1320] border border-white/15 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className={`p-6 bg-linear-to-r ${project.gradient} border-b border-white/10 flex items-start justify-between`}>
                    <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                            {project.category}
                        </span>
                        <h3 className="text-2xl font-bold text-white mt-1">{project.title}</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl bg-slate-950/70 text-slate-300 hover:text-white cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>

                    {/* MySQL & Backend Architecture Proof Box */}
                    {project.dbArchitecture && (
                        <div className="rounded-xl bg-slate-950/80 border border-emerald-500/25 p-4 space-y-3">
                            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                                <Database className="w-4 h-4" />
                                <span>Laravel &amp; MySQL Database Schema</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {project.dbArchitecture.tables.map((tbl) => (
                                    <span
                                        key={tbl}
                                        className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-200 border border-emerald-500/20"
                                    >
                                        <Table2 className="w-3 h-3 text-emerald-400" /> {tbl}
                                    </span>
                                ))}
                            </div>
                            <p className="text-xs font-mono text-slate-400">{project.dbArchitecture.features}</p>
                        </div>
                    )}

                    <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                            Key Technical Highlights
                        </h4>
                        <ul className="space-y-2.5">
                            {project.highlights.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                            Tech Stack Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                                <span
                                    key={t}
                                    className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 text-emerald-300 border border-emerald-500/20"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-3">
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                        >
                            <GitHubIcon className="w-4 h-4" /> GitHub Profile
                        </a>
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                        >
                            <ExternalLink className="w-4 h-4" /> Open Live Project
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}