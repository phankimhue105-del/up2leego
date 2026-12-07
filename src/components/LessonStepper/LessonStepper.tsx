import React from 'react';
import {
  Award,
  BookOpen,
  Check,
  MessageSquareText,
  Mic,
  Puzzle,
} from 'lucide-react';
import { LessonStep } from '../../types/curriculum';

interface StepConfig {
  id: LessonStep;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STEPS: StepConfig[] = [
  { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
  { id: 'pattern', label: 'Model Pattern', icon: MessageSquareText },
  { id: 'practice', label: 'Practice', icon: Puzzle },
  { id: 'speaking', label: 'Speaking', icon: Mic },
  { id: 'completed', label: 'Completed', icon: Award },
];

interface LessonStepperProps {
  currentStep: LessonStep;
  visitedSteps: LessonStep[];
  completedSteps: LessonStep[];
  isLessonCompleted: boolean;
  onSelectStep: (step: LessonStep) => void;
}

export const LessonStepper: React.FC<LessonStepperProps> = ({
  currentStep,
  visitedSteps,
  completedSteps,
  isLessonCompleted,
  onSelectStep,
}) => {
  return (
    <nav
      aria-label="Lesson learning steps"
      className="w-full max-w-[1040px] mx-auto px-4 sm:px-6 pt-5 pb-2"
    >
      <div className="flex items-center justify-start md:justify-between gap-2 overflow-x-auto pb-1 no-scrollbar">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted =
            completedSteps.includes(step.id) ||
            (step.id === 'completed' && isLessonCompleted);
          const isVisited = !isCompleted && visitedSteps.includes(step.id);

          return (
            <React.Fragment key={step.id}>
              <button
                type="button"
                onClick={() => onSelectStep(step.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91B2B] ${
                  isActive
                    ? 'bg-[#D91B2B] text-white shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100/80'
                    : isVisited
                    ? 'bg-slate-50 text-slate-700 border border-slate-300 hover:border-slate-400 hover:text-slate-900'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isVisited
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-slate-100 text-slate-500 group-hover:text-slate-700'
                  }`}
                >
                  {isCompleted && !isActive ? (
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  ) : (
                    <Icon className="w-3.5 h-3.5" />
                  )}
                </span>
                <span>{step.label}</span>
              </button>

              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`hidden md:block flex-1 h-[2px] min-w-[16px] rounded-full ${
                    isCompleted ? 'bg-emerald-200' : 'bg-slate-200'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
