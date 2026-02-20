"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Mail, Lock, AlertCircle, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push(user.user_metadata?.role === "admin" ? "/admin" : "/dashboard");
    }
  }, [user, router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email || !password) {
      setError("Please enter email and password");
      setLoading(false);
      return;
    }

    try {
      const data = await login(email, password);
      if (data?.user) {
        const role = data.user.user_metadata?.role || "faculty";
        router.push(role === "admin" ? "/admin" : "/dashboard");
      }
    } catch (err) {
      // Assuming the error object from useAuth().login might contain a message
      // indicating verification status, or a specific error code.
      // This part is an interpretation based on the provided snippet's intent.
      if (err?.message && err.message.includes("not verified")) {
        alert("You are not verified by the admin yet. Please wait for them to verify your account.");
        setError("Account not verified. Please wait for admin approval.");
      } else {
        setError(err?.message || "Login failed. Please check your credentials.");
      }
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

        {/* Right Side: Login Form */}
        <div className="flex-1 p-16 flex flex-col justify-center bg-white md:rounded-[32px] md:m-2">
          <div className="mb-12 text-center md:text-left">
            <h1 className="text-4xl font-black text-[#22819A] mb-3 uppercase italic tracking-tighter">Welcome back</h1>
            <p className="text-[#90C2E7] font-black uppercase text-[11px] tracking-widest opacity-60">enter your credentials</p>
          </div>

          {error && (
            <div className="mb-8 p-5 bg-red-50 border-2 border-red-100 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <p className="text-xs font-black text-red-600 uppercase tracking-widest">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">Email</Label>
              <Input
                name="email"
                type="email"
                placeholder="Enter registered email"
                className="h-14 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-2xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-6"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-[#22819A] ml-1">Password</Label>
              <Input
                name="password"
                type="password"
                placeholder="Enter security key"
                className="h-14 bg-[#90C2E7]/10 border-[#CDD4DD]/20 rounded-2xl border-2 text-[#22819A] font-black placeholder:text-[#90C2E7]/40 focus:ring-[#90C2E7]/20 transition-all px-6"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-16 bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black rounded-2xl shadow-xl shadow-[#90C2E7]/20 transition-all active:scale-95 uppercase tracking-[0.2em]"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="mt-10 text-center text-[11px] font-black text-[#90C2E7] uppercase tracking-[0.2em]">
            Don't have an account?{" "}
            <Link href="/register" className="text-[#22819A] hover:text-[#22819A]/80 transition-all font-black ml-1 italic underline decoration-2 underline-offset-4 lowercase">
              signup
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
