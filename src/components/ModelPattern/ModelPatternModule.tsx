import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HeartHandshake,
  MessageSquareText,
  Play,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {
  getLessonPatternData,
  getRequiredPatternCount,
  highlightSentence,
  PatternSegment,
  toSpokenText,
} from '../../data/patterns/patternCatalog';
import { getLessonVocabulary } from '../../data/vocabulary/vocabularyCatalog';
import { audioService } from '../../services/audioService/audioService';
import { LessonNode } from '../../types/curriculum';
import { VocabularyIllustration } from '../Vocabulary/VocabularyIllustration';

interface ModelPatternModuleProps {
  lesson: LessonNode;
  interactedIds?: string[];
  onMarkInteracted?: (interactionId: string) => void;
}

const HighlightedText: React.FC<{ segments: PatternSegment[] }> = ({
  segments,
}) => (
  <span>
    {segments.map((seg, idx) => {
      if (seg.highlight === 'grammar') {
        return (
          <span
            key={idx}
            className="text-[#D91B2B] font-extrabold bg-rose-50 px-1 py-0.5 rounded"
          >
            {seg.text}
          </span>
        );
      }
      if (seg.highlight === 'vocab') {
        return (
          <span
            key={idx}
            className="text-emerald-800 font-extrabold bg-emerald-50 px-1 py-0.5 rounded"
          >
            {seg.text}
          </span>
        );
      }
      return <span key={idx}>{seg.text}</span>;
    })}
  </span>
);

