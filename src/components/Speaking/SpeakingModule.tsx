import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Mic,
  MicOff,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import {
  buildSpeakingPrompts,
  toSpokenText,
} from '../../data/patterns/patternCatalog';
import { audioService } from '../../services/audioService/audioService';
import { LessonNode } from '../../types/curriculum';
import { VocabularyIllustration } from '../Vocabulary/VocabularyIllustration';

interface SpeakingModuleProps {
  lesson: LessonNode;
  practicedIds: string[];
  onMarkPracticed: (promptId: string) => void;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

const CONTRACTION_EXPANSIONS: [RegExp, string][] = [
  [/\bi['’]m\b/g, 'i am'],
  [/\bhe['’]s\b/g, 'he is'],
  [/\bshe['’]s\b/g, 'she is'],
  [/\bit['’]s\b/g, 'it is'],
  [/\bwe['’]re\b/g, 'we are'],
  [/\bthey['’]re\b/g, 'they are'],
  [/\bwhat['’]s\b/g, 'what is'],
  [/\bwhere['’]s\b/g, 'where is'],
  [/\bthere['’]s\b/g, 'there is'],
  [/\blet['’]s\b/g, 'let us'],
  [/\bisn['’]t\b/g, 'is not'],
  [/\baren['’]t\b/g, 'are not'],
  [/\bdon['’]t\b/g, 'do not'],
  [/\bdoesn['’]t\b/g, 'does not'],
  [/\bo['’]clock\b/g, 'o clock'],
  [/\bgood-?bye\b/g, 'goodbye'],
  [/\bp\.e\.?\b/g, 'pe'],
];

function stripPhonicsPrefix(text: string): string {
  return text.replace(/^[a-z]{1,2}\s*[-–—]\s*/i, '');
}

function normalizeWords(text: string): string[] {
  let normalized = stripPhonicsPrefix(text.trim()).toLowerCase();
  for (const [pattern, replacement] of CONTRACTION_EXPANSIONS) {
    normalized = normalized.replace(pattern, replacement);
  }
  return normalized
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function longestCommonSubsequenceLength(a: string[], b: string[]): number {
  const m = a.length;
  const n = b.length;
  if (m === 0 || n === 0) return 0;
  const dp: number[] = Array(n + 1).fill(0);
  for (let i = 1; i <= m; i += 1) {
    let prev = 0;
    for (let j = 1; j <= n; j += 1) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev + 1;
      } else {
        dp[j] = Math.max(dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

function computeSimilarity(expected: string, spoken: string): number {
  const expWords = normalizeWords(expected);
  const spkWords = normalizeWords(spoken);
  if (expWords.length === 0 || spkWords.length === 0) return 0;
  const lcs = longestCommonSubsequenceLength(expWords, spkWords);
  return lcs / expWords.length;
}

export const SpeakingModule: React.FC<SpeakingModuleProps> = ({
  lesson,
  practicedIds,
  onMarkPracticed,
}) => {
  const prompts = useMemo(() => buildSpeakingPrompts(lesson), [lesson]);
  const [promptIndex, setPromptIndex] = useState<number>(0);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [feedback, setFeedback] = useState<{
    status: 'good' | 'retry' | 'info';
    message: string;
  } | null>(null);
  const [showSample, setShowSample] = useState<boolean>(false);
  const [engagedPromptIds, setEngagedPromptIds] = useState<Record<string, boolean>>({});

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const hasSpeechRecognition = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const stopMic = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore stop errors
    }
    recognitionRef.current = null;
    setIsListening(false);
  };

  useEffect(() => {
    audioService.stopAll();
    stopMic();
    setPromptIndex(0);
    setTranscript('');
    setFeedback(null);
    setShowSample(false);
    setEngagedPromptIds({});
  }, [lesson.id]);

  useEffect(() => {
    return () => {
      stopMic();
      audioService.stopAll();
    };
  }, []);

  const current = prompts[promptIndex] || prompts[0];
  if (!current) {
    return (
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-600">
        No speaking prompts available for this lesson.
      </div>
    );
  }

  const practicedCount = prompts.filter((p) =>
    practicedIds.includes(p.id)
  ).length;
  const isCurrentPracticed = practicedIds.includes(current.id);

  const handleStartMic = () => {
    if (isListening) {
      stopMic();
      return;
    }

    if (!hasSpeechRecognition) {
      return;
    }

    audioService.stopAll();
    setTranscript('');
    setFeedback(null);
    setEngagedPromptIds((prev) => ({ ...prev, [current.id]: true }));

    try {
      const w = window as unknown as {
        SpeechRecognition?: new () => BrowserSpeechRecognition;
        webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
      };
      const RecognitionCtor = w.SpeechRecognition || w.webkitSpeechRecognition;
      if (!RecognitionCtor) {
        setFeedback({
          status: 'info',
          message:
            'Speech recognition is unavailable in this browser. Listen to the model, say it aloud, and tap "I Said It!".',
        });
        return;
      }

      const recognition = new RecognitionCtor();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const spoken = event.results?.[0]?.[0]?.transcript || '';
        setTranscript(spoken);
        const sim = computeSimilarity(current.targetText, spoken);
        if (sim >= 0.6) {
          onMarkPracticed(current.id);
          setFeedback({
            status: 'good',
            message: 'We heard your sentence clearly in the right order! Marked as practiced.',
          });
        } else {
          setFeedback({
            status: 'retry',
            message:
              'Good try! Check the word order, listen to the model again, or tap "I Said It!" after practicing aloud.',
          });
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        recognitionRef.current = null;
        if (
          event.error === 'not-allowed' ||
          event.error === 'service-not-allowed'
        ) {
          setFeedback({
            status: 'info',
            message:
              'Microphone permission was denied. Allow mic access in your browser, or say it aloud and tap "I Said It!".',
          });
        } else if (event.error === 'no-speech') {
          setFeedback({
            status: 'retry',
            message:
              'No speech was detected. Speak near your microphone and try again.',
          });
        } else if (event.error === 'audio-capture') {
          setFeedback({
            status: 'info',
            message:
              'No microphone was found. Say the sentence aloud and tap "I Said It!".',
          });
        } else {
          setFeedback({
            status: 'info',
            message:
              'Voice check could not complete here. Say the sentence aloud and tap "I Said It!".',
          });
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      recognitionRef.current = null;
      setFeedback({
        status: 'info',
        message:
          'Microphone unavailable. Say the sentence aloud and tap "I Said It!".',
      });
    }
  };

  const markCurrentEngaged = () => {
    setEngagedPromptIds((prev) => ({ ...prev, [current.id]: true }));
  };

  const handleSelfCheck = () => {
    if (isCurrentPracticed) return;
    if (!engagedPromptIds[current.id]) {
      setFeedback({
        status: 'info',
        message: hasSpeechRecognition
          ? 'Listen to the model (Hear Model / Slow) or try Tap & Speak first, then tap "I Said It!".'
          : 'Listen to the model (Hear Model / Slow) first, say it aloud, then tap "I Said It!".',
      });
      return;
    }
    onMarkPracticed(current.id);
    setFeedback({
      status: 'good',
      message: 'Great job practicing aloud! Prompt marked complete.',
    });
  };

  const goToPrompt = (nextIdx: number) => {
    audioService.stopAll();
    stopMic();
    setPromptIndex(nextIdx);
    setTranscript('');
    setFeedback(null);
    setShowSample(false);
  };

  return (
    <div className="space-y-5">
      {/* Top Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold tabular-nums">
        <span className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700">
          Prompt {promptIndex + 1} of {prompts.length}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ${
            practicedCount === prompts.length
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-[#D91B2B] border border-rose-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>
            Practiced {practicedCount}/{prompts.length}
          </span>
        </span>
      </div>

      {/* Main Speaking Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#D91B2B]">
            {current.modeLabel}
          </span>
          {isCurrentPracticed && (
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Practiced
            </span>
          )}
        </div>

        <div className="rounded-xl bg-[#FFFDF8] border border-slate-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
          {current.visualItem && (
            <div className="shrink-0">
              <VocabularyIllustration item={current.visualItem} size="md" />
            </div>
          )}

          <div className="flex-1 text-center sm:text-left space-y-3">
            {current.cue && (
              <p className="text-sm sm:text-base font-semibold text-slate-600">
                {current.cue}
              </p>
            )}

            {current.partnerQuestion && (
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  onClick={() => {
                    markCurrentEngaged();
                    audioService.play({
                      text: toSpokenText(current.partnerQuestion || ''),
                      rate: 0.92,
                    });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-800 text-xs sm:text-sm font-bold min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#D91B2B] shrink-0" />
                  <span>Hear Partner: "{current.partnerQuestion}"</span>
                </button>
              </div>
            )}

            {current.mode === 'picture' && !showSample ? (
              <div className="space-y-3">
                <p className="font-display text-lg sm:text-xl font-extrabold text-slate-800">
                  Say a sentence about this picture!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    markCurrentEngaged();
                    setShowSample(true);
                    audioService.play({
                      text: toSpokenText(current.targetText),
                      rate: 0.92,
                    });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs sm:text-sm font-bold text-[#D91B2B] min-h-[44px]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Show & Hear Sample Answer</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                  {current.targetText}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      markCurrentEngaged();
                      audioService.play({
                        text: toSpokenText(current.targetText),
                        rate: 0.92,
                      });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[#D91B2B] text-xs sm:text-sm font-bold min-h-[44px]"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Hear Model</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      markCurrentEngaged();
                      audioService.play({
                        text: toSpokenText(current.targetText),
                        rate: 0.65,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs sm:text-sm font-bold min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Slow</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Microphone (only when browser SpeechRecognition exists) & Self-Practice Completion */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            {hasSpeechRecognition && (
              <button
                type="button"
                onClick={handleStartMic}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-bold shadow-xs transition-all min-h-[48px] ${
                  isListening
                    ? 'bg-slate-900 text-white'
                    : 'bg-[#D91B2B] hover:bg-[#B91422] text-white'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-4 h-4" />
                    <span>Listening... Tap to Stop</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" />
                    <span>Tap & Speak</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleSelfCheck}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-bold min-h-[48px] transition-colors ${
                isCurrentPracticed
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : hasSpeechRecognition
                  ? 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800'
                  : 'bg-[#D91B2B] hover:bg-[#B91422] text-white shadow-xs'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 ${
                  isCurrentPracticed
                    ? 'text-white'
                    : hasSpeechRecognition
                    ? 'text-emerald-600'
                    : 'text-white'
                }`}
              />
              <span>{isCurrentPracticed ? 'Practiced!' : 'I Said It!'}</span>
            </button>
          </div>

          {!hasSpeechRecognition && (
            <p className="text-center text-xs sm:text-sm font-medium text-slate-500">
              Speech recognition is not supported in this browser. Listen to the model, say the sentence aloud, and tap "I Said It!" when you finish.
            </p>
          )}
        </div>

        {/* Transcript & Feedback */}
        {transcript && (
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-center text-sm text-slate-700">
            <span className="font-bold text-slate-500">Voice check heard: </span>
            <span className="font-extrabold text-slate-900">"{transcript}"</span>
          </div>
        )}

        {feedback && (
          <div
            className={`rounded-xl px-4 py-3 text-center text-sm font-bold border ${
              feedback.status === 'good'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : feedback.status === 'retry'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            {feedback.message}
          </div>
        )}
      </div>

      {/* Within-Activity Prompt Navigation */}
      <div className="flex items-center justify-center gap-3.5">
        <button
          type="button"
          disabled={promptIndex === 0}
          onClick={() => goToPrompt(Math.max(0, promptIndex - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-bold disabled:opacity-40 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Prompt</span>
        </button>

        <button
          type="button"
          onClick={() =>
            goToPrompt(promptIndex + 1 < prompts.length ? promptIndex + 1 : 0)
          }
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-[#D91B2B] text-slate-800 text-xs sm:text-sm font-bold min-h-[44px]"
        >
          <span>
            {promptIndex + 1 < prompts.length ? 'Next Prompt' : 'First Prompt'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

