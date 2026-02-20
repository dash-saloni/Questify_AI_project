"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Trash2,
  GripVertical,
  Clock,
  BookOpen,
  ArrowRight,
  Target,
  BarChart3,
  Layers,
  Activity,
  GraduationCap,
  ClipboardList
} from "lucide-react";
import { mockCourses } from "@/lib/mockData";

export const ConfigurationStep = ({ config, onUpdate, onNext }) => {
  const router = useRouter();

  // Distribution logic migrated from TemplateBuilder
  const addSection = () => {
    const newSection = {
      id: Date.now(),
      name: `Section ${(config.sections?.length || 0) + 1}`,
      slots: [],
    };
    onUpdate("sections", [...(config.sections || []), newSection]);
  };

  const updateSection = (sectionId, field, value) => {
    const updatedSections = config.sections.map((section) =>
      section.id === sectionId ? { ...section, [field]: value } : section
    );
    onUpdate("sections", updatedSections);
  };

  const removeSection = (sectionId) => {
    onUpdate(
      "sections",
      config.sections.filter((s) => s.id !== sectionId)
    );
  };

  const addSlot = (sectionId) => {
    const updatedSections = config.sections.map((section) =>
      section.id === sectionId
        ? {
          ...section,
          slots: [
            ...(section.slots || []),
            {
              id: Date.now(),
              numQuestions: 1,
              marksPerQuestion: 8,
            },
          ],
        }
        : section
    );
    onUpdate("sections", updatedSections);
  };

  const updateSlot = (sectionId, slotId, field, value) => {
    const updatedSections = config.sections.map((section) =>
      section.id === sectionId
        ? {
          ...section,
          slots: section.slots.map((slot) =>
            slot.id === slotId ? { ...slot, [field]: value } : slot
          ),
        }
        : section
    );
    onUpdate("sections", updatedSections);
  };

  const removeSlot = (sectionId, slotId) => {
    const updatedSections = config.sections.map((section) =>
      section.id === sectionId
        ? {
          ...section,
          slots: section.slots.filter((s) => s.id !== slotId),
        }
        : section
    );
    onUpdate("sections", updatedSections);
  };

  const getTotalMarks = () => {
    return (config.sections || []).reduce((total, section) => {
      const sectionMarks = (section.slots || []).reduce(
        (sum, slot) => sum + slot.numQuestions * slot.marksPerQuestion,
        0
      );
      return total + sectionMarks;
    }, 0);
  };

  const totalMarksCount = getTotalMarks();

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-[#22819A] mb-2 uppercase italic tracking-tighter">Step 1: Configuration</h2>
          <p className="text-[#22819A]/60 font-black uppercase text-[11px] tracking-[0.3em] flex items-center gap-2.5">
            <Target className="w-4 h-4 text-[#90C2E7]" /> Assessment parameter initialization
          </p>
        </div>
      </div>

      {/* Main Grid: 1 & 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Box 1: Semester & Subject */}
        <Card className="bg-white border-[#22819A] p-6 rounded-[32px] shadow-sm shadow-[#90C2E7]/5 hover:shadow-xl hover:shadow-[#90C2E7]/10 transition-all duration-700 backdrop-blur-sm border-2 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#22819A]/10" />
          <div className="space-y-6">
            <div>
              <Label className="text-[#22819A] mb-2 font-black text-[11px] uppercase tracking-widest px-1">
                <Layers className="w-3.5 h-3.5" /> Select Semester
              </Label>
              <Select
                value={config.semester || ""}
                onValueChange={(value) => {
                  onUpdate("semester", value);
                  onUpdate("subject", "");
                }}
              >
                <SelectTrigger className="bg-[#90C2E7]/10 border-[#CDD4DD] text-[#22819A] h-12 rounded-2xl focus:ring-[#90C2E7]/20 transition-all font-black uppercase text-[12px] tracking-tight">
                  <SelectValue placeholder="Choose cycle" />
                </SelectTrigger>
                <SelectContent className="bg-[#FEF7F8] border-[#CDD4DD]">
                  <SelectItem value="1">1st Semester</SelectItem>
                  <SelectItem value="2">2nd Semester</SelectItem>
                  <SelectItem value="3">3rd Semester</SelectItem>
                  <SelectItem value="4">4th Semester</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[#22819A] mb-2 font-black text-[11px] uppercase tracking-widest px-1">
                <GraduationCap className="w-3.5 h-3.5" /> Select Subject
              </Label>
              <Select
                value={config.subject}
                onValueChange={(value) => onUpdate("subject", value)}
                disabled={!config.semester}
              >
                <SelectTrigger className="bg-[#90C2E7]/10 border-[#CDD4DD] text-[#22819A] h-12 rounded-2xl disabled:opacity-40 transition-all font-black uppercase text-[12px] tracking-tight">
                  <SelectValue placeholder={config.semester ? "Select Knowledge Domain" : "Await Semester"} />
                </SelectTrigger>
                <SelectContent className="bg-[#FEF7F8] border-[#CDD4DD]">
                  {mockCourses
                    .filter(course => !config.semester || course.semester === parseInt(config.semester))
                    .map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.code} — {course.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Box 2: Exam & Nature */}
        <Card className="bg-white border-[#22819A] p-6 rounded-[32px] shadow-sm shadow-[#90C2E7]/5 hover:shadow-xl hover:shadow-[#90C2E7]/10 transition-all duration-700 backdrop-blur-sm border-2 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#22819A]/10" />
          <div className="space-y-6">
            <div>
              <Label className="text-[#22819A] mb-2 font-black text-[11px] uppercase tracking-widest px-1">
                <ClipboardList className="w-3.5 h-3.5" /> Select Type of Exam
              </Label>
              <Select
                value={config.examType}
                onValueChange={(value) => {
                  const isMidTerm = value === "Mid Term";
                  onUpdate("examType", value);
                  onUpdate("duration", isMidTerm ? 60 : 180);
                  onUpdate("totalMarks", isMidTerm ? 20 : 80);

                  // Auto-populate sections based on exam type
                  if (isMidTerm) {
                    onUpdate("sections", [
                      {
                        id: `mid_term_a_${Date.now()}`,
                        name: "Section A",
                        slots: [
                          { id: `mid_term_slot_a_${Date.now()}`, numQuestions: 2, marksPerQuestion: 8 }
                        ]
                      },
                      {
                        id: `mid_term_b_${Date.now()}`,
                        name: "Section B",
                        slots: [
                          { id: `mid_term_slot_b_${Date.now()}`, numQuestions: 1, marksPerQuestion: 4 }
                        ]
                      }
                    ]);
                  } else {
                    onUpdate("sections", [
                      {
                        id: `final_term_a_${Date.now()}`,
                        name: "Section A",
                        slots: [
                          { id: `final_term_slot_a_${Date.now()}`, numQuestions: 10, marksPerQuestion: 8 }
                        ]
                      }
                    ]);
                  }
                }}
              >
                <SelectTrigger className="bg-[#90C2E7]/10 border-[#CDD4DD] text-[#22819A] h-12 rounded-2xl transition-all font-black uppercase text-[12px] tracking-tight">
                  <SelectValue placeholder="Exam Category" />
                </SelectTrigger>
                <SelectContent className="bg-[#FEF7F8] border-[#CDD4DD]">
                  <SelectItem value="Mid Term">Mid Term Examination</SelectItem>
                  <SelectItem value="Final">Final Examination</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[#22819A] mb-2 font-black text-[11px] uppercase tracking-widest px-1">
                <Activity className="w-3.5 h-3.5" /> Subject Nature
              </Label>
              <Select
                value={config.subjectNature || ""}
                onValueChange={(value) => onUpdate("subjectNature", value)}
              >
                <SelectTrigger className="bg-[#90C2E7]/10 border-[#CDD4DD] text-[#22819A] h-12 rounded-2xl focus:ring-[#90C2E7]/20 transition-all font-black uppercase text-[12px] tracking-tight">
                  <SelectValue placeholder="Select Complexity Nature" />
                </SelectTrigger>
                <SelectContent className="bg-[#FEF7F8] border-[#CDD4DD]">
                  <SelectItem value="Theory">theory</SelectItem>
                  <SelectItem value="Programming">programming</SelectItem>
                  <SelectItem value="Algorithmic">algorithmic</SelectItem>
                  <SelectItem value="Mathematical/TOC">mathematical/toc</SelectItem>
                  <SelectItem value="Mixed">mixed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </div>





      <div className="flex justify-end gap-6 pt-10">
        <Button
          variant="outline"
          className="bg-transparent border-2 border-[#22819A] text-[#22819A] hover:bg-[#22819A] hover:text-white font-black uppercase tracking-widest h-11 px-8 rounded-2xl shadow-sm transition-all text-[11px]"
          onClick={() => router.push("/dashboard")}
        >
          Cancel
        </Button>
        <Button
          onClick={onNext}
          disabled={!config.subject}
          className="bg-[#22819A] hover:bg-[#22819A]/90 text-white shadow-2xl shadow-[#90C2E7]/20 px-10 h-12 rounded-[20px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 disabled:opacity-30 disabled:grayscale text-[12px]"
        >
          Next
          <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
};
