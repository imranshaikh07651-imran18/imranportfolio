import React, { useState, useEffect } from "react";
import { Menu, X, Terminal, FileDown, Send } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";
import { handleResumeDownload } from "../utils/downloadResume";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = ["about", "skills", "projects", "experience", "contact"];
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 140 && rect.bottom >= 140) {
                        setActiveSection(`#${id}`);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
                    ? "bg-[#07090E]/95 backdrop-blur-xl border-white/10 py-3 shadow-xl shadow-black/40"
                    : "bg-[#07090E]/85 backdrop-blur-md border-white/8 py-4"
                }`}
        >
            <div className="max-w-6xl mx-auto px-5 flex items-center justify-between gap-4">
                {/* Brand Logo */}
                <a href="#" className="flex items-center gap-2.5 group shrink-0">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
                        <Terminal className="w-4 h-4 text-emerald-400 group-hover:text-slate-950 transition-colors" />
                    </div>
                    <div className="leading-tight">
                        <span className="font-bold text-white tracking-tight text-base block">
                            {DEVELOPER_INFO.name}
                            <span className="text-emerald-400">.dev</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 hidden sm:block">
                            PHP • Laravel • MySQL
                        </span>
                    </div>
                </a>

                {/* Desktop Nav Links */}
                <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-2 py-1">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href;
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${isActive
                                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                                        : "text-slate-300 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {link.name}
                            </a>
                        );
                    })}
                </nav>

                {/* Desktop Action Buttons */}
                <div className="hidden md:flex items-center gap-2.5 shrink-0">
                    <button
                        type="button"
                        onClick={handleResumeDownload}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition-all cursor-pointer"
                    >
                        <FileDown className="w-3.5 h-3.5 text-emerald-400" />
                        Resume
                    </button>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-emerald-500/20"
                    >
                        <Send className="w-3.5 h-3.5" />
                        Hire Me
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                    className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white cursor-pointer"
                >
                    {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-[#090D16] border-t border-white/10 px-5 py-4 space-y-2 shadow-2xl">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/5 hover:text-emerald-400 transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
                        <button
                            type="button"
                            onClick={() => {
                                setIsOpen(false);
                                handleResumeDownload();
                            }}
                            className="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                            <FileDown className="w-3.5 h-3.5 text-emerald-400" /> Resume
                        </button>
                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="py-2.5 px-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5"
                        >
                            <Send className="w-3.5 h-3.5" /> Hire Me
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}