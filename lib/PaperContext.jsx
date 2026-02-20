"use client";

import React, { createContext, useContext, useState } from "react";

const PaperContext = createContext();

export const usePaperConfig = () => {
  const context = useContext(PaperContext);
  if (!context) {
    throw new Error("usePaperConfig must be used within PaperProvider");
  }
  return context;
};

export const PaperProvider = ({ children }) => {
  const [paperConfig, setPaperConfig] = useState({
    // Step 1: Configuration
    subject: "",
    examType: "Mid Term",
    duration: 60,
    totalMarks: 20,

    // Step 2: Template
    sections: [
      {
        id: "initial_section_a",
        name: "Section A",
        slots: [
          { id: "initial_slot_a", numQuestions: 2, marksPerQuestion: 8 }
        ]
      },
      {
        id: "initial_section_b",
        name: "Section B",
        slots: [
          { id: "initial_slot_b", numQuestions: 1, marksPerQuestion: 4 }
        ]
      }
    ],

    // Step 3: Content Source
    contentSource: "questionBank",
    selectedQuestionBank: null,
    uploadedContent: null,
    syllabusContent: "",
    extractedTopics: [],

    // Step 4: Preview
    generatedQuestions: [],
    similarityScore: 0,
  });

  const updateConfig = (key, value) => {
    setPaperConfig((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const addSection = (sectionData) => {
    setPaperConfig((prev) => ({
      ...prev,
      sections: [...prev.sections, { ...sectionData, id: Date.now() }],
    }));
  };

  const updateSection = (sectionId, updatedData) => {
    setPaperConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId ? { ...section, ...updatedData } : section
      ),
    }));
  };

  const removeSection = (sectionId) => {
    setPaperConfig((prev) => ({
      ...prev,
      sections: prev.sections.filter((section) => section.id !== sectionId),
    }));
  };

  const addQuestionSlot = (sectionId, slotData) => {
    setPaperConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
            ...section,
            slots: [
              ...(section.slots || []),
              { ...slotData, id: Date.now() },
            ],
          }
          : section
      ),
    }));
  };

  const updateQuestionSlot = (sectionId, slotId, updatedData) => {
    setPaperConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
            ...section,
            slots: (section.slots || []).map((slot) =>
              slot.id === slotId ? { ...slot, ...updatedData } : slot
            ),
          }
          : section
      ),
    }));
  };

  const removeQuestionSlot = (sectionId, slotId) => {
    setPaperConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.id === sectionId
          ? {
            ...section,
            slots: (section.slots || []).filter((slot) => slot.id !== slotId),
          }
          : section
      ),
    }));
  };

  const resetConfig = () => {
    setPaperConfig({
      subject: "",
      examType: "Mid Term",
      duration: 60,
      totalMarks: 20,
      sections: [
        {
          id: "initial_section_a",
          name: "Section A",
          slots: [
            { id: "initial_slot_a", numQuestions: 2, marksPerQuestion: 8 }
          ]
        },
        {
          id: "initial_section_b",
          name: "Section B",
          slots: [
            { id: "initial_slot_b", numQuestions: 1, marksPerQuestion: 4 }
          ]
        }
      ],
      contentSource: "questionBank",
      selectedQuestionBank: null,
      uploadedContent: null,
      syllabusContent: "",
      extractedTopics: [],
      generatedQuestions: [],
      similarityScore: 0,
    });
  };

  const value = {
    paperConfig,
    updateConfig,
    addSection,
    updateSection,
    removeSection,
    addQuestionSlot,
    updateQuestionSlot,
    removeQuestionSlot,
    resetConfig,
  };

  return (
    <PaperContext.Provider value={value}>{children}</PaperContext.Provider>
  );
};
