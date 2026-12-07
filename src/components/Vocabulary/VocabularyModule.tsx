import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Grid2X2,
  Headphones,
  Layers,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { getLessonVocabulary } from '../../data/vocabulary/vocabularyCatalog';
import { toSpokenText } from '../../data/patterns/patternCatalog';
import { audioService } from '../../services/audioService/audioService';
import { LessonNode, VocabularyItem } from '../../types/curriculum';
import { VocabularyIllustration } from './VocabularyIllustration';

type VocabViewMode = 'flashcards' | 'grid' | 'review';
type VocabAudioKind = 'word' | 'slow' | 'sentence';

interface PlayingState {
  id: string;
  kind: VocabAudioKind;
}

interface VocabularyModuleProps {
  lesson: LessonNode;
  reviewedVocabIds: string[];
  onMarkVocabReviewed: (vocabId: string) => void;
}

function buildReviewOptions(
  items: VocabularyItem[],
  target: VocabularyItem,
  quizIndex: number
): VocabularyItem[] {
  const others = items.filter((i) => i.id !== target.id);
  const rotated =
    others.length > 0
      ? [
          ...others.slice(quizIndex % others.length),
          ...others.slice(0, quizIndex % others.length),
        ]
      : [];
  const distractors = rotated.slice(0, 3);
  const pool = [target, ...distractors];
  // Deterministic shuffle based on word + question index so options stay stable per question
  return pool.sort((a, b) => {
    const scoreA =
      (a.word.charCodeAt(0) * 7 + a.word.length * 3 + quizIndex * 11) % 97;
    const scoreB =
      (b.word.charCodeAt(0) * 7 + b.word.length * 3 + quizIndex * 11) % 97;
    return scoreA - scoreB || a.word.localeCompare(b.word);
  });
}

