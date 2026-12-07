import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  getLessonPracticeExercises,
  PracticeExercise,
} from '../../data/exercises/practiceCatalog';
import { toSpokenText } from '../../data/patterns/patternCatalog';
import { audioService } from '../../services/audioService/audioService';
import {
  computePracticeStars,
  isPracticePassing,
} from '../../services/progressService/progressService';
import { LessonNode } from '../../types/curriculum';
import { VocabularyIllustration } from '../Vocabulary/VocabularyIllustration';

interface PracticeModuleProps {
  lesson: LessonNode;
  bestScore?: number;
  onPracticeComplete: (score: number, total: number) => void;
}

const AnalogClock: React.FC<{ hour: number; minute: number }> = ({
  hour,
  minute,
}) => {
  const minuteAngle = minute * 6;
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  return (
    <svg viewBox="0 0 120 120" className="w-32 h-32 mx-auto">
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="#FFFFFF"
        stroke="#D91B2B"
        strokeWidth="6"
      />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="60"
          y1="19"
          x2="60"
          y2={deg % 90 === 0 ? '26' : '22'}
          stroke={deg % 90 === 0 ? '#1E293B' : '#94A3B8'}
          strokeWidth={deg % 90 === 0 ? '3' : '1.8'}
          strokeLinecap="round"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      <line
        x1="60"
        y1="60"
        x2="60"
        y2="34"
        stroke="#1E293B"
        strokeWidth="5"
        strokeLinecap="round"
        transform={`rotate(${hourAngle} 60 60)`}
      />
      <line
        x1="60"
        y1="60"
        x2="60"
        y2="24"
        stroke="#D91B2B"
        strokeWidth="3.2"
        strokeLinecap="round"
        transform={`rotate(${minuteAngle} 60 60)`}
      />
      <circle cx="60" cy="60" r="4.5" fill="#1E293B" />
    </svg>
  );
};

const CountToken: React.FC<{ itemLabel: string }> = ({ itemLabel }) => {
  if (itemLabel === '🍎') {
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
        <path
          d="M16 9 C11 7 7 11 8 18 C9 24 13 27 16 25 C19 27 23 24 24 18 C25 11 21 7 16 9 Z"
          fill="#EF4444"
        />
        <path
          d="M16 9 Q17 4 20 4"
          fill="none"
          stroke="#78350F"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="20"
          cy="6"
          rx="3"
          ry="1.8"
          fill="#22C55E"
          transform="rotate(-20 20 6)"
        />
      </svg>
    );
  }
  if (itemLabel === '✏️') {
    return (
      <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
        <g transform="rotate(-30 16 16)">
          <rect
            x="13"
            y="5"
            width="6"
            height="17"
            rx="1.5"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.2"
          />
          <rect x="13" y="3" width="6" height="3.5" rx="1" fill="#FB7185" />
          <polygon points="13,22 19,22 16,28" fill="#FDBA74" />
          <polygon points="15,26 17,26 16,28" fill="#1E293B" />
        </g>
      </svg>
    );
  }
  return <span className="text-xl leading-none select-none">{itemLabel}</span>;
};

