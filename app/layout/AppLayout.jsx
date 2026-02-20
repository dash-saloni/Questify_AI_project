"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { BookOpen, Menu, X, LogOut, Settings, BarChart3, Users, User, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useAuth } from "@/lib/AuthContext";
// Removed ProfileModal import for dedicated profile page navigation

export const AppLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [branding, setBranding] = useState({ name: "QUESTIFY", tagline: "the question generator" });
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fetchBranding = async () => {
      try {
        const response = await fetch("/api/admin/settings");
        if (response.ok) {
          const data = await response.json();
          setBranding({ name: data.brandName, tagline: data.tagline });
        }
      } catch (error) {
        console.error("Branding fetch error:", error);
      }
    };
    fetchBranding();
    const interval = setInterval(fetchBranding, 10000); // Check for branding updates every 10s
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const userRole = user?.role || 'faculty';
  const userName = user?.name || user?.email?.split('@')[0];

  const navigationItems =
    userRole === "admin"
      ? [
        {
          icon: BarChart3,
          label: "Dashboard",
          href: "/admin",
        },
        {
          icon: Users,
          label: "Manage Faculty",
          href: "/admin/faculty",
        },
        {
          icon: FileText,
          label: "Question Papers",
          href: "/admin/papers",
        },
      ]
      : [
        {
          icon: BookOpen,
          label: "Dashboard",
          href: "/dashboard",
        },
        {
          icon: Settings,
          label: "Generate Paper",
          href: "/dashboard/generate",
        },
        {
          icon: BarChart3,
          label: "History",
          href: "/dashboard/history",
        },
      ];

  // Dynamic header titles
  const getHeaderInfo = () => {
    if (userRole === "admin") {
      if (pathname.includes("/faculty")) return { title: "Manage Faculty", desc: "View and manage faculty accounts." };
      if (pathname.includes("/papers")) return { title: "Question Papers", desc: "Monitor and manage all generated assessment vectors." };
      return { title: "Admin Dashboard", desc: "Real-time system performance and daily growth metrics." };
    } else {
      if (pathname.includes("/history")) return { title: "Generation History", desc: "View and manage your previously generated question papers." };
      if (pathname.includes("/generate")) return { title: "Generate Paper", desc: "Create professional question papers from your syllabus uploads instantly." };
      if (pathname.includes("/profile")) return { title: "Profile Settings", desc: "Manage your personal information and account security." };
      return { title: "Faculty Home", desc: "Manage your syllabus uploads and generate papers." };
    }
  };

  const { title: headerTitle, desc: headerDesc } = getHeaderInfo();

  return (
    <div className="flex h-screen bg-[#FEF7F8]">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-72" : "w-20"
          } bg-[#22819A] border-r border-white/5 transition-all duration-300 flex flex-col shadow-2xl relative z-20 overflow-hidden`}
      >
        {/* Logo Section */}
        <div className="p-6 mb-2">
          <div className="flex flex-col gap-1">
            {sidebarOpen ? (
              <>
                <h1 className="text-3xl font-black text-white tracking-tighter leading-none">
                  {branding.name}
                </h1>
                <p className="text-[15px] font-medium text-[#90C2E7] lowercase tracking-tight">
                  {branding.tagline}
                </p>
              </>
            ) : (
              <div className="bg-[#22819A] w-10 h-10 rounded-lg flex items-center justify-center mx-auto text-white shadow-lg shadow-[#90C2E7]/20">
                <BookOpen className="w-6 h-6" />
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative
                  ${isActive
                    ? "bg-white/20 text-white shadow-lg translate-x-1"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${!isActive && "group-hover:scale-110 text-[#90C2E7] group-hover:text-white"}`} />
                {sidebarOpen && (
                  <span className="text-[14px] font-black tracking-tight leading-none uppercase">
                    {item.label}
                  </span>
                )}
                {!sidebarOpen && (
                  <div className="absolute left-14 bg-slate-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 space-y-3 mt-auto">
          {sidebarOpen && (
            <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 mb-2">
              <p className="text-[9px] uppercase font-black tracking-[0.2em] text-[#90C2E7]/80 mb-1.5">Profile Secure</p>
              <p className="text-white font-black truncate text-sm uppercase">{userName}</p>
              <p className="text-[#90C2E7] text-[10px] font-black uppercase tracking-widest">{userRole}</p>
            </div>
          )}

          <button
            onClick={() => router.push(userRole === 'admin' ? '/admin/profile' : '/dashboard/profile')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 border-white/20 text-white font-bold transition-all duration-200 hover:bg-white/10 active:scale-95 shadow-none group
              ${!sidebarOpen ? "justify-center px-0" : ""}`}
            title={!sidebarOpen ? "Profile" : ""}
          >
            <User className="w-5 h-5 flex-shrink-0 text-[#90C2E7] group-hover:text-white transition-colors" />
            {sidebarOpen && <span className="text-[15px] uppercase tracking-tight font-black">Profile</span>}
          </button>

          <button
            onClick={handleLogout}
            style={{ boxShadow: 'none', border: 'none', textShadow: 'none' }}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-[#dc2626] text-white font-bold transition-all duration-200 hover:bg-[#b91c1c] active:scale-95 shadow-none !border-0
              ${!sidebarOpen ? "justify-center px-0" : ""}`}
            title={!sidebarOpen ? "Logout" : ""}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="text-[15px]">Logout</span>}
          </button>
        </div>

      </div>

      {/* Sidebar Toggle (Floating) - Moved outside clipping container */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed z-50 bg-white border border-[#22819A]/20 rounded-full p-2 shadow-2xl text-[#22819A] hover:scale-110 active:scale-95 transition-all"
        style={{
          left: sidebarOpen ? "274px" : "68px",
          top: "100px",
          transition: "left 300ms cubic-bezier(0.4, 0, 0.2, 1)"
        }}
      >
        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation / Header */}
        <header className="h-20 bg-white/60 backdrop-blur-2xl border-b border-[#22819A]/10 flex items-center px-10 justify-between z-10 sticky top-0 shadow-sm shadow-[#90C2E7]/5">
          <div className="flex flex-col">
            <h1 className="text-2xl font-black text-[#22819A] tracking-tighter uppercase italic drop-shadow-sm">
              {headerTitle}
            </h1>
            <p className="text-[11px] font-black text-[#90C2E7] uppercase tracking-[0.3em] leading-none mt-1.5 opacity-70">
              {headerDesc}
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5 bg-white text-[#22819A] px-5 py-2.5 rounded-2xl border border-[#22819A]/10 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#90C2E7] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22819A]"></span>
              </span>
              <span className="text-[10px] font-black tracking-[0.25em]">SYSTEM ONLINE</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-10 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

    </div>
  );
};
