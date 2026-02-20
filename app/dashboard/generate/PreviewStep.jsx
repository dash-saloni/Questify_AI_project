"use client";

import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle, AlertTriangle, Download, FileText, Printer as Print, ArrowLeft, BookOpen, BarChart3, Sparkles, ChevronDown, Hash, ShieldCheck } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
    mockCourses,
    mockQuestions,
    bloomsTaxonomy,
    courseOutcomes,
    mockPreviousPapers,
    getPreviousPapersForCourse,
    calculateSimilarityScore,
} from "@/lib/mockData";
import { aiContentPool } from "@/lib/aiContentPool";

export const PreviewStep = ({ config, onPrev, user }) => {
    const [similarityData, setSimilarityData] = useState(null);
    const [generatedQuestions, setGeneratedQuestions] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generationProgress, setGenerationProgress] = useState(0);
    const [generationStatus, setGenerationStatus] = useState("");
    const [error, setError] = useState(null);
    const generationStartedRef = useRef(false);
    const [showDownloadOptions, setShowDownloadOptions] = useState(false);

    useEffect(() => {
        const generateQuestions = async () => {
            const sectionsToUse = config.sections && config.sections.length > 0
                ? config.sections
                : [
                    {
                        id: "default_section",
                        name: "PART A",
                        slots: [
                            {
                                id: "default_slot",
                                numQuestions: 10,
                                marksPerQuestion: (config.totalMarks || 100) / 10
                            }
                        ]
                    }
                ];

            if (!config.subject) return;
            if (generationStartedRef.current) return;
            generationStartedRef.current = true;

            // Reset states
            setGeneratedQuestions([]);
            setSimilarityData(null);

            try {
                // Trigger Neural Synthesis (Always use AI Generation now)
                setIsGenerating(true);
                setGenerationProgress(0);

                const subjectData = mockCourses.find(c => c.id === config.subject);
                const subjectName = subjectData ? subjectData.name : "Subject";

                const statuses = [
                    { msg: "Connecting to Gemini 2.5 Flash...", progress: 10 },
                    { msg: `Analyzing syllabus for ${subjectName}...`, progress: 30 },
                    { msg: "Generating questions based on configuration...", progress: 60 },
                    { msg: "Reviewing and formatting output...", progress: 90 }
                ];

                // Start progress simulation
                let progressInterval = setInterval(() => {
                    setGenerationProgress(prev => {
                        if (prev >= 90) {
                            clearInterval(progressInterval);
                            return 90;
                        }
                        return prev + 5;
                    });
                }, 500);

                // API Call to Gemini
                console.log("Starting API generation...");
                const token = sessionStorage.getItem("kaagaz_token");
                const response = await fetch('/api/generate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        config: {
                            ...config,
                            subjectName: subjectName,
                            subjectCode: mockCourses.find(c => c.id === config.subject)?.code
                        }
                    }),
                });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(errorData.error || "Failed to generate questions");
                }

                const data = await response.json();
                console.log(`Generation successful. Secured in vault.`);
                setGenerationStatus("Neural Synthesis Complete. Secured in Vault.");
                const finalOutputQuestions = data.questions || [];

                clearInterval(progressInterval);
                setGenerationProgress(100);
                setGenerationStatus("Neural Synthesis Complete!");

                await new Promise(r => setTimeout(r, 500));
                setGeneratedQuestions(finalOutputQuestions);
            } catch (error) {
                console.error("Critical Generation Error:", error);
                setGenerationStatus("Neural Synthesis failed.");
                setError(error.message || "An unexpected error occurred during generation.");
            } finally {
                setIsGenerating(false);
            }

            // Simulation of Uniqueness/Similarity logic
            const similarityCourseData = mockCourses.find(c => c.id === config.subject);
            const similarityQuestions = generatedQuestions;
            if (similarityCourseData && similarityQuestions.length > 0) {
                const previousPapers = getPreviousPapersForCourse(similarityCourseData.code);
                if (previousPapers.length > 0) {
                    const lastPaper = previousPapers[previousPapers.length - 1];
                    const similarity = calculateSimilarityScore(
                        similarityQuestions.map((q) => q.text),
                        lastPaper.questions || []
                    );

                    setSimilarityData({
                        similarityScore: similarity,
                        lastPaperYear: lastPaper.year,
                        lastPaperType: lastPaper.examType,
                        warning: similarity > 20,
                    });
                } else {
                    setSimilarityData({
                        similarityScore: 0,
                        lastPaperYear: null,
                        lastPaperType: null,
                        warning: false,
                    });
                }
            }
        };

        generateQuestions();
    }, [config.subject, config.sections, config.selectedQuestionBank, config.contentSource]);

    const courseData = mockCourses.find((c) => c.id === config.subject);
    const totalMarks = (config.sections && config.sections.length > 0 ? config.sections : [
        {
            slots: [
                {
                    numQuestions: 10,
                    marksPerQuestion: (config.totalMarks || 100) / 10
                }
            ]
        }
    ]).reduce((total, section) => {
        const sectionMarks = (section.slots || []).reduce(
            (sum, slot) => sum + slot.numQuestions * slot.marksPerQuestion,
            0
        );
        return total + sectionMarks;
    }, 0);

    const getSimilarityColor = (score) => {
        if (score < 20) return "text-green-400";
        if (score < 40) return "text-yellow-400";
        return "text-red-400";
    };

    const getSimilarityBgColor = (score) => {
        if (score < 20) return "bg-green-900/20 border-green-800";
        if (score < 40) return "bg-yellow-900/20 border-yellow-800";
        return "bg-red-900/20 border-red-800";
    };

    const handlePreviewPrint = () => {
        const printWindow = window.open("", "_blank");
        const paperContent = generatePaperHTML();
        printWindow.document.write(paperContent);
        printWindow.document.close();
        setTimeout(() => {
            printWindow.print();
        }, 250);
    };

    const handleDownloadPDF = async () => {
        try {
            const toastRef = await import("sonner").then(({ toast }) =>
                toast.loading("Generating Multi-page PDF...", {
                    description: "Optimizing layout for A4 standards..."
                })
            );

            // Create a temporary container for PDF rendering
            const container = document.createElement("div");
            container.style.position = "absolute";
            container.style.left = "-9999px";
            container.style.top = "0";
            container.style.width = "750px"; // Closer to A4 width in px at 96 DPI

            // Single source of truth for PDF content
            container.innerHTML = generatePaperHTML();
            document.body.appendChild(container);

            const canvas = await html2canvas(container, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: "#ffffff",
                windowWidth: 750
            });

            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF({
                orientation: "p",
                unit: "px",
                format: "a4"
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;

            const imgWidth = pdfWidth;
            const imgHeight = (canvasHeight * pdfWidth) / canvasWidth;

            let heightLeft = imgHeight;
            let position = 0;

            // Add first page
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pdfHeight;

            // Add additional pages if content exceeds A4 height
            while (heightLeft > 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pdfHeight;
            }

            pdf.save(`${courseData?.code || 'Paper'}-${config.examType}.pdf`);

            document.body.removeChild(container);

            import("sonner").then(({ toast }) => {
                toast.dismiss(toastRef);
                toast.success("PDF Downloaded Successfully!");
            });
        } catch (err) {
            console.error("PDF Generation failed:", err);
            import("sonner").then(({ toast }) => {
                toast.error("PDF Generation Failed");
            });
        }
    };

    const handleDownloadText = () => {
        try {
            const element = document.createElement("a");
            const paperContent = generatePaperText();
            element.setAttribute(
                "href",
                `data:text/plain;charset=utf-8,${encodeURIComponent(paperContent)}`
            );
            element.setAttribute(
                "download",
                `${courseData?.code || 'Paper'}-${config.examType}-${new Date().toISOString().split("T")[0]}.txt`
            );
            element.style.display = "none";
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);

            import("sonner").then(({ toast }) => {
                toast.success("Text File Downloaded Successfully!");
            });
        } catch (err) {
            console.error("Text Download failed:", err);
            import("sonner").then(({ toast }) => {
                toast.error("Text Download Failed");
            });
        }
    };

    const handleGenerateAndSave = () => {
        const paperData = {
            id: `paper_${Date.now()}`,
            subject: config.subject,
            examType: config.examType,
            duration: config.duration,
            totalMarks,
            sections: config.sections,
            questions: generatedQuestions,
            similarityScore: similarityData?.similarityScore || 0,
            createdAt: new Date().toISOString(),
        };

        // Simulate saving to backend
        const existingPapers = JSON.parse(localStorage.getItem("generated_papers") || "[]");
        existingPapers.push(paperData);
        localStorage.setItem("generated_papers", JSON.stringify(existingPapers));

        alert(
            `✓ Paper saved successfully!\n\nPaper ID: ${paperData.id}\nTotal Questions: ${generatedQuestions.length}\nTotal Marks: ${totalMarks}\nUniqueness Score: ${similarityData?.similarityScore || 0}%`
        );
    };

    const generatePaperText = () => {
        let currentChoiceGroup = ""; // Fix: Initialize missing variable
        let text = `${"=".repeat(80)}\n`;
        text += `UNIVERSITY EXAMINATION\n`;
        text += `${"=".repeat(80)}\n\n`;
        text += `SUBJECT: ${courseData?.code} - ${courseData?.name}\n`;
        text += `SEMESTER: ${config.semester}\n`;
        text += `EXAMINATION: ${config.examType}\n`;
        text += `TIME: ${config.duration} MINUTES\n`;
        text += `TOTAL MARKS: ${totalMarks}\n`;
        text += `${"=".repeat(80)}\n\n`;

        let currentSection = "";
        generatedQuestions.forEach((q, idx) => {
            if (q.sectionName !== currentSection) {
                currentSection = q.sectionName;
                const displaySection = (config.examType === "Mid Term" || config.examType === "Mid-Sem") ? "QUESTIONS" : currentSection;
                text += `\n${displaySection.toUpperCase()}\n`;
                text += `${"-".repeat(displaySection.length)}\n\n`;
            }

            const isOR = q.includeOptions && idx % 4 === 2; // Trigger OR before (c) for Semester
            if (isOR && config.examType !== "Mid Term" && config.examType !== "Mid-Sem") {
                text += `   --- OR ---\n`;
            }

            // Detect start of Mid-Sem choice groups
            if (config.examType === "Mid Term" || config.examType === "Mid-Sem") {
                if (q.choiceGroup && q.choiceGroup !== currentChoiceGroup) {
                    currentChoiceGroup = q.choiceGroup;
                    text += `\n   **[ ${q.choiceGroup === "ANY_TWO" ? "ANSWER ANY TWO QUESTIONS" : "ANSWER EITHER (a) OR (b)"} ]**\n\n`;
                }
            }

            const labels = ['a', 'b', 'c', 'd'];
            // If Mid-Sem uses q.subQuestion, use that. Otherwise use a/b/c/d cycle.
            const subLabel = q.subQuestion ? `(${q.subQuestion})` : (q.includeOptions ? labels[idx % 4] : "");
            const label = q.includeOptions ? `Q${q.questionIndex}${subLabel}` : `Q${idx + 1}`;
            text += `${label}. ${q.text.padEnd(60)} [${q.marks}]\n`;
        });

        return text;
    };

    const generatePaperHTML = (forPrint = false) => {
        return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${courseData?.code} - ${config.examType}</title>
      <style>
    @page { size: A4; margin: 2.0cm; }
    body { font-family: "Times New Roman", Times, serif; color: #000; line-height: 1.6; font-size: 11pt; background: #fff; padding: 0; margin: 0; }
    .paper-container { padding: 40px; }
    .header { text-align: center; margin-bottom: 25px; }
    .header h1 { margin: 0; font-size: 16pt; text-transform: uppercase; border-bottom: 1.5px solid #000; padding-bottom: 8px; margin-bottom: 10px; }
    .metadata { display: flex; justify-content: space-between; margin-bottom: 15px; font-weight: bold; border-bottom: 1px solid #000; padding-bottom: 5px; font-size: 10pt; }
    .subject-info { text-align: center; font-weight: bold; margin-bottom: 15px; font-size: 12pt; border-bottom: 1px solid #eee; padding-bottom: 5px; }
    .section-header { text-align: center; font-weight: bold; text-decoration: underline; margin-top: 20px; margin-bottom: 15px; text-transform: uppercase; font-size: 11pt; }
    .question-row { display: grid; grid-template-columns: 50px 1fr 60px; gap: 10px; margin-bottom: 12px; page-break-inside: avoid; align-items: start; }
    .question-label { font-weight: bold; text-align: left; }
    .question-text { text-align: justify; padding-right: 10px; }
    .question-marks { text-align: right; font-weight: bold; white-space: nowrap; }
    .or-label { text-align: center; font-weight: bold; font-style: italic; margin: 12px 0; font-size: 10pt; color: #444; }
    .instructions { font-style: italic; font-size: 9.5pt; margin-bottom: 15px; text-align: center; }
  </style>
    </head>
    <body ${forPrint ? 'onload="window.print()"' : ''}>
      <div class="paper-container">
      <div class="header">
        <h1>University Examination Authority</h1>
        <div class="metadata">
          <span>TIME: ${config.duration} MINS</span>
          <span>EXAM: ${config.examType.toUpperCase()}</span>
          <span>TOTAL MARKS: ${totalMarks}</span>
        </div>
      </div>
      
      <div class="subject-info">
        ${courseData?.code}: ${courseData?.name} (Semester ${config.semester})
      </div>

      <div class="instructions">
        Instructions: Answer all questions as per the section requirements. Scientific calculators are allowed unless specified.
      </div>

      <div class="paper-content">
        ${(() => {
                let currentSection = "";
                let currentChoiceGroup = "";
                return generatedQuestions.map((q, idx) => {
                    let html = "";
                    if (q.sectionName !== currentSection) {
                        currentSection = q.sectionName;
                        const displaySection = (config.examType === "Mid Term" || config.examType === "Mid-Sem") ? "QUESTIONS" : currentSection;
                        html += `<div class="section-header">${displaySection}</div>`;
                    }

                    // Mid-Sem Choice Group Instruction
                    if (config.examType === "Mid Term" || config.examType === "Mid-Sem") {
                        if (q.choiceGroup && q.choiceGroup !== currentChoiceGroup) {
                            currentChoiceGroup = q.choiceGroup;
                            const instruction = q.choiceGroup === "ANY_TWO" ? "ANSWER ANY TWO QUESTIONS" : q.choiceGroup === "OR" ? "ANSWER EITHER (a) OR (b)" : "";
                            if (instruction) html += `<div class="instructions" style="text-align: center; color: #000; font-weight: bold; margin: 10px 0;">[ ${instruction} ]</div>`;
                        }
                    }

                    const isOR = q.includeOptions && idx % 4 === 2;
                    const labels = ['a', 'b', 'c', 'd'];
                    const subLabel = q.subQuestion ? `(${q.subQuestion})` : (q.includeOptions ? labels[idx % 4] : "");
                    const label = q.includeOptions ? `Q.${q.questionIndex}${subLabel}` : `Q.${idx + 1}`;

                    if (isOR && config.examType !== "Mid Term" && config.examType !== "Mid-Sem") {
                        html += `<div class="or-label">--- OR ---</div>`;
                    }

                    html += `
              <div class="question-row">
                <div class="question-label">${label}</div>
                <div class="question-text">${q.text}</div>
                <div class="question-marks">[ ${q.marks} ]</div>
              </div>
            `;
                    return html;
                }).join("");
            })()}
      </div>
      </div>
    </body>
    </html>
    `;
    };

    return (
        <div className="space-y-6">
            <div className="mb-10">
                <h2 className="text-2xl font-black text-[#22819A] mb-3 uppercase italic tracking-tighter">
                    Step 3: Final Review
                </h2>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl mb-6 animate-in slide-in-from-top-2">
                    <h4 className="font-black uppercase tracking-widest flex items-center gap-3 mb-2 text-red-800">
                        <AlertTriangle className="w-5 h-5" />
                        Generation Failed
                    </h4>
                    <p className="text-sm font-medium opacity-90">{error}</p>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.location.reload()}
                        className="mt-4 border-red-200 text-red-700 hover:bg-red-100 hover:text-red-900"
                    >
                        Reload & Try Again
                    </Button>
                </div>
            )}

            {/* Paper Summary or Loading State */}
            {isGenerating ? (
                <Card className="bg-[#FEF7F8]/90 border-[#22819A] p-12 text-center rounded-[32px] shadow-2xl shadow-[#CDD4DD]/5 backdrop-blur-xl border-2">
                    <div className="max-w-md mx-auto space-y-10">
                        <div className="relative w-32 h-32 mx-auto">
                            <div className="absolute inset-0 border-4 border-[#90C2E7]/30 rounded-full"></div>
                            <div
                                className="absolute inset-0 border-4 border-[#22819A] rounded-full border-t-transparent animate-spin"
                            ></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <BarChart3 className="w-14 h-14 text-[#22819A]" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-3xl font-black text-[#22819A] uppercase italic tracking-tighter">Neural Synthesis</h3>
                            <p className="text-[#90C2E7] font-black uppercase tracking-widest text-[12px] px-8 opacity-80">{generationStatus}</p>
                        </div>

                        <div className="relative pt-2">
                            <div className="flex mb-4 items-center justify-between">
                                <div>
                                    <span className="text-[10px] font-black inline-block py-2.5 px-6 uppercase rounded-full text-white bg-[#22819A] tracking-[0.2em] shadow-xl shadow-[#90C2E7]/20">
                                        Engine Active
                                    </span>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm font-black text-[#22819A] tabular-nums">
                                        {generationProgress}%
                                    </span>
                                </div>
                            </div>
                            <div className="overflow-hidden h-3 mb-8 flex rounded-full bg-[#90C2E7]/20 shadow-inner border border-[#CDD4DD]/20">
                                <div
                                    style={{ width: `${generationProgress}%` }}
                                    className="shadow-lg shadow-[#90C2E7]/10 flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#22819A] transition-all duration-700 rounded-full"
                                ></div>
                            </div>
                        </div>

                        <p className="text-[10px] text-[#22819A] font-black uppercase tracking-widest italic opacity-50">
                            Synchronizing structural nodes with knowledge vectors...
                        </p>
                    </div>
                </Card>
            ) : (
                <>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10 animate-in slide-in-from-bottom-6 duration-700">
                        {/* Core Paper Card */}
                        {/* Core Assessment Information Node (Quick Actions Style) */}
                        <Card className="bg-white border-[#22819A] shadow-sm rounded-[32px] p-6 lg:col-span-1 border-2 flex flex-col justify-center">
                            <div className="space-y-4">
                                {/* Paper Number */}
                                <div className="w-full flex items-center h-12 rounded-xl bg-[#90C2E7] hover:bg-[#22819A] text-[#22819A] hover:text-white font-black transition-all duration-500 shadow-xl shadow-[#90C2E7]/20 uppercase tracking-widest text-[11px] px-6 gap-4 group cursor-default">
                                    <Hash className="w-4 h-4 mr-2 transition-colors group-hover:text-white" />
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] opacity-60 leading-none mb-1">Paper No</span>
                                        <span className="italic tracking-tighter truncate max-w-[140px] leading-none text-[14px]">{courseData?.code}</span>
                                    </div>
                                </div>

                                {/* Subject Name */}
                                <div className="w-full flex items-center h-12 rounded-xl bg-[#90C2E7] hover:bg-[#22819A] text-[#22819A] hover:text-white font-black transition-all duration-500 shadow-xl shadow-[#90C2E7]/20 uppercase tracking-widest text-[11px] px-6 gap-4 group cursor-default">
                                    <BookOpen className="w-4 h-4 mr-2 transition-colors group-hover:text-white" />
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] opacity-60 leading-none mb-1">Subject</span>
                                        <span className="italic tracking-tighter truncate max-w-[140px] leading-none text-[14px]">{courseData?.name}</span>
                                    </div>
                                </div>

                                {/* Exam Type */}
                                <div className="w-full flex items-center h-12 rounded-xl bg-[#90C2E7] hover:bg-[#22819A] text-[#22819A] hover:text-white font-black transition-all duration-500 shadow-xl shadow-[#90C2E7]/20 uppercase tracking-widest text-[11px] px-6 gap-4 group cursor-default">
                                    <ShieldCheck className="w-4 h-4 mr-2 transition-colors group-hover:text-white" />
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] opacity-60 leading-none mb-1">Exam Mode • {config.totalMarks}M</span>
                                        <span className="italic tracking-tighter truncate max-w-[140px] leading-none text-[14px]">{config.examType}</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Marks Distribution Card */}
                        <Card className="lg:col-span-2 bg-white border-[#22819A] overflow-hidden rounded-[24px] shadow-sm border-2 h-full flex flex-col">
                            <div className="bg-[#22819A] p-4 border-b border-white/10">
                                <h3 className="font-black text-white flex items-center gap-3 uppercase tracking-[0.3em] text-[10px]">
                                    <BookOpen className="w-4 h-4 text-[#90C2E7]" />
                                    Marks Distribution
                                </h3>
                            </div>
                            <div className="divide-y divide-[#22819A]/5 bg-white overflow-y-auto max-h-[160px] flex-1">
                                {(config.sections && config.sections.length > 0 ? config.sections : []).map((section) => (
                                    <div key={section.id} className="p-4 hover:bg-[#22819A]/5 transition-colors">
                                        {section.slots && section.slots.length > 0 ? (
                                            section.slots.map((slot, idx) => (
                                                <div key={slot.id} className="flex items-center justify-between gap-4 py-1.5 first:pt-0 last:pb-0">
                                                    <div className="flex items-center gap-6">
                                                        {idx === 0 ? (
                                                            <h4 className="font-black text-[#22819A] text-sm uppercase tracking-tighter italic min-w-[100px]">
                                                                {section.name}
                                                            </h4>
                                                        ) : (
                                                            <div className="min-w-[100px]" />
                                                        )}
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-[11px] font-black text-[#90C2E7] uppercase tracking-widest italic opacity-80">
                                                                {slot.numQuestions} no. × {slot.marksPerQuestion} marks
                                                            </span>
                                                            <span className="w-1 h-1 rounded-full bg-[#CDD4DD]" />
                                                            <div className="flex gap-2">
                                                                {bloomsTaxonomy.find(b => b.id === slot.bloomsLevel) && (
                                                                    <span className="text-[9px] font-black text-[#22819A]/40 uppercase italic">
                                                                        {bloomsTaxonomy.find(b => b.id === slot.bloomsLevel)?.level}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-black text-[#22819A] tabular-nums text-sm italic">
                                                            {slot.numQuestions * slot.marksPerQuestion} <span className="text-[9px] uppercase tracking-widest text-[#90C2E7] ml-1">marks</span>
                                                        </span>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-xs text-[#90C2E7] font-black uppercase tracking-widest italic opacity-50">Empty Node Partition</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Uniqueness Check Warning */}
                    {similarityData && (
                        <Card
                            className={`${similarityData.warning ? "bg-red-50/50 border-red-500 shadow-red-200/10" : "bg-white border-[#22819A] shadow-[#90C2E7]/10"} p-6 rounded-[32px] shadow-xl animate-in slide-in-from-bottom-6 duration-700 delay-100 border-2 mb-10 overflow-hidden relative`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
                            <div className="flex items-center gap-10 relative z-10">
                                <div className={`w-20 h-20 rounded-[32px] flex items-center justify-center shadow-2xl transition-all duration-700 ${similarityData.warning ? "bg-red-500 text-white shadow-red-500/30 scale-110" : "bg-[#22819A] text-white shadow-[#22819A]/30"}`}>
                                    {similarityData.warning ? <AlertTriangle className="w-10 h-10" /> : <CheckCircle className="w-10 h-10 stroke-[3]" />}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-black text-[#22819A] text-2xl mb-2 uppercase italic tracking-tighter">
                                        Uniqueness Index: <span className="text-[#90C2E7] tabular-nums">{100 - similarityData.similarityScore}%</span>
                                    </h4>
                                    <p className={`text-[11px] font-black uppercase tracking-[0.3em] leading-relaxed max-w-2xl ${similarityData.warning ? "text-red-700" : "text-[#90C2E7] opacity-80"
                                        }`}>
                                        {similarityData.warning
                                            ? `Warning: Excessive overlap with historical data points. Reviewing structural vectors for uniqueness is mandatory.`
                                            : `Exceptional Uniqueness: Theoretical overlap with historical repositories is within safe parameters.`}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    )}


                    {/* Generated Questions Preview */}
                    {generatedQuestions.length > 0 && (
                        <Card className="bg-white border-[#22819A] overflow-hidden rounded-[32px] shadow-2xl shadow-[#22819A]/20 animate-in slide-in-from-bottom-6 duration-700 delay-200 border-2 mb-10">
                            <div className="bg-[#22819A] p-4 border-b border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />
                                <h3 className="font-black text-white flex items-center gap-4 uppercase tracking-[0.1em] text-xl relative z-10 italic">
                                    <div className="w-12 h-12 rounded-xl bg-white text-[#22819A] flex items-center justify-center shadow-2xl scale-90 not-italic">
                                        <Sparkles className="w-6 h-6" />
                                    </div>
                                    Generated Synthesis <span className="text-[#90C2E7] font-black ml-2 text-base">— {generatedQuestions.length} Questions Secured</span>
                                </h3>
                            </div>
                            <div className="divide-y-2 divide-[#FEF7F8] max-h-[600px] overflow-y-auto custom-scrollbar bg-white">
                                {generatedQuestions.map((question, idx) => {
                                    const isOR = question.includeOptions && idx % 4 === 2;
                                    const labels = ['a', 'b', 'c', 'd'];
                                    const subLabel = question.subQuestion ? `(${question.subQuestion})` : (question.includeOptions ? labels[idx % 4] : "");
                                    const label = question.includeOptions ? `Q${question.questionIndex}${subLabel}` : `Q${idx + 1}`;

                                    return (
                                        <div key={question.id} className="group">
                                            {isOR && (
                                                <div className="flex items-center gap-8 px-16 py-6 bg-[#FEF7F8]">
                                                    <div className="h-[1.5px] flex-1 bg-[#90C2E7]/20" />
                                                    <span className="text-[10px] font-black text-[#90C2E7] uppercase tracking-[0.5em] italic opacity-60">or logical divergence</span>
                                                    <div className="h-[1.5px] flex-1 bg-[#90C2E7]/20" />
                                                </div>
                                            )}
                                            <div className="p-8 hover:bg-[#FEF7F8] transition-all duration-500 border-b border-[#F8FAFC] last:border-0 relative">
                                                <div className="flex gap-8">
                                                    <span className="text-lg font-black text-[#90C2E7]/30 flex-shrink-0 w-12 tabular-nums group-hover:text-[#22819A] transition-colors italic tracking-tighter">
                                                        {label}
                                                    </span>
                                                    <div className="flex-1">
                                                        <p className="text-lg text-[#22819A] font-black mb-4 leading-relaxed uppercase tracking-tight opacity-90 italic">
                                                            {question.text}
                                                        </p>
                                                        <div className="flex gap-3 flex-wrap items-center">
                                                            <div className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-xl border border-[#22819A]/5 shadow-sm">
                                                                <span className="w-1 h-1 rounded-full bg-[#90C2E7]" />
                                                                <span className="text-[9px] font-black text-[#22819A] uppercase tracking-[0.2em]">{question.marks} MARKS</span>
                                                            </div>
                                                            {question.type && (
                                                                <div className="flex items-center gap-2 bg-white px-4 py-1.5 rounded-xl border border-[#22819A]/5 shadow-sm">
                                                                    <span className="w-1 h-1 rounded-full bg-[#CDD4DD]" />
                                                                    <span className="text-[9px] font-black text-[#22819A]/70 uppercase tracking-[0.2em]">{question.type}</span>
                                                                </div>
                                                            )}
                                                            {question.aiMethod && (
                                                                <div className="ml-auto flex items-center gap-2">
                                                                    <div className="w-6 h-[1.5px] bg-[#90C2E7]/20" />
                                                                    <span className="text-[9px] font-black text-[#90C2E7] uppercase tracking-[0.3em] italic opacity-60 flex items-center gap-2">
                                                                        <Sparkles className="w-3 h-3" /> SYNTHESIZED BY FLASH
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </Card>
                    )}

                    <div className="flex justify-between pt-10">
                        <Button
                            variant="outline"
                            onClick={onPrev}
                            className="rounded-[20px] border-2 border-[#22819A]/20 bg-white text-[#22819A] hover:bg-[#22819A] hover:text-white font-black uppercase tracking-[0.2em] text-[10px] px-8 h-11 transition-all duration-500 shadow-sm"
                        >
                            <ArrowLeft className="w-4 h-4 mr-3" />
                            Back
                        </Button>
                        <div className="flex gap-4">
                            <Button
                                onClick={handlePreviewPrint}
                                disabled={generatedQuestions.length === 0}
                                className="rounded-[20px] bg-[#22819A] border-2 border-[#22819A] text-white hover:bg-[#22819A]/90 font-black uppercase tracking-[0.2em] text-[10px] px-8 h-11 shadow-lg shadow-[#22819A]/10 transition-all duration-500 active:scale-95"
                            >
                                <Print className="w-4 h-4 mr-3" />
                                Preview Paper
                            </Button>

                            <div className="relative">
                                <Button
                                    onClick={() => setShowDownloadOptions(!showDownloadOptions)}
                                    disabled={generatedQuestions.length === 0}
                                    className="rounded-[20px] bg-[#22819A] hover:bg-[#22819A]/90 text-white font-black uppercase tracking-[0.1em] text-[10px] px-8 h-11 shadow-2xl shadow-[#22819A]/20 transition-all duration-500 active:scale-95 flex items-center"
                                >
                                    <Download className="w-4 h-4 mr-3" />
                                    Download
                                    <ChevronDown className={`w-4 h-4 ml-2 transition-transform duration-300 ${showDownloadOptions ? 'rotate-180' : ''}`} />
                                </Button>

                                {showDownloadOptions && (
                                    <div className="absolute bottom-full right-0 mb-4 w-44 bg-white border-2 border-[#22819A] rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.3)] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 z-50">
                                        <button
                                            onClick={() => { handleDownloadPDF(); setShowDownloadOptions(false); }}
                                            className="w-full px-6 py-4 text-left text-[10px] font-black text-[#22819A] uppercase tracking-widest hover:bg-[#22819A] hover:text-white transition-colors flex items-center gap-3 border-b border-[#22819A]/10"
                                        >
                                            <Download className="w-4 h-4" /> PDF Format
                                        </button>
                                        <button
                                            onClick={() => { handleDownloadText(); setShowDownloadOptions(false); }}
                                            className="w-full px-6 py-4 text-left text-[10px] font-black text-[#22819A] uppercase tracking-widest hover:bg-[#22819A] hover:text-white transition-colors flex items-center gap-3"
                                        >
                                            <FileText className="w-4 h-4" /> Text Format
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )
            }
        </div >
    );
};
