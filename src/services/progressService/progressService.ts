import {
  ALL_LESSONS_ORDERED,
  findSectionAndLesson,
} from '../../data/curriculum/everybodyUp2Curriculum';
import {
  buildSpeakingPrompts,
  getRequiredPatternCount,
} from '../../data/patterns/patternCatalog';
import { getLessonVocabulary } from '../../data/vocabulary/vocabularyCatalog';
import {
  LessonEarnedRewards,
  LessonNode,
  LessonProgressRecord,
  LessonStep,
  ProgressState,
} from '../../types/curriculum';

const STORAGE_KEY = 'everybody_up_2_progress_v1';

export const VALID_STEPS: LessonStep[] = [
  'vocabulary',
  'pattern',
  'practice',
  'speaking',
  'completed',
];

export const PRACTICE_PASS_THRESHOLD = 0.5;

const STEP_REWARD_POINTS = {
  vocabulary: 20,
  pattern: 20,
  speaking: 20,
  completionBonus: 50,
} as const;

const PRACTICE_POINTS_PER_CORRECT = 10;

const REQUIRED_LEARNING_STEPS: LessonStep[] = [
  'vocabulary',
  'pattern',
  'practice',
  'speaking',
];

const EMPTY_REWARDS: LessonEarnedRewards = {
  vocabularyPoints: 0,
  patternPoints: 0,
  practicePoints: 0,
  speakingPoints: 0,
  completionBonus: 0,
  stars: 0,
};

const DEFAULT_PROGRESS: ProgressState = {
  currentSectionId: 'unit-1',
  currentLessonId: 'u1-l1',
  currentStep: 'vocabulary',
  totalStars: 0,
  totalPoints: 0,
  lessons: {},
};

function isValidStep(step: unknown): step is LessonStep {
  return typeof step === 'string' && VALID_STEPS.includes(step as LessonStep);
}

export function computePracticeStars(score: number, total: number): number {
  if (total <= 0 || score <= 0) return 0;
  const ratio = score / total;
  if (ratio < PRACTICE_PASS_THRESHOLD) return 0;
  if (ratio >= 0.8) return 3;
  if (ratio >= 0.6) return 2;
  return 1;
}

export function isPracticePassing(score?: number, total?: number): boolean {
  return (
    typeof score === 'number' &&
    typeof total === 'number' &&
    total > 0 &&
    score > 0 &&
    score / total >= PRACTICE_PASS_THRESHOLD
  );
}

export function getLessonRewardPoints(rewards?: LessonEarnedRewards): number {
  if (!rewards) return 0;
  return (
    rewards.vocabularyPoints +
    rewards.patternPoints +
    rewards.practicePoints +
    rewards.speakingPoints +
    rewards.completionBonus
  );
}

