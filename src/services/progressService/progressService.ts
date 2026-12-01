import {
  ALL_LESSONS_ORDERED,
  findSectionAndLesson,
} from '../../data/curriculum/everybodyUp2Curriculum';
import {
  LessonProgressRecord,
  LessonStep,
  ProgressState,
} from '../../types/curriculum';

const STORAGE_KEY = 'everybody_up_2_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  currentSectionId: 'unit-1',
  currentLessonId: 'u1-l1',
  currentStep: 'vocabulary',
  totalStars: 0,
  totalPoints: 0,
  lessons: {},
};

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const validLesson = findSectionAndLesson(
      parsed.currentLessonId || DEFAULT_PROGRESS.currentLessonId
    );
    return {
      currentSectionId: validLesson.section.id,
      currentLessonId: validLesson.lesson.id,
      currentStep: parsed.currentStep || 'vocabulary',
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      totalPoints:
        typeof parsed.totalPoints === 'number' ? parsed.totalPoints : 0,
      lessons: parsed.lessons || {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function recalculateTotals(
  lessons: Record<string, LessonProgressRecord>
): { totalStars: number; totalPoints: number; completedCount: number } {
  let totalStars = 0;
  let totalPoints = 0;
  let completedCount = 0;

  for (const record of Object.values(lessons)) {
    totalStars += record.stars;
    totalPoints += record.visitedSteps.length * 10 + (record.completed ? 50 : 0);
    if (record.completed) {
      completedCount += 1;
    }
  }

  return { totalStars, totalPoints, completedCount };
}

export function getCompletionStats(state: ProgressState): {
  completedCount: number;
  totalCount: number;
  percent: number;
} {
  const totalCount = ALL_LESSONS_ORDERED.length;
  const completedCount = ALL_LESSONS_ORDERED.filter(
    (lesson) => state.lessons[lesson.id]?.completed
  ).length;
  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  return { completedCount, totalCount, percent };
}

export function isLessonCompletionEligible(
  record: LessonProgressRecord
): boolean {
  return (
    typeof record.practiceScore === 'number' &&
    typeof record.practiceTotal === 'number' &&
    record.practiceTotal > 0
  );
}

export function markStepVisited(
  state: ProgressState,
  lessonId: string,
  step: LessonStep
): ProgressState {
  const existing = state.lessons[lessonId] || {
    completed: false,
    visitedSteps: [],
    reviewedVocabIds: [],
    speakingPracticedIds: [],
    stars: 0,
    lastUpdated: new Date().toISOString(),
  };

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add(step);

  const eligibleForCompletion = isLessonCompletionEligible(existing);
  const isCompleted =
    existing.completed || (step === 'completed' && eligibleForCompletion);

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lessonId]: {
      ...existing,
      completed: isCompleted,
      visitedSteps: Array.from(visitedSet),
      reviewedVocabIds: existing.reviewedVocabIds || [],
      speakingPracticedIds: existing.speakingPracticedIds || [],
      stars: existing.stars,
      lastUpdated: new Date().toISOString(),
    },
  };

  const totals = recalculateTotals(updatedLessons);
  const { section } = findSectionAndLesson(lessonId);

  const nextState: ProgressState = {
    ...state,
    currentSectionId: section.id,
    currentLessonId: lessonId,
    currentStep: step,
    totalStars: totals.totalStars,
    totalPoints: totals.totalPoints,
    lessons: updatedLessons,
  };

  saveProgress(nextState);
  return nextState;
}

