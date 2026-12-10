import React from "react";
import { ShieldCheck, Layers, Cpu, Zap } from "lucide-react";

export default function About() {
    const pillars = [
        {
            icon: Layers,
            title: "Clean MVC Architecture",
            desc: "Structured controllers, FormRequest validations, service classes, and reusable Blade/React views."
        },
        {
            icon: ShieldCheck,
            title: "Role-Based Security",
            desc: "Multi-guard authentication, middleware protection, CSRF security, and encrypted API tokens."
        },
        {
            icon: Cpu,
            title: "Relational Database Design",
            desc: "Normalized MySQL schemas with foreign key constraints, eager loading, and zero N+1 bottlenecks."
        },
        {
            icon: Zap,
            title: "SaaS & Payment Ready",
            desc: "End-to-end Razorpay subscription billing, credit wallets, and automated SMTP mailers."
        }
    ];

    return (
        <section id="about" className="py-24 relative border-t border-white/5">
            <div className="max-w-6xl mx-auto px-5">
                <div className="max-w-2xl mb-14">
                    <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                        01 // Engineering Approach
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                        Building Reliable Web Systems from Database to UI
                    </h2>
                    <p className="text-slate-400 mt-4 leading-relaxed">
                        From converting static templates into dynamic Laravel applications to architecting multi-user SaaS platforms with payment gateways, I focus on maintainable code and fast user experiences.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pillars.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.title} className="glass-card rounded-2xl p-6 group">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all">
                                    <Icon className="w-6 h-6 text-emerald-400" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}