export function evaluateLessonRecord(
  lesson: LessonNode,
  rawRecord: Partial<LessonProgressRecord>
): LessonProgressRecord {
  const visitedSet = new Set<LessonStep>(
    Array.isArray(rawRecord.visitedSteps)
      ? rawRecord.visitedSteps.filter(isValidStep)
      : []
  );

  const lessonVocab = getLessonVocabulary(lesson);
  const validVocabIds = new Set(lessonVocab.map((v) => v.id));
  const reviewedVocabIds = Array.from(
    new Set(
      (rawRecord.reviewedVocabIds || []).filter(
        (id) => typeof id === 'string' && (validVocabIds.size === 0 || validVocabIds.has(id))
      )
    )
  );

  const patternInteractedIds = Array.from(
    new Set(
      (rawRecord.patternInteractedIds || []).filter(
        (id) => typeof id === 'string' && id.length > 0
      )
    )
  );

  const speakingPrompts = buildSpeakingPrompts(lesson);
  const validSpeakingIds = new Set(speakingPrompts.map((p) => p.id));
  const speakingPracticedIds = Array.from(
    new Set(
      (rawRecord.speakingPracticedIds || []).filter(
        (id) =>
          typeof id === 'string' &&
          (validSpeakingIds.size === 0 || validSpeakingIds.has(id))
      )
    )
  );

  const practiceScore =
    typeof rawRecord.practiceScore === 'number' && rawRecord.practiceScore >= 0
      ? rawRecord.practiceScore
      : undefined;
  const practiceTotal =
    typeof rawRecord.practiceTotal === 'number' && rawRecord.practiceTotal > 0
      ? rawRecord.practiceTotal
      : undefined;

  const isVocabDone =
    lessonVocab.length === 0 || reviewedVocabIds.length >= lessonVocab.length;
  const requiredPatternCount = getRequiredPatternCount(lesson);
  const isPatternDone =
    requiredPatternCount === 0 ||
    patternInteractedIds.length >= requiredPatternCount;
  const practicePassed = isPracticePassing(practiceScore, practiceTotal);
  const isSpeakingDone =
    speakingPrompts.length === 0 ||
    speakingPracticedIds.length >= speakingPrompts.length;

  const completedSet = new Set<LessonStep>(
    Array.isArray(rawRecord.completedSteps)
      ? rawRecord.completedSteps.filter(
          (s): s is LessonStep => isValidStep(s) && s !== 'completed'
        )
      : []
  );

  if (isVocabDone) completedSet.add('vocabulary');
  if (isPatternDone) completedSet.add('pattern');
  if (practicePassed) completedSet.add('practice');
  if (isSpeakingDone) completedSet.add('speaking');

  const isLessonCompleted = REQUIRED_LEARNING_STEPS.every((step) =>
    completedSet.has(step)
  );
  if (isLessonCompleted) {
    completedSet.add('completed');
  }

  const prevRewards = rawRecord.earnedRewards || EMPTY_REWARDS;
  const vocabularyPoints = completedSet.has('vocabulary')
    ? Math.max(prevRewards.vocabularyPoints, STEP_REWARD_POINTS.vocabulary)
    : prevRewards.vocabularyPoints;
  const patternPoints = completedSet.has('pattern')
    ? Math.max(prevRewards.patternPoints, STEP_REWARD_POINTS.pattern)
    : prevRewards.patternPoints;
  const practicePoints =
    completedSet.has('practice') && typeof practiceScore === 'number'
      ? Math.max(
          prevRewards.practicePoints,
          practiceScore * PRACTICE_POINTS_PER_CORRECT
        )
      : prevRewards.practicePoints;
  const speakingPoints = completedSet.has('speaking')
    ? Math.max(prevRewards.speakingPoints, STEP_REWARD_POINTS.speaking)
    : prevRewards.speakingPoints;
  const completionBonus = isLessonCompleted
    ? Math.max(prevRewards.completionBonus, STEP_REWARD_POINTS.completionBonus)
    : prevRewards.completionBonus;

  const calculatedStars =
    practicePassed &&
    typeof practiceScore === 'number' &&
    typeof practiceTotal === 'number'
      ? computePracticeStars(practiceScore, practiceTotal)
      : 0;
  const stars = Math.max(prevRewards.stars, calculatedStars);

  const earnedRewards: LessonEarnedRewards = {
    vocabularyPoints,
    patternPoints,
    practicePoints,
    speakingPoints,
    completionBonus,
    stars,
  };

  return {
    completed: isLessonCompleted,
    visitedSteps: Array.from(visitedSet),
    completedSteps: Array.from(completedSet),
    reviewedVocabIds,
    patternInteractedIds,
    practiceScore,
    practiceTotal,
    speakingPracticedIds,
    earnedRewards,
    stars,
    lastUpdated: rawRecord.lastUpdated || new Date().toISOString(),
  };
}

function createEmptyRecord(): LessonProgressRecord {
  return {
    completed: false,
    visitedSteps: [],
    completedSteps: [],
    reviewedVocabIds: [],
    patternInteractedIds: [],
    speakingPracticedIds: [],
    earnedRewards: { ...EMPTY_REWARDS },
    stars: 0,
    lastUpdated: new Date().toISOString(),
  };
}

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const validLesson = findSectionAndLesson(
      parsed.currentLessonId || DEFAULT_PROGRESS.currentLessonId
    );
    const currentStep: LessonStep = isValidStep(parsed.currentStep)
      ? parsed.currentStep
      : 'vocabulary';

    const migratedLessons: Record<string, LessonProgressRecord> = {};
    const rawLessons = parsed.lessons || {};
    for (const [lessonId, record] of Object.entries(rawLessons)) {
      if (!record || typeof record !== 'object') continue;
      const found = ALL_LESSONS_ORDERED.find((l) => l.id === lessonId);
      if (!found) continue;
      migratedLessons[lessonId] = evaluateLessonRecord(found, record);
    }

    const totals = recalculateTotals(migratedLessons);
    return {
      currentSectionId: validLesson.section.id,
      currentLessonId: validLesson.lesson.id,
      currentStep,
      totalStars: totals.totalStars,
      totalPoints: totals.totalPoints,
      lessons: migratedLessons,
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
    const stars = record.earnedRewards?.stars ?? record.stars ?? 0;
    totalStars += stars;
    totalPoints += getLessonRewardPoints(record.earnedRewards);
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
  return REQUIRED_LEARNING_STEPS.every((step) =>
    record.completedSteps?.includes(step)
  );
}

