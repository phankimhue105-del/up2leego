import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Map as MapIcon,
  Mic,
  Puzzle,
  RotateCcw,
  Star,
} from 'lucide-react';
import { buildSpeakingPrompts } from '../../data/patterns/patternCatalog';
import { getLessonVocabulary } from '../../data/vocabulary/vocabularyCatalog';
import { isPracticePassing } from '../../services/progressService/progressService';
import {
  LessonNode,
  LessonProgressRecord,
  LessonStep,
} from '../../types/curriculum';

interface CompletionModuleProps {
  lesson: LessonNode;
  record?: LessonProgressRecord;
  nextLesson: LessonNode | null;
  onReplay: () => void;
  onGoToStep: (step: LessonStep) => void;
  onNextLesson: (lessonId: string) => void;
  onOpenMap: () => void;
}

export const CompletionModule: React.FC<CompletionModuleProps> = ({
  lesson,
  record,
  nextLesson,
  onReplay,
  onGoToStep,
  onNextLesson,
  onOpenMap,
}) => {
  const totalVocab = getLessonVocabulary(lesson).length;
  const reviewedVocab = record?.reviewedVocabIds?.length ?? 0;
  const practiceScore = record?.practiceScore;
  const practiceTotal = record?.practiceTotal;
  const speakingTotal = buildSpeakingPrompts(lesson).length;
  const speakingCount = record?.speakingPracticedIds?.length ?? 0;
  const completedSteps = record?.completedSteps ?? [];
  const isVocabDone = completedSteps.includes('vocabulary');
  const isPatternDone = completedSteps.includes('pattern');
  const isPracticeDone = completedSteps.includes('practice');
  const isSpeakingDone = completedSteps.includes('speaking');
  const isCompleted = record?.completed ?? false;
  const hasPractice = typeof practiceScore === 'number' && Boolean(practiceTotal);
  const practicePassed = isPracticePassing(practiceScore, practiceTotal);
  const stars = record?.earnedRewards?.stars ?? record?.stars ?? 0;

  const nextIncompleteStep: LessonStep = !isVocabDone
    ? 'vocabulary'
    : !isPatternDone
    ? 'pattern'
    : !isPracticeDone
    ? 'practice'
    : 'speaking';

  const nextIncompleteLabel: Record<LessonStep, string> = {
    vocabulary: 'Finish Vocabulary',
    pattern: 'Finish Model Pattern',
    practice: hasPractice && !practicePassed ? 'Retry Practice' : 'Go to Practice',
    speaking: 'Finish Speaking',
    completed: 'Review Lesson',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="max-w-2xl mx-auto text-center space-y-6 py-2"
    >
      {/* Celebration or Almost-Done Crest */}
      <div className="space-y-3">
        <motion.div
          initial={{ scale: 0.7, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          className={`w-16 h-16 rounded-2xl text-white flex items-center justify-center mx-auto shadow-md ${
            isCompleted ? 'bg-emerald-600' : 'bg-amber-500'
          }`}
        >
          {isCompleted ? (
            <Award className="w-9 h-9" />
          ) : (
            <Puzzle className="w-8 h-8" />
          )}
        </motion.div>

        <div>
          <span
            className={`text-xs font-extrabold uppercase tracking-wider ${
              isCompleted ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {isCompleted ? 'Lesson Complete' : 'Almost Finished'}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isCompleted
              ? `Awesome job on ${lesson.title}!`
              : `Finish Practice for ${lesson.title}!`}
          </h3>
          <p className="text-sm sm:text-base font-medium text-slate-600 mt-1">
            {isCompleted
              ? `You completed ${lesson.code} and earned your stars. Keep going!`
              : 'Finish Vocabulary, Model Pattern, Practice (50%+), and Speaking to complete this lesson.'}
          </p>
        </div>

        {/* Stars Earned */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`w-8 h-8 ${
                n <= stars
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-slate-200 fill-slate-100'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Progress Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
        <div
          className={`rounded-xl border p-4 ${
            isVocabDone
              ? 'border-emerald-200 bg-emerald-50/50'
              : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-500">
            <BookOpen className="w-4 h-4 text-[#D91B2B]" />
            <span>Vocabulary</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 mt-1 tabular-nums">
            {totalVocab > 0 ? `${reviewedVocab}/${totalVocab} words` : 'Reviewed'}
          </div>
        </div>

        <div
          className={`rounded-xl border p-4 ${
            practicePassed
              ? 'border-emerald-200 bg-emerald-50/50'
              : 'border-amber-200 bg-amber-50/60'
          }`}
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600">
            <Puzzle className="w-4 h-4 text-emerald-600" />
            <span>Practice</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 mt-1 tabular-nums">
            {hasPractice
              ? `${practiceScore}/${practiceTotal} ${practicePassed ? 'passed' : '(need 50%+)'}`
              : 'Not finished'}
          </div>
        </div>

        <div
          className={`rounded-xl border p-4 ${
            isSpeakingDone
              ? 'border-emerald-200 bg-emerald-50/50'
              : 'border-slate-200 bg-slate-50/70'
          }`}
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-500">
            <Mic className="w-4 h-4 text-indigo-600" />
            <span>Speaking</span>
          </div>
          <div className="text-lg font-extrabold text-slate-900 mt-1 tabular-nums">
            {speakingTotal > 0
              ? `${speakingCount}/${speakingTotal} practiced`
              : `${speakingCount} practiced`}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {!isCompleted && (
          <button
            type="button"
            onClick={() => onGoToStep(nextIncompleteStep)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-sm font-bold shadow-sm min-h-[46px]"
          >
            <Puzzle className="w-4 h-4" />
            <span>{nextIncompleteLabel[nextIncompleteStep]}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold min-h-[46px]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Replay Lesson</span>
        </button>

        <button
          type="button"
          onClick={onOpenMap}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold min-h-[46px]"
        >
          <MapIcon className="w-4 h-4" />
          <span>Curriculum Map</span>
        </button>

        {isCompleted && nextLesson && (
          <button
            type="button"
            onClick={() => onNextLesson(nextLesson.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-sm font-bold shadow-sm min-h-[46px]"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Next: {nextLesson.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
};
