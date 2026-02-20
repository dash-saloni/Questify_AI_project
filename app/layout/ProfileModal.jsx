"use client";

import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Smartphone, Hash, FileText, LayoutGrid, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/AuthContext";

export const ProfileModal = ({ isOpen, onClose, user }) => {
    const { updateUser } = useAuth();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        idProofUrl: "",
    });
    const [idProofFile, setIdProofFile] = useState(null);
    const [metrics, setMetrics] = useState({
        totalPapers: 0,
        totalQuestions: 0,
    });
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isOpen && user) {
            fetchProfile();
        }
    }, [isOpen, user]);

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
                    idProofUrl: data.idProofUrl || "",
                });
                setMetrics({
                    totalPapers: data.totalPapers || 0,
                    totalQuestions: data.totalQuestions || 0,
                });
            }
        } catch (error) {
            console.error("Failed to fetch profile:", error);
            toast.error("Failed to load profile details");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const targetId = user.id || user.facultyCode;
            let currentIdProofUrl = formData.idProofUrl;

            // 1. Upload new ID proof if selected
            if (idProofFile) {
                const uploadFormData = new FormData();
                uploadFormData.append("file", idProofFile);

                const uploadResponse = await fetch("/api/upload", {
                    method: "POST",
                    body: uploadFormData,
                });

                if (uploadResponse.ok) {
                    const uploadData = await uploadResponse.json();
                    currentIdProofUrl = uploadData.url;
                } else {
                    toast.error("Failed to upload new ID proof");
                    setSaving(false);
                    return;
                }
            }

            // 2. Update profile
            const response = await fetch("/api/auth/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    facultyCode: targetId,
                    ...formData,
                    idProofUrl: currentIdProofUrl,
                }),
            });

            if (response.ok) {
                toast.success("Profile updated successfully!");
                updateUser({ ...formData, idProofUrl: currentIdProofUrl });
                // Reset password field after save
                setFormData(prev => ({ ...prev, password: "" }));
                onClose();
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

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent showCloseButton={false} className="bg-[#FEF7F8] border-[#22819A] border-2 rounded-[40px] p-10 max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
                <DialogHeader className="relative">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#22819A] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#22819A]/20">
                                <User className="w-6 h-6" />
                            </div>
                            <DialogTitle className="text-3xl font-black text-[#22819A] italic tracking-tighter uppercase">
                                Update Profile
                            </DialogTitle>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center text-white transition-all active:scale-95 shadow-lg shadow-red-500/20"
                        >
                            <X className="w-5 h-5 stroke-[3]" />
                        </button>
                    </div>
                </DialogHeader>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="w-10 h-10 text-[#22819A] animate-spin" />
                        <p className="text-[10px] font-black text-[#22819A] uppercase tracking-widest opacity-40">Synchronizing Identity...</p>
                    </div>
                ) : (
                    <form onSubmit={handleSave} className="space-y-6 mt-6">
                        {/* Identity Details - Single Column Layout */}
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <User className="w-3.5 h-3.5" /> Full Name
                                </Label>
                                <Input
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight focus:border-[#22819A] transition-all shadow-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <Mail className="w-3.5 h-3.5" /> Email Address
                                </Label>
                                <Input
                                    required
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight focus:border-[#22819A] transition-all shadow-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <Hash className="w-3.5 h-3.5" /> Update Password
                                </Label>
                                <Input
                                    type="password"
                                    placeholder="Leave blank to keep current"
                                    value={formData.password || ""}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight focus:border-[#22819A] transition-all shadow-sm"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {user?.role !== 'admin' && (
                                    <div className="space-y-1.5">
                                        <Label className="text-[11px] font-black text-[#90C2E7] uppercase tracking-widest ml-1 flex items-center gap-2">
                                            <Hash className="w-3.5 h-3.5" /> Faculty ID
                                        </Label>
                                        <Input
                                            readOnly
                                            value={user?.facultyCode || user?.id}
                                            className="h-12 bg-white/50 border-[#22819A]/10 border-2 rounded-xl text-[12px] font-black tracking-widest opacity-60 cursor-not-allowed"
                                        />
                                    </div>
                                )}

                                <div className={`space-y-1.5 ${user?.role === 'admin' ? 'md:col-span-2' : ''}`}>
                                    <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-widest ml-1 flex items-center gap-2">
                                        <Smartphone className="w-3.5 h-3.5" /> Mobile Number
                                    </Label>
                                    <Input
                                        required
                                        value={formData.mobile}
                                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                        className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[12px] font-black tracking-tight focus:border-[#22819A] transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            {user?.role !== 'admin' && (
                                <div className="space-y-1.5">
                                    <Label className="text-[11px] font-black text-[#22819A] uppercase tracking-widest ml-1 flex items-center justify-between">
                                        <span className="flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> ID Proof (PDF)</span>
                                        {formData.idProofUrl && (
                                            <a
                                                href={formData.idProofUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[11px] bg-[#22819A]/10 px-4 py-1.5 rounded-full text-[#22819A] font-black underline hover:bg-[#22819A]/20 uppercase italic tracking-tighter transition-all"
                                            >
                                                view current
                                            </a>
                                        )}
                                    </Label>
                                    <Input
                                        type="file"
                                        accept=".pdf"
                                        onChange={(e) => setIdProofFile(e.target.files[0])}
                                        className="h-12 bg-white border-[#22819A]/20 border-2 rounded-xl text-[10px] font-black file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-[#22819A] file:text-white hover:file:bg-[#22819A]/80 cursor-pointer pt-2"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Performance Metrics - Side by Side (Hide for Admin) */}
                        {user?.role !== 'admin' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                <div className="bg-white border-2 border-[#22819A]/10 p-6 rounded-3xl group transition-all hover:border-[#22819A]/30 shadow-sm text-center">
                                    <p className="text-[12px] font-black text-[#22819A] uppercase tracking-widest">
                                        Total Papers: <span className="italic text-2xl ml-1 text-[#22819A]">{metrics.totalPapers}</span>
                                    </p>
                                </div>

                                <div className="bg-white border-2 border-[#22819A]/10 p-6 rounded-3xl group transition-all hover:border-[#22819A]/30 shadow-sm text-center">
                                    <p className="text-[12px] font-black text-[#22819A] uppercase tracking-widest">
                                        Total Questions: <span className="italic text-2xl ml-1 text-[#22819A]">{metrics.totalQuestions}</span>
                                    </p>
                                </div>
                            </div>
                        )}

                        <DialogFooter className="mt-8 sm:justify-start gap-4 border-t border-[#22819A]/10 pt-8 pb-4">
                            <Button
                                type="submit"
                                disabled={saving}
                                className="h-14 bg-[#22819A] hover:bg-[#22819A]/90 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-[#22819A]/20 flex-1 transition-all hover:scale-[1.02] active:scale-95"
                            >
                                {saving ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Committing Changes...</> : "Save Changes"}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onClose}
                                className="h-14 border-2 border-[#22819A] text-[#22819A] hover:bg-[#22819A]/5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] px-8"
                            >
                                Cancel
                            </Button>
                        </DialogFooter>
                    </form>
                )}
                <style jsx>{`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 6px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: transparent;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: #22819A20;
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: #22819A40;
                    }
                `}</style>
            </DialogContent>
        </Dialog>
    );
};
