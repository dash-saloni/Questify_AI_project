"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  BookOpen,
  FileText,
  TrendingUp,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AppLayout } from "@/app/layout/AppLayout";
import { useAuth } from "@/lib/AuthContext";

export default function AdminDashboard() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [statsData, setStatsData] = useState(null);
  const [facultyList, setFacultyList] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.push("/login");
      return;
    }

    if (user.role !== "admin") {
      router.push("/dashboard");
      return;
    }

    const fetchData = async () => {
      try {
        const token = sessionStorage.getItem("kaagaz_token");
        const [statsRes, facultyRes] = await Promise.all([
          fetch("/api/admin/stats", {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch("/api/admin/faculty", {
            headers: { 'Authorization': `Bearer ${token}` }
          })
        ]);

        if (statsRes.ok && facultyRes.ok) {
          const stats = await statsRes.json();
          const faculty = await facultyRes.json();
          setStatsData(stats);
          setFacultyList(faculty.slice(0, 5)); // Just show recent 5 on dashboard
        }
      } catch (error) {
        console.error("Dashboard data fetch error:", error);
      } finally {
        setDataLoading(false);
      }
    };

    fetchData();
  }, [user, authLoading, router]);

  if (authLoading || !user || dataLoading) {
    return (
      <AppLayout user={user}>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#22819A]"></div>
        </div>
      </AppLayout>
    );
  }

  const stats = [
    {
      label: "Total Users",
      value: statsData?.totalUsers || 0,
      change: statsData?.changes?.users || 0,
      icon: Users,
      trend: "registered in system"
    },
    {
      label: "Active Faculty",
      value: statsData?.totalFaculty || 0,
      change: statsData?.changes?.faculty || 0,
      icon: BookOpen,
      trend: "synthesis nodes"
    },
    {
      label: "Generated Papers",
      value: statsData?.totalPapers || 0,
      change: statsData?.changes?.papers || 0,
      icon: FileText,
      trend: "knowledge vectors"
    },
  ];

  return (
    <AppLayout user={user}>
      <div className="space-y-12">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-[#22819A] italic transition-all duration-500 hover:tracking-widest">
              Admin Authority
            </h2>
            <p className="text-[#90C2E7] font-black uppercase text-[11px] tracking-[0.4em] mt-2 opacity-60">
              System pulse and neural network orchestration
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-[#FEF7F8] border-[#22819A] shadow-sm rounded-[32px] p-8 transition-all duration-500 hover:shadow-xl hover:shadow-[#22819A]/10 group cursor-default border-2">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-[#22819A] text-[10px] font-black tracking-[0.3em] uppercase">{stat.label}</p>
                  <div className="bg-[#90C2E7]/20 p-3 rounded-xl group-hover:bg-[#22819A] transition-all duration-500 shadow-inner">
                    <Icon className="w-4 h-4 text-[#22819A] group-hover:text-white transition-all duration-500" />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-4xl font-black text-[#22819A] tracking-tighter italic tabular-nums">
                    {stat.value.toLocaleString()}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <Card className="bg-[#FEF7F8] border-[#22819A] shadow-sm rounded-[40px] p-10 lg:col-span-1 border-2">
            <h3 className="text-xl font-black text-[#22819A] mb-8 uppercase italic tracking-tighter">Quick Actions</h3>
            <div className="space-y-5">
              <Button className="w-full justify-start h-14 rounded-2xl bg-[#90C2E7] hover:bg-[#22819A] text-[#22819A] hover:text-white font-black transition-all shadow-xl shadow-[#90C2E7]/20 uppercase tracking-widest text-[11px]">
                <Users className="w-4 h-4 mr-4" />
                Enroll Faculty
              </Button>
              <Button className="w-full justify-start h-14 rounded-2xl bg-[#90C2E7] hover:bg-[#22819A] text-[#22819A] hover:text-white font-black transition-all shadow-xl shadow-[#90C2E7]/10 uppercase tracking-widest text-[11px]">
                <BookOpen className="w-4 h-4 mr-4" />
                Upload Syllabus
              </Button>
              <Button className="w-full justify-start h-14 rounded-2xl bg-[#90C2E7] hover:bg-[#22819A] text-[#22819A] hover:text-white font-black transition-all shadow-xl shadow-[#90C2E7]/10 uppercase tracking-widest text-[11px]">
                <Activity className="w-4 h-4 mr-4" />
                Get Question Paper
              </Button>
            </div>
          </Card>

          {/* System Health */}
          <Card className="bg-[#FEF7F8] border-[#22819A] shadow-sm rounded-[40px] p-10 lg:col-span-2 border-2">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-[#22819A] uppercase italic tracking-tighter">System Health</h3>
              <div className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.3em] opacity-40">Period: Last 30 Days</div>
            </div>
            <div className="space-y-8">
              {[
                { label: "System Status", value: statsData?.health?.status || "Operational", percent: 100, color: "bg-[#22819A]" },
                { label: "Processing Speed", value: statsData?.health?.speed || "64ms", percent: 92, color: "bg-[#22819A]" },
                { label: "Database Storage", value: statsData?.health?.storage || "0 KB / 100 MB", percent: statsData?.health?.storagePercent || 0, color: "bg-[#22819A]" },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] font-black text-[#22819A] uppercase tracking-widest">{item.label}</span>
                    <span className="text-[10px] font-black text-[#90C2E7] uppercase tracking-tighter">{item.value}</span>
                  </div>
                  <div className="h-4 bg-[#90C2E7]/10 rounded-full overflow-hidden shadow-inner">
                    <div className={`h-full ${item.color} transition-all duration-1000 shadow-lg`} style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Faculty Management Section */}
        <Card className="bg-[#FEF7F8] border-[#22819A] shadow-sm rounded-[48px] overflow-hidden border-2 py-0">
          <div className="px-10 py-8 border-b border-[#CDD4DD]/10 flex items-center justify-between bg-white/40 rounded-t-[46px]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#22819A] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#22819A]/20">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-[#22819A] italic leading-none">Kaagaz Network</h3>
                <p className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.3em] mt-2 opacity-60">{facultyList.length} Active Nodes</p>
              </div>
            </div>
            <Button
              onClick={() => router.push("/admin/faculty")}
              className="bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black rounded-2xl px-10 h-14 uppercase tracking-widest text-[11px] shadow-xl shadow-[#90C2E7]/20"
            >
              All Faculty
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#22819A]">
                  <th className="px-10 py-6 text-left text-[11px] font-black text-white uppercase tracking-[0.2em]">Identity</th>
                  <th className="px-10 py-6 text-left text-[11px] font-black text-white uppercase tracking-[0.2em]">Mobile</th>
                  <th className="px-10 py-6 text-left text-[11px] font-black text-white uppercase tracking-[0.2em]">Papers Generated</th>
                  <th className="px-10 py-6 text-left text-[11px] font-black text-white uppercase tracking-[0.2em]">Auth Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CDD4DD]/10">
                {facultyList.map((faculty) => (
                  <tr key={faculty.id} className="group hover:bg-[#90C2E7] transition-all duration-300 cursor-default">
                    <td className="px-10 py-7">
                      <div className="flex flex-col gap-1">
                        <span className="text-[#22819A] font-black text-base italic tracking-tight">{faculty.name}</span>
                        <span className="text-[#22819A] text-[10px] font-black tracking-widest">{faculty.id}</span>
                      </div>
                    </td>
                    <td className="px-10 py-7 text-[#22819A] font-black tracking-widest text-[11px] opacity-80">{faculty.mobile || "N/A"}</td>
                    <td className="px-10 py-7">
                      <div className="flex items-center gap-3">
                        <span className="text-xl font-black text-[#22819A] italic tabular-nums">{faculty.papers}</span>
                        <div className="w-px h-6 bg-[#CDD4DD]/20"></div>
                        <span className="text-[9px] font-black text-[#22819A] uppercase tracking-widest">Papers</span>
                      </div>
                    </td>
                    <td className="px-10 py-7">
                      <span className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em]
                        ${faculty.status === "active" ? "bg-[#90C2E7]/20 text-[#22819A] border border-[#CDD4DD]/20 shadow-sm" : "bg-white/50 text-[#90C2E7] border border-[#CDD4DD]/10"}`}>
                        {faculty.status === "active" ? "Synchronized" : "Standby"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-[#FEF7F8] border-[#22819A] shadow-2xl shadow-[#22819A]/10 rounded-[48px] overflow-hidden border-2 mb-12 py-0 group">
          <div className="bg-[#22819A] px-10 py-5 flex items-center gap-6">
            <div className="w-12 h-12 rounded-3xl bg-white/10 flex items-center justify-center text-white backdrop-blur-md">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white italic leading-none">Recent Activity</h3>
              <p className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.3em] mt-2 opacity-80">Latest System Actions</p>
            </div>
          </div>

          <div className="divide-y divide-[#CDD4DD]/10">
            {(!statsData?.activities || statsData.activities.length === 0) ? (
              <div className="px-10 py-20 text-center">
                <p className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.3em] opacity-40">No recent activity detected in the nexus</p>
              </div>
            ) : (() => {
              const formatTime = (date) => {
                if (!date) return "N/A";
                const now = new Date();
                const past = new Date(date);
                if (isNaN(past.getTime())) return "N/A";

                const diffMs = now - past;
                const diffMins = Math.floor(diffMs / 60000);
                const diffHours = Math.floor(diffMins / 60);
                const diffDays = Math.floor(diffHours / 24);

                if (diffMins < 1) return "just now";
                if (diffMins < 60) return `${diffMins}m ago`;
                if (diffHours < 24) return `${diffHours}h ago`;
                return `${diffDays}d ago`;
              };

              return statsData.activities.map((activity, idx) => (
                <div key={idx} className="px-10 py-7 hover:bg-[#90C2E7] transition-all duration-300 cursor-default">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-black text-[#22819A] uppercase italic tracking-tight">
                        {activity.action || "System Event"}
                      </p>
                      <p className="text-[10px] font-black text-[#22819A] mt-2 uppercase tracking-widest">
                        origin: {activity.by || "System"} • vector: {activity.course || "N/A"}
                      </p>
                    </div>
                    <span className="text-[9px] font-black text-[#22819A] bg-[#90C2E7]/20 px-4 py-1.5 rounded-full border border-[#22819A]/20 uppercase tracking-widest shadow-sm">
                      {formatTime(activity.time)}
                    </span>
                  </div>
                </div>
              ));
            })()}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
