import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { toSpokenText } from '../../data/patterns/patternCatalog';
import { audioService } from '../../services/audioService/audioService';
import {
  CurriculumSection,
  LessonNode,
  LessonProgressRecord,
  LessonStep,
} from '../../types/curriculum';
import { CompletionModule } from '../Completion/CompletionModule';
import { ModelPatternModule } from '../ModelPattern/ModelPatternModule';
import { PracticeModule } from '../Practice/PracticeModule';
import { SpeakingModule } from '../Speaking/SpeakingModule';
import { VocabularyModule } from '../Vocabulary/VocabularyModule';

const STEP_ORDER: LessonStep[] = [
  'vocabulary',
  'pattern',
  'practice',
  'speaking',
  'completed',
];

interface LessonWorkspaceProps {
  section: CurriculumSection;
  lesson: LessonNode;
  currentStep: LessonStep;
  lessonProgress: Record<string, LessonProgressRecord>;
  nextLesson: LessonNode | null;
  onPrevStep: () => void;
  onNextStep: () => void;
  onSelectStep: (step: LessonStep) => void;
  onSelectLesson: (lessonId: string) => void;
  onMarkVocabReviewed: (vocabId: string) => void;
  onMarkPatternDone: (interactionId: string) => void;
  onSavePracticeResult: (score: number, total: number) => void;
  onMarkSpeakingDone: (promptId: string) => void;
  onOpenMap: () => void;
}

