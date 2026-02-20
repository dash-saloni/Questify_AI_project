import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockCourses } from "@/lib/mockData";
import { aiContentPool } from "@/lib/aiContentPool";
import { Upload, Database, ArrowRight, ArrowLeft, FileUp, CheckCircle2, Loader2, Sparkles, Search, Type } from "lucide-react";
import Tesseract from "tesseract.js";

export const ContentSourceStep = ({ config, onUpdate, onNext, onPrev }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [parsingProgress, setParsingProgress] = useState(0);
  const [parsingStatus, setParsingStatus] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (config.contentSource !== "upload") {
      onUpdate("contentSource", "upload");
    }
  }, [config.contentSource, onUpdate]);

  const courseData = mockCourses.find((c) => c.id === config.subject);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleTextChange = async (text) => {
    onUpdate("syllabusContent", text);
    onUpdate("uploadedContent", text.substring(0, 30) + "...");

    // ... cleaning and extraction logic ...
    const lines = text.split('\n')
      .map(line => line.trim())
      .filter(line => {
        if (line.length < 3) return false;
        return true;
      });

    const structuredSyllabus = [];
    let currentUnit = null;
    let currentChapter = null;

    const unitRegex = /^(Unit|Module|Part|Section)\s*(I+V*|X*|[\d]+)(\s*[:-]?\s*)(.*)/i;
    const chapterRegex = /^(Chapter|Lexicon|Vault)\s*(\d+)(\s*[:-]?\s*)(.*)/i;

    lines.forEach(line => {
      const unitMatch = line.match(unitRegex);
      const chapterMatch = line.match(chapterRegex);

      if (unitMatch) {
        currentUnit = {
          id: `unit_${unitMatch[2]}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          title: unitMatch[4] || `Unit ${unitMatch[2]}`,
          fullLabel: line,
          chapters: [],
          topics: []
        };
        structuredSyllabus.push(currentUnit);
        currentChapter = null;
      } else if (chapterMatch) {
        if (currentUnit) {
          currentChapter = {
            id: `ch_${chapterMatch[2]}_${Date.now()}`,
            title: chapterMatch[4] || `Chapter ${chapterMatch[2]}`,
            fullLabel: line,
            topics: []
          };
          currentUnit.chapters.push(currentChapter);
        }
      } else {
        const stopWords = new Set(['and', 'the', 'for', 'with', 'from', 'this', 'that', 'your', 'units', 'marks', 'exam', 'paper', 'syllabus', 'course', 'university', 'hours', 'total', 'subject', 'code', 'session', 'duration', 'time', 'date', 'year', 'semester', 'module', 'learning', 'objective', 'outcome', 'aim']);
        let topic = line.replace(/[. ]+$/, "").trim();
        const firstWord = topic.split(' ')[0].toLowerCase();

        if (topic.length > 5 && !stopWords.has(firstWord)) {
          if (currentChapter) {
            currentChapter.topics.push(topic);
          } else if (currentUnit) {
            currentUnit.topics.push(topic);
          } else {
            structuredSyllabus.push({
              id: `general_${Date.now()}_${Math.random()}`,
              name: topic,
              isTopic: true
            });
          }
        }
      }
    });

    const extractedTopics = [];
    structuredSyllabus.forEach((item) => {
      if (item.isTopic) {
        extractedTopics.push({
          unitId: item.id,
          name: item.name,
          matchCount: 1,
          isFromPool: false,
          hierarchy: 'unstructured'
        });
      } else {
        item.chapters.forEach(ch => {
          ch.topics.forEach(t => {
            extractedTopics.push({
              unitId: `${item.id}_${ch.id}`,
              name: t,
              parentUnit: item.title,
              parentChapter: ch.title,
              matchCount: 2,
              isFromPool: false,
              hierarchy: 'chapter',
              keywords: t.split(/[\s,]+/).filter(w => w.length > 4)
            });
          });
        });
        item.topics.forEach(t => {
          extractedTopics.push({
            unitId: item.id,
            name: t,
            parentUnit: item.title,
            matchCount: 2,
            isFromPool: false,
            hierarchy: 'unit',
            keywords: t.split(/[\s,]+/).filter(w => w.length > 4)
          });
        });
      }
    });

    onUpdate("extractedTopics", extractedTopics);
    onUpdate("structuredSyllabus", structuredSyllabus);
  };

  const handleClearText = () => {
    onUpdate("uploadedContent", null);
    onUpdate("syllabusContent", "");
    onUpdate("extractedTopics", []);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-black text-[#22819A] uppercase italic tracking-tighter">Step 2: Upload Syllabus Here</h2>
        </div>

        {courseData && (
          <Card className="bg-[#22819A] border-none px-6 py-4 rounded-[22px] shadow-lg shadow-[#22819A]/20 relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
            <p className="text-sm font-black text-white flex items-center gap-3 relative z-10">
              <span className="font-black uppercase tracking-tight flex items-center gap-2 italic">
                {courseData.code} <span className="w-1.5 h-1.5 rounded-full bg-white/40" /> {courseData.name}
              </span>
            </p>
          </Card>
        )}
      </div>

      <Card className="p-6 bg-white border-2 border-[#22819A] rounded-[32px] shadow-2xl shadow-[#22819A]/10 space-y-6 relative overflow-hidden ring-8 ring-[#22819A]/5">
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#22819A]/10 to-transparent rounded-bl-full pointer-events-none" />

        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FEF7F8] rounded-2xl flex items-center justify-center border-2 border-[#22819A]/10 shadow-inner">
              <Type className="w-6 h-6 text-[#22819A]" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#22819A] uppercase tracking-[0.4em] italic opacity-80">
                Paste Your Content
              </h4>
            </div>
          </div>
          {config.syllabusContent && (
            <Button
              variant="default"
              size="sm"
              onClick={handleClearText}
              className="bg-red-500 hover:bg-red-600 text-white h-10 px-8 text-[11px] uppercase font-black tracking-widest rounded-2xl transition-all shadow-lg shadow-red-500/20"
            >
              Clear
            </Button>
          )}
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#22819A]/20 to-[#90C2E7]/20 rounded-[32px] blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <Textarea
            placeholder="Initialize cognitive upload... paste syllabus here. Example: Unit 1: Introduction to OS, process management..."
            value={config.syllabusContent || ""}
            onChange={(e) => handleTextChange(e.target.value)}
            className="min-h-[250px] bg-white border-2 border-[#22819A]/20 focus:border-[#22819A] text-black font-medium leading-relaxed rounded-[32px] shadow-none p-8 transition-all resize-none relative z-10 text-base"
          />
        </div>

        {config.extractedTopics && config.extractedTopics.length > 0 && (
          <div className="pt-8 border-t border-[#22819A]/5 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="w-5 h-5 text-[#22819A]" />
              <p className="text-[10px] text-[#90C2E7] uppercase font-black tracking-[0.3em] opacity-80">Extraction Sequence Successful:</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {config.extractedTopics.slice(0, 15).map((t, idx) => (
                <span key={idx} className="text-[10px] font-black bg-[#22819A]/5 text-[#22819A] border border-[#22819A]/10 px-5 py-2.5 rounded-2xl uppercase tracking-tighter shadow-sm hover:scale-105 transition-transform cursor-default">
                  {t.name}
                </span>
              ))}
              {config.extractedTopics.length > 15 && (
                <span className="text-[10px] font-black bg-[#90C2E7]/10 text-[#22819A]/60 px-5 py-2.5 rounded-2xl uppercase tracking-tighter">
                  + {config.extractedTopics.length - 15} more nodes
                </span>
              )}
            </div>
          </div>
        )}
      </Card>

      <div className="flex justify-between items-center gap-6 pt-10">
        <Button
          onClick={onPrev}
          variant="outline"
          className="text-[#22819A] font-black uppercase tracking-widest hover:bg-[#22819A] hover:text-white h-12 px-10 rounded-2xl border-2 border-[#22819A]/20 transition-all border-[#22819A]"
        >
          <ArrowLeft className="w-4 h-4 mr-3" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!config.syllabusContent}
          className="rounded-[24px] bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black uppercase tracking-[0.2em] text-[11px] px-10 h-12 shadow-xl shadow-[#22819A]/20 transition-all duration-500 active:scale-95 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          <span className="relative z-10 flex items-center gap-3">
            Generate
            <Sparkles className="w-4 h-4 animate-pulse" />
          </span>
        </Button>
      </div>
    </div>
  );
};
