import React from "react";
import { X, FileDown, ExternalLink } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function ResumeModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="w-full max-w-4xl h-[88vh] rounded-2xl bg-[#0D1320] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Bar */}
                <div className="px-6 py-4 bg-slate-950 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-bold text-white">
                            Mo Imran — Curriculum Vitae (PDF)
                        </h3>
                        <p className="text-xs font-mono text-slate-400">
                            Full Stack PHP &amp; Laravel Web Developer
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <a
                            href={DEVELOPER_INFO.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
                        >
                            <ExternalLink className="w-3.5 h-3.5" /> New Tab
                        </a>
                        <button
                            type="button"
                            onClick={handleResumeDownload}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                        >
                            <FileDown className="w-3.5 h-3.5" /> Download PDF
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
                            aria-label="Close Preview"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Embedded PDF Viewer */}
                <div className="flex-1 bg-slate-900">
                    <iframe
                        src={DEVELOPER_INFO.resumeUrl}
                        title="Mo Imran Resume Preview"
                        className="w-full h-full border-0"
                    />
                </div>
            </div>
        </div>
    );
}