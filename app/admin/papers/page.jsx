"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Search,
    Download,
    Trash2,
    FileText,
    User as UserIcon,
    AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AppLayout } from "@/app/layout/AppLayout";
import { toast } from "sonner";
import { useAuth } from "@/lib/AuthContext";

export default function AdminPapersPage() {
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();
    const [papers, setPapers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchPapers = async () => {
        try {
            setLoading(true);
            const token = sessionStorage.getItem("kaagaz_token");
            const response = await fetch("/api/admin/papers", {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();

            if (response.ok) {
                console.log("Fetched papers:", data);
                setPapers(data);
            } else {
                toast.error(`Error: ${data.details || data.error || "Failed to fetch papers"}`);
            }
        } catch (error) {
            console.error("Fetch papers error:", error);
            toast.error("An error occurred while fetching papers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (authLoading) return;

        if (!user || user.role !== "admin") {
            router.push("/dashboard");
            return;
        }

        fetchPapers();
    }, [user, authLoading, router]);

    const handleDelete = async (paperId) => {
        if (!confirm("Are you sure you want to delete this question paper? This action cannot be undone.")) {
            return;
        }

        try {
            const token = sessionStorage.getItem("kaagaz_token");
            const response = await fetch(`/api/admin/papers?id=${paperId}`, {
                method: "DELETE",
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                toast.success("Paper deleted successfully");
                setPapers(papers.filter(p => p.id !== paperId));
            } else {
                const data = await response.json();
                toast.error(data.error || "Failed to delete paper");
            }
        } catch (error) {
            console.error("Delete paper error:", error);
            toast.error("An error occurred while deleting the paper");
        }
    };

    const handleDownload = async (paperId) => {
        try {
            toast.loading("Fetching paper archives...");
            const token = sessionStorage.getItem("kaagaz_token");
            const response = await fetch(`/api/admin/papers?id=${paperId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const paper = await response.json();

                // Format content for download
                const content = `
KAAGAZ AI - QUESTION PAPER ARCHIVE
-----------------------------------------------------------
Subject: ${paper.subject} (${paper.subjectCode || 'N/A'})
Exam Type: ${paper.examType}
Total Marks: ${paper.totalMarks}
Duration: ${paper.duration} Minutes
Generated On: ${new Date(paper.createdAt).toLocaleString()}
-----------------------------------------------------------

${paper.questions.map((q, idx) => `
Q${idx + 1}. [${q.sectionName}]
${q.text}
[Marks: ${q.marks}]
`).join('\n')}

-----------------------------------------------------------
End of Document
`;

                const blob = new Blob([content], { type: "text/plain" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `${paper.subjectCode || 'Paper'}_${paper.examType.replace(/\s+/g, '_')}.txt`;
                link.click();

                toast.dismiss();
                toast.success("Download protocol initiated");
            } else {
                toast.dismiss();
                toast.error("Failed to retrieve paper data");
            }
        } catch (error) {
            console.error("Download error:", error);
            toast.dismiss();
            toast.error("Quantum link failure during download");
        }
    };

    const filteredPapers = papers.filter(paper => {
        const subject = (paper.subject || "").toLowerCase();
        const userName = (paper.userName || "").toLowerCase();
        const subjectCode = (paper.subjectCode || "").toLowerCase();
        const search = searchTerm.toLowerCase();

        return subject.includes(search) ||
            userName.includes(search) ||
            subjectCode.includes(search);
    });

    const formatDate = (dateStr) => {
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return "N/A";
            return {
                date: date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                time: date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true })
            };
        } catch (e) {
            return "N/A";
        }
    };

    if (authLoading || loading) {
        return (
            <AppLayout user={user}>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#22819A]"></div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout user={user}>
            <div className="space-y-8">
                {/* Search */}
                <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="relative w-full md:w-96 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#90C2E7] group-focus-within:text-[#22819A] transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by paper name or user..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border-2 border-[#CDD4DD]/20 rounded-2xl py-4 pl-12 pr-6 text-[#22819A] font-medium focus:outline-none focus:border-[#22819A] transition-all shadow-sm italic placeholder:text-[#90C2E7]/50"
                        />
                    </div>
                    <Button
                        onClick={fetchPapers}
                        className="bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black rounded-2xl px-8 h-12 uppercase tracking-widest text-[10px] shadow-lg shadow-[#22819A]/20"
                    >
                        Refresh Data
                    </Button>
                </div>

                {/* Papers List */}
                <Card className="bg-white border-2 border-[#22819A]/10 shadow-xl rounded-[40px] overflow-hidden py-0">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-[#22819A]">
                                    <th className="px-8 py-6 text-left text-[13px] font-black text-white uppercase tracking-[0.2em] first:rounded-tl-[38px]">Paper Details</th>
                                    <th className="px-8 py-6 text-left text-[13px] font-black text-white uppercase tracking-[0.2em]">Paper Code</th>
                                    <th className="px-8 py-6 text-left text-[13px] font-black text-white uppercase tracking-[0.2em]">Generated By</th>
                                    <th className="px-8 py-6 text-left text-[13px] font-black text-white uppercase tracking-[0.2em]">Date & Time</th>
                                    <th className="px-8 py-6 text-center text-[13px] font-black text-white uppercase tracking-[0.2em] last:rounded-tr-[38px]">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#CDD4DD]/10">
                                {filteredPapers.length > 0 ? (
                                    filteredPapers.map((paper) => (
                                        <tr key={paper.id} className="group hover:bg-[#90C2E7]/5 transition-all duration-300">
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[#22819A] font-black text-lg italic leading-tight group-hover:translate-x-1 transition-transform">{paper.subject}</span>
                                                    <span className="text-[12px] font-black text-[#90C2E7] uppercase tracking-widest">{paper.examType}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-[#22819A] font-black tracking-widest text-[13px] opacity-70">
                                                {paper.subjectCode}
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-lg bg-[#90C2E7]/10 flex items-center justify-center text-[#22819A]">
                                                        <UserIcon className="w-4 h-4" />
                                                    </div>
                                                    <span className="text-[13px] font-black text-[#22819A] uppercase tracking-wider">{paper.userName}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[13px] font-black text-[#22819A] uppercase tracking-tighter">
                                                        {formatDate(paper.createdAt).date || "N/A"}
                                                    </span>
                                                    <span className="text-[11px] font-black text-[#90C2E7] uppercase tracking-[0.2em]">
                                                        {formatDate(paper.createdAt).time || ""}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center justify-center gap-4">
                                                    <button
                                                        onClick={() => handleDownload(paper.id)}
                                                        className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm border border-blue-100"
                                                        title="Download Paper"
                                                    >
                                                        <Download className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(paper.id)}
                                                        className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm border border-red-100"
                                                        title="Delete Paper"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center gap-4 opacity-50">
                                                <FileText className="w-16 h-16 text-[#90C2E7]" />
                                                <p className="text-[#22819A] font-black uppercase tracking-[0.3em] text-[11px]">No question papers found</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </AppLayout>
    );
}
