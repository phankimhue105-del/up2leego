export type LessonStep =
  | 'vocabulary'
  | 'pattern'
  | 'practice'
  | 'speaking'
  | 'completed';

export type CurriculumSectionType =
  | 'welcome'
  | 'unit'
  | 'checkup'
  | 'yle';

export type LessonKind =
  | 'standard'
  | 'story'
  | 'cross-curricular'
  | 'welcome'
  | 'checkup'
  | 'yle';

export interface LessonNode {
  id: string;
  sectionId: string;
  lessonNumber?: number;
  code: string;
  title: string;
  subtitle: string;
  kind: LessonKind;
  crossCurricularSubject?: string;
  vocabulary: string[];
  targetPatterns: string[];
  storyTitle?: string;
  conversation?: string[];
  functionalLanguage?: string;
  classroomExpressions?: string[];
  phonicsWords?: string[];
  projectTitle?: string;
  teacherPrompt: string;
}

export interface CurriculumSection {
  id: string;
  type: CurriculumSectionType;
  code: string;
  title: string;
  subtitle: string;
  reviewUnits?: string;
  lessons: LessonNode[];
}

export interface VocabularyItem {
  id: string;
  word: string;
  lessonId: string;
  unitSlug: string;
  category: string;
  image: string;
  audio: string;
  example: string;
  visualId: string;
  accentColor?: string;
}

export interface LessonProgressRecord {
  completed: boolean;
  visitedSteps: LessonStep[];
  reviewedVocabIds?: string[];
  practiceScore?: number;
  practiceTotal?: number;
  speakingPracticedIds?: string[];
  stars: number;
  lastUpdated: string;
}

export interface ProgressState {
  currentSectionId: string;
  currentLessonId: string;
  currentStep: LessonStep;
  totalStars: number;
  totalPoints: number;
  lessons: Record<string, LessonProgressRecord>;
}
