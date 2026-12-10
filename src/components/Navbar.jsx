import React, { useState, useEffect } from "react";
import { ArrowRight, Code2, Database, Server, Sparkles, FileDown, Eye } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function Hero({ onPreviewResume }) {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = DEVELOPER_INFO.rolesTyping[roleIndex];
        const speed = isDeleting ? 45 : 85;

        const timer = setTimeout(() => {
            if (!isDeleting && displayText.length < currentRole.length) {
                setDisplayText(currentRole.slice(0, displayText.length + 1));
            } else if (isDeleting && displayText.length > 0) {
                setDisplayText(currentRole.slice(0, displayText.length - 1));
            } else if (!isDeleting && displayText.length === currentRole.length) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && displayText.length === 0) {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % DEVELOPER_INFO.rolesTyping.length);
            }
        }, speed);

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, roleIndex]);

    return (
        <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-grid-pattern">
            {/* Ambient Glowing Blobs */}
            <div className="absolute top-20 -left-24 w-80 h-80 bg-emerald-500/20 rounded-full blur-[120px] animate-blob pointer-events-none" />
            <div className="absolute bottom-10 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px] animate-blob animation-delay-2000 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-5 w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
                {/* Left Column */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Diploma in IT • Full Stack Web Developer</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                        Hi, I&apos;m{" "}
                        <span className="bg-linear-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                            {DEVELOPER_INFO.name}
                        </span>
                    </h1>

                    <div className="h-9 flex items-center">
                        <span className="text-xl sm:text-2xl font-mono font-semibold text-slate-200">
                            &gt; {displayText}
                            <span className="inline-block w-2.5 h-6 ml-1 bg-emerald-400 animate-pulse align-middle" />
                        </span>
                    </div>

                    <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
                        {DEVELOPER_INFO.bio}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                            href="#projects"
                            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/25 hover:scale-[1.02]"
                        >
                            View Projects
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <button
                            type="button"
                            onClick={onPreviewResume}
                            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-all cursor-pointer"
                        >
                            <Eye className="w-4 h-4 text-cyan-400" /> Preview CV
                        </button>
                        <button
                            type="button"
                            onClick={handleResumeDownload}
                            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold text-sm transition-all cursor-pointer"
                        >
                            <FileDown className="w-4 h-4" /> Download PDF
                        </button>
                    </div>

                    {/* Quick Stack Pills */}
                    <div className="pt-4 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                            <Server className="w-3.5 h-3.5 text-emerald-400" /> PHP &amp; Laravel MVC
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                            <Database className="w-3.5 h-3.5 text-cyan-400" /> MySQL Database
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-white/5">
                            <Code2 className="w-3.5 h-3.5 text-indigo-400" /> HTML5 • CSS3 • JS • Bootstrap
                        </span>
                    </div>
                </div>

                {/* Right Column: Interactive Laravel Code Window */}
                <div className="lg:col-span-5">
                    <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
                        <div className="px-4 py-3 bg-slate-950/90 border-b border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                            </div>
                            <span className="text-xs font-mono text-slate-400">
                                DeveloperProfile.php
                            </span>
                        </div>

                        <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto bg-[#090D16]/90">
                            <pre className="text-slate-300">
                                <code>
                                    <span className="text-rose-400">&lt;?php</span>
                                    {"\n\n"}
                                    <span className="text-purple-400">return</span> [
                                    {"\n    "}
                                    <span className="text-emerald-300">&apos;name&apos;</span> =&gt;{" "}
                                    <span className="text-amber-200">&apos;Mo Imran&apos;</span>,
                                    {"\n    "}
                                    <span className="text-emerald-300">&apos;qualification&apos;</span> =&gt;{" "}
                                    <span className="text-amber-200">&apos;Diploma in IT (2026)&apos;</span>,
                                    {"\n    "}
                                    <span className="text-emerald-300">&apos;experience&apos;</span> =&gt;{" "}
                                    <span className="text-amber-200">&apos;DigiCoders (6 Months)&apos;</span>,
                                    {"\n    "}
                                    <span className="text-emerald-300">&apos;backend&apos;</span> =&gt; [
                                    <span className="text-amber-200">&apos;PHP&apos;</span>,{" "}
                                    <span className="text-amber-200">&apos;Laravel&apos;</span>,{" "}
                                    <span className="text-amber-200">&apos;MySQL&apos;</span>],
                                    {"\n    "}
                                    <span className="text-emerald-300">&apos;frontend&apos;</span> =&gt; [
                                    <span className="text-amber-200">&apos;HTML5&apos;</span>,{" "}
                                    <span className="text-amber-200">&apos;CSS3&apos;</span>,{" "}
                                    <span className="text-amber-200">&apos;JS&apos;</span>,{" "}
                                    <span className="text-amber-200">&apos;Bootstrap&apos;</span>],
                                    {"\n    "}
                                    <span className="text-emerald-300">&apos;location&apos;</span> =&gt;{" "}
                                    <span className="text-amber-200">&apos;Prayagraj, UP&apos;</span>,
                                    {"\n];"}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}