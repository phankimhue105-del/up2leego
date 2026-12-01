import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  GraduationCap,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { EVERYBODY_UP_2_CURRICULUM } from '../../data/curriculum/everybodyUp2Curriculum';
import {
  CurriculumSection,
  LessonNode,
  LessonProgressRecord,
} from '../../types/curriculum';

type MapFilter = 'all' | 'units-1-4' | 'units-5-8' | 'reviews';

interface CurriculumMapProps {
  isOpen: boolean;
  activeSectionId: string;
  activeLessonId: string;
  lessonProgress: Record<string, LessonProgressRecord>;
  completedCount: number;
  totalCount: number;
  percentComplete: number;
  nextIncompleteLesson: LessonNode | null;
  onClose: () => void;
  onSelectLesson: (lessonId: string) => void;
}

const FILTER_OPTIONS: { id: MapFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'units-1-4', label: 'Units 1–4' },
  { id: 'units-5-8', label: 'Units 5–8' },
  { id: 'reviews', label: 'Check Ups & YLE' },
];

function matchesSectionFilter(
  section: CurriculumSection,
  filter: MapFilter
): boolean {
  if (filter === 'all') return true;
  if (filter === 'units-1-4') {
    return ['welcome', 'unit-1', 'unit-2', 'checkup-1', 'unit-3', 'unit-4', 'checkup-2'].includes(
      section.id
    );
  }
  if (filter === 'units-5-8') {
    return ['unit-5', 'unit-6', 'checkup-3', 'unit-7', 'unit-8', 'checkup-4'].includes(
      section.id
    );
  }
  return section.type === 'checkup' || section.type === 'yle';
}

function matchesSearchQuery(section: CurriculumSection, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  if (
    section.code.toLowerCase().includes(q) ||
    section.title.toLowerCase().includes(q) ||
    section.subtitle.toLowerCase().includes(q)
  ) {
    return true;
  }

  return section.lessons.some(
    (lesson) =>
      lesson.title.toLowerCase().includes(q) ||
      lesson.subtitle.toLowerCase().includes(q) ||
      lesson.vocabulary.some((word) => word.toLowerCase().includes(q)) ||
      (lesson.storyTitle?.toLowerCase().includes(q) ?? false) ||
      (lesson.projectTitle?.toLowerCase().includes(q) ?? false)
  );
}

