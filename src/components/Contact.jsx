import React, { useState } from "react";
import { Mail, MapPin, Phone, Copy, Check, Send, ExternalLink, Loader2 } from "lucide-react";
import { DEVELOPER_INFO } from "../data/portfolioData";

const GitHubIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
    </svg>
);

const LinkedInIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
);

export default function Contact() {
    const [copiedField, setCopiedField] = useState("");
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(""), 2000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");

        // Get your free access key at https://web3forms.com using moimran1703@gmail.com
        const ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

        if (ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
            // Fallback to direct mailto if Access Key is not configured yet
            const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
            const body = encodeURIComponent(
                `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
            );
            window.location.href = `mailto:${DEVELOPER_INFO.email}?subject=${subject}&body=${body}`;
            setStatus("sent");
            setTimeout(() => {
                setStatus("idle");
                setFormData({ name: "", email: "", message: "" });
            }, 3000);
            return;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: ACCESS_KEY,
                    subject: `New Portfolio Message from ${formData.name}`,
                    from_name: "Mo Imran Portfolio",
                    ...formData
                })
            });
            const result = await response.json();
            if (result.success) {
                setStatus("sent");
                setFormData({ name: "", email: "", message: "" });
                setTimeout(() => setStatus("idle"), 4000);
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="py-24 relative bg-[#090D16]/80 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-5">
                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    {/* Left Info */}
                    <div className="lg:col-span-5 space-y-6">
                        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                            05 // Get In Touch
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">
                            Need a PHP &amp; Laravel Developer?
                        </h2>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Available for full-stack web development roles, CRM/SaaS applications, e-commerce platforms, and custom Laravel backend solutions.
                        </p>

                        <div className="space-y-3.5 pt-1">
                            {/* Phone Card */}
                            <div className="glass-card rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                        <Phone className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400">Mobile / WhatsApp</p>
                                        <a href="tel:+918808517832" className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors">
                                            {DEVELOPER_INFO.phone}
                                        </a>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleCopy("8808517832", "phone")}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors cursor-pointer"
                                    title="Copy Phone Number"
                                >
                                    {copiedField === "phone" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>

                            {/* Email Card */}
                            <div className="glass-card rounded-xl p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-cyan-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400">Email Address</p>
                                        <a href={`mailto:${DEVELOPER_INFO.email}`} className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                                            {DEVELOPER_INFO.email}
                                        </a>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleCopy(DEVELOPER_INFO.email, "email")}
                                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors cursor-pointer"
                                    title="Copy Email"
                                >
                                    {copiedField === "email" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>

                            {/* LinkedIn Card */}
                            <a
                                href={DEVELOPER_INFO.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="glass-card rounded-xl p-4 flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                        <LinkedInIcon className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400">LinkedIn Profile</p>
                                        <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                                            linkedin.com/in/moimran18
                                        </p>
                                    </div>
                                </div>
                                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                            </a>

                            {/* GitHub Card */}
                            <a
                                href={DEVELOPER_INFO.github}
                                target="_blank"
                                rel="noreferrer"
                                className="glass-card rounded-xl p-4 flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                                        <GitHubIcon className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400">GitHub Profile</p>
                                        <p className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                                            github.com/moimran1703-eng
                                        </p>
                                    </div>
                                </div>
                                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                            </a>

                            {/* Location Card */}
                            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-amber-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Location</p>
                                    <p className="text-sm font-semibold text-white">{DEVELOPER_INFO.location}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-mono text-slate-400 mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 focus:border-emerald-500 focus:outline-none text-sm text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-mono text-slate-400 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 focus:border-emerald-500 focus:outline-none text-sm text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-mono text-slate-400 mb-2">Project Details</label>
                                <textarea
                                    rows="5"
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Tell me about your PHP/Laravel project, CRM, e-commerce store, or job opportunity..."
                                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 focus:border-emerald-500 focus:outline-none text-sm text-white resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="w-full py-3.5 px-6 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-60 text-slate-950 font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
                            >
                                {status === "sending" ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
                                    </>
                                ) : status === "sent" ? (
                                    <>
                                        <Check className="w-4 h-4" /> Message Sent Successfully!
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" /> Send Message
                                    </>
                                )}
                            </button>

                            {status === "error" && (
                                <p className="text-xs text-rose-400 text-center font-mono">
                                    Could not send message. Please email directly at {DEVELOPER_INFO.email}.
                                </p>
                            )}
                        </form>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
                    <p>© {new Date().getFullYear()} {DEVELOPER_INFO.name} • Prayagraj, UP</p>
                    <div className="flex items-center gap-5">
                        <a href={DEVELOPER_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
                            LinkedIn
                        </a>
                        <a href={DEVELOPER_INFO.github} target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">
                            GitHub
                        </a>
                        <a href={`mailto:${DEVELOPER_INFO.email}`} className="hover:text-emerald-400 transition-colors">
                            {DEVELOPER_INFO.email}
                        </a>
                    </div>
                </footer>
            </div>
        </section>
    );
}