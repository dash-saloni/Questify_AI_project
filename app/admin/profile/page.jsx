"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    User, Mail, Smartphone, Hash,
    Save, X, Loader2, KeyRound, ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useAuth } from "@/lib/AuthContext";
import { AppLayout } from "@/app/layout/AppLayout";

export default function AdminProfilePage() {
    const { user, updateUser, loading: authLoading } = useAuth();
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!authLoading && !user) {
            router.push("/login");
            return;
        }
        if (user) {
            // Admin profile might not need complex fetching if details are in user object
            // but we'll try to fetch for consistency if there's an API
            fetchProfile();
        }
    }, [user, authLoading]);

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const targetId = user.id || user.facultyCode;
            const response = await fetch(`/api/auth/profile?userId=${targetId}`);
            if (response.ok) {
                const data = await response.json();
                setFormData({
                    name: data.name || "",
                    email: data.email || "",
                    mobile: data.mobile || "",
                    password: "",
                    confirmPassword: "",
                });
            } else {
                // Fallback to auth user data
                setFormData({
                    name: user.name || "",
                    email: user.email || "",
                    mobile: user.mobile || "",
                    password: "",
                    confirmPassword: "",
                });
            }
        } catch (error) {
            console.error("Failed to fetch profile:", error);
            // Fallback
            setFormData({
                name: user.name || "",
                email: user.email || "",
                mobile: user.mobile || "",
                password: "",
                confirmPassword: "",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();

        if (formData.password && formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }

        setSaving(true);
        try {
            const targetId = user.id || user.facultyCode;

            const response = await fetch("/api/auth/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    facultyCode: targetId,
                    name: formData.name,
                    email: formData.email,
                    mobile: formData.mobile,
                    password: formData.password,
                }),
            });

            if (response.ok) {
                toast.success("Admin profile updated successfully!");
                updateUser({
                    name: formData.name,
                    email: formData.email,
                    mobile: formData.mobile,
                });
                setFormData(prev => ({ ...prev, password: "", confirmPassword: "" }));
            } else {
                const errorData = await response.json();
                toast.error(errorData.message || "Failed to update profile");
            }
        } catch (error) {
            console.error("Update profile error:", error);
            toast.error("An error occurred");
        } finally {
            setSaving(false);
        }
    };

    if (authLoading || loading) {
        return (
            <AppLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                    <Loader2 className="w-12 h-12 text-[#22819A] animate-spin" />
                    <p className="text-xs font-black text-[#22819A] uppercase tracking-[0.3em] opacity-40">Accessing Command Center...</p>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <form onSubmit={handleSave} className="space-y-8 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Box 1: Core Details */}
                    <Card className="bg-white p-8 rounded-[40px] shadow-2xl shadow-[#90C2E7]/10 border-[#22819A] border-2 backdrop-blur-md relative overflow-hidden flex flex-col gap-6">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#90C2E7]/10 to-transparent rounded-bl-full pointer-events-none" />

                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 bg-[#22819A]/10 text-[#22819A] rounded-2xl flex items-center justify-center shadow-inner">
                                <User className="w-6 h-6" />
                            </div>
                            <h2 className="text-xl font-black text-[#22819A] italic tracking-tight uppercase leading-none">Admin Identity</h2>
                        </div>

                        <div className="space-y-6 flex-1">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                                        <Hash className="w-3.5 h-3.5" /> Admin Mode
                                    </Label>
                                    <Input
                                        readOnly
                                        value="INSTITUTIONAL_ROOT"
                                        className="h-12 bg-[#FEF7F8]/50 border-[#22819A]/10 border-2 rounded-xl text-[12px] font-black tracking-widest text-black/60 opacity-80 cursor-not-allowed"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                                        <Smartphone className="w-3.5 h-3.5" /> Mobile Number
                                    </Label>
                                    <Input
                                        required
                                        value={formData.mobile}
                                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                        className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight text-black focus:border-[#22819A] transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                                    <User className="w-3.5 h-3.5" /> Full Name
                                </Label>
                                <Input
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight text-black focus:border-[#22819A] transition-all shadow-sm"
                                />
                            </div>
                        </div>
                    </Card>

                    {/* Box 2: Account & Security */}
                    <Card className="bg-white p-8 rounded-[40px] shadow-2xl shadow-[#90C2E7]/10 border-[#22819A] border-2 backdrop-blur-md relative overflow-hidden flex flex-col gap-6">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#22819A]/5 to-transparent rounded-bl-full pointer-events-none" />

                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 bg-[#22819A]/10 text-[#22819A] rounded-2xl flex items-center justify-center shadow-inner">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h2 className="text-xl font-black text-[#22819A] italic tracking-tight uppercase leading-none">Security Center</h2>
                        </div>

                        <div className="space-y-6 flex-1">
                            <div className="space-y-2">
                                <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                                    <Mail className="w-3.5 h-3.5" /> Email Address
                                </Label>
                                <Input
                                    required
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight text-black focus:border-[#22819A] transition-all shadow-sm"
                                />
                            </div>

                            <div className="pt-4 border-t-2 border-[#FEF7F8]">
                                <p className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                    <KeyRound className="w-3.5 h-3.5" /> Update Access Password
                                </p>

                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-1">New Password</Label>
                                        <Input
                                            type="password"
                                            placeholder="Leave blank to keep current"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight text-black placeholder:text-slate-300 focus:border-[#22819A] transition-all shadow-sm"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-1">Confirm New Password</Label>
                                        <Input
                                            type="password"
                                            placeholder="Verify your new password"
                                            value={formData.confirmPassword}
                                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                            className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight text-black placeholder:text-slate-300 focus:border-[#22819A] transition-all shadow-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto pt-4 flex items-center gap-3 text-[#90C2E7]">
                            <ShieldCheck className="w-5 h-5 opacity-40" />
                        </div>
                    </Card>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-end items-center gap-5 pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push("/admin")}
                        className="h-14 px-8 border-2 border-[#dc2626]/30 text-[#dc2626] hover:bg-[#dc2626]/5 font-black uppercase tracking-[0.2em] text-[11px] rounded-2xl transition-all"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={saving}
                        className="h-14 px-12 bg-[#22819A] hover:bg-[#22819A]/90 text-white rounded-2xl font-black uppercase tracking-[0.25em] text-[11px] shadow-2xl shadow-[#22819A]/30 transition-all hover:scale-[1.05] active:scale-95 flex items-center gap-3"
                    >
                        {saving ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Synchronizing...
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4" />
                                Save Changes
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </AppLayout>
    );
}
