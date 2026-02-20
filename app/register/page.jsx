"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, BookOpen } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function RegisterPage() {
    const router = useRouter();
    const { register, user, loading: authLoading } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            router.push("/dashboard");
        }
    }, [user, router]);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess(false);

        const formData = new FormData(e.currentTarget);
        const name = formData.get("name");
        const email = formData.get("email");
        const mobile = formData.get("mobile");
        const facultyCode = formData.get("facultyCode");
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");
        const idProofFile = formData.get("idProof");

        if (!name || !email || !password || !confirmPassword || !mobile || !facultyCode || !idProofFile) {
            setError("Please fill in all fields including ID Proof");
            setLoading(false);
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            // 1. Upload ID Proof
            const uploadFormData = new FormData();
            uploadFormData.append("file", idProofFile);

            const uploadResponse = await fetch("/api/upload", {
                method: "POST",
                body: uploadFormData,
            });

            if (!uploadResponse.ok) {
                const uploadData = await uploadResponse.json();
                throw new Error(uploadData.message || "Failed to upload ID proof");
            }

            const { url: idProofUrl } = await uploadResponse.json();

            // 2. Register with ID Proof URL
            await register(email, password, { name, mobile, facultyCode, role: 'faculty', idProofUrl });

            setSuccess(true);
            setTimeout(() => {
                router.push("/login");
            }, 2000);
        } catch (err) {
            setError(err?.message || "Registration failed. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FEF7F8] flex flex-col items-center justify-center p-6 md:p-12">
            {/* Back Button */}
            <div className="absolute top-8 left-8">
                <Link href="/">
                    <Button variant="ghost" size="icon" className="rounded-full bg-white shadow-sm border border-[#CDD4DD]/20 hover:bg-[#90C2E7]/20 transition-all text-[#22819A]">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                    </Button>
                </Link>
            </div>

            <Card className="w-full max-w-[1000px] bg-[#22819A] border-[#CDD4DD]/30 shadow-2xl shadow-[#CDD4DD]/10 rounded-[40px] overflow-hidden border-2 flex flex-col md:flex-row min-h-[640px]">
                {/* Left Side: Branding & Features */}
                <div className="md:w-[45%] p-12 text-white relative flex flex-col justify-between overflow-hidden">
                    {/* Abstract background circles */}
                    <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[100%] pointer-events-none opacity-20">
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-[#90C2E7] rounded-[64px] rotate-45"></div>
                        <div className="absolute top-1/3 left-1/3 w-64 h-64 border border-[#90C2E7] rounded-[48px] -rotate-12"></div>
                    </div>

                    <div className="relative z-10 space-y-12">
                        <div className="space-y-4">
                            <h1 className="text-4xl font-black tracking-tighter leading-tight uppercase italic">QUESTIFY</h1>
                            <p className="text-[#90C2E7] font-black uppercase text-xs tracking-widest leading-relaxed max-w-xs opacity-80">
                                the question paper generator
                            </p>
                        </div>

                        <ul className="space-y-6">
                            {[
                                "Smart Syllabus Analysis",
                                "Fast Paper Generation",
                                "Secure Database"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-4 font-black text-[11px] uppercase tracking-widest">
                                    <div className="bg-[#22819A] p-2 rounded-xl shadow-lg shadow-black/10 border border-[#90C2E7]/20">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right Side: Register Form */}
                <div className="flex-1 p-12 md:p-16 flex flex-col justify-center bg-white md:rounded-[32px] md:m-2">
                    <div className="mb-10 text-center md:text-left">
                        <h1 className="text-4xl font-black text-[#22819A] mb-3 uppercase italic tracking-tighter">Join us</h1>
                        <p className="text-[#90C2E7] font-black uppercase text-[11px] tracking-widest opacity-60">enter your details....</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-5 bg-red-50 border-2 border-red-100 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
                            <AlertCircle className="w-6 h-6 text-red-600" />
                            <p className="text-xs font-black text-red-600 uppercase tracking-widest">{error}</p>
                        </div>
                    )}

                    {success && (
                        <div className="mb-8 p-5 bg-green-50 border-2 border-green-100 rounded-2xl flex items-center gap-4 animate-in fade-in zoom-in duration-300">
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                            <p className="text-xs font-black text-green-600 uppercase tracking-widest">Account Created! Transitioning...</p>
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="space-y-2">
                            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">full name</Label>
                            <Input
                                name="name"
                                type="text"
                                placeholder="Enter full name"
                                disabled={loading || success}
                                className="h-12 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-4"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">email</Label>
                            <Input
                                name="email"
                                type="email"
                                placeholder="Enter email"
                                disabled={loading || success}
                                className="h-12 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-4"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">password</Label>
                                <Input
                                    name="password"
                                    type="password"
                                    placeholder="••••••••"
                                    disabled={loading || success}
                                    className="h-12 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-4"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">confirm password</Label>
                                <Input
                                    name="confirmPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    disabled={loading || success}
                                    className="h-12 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-4"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">faculty id</Label>
                                <Input
                                    name="facultyCode"
                                    type="text"
                                    placeholder="Enter faculty id"
                                    disabled={loading || success}
                                    className="h-12 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-4"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">phone</Label>
                                <Input
                                    name="mobile"
                                    type="tel"
                                    placeholder="Enter phone number"
                                    disabled={loading || success}
                                    className="h-12 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-4"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1 flex justify-between items-center">
                                <span>Upload ID Proof (PDF)</span>
                                <span className="text-[9px] lowercase opacity-60 tracking-normal normal-case italic">* required</span>
                            </Label>
                            <Input
                                name="idProof"
                                type="file"
                                accept=".pdf"
                                required
                                disabled={loading || success}
                                className="h-12 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-xl border-2 text-[#22819A] font-black file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-[#22819A] file:text-white hover:file:bg-[#22819A]/80 cursor-pointer pt-2"
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-14 bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black rounded-xl shadow-xl shadow-[#90C2E7]/20 transition-all active:scale-95 uppercase tracking-[0.2em] mt-4"
                            disabled={loading || success}
                        >
                            {loading ? "Registering..." : success ? "Verified" : "sign up"}
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-[11px] font-black text-[#90C2E7] uppercase tracking-[0.2em]">
                        already have an account?{" "}
                        <Link href="/login" className="text-[#22819A] hover:text-[#22819A]/80 transition-all font-black ml-1 italic underline decoration-2 underline-offset-4 lowercase">
                            login
                        </Link>
                    </p>
                </div>
            </Card>
        </div>
    );
}
