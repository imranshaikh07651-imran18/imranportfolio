import React from "react";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
    const reviews = [
        {
            name: "Technical Mentor",
            role: "Senior Laravel Developer • DigiCoders Technologies",
            text: "Imran demonstrates strong command over PHP, Laravel MVC architecture, and MySQL database design. He consistently delivers clean, well-structured modules on schedule."
        },
        {
            name: "Rockliz Solution Team",
            role: "CRM & Business Software Client",
            text: "The CRM dashboard and corporate portal built by Mo Imran streamlined our lead tracking and client records with a fast, responsive, and easy-to-use interface."
        },
        {
            name: "SmileCare Dental Clinic",
            role: "Healthcare Web Portal",
            text: "Professional design and smooth appointment booking flow. Our patients can easily view treatments and book consultations across both mobile and desktop."
        }
    ];

    return (
        <section className="py-24 relative border-t border-white/5">
            <div className="max-w-6xl mx-auto px-5">
                <div className="max-w-2xl mb-12">
                    <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                        Endorsements &amp; Feedback
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                        What Mentors &amp; Clients Say
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {reviews.map((item) => (
                        <div key={item.name} className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-5">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Quote className="w-7 h-7 text-emerald-400/40" />
                                    <div className="flex items-center gap-1 text-amber-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-sm text-slate-300 leading-relaxed">&ldquo;{item.text}&rdquo;</p>
                            </div>

                            <div className="pt-4 border-t border-white/10">
                                <p className="text-sm font-bold text-white">{item.name}</p>
                                <p className="text-xs font-mono text-emerald-400 mt-0.5">{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}