export const PracticeModule: React.FC<PracticeModuleProps> = ({
  lesson,
  bestScore,
  onPracticeComplete,
}) => {
  const exercises = useMemo(
    () => getLessonPracticeExercises(lesson),
    [lesson]
  );

  const [index, setIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [feedbackText, setFeedbackText] = useState<string>('');

  // Retry & per-exercise interactive state
  const [wrongChoices, setWrongChoices] = useState<string[]>([]);
  const [hadWrongAttempt, setHadWrongAttempt] = useState<boolean>(false);
  const [isRetrySuccess, setIsRetrySuccess] = useState<boolean>(false);
  const [retrySolvedCount, setRetrySolvedCount] = useState<number>(0);
  const [retryBanner, setRetryBanner] = useState<string | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [wordOrderPicked, setWordOrderPicked] = useState<number[]>([]);
  const [seqPicked, setSeqPicked] = useState<number[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  useEffect(() => {
    audioService.stopAll();
    setIndex(0);
    setScore(0);
    setIsFinished(false);
    setIsSubmitted(false);
    setIsCorrect(false);
    setFeedbackText('');
    setWrongChoices([]);
    setHadWrongAttempt(false);
    setIsRetrySuccess(false);
    setRetrySolvedCount(0);
    setRetryBanner(null);
    setSelectedChoice(null);
    setWordOrderPicked([]);
    setSeqPicked([]);
    setSelectedLeftId(null);
    setMatchedIds([]);
  }, [lesson.id]);

  useEffect(() => {
    return () => {
      audioService.stopAll();
    };
  }, []);

  const current: PracticeExercise | undefined = exercises[index];

  // Scrambled sequence items for current exercise
  const scrambledSequence = useMemo(() => {
    if (!current || current.type !== 'sequence') return [];
    const indexed = current.items.map((text, idx) => ({ text, origIdx: idx }));
    if (indexed.length <= 1) return indexed;
    if (indexed.length === 2) return [indexed[1], indexed[0]];
    const scrambled = [...indexed.slice(1), indexed[0]].reverse();
    const unchanged = scrambled.every((item, idx) => item.origIdx === idx);
    return unchanged ? [...indexed].reverse() : scrambled;
  }, [current]);

  // Scrambled right-column pairs for matching exercise
  const shuffledRightPairs = useMemo(() => {
    if (!current || current.type !== 'matching') return [];
    return [...current.pairs].sort((a, b) => a.right.localeCompare(b.right));
  }, [current]);

  if (!current) {
    return (
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-600">
        No practice exercises available for this lesson yet.
      </div>
    );
  }

  const resetExerciseState = () => {
    setIsSubmitted(false);
    setIsCorrect(false);
    setFeedbackText('');
    setWrongChoices([]);
    setHadWrongAttempt(false);
    setIsRetrySuccess(false);
    setRetryBanner(null);
    setSelectedChoice(null);
    setWordOrderPicked([]);
    setSeqPicked([]);
    setSelectedLeftId(null);
    setMatchedIds([]);
  };

  const getExerciseAudioText = (ex: PracticeExercise): string => {
    if (ex.type === 'listen-choose') return ex.audioText;
    if (ex.type === 'multiple-choice' && ex.isListeningTask && ex.audioText) {
      return ex.audioText;
    }
    if (ex.type === 'true-false') return ex.statement;
    return '';
  };

  const finalizeAnswer = (
    correct: boolean,
    message: string,
    spoken?: string,
    earnedPoint = true
  ) => {
    setRetryBanner(null);
    setIsSubmitted(true);
    setIsCorrect(correct);
    const solvedOnRetry = correct && hadWrongAttempt;
    setIsRetrySuccess(solvedOnRetry);
    if (correct && earnedPoint && !hadWrongAttempt) {
      setScore((s) => s + 1);
      setFeedbackText(`First try! ${message}`);
    } else if (solvedOnRetry) {
      const cleanMessage = message.replace(/^Great job!\s*/i, '');
      setRetrySolvedCount((c) => c + 1);
      setFeedbackText(`Correct on retry (0 first-try pts): ${cleanMessage}`);
    } else {
      setFeedbackText(message);
    }
    if (spoken) {
      audioService.play({ text: toSpokenText(spoken) });
    }
  };

  const handleWrongSelection = (choiceKey: string, hintText: string) => {
    setHadWrongAttempt(true);
    setWrongChoices((prev) =>
      prev.includes(choiceKey) ? prev : [...prev, choiceKey]
    );
    setRetryBanner(hintText);
    const replayText = getExerciseAudioText(current);
    audioService.play({
      text: replayText
        ? `Try again! ${toSpokenText(replayText)}`
        : 'Try again!',
    });
  };

  const revealCorrectAnswer = () => {
    setHadWrongAttempt(true);
    if (current.type === 'listen-choose') {
      const answerWord =
        current.options.find((o) => o.id === current.correctId)?.word || '';
      setSelectedChoice(current.correctId);
      finalizeAnswer(false, `The answer is "${answerWord}".`, answerWord, false);
    } else if (current.type === 'multiple-choice') {
      setSelectedChoice(current.correctOption);
      finalizeAnswer(
        false,
        `The correct answer is "${current.correctOption}".`,
        current.correctOption,
        false
      );
    } else if (current.type === 'fill-blank') {
      setSelectedChoice(current.correctWord);
      finalizeAnswer(
        false,
        `The correct word is "${current.correctWord}".`,
        current.audioText,
        false
      );
    } else if (current.type === 'word-order') {
      const targetWords = current.targetSentence.split(' ');
      const usedIndices = new Set<number>();
      const orderedIndices: number[] = [];
      for (const tw of targetWords) {
        const foundIdx = current.words.findIndex(
          (w, idx) => w === tw && !usedIndices.has(idx)
        );
        if (foundIdx !== -1) {
          usedIndices.add(foundIdx);
          orderedIndices.push(foundIdx);
        }
      }
      setWordOrderPicked(orderedIndices);
      finalizeAnswer(
        false,
        `Correct order: "${current.targetSentence}"`,
        current.targetSentence,
        false
      );
    } else if (current.type === 'sequence') {
      setSeqPicked(current.items.map((_, idx) => idx));
      finalizeAnswer(
        false,
        `Correct order: ${current.items.join(' → ')}`,
        current.items.join('. '),
        false
      );
    } else if (current.type === 'clock-select') {
      setSelectedChoice(current.targetLabel);
      finalizeAnswer(
        false,
        `It's ${current.targetLabel}.`,
        `It's ${current.targetLabel}.`,
        false
      );
    } else if (current.type === 'number-count') {
      setSelectedChoice(String(current.count));
      finalizeAnswer(false, current.answerSentence, current.answerSentence, false);
    } else if (current.type === 'true-false') {
      const label = current.isTrue ? 'True' : 'False';
      setSelectedChoice(label);
      finalizeAnswer(
        false,
        `Actually, this picture shows "${current.visualItem.word}".`,
        current.visualItem.word,
        false
      );
    }
  };

  const handleNext = () => {
    audioService.stopAll();
    if (index + 1 < exercises.length) {
      setIndex((i) => i + 1);
      resetExerciseState();
    } else {
      setIsFinished(true);
      onPracticeComplete(score, exercises.length);
    }
  };

  const handleRestart = () => {
    audioService.stopAll();
    setIndex(0);
    setScore(0);
    setIsFinished(false);
    setRetrySolvedCount(0);
    resetExerciseState();
  };

  if (isFinished) {
    const passed = isPracticePassing(score, exercises.length);
    const stars = computePracticeStars(score, exercises.length);

    return (
      <div
        className={`max-w-xl mx-auto rounded-2xl border p-6 sm:p-8 text-center space-y-5 ${
          passed
            ? 'border-emerald-200 bg-emerald-50/50'
            : 'border-amber-200 bg-amber-50/50'
        }`}
      >
        <div
          className={`w-14 h-14 rounded-full text-white flex items-center justify-center mx-auto shadow-sm ${
            passed ? 'bg-emerald-600' : 'bg-amber-500'
          }`}
        >
          <Award className="w-7 h-7" />
        </div>

        <div>
          <h3 className="font-display text-2xl font-extrabold text-slate-900">
            {passed ? 'Practice Complete!' : 'Keep Practicing!'}
          </h3>
          <p className="text-sm sm:text-base font-semibold text-slate-600 mt-1 tabular-nums">
            You got {score} out of {exercises.length} on your first try
            {retrySolvedCount > 0
              ? ` (and ${retrySolvedCount} more on retry)`
              : ''}
            .
            {!passed && ' Score at least 50% on your first try to pass and earn stars.'}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2">
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`w-8 h-8 ${
                n <= stars
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-slate-300'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-sm font-bold min-h-[46px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practice Again</span>
          </button>
        </div>
      </div>
    );
  }

  const audioToPlay = getExerciseAudioText(current);
  const canShowReveal =
    Boolean(retryBanner) &&
    [
      'listen-choose',
      'multiple-choice',
      'fill-blank',
      'word-order',
      'sequence',
      'clock-select',
      'number-count',
      'true-false',
    ].includes(current.type);

  return (
    <div className="space-y-5">
      {/* Top Progress Strip */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold tabular-nums">
          <span className="text-slate-600">
            Activity {index + 1} of {exercises.length}
          </span>
          <div className="flex items-center gap-3">
            {typeof bestScore === 'number' && (
              <span className="text-slate-500">
                Best: {bestScore}/{exercises.length}
              </span>
            )}
            <span className="text-[#D91B2B]">Score: {score}</span>
          </div>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-[#D91B2B] rounded-full transition-all duration-300"
            style={{
              width: `${((index + (isSubmitted ? 1 : 0)) / exercises.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Exercise Prompt Card */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
            {current.instruction}
          </h3>

          {audioToPlay && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  audioService.play({
                    text: toSpokenText(audioToPlay),
                    rate: 0.92,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[#D91B2B] text-xs sm:text-sm font-bold min-h-[44px]"
              >
                <Volume2 className="w-4 h-4" />
                <span>Listen</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  audioService.play({
                    text: toSpokenText(audioToPlay),
                    rate: 0.65,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs sm:text-sm font-bold min-h-[44px]"
              >
                <span>Slow</span>
              </button>
            </div>
          )}
        </div>

        {/* 1. LISTEN & CHOOSE */}
        {current.type === 'listen-choose' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {current.options.map((opt) => {
              const isPicked = selectedChoice === opt.id;
              const isWrongTried = wrongChoices.includes(opt.id);
              const isAnswer = opt.id === current.correctId;
              let style = 'border-slate-200 bg-white hover:border-rose-300';
              if (isSubmitted && isAnswer) {
                style =
                  'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20';
              } else if ((isSubmitted && isPicked && !isAnswer) || isWrongTried) {
                style =
                  'border-rose-400 bg-rose-50/70 ring-2 ring-rose-400/20 opacity-75';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isSubmitted || isWrongTried}
                  onClick={() => {
                    setSelectedChoice(opt.id);
                    const ok = opt.id === current.correctId;
                    const answerWord =
                      current.options.find((o) => o.id === current.correctId)
                        ?.word || '';
                    if (ok) {
                      finalizeAnswer(ok, `Great job! "${answerWord}"`, answerWord);
                    } else {
                      handleWrongSelection(
                        opt.id,
                        'Try again! Tap Listen and choose another picture.'
                      );
                    }
                  }}
                  className={`rounded-2xl border p-4 sm:p-5 flex flex-col items-center gap-3 transition-all min-h-[140px] ${style}`}
                >
                  <VocabularyIllustration item={opt} size="md" />
                  <span className="text-sm sm:text-base font-bold text-slate-800">
                    {isSubmitted || isWrongTried ? opt.word : 'Tap picture'}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* 2. MULTIPLE CHOICE */}
        {current.type === 'multiple-choice' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-5 py-4 text-center font-display text-lg sm:text-xl font-extrabold text-slate-900">
              {current.prompt}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {current.options.map((opt) => {
                const isPicked = selectedChoice === opt;
                const isWrongTried = wrongChoices.includes(opt);
                const isAnswer = opt === current.correctOption;
                let style =
                  'border-slate-200 bg-white hover:border-rose-300 text-slate-800';
                if (isSubmitted && isAnswer) {
                  style =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20';
                } else if ((isSubmitted && isPicked && !isAnswer) || isWrongTried) {
                  style =
                    'border-rose-400 bg-rose-50 text-rose-900 ring-2 ring-rose-400/20 opacity-75';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isSubmitted || isWrongTried}
                    onClick={() => {
                      setSelectedChoice(opt);
                      const ok = opt === current.correctOption;
                      if (ok) {
                        finalizeAnswer(
                          true,
                          `Great job! ${current.correctOption}`,
                          current.correctOption
                        );
                      } else {
                        handleWrongSelection(
                          opt,
                          'Try again! Pick another answer.'
                        );
                      }
                    }}
                    className={`px-4 py-3.5 rounded-xl border text-sm sm:text-base font-bold transition-all min-h-[52px] ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. FILL IN THE BLANK */}
        {current.type === 'fill-blank' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-5 text-center font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">
              <span>{current.sentenceBefore}</span>
              <span
                className={`inline-block min-w-[82px] mx-1 px-3 py-0.5 rounded-lg border-b-2 ${
                  isSubmitted
                    ? isCorrect
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                      : 'bg-rose-100 border-rose-500 text-rose-900'
                    : 'bg-white border-[#D91B2B] text-[#D91B2B]'
                }`}
              >
                {selectedChoice || '_____'}
              </span>
              <span>{current.sentenceAfter}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              {current.wordBank.map((word) => {
                const isPicked = selectedChoice === word;
                const isWrongTried = wrongChoices.includes(word);
                const isAnswer = word === current.correctWord;
                let style =
                  'border-slate-200 bg-white hover:border-[#D91B2B] text-slate-800';
                if (isSubmitted && isAnswer) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                } else if ((isSubmitted && isPicked && !isAnswer) || isWrongTried) {
                  style = 'border-rose-400 bg-rose-50 text-rose-900 opacity-75';
                }

                return (
                  <button
                    key={word}
                    type="button"
                    disabled={isSubmitted || isWrongTried}
                    onClick={() => {
                      const ok = word === current.correctWord;
                      if (ok) {
                        setSelectedChoice(word);
                        finalizeAnswer(
                          true,
                          'Great job! Sentence complete!',
                          current.audioText
                        );
                      } else {
                        setSelectedChoice(null);
                        handleWrongSelection(
                          word,
                          'Try again! Choose another word.'
                        );
                      }
                    }}
                    className={`px-5 py-3 rounded-xl border text-sm sm:text-base font-bold transition-all min-h-[48px] ${style}`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. WORD ORDER / SENTENCE BUILDING */}
        {current.type === 'word-order' && (
          <div className="space-y-4">
            <div className="min-h-[64px] rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 flex flex-wrap items-center gap-2.5">
              {wordOrderPicked.length === 0 ? (
                <span className="text-sm font-semibold text-slate-400">
                  Tap words below in the right order...
                </span>
              ) : (
                wordOrderPicked.map((wordIdx, pos) => (
                  <button
                    key={`${wordIdx}-${pos}`}
                    type="button"
                    disabled={isSubmitted}
                    onClick={() => {
                      setRetryBanner(null);
                      setWordOrderPicked((prev) =>
                        prev.filter((_, i) => i !== pos)
                      );
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#D91B2B] text-white text-sm sm:text-base font-bold shadow-2xs min-h-[42px]"
                  >
                    {current.words[wordIdx]}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {current.words.map((word, wIdx) => {
                const alreadyUsed = wordOrderPicked.includes(wIdx);
                return (
                  <button
                    key={`${word}-${wIdx}`}
                    type="button"
                    disabled={alreadyUsed || isSubmitted}
                    onClick={() => {
                      setRetryBanner(null);
                      setWordOrderPicked((prev) => [...prev, wIdx]);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-[#D91B2B] text-sm sm:text-base font-bold text-slate-800 disabled:opacity-30 min-h-[46px]"
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {!isSubmitted && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setRetryBanner(null);
                    setWordOrderPicked([]);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-600 min-h-[44px]"
                >
                  Clear
                </button>
                <button
                  type="button"
                  disabled={wordOrderPicked.length !== current.words.length}
                  onClick={() => {
                    const built = wordOrderPicked
                      .map((i) => current.words[i])
                      .join(' ');
                    const ok = built === current.targetSentence;
                    if (ok) {
                      finalizeAnswer(
                        true,
                        `Great job! "${current.targetSentence}"`,
                        current.targetSentence
                      );
                    } else {
                      setHadWrongAttempt(true);
                      setRetryBanner(
                        'Try again! Tap words above to change the order.'
                      );
                      audioService.play({ text: 'Try again!' });
                    }
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#D91B2B] text-white text-sm font-bold disabled:opacity-40 min-h-[44px]"
                >
                  Check Sentence
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. MATCHING PAIRS */}
        {current.type === 'matching' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              {current.pairs.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                const isSelected = selectedLeftId === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched || isSubmitted}
                    onClick={() => {
                      setRetryBanner(null);
                      setSelectedLeftId(pair.id);
                    }}
                    className={`w-full px-4 py-3.5 rounded-xl border text-left text-sm sm:text-base font-bold transition-all min-h-[50px] ${
                      isMatched
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : isSelected
                        ? 'border-[#D91B2B] bg-rose-50 text-[#D91B2B] ring-2 ring-[#D91B2B]/15'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    {pair.left}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {shuffledRightPairs.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched || isSubmitted || !selectedLeftId}
                    onClick={() => {
                      if (!selectedLeftId) return;
                      if (selectedLeftId === pair.id) {
                        setRetryBanner(null);
                        const nextMatched = [...matchedIds, pair.id];
                        setMatchedIds(nextMatched);
                        setSelectedLeftId(null);
                        audioService.play({ text: `${pair.left}, ${pair.right}` });
                        if (nextMatched.length === current.pairs.length) {
                          finalizeAnswer(true, 'Great job! All pairs matched!');
                        }
                      } else {
                        setHadWrongAttempt(true);
                        setSelectedLeftId(null);
                        setRetryBanner('Try again! Pick a matching pair.');
                        audioService.play({ text: 'Try again' });
                      }
                    }}
                    className={`w-full px-4 py-3.5 rounded-xl border text-left text-sm sm:text-base font-bold transition-all min-h-[50px] ${
                      isMatched
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : selectedLeftId
                        ? 'border-slate-200 bg-white hover:border-[#D91B2B] text-slate-800'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {pair.right}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 6. TRUE OR FALSE */}
        {current.type === 'true-false' && (
          <div className="space-y-4 text-center">
            <VocabularyIllustration item={current.visualItem} size="md" />
            <div className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
              {current.statement}
            </div>
            <div className="flex items-center justify-center gap-4">
              {[true, false].map((val) => {
                const label = val ? 'True' : 'False';
                const picked = selectedChoice === label;
                const isWrongTried = wrongChoices.includes(label);
                const answer = val === current.isTrue;
                let style =
                  'border-slate-200 bg-white hover:border-rose-300 text-slate-800';
                if (isSubmitted && answer) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                } else if ((isSubmitted && picked && !answer) || isWrongTried) {
                  style = 'border-rose-400 bg-rose-50 text-rose-900 opacity-75';
                }
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={isSubmitted || isWrongTried}
                    onClick={() => {
                      setSelectedChoice(label);
                      const ok = val === current.isTrue;
                      if (ok) {
                        finalizeAnswer(
                          true,
                          `This picture shows "${current.visualItem.word}".`,
                          current.visualItem.word
                        );
                      } else {
                        handleWrongSelection(
                          label,
                          'Try again! Look closely at the picture.'
                        );
                      }
                    }}
                    className={`px-7 py-3 rounded-xl border text-sm sm:text-base font-bold min-h-[48px] ${style}`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 7. SEQUENCE (Stories, Days of Week, Daily Routine) */}
        {current.type === 'sequence' && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              {seqPicked.map((origIdx, pos) => (
                <div
                  key={`${origIdx}-${pos}`}
                  className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 text-sm sm:text-base font-bold text-slate-900"
                >
                  <span>
                    {pos + 1}. {current.items[origIdx]}
                  </span>
                  {!isSubmitted && (
                    <button
                      type="button"
                      onClick={() => {
                        setRetryBanner(null);
                        setSeqPicked((prev) => prev.filter((_, i) => i !== pos));
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white border border-rose-200 text-xs sm:text-sm font-bold text-[#D91B2B] min-h-[38px]"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {scrambledSequence.map((entry) => {
                const used = seqPicked.includes(entry.origIdx);
                return (
                  <button
                    key={entry.origIdx}
                    type="button"
                    disabled={used || isSubmitted}
                    onClick={() => {
                      setRetryBanner(null);
                      setSeqPicked((prev) => [...prev, entry.origIdx]);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-[#D91B2B] text-sm sm:text-base font-bold text-slate-800 disabled:opacity-30 min-h-[46px]"
                  >
                    {entry.text}
                  </button>
                );
              })}
            </div>

            {!isSubmitted && (
              <button
                type="button"
                disabled={seqPicked.length !== current.items.length}
                onClick={() => {
                  const ok = seqPicked.every((val, pos) => val === pos);
                  if (ok) {
                    finalizeAnswer(
                      true,
                      'Great job! Right order!',
                      current.items.join('. ')
                    );
                  } else {
                    setHadWrongAttempt(true);
                    setRetryBanner(
                      'Try again! Remove an item and adjust the order.'
                    );
                    audioService.play({ text: 'Try again!' });
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-[#D91B2B] text-white text-sm font-bold disabled:opacity-40 min-h-[46px]"
              >
                Check Order
              </button>
            )}
          </div>
        )}

        {/* 8. INTERACTIVE CLOCK SELECT (Unit 7 L1) */}
        {current.type === 'clock-select' && (
          <div className="space-y-4">
            <AnalogClock
              hour={current.targetHour}
              minute={current.targetMinute}
            />
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {current.options.map((opt) => {
                const picked = selectedChoice === opt.label;
                const isWrongTried = wrongChoices.includes(opt.label);
                const answer = opt.label === current.targetLabel;
                let style =
                  'border-slate-200 bg-white hover:border-rose-300 text-slate-800';
                if (isSubmitted && answer) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                } else if ((isSubmitted && picked && !answer) || isWrongTried) {
                  style = 'border-rose-400 bg-rose-50 text-rose-900 opacity-75';
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isSubmitted || isWrongTried}
                    onClick={() => {
                      setSelectedChoice(opt.label);
                      const ok = opt.label === current.targetLabel;
                      if (ok) {
                        finalizeAnswer(
                          true,
                          `Great job! It's ${current.targetLabel}.`,
                          `It's ${current.targetLabel}.`
                        );
                      } else {
                        handleWrongSelection(
                          opt.label,
                          'Try again! Look at the clock hands carefully.'
                        );
                      }
                    }}
                    className={`px-4 py-3.5 rounded-xl border text-sm sm:text-base font-bold min-h-[50px] ${style}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 9. NUMBER COUNTING (Unit 6 L4 & Unit 3 L2) */}
        {current.type === 'number-count' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 flex flex-wrap items-center justify-center gap-2">
              {Array.from({ length: current.count }).map((_, i) => (
                <CountToken key={i} itemLabel={current.itemLabel} />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3.5 sm:gap-4">
              {current.options.map((num) => {
                const picked = selectedChoice === String(num);
                const isWrongTried = wrongChoices.includes(String(num));
                const answer = num === current.count;
                let style =
                  'border-slate-200 bg-white hover:border-rose-300 text-slate-800';
                if (isSubmitted && answer) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                } else if ((isSubmitted && picked && !answer) || isWrongTried) {
                  style = 'border-rose-400 bg-rose-50 text-rose-900 opacity-75';
                }

                return (
                  <button
                    key={num}
                    type="button"
                    disabled={isSubmitted || isWrongTried}
                    onClick={() => {
                      setSelectedChoice(String(num));
                      const ok = num === current.count;
                      if (ok) {
                        finalizeAnswer(
                          true,
                          `Great job! ${current.answerSentence}`,
                          current.answerSentence
                        );
                      } else {
                        handleWrongSelection(
                          String(num),
                          'Try again! Count the items once more.'
                        );
                      }
                    }}
                    className={`px-4 py-3.5 rounded-xl border text-lg font-extrabold tabular-nums min-h-[52px] ${style}`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Gentle Retry Banner */}
        {!isSubmitted && retryBanner && (
          <div className="rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 border bg-amber-50 border-amber-200 text-amber-900">
            <div className="flex items-center gap-2 text-sm font-bold">
              <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>{retryBanner}</span>
            </div>

            {canShowReveal && (
              <button
                type="button"
                onClick={revealCorrectAnswer}
                className="px-3.5 py-2 rounded-xl bg-white border border-amber-300 hover:border-amber-400 text-amber-900 text-xs sm:text-sm font-bold min-h-[40px]"
              >
                Show Answer
              </button>
            )}
          </div>
        )}

        {/* Feedback Banner & Next Button */}
        {isSubmitted && (
          <div
            className={`rounded-xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 border ${
              isCorrect
                ? isRetrySuccess
                  ? 'bg-sky-50 border-sky-200 text-sky-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-2 text-sm sm:text-base font-bold">
              {isCorrect ? (
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 ${
                    isRetrySuccess ? 'text-sky-600' : 'text-emerald-600'
                  }`}
                />
              ) : (
                <XCircle className="w-5 h-5 text-[#D91B2B] shrink-0" />
              )}
              <span>{feedbackText}</span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D91B2B] hover:bg-[#B91422] text-white text-sm font-bold shadow-2xs ml-auto min-h-[44px]"
            >
              <span>
                {index + 1 < exercises.length ? 'Next Exercise' : 'Finish'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
