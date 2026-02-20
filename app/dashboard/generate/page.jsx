"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AppLayout } from "@/app/layout/AppLayout";
import { PaperProvider, usePaperConfig } from "@/lib/PaperContext";
import { ConfigurationStep } from "./ConfigurationStep";
import { TemplateBuilder } from "./TemplateBuilder";
import { ContentSourceStep } from "./ContentSourceStep";
import { PreviewStep } from "./PreviewStep";
import { CheckCircle2, Circle } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

const steps = [
  { id: 1, name: "Configuration", icon: "⚙️" },
  { id: 2, name: "Content Source", icon: "📚" },
  { id: 3, name: "Preview & Review", icon: "👁️" },
];

function GeneratorContent() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const { paperConfig, updateConfig, addSection, updateSection, removeSection } =
    usePaperConfig();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCancel = () => {
    router.push("/dashboard");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ConfigurationStep
            config={paperConfig}
            onUpdate={updateConfig}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <ContentSourceStep
            config={paperConfig}
            onUpdate={updateConfig}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        );
      case 3:
        return <PreviewStep config={paperConfig} onPrev={handlePrev} user={user} />;
      default:
        return null;
    }
  };

  return (
    <AppLayout user={user}>
      <div className="space-y-6 max-w-6xl mx-auto items-center">
        {/* Stepper */}
        <Card className="bg-white border-[#22819A] shadow-xl shadow-[#90C2E7]/10 p-8 rounded-[40px] border-2 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#90C2E7]/5 to-transparent rounded-bl-full pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            {steps.map((step, idx) => (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  onClick={() => idx < currentStep && setCurrentStep(step.id)}
                  className={`relative flex items-center justify-center w-14 h-14 rounded-[22px] font-black transition-all duration-500 shadow-sm ${currentStep >= step.id
                    ? "bg-[#22819A] text-white shadow-xl shadow-[#22819A]/20 scale-110"
                    : "bg-[#90C2E7]/10 text-[#90C2E7] border border-[#22819A]/10"
                    } ${idx < currentStep && "cursor-pointer hover:scale-125 active:scale-95"}`}
                >
                  {currentStep > step.id ? (
                    <CheckCircle2 className="w-6 h-6 stroke-[3]" />
                  ) : (
                    <span className="text-base tracking-tighter">{step.id}</span>
                  )}
                </button>
                {idx < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1.5 mx-6 rounded-full transition-all duration-700 ${currentStep > step.id ? "bg-[#22819A] shadow-sm shadow-[#22819A]/10" : "bg-[#CDD4DD]/30"
                      }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-8 px-2 relative z-10">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`text-center flex-1 transition-all duration-500 ${currentStep === step.id
                  ? "text-[#22819A] font-black scale-105"
                  : "text-[#90C2E7] font-black opacity-50"
                  }`}
              >
                <div className="text-[13px] tracking-[0.2em] italic uppercase">{step.name}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Content */}
        <Card className="bg-white/80 border-[#22819A] shadow-2xl shadow-[#90C2E7]/10 rounded-[56px] border-2 backdrop-blur-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#90C2E7]/5 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="p-8 md:p-10 relative z-10">
            {renderStep()}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}

export default function GeneratePaperPage() {
  return (
    <PaperProvider>
      <GeneratorContent />
    </PaperProvider>
  );
}
