"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Plus,
  Search,
  MoreHorizontal,
  Mail,
  Building2,
  Calendar,
  Trash2,
  Edit,
  Activity,
  FileText,
  BookOpen,
  Smartphone,
  Eye,
  EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AppLayout } from "@/app/layout/AppLayout";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuth } from "@/lib/AuthContext";

export default function FacultyManagement() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [faculty, setFaculty] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Registration Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    facultyCode: ""
  });

  const fetchFaculty = async () => {
    try {
      setDataLoading(true);
      const token = sessionStorage.getItem("kaagaz_token");
      const response = await fetch("/api/admin/faculty", {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setFaculty(data);
      }
    } catch (error) {
      console.error("Faculty fetch error:", error);
    } finally {
      setDataLoading(false);
    }
  };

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

    fetchFaculty();
  }, [user, authLoading, router]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsRegistering(true);

    try {
      const token = sessionStorage.getItem("kaagaz_token");
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          role: "faculty"
        })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Faculty added successfully!");
        setIsModalOpen(false);
        setFormData({ name: "", email: "", password: "", mobile: "", facultyCode: "" });
        fetchFaculty(); // Refresh the list
      } else {
        toast.error(data.message || "Failed to add faculty");
      }
    } catch (error) {
      toast.error("An error occurred while adding faculty");
    } finally {
      setIsRegistering(false);
    }
  };

  const handleToggleStatus = async (facultyCode, currentStatus) => {
    const newStatus = currentStatus === "active" ? "suspended" : "active";
    const action = newStatus === "active" ? "activate" : "suspend";

    if (!window.confirm(`Are you sure you want to ${action} this faculty account?`)) {
      return;
    }

    try {
      const token = sessionStorage.getItem("kaagaz_token");
      const response = await fetch("/api/admin/faculty/status", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ facultyCode, status: newStatus })
      });

      if (response.ok) {
        toast.success(`Faculty ${newStatus === "active" ? "activated" : "suspended"} successfully`);
        fetchFaculty(); // Refresh the list
      } else {
        const data = await response.json();
        toast.error(data.message || "Failed to update status");
      }
    } catch (error) {
      toast.error("An error occurred while updating status");
    }
  };

  const handleToggleVerify = async (facultyCode, currentVerified) => {
    const action = currentVerified ? "unverify" : "verify";
    const confirmMessage = currentVerified
      ? `Are you sure you want to unverify this faculty?`
      : `Now, the faculty can login. Proceed?`;

    if (!window.confirm(confirmMessage)) {
      return;
    }

    setIsVerifying(true);
    try {
      const token = sessionStorage.getItem("kaagaz_token");
      const response = await fetch("/api/admin/faculty/verify", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ facultyCode, verified: !currentVerified })
      });

      if (response.ok) {
        toast.success(`Faculty ${!currentVerified ? "verified" : "unverified"} successfully`);
        fetchFaculty(); // Refresh the list
      } else {
        const data = await response.json();
        toast.error(data.message || "Failed to update verification");
      }
    } catch (error) {
      toast.error("An error occurred while updating verification");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleDelete = async (facultyCode) => {
    if (!window.confirm("Are you sure you want to delete this faculty? This action cannot be undone and will delete all their generated papers.")) {
      return;
    }

    try {
      const token = sessionStorage.getItem("kaagaz_token");
      const response = await fetch("/api/admin/faculty/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ facultyCode })
      });

      if (response.ok) {
        toast.success("Faculty deleted successfully");
        fetchFaculty(); // Refresh the list
      } else {
        const data = await response.json();
        toast.error(data.message || "Failed to delete faculty");
      }
    } catch (error) {
      toast.error("An error occurred while deleting faculty");
    }
  };

  if (authLoading || !user || dataLoading) {
    return (
      <AppLayout user={user}>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#22819A]"></div>
        </div>
      </AppLayout>
    );
  }

  const filteredFaculty = faculty.filter(
    (f) =>
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (f.mobile && f.mobile.includes(searchTerm)) ||
      f.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout user={user}>
      <div className="space-y-6">
        {/* Header - Minimalist */}
        <div className="flex items-center justify-between pb-4 border-b border-[#22819A]/10">
          <h2 className="text-3xl font-black text-[#22819A] italic">
            Faculty Management
          </h2>

          <Dialog open={isModalOpen} onOpenChange={(open) => {
            setIsModalOpen(open);
            if (!open) {
              setFormData({ name: "", email: "", password: "", mobile: "", facultyCode: "" });
              setShowPassword(false);
            }
          }}>
            <DialogTrigger asChild>
              <Button className="bg-[#22819A] hover:bg-[#22819A]/90 text-white shadow-xl shadow-[#22819A]/20 px-6 font-black h-12 rounded-xl uppercase tracking-widest transition-all hover:scale-[1.05] active:scale-95 text-[10px]">
                <Plus className="w-4 h-4 mr-2" />
                Add Faculty
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#FEF7F8] border-[#22819A] border-2 rounded-[40px] p-10 max-w-md">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black text-[#22819A] italic tracking-tighter">
                  Enroll New Faculty
                </DialogTitle>
                <p className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.3em] opacity-60 mt-2">
                  Identity Initialization
                </p>
              </DialogHeader>

              <form onSubmit={handleRegister} className="space-y-4 mt-6">
                <div className="space-y-1">
                  <Label className="text-[10px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-2">faculty id</Label>
                  <Input
                    required
                    placeholder="FAC001"
                    className="h-12 bg-white border-[#22819A]/20 rounded-xl text-[11px] font-black tracking-widest focus:border-[#22819A] placeholder:text-[#22819A]/30"
                    value={formData.facultyCode}
                    onChange={(e) => setFormData({ ...formData, facultyCode: e.target.value })}
                  />
                </div>

                <div className="space-y-1">
                  <Label className="text-[10px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-2">full name</Label>
                  <Input
                    required
                    placeholder="Enter full name"
                    className="h-12 bg-white border-[#22819A]/20 rounded-xl text-[11px] font-black tracking-widest focus:border-[#22819A] placeholder:text-[#22819A]/30"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="space-y-1">
                  <Label className="text-[10px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-2">email</Label>
                  <Input
                    required
                    type="email"
                    placeholder="faculty@example.com"
                    className="h-12 bg-white border-[#22819A]/20 rounded-xl text-[11px] font-black tracking-widest focus:border-[#22819A] placeholder:text-[#22819A]/30"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="space-y-1">
                  <Label className="text-[10px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-2">phone</Label>
                  <Input
                    required
                    placeholder="Phone number"
                    className="h-12 bg-white border-[#22819A]/20 rounded-xl text-[11px] font-black tracking-widest focus:border-[#22819A] placeholder:text-[#22819A]/30"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  />
                </div>

                <div className="space-y-1">
                  <Label className="text-[10px] font-black text-[#22819A] uppercase tracking-[0.2em] ml-2">password</Label>
                  <div className="relative">
                    <Input
                      required
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="h-12 bg-white border-[#22819A]/20 rounded-xl text-[11px] font-black tracking-widest focus:border-[#22819A] pr-12 placeholder:text-[#22819A]/30"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#22819A]/40 hover:text-[#22819A] transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <DialogFooter className="mt-8">
                  <Button
                    type="submit"
                    disabled={isRegistering}
                    className="w-full h-14 bg-[#22819A] hover:bg-[#22819A]/90 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-[#22819A]/20"
                  >
                    {isRegistering ? "Adding..." : "Add Faculty"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white border-2 border-[#22819A] rounded-[32px] p-8 transition-all duration-500 hover:shadow-xl hover:shadow-[#22819A]/10 group cursor-default">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[#90C2E7] text-[13px] font-black uppercase tracking-[0.2em]">Total Faculty</p>
              <div className="bg-[#90C2E7]/20 p-2.5 rounded-xl group-hover:bg-[#22819A] transition-all duration-500 shadow-inner">
                <Users className="w-4 h-4 text-[#22819A] group-hover:text-white transition-all duration-500" />
              </div>
            </div>
            <p className="text-4xl font-black text-[#22819A] italic tabular-nums">{faculty.length}</p>
          </Card>

          <Card className="bg-white border-2 border-[#22819A] rounded-[32px] p-8 transition-all duration-500 hover:shadow-xl hover:shadow-[#22819A]/10 group cursor-default">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[#90C2E7] text-[13px] font-black uppercase tracking-[0.2em]">Active Nodes</p>
              <div className="bg-[#90C2E7]/20 p-2.5 rounded-xl group-hover:bg-[#22819A] transition-all duration-500 shadow-inner">
                <Activity className="w-4 h-4 text-[#22819A] group-hover:text-white transition-all duration-500" />
              </div>
            </div>
            <p className="text-4xl font-black text-[#22819A] italic tabular-nums">{faculty.filter(f => f.status === 'active').length}</p>
          </Card>

          <Card className="bg-white border-2 border-[#22819A] rounded-[32px] p-8 transition-all duration-500 hover:shadow-xl hover:shadow-[#22819A]/10 group cursor-default">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[#90C2E7] text-[13px] font-black uppercase tracking-[0.2em]">Total Papers</p>
              <div className="bg-[#90C2E7]/20 p-2.5 rounded-xl group-hover:bg-[#22819A] transition-all duration-500 shadow-inner">
                <FileText className="w-4 h-4 text-[#22819A] group-hover:text-white transition-all duration-500" />
              </div>
            </div>
            <p className="text-4xl font-black text-[#22819A] italic tabular-nums">{faculty.reduce((sum, f) => sum + (f.papers || 0), 0)}</p>
          </Card>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#22819A]/40" />
          <Input
            placeholder="Search faculty by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-12 pl-14 bg-white/50 border-[#22819A]/10 rounded-xl text-[12px] font-black tracking-widest focus:border-[#22819A] shadow-sm"
          />
        </div>

        {/* List Heading */}
        <div className="flex justify-center pt-4">
          <h3 className="text-xl font-black text-[#22819A] uppercase tracking-[0.3em]">
            Faculty Lists
          </h3>
        </div>

        {/* Faculty List */}
        <div className="space-y-3">
          {filteredFaculty.length > 0 ? (
            filteredFaculty.map((f) => (
              <div key={f.id} className="group transition-all">
                <div className={`p-5 bg-white border-2 border-[#22819A] rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-[#90C2E7]/10 ${expandedId === f.id ? "bg-[#FEF7F8] ring-2 ring-[#22819A]/5 shadow-md" : ""}`}>
                  <div className="flex items-center justify-between">
                    {/* Left Side: Name (Clickable) */}
                    <button
                      onClick={() => setExpandedId(expandedId === f.id ? null : f.id)}
                      className="flex-1 text-left"
                    >
                      <span className={`text-[15px] font-black tracking-tight leading-none uppercase transition-colors ${expandedId === f.id ? "text-[#22819A]" : "text-[#22819A]/80 group-hover:text-[#22819A]"}`}>
                        {f.name}
                      </span>
                    </button>

                    {/* Right Side: Action Buttons */}
                    <div className="flex items-center gap-3">
                      <Button
                        onClick={(e) => { e.stopPropagation(); handleToggleVerify(f.id, f.verified); }}
                        className={`h-9 px-5 bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black uppercase text-[9px] tracking-widest rounded-lg transition-all shadow-md shadow-[#22819A]/10 active:scale-95`}
                      >
                        {f.verified ? "Unverify" : "Verify"}
                      </Button>
                      <Button
                        onClick={(e) => { e.stopPropagation(); handleToggleStatus(f.id, f.status); }}
                        className="h-9 px-5 bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black uppercase text-[9px] tracking-widest rounded-lg transition-all shadow-md shadow-[#22819A]/10 active:scale-95"
                      >
                        {f.status === "active" ? "Suspend Access" : "Activate Access"}
                      </Button>
                      <Button
                        onClick={(e) => { e.stopPropagation(); handleDelete(f.id); }}
                        className="h-10 px-5 flex items-center gap-2 bg-[#dc2626] hover:bg-red-700 text-white font-black uppercase text-[9px] tracking-widest rounded-lg transition-all shadow-md shadow-red-200 active:scale-95"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </Button>
                    </div>
                  </div>

                  {/* Expanded Details Box */}
                  {expandedId === f.id && (
                    <div className="mt-8 pt-8 border-t border-[#22819A]/10 animate-in slide-in-from-top-2 duration-300">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Identity Column */}
                        <div className="space-y-4">
                          <div className="space-y-1">
                            <p className="text-[13px] font-black text-[#22819A] uppercase tracking-[0.2em]">Faculty Identity</p>
                            <p className="text-xl font-black text-black italic">{f.name}</p>
                            <p className="text-[13px] font-black text-black/60 tabular-nums tracking-widest">{f.id}</p>
                          </div>
                          <div className="space-y-1 pt-2">
                            <p className="text-[13px] font-black text-[#22819A] uppercase tracking-[0.2em]">Contact Node</p>
                            <div className="flex items-center gap-2 text-black">
                              <Mail className="w-3.5 h-3.5" />
                              <p className="text-[13px] font-black tracking-tight">{f.email}</p>
                            </div>
                            <div className="flex items-center gap-2 text-black">
                              <Smartphone className="w-3.5 h-3.5" />
                              <p className="text-[13px] font-black tracking-tight">{f.mobile}</p>
                            </div>
                          </div>
                        </div>

                        {/* Performance Column */}
                        <div className="space-y-4 pt-1">
                          <p className="text-[13px] font-black text-[#22819A] uppercase tracking-[0.2em] mb-4">Neural Performance</p>
                          <div className="flex justify-between items-end border-b border-[#22819A]/10 pb-2">
                            <span className="text-[12px] font-black text-black/40 uppercase">Questions Generated</span>
                            <span className="text-2xl font-black text-black italic tabular-nums">{f.questions}</span>
                          </div>
                          <div className="flex justify-between items-end border-b border-[#22819A]/10 pb-2">
                            <span className="text-[12px] font-black text-black/40 uppercase">Exam Papers Built</span>
                            <span className="text-2xl font-black text-black italic tabular-nums">{f.papers}</span>
                          </div>
                        </div>

                        {/* Status Column */}
                        <div className="space-y-5">
                          <p className="text-[13px] font-black text-[#22819A] uppercase tracking-[0.2em]">Protocol States</p>
                          <div className="flex flex-col gap-3 pt-2">
                            <div className="flex items-center gap-3 px-4 py-2 rounded-xl border bg-green-50 border-green-100 shadow-sm">
                              <div className="w-2 h-2 rounded-full bg-green-500" />
                              <span className="text-[12px] font-black uppercase tracking-widest text-green-700">
                                {f.verified ? "Account Verified" : "Awaiting Verification"}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 px-4 py-2 rounded-xl border bg-green-50 border-green-100 shadow-sm">
                              <div className="w-2 h-2 rounded-full bg-green-500" />
                              <span className="text-[12px] font-black uppercase tracking-widest text-green-700">
                                {f.status === "active" ? "Protocol Synchronized" : "Account Suspended"}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Meta Column */}
                        <div className="flex flex-col justify-between items-end space-y-2">
                          <div className="text-right">
                            <p className="text-[13px] font-black text-[#22819A] uppercase tracking-[0.2em] w-full text-right">Node Entry</p>
                            <div className="flex items-center justify-end gap-2 text-black/60 opacity-60">
                              <Calendar className="w-4 h-4" />
                              <p className="text-[12px] font-black uppercase tracking-widest">{new Date(f.joinDate).toLocaleDateString()}</p>
                            </div>
                          </div>

                          {f.idProofUrl && (
                            <a
                              href={f.idProofUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 bg-[#22819A]/5 hover:bg-[#22819A]/10 text-[#22819A] px-4 py-2 rounded-xl border border-[#22819A]/10 transition-all font-black text-[12px] uppercase tracking-widest"
                            >
                              <FileText className="w-4 h-4" />
                              View ID Proof
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center bg-white border-2 border-dashed border-[#22819A]/20 rounded-3xl">
              <p className="text-[#90C2E7] font-black uppercase tracking-widest opacity-40 italic">
                No matching faculty nodes found.
              </p>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="flex items-center justify-between pt-6 border-t border-[#22819A]/10">
          <p className="text-[10px] font-black text-[#90C2E7] uppercase tracking-widest opacity-60">
            Scanning <span className="text-[#22819A] tabular-nums">{filteredFaculty.length}</span> active network nodes
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
