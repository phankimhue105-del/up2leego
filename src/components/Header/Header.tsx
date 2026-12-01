import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Map as MapIcon,
  Star,
  Trophy,
} from 'lucide-react';
import { CurriculumSection, LessonNode } from '../../types/curriculum';

interface HeaderProps {
  activeSection: CurriculumSection;
  activeLesson: LessonNode;
  totalStars: number;
  totalPoints: number;
  completedCount: number;
  totalCount: number;
  isMapOpen: boolean;
  onToggleMap: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  activeLesson,
  totalStars,
  totalPoints,
  completedCount,
  totalCount,
  isMapOpen,
  onToggleMap,
  onGoHome,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left Zone: Lesson Switcher + Everybody Up 2 Identity */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMap}
            aria-expanded={isMapOpen}
            aria-label="Open curriculum map to switch unit or lesson"
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 transition-colors text-left min-w-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91B2B]"
          >
            <span className="w-8 h-8 rounded-lg bg-[#D91B2B] text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" />
            </span>
            <span className="min-w-0 hidden sm:block">
              <span className="block text-xs font-extrabold tracking-wide text-[#D91B2B] uppercase leading-tight truncate">
                {activeLesson.code}
              </span>
              <span className="block text-sm font-bold text-slate-900 leading-tight truncate max-w-[190px] md:max-w-[260px]">
                {activeLesson.title}
              </span>
            </span>
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            title="Go to Welcome"
            className="hidden lg:flex items-center gap-2.5 pl-3 border-l border-slate-200 min-w-0 min-h-[44px] text-left hover:opacity-85 transition-opacity"
          >
            <div className="min-w-0">
              <h1 className="font-display text-base font-extrabold text-slate-900 leading-tight whitespace-nowrap">
                Everybody Up 2
              </h1>
              <p className="text-xs font-medium text-slate-500 leading-tight truncate max-w-[260px]">
                {activeSection.code}: {activeSection.title}
              </p>
            </div>
          </button>
        </div>

        {/* Right Zone: Progress Metrics + Curriculum Map Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-4 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-700 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>{totalStars} Stars</span>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#D91B2B]" />
              <span>{totalPoints} Pts</span>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>
                {completedCount}/{totalCount} Done
              </span>
            </span>
          </div>

          {/* Compact mobile stats */}
          <div className="flex md:hidden items-center gap-2 text-xs font-bold text-slate-700 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              {totalStars}
            </span>
            <span className="text-slate-300">/</span>
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {completedCount}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleMap}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] active:scale-[0.98] text-white text-xs sm:text-sm font-bold shadow-sm transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91B2B]"
          >
            <MapIcon className="w-4 h-4 shrink-0" />
            <span>Curriculum Map</span>
          </button>
        </div>
      </div>
    </header>
  );
};
