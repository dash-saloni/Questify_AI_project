"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Search, Eye, Trash2, Download, Printer as Print, Calendar, BookOpen, RotateCcw, X, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AppLayout } from "@/app/layout/AppLayout";
import { useAuth } from "@/lib/AuthContext";
import { mockCourses } from "@/lib/mockData";

export default function HistoryPage() {
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();
    const [papers, setPapers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedPaper, setSelectedPaper] = useState(null);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [isFetching, setIsFetching] = useState(false);

    useEffect(() => {
        if (authLoading) return;

        console.log("HistoryPage: Auth state changed", {
            hasUser: !!user,
            id: user?.id,
            facultyCode: user?.facultyCode
        });

        if (!user) {
            console.log("HistoryPage: No user, redirecting to login");
            router.push("/login");
            return;
        }

        if (user.role === "admin") {
            router.push("/admin");
            return;
        }

        const targetId = user.id || user.facultyCode;
        if (targetId) {
            fetchPapers(targetId);
        } else {
            console.warn("HistoryPage: User object present but lacks ID/facultyCode", user);
        }
    }, [user, authLoading, router]);

    const fetchPapers = async (userId) => {
        const normalizedId = String(userId || "").toLowerCase().trim();
        console.log(`HistoryPage: Initiating fetch for user [${normalizedId}]`);

        if (!normalizedId || normalizedId === "undefined" || normalizedId === "null") {
            console.error("HistoryPage: Aborting fetch - invalid userId string:", normalizedId);
            return;
        }

        setIsFetching(true);
        try {
            const token = sessionStorage.getItem("kaagaz_token");
            const response = await fetch(`/api/history`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                console.log(`HistoryPage: Successfully received ${data.length} papers`);
                setPapers(data);
            } else {
                console.error("HistoryPage: Server error", response.status);
            }
        } catch (error) {
            console.error("HistoryPage: Fetch exception", error);
        } finally {
            setIsFetching(false);
        }
    };

    if (authLoading || !user) {
        return null;
    }

    const filteredPapers = papers.filter(
        (p) =>
            p.courseName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.examType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.subjectId?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = async (id) => {
        if (confirm("Are you sure you want to delete this paper from history?")) {
            try {
                const token = sessionStorage.getItem("kaagaz_token");
                const response = await fetch(`/api/history?id=${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (response.ok) {
                    setPapers(papers.filter((p) => p.id !== id));
                } else {
                    alert("Failed to delete paper");
                }
            } catch (error) {
                console.error("Delete Error:", error);
            }
        }
    };

    const handlePrint = (paper) => {
        const printWindow = window.open("", "_blank");
        printWindow.document.write(`
      <html>
        <head>
          <title>${paper.courseName} - ${paper.examType}</title>
          <style>
            body { font-family: 'Times New Roman', serif; padding: 40px; line-height: 1.6; color: #000; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 10px; }
            .meta { display: flex; justify-content: space-between; margin-bottom: 20px; font-weight: bold; }
            .section { margin-top: 25px; }
            .section-title { font-weight: bold; text-decoration: underline; text-transform: uppercase; margin-bottom: 15px; display: block; }
            .question { margin-bottom: 15px; display: flex; align-items: flex-start; }
            .q-num { min-width: 30px; font-weight: bold; }
            .q-text { flex: 1; text-align: justify; }
            .q-marks { font-style: italic; margin-left: 10px; white-space: nowrap; }
            @media print { .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>${paper.institution || 'Engineering Institute'}</h2>
            <h3>${paper.examType} Examination ${paper.year || new Date().getFullYear()}</h3>
            <p>Subject: ${paper.courseName} (${paper.subjectId})</p>
          </div>
          <div class="meta">
            <span>Time: 3 Hours</span>
            <span>Max Marks: ${paper.totalMarks || 100}</span>
          </div>
          ${paper.questions.reduce((acc, q, idx) => {
            const sectionHeader = (idx === 0 || q.sectionName !== paper.questions[idx - 1].sectionName)
                ? `<div class="section"><span class="section-title">${q.sectionName}</span></div>`
                : '';
            return acc + sectionHeader + `
              <div class="question">
                <span class="q-num">Q${idx + 1}.</span>
                <span class="q-text">${q.text}</span>
                <span class="q-marks">[${q.marks}]</span>
              </div>
            `;
        }, '')}
          <script>window.print();</script>
        </body>
      </html>
    `);
        printWindow.document.close();
    };

    const handleDownload = (paper) => {
        const content = `
${paper.institution || 'Engineering Institute'}
${paper.examType} Examination ${paper.year || new Date().getFullYear()}
Subject: ${paper.courseName} (${paper.subjectId})
Time: 3 Hours | Max Marks: ${paper.totalMarks || 100}

-----------------------------------------------------------

${paper.questions.map((q, idx) => `
Q${idx + 1}. ${q.text}
[Marks: ${q.marks} | Section: ${q.sectionName}]
`).join('\n')}

-----------------------------------------------------------
Generated via Kaagaz AI on ${new Date(paper.generatedAt).toLocaleString()}
    `;

        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${paper.subjectId}_${paper.examType.replace(/\s+/g, '_')}_${new Date().getTime()}.txt`;
        link.click();
    };

    return (
        <AppLayout user={user}>
            <div className="space-y-6">
                {/* Search & Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <Card className="flex-1 bg-white border-[#22819A] p-1 shadow-sm rounded-xl border-2 relative overflow-hidden mb-0">
                        <div className="flex items-center gap-3 px-4 h-12">
                            <Search className="w-4 h-4 text-[#22819A]" />
                            <Input
                                placeholder="Scan vault by domain, code, or synthesis vector..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="border-none bg-transparent text-[#22819A] focus-visible:ring-0 placeholder:text-[#90C2E7]/40 h-full shadow-none text-[10px] font-black uppercase tracking-[0.2em]"
                            />
                        </div>
                    </Card>
                    <Button
                        onClick={() => user && fetchPapers(user.id)}
                        variant="secondary"
                        className="bg-white hover:bg-[#FEF7F8] text-[#22819A] border-2 border-[#22819A] px-6 font-black h-12 rounded-xl uppercase tracking-widest text-[9px] transition-all duration-500 shadow-sm"
                    >
                        <RotateCcw className="w-3.5 h-3.5 mr-2" />
                        Refresh Page
                    </Button>
                    <Button
                        onClick={() => router.push("/dashboard/generate")}
                        className="bg-[#22819A] hover:bg-[#22819A]/90 text-white shadow-xl shadow-[#22819A]/20 px-8 font-black h-12 rounded-xl uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95 text-[10px]"
                    >
                        <FileText className="w-4 h-4 mr-2" />
                        Generate New Paper
                    </Button>
                </div>

                {/* History List */}
                {filteredPapers.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {filteredPapers.map((paper) => (
                            <Card key={paper.id} className="bg-white border-[#22819A] hover:border-[#22819A] transition-all duration-700 hover:shadow-2xl hover:shadow-[#90C2E7]/10 group overflow-hidden rounded-[32px] border-2 shadow-sm relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#90C2E7]/5 to-transparent rounded-bl-full pointer-events-none" />
                                <div className="p-0">
                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <div className="p-4 md:p-5 flex-1 flex items-start gap-5">
                                            <div className="w-12 h-12 rounded-xl bg-[#FEF7F8] flex items-center justify-center border-2 border-[#22819A]/10 group-hover:bg-[#22819A] group-hover:text-white transition-all duration-500 shadow-inner shrink-0 relative overflow-hidden">
                                                <FileText className="w-4 h-4 text-[#22819A] group-hover:text-white relative z-10" />
                                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#90C2E7]/10 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-8 mb-3">
                                                    <h3 className="font-black text-[#22819A] text-lg truncate pr-2 tracking-tighter uppercase italic group-hover:text-[#22819A] transition-colors">
                                                        {paper.courseName}
                                                    </h3>
                                                    <span className="shrink-0 text-[8px] font-black text-white bg-[#22819A] px-2.5 py-1 rounded-md uppercase tracking-[0.2em] shadow-lg shadow-[#22819A]/10">
                                                        {paper.subjectId}
                                                    </span>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-[11px] text-[#22819A] font-black uppercase tracking-[0.2em] opacity-80">
                                                    <span className="flex items-center gap-3">
                                                        <BookOpen className="w-4 h-4 text-[#90C2E7]" />
                                                        {paper.examType}
                                                    </span>
                                                    <span className="flex items-center gap-3">
                                                        <Calendar className="w-4 h-4 text-[#90C2E7]" />
                                                        {new Date(paper.generatedAt).toLocaleDateString(undefined, {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric'
                                                        })}
                                                    </span>
                                                    <span className="flex items-center gap-3 text-[#22819A]">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#90C2E7]" />
                                                        {paper.questions?.length || 0} Questions
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="px-6 py-4 md:py-0 flex items-center gap-2.5 border-t md:border-t-0 border-[#22819A]/10 relative z-20">
                                            <Button
                                                onClick={() => {
                                                    setSelectedPaper(paper);
                                                    setIsPreviewOpen(true);
                                                }}
                                                className="h-9 bg-[#22819A] hover:bg-[#22819A]/90 text-white transition-all duration-500 font-black uppercase tracking-[0.2em] text-[8px] px-4 rounded-lg shadow-md active:scale-95"
                                            >
                                                <Eye className="w-3 h-3 mr-1.5" />
                                                Review
                                            </Button>
                                            <div className="w-px h-6 bg-[#22819A]/10 mx-1 hidden md:block" />
                                            <Button
                                                onClick={() => handleDownload(paper)}
                                                className="h-9 bg-[#22819A] hover:bg-[#22819A]/90 text-white transition-all duration-500 font-black uppercase tracking-[0.2em] text-[8px] px-4 rounded-lg shadow-md active:scale-95"
                                            >
                                                <Download className="w-3 h-3 mr-1.5" />
                                                Export
                                            </Button>
                                            <div className="w-px h-6 bg-[#22819A]/10 mx-1 hidden md:block" />
                                            <Button
                                                onClick={() => handleDelete(paper.id)}
                                                className="h-9 w-9 p-0 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card className="bg-white border-[#22819A] border-dashed border-2 py-10 text-center rounded-[32px] shadow-sm relative overflow-hidden max-w-2xl mx-auto">
                        <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-[#90C2E7]/5 to-transparent rounded-br-full pointer-events-none" />
                        <div className="w-20 h-20 bg-[#FEF7F8] border-2 border-[#22819A]/5 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner group/empty">
                            <FileText className="w-8 h-8 text-[#90C2E7]" />
                        </div>
                        <h3 className="text-2xl font-black text-[#22819A] mb-2 tracking-tight uppercase italic">No History Found</h3>
                        <p className="text-[#90C2E7] max-w-sm mx-auto mb-8 font-bold uppercase tracking-widest text-[10px] leading-relaxed opacity-70 px-6">
                            You haven't generated any question papers yet. Click the button below to create your first one.
                        </p>
                        <Button
                            onClick={() => router.push("/dashboard/generate")}
                            className="bg-[#22819A] hover:bg-[#22819A]/90 text-white px-10 font-black h-12 rounded-xl shadow-xl shadow-[#22819A]/20 transition-all hover:scale-[1.02] active:scale-95 uppercase tracking-wider text-[10px] w-fit mx-auto"
                        >
                            Generate Paper
                        </Button>
                    </Card>
                )}

                {/* Question Preview Modal */}
                {isPreviewOpen && selectedPaper && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
                        <Card className="w-full max-w-2xl bg-white rounded-[32px] overflow-hidden shadow-2xl border-none">
                            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-[#F8FAFC]">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#22819A] text-white rounded-[20px] flex items-center justify-center shadow-lg shadow-[#22819A]/20">
                                        <History className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h1 className="text-4xl font-black text-[#22819A] italic tracking-tight">synthesis archives</h1>
                                        <p className="text-[#90C2E7] font-black uppercase text-[10px] tracking-[0.4em] mt-1 opacity-60">
                                            historical knowledge vectors
                                        </p>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setIsPreviewOpen(false)}
                                    className="rounded-full hover:bg-slate-200"
                                >
                                    <X className="w-5 h-5 text-slate-500" />
                                </Button>
                            </div>
                            <div className="p-8 max-h-[60vh] overflow-y-auto space-y-6">
                                {selectedPaper.questions.map((q, idx) => (
                                    <div key={idx} className="flex gap-4 group">
                                        <div className="w-8 h-8 rounded-lg bg-[#90C2E7]/10 flex items-center justify-center shrink-0 border border-[#CDD4DD]/30 text-[#22819A] font-black text-xs">
                                            {idx + 1}
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-slate-700 text-sm leading-relaxed">{q.text}</p>
                                            <div className="flex gap-3 text-[9px] font-black uppercase tracking-widest text-[#90C2E7]">
                                                <span>Marks: {q.marks}</span>
                                                <span>Section: {q.sectionName}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-6 border-t border-slate-100 bg-[#F8FAFC] flex justify-end">
                                <Button
                                    onClick={() => setIsPreviewOpen(false)}
                                    className="bg-[#22819A] hover:bg-[#22819A]/90 text-white px-8 rounded-xl font-black uppercase tracking-widest text-[11px]"
                                >
                                    Close Preview
                                </Button>
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
