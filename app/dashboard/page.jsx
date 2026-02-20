"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  Plus,
  Clock,
  BarChart3,
  TrendingUp,
  ArrowRight,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AppLayout } from "@/app/layout/AppLayout";
import { useAuth } from "@/lib/AuthContext";
import {
  mockCourses,
  mockQuestionBanks,
  getQuestionBanksForFaculty,
} from "@/lib/mockData";

export default function FacultyDashboard() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [questionBanks, setQuestionBanks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [recentPapers, setRecentPapers] = useState([]);
  const [papersLoading, setPapersLoading] = useState(true);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push("/login");
      return;
    }

    if (user.role === "admin") {
      router.push("/admin");
      return;
    }

    const targetId = user.id || user.facultyCode;

    // Load faculty data
    const facultyCourses = mockCourses.filter((c) => c.faculty === targetId);
    setCourses(facultyCourses);

    const facultyBanks = getQuestionBanksForFaculty(targetId);
    setQuestionBanks(facultyBanks);

    // Fetch dynamic history
    const fetchHistory = async () => {
      try {
        const token = sessionStorage.getItem("kaagaz_token");
        const response = await fetch(`/api/history`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setRecentPapers(data);
        }
      } catch (error) {
        console.error("Dashboard: Error fetching history:", error);
      } finally {
        setPapersLoading(false);
      }
    };

    if (targetId) {
      fetchHistory();
    } else {
      setPapersLoading(false);
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  const userName = user.name || user.email?.split('@')[0];
  const userRole = user.role || 'faculty';

  const stats = [
    {
      label: "TOTAL QUESTIONS",
      value: papersLoading ? "..." : recentPapers.reduce((acc, paper) => acc + (paper.questions?.length || 0), 0),
      icon: FileText,
      trend: "+12 this week"
    },
    {
      label: "SUBJECTS INDEXED",
      value: papersLoading ? "..." : new Set(recentPapers.map(p => p.subjectId)).size,
      icon: BookOpen,
      trend: "unique domains"
    },
    {
      label: "PAPERS CREATED",
      value: papersLoading ? "..." : recentPapers.length,
      icon: BarChart3,
      trend: "total in vault"
    },
  ];

  return (
    <AppLayout user={user}>
      <div className="space-y-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, idx) => {
            return (
              <Card key={idx} className="bg-white p-7 rounded-[32px] shadow-sm shadow-[#90C2E7]/10 border-[#22819A] border-2 backdrop-blur-sm transition-all duration-500 hover:shadow-xl hover:shadow-[#90C2E7]/20 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#90C2E7]/10 to-transparent rounded-bl-full pointer-events-none" />
                <div className="flex justify-between items-start mb-5 relative z-10">
                  <div className="p-3.5 bg-[#FEF7F8] rounded-2xl border border-[#22819A]/10 group-hover:bg-[#22819A] group-hover:text-white transition-all duration-500">
                    <stat.icon className="w-6 h-6 text-[#22819A] group-hover:text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-[#90C2E7] tracking-[0.2em] mb-1">{stat.label}</p>
                    <h3 className="text-3xl font-black text-[#22819A] tracking-tighter italic">{stat.value}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-2 relative z-10 text-[#22819A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22819A]" />
                  <p className="text-[11px] font-black uppercase tracking-widest">{stat.trend}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Actions and Sessions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-stretch">
          {/* Quick Action */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center gap-4 h-12 mb-2">
              <div className="w-12 h-12 bg-[#22819A] text-white rounded-[20px] flex items-center justify-center shadow-lg shadow-[#22819A]/20 shrink-0">
                <Activity className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-black text-[#22819A] italic tracking-tight uppercase">Quick Action</h2>
            </div>
            <Card className="bg-white p-6 rounded-[40px] shadow-2xl shadow-[#90C2E7]/10 border-[#22819A] border-2 backdrop-blur-md relative overflow-hidden flex flex-col items-center text-center group cursor-pointer transition-all duration-700 hover:scale-[1.02] active:scale-95 flex-1 justify-center min-h-[360px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#90C2E7]/5 to-transparent pointer-events-none" />
              <div className="w-20 h-20 bg-[#FEF7F8] rounded-[30px] flex items-center justify-center mb-8 border-2 border-[#22819A]/5 group-hover:bg-[#22819A] group-hover:text-white shadow-inner transition-all duration-700 relative overflow-hidden">
                <Plus className="w-8 h-8 text-[#22819A] group-hover:text-white relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#90C2E7]/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
              </div>
              <h3 className="text-2xl font-black text-[#22819A] mb-3 italic tracking-tighter uppercase">Generate Paper</h3>
              <p className="text-[#90C2E7] font-black text-[10px] tracking-[0.4em] mb-10 opacity-70 uppercase">Initialize Synthesis Node</p>
              <Button
                onClick={() => router.push("/dashboard/generate")}
                className="bg-[#22819A] hover:bg-[#22819A]/90 text-white px-12 h-14 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl shadow-[#22819A]/30 transition-all hover:scale-[1.05]"
              >
                Create Now
              </Button>
            </Card>
          </div>

          {/* Recent Session Log */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center justify-between h-12 mb-2">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#22819A] text-white rounded-[20px] flex items-center justify-center shadow-lg shadow-[#22819A]/20 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-[#22819A] italic tracking-tight uppercase leading-none">Recent Sessions</h2>
                  <p className="text-[9px] font-black text-[#90C2E7] tracking-[0.2em] mt-1.5 opacity-60 uppercase">Stream Logs</p>
                </div>
              </div>
              <Link href="/dashboard/history">
                <button className="bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black text-[10px] tracking-[0.15em] px-6 py-2.5 rounded-full transition-all shadow-md uppercase">
                  View All
                </button>
              </Link>
            </div>

            <Card className="bg-white border-[#22819A] shadow-2xl shadow-[#90C2E7]/10 rounded-[40px] overflow-hidden border-2 backdrop-blur-sm flex-1 flex flex-col justify-between">
              <div className="divide-y-2 divide-[#22819A]/10 flex-1 flex flex-col">
                {recentPapers.length > 0 ? (
                  recentPapers.slice(0, 3).map((paper, index) => (
                    <div key={paper.id || index} className="flex-1 flex items-center justify-between p-5 hover:bg-[#90C2E7]/10 transition-all duration-300 cursor-default group border-l-0 hover:border-l-8 hover:border-l-[#22819A]">
                      <div className="flex items-center gap-5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#22819A] group-hover:scale-125 transition-transform shadow-md shadow-[#90C2E7]/10" />
                        <div>
                          <p className="font-black text-[#22819A] text-lg italic tracking-tighter uppercase">{paper.courseName}</p>
                          <p className="text-[9px] font-black text-[#90C2E7] tracking-[0.2em] mt-0.5 opacity-60 italic uppercase">{paper.examType}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-xs font-black text-[#22819A] tabular-nums tracking-widest leading-none">
                          {new Date(paper.generatedAt).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        <span className="text-[8px] uppercase font-black text-[#90C2E7] tracking-[0.15em] opacity-40 mt-1.5">Date Created</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex-1 flex items-center justify-center p-12 text-center">
                    <p className="text-[#90C2E7] font-black uppercase text-[11px] tracking-[0.2em] opacity-60 italic leading-relaxed">
                      {papersLoading ? "Synchronizing Nodes..." : "No Recent Sessions Found"}
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