export function markStepVisited(
  state: ProgressState,
  lessonId: string,
  step: LessonStep
): ProgressState {
  const { section, lesson } = findSectionAndLesson(lessonId);
  const existing = state.lessons[lesson.id] || createEmptyRecord();

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add(step);

  const evaluated = evaluateLessonRecord(lesson, {
    ...existing,
    visitedSteps: Array.from(visitedSet),
    lastUpdated: new Date().toISOString(),
  });

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lesson.id]: evaluated,
  };

  const totals = recalculateTotals(updatedLessons);

  const nextState: ProgressState = {
    ...state,
    currentSectionId: section.id,
    currentLessonId: lesson.id,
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
  const { lesson } = findSectionAndLesson(lessonId);
  const existing = state.lessons[lesson.id] || createEmptyRecord();

  const reviewedSet = new Set<string>(existing.reviewedVocabIds || []);
  if (reviewedSet.has(vocabId)) {
    return state;
  }
  reviewedSet.add(vocabId);

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add('vocabulary');

  const evaluated = evaluateLessonRecord(lesson, {
    ...existing,
    visitedSteps: Array.from(visitedSet),
    reviewedVocabIds: Array.from(reviewedSet),
    lastUpdated: new Date().toISOString(),
  });

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lesson.id]: evaluated,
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

export function markPatternInteracted(
  state: ProgressState,
  lessonId: string,
  interactionId: string
): ProgressState {
  const { lesson } = findSectionAndLesson(lessonId);
  const existing = state.lessons[lesson.id] || createEmptyRecord();

  const interactedSet = new Set<string>(existing.patternInteractedIds || []);
  if (interactedSet.has(interactionId)) {
    return state;
  }
  interactedSet.add(interactionId);

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add('pattern');

  const evaluated = evaluateLessonRecord(lesson, {
    ...existing,
    visitedSteps: Array.from(visitedSet),
    patternInteractedIds: Array.from(interactedSet),
    lastUpdated: new Date().toISOString(),
  });

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lesson.id]: evaluated,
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
  const { lesson } = findSectionAndLesson(lessonId);
  const existing = state.lessons[lesson.id] || createEmptyRecord();

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add('practice');

  const bestScore = Math.max(existing.practiceScore ?? 0, Math.max(0, score));
  const validTotal = Math.max(existing.practiceTotal ?? 0, total);

  const evaluated = evaluateLessonRecord(lesson, {
    ...existing,
    visitedSteps: Array.from(visitedSet),
    practiceScore: bestScore,
    practiceTotal: validTotal,
    lastUpdated: new Date().toISOString(),
  });

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lesson.id]: evaluated,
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
  const { lesson } = findSectionAndLesson(lessonId);
  const existing = state.lessons[lesson.id] || createEmptyRecord();

  const practicedSet = new Set<string>(existing.speakingPracticedIds || []);
  if (practicedSet.has(promptId)) {
    return state;
  }
  practicedSet.add(promptId);

  const visitedSet = new Set<LessonStep>(existing.visitedSteps);
  visitedSet.add('speaking');

  const evaluated = evaluateLessonRecord(lesson, {
    ...existing,
    visitedSteps: Array.from(visitedSet),
    speakingPracticedIds: Array.from(practicedSet),
    lastUpdated: new Date().toISOString(),
  });

  const updatedLessons: Record<string, LessonProgressRecord> = {
    ...state.lessons,
    [lesson.id]: evaluated,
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