const STEP_LABELS: Record<LessonStep, { title: string; summary: string }> = {
  vocabulary: {
    title: 'Vocabulary',
    summary: 'Core words and expressions from the Everybody Up 2 syllabus.',
  },
  pattern: {
    title: 'Model Pattern',
    summary: 'Target sentence structures, highlighted grammar, and guided dialogue.',
  },
  practice: {
    title: 'Practice',
    summary: 'Interactive exercises to practice vocabulary and sentence patterns.',
  },
  speaking: {
    title: 'Speaking',
    summary: 'Listen and repeat, picture description, and role-play speaking.',
  },
  completed: {
    title: 'Completed',
    summary: 'Lesson progress summary and celebration.',
  },
};

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  section,
  lesson,
  currentStep,
  lessonProgress,
  nextLesson,
  onPrevStep,
  onNextStep,
  onSelectStep,
  onSelectLesson,
  onMarkVocabReviewed,
  onMarkPatternDone,
  onSavePracticeResult,
  onMarkSpeakingDone,
  onOpenMap,
}) => {
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [isIntroExpanded, setIsIntroExpanded] = useState<boolean>(false);
  const currentRecord = lessonProgress[lesson.id];
  const isLessonCompleted = currentRecord?.completed ?? false;
  const reviewedVocabIds = currentRecord?.reviewedVocabIds ?? [];
  const patternInteractedIds = currentRecord?.patternInteractedIds ?? [];
  const speakingPracticedIds = currentRecord?.speakingPracticedIds ?? [];
  const bestPracticeScore = currentRecord?.practiceScore;

  useEffect(() => {
    audioService.stopAll();
    setSpeakingText(null);
  }, [lesson.id, currentStep]);

  useEffect(() => {
    return () => {
      audioService.stopAll();
    };
  }, []);

  const handlePlayAudio = (text: string) => {
    if (speakingText === text) {
      audioService.stopAll();
      setSpeakingText(null);
      return;
    }

    audioService.play({
      text: toSpokenText(text),
      onStart: () => setSpeakingText(text),
      onEnd: () => setSpeakingText(null),
    });
  };

  const stepMeta = STEP_LABELS[currentStep];
  const stepIdx = STEP_ORDER.indexOf(currentStep);
  const prevStepKey = stepIdx > 0 ? STEP_ORDER[stepIdx - 1] : null;
  const nextStepKey =
    stepIdx >= 0 && stepIdx < STEP_ORDER.length - 1
      ? STEP_ORDER[stepIdx + 1]
      : null;

  return (
    <main className="w-full max-w-[1040px] mx-auto px-4 sm:px-6 pb-12 pt-2 space-y-4">
      {/* Within-Unit Quick Lesson Navigation Bar */}
      {section.lessons.length > 1 && (
        <div
          aria-label={`${section.title} lessons`}
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-slate-500 whitespace-nowrap shrink-0 pr-1">
            {section.code}:
          </span>
          {section.lessons.map((unitLesson, index) => {
            const isSelected = unitLesson.id === lesson.id;
            const isDone = lessonProgress[unitLesson.id]?.completed ?? false;
            const shortLabel =
              section.type === 'welcome'
                ? unitLesson.title
                : `Lesson ${unitLesson.lessonNumber ?? index + 1}`;

            return (
              <button
                key={unitLesson.id}
                type="button"
                onClick={() => onSelectLesson(unitLesson.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {isDone && (
                  <Check
                    className={`w-4 h-4 ${
                      isSelected ? 'text-emerald-300' : 'text-emerald-600'
                    }`}
                  />
                )}
                <span>{shortLabel}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Compact Collapsible Lesson Introduction Card */}
      <section
        aria-label="Lesson introduction"
        className="rounded-2xl bg-[#FFF6F7] border border-rose-200/80 px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_1px_2px_rgba(217,27,43,0.04)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-full bg-white border border-[#D91B2B]/25 flex items-center justify-center shrink-0 shadow-2xs">
              <BookOpen className="w-4 h-4 text-[#D91B2B]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold text-[#D91B2B]">
                <span>{lesson.code}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-600">{section.title}</span>
                {lesson.crossCurricularSubject && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700">
                      {lesson.crossCurricularSubject}
                    </span>
                  </>
                )}
                {lesson.functionalLanguage && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-700">
                      Value: {lesson.functionalLanguage}
                    </span>
                  </>
                )}
              </div>
              <p
                className={`text-sm sm:text-[15px] font-semibold text-slate-800 mt-0.5 ${
                  isIntroExpanded ? 'leading-relaxed' : 'truncate'
                }`}
              >
                {lesson.teacherPrompt}
              </p>
              {isIntroExpanded && (
                <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  <span className="font-bold text-slate-700">Focus: </span>
                  {lesson.subtitle}
                  {lesson.projectTitle ? ` · Project: ${lesson.projectTitle}` : ''}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            <button
              type="button"
              onClick={() => handlePlayAudio(lesson.teacherPrompt)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-rose-200 hover:border-[#D91B2B] text-[#D91B2B] text-xs sm:text-sm font-bold shadow-2xs transition-colors whitespace-nowrap min-h-[42px]"
            >
              {speakingText === lesson.teacherPrompt ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Listen</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsIntroExpanded((prev) => !prev)}
              aria-expanded={isIntroExpanded}
              aria-label={
                isIntroExpanded
                  ? 'Collapse lesson guide'
                  : 'Expand lesson guide'
              }
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap min-h-[42px]"
            >
              <span>{isIntroExpanded ? 'Less' : 'Guide'}</span>
              {isIntroExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Main Activity Stage Card */}
      <section
        aria-label={`${lesson.title} workspace`}
        className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
      >
        {/* Stage Header Bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-500">
              <span className="text-[#D91B2B]">{stepMeta.title}</span>
              <span aria-hidden="true">·</span>
              <span>{lesson.title}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              {lesson.storyTitle ? `Story: ${lesson.storyTitle}` : lesson.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
            {isLessonCompleted ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Completed
              </span>
            ) : (
              <span className="text-slate-500">Step: {stepMeta.title}</span>
            )}
          </div>
        </div>

        {/* Stage Content Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {currentStep === 'vocabulary' && (
            <VocabularyModule
              lesson={lesson}
              reviewedVocabIds={reviewedVocabIds}
              onMarkVocabReviewed={onMarkVocabReviewed}
            />
          )}

          {currentStep === 'pattern' && (
            <ModelPatternModule
              lesson={lesson}
              interactedIds={patternInteractedIds}
              onMarkInteracted={onMarkPatternDone}
            />
          )}

          {currentStep === 'practice' && (
            <PracticeModule
              lesson={lesson}
              bestScore={bestPracticeScore}
              onPracticeComplete={onSavePracticeResult}
            />
          )}

          {currentStep === 'speaking' && (
            <SpeakingModule
              lesson={lesson}
              practicedIds={speakingPracticedIds}
              onMarkPracticed={onMarkSpeakingDone}
            />
          )}

          {currentStep === 'completed' && (
            <CompletionModule
              lesson={lesson}
              record={currentRecord}
              nextLesson={nextLesson}
              onReplay={() => onSelectStep('vocabulary')}
              onGoToStep={onSelectStep}
              onNextLesson={onSelectLesson}
              onOpenMap={onOpenMap}
            />
          )}
        </div>

        {/* Learning Stage Footer Controls (Previous Step / Next Step between stages) */}
        <div className="px-5 sm:px-7 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            {prevStepKey && (
              <button
                type="button"
                onClick={onPrevStep}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold transition-colors min-h-[46px]"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>
                  Previous Step
                  <span className="hidden sm:inline text-slate-500 font-semibold">
                    {' '}
                    · {STEP_LABELS[prevStepKey].title}
                  </span>
                </span>
              </button>
            )}
          </div>

          <div className="ml-auto">
            {currentStep === 'completed' && nextLesson ? (
              <button
                type="button"
                onClick={() => onSelectLesson(nextLesson.id)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-sm font-bold shadow-sm transition-colors min-h-[46px]"
              >
                <span>Start Next Lesson</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : nextStepKey ? (
              <button
                type="button"
                onClick={onNextStep}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-sm font-bold shadow-sm transition-colors min-h-[46px]"
              >
                <span>
                  Next Step
                  <span className="hidden sm:inline text-white/90 font-semibold">
                    {' '}
                    · {STEP_LABELS[nextStepKey].title}
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
};