export const CurriculumMap: React.FC<CurriculumMapProps> = ({
  isOpen,
  activeSectionId,
  activeLessonId,
  lessonProgress,
  completedCount,
  totalCount,
  percentComplete,
  nextIncompleteLesson,
  onClose,
  onSelectLesson,
}) => {
  const activeCardRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<MapFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSections = useMemo(() => {
    return EVERYBODY_UP_2_CURRICULUM.filter(
      (section) =>
        matchesSectionFilter(section, filter) &&
        matchesSearchQuery(section, searchQuery)
    );
  }, [filter, searchQuery]);

  // Lock background page scroll while drawer is open for clean independent scrolling
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && activeCardRef.current && filter === 'all' && !searchQuery) {
      const timer = setTimeout(() => {
        activeCardRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, activeSectionId, filter, searchQuery]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Everybody Up 2 Curriculum Map"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
          />

          {/* Slide-Over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-[450px] h-full bg-[#F5F7FA] shadow-2xl flex flex-col border-l border-slate-200"
          >
            {/* Red Drawer Header matching Everybody Up 1 */}
            <div className="bg-[#D91B2B] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-base sm:text-lg font-extrabold leading-tight truncate">
                    Everybody Up 2 Map
                  </h2>
                  <p className="text-xs text-rose-100 font-medium leading-tight truncate">
                    Complete Level 2 Syllabus · All Lessons Open
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Curriculum Map"
                className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Summary & Quick Jump Strip */}
            <div className="bg-white border-b border-slate-200 px-5 py-3.5 space-y-3 shrink-0">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5 tabular-nums">
                  <span>Course Progress</span>
                  <span className="text-[#D91B2B]">
                    {completedCount} of {totalCount} Lessons ({percentComplete}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#D91B2B] rounded-full transition-all duration-300"
                    style={{ width: `${percentComplete}%` }}
                  />
                </div>
              </div>

              {nextIncompleteLesson &&
                nextIncompleteLesson.id !== activeLessonId && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLesson(nextIncompleteLesson.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100/80 border border-rose-200 text-xs font-bold text-[#D91B2B] transition-colors"
                  >
                    <span className="truncate">
                      Jump to next unfinished: {nextIncompleteLesson.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                )}

              {/* Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find unit, lesson, or vocabulary word..."
                  aria-label="Search curriculum map"
                  className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#D91B2B] focus:outline-none text-xs font-medium text-slate-800 placeholder:text-slate-400 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Section Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {FILTER_OPTIONS.map((option) => {
                  const isActive = filter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setFilter(option.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 min-h-[38px] transition-colors ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Curriculum List */}
            <div className="flex-1 overflow-y-auto curriculum-scroll p-4 space-y-4">
              {filteredSections.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-800">
                    No matching lessons found
                  </p>
                  <p className="text-xs text-slate-500">
                    Try another word or clear the active filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFilter('all');
                      setSearchQuery('');
                    }}
                    className="mt-2 inline-flex items-center px-4 py-2 rounded-xl bg-[#D91B2B] text-white text-xs sm:text-sm font-bold min-h-[42px]"
                  >
                    Show All Units
                  </button>
                </div>
              ) : (
                filteredSections.map((section) => {
                  const isActiveSection = section.id === activeSectionId;

                  if (section.type === 'checkup') {
                    const checkUpLesson = section.lessons[0];
                    const isCompleted =
                      lessonProgress[checkUpLesson.id]?.completed ?? false;
                    const isActiveCheckUp =
                      checkUpLesson.id === activeLessonId;

                    return (
                      <div
                        key={section.id}
                        ref={isActiveSection ? activeCardRef : null}
                        className={`rounded-2xl border bg-white p-4 shadow-xs transition-all ${
                          isActiveCheckUp
                            ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                            : 'border-emerald-200 bg-emerald-50/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-emerald-800 uppercase">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                            {section.code} ({section.reviewUnits})
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
                            {isCompleted
                              ? 'Completed'
                              : isActiveCheckUp
                              ? 'Active'
                              : 'Review'}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                          Phonics (
                          {checkUpLesson.phonicsWords?.slice(0, 4).join(', ')}…)
                          · Project:{' '}
                          <strong className="text-slate-800">
                            {checkUpLesson.projectTitle}
                          </strong>
                        </p>

                        <button
                          type="button"
                          onClick={() => {
                            onSelectLesson(checkUpLesson.id);
                            onClose();
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors min-h-[40px]"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>
                            {isCompleted
                              ? `Replay ${section.title}`
                              : `Open ${section.title}`}
                          </span>
                        </button>
                      </div>
                    );
                  }

                  if (section.type === 'yle') {
                    const yleLesson = section.lessons[0];
                    const isCompleted =
                      lessonProgress[yleLesson.id]?.completed ?? false;
                    const isActiveYle = yleLesson.id === activeLessonId;

                    return (
                      <div
                        key={section.id}
                        ref={isActiveSection ? activeCardRef : null}
                        className={`rounded-2xl border bg-white p-4 shadow-xs transition-all ${
                          isActiveYle
                            ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                            : 'border-indigo-200 bg-indigo-50/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-indigo-900 uppercase">
                            <GraduationCap className="w-4 h-4 text-indigo-600" />
                            {section.code}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-wide text-indigo-700">
                            {isCompleted
                              ? 'Completed'
                              : isActiveYle
                              ? 'Active'
                              : 'Practice'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                          {section.subtitle}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectLesson(yleLesson.id);
                            onClose();
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors min-h-[40px]"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Open YLE Practice</span>
                        </button>
                      </div>
                    );
                  }

                  const sectionCompletedCount = section.lessons.filter(
                    (l) => lessonProgress[l.id]?.completed
                  ).length;
                  const sectionTotal = section.lessons.length;
                  const isSectionDone = sectionCompletedCount === sectionTotal;

                  return (
                    <div
                      key={section.id}
                      ref={isActiveSection ? activeCardRef : null}
                      className={`rounded-2xl border bg-white overflow-hidden shadow-xs transition-all ${
                        isActiveSection
                          ? 'border-[#D91B2B]/50 ring-2 ring-[#D91B2B]/15'
                          : 'border-slate-200'
                      }`}
                    >
                      {/* Section Card Header */}
                      <div
                        className={`px-4 py-3.5 flex items-start justify-between gap-2 ${
                          isActiveSection
                            ? 'bg-[#D91B2B] text-white'
                            : 'bg-[#FFF5F5] text-slate-900 border-b border-rose-100'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[11px] font-extrabold tracking-wider uppercase ${
                                isActiveSection
                                  ? 'text-rose-100'
                                  : 'text-[#D91B2B]'
                              }`}
                            >
                              {section.code}
                            </span>
                            <span
                              className={`text-[11px] font-bold tabular-nums ${
                                isActiveSection
                                  ? 'text-rose-100/90'
                                  : isSectionDone
                                  ? 'text-emerald-700'
                                  : 'text-slate-500'
                              }`}
                            >
                              · {sectionCompletedCount}/{sectionTotal} done
                            </span>
                          </div>
                          <h3 className="font-display text-base font-extrabold leading-snug">
                            {section.title}
                          </h3>
                          <p
                            className={`text-xs font-medium mt-0.5 ${
                              isActiveSection
                                ? 'text-rose-100'
                                : 'text-slate-500'
                            }`}
                          >
                            {section.subtitle}
                          </p>
                        </div>

                        {isActiveSection ? (
                          <span className="px-2 py-0.5 rounded-md bg-white text-[#D91B2B] text-[10px] font-extrabold tracking-wider uppercase shrink-0">
                            ACTIVE
                          </span>
                        ) : isSectionDone ? (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold tracking-wider uppercase shrink-0">
                            DONE
                          </span>
                        ) : null}
                      </div>

                      {/* Lesson Rows */}
                      <div className="divide-y divide-slate-100">
                        {section.lessons.map((lesson) => {
                          const isSelected = lesson.id === activeLessonId;
                          const isCompleted =
                            lessonProgress[lesson.id]?.completed ?? false;

                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => {
                                onSelectLesson(lesson.id);
                                onClose();
                              }}
                              className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors min-h-[54px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D91B2B] ${
                                isSelected
                                  ? 'bg-rose-50/80'
                                  : 'hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <span className="mt-0.5 shrink-0">
                                  {isCompleted ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                  ) : isSelected ? (
                                    <span className="w-5 h-5 rounded-full border-2 border-[#D91B2B] bg-rose-100 flex items-center justify-center">
                                      <span className="w-2 h-2 rounded-full bg-[#D91B2B]" />
                                    </span>
                                  ) : (
                                    <Circle className="w-5 h-5 text-slate-300" />
                                  )}
                                </span>
                                <div className="min-w-0">
                                  <div
                                    className={`text-sm font-bold leading-snug truncate ${
                                      isSelected
                                        ? 'text-[#D91B2B]'
                                        : 'text-slate-800'
                                    }`}
                                  >
                                    {lesson.title}
                                  </div>
                                  <div className="text-xs text-slate-500 truncate mt-0.5">
                                    {lesson.subtitle}
                                  </div>
                                </div>
                              </div>
                              <ChevronRight
                                className={`w-4 h-4 shrink-0 ${
                                  isSelected
                                    ? 'text-[#D91B2B]'
                                    : 'text-slate-400'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
