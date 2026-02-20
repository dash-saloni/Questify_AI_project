"use client";

import React from "react";
import Link from "next/link";
import {
    BookOpen,
    Upload,
    Library,
    ArrowRight,
    BarChart3,
    CheckCircle2,
    Clock,
    Layout,
    Search,
    Zap,
    Filter,
    FileText,
    Layers,
    ChevronRight,
    Twitter,
    Github,
    Linkedin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const FloatAnimation = () => (
    <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(1deg); }
            100% { transform: translateY(0px) rotate(0deg); }
        }
        .animate-float {
            animation: float 6s ease-in-out infinite;
        }
        @keyframes subtle-pulse {
            0%, 100% { opacity: 0.4; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.05); }
        }
        .animate-subtle-pulse {
            animation: subtle-pulse 4s ease-in-out infinite;
        }
        @keyframes aura {
            0%, 100% { opacity: 0.3; transform: scale(1) translate(0, 0); }
            33% { opacity: 0.5; transform: scale(1.1) translate(20px, -20px); }
            66% { opacity: 0.4; transform: scale(0.9) translate(-20px, 20px); }
        }
        .animate-aura {
            animation: aura 10s ease-in-out infinite;
        }
    `}} />
);

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[#FEF7F8] text-[#22819A] font-sans selection:bg-[#90C2E7]/30 selection:text-[#22819A] overflow-x-hidden">
            <FloatAnimation />
            {/* Enlarged Blue Impact Header */}
            <nav className="fixed top-0 w-full bg-[#22819A] z-50 h-28 flex items-center px-6 md:px-12 justify-between transition-all shadow-2xl shadow-[#22819A]/30">
                <div className="flex items-center gap-5 group cursor-pointer">
                    <div className="bg-white p-3 rounded-2xl text-[#22819A] shadow-2xl group-hover:scale-105 transition-transform duration-500">
                        <BookOpen className="w-8 h-8" />
                    </div>
                    <div>
                        <span className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase italic leading-none block">QUESTIFY</span>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-[#90C2E7] opacity-90 italic">the question paper generator</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-8">
                    <Link href="/login">
                        <Button variant="ghost" className="hidden lg:flex font-black text-white hover:bg-white hover:text-[#22819A] rounded-2xl px-8 uppercase tracking-[0.2em] text-[10px] h-12 transition-all border-2 border-white/20 hover:border-white shadow-lg">
                            Login Portal
                        </Button>
                    </Link>
                    <Link href="/register">
                        <Button className="bg-white hover:bg-[#90C2E7] text-[#22819A] hover:text-white font-black rounded-2xl px-10 shadow-[0_10px_40px_rgba(255,255,255,0.3)] transition-all active:scale-95 uppercase tracking-[0.3em] text-[10px] h-14 border-b-4 border-white/70">
                            Get started
                        </Button>
                    </Link>
                </div>
            </nav>

            {/* Impactful Hero Section */}
            <main className="pt-40 pb-10 px-6 md:px-12 max-w-full mx-auto min-h-[65vh] flex items-center">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
                    <div className="lg:col-span-6 space-y-8">
                        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md text-[#22819A] px-4 py-2 rounded-full border border-white shadow-lg shadow-[#22819A]/5">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#90C2E7] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22819A]"></span>
                            </span>
                            <span className="text-[9px] font-black tracking-[0.2em] uppercase">The Future of Assessment</span>
                        </div>

                        <div className="space-y-6">
                            <h1 className="text-3xl md:text-5xl font-black text-[#22819A] leading-tight tracking-tight uppercase italic">
                                Question Paper <br />
                                <span className="text-[#90C2E7]">Generator</span>
                            </h1>
                            <p className="text-xs md:text-base text-[#90C2E7] font-semibold uppercase tracking-wider leading-relaxed max-w-lg opacity-90 italic">
                                Sophisticated software for creating professional question papers.
                                Not only for objective or OMR based examinations, but also for subjective evaluative clarity.
                            </p>
                        </div>

                        <div className="pt-2">
                            <Link href="/login">
                                <Button className="h-16 px-10 bg-[#22819A] hover:bg-[#22819A]/95 text-white font-black rounded-2xl shadow-lg transition-all flex items-center gap-4 uppercase tracking-[0.2em] text-[10px] group border-b-4 border-[#165a6e]">
                                    <div className="bg-white/20 p-2 rounded-lg">
                                        <Upload className="w-5 h-5" />
                                    </div>
                                    Get Started
                                </Button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-10 pt-10 border-t border-[#CDD4DD]/20">
                            {[
                                { label: "Nodes Processed", val: "42.8M" },
                                { label: "Synthesis Rate", val: "0.2s" },
                                { label: "Vector Stability", val: "99.9%" }
                            ].map((s, i) => (
                                <div key={i} className="space-y-1">
                                    <p className="text-3xl font-black text-[#22819A] tracking-tighter italic tabular-nums">{s.val}</p>
                                    <p className="text-[8px] font-black text-[#90C2E7] uppercase tracking-[0.3em] opacity-70">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Expertly Polished Hero Visual - Layered & Fascinating */}
                    <div className="lg:col-span-6 flex justify-end relative h-full">
                        {/* Fascinating Aura Accents */}
                        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#90C2E7]/20 rounded-full blur-[120px] animate-aura"></div>
                        <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#22819A]/10 rounded-full blur-[150px] animate-subtle-pulse delay-700"></div>
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#90C2E7]/15 rounded-full blur-[80px] animate-aura delay-1000"></div>

                        <div className="relative w-full max-w-[650px] animate-float group">
                            {/* The Main Visual - Enhanced with Glossy Overlay */}
                            <div className="relative rounded-[60px] p-2 bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_40px_100px_-20px_rgba(34,129,154,0.3)] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2400&auto=format&fit=crop"
                                    alt="Question Paper Generator Interface"
                                    className="w-full h-auto object-cover rounded-[54px] shadow-sm transform transition-transform duration-1000 group-hover:scale-105"
                                />
                                {/* Premium Glass Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-[#22819A]/20 via-white/5 to-white/20 pointer-events-none"></div>
                                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>
                            </div>

                            {/* Fascinating Floating Elements (Glassmorphism) */}
                            <div className="absolute -top-10 -right-6 bg-white/90 backdrop-blur-2xl border border-white p-6 rounded-[32px] shadow-[0_30px_60px_rgba(34,129,154,0.2)] z-20 transform -rotate-3 transition-all group-hover:rotate-0 group-hover:scale-110 duration-500">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#22819A] rounded-2xl flex items-center justify-center text-white shadow-lg">
                                        <Zap className="w-6 h-6 animate-pulse" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.2em] italic">Precision</p>
                                        <p className="text-xl font-black text-[#22819A] tabular-nums">99.9%</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-8 -left-8 bg-white/95 backdrop-blur-2xl border border-white p-5 rounded-[28px] shadow-[0_30px_60px_rgba(34,129,154,0.25)] z-20 transform rotate-3 transition-all group-hover:rotate-0 group-hover:scale-110 duration-500">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#CDD4DD]/10 rounded-xl flex items-center justify-center text-[#22819A]">
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    </div>
                                    <p className="text-[9px] font-black text-[#22819A] uppercase tracking-[0.3em] leading-none">AI Synthesis <br /><span className="text-[#90C2E7] mt-1 block">Active Now</span></p>
                                </div>
                            </div>

                            {/* Decorative Dots Line */}
                            <div className="absolute -right-12 top-1/2 -translate-y-1/2 grid grid-cols-1 gap-4 opacity-30">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#22819A]"></div>
                                <div className="w-1.5 h-1.5 rounded-full bg-[#90C2E7]"></div>
                                <div className="w-1.5 h-1.5 rounded-full bg-[#22819A]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Redesigned Mission Section - Dark-Light Mix Combo Theme */}
            <section className="py-20 px-6 md:px-12 relative overflow-hidden bg-white">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-[#22819A] hidden lg:block"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch rounded-[32px] overflow-hidden shadow-xl border border-[#22819A]/10">
                        {/* Light Side - Softened */}
                        <div className="bg-white p-10 md:p-12 space-y-8 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-4">
                                <div className="w-10 h-1 bg-[#22819A] rounded-full"></div>
                                <span className="text-[10px] font-black text-[#22819A] uppercase tracking-[0.4em]">Our Core Purpose</span>
                            </div>
                            <div className="space-y-4">
                                <h2 className="text-xl md:text-3xl font-black text-[#22819A] uppercase tracking-tight italic leading-tight">
                                    Bridging Gap Between <br />
                                    <span className="text-[#90C2E7]">Complex Knowledge</span>
                                </h2>
                                <p className="text-sm md:text-base text-[#22819A]/70 font-bold leading-relaxed uppercase tracking-wide max-w-lg italic">
                                    We provide faculty with a high-density toolset to transform vast syllabi into structured, evaluative question papers with absolute precision.
                                </p>
                            </div>
                            <div className="flex gap-8 pt-4">
                                <div className="bg-[#FEF7F8] p-5 rounded-2xl border border-[#CDD4DD]/20">
                                    <p className="text-2xl font-black text-[#22819A]">100%</p>
                                    <p className="text-[7px] font-black text-[#90C2E7] uppercase tracking-[0.2em] mt-1 italic">SECURE FEED</p>
                                </div>
                                <div className="bg-[#FEF7F8] p-5 rounded-2xl border border-[#CDD4DD]/20">
                                    <p className="text-2xl font-black text-[#22819A]">ELITE</p>
                                    <p className="text-[7px] font-black text-[#90C2E7] uppercase tracking-[0.2em] mt-1 italic">QUALITY</p>
                                </div>
                            </div>
                        </div>

                        {/* Dark Side - Gentler Contrast */}
                        <div className="bg-[#22819A] p-10 md:p-12 flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 opacity-5 -translate-y-8 translate-x-8">
                                <BookOpen className="w-64 h-64 text-white" />
                            </div>
                            <div className="relative z-10 space-y-8">
                                <div className="w-16 h-16 bg-white/10 backdrop-blur-lg rounded-2xl flex items-center justify-center text-[#90C2E7] border border-white/10">
                                    <Zap className="w-8 h-8" />
                                </div>
                                <p className="text-lg md:text-2xl text-white font-black leading-tight uppercase tracking-tight italic">
                                    "Empowering <span className="text-[#90C2E7]">educational leaders</span> to
                                    <span className="text-white block mt-3 border-l-4 border-[#90C2E7] pl-6 py-2 bg-white/5">synthesize rigor and clarity.</span>"
                                </p>
                                <div className="flex items-center gap-4 pt-4">
                                    <div className="w-9 h-9 rounded-xl bg-[#90C2E7] flex items-center justify-center text-[#22819A] text-[10px] font-black shadow-lg">QT</div>
                                    <div>
                                        <p className="text-[10px] font-black text-white uppercase tracking-widest italic leading-none">Assessment Protocol</p>
                                        <p className="text-[8px] font-black text-[#90C2E7] uppercase tracking-[0.1em] opacity-60">STABLE FLOW // 2026</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Process Section - Enhanced with Background Image */}
            <section className="py-32 px-6 md:px-12 relative overflow-hidden min-h-[80vh] flex items-center">
                {/* Background Image with Fixed/Parallax Effect */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1454165205744-3b78555e5572?q=80&w=2070&auto=format&fit=crop')` }}
                ></div>

                {/* Dark Gradient Overlay for Contrast */}
                <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#061D24]/90 via-[#061D24]/80 to-[#061D24]/95 backdrop-blur-[2px]"></div>

                {/* Background Depth Accents */}
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#90C2E7]/10 rounded-full blur-[150px] animate-aura pointer-events-none z-[2]"></div>
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#22819A]/15 rounded-full blur-[100px] animate-subtle-pulse pointer-events-none z-[2]"></div>

                {/* Subtle Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none z-[2]" style={{ backgroundImage: `radial-gradient(#90C2E7 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>

                <div className="max-w-7xl mx-auto relative z-10 w-full">
                    <div className="text-center mb-24 space-y-6">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-sm mx-auto">
                            <span className="text-[9px] font-black text-[#90C2E7] uppercase tracking-[0.3em]">Operational Logic</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight italic">
                            The Synthesis <span className="text-[#90C2E7] drop-shadow-[0_0_15px_rgba(144,194,231,0.5)]">Protocol</span>
                        </h2>
                        <div className="w-24 h-1.5 bg-gradient-to-r from-[#22819A] to-[#90C2E7] mx-auto rounded-full"></div>
                        <p className="text-[12px] font-black text-[#90C2E7]/80 uppercase tracking-[0.5em]">Three stages to evaluative excellence</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 relative">
                        {/* Connecting Visual Path */}
                        <div className="hidden md:block absolute top-[25%] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#90C2E7]/20 to-transparent z-0"></div>

                        {[
                            { step: "01", title: "Ingestion", desc: "Upload syllabus vectors. Our engine parses hierarchical nodes and metadata.", icon: Upload, color: "#90C2E7" },
                            { step: "02", title: "Synthesis", desc: "AI generates question sets filtered by cognitive levels and mark weights.", icon: Zap, color: "#90C2E7" },
                            { step: "03", title: "Deployment", desc: "Generate professional, encrypted PDFs ready for institutional distribution.", icon: FileText, color: "#90C2E7" }
                        ].map((p, i) => (
                            <div key={i} className="relative group z-10 flex flex-col items-center md:items-start text-center md:text-left transition-all duration-500">
                                {/* Giant Background Number with Glassmorphism Effect */}
                                <div className="text-9xl font-black text-white/5 absolute -top-16 -left-8 tracking-tighter group-hover:text-white/10 transition-all duration-700 uppercase italic pointer-events-none group-hover:-translate-y-4">
                                    {p.step}
                                </div>

                                <div className="relative space-y-10 group-hover:translate-x-2 transition-transform duration-500">
                                    {/* Icon Module - Premium Glassmorphism - Dark Mode */}
                                    <div className="w-20 h-20 bg-black/40 backdrop-blur-xl rounded-[32px] flex items-center justify-center text-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border border-white/10 relative overflow-hidden group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
                                        <div className="relative z-10">
                                            <p.icon className={`w-9 h-9 ${i === 1 ? 'animate-pulse' : ''}`} style={{ color: p.color }} />
                                        </div>
                                        {/* Corner Accent */}
                                        <div className="absolute top-0 right-0 w-6 h-6 bg-[#90C2E7]/10 rounded-bl-2xl"></div>
                                    </div>

                                    <div className="space-y-4 relative">
                                        <div className="flex items-center gap-3 justify-center md:justify-start">
                                            <div className="h-[2px] w-6 bg-[#90C2E7]/30"></div>
                                            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter group-hover:text-[#90C2E7] transition-colors duration-300">
                                                {p.title}
                                            </h3>
                                        </div>
                                        <p className="text-[12px] font-bold text-white/70 uppercase tracking-wide leading-relaxed max-w-xs group-hover:text-white/90 transition-colors">
                                            {p.desc}
                                        </p>

                                        {/* Bottom Action Hint */}
                                        <div className="pt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                                            <div className="w-8 h-[1px] bg-[#90C2E7]"></div>
                                            <span className="text-[8px] font-black text-[#90C2E7] uppercase tracking-[0.3em]">Protocol Phase {p.step}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Optimized Services Grid - Stretched and Compatible - Enhanced Aesthetics */}
            <section className="py-24 px-6 md:px-12 max-w-full mx-auto bg-[#F4F9FB] border-t border-[#22819A]/5 relative overflow-hidden">
                {/* Subtle Texture/Background Accent */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#90C2E7]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 relative z-10">
                    <div className="space-y-6 max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-[#22819A]/10 px-3 py-1 rounded-full border border-[#22819A]/20">
                            <span className="text-[10px] font-black text-[#0B2D36] uppercase tracking-[0.2em]">Our Ecosystem</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-[#0B2D36] tracking-tight uppercase italic leading-none">The Core <br /> <span className="text-[#22819A]">Ecosystem</span></h2>
                        <p className="text-[#154B59] font-bold uppercase tracking-[0.2em] text-[12px] leading-relaxed border-l-4 border-[#22819A] pl-8">
                            A precision-engineered platform designed to handle the entire lifecycle of evaluation synthesis within an elite institutional framework.
                        </p>
                    </div>
                    <div className="bg-[#0B2D36] px-10 py-5 rounded-3xl border-b-8 border-[#041216] shadow-2xl hover:scale-105 transition-transform cursor-default">
                        <span className="text-[11px] font-black text-white uppercase tracking-[0.5em]">6 Modular Components</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto relative z-10">
                    {[
                        {
                            title: "Smart Extraction",
                            desc: "Automatically reads and organizes your syllabus topics to create structured question maps.",
                            icon: Layers,
                            color: "#22819A"
                        },
                        {
                            title: "Contextual Search",
                            desc: "Securely finds relevant questions from academic sources to build high-quality test banks.",
                            icon: Library,
                            color: "#90C2E7"
                        },
                        {
                            title: "Granular Controls",
                            desc: "Easily set marks, difficulty levels, and pattern styles to match your exact exam requirements.",
                            icon: Filter,
                            color: "#22819A"
                        },
                        {
                            title: "High-Fidelity PDF",
                            desc: "Instantly create professional, ready-to-print question papers with your institution's branding.",
                            icon: FileText,
                            color: "#90C2E7"
                        },
                        {
                            title: "Secure Vault",
                            desc: "Safe and organized storage for all your past question papers and sensitive syllabus data.",
                            icon: Layout,
                            color: "#22819A"
                        },
                        {
                            title: "Lightning Fast",
                            desc: "Experience near-instant generation, creating multiple unique paper sets in a fraction of a second.",
                            icon: Zap,
                            color: "#90C2E7"
                        }
                    ].map((feature, i) => (
                        <Card key={i} className="bg-white border-2 border-[#22819A]/20 p-8 rounded-[40px] shadow-[0_10px_30px_-10px_rgba(11,45,54,0.1)] hover:shadow-[0_40px_80px_-20px_rgba(11,45,54,0.25)] hover:border-[#154B59] transition-all duration-700 group relative overflow-hidden hover:-translate-y-3">
                            {/* Card Accent Line */}
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#22819A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="w-14 h-14 bg-[#FEF7F8] rounded-2xl flex items-center justify-center text-[#22819A] mb-8 group-hover:scale-110 group-hover:bg-[#0B2D36] group-hover:text-white transition-all duration-500 relative z-10 shadow-sm">
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <div className="space-y-5">
                                <h3 className="text-xl font-black text-[#0B2D36] uppercase italic tracking-tighter leading-none group-hover:translate-x-1 transition-transform">{feature.title}</h3>
                                <p className="text-[#154B59] font-bold uppercase text-[10px] leading-relaxed tracking-wider group-hover:text-black transition-colors">{feature.desc}</p>
                            </div>
                            <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                                <div className="p-2 bg-[#154B59]/5 rounded-full">
                                    <ArrowRight className="w-5 h-5 text-[#154B59]" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Minimal Relatable Footer */}
            {/* Premium Fascinating Footer */}
            <footer className="py-12 px-6 md:px-12 bg-[#0B2D36] relative overflow-hidden text-white/90">
                {/* Background Depth Accents */}
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#22819A]/10 rounded-full blur-[150px] translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#90C2E7 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                        {/* Brand & Mission Segment */}
                        <div className="col-span-1 md:col-span-1 space-y-8">
                            <div className="group cursor-default">
                                <h2 className="text-3xl font-black tracking-tighter italic uppercase group-hover:text-white transition-colors">
                                    QUESTIFY <span className="text-[#22819A] group-hover:drop-shadow-[0_0_15px_rgba(34,129,154,0.5)]">AI</span>
                                </h2>
                                <div className="h-1 w-12 bg-gradient-to-r from-[#22819A] to-transparent mt-2 rounded-full group-hover:w-24 transition-all duration-500"></div>
                            </div>
                            <p className="text-[12px] font-bold text-white/50 leading-relaxed uppercase tracking-wider">
                                Redefining institutional assessment through neural synthesis and operational excellence.
                            </p>
                            <div className="flex items-center gap-4">
                                {[Twitter, Github, Linkedin].map((Icon, i) => (
                                    <Link key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#22819A] hover:scale-110 transition-all duration-300 group">
                                        <Icon className="w-5 h-5 text-white/40 group-hover:text-white" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Navigation Segments */}
                        {[
                            { title: "Protocol", links: ["Syllabus Map", "Neural Search", "PDF Engine", "Security"] },
                            { title: "Company", links: ["About Vision", "Core Team", "Institutional", "Legal"] }
                        ].map((col, i) => (
                            <div key={i} className="space-y-8">
                                <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-[#22819A]">{col.title}</h4>
                                <ul className="space-y-4">
                                    {col.links.map((link, j) => (
                                        <li key={j}>
                                            <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all flex items-center gap-2 group">
                                                <span className="w-0 h-[1px] bg-[#22819A] group-hover:w-4 transition-all duration-300"></span>
                                                {link}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Subscription & Badge Segment */}
                        <div className="space-y-8">
                            <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-[#22819A]">Get Updates</h4>
                            <div className="relative group">
                                <input
                                    type="text"
                                    placeholder="Enter Institutional Email"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-[10px] uppercase font-black tracking-widest outline-none focus:border-[#22819A]/50 focus:bg-white/10 transition-all placeholder:text-white/20"
                                />
                                <button className="absolute right-2 top-2 bottom-2 bg-[#22819A] hover:bg-[#1a6073] px-4 rounded-xl transition-colors">
                                    <ArrowRight className="w-4 h-4 text-white" />
                                </button>
                            </div>
                            <div className="pt-4">
                                <div className="inline-flex items-center gap-3 bg-white/5 px-4 py-2 rounded-2xl border border-white/10 opacity-60 hover:opacity-100 transition-opacity cursor-default group">
                                    <div className="w-2 h-2 bg-[#22819A] rounded-full animate-pulse shadow-[0_0_10px_rgba(34,129,154,1)]"></div>
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Operational Status: Optimal</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
                        <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">
                            © 2026 QUESTIFY AI. All Rights Reserved. Engineered for excellence.
                        </p>
                        <div className="flex gap-8">
                            <Link href="#" className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] hover:text-[#22819A]">Privacy Protocol</Link>
                            <Link href="#" className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] hover:text-[#22819A]">Terms of Operations</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