export function markVocabReviewed(
  state: ProgressState,
  lessonId: string,
  vocabId: string
): ProgressState {
  const existing = state.lessons[lessonId] || {
    completed: false,
    visitedSteps: ['vocabulary'],
    reviewedVocabIds: [],
    speakingPracticedIds: [],
    stars: 0,
    lastUpdated: new Date().toISOString(),
  };

  const reviewedSet = new Set<string>(existing.reviewedVocabIds || []);
  if (reviewedSet.has(vocabId)) {
    return state;
  }
  reviewedSet.add(vocabId);

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add('vocabulary');

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lessonId]: {
      ...existing,
      visitedSteps: Array.from(visitedSet),
      reviewedVocabIds: Array.from(reviewedSet),
      lastUpdated: new Date().toISOString(),
    },
  };

  const totals = recalculateTotals(updatedLessons);
  const nextState: ProgressState = {
    ...state,
    totalStars: totals.totalStars,
    totalPoints: totals.totalPoints,
    lessons: updatedLessons,
  };

  saveProgress(nextState);
  return nextState;
}

export function recordPracticeScore(
  state: ProgressState,
  lessonId: string,
  score: number,
  total: number
): ProgressState {
  const existing = state.lessons[lessonId] || {
    completed: false,
    visitedSteps: ['practice'],
    reviewedVocabIds: [],
    speakingPracticedIds: [],
    stars: 0,
    lastUpdated: new Date().toISOString(),
  };

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add('practice');

  const ratio = total > 0 ? score / total : 0;
  const earnedStars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lessonId]: {
      ...existing,
      completed: existing.completed || total > 0,
      visitedSteps: Array.from(visitedSet),
      practiceScore: Math.max(existing.practiceScore ?? 0, score),
      practiceTotal: total,
      stars: Math.max(existing.stars, earnedStars),
      lastUpdated: new Date().toISOString(),
    },
  };

  const totals = recalculateTotals(updatedLessons);
  const nextState: ProgressState = {
    ...state,
    totalStars: totals.totalStars,
    totalPoints: totals.totalPoints,
    lessons: updatedLessons,
  };

  saveProgress(nextState);
  return nextState;
}

export function markSpeakingPracticed(
  state: ProgressState,
  lessonId: string,
  promptId: string
): ProgressState {
  const existing = state.lessons[lessonId] || {
    completed: false,
    visitedSteps: ['speaking'],
    reviewedVocabIds: [],
    speakingPracticedIds: [],
    stars: 0,
    lastUpdated: new Date().toISOString(),
  };

  const practicedSet = new Set<string>(existing.speakingPracticedIds || []);
  if (practicedSet.has(promptId)) {
    return state;
  }
  practicedSet.add(promptId);

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add('speaking');

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lessonId]: {
      ...existing,
      visitedSteps: Array.from(visitedSet),
      speakingPracticedIds: Array.from(practicedSet),
      stars: Math.max(existing.stars, 1),
      lastUpdated: new Date().toISOString(),
    },
  };

  const totals = recalculateTotals(updatedLessons);
  const nextState: ProgressState = {
    ...state,
    totalStars: totals.totalStars,
    totalPoints: totals.totalPoints,
    lessons: updatedLessons,
  };

  saveProgress(nextState);
  return nextState;
}

export function toggleLessonCompletion(
  state: ProgressState,
  lessonId: string
): ProgressState {
  const existing = state.lessons[lessonId] || {
    completed: false,
    visitedSteps: [],
    reviewedVocabIds: [],
    speakingPracticedIds: [],
    stars: 0,
    lastUpdated: new Date().toISOString(),
  };
  const nextCompleted = !existing.completed;
  const visitedSteps: LessonStep[] = nextCompleted
    ? Array.from(new Set<LessonStep>([...existing.visitedSteps, 'completed']))
    : existing.visitedSteps.filter((s) => s !== 'completed');

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lessonId]: {
      ...existing,
      completed: nextCompleted,
      visitedSteps,
      stars: nextCompleted ? Math.max(existing.stars, 1) : existing.stars,
      lastUpdated: new Date().toISOString(),
    },
  };

  const totals = recalculateTotals(updatedLessons);
  const nextState: ProgressState = {
    ...state,
    totalStars: totals.totalStars,
    totalPoints: totals.totalPoints,
    lessons: updatedLessons,
  };

  saveProgress(nextState);
  return nextState;
}