export const VocabularyModule: React.FC<VocabularyModuleProps> = ({
  lesson,
  reviewedVocabIds,
  onMarkVocabReviewed,
}) => {
  const items = useMemo(() => getLessonVocabulary(lesson), [lesson]);
  const [viewMode, setViewMode] = useState<VocabViewMode>('flashcards');
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [playingState, setPlayingState] = useState<PlayingState | null>(null);

  // Quick Check state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState<number>(0);
  const [quizDone, setQuizDone] = useState<boolean>(false);

  // Reset local view state when lesson changes
  useEffect(() => {
    audioService.stopAll();
    setCardIndex(0);
    setViewMode('flashcards');
    setQuizIndex(0);
    setSelectedOptionId(null);
    setQuizCorrectCount(0);
    setQuizDone(false);
    setPlayingState(null);
  }, [lesson.id]);

  useEffect(() => {
    return () => {
      audioService.stopAll();
    };
  }, []);

  const activeItem = items[cardIndex] || items[0];

  const playVocabAudio = (
    item: VocabularyItem,
    kind: VocabAudioKind,
    options?: { markReviewed?: boolean }
  ) => {
    const shouldMark = options?.markReviewed ?? true;
    if (shouldMark) {
      onMarkVocabReviewed(item.id);
    }

    const textToSpeak = toSpokenText(
      kind === 'sentence' ? item.example : item.word
    );
    const rate = kind === 'slow' ? 0.65 : 0.92;

    audioService.play({
      text: textToSpeak,
      audioSrc: kind === 'word' ? item.audio : undefined,
      rate,
      onStart: () => setPlayingState({ id: item.id, kind }),
      onEnd: () => setPlayingState(null),
    });
  };

  const reviewedCount = items.filter((i) =>
    reviewedVocabIds.includes(i.id)
  ).length;
  const allReviewed = items.length > 0 && reviewedCount === items.length;

  const quizTarget = items[quizIndex] || items[0] || null;
  const quizOptions = useMemo(
    () => (quizTarget ? buildReviewOptions(items, quizTarget, quizIndex) : []),
    [items, quizTarget, quizIndex]
  );

  if (items.length === 0 || !quizTarget) {
    return (
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-600">
        No vocabulary cards for this lesson.
      </div>
    );
  }

  const switchViewMode = (mode: VocabViewMode) => {
    audioService.stopAll();
    setPlayingState(null);
    setViewMode(mode);
  };

  const handleSelectQuizOption = (option: VocabularyItem) => {
    if (selectedOptionId) return;
    setSelectedOptionId(option.id);

    if (option.id === quizTarget.id) {
      onMarkVocabReviewed(quizTarget.id);
      setQuizCorrectCount((c) => c + 1);
      audioService.play({ text: `Great job! ${toSpokenText(quizTarget.word)}` });
    } else {
      audioService.play({ text: toSpokenText(quizTarget.word) });
    }
  };

  const handleNextQuizQuestion = () => {
    audioService.stopAll();
    setPlayingState(null);
    if (quizIndex + 1 < items.length) {
      const nextIdx = quizIndex + 1;
      setQuizIndex(nextIdx);
      setSelectedOptionId(null);
      const nextWord = items[nextIdx];
      if (nextWord) {
        audioService.play({ text: toSpokenText(nextWord.word) });
      }
    } else {
      setQuizDone(true);
    }
  };

  const handleRestartQuiz = () => {
    audioService.stopAll();
    setPlayingState(null);
    setQuizIndex(0);
    setSelectedOptionId(null);
    setQuizCorrectCount(0);
    setQuizDone(false);
    if (items[0]) {
      audioService.play({ text: toSpokenText(items[0].word) });
    }
  };

  const isActiveReviewed = activeItem
    ? reviewedVocabIds.includes(activeItem.id)
    : false;

  return (
    <div className="space-y-6">
      {/* Top Status & Mode Bar matching Everybody Up 1 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold tabular-nums">
          {viewMode === 'flashcards' && (
            <span className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700">
              Card {cardIndex + 1} of {items.length}
            </span>
          )}
          <span
            title="Words become reviewed after you listen or tap Mark Reviewed"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ${
              allReviewed
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-[#D91B2B] border border-rose-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              Reviewed {reviewedCount}/{items.length}
            </span>
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
          <button
            type="button"
            onClick={() => switchViewMode('flashcards')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors min-h-[42px] ${
              viewMode === 'flashcards'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Flashcards</span>
          </button>
          <button
            type="button"
            onClick={() => switchViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors min-h-[42px] ${
              viewMode === 'grid'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Grid2X2 className="w-4 h-4" />
            <span>All Words</span>
          </button>
          {items.length >= 2 && (
            <button
              type="button"
              onClick={() => {
                switchViewMode('review');
                setQuizIndex(0);
                setSelectedOptionId(null);
                setQuizCorrectCount(0);
                setQuizDone(false);
                audioService.play({ text: toSpokenText(items[0].word) });
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors min-h-[42px] ${
                viewMode === 'review'
                  ? 'bg-white text-[#D91B2B] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Headphones className="w-4 h-4" />
              <span>Quick Check</span>
            </button>
          )}
        </div>
      </div>

      {/* MODE 1: FLASHCARDS (Primary Everybody Up 1 Card Style) */}
      {viewMode === 'flashcards' && activeItem && (
        <div className="space-y-5">
          <div className="max-w-xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 text-center space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                {activeItem.category}
              </span>

              <button
                type="button"
                onClick={() => onMarkVocabReviewed(activeItem.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors min-h-[34px] ${
                  isActiveReviewed
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isActiveReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => playVocabAudio(activeItem, 'word')}
              aria-label={`Hear pronunciation for ${activeItem.word}`}
              className="block mx-auto group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D91B2B] rounded-2xl"
            >
              <VocabularyIllustration item={activeItem} size="lg" />
            </button>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {activeItem.word}
              </h3>
            </div>

            {/* Word Pronunciation & Slow Pronunciation Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => playVocabAudio(activeItem, 'word')}
                aria-label={`Word pronunciation: ${activeItem.word}`}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold transition-all min-h-[46px] ${
                  playingState?.id === activeItem.id &&
                  playingState.kind === 'word'
                    ? 'bg-rose-50 border-[#D91B2B] text-[#D91B2B] ring-2 ring-[#D91B2B]/15'
                    : 'bg-slate-50 border-slate-200 hover:border-[#D91B2B] hover:text-[#D91B2B] text-slate-800'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                <span>Word Pronunciation</span>
              </button>

              <button
                type="button"
                onClick={() => playVocabAudio(activeItem, 'slow')}
                aria-label={`Listen slowly: ${activeItem.word}`}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-bold transition-all min-h-[46px] ${
                  playingState?.id === activeItem.id &&
                  playingState.kind === 'slow'
                    ? 'bg-amber-50 border-amber-400 text-amber-900 ring-2 ring-amber-400/20'
                    : 'bg-white border-slate-200 hover:border-amber-300 text-slate-700'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Slow</span>
              </button>
            </div>

            {/* Example Sentence Audio Button (visually distinct from Word audio) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => playVocabAudio(activeItem, 'sentence')}
                aria-label={`Example sentence: ${activeItem.example}`}
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm sm:text-base font-bold transition-all min-h-[46px] ${
                  playingState?.id === activeItem.id &&
                  playingState.kind === 'sentence'
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-900 ring-2 ring-emerald-500/20'
                    : 'bg-emerald-50 hover:bg-emerald-100/80 border-emerald-200 text-emerald-800'
                }`}
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span className="text-xs uppercase tracking-wider font-extrabold text-emerald-700/80">
                  Sentence:
                </span>
                <span>{activeItem.example}</span>
              </button>
            </div>
          </div>

          {/* Flashcard Previous / Next Word Controls */}
          <div className="flex items-center justify-center gap-3.5">
            <button
              type="button"
              disabled={cardIndex === 0}
              onClick={() => {
                audioService.stopAll();
                setPlayingState(null);
                setCardIndex((i) => Math.max(0, i - 1));
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:border-slate-300 min-h-[46px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Prev Word</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audioService.stopAll();
                setPlayingState(null);
                setCardIndex((i) => (i + 1 < items.length ? i + 1 : 0));
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-sm font-bold shadow-xs transition-colors min-h-[46px]"
            >
              <span>
                {cardIndex + 1 < items.length ? 'Next Word' : 'Start Over'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: ALL WORDS GRID */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {items.map((item, idx) => {
            const isReviewed = reviewedVocabIds.includes(item.id);
            const isPlaying = playingState?.id === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 bg-white flex flex-col items-center text-center gap-3 transition-all ${
                  isPlaying
                    ? 'border-[#D91B2B] ring-2 ring-[#D91B2B]/15'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="w-full flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-400 tabular-nums">
                    #{idx + 1}
                  </span>
                  {isReviewed && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => playVocabAudio(item, 'word')}
                  className="w-full flex flex-col items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#D91B2B] rounded-xl"
                >
                  <VocabularyIllustration item={item} size="md" />
                  <span className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {item.word}
                  </span>
                </button>

                <div className="w-full pt-1 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => playVocabAudio(item, 'word')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#D91B2B] text-xs font-bold min-h-[40px]"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Word</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCardIndex(idx);
                      switchViewMode('flashcards');
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold min-h-[40px]"
                  >
                    Card
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 3: INTERACTIVE QUICK CHECK (Listen & Choose Picture) */}
      {viewMode === 'review' && (
        <div className="max-w-2xl mx-auto space-y-5">
          {quizDone ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                  Vocabulary Check Complete!
                </h3>
                <p className="text-sm sm:text-base font-semibold text-slate-600 mt-1 tabular-nums">
                  You got {quizCorrectCount} out of {items.length} words right.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm font-bold hover:border-slate-300 min-h-[44px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchViewMode('flashcards')}
                  className="px-5 py-2.5 rounded-xl bg-[#D91B2B] text-white text-sm font-bold min-h-[44px]"
                >
                  Back to Flashcards
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-slate-500 tabular-nums">
                    Question {quizIndex + 1} of {items.length}
                  </div>
                  <div className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                    Listen and tap the matching picture
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      playVocabAudio(quizTarget, 'word', { markReviewed: false })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-sm font-bold shadow-xs min-h-[44px]"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Hear Word</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      playVocabAudio(quizTarget, 'slow', { markReviewed: false })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold min-h-[44px]"
                  >
                    <span>Slow</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {quizOptions.map((option) => {
                  const isPicked = selectedOptionId === option.id;
                  const isCorrectOption = option.id === quizTarget.id;
                  const showResult = selectedOptionId !== null;

                  let cardStyle =
                    'border-slate-200 bg-white hover:border-rose-300';
                  if (showResult && isCorrectOption) {
                    cardStyle =
                      'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20';
                  } else if (showResult && isPicked && !isCorrectOption) {
                    cardStyle =
                      'border-rose-500 bg-rose-50 ring-2 ring-rose-500/20';
                  }

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectQuizOption(option)}
                      className={`rounded-2xl border p-4 sm:p-5 flex flex-col items-center gap-3 text-center transition-all min-h-[140px] ${cardStyle}`}
                    >
                      <VocabularyIllustration item={option} size="md" />
                      <span className="text-sm sm:text-base font-bold text-slate-800">
                        {showResult ? option.word : 'Tap picture'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedOptionId && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span
                    className={`text-sm sm:text-base font-bold ${
                      selectedOptionId === quizTarget.id
                        ? 'text-emerald-700'
                        : 'text-[#D91B2B]'
                    }`}
                  >
                    {selectedOptionId === quizTarget.id
                      ? `Great job! "${quizTarget.word}"`
                      : `Good try! The word was "${quizTarget.word}".`}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextQuizQuestion}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D91B2B] text-white text-sm font-bold min-h-[44px]"
                  >
                    <span>
                      {quizIndex + 1 < items.length ? 'Next Word' : 'See Score'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

