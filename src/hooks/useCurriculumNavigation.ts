import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_LESSONS_ORDERED,
  findSectionAndLesson,
  getAdjacentLessons,
} from '../data/curriculum/everybodyUp2Curriculum';
import { audioService } from '../services/audioService/audioService';
import {
  getCompletionStats,
  loadProgress,
  markPatternInteracted,
  markSpeakingPracticed,
  markStepVisited,
  markVocabReviewed,
  recordPracticeScore,
} from '../services/progressService/progressService';
import { LessonStep, ProgressState } from '../types/curriculum';

export const STEP_ORDER: LessonStep[] = [
  'vocabulary',
  'pattern',
  'practice',
  'speaking',
  'completed',
];

function parseHashLocation(): { lessonId?: string; step?: LessonStep } {
  if (typeof window === 'undefined') return {};
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash) return {};

  const params = new URLSearchParams(rawHash);
  const lessonId = params.get('lesson') || undefined;
  const stepParam = params.get('step') as LessonStep | null;
  const step =
    stepParam && STEP_ORDER.includes(stepParam) ? stepParam : undefined;

  return { lessonId, step };
}

function writeHashLocation(lessonId: string, step: LessonStep): void {
  if (typeof window === 'undefined') return;
  const nextHash = `#lesson=${encodeURIComponent(lessonId)}&step=${encodeURIComponent(step)}`;
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, '', nextHash);
  }
}

export function useCurriculumNavigation() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    const saved = loadProgress();
    const fromHash = parseHashLocation();
    if (fromHash.lessonId) {
      const { lesson } = findSectionAndLesson(fromHash.lessonId);
      return markStepVisited(
        saved,
        lesson.id,
        fromHash.step || saved.currentStep || 'vocabulary'
      );
    }
    return saved;
  });

  const [isMapOpen, setIsMapOpen] = useState<boolean>(false);

  const { section: activeSection, lesson: activeLesson } = useMemo(
    () => findSectionAndLesson(progress.currentLessonId),
    [progress.currentLessonId]
  );

  const { prevLesson, nextLesson } = useMemo(
    () => getAdjacentLessons(activeLesson.id),
    [activeLesson.id]
  );

  const completionStats = useMemo(
    () => getCompletionStats(progress),
    [progress]
  );

  const nextIncompleteLesson = useMemo(() => {
    return (
      ALL_LESSONS_ORDERED.find(
        (lesson) => !progress.lessons[lesson.id]?.completed
      ) || null
    );
  }, [progress.lessons]);

  // Keep URL hash in sync with active lesson and step
  useEffect(() => {
    writeHashLocation(activeLesson.id, progress.currentStep);
  }, [activeLesson.id, progress.currentStep]);

  // Respond to browser back/forward or manual hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const fromHash = parseHashLocation();
      if (!fromHash.lessonId) return;
      const { lesson } = findSectionAndLesson(fromHash.lessonId);
      audioService.stopAll();
      setProgress((prev) =>
        markStepVisited(prev, lesson.id, fromHash.step || 'vocabulary')
      );
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    return () => {
      audioService.stopAll();
    };
  }, []);

  const selectLesson = useCallback(
    (lessonId: string, step: LessonStep = 'vocabulary') => {
      audioService.stopAll();
      setProgress((prev) => markStepVisited(prev, lessonId, step));
    },
    []
  );

  const selectStep = useCallback(
    (step: LessonStep) => {
      audioService.stopAll();
      setProgress((prev) => markStepVisited(prev, activeLesson.id, step));
    },
    [activeLesson.id]
  );

  const goToNextStep = useCallback(() => {
    const currentIndex = STEP_ORDER.indexOf(progress.currentStep);
    const nextStep =
      currentIndex >= 0 && currentIndex < STEP_ORDER.length - 1
        ? STEP_ORDER[currentIndex + 1]
        : 'completed';
    selectStep(nextStep);
  }, [progress.currentStep, selectStep]);

  const goToPrevStep = useCallback(() => {
    const currentIndex = STEP_ORDER.indexOf(progress.currentStep);
    const prevStep = currentIndex > 0 ? STEP_ORDER[currentIndex - 1] : 'vocabulary';
    selectStep(prevStep);
  }, [progress.currentStep, selectStep]);

  const markVocabularyReviewed = useCallback(
    (vocabId: string) => {
      setProgress((prev) => markVocabReviewed(prev, activeLesson.id, vocabId));
    },
    [activeLesson.id]
  );

  const markPatternDone = useCallback(
    (interactionId: string) => {
      setProgress((prev) =>
        markPatternInteracted(prev, activeLesson.id, interactionId)
      );
    },
    [activeLesson.id]
  );

  const savePracticeResult = useCallback(
    (score: number, total: number) => {
      setProgress((prev) =>
        recordPracticeScore(prev, activeLesson.id, score, total)
      );
    },
    [activeLesson.id]
  );

  const markSpeakingDone = useCallback(
    (promptId: string) => {
      setProgress((prev) =>
        markSpeakingPracticed(prev, activeLesson.id, promptId)
      );
    },
    [activeLesson.id]
  );

  return {
    progress,
    activeSection,
    activeLesson,
    prevLesson,
    nextLesson,
    nextIncompleteLesson,
    completionStats,
    isMapOpen,
    setIsMapOpen,
    selectLesson,
    selectStep,
    goToNextStep,
    goToPrevStep,
    markVocabularyReviewed,
    markPatternDone,
    savePracticeResult,
    markSpeakingDone,
  };
}
