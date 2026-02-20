"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Trash2,
  GripVertical,
  ArrowRight,
  ArrowLeft,
  LayoutGrid,
} from "lucide-react";
import { bloomsTaxonomy, courseOutcomes, mockCourses } from "@/lib/mockData";

export const TemplateBuilder = ({ config, onUpdate, onNext, onPrev }) => {
  const [draggedSlot, setDraggedSlot] = useState(null);
  const courseData = mockCourses.find((c) => c.id === config.subject);
  const relevantOutcomes = courseOutcomes.filter(
    (co) => co.course === config.subject
  );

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
              marksPerQuestion: 2,
              bloomsLevel: "bloom_2",
              courseOutcome: "defaultOutcome", // Updated default value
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
    return config.sections.reduce((total, section) => {
      const sectionMarks = (section.slots || []).reduce(
        (sum, slot) => sum + slot.numQuestions * slot.marksPerQuestion,
        0
      );
      return total + sectionMarks;
    }, 0);
  };

  const totalMarks = getTotalMarks();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-[#9C6137] mb-2 italic tracking-tighter">Step 2: Template Builder</h2>
        <p className="text-[#CC9966] font-black text-[11px] tracking-widest opacity-80">
          Design the intellectual structure of your assessment
        </p>
      </div>

      {/* Course Info & Total Marks */}
      {courseData && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-[#FFFDDD] border-[#CC9966]/30 p-4 rounded-[16px] shadow-sm border-2 md:col-span-3">
            <p className="text-[9px] font-black text-[#CC9966] uppercase tracking-widest mb-1 opacity-60">Active Course</p>
            <p className="text-base font-black text-[#9C6137] leading-tight flex items-center gap-2">
              {courseData.code} <span className="text-[#CC9966] opacity-30 font-black">—</span> {courseData.name}
            </p>
          </Card>
          <Card
            className={`p-4 rounded-[16px] shadow-sm border-2 transition-all md:col-span-1 ${totalMarks === config.totalMarks
              ? "bg-[#CC9966]/5 border-[#CC9966]/40"
              : "bg-[#FFFDDD] border-[#CC9966]/20"
              }`}
          >
            <p className={`text-[9px] font-black uppercase tracking-widest mb-1 ${totalMarks === config.totalMarks ? "text-[#9C6137]" : "text-[#CC9966] opacity-60"
              }`}>
              Marks
            </p>
            <p className="text-base font-black text-[#9C6137]">
              {totalMarks} <span className="text-[#CC9966]/40 font-black">/</span> {config.totalMarks}
            </p>
          </Card>
        </div>
      )}

      {/* Sections */}
      <div className="space-y-4">
        {config.sections && config.sections.length > 0 ? (
          config.sections.map((section, idx) => (
            <Card
              key={section.id}
              className="bg-[#FFFDDD]/60 border-[#CC9966]/30 overflow-hidden shadow-sm rounded-[32px] backdrop-blur-sm border-2"
            >
              {/* Section Header */}
              <div className="bg-[#FFF4C2]/40 p-8 border-b border-[#CC9966]/20 flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center gap-5 flex-1">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFFDDD] flex items-center justify-center border border-[#CC9966]/30 shadow-inner">
                    <GripVertical className="w-6 h-6 text-[#CC9966] cursor-grab active:text-[#9C6137] transition-colors" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-[9px] uppercase tracking-[0.2em] text-[#CC9966] font-black mb-2 block px-1 opacity-60">Structure Label</Label>
                    <Input
                      type="text"
                      value={section.name}
                      onChange={(e) =>
                        updateSection(section.id, "name", e.target.value)
                      }
                      className="bg-white/40 border-[#CC9966]/20 focus:border-[#CC9966] text-[#9C6137] h-12 font-black rounded-xl shadow-none"
                      placeholder="e.g., Module 1"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-6 flex-1">
                  <div className="flex-1">
                    <Label className="text-[9px] uppercase tracking-[0.2em] text-[#CC9966] font-black mb-2 block px-1 opacity-60">Domain Selection</Label>
                    <Select
                      value={section.selectionType || "whole"}
                      onValueChange={(val) => updateSection(section.id, "selectionType", val)}
                    >
                      <SelectTrigger className="bg-white/40 border-[#CC9966]/20 text-[#9C6137] h-12 rounded-xl shadow-none focus:ring-[#CC9966]/20 font-black">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#FFFDDD] border-[#CC9966]/30">
                        <SelectItem value="whole">Whole Curriculum</SelectItem>
                        <SelectItem value="unit">Targeted Units</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={() => removeSection(section.id)}
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:bg-red-50 hover:text-red-600 ml-auto rounded-xl h-12 w-12 transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Question Slots */}
              <div className="p-4 space-y-3">
                {section.slots && section.slots.length > 0 ? (
                  section.slots.map((slot) => {
                    const bloomLevel = bloomsTaxonomy.find(
                      (b) => b.id === slot.bloomsLevel
                    );

                    // Dynamic options based on numQuestions
                    const getOptionStyles = (num) => {
                      if (num === 2) return ["a OR b", "a, b OR c, d"];
                      if (num === 3) return ["a, b OR c", "Any 2 from 3"];
                      if (num === 4) return ["a, b OR c, d", "Any 2 from 4", "Any 3 from 4"];
                      return [`Any ${num - 1} from ${num}`, "Sequential"];
                    };

                    return (
                      <div
                        key={slot.id}
                        className="bg-[#FFFDDD]/40 p-8 rounded-[24px] border border-[#CC9966]/10 hover:border-[#CC9966]/30 transition-all hover:bg-[#FFF4C2]/10 group/slot"
                      >
                        <div className="grid grid-cols-2 md:grid-cols-12 gap-4 items-end">
                          {/* Number of Questions */}
                          <div className="md:col-span-2">
                            <Label className="text-[9px] uppercase tracking-[0.2em] text-[#CC9966] font-black mb-2 block px-1 opacity-60">
                              Quantity
                            </Label>
                            <Input
                              type="number"
                              min="1"
                              value={slot.numQuestions}
                              onChange={(e) =>
                                updateSlot(
                                  section.id,
                                  slot.id,
                                  "numQuestions",
                                  parseInt(e.target.value) || 0
                                )
                              }
                              className="bg-white/40 border-[#CC9966]/20 focus:border-[#CC9966] text-[#9C6137] h-11 rounded-lg shadow-none font-black"
                            />
                          </div>

                          {/* Marks Per Question */}
                          <div className="md:col-span-2">
                            <Label className="text-[9px] uppercase tracking-[0.2em] text-[#CC9966] font-black mb-2 block px-1 opacity-60">
                              Weightage
                            </Label>
                            <Input
                              type="number"
                              min="1"
                              value={slot.marksPerQuestion}
                              onChange={(e) =>
                                updateSlot(
                                  section.id,
                                  slot.id,
                                  "marksPerQuestion",
                                  parseInt(e.target.value) || 0
                                )
                              }
                              className="bg-white/40 border-[#CC9966]/20 focus:border-[#CC9966] text-[#9C6137] h-11 rounded-lg shadow-none font-black"
                            />
                          </div>

                          {/* Bloom's Level */}
                          <div className="md:col-span-2">
                            <Label className="text-[9px] uppercase tracking-[0.2em] text-[#CC9966] font-black mb-2 block px-1 opacity-60">
                              Taxonomy
                            </Label>
                            <Select
                              value={slot.bloomsLevel}
                              onValueChange={(value) =>
                                updateSlot(
                                  section.id,
                                  slot.id,
                                  "bloomsLevel",
                                  value
                                )
                              }
                            >
                              <SelectTrigger className="bg-white/40 border-[#CC9966]/20 text-[#9C6137] h-11 rounded-lg shadow-none font-black">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-[#FFFDDD] border-[#CC9966]/30">
                                {bloomsTaxonomy.map((bloom) => (
                                  <SelectItem
                                    key={bloom.id}
                                    value={bloom.id}
                                  >
                                    {bloom.level}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Options Selection */}
                          <div className="md:col-span-2">
                            <Label className="text-[9px] uppercase tracking-[0.2em] text-[#CC9966] font-black mb-2 block px-1 opacity-60">
                              Options
                            </Label>
                            <Select
                              value={slot.includeOptions ? "yes" : "no"}
                              onValueChange={(val) => updateSlot(section.id, slot.id, "includeOptions", val === "yes")}
                            >
                              <SelectTrigger className="bg-white/40 border-[#CC9966]/20 text-[#9C6137] h-11 rounded-lg shadow-none font-black">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-[#FFFDDD] border-[#CC9966]/30">
                                <SelectItem value="no">No</SelectItem>
                                <SelectItem value="yes">Yes</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Pattern Dropdown or Null */}
                          {slot.includeOptions && (
                            <div className="md:col-span-3">
                              <Label className="text-[9px] uppercase tracking-[0.2em] text-[#CC9966] font-black mb-2 block px-1 opacity-60">
                                Pattern
                              </Label>
                              <Select
                                value={slot.optionStyle || (slot.numQuestions === 2 ? "a or b" : "Sequential")}
                                onValueChange={(val) => updateSlot(section.id, slot.id, "optionStyle", val)}
                              >
                                <SelectTrigger className="bg-white/40 border-[#CC9966]/20 text-[#9C6137] h-11 rounded-lg shadow-none font-black">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-[#FFFDDD] border-[#CC9966]/30">
                                  <SelectItem value="a or b">a or b</SelectItem>
                                  <SelectItem value="a b or c d">a b or c d</SelectItem>
                                  <SelectItem value="a b from a b c">a b from a b c</SelectItem>
                                  <SelectItem value="Any 2 from 3">Any 2 from 3</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}

                          <div className="md:col-span-1 flex justify-center ml-auto">
                            <Button
                              onClick={() => removeSlot(section.id, slot.id)}
                              variant="ghost"
                              size="sm"
                              className="h-11 w-11 p-0 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover/slot:opacity-100"
                            >
                              <Trash2 className="w-5 h-5" />
                            </Button>
                          </div>
                        </div>

                        {/* Display marks summary */}
                        <div className="mt-6 pt-5 border-t border-[#CC9966]/20 flex items-center justify-between">
                          <span className="text-[11px] font-black text-[#CC9966] uppercase tracking-[0.2em] opacity-80">
                            Weight Potential: <span className="text-[#9C6137]">{slot.numQuestions * slot.marksPerQuestion}</span>
                          </span>
                          <span className="text-[9px] text-[#9C6137] font-black uppercase tracking-widest bg-[#FFF4C2]/40 px-4 py-1.5 rounded-full border border-[#CC9966]/20 shadow-inner">
                            {bloomLevel?.level || "Analysis"}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-400">No slots added yet</p>
                )}

                {/* Add Next Part Button */}
                <div className="flex justify-end mt-4">
                  <Button
                    onClick={() => addSlot(section.id)}
                    variant="outline"
                    className="border-[#CC9966]/30 text-[#CC9966] hover:text-[#9C6137] hover:border-[#CC9966]/50 hover:bg-[#FFF4C2]/10 transition-all py-6 px-10 group rounded-[20px] border-2"
                  >
                    <Plus className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-500" />
                    <span className="font-black uppercase tracking-widest text-[9px]">Add Next Part</span>
                  </Button>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="bg-[#FFF4C2]/20 border-[#CC9966]/20 p-16 text-center rounded-[48px] border-dashed border-2 shadow-inner">
            <LayoutGrid className="w-16 h-16 text-[#CC9966]/20 mx-auto mb-6" />
            <p className="text-[#CC9966] font-black uppercase tracking-[0.3em] text-xs opacity-50">No structural components defined</p>
          </Card>
        )}
      </div>

      <div className="flex justify-end">
        <Button
          onClick={addSection}
          variant="outline"
          className="border-[#CC9966]/30 text-[#CC9966] hover:text-[#9C6137] hover:bg-[#FFF4C2]/10 py-6 px-12 shadow-sm transition-all rounded-[24px] group border-2"
        >
          <Plus className="w-6 h-6 mr-3 group-hover:scale-125 transition-transform" />
          <span className="font-black uppercase tracking-widest text-[10px]">Add Section</span>
        </Button>
      </div>


      <div className="flex justify-between gap-6 pt-12">
        <Button
          onClick={onPrev}
          variant="ghost"
          className="text-[#CC9966] font-black uppercase tracking-widest hover:text-[#9C6137] h-12 px-8 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4 mr-3" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!config.sections || config.sections.length === 0}
          className="bg-[#B37A4C] hover:bg-[#9C6137] text-white px-10 h-11 rounded-[16px] font-black uppercase tracking-widest transition-all text-[11px] disabled:opacity-30"
        >
          Next Step
          <ArrowRight className="w-4 h-4 ml-3" />
        </Button>
      </div>
    </div>
  );
};
