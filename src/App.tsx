/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CurriculumMap } from './components/CurriculumMap/CurriculumMap';
import { Header } from './components/Header/Header';
import { LessonStepper } from './components/LessonStepper/LessonStepper';
import { LessonWorkspace } from './components/LessonWorkspace/LessonWorkspace';
import { useCurriculumNavigation } from './hooks/useCurriculumNavigation';

export default function App() {
  const {
    progress,
    activeSection,
    activeLesson,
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
  } = useCurriculumNavigation();

  const activeLessonProgress = progress.lessons[activeLesson.id];
  const visitedSteps = activeLessonProgress?.visitedSteps ?? [];
  const completedSteps = activeLessonProgress?.completedSteps ?? [];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-slate-900">
      <Header
        activeSection={activeSection}
        activeLesson={activeLesson}
        totalStars={progress.totalStars}
        totalPoints={progress.totalPoints}
        completedCount={completionStats.completedCount}
        totalCount={completionStats.totalCount}
        isMapOpen={isMapOpen}
        onToggleMap={() => setIsMapOpen((prev) => !prev)}
        onGoHome={() => selectLesson('welcome-days')}
      />

      <LessonStepper
        currentStep={progress.currentStep}
        visitedSteps={visitedSteps}
        completedSteps={completedSteps}
        isLessonCompleted={activeLessonProgress?.completed ?? false}
        onSelectStep={selectStep}
      />

      <LessonWorkspace
        section={activeSection}
        lesson={activeLesson}
        currentStep={progress.currentStep}
        lessonProgress={progress.lessons}
        nextLesson={nextLesson}
        onPrevStep={goToPrevStep}
        onNextStep={goToNextStep}
        onSelectStep={selectStep}
        onSelectLesson={(lessonId) => selectLesson(lessonId)}
        onMarkVocabReviewed={markVocabularyReviewed}
        onMarkPatternDone={markPatternDone}
        onSavePracticeResult={savePracticeResult}
        onMarkSpeakingDone={markSpeakingDone}
        onOpenMap={() => setIsMapOpen(true)}
      />

      <CurriculumMap
        isOpen={isMapOpen}
        activeSectionId={activeSection.id}
        activeLessonId={activeLesson.id}
        lessonProgress={progress.lessons}
        completedCount={completionStats.completedCount}
        totalCount={completionStats.totalCount}
        percentComplete={completionStats.percent}
        nextIncompleteLesson={nextIncompleteLesson}
        onClose={() => setIsMapOpen(false)}
        onSelectLesson={(lessonId) => selectLesson(lessonId)}
      />
    </div>
  );
}