export const ModelPatternModule: React.FC<ModelPatternModuleProps> = ({
  lesson,
  interactedIds = [],
  onMarkInteracted,
}) => {
  const patternData = useMemo(() => getLessonPatternData(lesson), [lesson]);
  const requiredCount = useMemo(() => getRequiredPatternCount(lesson), [lesson]);
  const vocabItems = useMemo(() => getLessonVocabulary(lesson), [lesson]);
  const vocabWords = useMemo(
    () => vocabItems.map((v) => v.word),
    [vocabItems]
  );

  const [selectedVocabIdx, setSelectedVocabIdx] = useState<number>(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [activeLineId, setActiveLineId] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState<boolean>(false);
  const [hideReplies, setHideReplies] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const playQueueCancelledRef = useRef<boolean>(false);
  const sequenceRunIdRef = useRef<number>(0);
  const resolveWaitRef = useRef<(() => void) | null>(null);
  const rateRef = useRef<number>(0.92);
  rateRef.current = slowMode ? 0.68 : 0.92;

  const stopSequence = () => {
    playQueueCancelledRef.current = true;
    sequenceRunIdRef.current += 1;
    resolveWaitRef.current?.();
    resolveWaitRef.current = null;
    audioService.stopAll();
    setIsPlayingAll(false);
    setActiveLineId(null);
  };

  useEffect(() => {
    stopSequence();
    setSelectedVocabIdx(0);
    setSelectedVariantIdx(0);
    setHideReplies(false);
    setRevealedIds({});
  }, [lesson.id]);

  useEffect(() => {
    return () => {
      playQueueCancelledRef.current = true;
      sequenceRunIdRef.current += 1;
      resolveWaitRef.current?.();
      resolveWaitRef.current = null;
      audioService.stopAll();
    };
  }, []);

  const speakSingle = (id: string, text: string) => {
    playQueueCancelledRef.current = true;
    sequenceRunIdRef.current += 1;
    resolveWaitRef.current?.();
    resolveWaitRef.current = null;
    setIsPlayingAll(false);
    onMarkInteracted?.(id);
    audioService.play({
      text: toSpokenText(text),
      rate: rateRef.current,
      onStart: () => setActiveLineId(id),
      onEnd: () => setActiveLineId((prev) => (prev === id ? null : prev)),
    });
  };

  const playSequence = async (lines: { id: string; text: string }[]) => {
    if (isPlayingAll) {
      stopSequence();
      return;
    }

    const runId = sequenceRunIdRef.current + 1;
    sequenceRunIdRef.current = runId;
    playQueueCancelledRef.current = false;
    setIsPlayingAll(true);

    for (const item of lines) {
      if (playQueueCancelledRef.current || sequenceRunIdRef.current !== runId) {
        break;
      }

      await new Promise<void>((resolve) => {
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          if (resolveWaitRef.current === done) {
            resolveWaitRef.current = null;
          }
          resolve();
        };
        resolveWaitRef.current = done;

        audioService.play({
          text: toSpokenText(item.text),
          rate: rateRef.current,
          onStart: () => {
            if (sequenceRunIdRef.current === runId) {
              setActiveLineId(item.id);
              onMarkInteracted?.(item.id);
            }
          },
          onEnd: done,
        });
      });

      if (playQueueCancelledRef.current || sequenceRunIdRef.current !== runId) {
        break;
      }

      await new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 260);
        resolveWaitRef.current = () => {
          window.clearTimeout(timer);
          resolve();
        };
      });
    }

    if (sequenceRunIdRef.current === runId) {
      resolveWaitRef.current = null;
      setActiveLineId(null);
      setIsPlayingAll(false);
    }
  };

  const activeVocab = vocabItems[selectedVocabIdx] || vocabItems[0];
  const variants = patternData.variants || [];
  const activeVariant = variants[selectedVariantIdx] || variants[0];

  const interactivePreview =
    activeVariant && activeVocab
      ? activeVariant.buildSentence(activeVocab.word)
      : null;

  return (
    <div className="space-y-6">
      {/* Top Grammar Focus & Audio Controls Bar */}
      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#D91B2B]">
            Model Pattern Focus
          </div>
          <div className="font-display text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            {patternData.grammarFocus}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {patternData.patternHint}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            aria-pressed={slowMode}
            onClick={() => setSlowMode((s) => !s)}
            className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors min-h-[44px] ${
              slowMode
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            {slowMode ? 'Slow: ON' : 'Slow'}
          </button>

          <button
            type="button"
            onClick={() =>
              playSequence(
                patternData.lines.map((l) => ({ id: l.id, text: l.fullText }))
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors min-h-[44px]"
          >
            {isPlayingAll ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Listen All</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Color Key Legend for Highlighted Language */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-rose-50 text-[#D91B2B] font-extrabold">
              Grammar Frame
            </span>
            <span>Sentence structure</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-extrabold">
              Key Word
            </span>
            <span>Lesson vocabulary</span>
          </span>
        </div>

        {requiredCount > 0 && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold tabular-nums ${
              interactedIds.length >= requiredCount
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              Practiced {Math.min(interactedIds.length, requiredCount)}/{requiredCount}
            </span>
          </span>
        )}
      </div>

      {/* STORY DIALOGUE EXPLORER (Lesson 3) */}
      {lesson.kind === 'story' ? (
        <div className="space-y-4">
          {lesson.functionalLanguage && (
            <div className="rounded-xl bg-amber-50/80 border border-amber-200 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <HeartHandshake className="w-5 h-5 text-amber-700 shrink-0" />
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 block">
                    Story Value
                  </span>
                  <span className="text-sm sm:text-base font-extrabold text-slate-900">
                    {lesson.functionalLanguage}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setHideReplies((prev) => !prev);
                  setRevealedIds({});
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-100/60 transition-colors min-h-[42px]"
              >
                {hideReplies ? (
                  <>
                    <Eye className="w-4 h-4" />
                    <span>Show All Lines</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-4 h-4" />
                    <span>Practice Replies</span>
                  </>
                )}
              </button>
            </div>
          )}

          <div className="space-y-3.5">
            {patternData.lines.map((line, index) => {
              const isReply = index % 2 === 1;
              const isHidden = hideReplies && isReply && !revealedIds[line.id];
              const isPlaying = activeLineId === line.id;

              return (
                <div
                  key={line.id}
                  className={`flex ${isReply ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`w-full max-w-xl rounded-2xl border p-4 sm:p-5 transition-all ${
                      isPlaying
                        ? 'border-[#D91B2B] bg-rose-50/70 ring-2 ring-[#D91B2B]/15'
                        : isReply
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        {line.speakerLabel}
                      </span>

                      <div className="flex items-center gap-2">
                        {hideReplies && isReply && !revealedIds[line.id] && (
                          <button
                            type="button"
                            onClick={() => {
                              onMarkInteracted?.(line.id);
                              setRevealedIds((prev) => ({
                                ...prev,
                                [line.id]: true,
                              }));
                            }}
                            className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-[#D91B2B] hover:text-[#D91B2B] min-h-[38px]"
                          >
                            Reveal
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => speakSingle(line.id, line.fullText)}
                          aria-label={`Hear line: ${line.fullText}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#D91B2B] text-xs font-bold text-[#D91B2B] min-h-[38px]"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>Hear</span>
                        </button>
                      </div>
                    </div>

                    {isHidden ? (
                      <button
                        type="button"
                        onClick={() => {
                          onMarkInteracted?.(line.id);
                          setRevealedIds((prev) => ({
                            ...prev,
                            [line.id]: true,
                          }));
                        }}
                        className="w-full py-2.5 text-left text-sm sm:text-base font-bold text-slate-500 italic hover:text-slate-700"
                      >
                        Say the reply aloud, then tap to check...
                      </button>
                    ) : (
                      <p className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                        <HighlightedText segments={line.segments} />
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* INTERACTIVE GUIDED PATTERN BUILDER (Standard / Welcome / Cross-Curricular) */
        interactivePreview &&
        activeVocab && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D91B2B]" />
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                  Interactive Pattern Builder
                </h3>
              </div>

              {variants.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100">
                  {variants.map((variant, idx) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors min-h-[38px] ${
                        selectedVariantIdx === idx
                          ? 'bg-white text-[#D91B2B] shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {variant.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Live Visual + Highlighted Sentence Stage */}
            <div className="rounded-xl bg-[#FFFDF8] border border-slate-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
              <div className="shrink-0">
                <VocabularyIllustration item={activeVocab} size="md" />
              </div>

              <div className="flex-1 text-center sm:text-left space-y-3">
                {interactivePreview.question && (
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                    <span className="font-display text-lg sm:text-xl font-bold text-slate-700">
                      <HighlightedText
                        segments={highlightSentence(
                          interactivePreview.question,
                          vocabWords
                        )}
                      />
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakSingle(
                          'builder-q',
                          interactivePreview.question || ''
                        )
                      }
                      aria-label="Hear question"
                      className="p-2 rounded-xl bg-white border border-slate-200 hover:border-[#D91B2B] text-[#D91B2B] min-h-[40px] min-w-[40px] inline-flex items-center justify-center"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <span className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    <HighlightedText
                      segments={highlightSentence(
                        interactivePreview.answer,
                        vocabWords
                      )}
                    />
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speakSingle('builder-a', interactivePreview.answer)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-xs sm:text-sm font-bold shadow-2xs min-h-[42px]"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Hear Sentence</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Swappable Vocabulary Word Chips */}
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-600 mb-2.5">
                Tap a word to build a new sentence:
              </div>
              <div className="flex flex-wrap gap-2.5">
                {vocabItems.map((item, idx) => {
                  const isSelected = idx === selectedVocabIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedVocabIdx(idx);
                        const built = activeVariant.buildSentence(item.word);
                        const spoken = built.question
                          ? `${built.question} ${built.answer}`
                          : built.answer;
                        speakSingle(`chip-${item.id}`, spoken);
                      }}
                      className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors min-h-[42px] ${
                        isSelected
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-200 hover:border-emerald-400 text-slate-700'
                      }`}
                    >
                      {item.word}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )
      )}

      {/* Full Syllabus Example Sentences List */}
      {lesson.kind !== 'story' && (
        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mb-3 flex items-center gap-2">
            <MessageSquareText className="w-4 h-4 text-[#D91B2B]" />
            <span>Model Sentences</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {patternData.lines.map((line) => {
              const isPlaying = activeLineId === line.id;
              return (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => speakSingle(line.id, line.fullText)}
                  className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-left transition-all min-h-[58px] ${
                    isPlaying
                      ? 'border-[#D91B2B] bg-rose-50/80 ring-2 ring-[#D91B2B]/15'
                      : 'border-slate-200 bg-white hover:border-rose-300'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-0.5">
                      {line.role === 'question'
                        ? 'Question'
                        : line.role === 'answer'
                        ? 'Answer'
                        : 'Pattern'}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-slate-800 leading-snug block">
                      <HighlightedText segments={line.segments} />
                    </span>
                  </div>
                  <Volume2
                    className={`w-4 h-4 shrink-0 ${
                      isPlaying ? 'text-[#D91B2B]' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
