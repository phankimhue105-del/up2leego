import { LessonNode, VocabularyItem } from '../../types/curriculum';
import { getLessonVocabulary } from '../vocabulary/vocabularyCatalog';

export interface PatternSegment {
  text: string;
  highlight?: 'grammar' | 'vocab';
}

export interface PatternLine {
  id: string;
  role: 'question' | 'answer' | 'statement' | 'speakerA' | 'speakerB';
  speakerLabel?: string;
  segments: PatternSegment[];
  fullText: string;
}

export interface InteractiveVariant {
  id: string;
  label: string;
  buildSentence: (word: string) => {
    question?: string;
    answer: string;
  };
}

export interface LessonPatternData {
  lessonId: string;
  grammarFocus: string;
  patternHint: string;
  lines: PatternLine[];
  variants?: InteractiveVariant[];
}

function pluralizeFruit(word: string): string {
  if (word === 'peach') return 'peaches';
  if (word.endsWith('s')) return word;
  return `${word}s`;
}

function withArticle(word: string): string {
  const lower = word.toLowerCase();
  if (['apple', 'orange'].includes(lower)) return `an ${word}`;
  return `a ${word}`;
}

const VERB_ING_MAP: Record<string, string> = {
  read: 'reading',
  write: 'writing',
  draw: 'drawing',
  talk: 'talking',
  sing: 'singing',
  dance: 'dancing',
  eat: 'eating',
  drink: 'drinking',
  sleep: 'sleeping',
  play: 'playing',
  'play the guitar': 'playing the guitar',
  'listen to music': 'listening to music',
  'watch TV': 'watching TV',
  'do homework': 'doing homework',
};

const ROUTINE_3RD_PERSON_MAP: Record<string, string> = {
  'wake up': 'wakes up',
  'go to school': 'goes to school',
  'come home': 'comes home',
  'go to bed': 'goes to bed',
};

function toIng(verb: string): string {
  return VERB_ING_MAP[verb] || `${verb}ing`;
}

function expandVocabTokens(vocabWords: string[]): string[] {
  const expanded = new Set<string>();
  for (const w of vocabWords) {
    if (w.length < 2) continue;
    expanded.add(w);
    if (!w.includes(' ') || ['police officer', 'bus driver', 'soccer player'].includes(w)) {
      if (w.endsWith('ch') || w.endsWith('sh') || w.endsWith('x') || w.endsWith('s')) {
        expanded.add(`${w}es`);
      } else if (!w.endsWith('s') && !['P.E.', 'TV'].includes(w)) {
        expanded.add(`${w}s`);
      }
    }
    if (VERB_ING_MAP[w]) {
      expanded.add(VERB_ING_MAP[w]);
    }
    if (ROUTINE_3RD_PERSON_MAP[w]) {
      expanded.add(ROUTINE_3RD_PERSON_MAP[w]);
    }
  }
  return Array.from(expanded);
}

/**
 * Converts textbook slash/dash notation (e.g., "He's/She's a doctor.", "829-3071")
 * into natural spoken English for TTS while keeping textbook notation on screen.
 */
export function toSpokenText(text: string): string {
  return text
    .replace(/(\d{3})-(\d{4})/g, (_, a: string, b: string) => {
      return `${a.split('').join(' ')}, ${b.split('').join(' ')}`;
    })
    .replace(/0–100/g, 'zero to one hundred')
    .replace(/\bHe's\/She's\b/g, "He's, or she's")
    .replace(/\bhe's\/she's\b/g, "he's, or she's")
    .replace(/\bWe're\/They're\b/g, "We're, or they're")
    .replace(/\bWe\/They\b/g, 'We, or they')
    .replace(/\bI\/We\b/g, 'I, or we')
    .replace(/\bHis\/Her\b/g, 'His, or her')
    .replace(/\bhis\/her\b/g, 'his, or her')
    .replace(/\bhe\/she\b/g, 'he, or she')
    .replace(/\bHe\/She\b/g, 'He, or she')
    .replace(/\bhave\/don't have\b/g, "have, or don't have")
    .replace(/\bwants\/doesn't want\b/g, "wants, or doesn't want")
    .replace(/\s*·\s*/g, '. ')
    .replace(/\s*—\s*/g, ', ');
}

const GRAMMAR_TOKENS = [
  "I'm not",
  "I'm wearing",
  "I'm",
  "It's",
  "He's wearing",
  "She's wearing",
  "He's from",
  "She's from",
  "He's",
  "She's",
  "He isn't",
  "She isn't",
  "he/she isn't",
  "He can",
  "She can",
  "He wants",
  "She wants",
  "He doesn't want",
  "She doesn't want",
  "He has",
  "She has",
  "He doesn't have",
  "She doesn't have",
  "I want",
  "I don't want",
  "I have",
  "I don't have",
  "We're wearing",
  "They're",
  "They aren't",
  "We aren't",
  "We're",
  "We/They aren't",
  'Are you',
  'Is he/she',
  'Is he wearing',
  'Is she wearing',
  'Is he',
  'Is she',
  'Are they',
  'What day is it',
  'What can he',
  'What can she',
  'What can',
  "Where's he from",
  "Where's she from",
  "Where's the",
  "Where's",
  'What do you want',
  'What does he want',
  'What does she want',
  'What does he/she want',
  'Do you have',
  'Does he have',
  'Does she have',
  'Does he/she have',
  'Do you like',
  "What's he wearing",
  "What's she wearing",
  "What's he/she wearing",
  'What are you wearing',
  'What are you doing',
  "What's he doing",
  "What's she doing",
  "What's he/she doing",
  'What are we doing',
  'What are they doing',
  'What are we/they doing',
  "There's one",
  "There's",
  "There aren't any",
  'There are two',
  'There are',
  'Is there',
  'Are there two',
  'Are there',
  'How many',
  'What time is it',
  'When do you',
  'When does he',
  'When does she',
  'When does he/she',
  "What's his favorite",
  "What's her favorite",
  "What's his/her favorite",
  'His favorite subject is',
  'Her favorite subject is',
  'His/Her favorite',
  'goes to',
  "Where's he/she from",
  "don't want",
  "doesn't want",
  "don't have",
  "doesn't have",
  'Yes, I am.',
  "No, I'm not.",
  'Yes, he is.',
  "No, he isn't.",
  'Yes, she is.',
  "No, she isn't.",
  'Yes, he/she is.',
  "No, he/she isn't.",
  'Yes, they are.',
  "No, they aren't.",
  'Yes, I do.',
  "No, I don't.",
  'Yes, he does.',
  "No, he doesn't.",
  'Yes, she does.',
  "No, she doesn't.",
  'Yes, he/she does.',
  "No, he/she doesn't.",
  'Yes, there is.',
  "No, there isn't.",
  'Yes, there are.',
  "No, there aren't.",
];

export function highlightSentence(
  sentence: string,
  vocabWords: string[]
): PatternSegment[] {
  const expandedVocab = expandVocabTokens(vocabWords);
  const tokens = [
    ...GRAMMAR_TOKENS.map((t) => ({ text: t, type: 'grammar' as const })),
    ...expandedVocab.map((w) => ({ text: w, type: 'vocab' as const })),
  ].sort((a, b) => b.text.length - a.text.length);

  const segments: PatternSegment[] = [];
  let cursor = 0;

  while (cursor < sentence.length) {
    let matched: { text: string; type: 'grammar' | 'vocab' } | null = null;
    for (const token of tokens) {
      const slice = sentence.slice(cursor, cursor + token.text.length);
      if (slice.toLowerCase() === token.text.toLowerCase()) {
        const before = cursor === 0 ? ' ' : sentence[cursor - 1];
        const after =
          cursor + token.text.length >= sentence.length
            ? ' '
            : sentence[cursor + token.text.length];
        const isBoundaryBefore = /[\s/'",?!.-]/.test(before);
        const isBoundaryAfter = /[\s/'",?!.-]/.test(after);
        if (isBoundaryBefore && isBoundaryAfter) {
          matched = { text: slice, type: token.type };
          break;
        }
      }
    }

    if (matched) {
      segments.push({ text: matched.text, highlight: matched.type });
      cursor += matched.text.length;
    } else {
      const last = segments[segments.length - 1];
      if (last && !last.highlight) {
        last.text += sentence[cursor];
      } else {
        segments.push({ text: sentence[cursor] });
      }
      cursor += 1;
    }
  }

  return segments;
}

const LESSON_PATTERN_CONFIG: Record<
  string,
  {
    grammarFocus: string;
    patternHint: string;
    variants?: InteractiveVariant[];
  }
> = {
  'welcome-days': {
    grammarFocus: "What day is it today? · It's [day].",
    patternHint: 'Ask about the day of the week and answer with It’s + day.',
    variants: [
      {
        id: 'ask',
        label: 'Ask & Answer',
        buildSentence: (w) => ({
          question: 'What day is it today?',
          answer: `It's ${w}.`,
        }),
      },
    ],
  },
  'welcome-verbs': {
    grammarFocus: 'Classroom Verbs & Expressions',
    patternHint: 'Use clear classroom action commands politely.',
    variants: [
      {
        id: 'cmd',
        label: 'Classroom Action',
        buildSentence: (w) => {
          const map: Record<string, string> = {
            come: 'Come to the board.',
            open: 'Open your book.',
            write: 'Write on the board.',
            close: 'Close your book.',
            read: 'Read your book.',
            spell: 'Spell the word.',
          };
          return { answer: map[w] || `${w}.` };
        },
      },
    ],
  },
  'u1-l1': {
    grammarFocus: "I'm [feeling]. / I'm not [feeling]. · Are you [feeling]?",
    patternHint: "Use I'm for yes, I'm not for no, and Are you...? to ask a friend.",
    variants: [
      {
        id: 'aff',
        label: "I'm...",
        buildSentence: (w) => ({ answer: `I'm ${w}.` }),
      },
      {
        id: 'neg',
        label: "I'm not...",
        buildSentence: (w) => ({ answer: `I'm not ${w}.` }),
      },
      {
        id: 'q-yes',
        label: 'Are you...? (Yes)',
        buildSentence: (w) => ({
          question: `Are you ${w}?`,
          answer: 'Yes, I am.',
        }),
      },
      {
        id: 'q-no',
        label: 'Are you...? (No)',
        buildSentence: (w) => ({
          question: `Are you ${w}?`,
          answer: "No, I'm not.",
        }),
      },
    ],
  },
  'u1-l2': {
    grammarFocus: "He's / She's [feeling]. · Is he / she [feeling]?",
    patternHint: "Use He's for a boy, She's for a girl, and Is he/she...? to ask.",
    variants: [
      {
        id: 'he',
        label: "He's...",
        buildSentence: (w) => ({ answer: `He's ${w}.` }),
      },
      {
        id: 'she',
        label: "She's...",
        buildSentence: (w) => ({ answer: `She's ${w}.` }),
      },
      {
        id: 'q-he',
        label: 'Is he...? (Yes)',
        buildSentence: (w) => ({
          question: `Is he ${w}?`,
          answer: 'Yes, he is.',
        }),
      },
      {
        id: 'q-she',
        label: 'Is she...? (No)',
        buildSentence: (w) => ({
          question: `Is she ${w}?`,
          answer: "No, she isn't.",
        }),
      },
    ],
  },
  'u1-l4': {
    grammarFocus: 'What can he/she [sense]? · He/She can [sense]...',
    patternHint: 'Ask about the five senses using What can he/she + verb?',
    variants: [
      {
        id: 'he',
        label: 'He can...',
        buildSentence: (w) => {
          const obj: Record<string, string> = {
            see: 'a bird',
            hear: 'music',
            smell: 'a flower',
            taste: 'an apple',
            touch: 'a cat',
          };
          return {
            question: `What can he ${w}?`,
            answer: `He can ${w} ${obj[w] || 'it'}.`,
          };
        },
      },
      {
        id: 'she',
        label: 'She can...',
        buildSentence: (w) => {
          const obj: Record<string, string> = {
            see: 'a bird',
            hear: 'music',
            smell: 'a flower',
            taste: 'an apple',
            touch: 'a cat',
          };
          return {
            question: `What can she ${w}?`,
            answer: `She can ${w} ${obj[w] || 'it'}.`,
          };
        },
      },
    ],
  },
  'u2-l1': {
    grammarFocus: "He's/She's a [job]. · Is he/she a [job]?",
    patternHint: "Use a before singular jobs (He's a doctor / She isn't a nurse).",
    variants: [
      {
        id: 'he',
        label: "He's a...",
        buildSentence: (w) => ({ answer: `He's ${withArticle(w)}.` }),
      },
      {
        id: 'she',
        label: "She's a...",
        buildSentence: (w) => ({ answer: `She's ${withArticle(w)}.` }),
      },
      {
        id: 'q-yes',
        label: 'Is she a...? (Yes)',
        buildSentence: (w) => ({
          question: `Is she ${withArticle(w)}?`,
          answer: 'Yes, she is.',
        }),
      },
      {
        id: 'neg',
        label: 'Is he a...? (No)',
        buildSentence: (w) => ({
          question: `Is he ${withArticle(w)}?`,
          answer: `No, he isn't.`,
        }),
      },
    ],
  },
  'u2-l2': {
    grammarFocus: "They're [jobs]. · Are they [jobs]?",
    patternHint: "Use They're and plural job names (-s) when talking about 2+ people.",
    variants: [
      {
        id: 'they',
        label: "They're...",
        buildSentence: (w) => ({ answer: `They're ${w}s.` }),
      },
      {
        id: 'neg',
        label: "They aren't...",
        buildSentence: (w) => ({ answer: `They aren't ${w}s.` }),
      },
      {
        id: 'q-yes',
        label: 'Are they...?',
        buildSentence: (w) => ({
          question: `Are they ${w}s?`,
          answer: 'Yes, they are.',
        }),
      },
    ],
  },
  'u2-l4': {
    grammarFocus: "Where's the [person]? · He's/She's at [place].",
    patternHint: 'Ask about locations using Where’s and answer with at the + place.',
    variants: [
      {
        id: 'loc',
        label: 'Ask Location',
        buildSentence: (w) => {
          const personMap: Record<string, { role: string; pron: string; prep: string }> = {
            hospital: { role: 'doctor', pron: "He's", prep: 'at the hospital' },
            school: { role: 'teacher', pron: "She's", prep: 'at school' },
            home: { role: 'student', pron: "He's", prep: 'at home' },
            restaurant: { role: 'cook', pron: "She's", prep: 'at the restaurant' },
          };
          const info = personMap[w] || {
            role: 'doctor',
            pron: "He's",
            prep: `at the ${w}`,
          };
          return {
            question: `Where's the ${info.role}?`,
            answer: `${info.pron} ${info.prep}.`,
          };
        },
      },
    ],
  },
  'u3-l1': {
    grammarFocus: 'I want / don’t want [food]. · He/She wants / doesn’t want [food].',
    patternHint: 'Add -s to want (wants) and use does/doesn’t for he or she.',
    variants: [
      {
        id: 'i-want',
        label: 'I want...',
        buildSentence: (w) => ({
          question: 'What do you want?',
          answer: `I want ${w}.`,
        }),
      },
      {
        id: 'i-dont',
        label: "I don't want...",
        buildSentence: (w) => ({ answer: `I don't want ${w}.` }),
      },
      {
        id: 'she-wants',
        label: 'She wants...',
        buildSentence: (w) => ({
          question: 'What does she want?',
          answer: `She wants ${w}.`,
        }),
      },
      {
        id: 'he-doesnt',
        label: "He doesn't want...",
        buildSentence: (w) => ({ answer: `He doesn't want ${w}.` }),
      },
    ],
  },
  'u3-l2': {
    grammarFocus: 'I have [fruit]. · He/She has [fruit]. · Do/Does ... have?',
    patternHint: 'Use have with I/you, has with he/she, and plural fruit names.',
    variants: [
      {
        id: 'i-have',
        label: 'I have...',
        buildSentence: (w) => ({
          question: `Do you have ${pluralizeFruit(w)}?`,
          answer: `Yes, I do. I have ${pluralizeFruit(w)}.`,
        }),
      },
      {
        id: 'i-dont',
        label: "I don't have...",
        buildSentence: (w) => ({
          question: `Do you have ${pluralizeFruit(w)}?`,
          answer: `No, I don't. I don't have ${pluralizeFruit(w)}.`,
        }),
      },
      {
        id: 'he-has',
        label: 'He has...',
        buildSentence: (w) => ({
          question: `Does he have ${pluralizeFruit(w)}?`,
          answer: `Yes, he does. He has ${pluralizeFruit(w)}.`,
        }),
      },
      {
        id: 'she-doesnt',
        label: "She doesn't have...",
        buildSentence: (w) => ({
          question: `Does she have ${pluralizeFruit(w)}?`,
          answer: `No, she doesn't.`,
        }),
      },
    ],
  },
  'u3-l4': {
    grammarFocus: 'Do you like [dairy]? · Yes, I do. / No, I don’t.',
    patternHint: 'Ask food preferences with Do you like + dairy food?',
    variants: [
      {
        id: 'yes',
        label: 'Yes, I do.',
        buildSentence: (w) => ({
          question: `Do you like ${w}?`,
          answer: 'Yes, I do.',
        }),
      },
      {
        id: 'no',
        label: "No, I don't.",
        buildSentence: (w) => ({
          question: `Do you like ${w}?`,
          answer: "No, I don't.",
        }),
      },
    ],
  },
  'u4-l1': {
    grammarFocus: "What's he/she wearing? · He's/She's wearing...",
    patternHint: "Use a/an for singular clothes (a shirt) and no 'a' for plural (pants, socks, shoes).",
    variants: [
      {
        id: 'he',
        label: "He's wearing...",
        buildSentence: (w) => {
          const isPlural = ['pants', 'socks', 'shoes'].includes(w);
          return {
            question: "What's he wearing?",
            answer: isPlural ? `He's wearing ${w}.` : `He's wearing a ${w}.`,
          };
        },
      },
      {
        id: 'she',
        label: "She's wearing...",
        buildSentence: (w) => {
          const isPlural = ['pants', 'socks', 'shoes'].includes(w);
          return {
            question: "What's she wearing?",
            answer: isPlural ? `She's wearing ${w}.` : `She's wearing a ${w}.`,
          };
        },
      },
    ],
  },
  'u4-l2': {
    grammarFocus: "What are you wearing? · I'm wearing... / We're wearing...",
    patternHint: "Use I'm wearing for 1 person and We're wearing for 2+ people.",
    variants: [
      {
        id: 'im',
        label: "I'm wearing...",
        buildSentence: (w) => {
          const isPlural = ['shorts', 'sneakers'].includes(w);
          return {
            question: 'What are you wearing?',
            answer: isPlural ? `I'm wearing ${w}.` : `I'm wearing a ${w}.`,
          };
        },
      },
      {
        id: 'were',
        label: "We're wearing...",
        buildSentence: (w) => {
          const pluralWord = w.endsWith('s') ? w : `${w}s`;
          return {
            question: 'What are you wearing?',
            answer: `We're wearing ${pluralWord}.`,
          };
        },
      },
    ],
  },
  'u4-l4': {
    grammarFocus: 'Is he/she wearing a [item]? · Yes, he/she is. / No, he/she isn’t.',
    patternHint: 'Ask yes/no questions about clothing with Is he/she wearing...?',
    variants: [
      {
        id: 'yes',
        label: 'Yes, she is.',
        buildSentence: (w) => {
          const phrase = w === 'boots' ? 'boots' : `a ${w}`;
          return {
            question: `Is she wearing ${phrase}?`,
            answer: 'Yes, she is.',
          };
        },
      },
      {
        id: 'no',
        label: "No, he isn't.",
        buildSentence: (w) => {
          const phrase = w === 'boots' ? 'boots' : `a ${w}`;
          return {
            question: `Is he wearing ${phrase}?`,
            answer: "No, he isn't.",
          };
        },
      },
    ],
  },
  'u5-l1': {
    grammarFocus: "I'm / He's / She's [verb-ing]. · What are you / is he/she doing?",
    patternHint: 'Add -ing to action verbs to describe what is happening right now.',
    variants: [
      {
        id: 'im',
        label: "I'm...",
        buildSentence: (w) => ({
          question: 'What are you doing?',
          answer: `I'm ${toIng(w)}.`,
        }),
      },
      {
        id: 'she',
        label: "She's...",
        buildSentence: (w) => ({
          question: "What's she doing?",
          answer: `She's ${toIng(w)}.`,
        }),
      },
      {
        id: 'neg',
        label: "He isn't...",
        buildSentence: (w) => ({
          answer: `He isn't ${toIng(w)}.`,
        }),
      },
    ],
  },
  'u5-l2': {
    grammarFocus: "We're / They're [verb-ing]. · What are we/they doing?",
    patternHint: "Use We're/They're + verb-ing for groups.",
    variants: [
      {
        id: 'were',
        label: "We're...",
        buildSentence: (w) => ({
          question: 'What are we doing?',
          answer: `We're ${toIng(w)}.`,
        }),
      },
      {
        id: 'theyre',
        label: "They're...",
        buildSentence: (w) => ({
          question: 'What are they doing?',
          answer: `They're ${toIng(w)}.`,
        }),
      },
      {
        id: 'neg',
        label: "They aren't...",
        buildSentence: (w) => ({
          answer: `They aren't ${toIng(w)}.`,
        }),
      },
    ],
  },
  'u5-l4': {
    grammarFocus: 'Is he/she [verb-ing]? · Are they [verb-ing]?',
    patternHint: 'Start with Is for 1 person and Are for 2+ people.',
    variants: [
      {
        id: 'he',
        label: 'Is he...? (Yes)',
        buildSentence: (w) => ({
          question: `Is he ${toIng(w)}?`,
          answer: 'Yes, he is.',
        }),
      },
      {
        id: 'they',
        label: 'Are they...? (No)',
        buildSentence: (w) => ({
          question: `Are they ${toIng(w)}?`,
          answer: "No, they aren't.",
        }),
      },
    ],
  },
  'u6-l1': {
    grammarFocus: "There's a [item] next to... · Is there a [item]?",
    patternHint: "Use There's a... and Is there a...? for one household item.",
    variants: [
      {
        id: 'there-is',
        label: "There's a...",
        buildSentence: (w) => {
          const anchor = w === 'bookshelf' ? 'bed' : 'bookshelf';
          return {
            answer: `There's a ${w} next to the ${anchor}.`,
          };
        },
      },
      {
        id: 'yes',
        label: 'Is there...? (Yes)',
        buildSentence: (w) => {
          const anchor = w === 'bookshelf' ? 'bed' : 'bookshelf';
          return {
            question: `Is there a ${w} next to the ${anchor}?`,
            answer: 'Yes, there is.',
          };
        },
      },
      {
        id: 'no',
        label: 'Is there...? (No)',
        buildSentence: (w) => {
          const anchor = w === 'bed' ? 'table' : 'bed';
          return {
            question: `Is there a ${w} next to the ${anchor}?`,
            answer: "No, there isn't.",
          };
        },
      },
    ],
  },
  'u6-l2': {
    grammarFocus: "There's one... / There are two... · Are there...?",
    patternHint: "Use There's for 1 item and There are / Are there for 2 or more items.",
    variants: [
      {
        id: 'one',
        label: "There's one...",
        buildSentence: (w) => ({
          answer: `There's one bed in the ${w}.`,
        }),
      },
      {
        id: 'two-stmt',
        label: 'There are two...',
        buildSentence: (w) => ({
          answer: `There are two beds in the ${w}.`,
        }),
      },
      {
        id: 'two-yes',
        label: 'Are there...? (Yes)',
        buildSentence: (w) => ({
          question: `Are there two beds in the ${w}?`,
          answer: 'Yes, there are.',
        }),
      },
      {
        id: 'two-no',
        label: 'Are there...? (No)',
        buildSentence: (w) => ({
          question: `Are there two beds in the ${w}?`,
          answer: "No, there aren't.",
        }),
      },
    ],
  },
  'u6-l4': {
    grammarFocus: 'How many [items] are there? · There are [0–100] [items].',
    patternHint: 'Ask quantities using How many ... are there?',
    variants: [
      {
        id: 'count',
        label: 'How many...?',
        buildSentence: (w) => ({
          question: 'How many pencils are there?',
          answer:
            w === '0'
              ? "There aren't any pencils."
              : w === '1'
              ? "There's 1 pencil."
              : `There are ${w} pencils.`,
        }),
      },
    ],
  },
  'u7-l1': {
    grammarFocus: "What time is it? · It's [time].",
    patternHint: "Ask What time is it? and answer with It's + time.",
    variants: [
      {
        id: 'time',
        label: 'Tell the Time',
        buildSentence: (w) => ({
          question: 'What time is it?',
          answer: `It's ${w}.`,
        }),
      },
    ],
  },
  'u7-l2': {
    grammarFocus: 'When do you / does he/she eat [meal]? · ...at [time].',
    patternHint: 'Use at + time after meals, and eats with he/she.',
    variants: [
      {
        id: 'you',
        label: 'I / We eat...',
        buildSentence: (w) => {
          const mealTimes: Record<string, string> = {
            breakfast: "seven o'clock",
            lunch: "twelve o'clock",
            snack: "three o'clock",
            dinner: "six o'clock",
          };
          return {
            question: `When do you eat ${w}?`,
            answer: `I eat ${w} at ${mealTimes[w] || "seven o'clock"}.`,
          };
        },
      },
      {
        id: 'she',
        label: 'He / She eats...',
        buildSentence: (w) => {
          const mealTimes: Record<string, string> = {
            breakfast: "seven o'clock",
            lunch: "twelve o'clock",
            snack: "three o'clock",
            dinner: "six o'clock",
          };
          return {
            question: `When does she eat ${w}?`,
            answer: `She eats ${w} at ${mealTimes[w] || "twelve o'clock"}.`,
          };
        },
      },
    ],
  },
  'u7-l4': {
    grammarFocus: 'When does he/she [routine]? · He/She [routine-s] at [time].',
    patternHint: 'Add -s or -es to routine verbs for he/she (wakes up, goes, comes).',
    variants: [
      {
        id: 'he',
        label: 'He...',
        buildSentence: (w) => {
          const map: Record<string, { verb3: string; time: string }> = {
            'wake up': { verb3: 'wakes up', time: "seven o'clock in the morning" },
            'go to school': { verb3: 'goes to school', time: "eight o'clock" },
            'come home': { verb3: 'comes home', time: "three o'clock" },
            'go to bed': { verb3: 'goes to bed', time: "eight o'clock" },
          };
          const info = map[w] || { verb3: w, time: "seven o'clock" };
          return {
            question: `When does he ${w}?`,
            answer: `He ${info.verb3} at ${info.time}.`,
          };
        },
      },
      {
        id: 'she',
        label: 'She...',
        buildSentence: (w) => {
          const map: Record<string, { verb3: string; time: string }> = {
            'wake up': { verb3: 'wakes up', time: "seven o'clock in the morning" },
            'go to school': { verb3: 'goes to school', time: "eight o'clock" },
            'come home': { verb3: 'comes home', time: "three o'clock" },
            'go to bed': { verb3: 'goes to bed', time: "eight o'clock" },
          };
          const info = map[w] || { verb3: w, time: "seven o'clock" };
          return {
            question: `When does she ${w}?`,
            answer: `She ${info.verb3} at ${info.time}.`,
          };
        },
      },
    ],
  },
  'u8-l1': {
    grammarFocus: "What's his/her favorite subject? · His/Her favorite subject is...",
    patternHint: 'Use His for a boy and Her for a girl.',
    variants: [
      {
        id: 'his',
        label: 'His favorite...',
        buildSentence: (w) => ({
          question: "What's his favorite subject?",
          answer: w.endsWith('.')
            ? `His favorite subject is ${w}`
            : `His favorite subject is ${w}.`,
        }),
      },
      {
        id: 'her',
        label: 'Her favorite...',
        buildSentence: (w) => ({
          question: "What's her favorite subject?",
          answer: w.endsWith('.')
            ? `Her favorite subject is ${w}`
            : `Her favorite subject is ${w}.`,
        }),
      },
    ],
  },
  'u8-l2': {
    grammarFocus: 'When does he/she go to [class]? · He/She goes to [class] on [day].',
    patternHint: 'Use on + plural day (on Mondays, on Tuesdays) for weekly schedules.',
    variants: [
      {
        id: 'mon',
        label: 'On Mondays',
        buildSentence: (w) => ({
          question: `When does he go to ${w}?`,
          answer: `He goes to ${w} on Mondays.`,
        }),
      },
      {
        id: 'tue',
        label: 'On Tuesdays',
        buildSentence: (w) => ({
          question: `When does she go to ${w}?`,
          answer: `She goes to ${w} on Tuesdays.`,
        }),
      },
    ],
  },
  'u8-l4': {
    grammarFocus: "Where's he/she from? · He's/She's from [country].",
    patternHint: 'Ask about countries using Where’s he/she from?',
    variants: [
      {
        id: 'he',
        label: "He's from...",
        buildSentence: (w) => ({
          question: "Where's he from?",
          answer: `He's from ${w}.`,
        }),
      },
      {
        id: 'she',
        label: "She's from...",
        buildSentence: (w) => ({
          question: "Where's she from?",
          answer: `She's from ${w}.`,
        }),
      },
    ],
  },
  'cu1-review': {
    grammarFocus: 'Units 1–2 Review & Phonics (c, g, j, h, k, x)',
    patternHint: 'Listen to the initial or ending phonics sound, then say each review word.',
    variants: [
      {
        id: 'sound',
        label: 'Phonics Word',
        buildSentence: (w) => ({
          question: 'What is the phonics word?',
          answer: `${w.toUpperCase()[0] === 'S' || w === 'box' ? `x — ${w}` : `${w[0]} — ${w}`}`,
        }),
      },
    ],
  },
  'cu2-review': {
    grammarFocus: 'Units 3–4 Review & Phonics (bl, cl, fl, br, cr, fr)',
    patternHint: 'Practice consonant blends at the beginning of each phonics word.',
    variants: [
      {
        id: 'blend',
        label: 'Phonics Blend',
        buildSentence: (w) => ({
          question: 'Say the blend and word:',
          answer: `${w.slice(0, 2)} — ${w}`,
        }),
      },
    ],
  },
  'cu3-review': {
    grammarFocus: 'Units 5–6 Review & Phonics (sh, ch, th, wh, ph)',
    patternHint: 'Practice two-letter consonant digraphs across the Check Up 3 deck.',
    variants: [
      {
        id: 'digraph',
        label: 'Phonics Digraph',
        buildSentence: (w) => ({
          question: 'Say the digraph sound and word:',
          answer: `${w.slice(0, 2)} — ${w}`,
        }),
      },
    ],
  },
  'cu4-review': {
    grammarFocus: 'Units 7–8 Review & Phonics (ai, ay, ea, y, ie, ue, ui)',
    patternHint: 'Listen closely to long vowel combinations and repeat each word.',
    variants: [
      {
        id: 'vowel',
        label: 'Long Vowel Word',
        buildSentence: (w) => ({
          question: 'Say the phonics word:',
          answer: `${w}.`,
        }),
      },
    ],
  },
  'yle-main': {
    grammarFocus: 'Everybody Up 2 Core Patterns (Units 1–8)',
    patternHint: 'Tap any review word below to hear its target sentence from Units 1–8.',
    variants: [
      {
        id: 'review',
        label: 'Target Sentence',
        buildSentence: (w) => {
          const map: Record<string, { question?: string; answer: string }> = {
            happy: { question: 'Are you happy?', answer: "Yes, I am. I'm happy." },
            doctor: { question: 'Is she a doctor?', answer: "Yes, she is. She's a doctor." },
            spaghetti: { question: 'What do you want?', answer: 'I want spaghetti.' },
            sneakers: { question: 'What are you wearing?', answer: "I'm wearing sneakers." },
            'play the guitar': {
              question: 'Is he playing the guitar?',
              answer: 'Yes, he is.',
            },
            bookshelf: {
              question: 'Is there a bed next to the bookshelf?',
              answer: "Yes, there is. There's a bed next to the bookshelf.",
            },
            breakfast: {
              question: 'When do you eat breakfast?',
              answer: "I eat breakfast at seven o'clock.",
            },
            Brazil: { question: "Where's he from?", answer: "He's from Brazil." },
          };
          return map[w] || { answer: `${w}.` };
        },
      },
    ],
  },
};

export function getLessonPatternData(lesson: LessonNode): LessonPatternData {
  const vocabItems = getLessonVocabulary(lesson);
  const vocabWords = vocabItems.map((v) => v.word);
  const config = LESSON_PATTERN_CONFIG[lesson.id];

  // Story lessons (Lesson 3 of Units 1-8)
  if (lesson.kind === 'story' && lesson.conversation) {
    const lines: PatternLine[] = lesson.conversation.map((line, index) => ({
      id: `${lesson.id}-conv-${index}`,
      role: index % 2 === 0 ? 'speakerA' : 'speakerB',
      speakerLabel: index % 2 === 0 ? 'Speaker A' : 'Speaker B',
      segments: highlightSentence(line, vocabWords),
      fullText: line,
    }));

    return {
      lessonId: lesson.id,
      grammarFocus: `Story: ${lesson.storyTitle} · Value: ${lesson.functionalLanguage || ''}`,
      patternHint: 'Listen to the conversation in order, then practice replying.',
      lines,
    };
  }

  // Standard, Welcome, Check Up, YLE
  const rawLines = lesson.targetPatterns;
  const lines: PatternLine[] = rawLines.map((text, index) => {
    const isQuestion = text.includes('?');
    const isAnswer =
      text.startsWith('Yes,') ||
      text.startsWith('No,') ||
      (index > 0 && rawLines[index - 1]?.includes('?'));
    return {
      id: `${lesson.id}-pat-${index}`,
      role: isQuestion ? 'question' : isAnswer ? 'answer' : 'statement',
      segments: highlightSentence(text, vocabWords),
      fullText: text,
    };
  });

  return {
    lessonId: lesson.id,
    grammarFocus:
      config?.grammarFocus ||
      lesson.targetPatterns[0] ||
      lesson.title,
    patternHint:
      config?.patternHint ||
      'Listen to each model pattern and tap any word below to try it in a sentence.',
    lines,
    variants: config?.variants,
  };
}

export function getRequiredPatternCount(lesson: LessonNode): number {
  const data = getLessonPatternData(lesson);
  if (data.lines.length === 0) return 0;
  if (lesson.kind === 'story') return data.lines.length;
  return Math.min(data.lines.length, 3);
}

export interface SpeakingPrompt {
  id: string;
  mode: 'repeat' | 'substitution' | 'picture' | 'qa';
  modeLabel: string;
  cue?: string;
  targetText: string;
  partnerQuestion?: string;
  visualItem?: VocabularyItem;
}

export function buildSpeakingPrompts(lesson: LessonNode): SpeakingPrompt[] {
  const vocab = getLessonVocabulary(lesson);
  const patterns = getLessonPatternData(lesson);
  const prompts: SpeakingPrompt[] = [];

  if (lesson.kind === 'story' && lesson.conversation) {
    lesson.conversation.forEach((line, idx) => {
      const prevLine = idx > 0 ? lesson.conversation?.[idx - 1] : undefined;
      prompts.push({
        id: `${lesson.id}-spk-story-${idx}`,
        mode: idx % 2 === 1 ? 'qa' : 'repeat',
        modeLabel: idx % 2 === 1 ? 'Short Dialogue Practice' : 'Listen & Repeat',
        cue:
          idx % 2 === 1 && prevLine
            ? `Your partner says: "${prevLine}"`
            : `Story: ${lesson.storyTitle}`,
        partnerQuestion: idx % 2 === 1 ? prevLine : undefined,
        targetText: line,
        visualItem: vocab[idx] || vocab[0],
      });
    });
    return prompts;
  }

  if (lesson.kind === 'checkup') {
    if (vocab[0]) {
      prompts.push({
        id: `${lesson.id}-spk-rep-1`,
        mode: 'repeat',
        modeLabel: 'Listen & Repeat (Phonics)',
        cue: 'Listen carefully and say the phonics sound and word aloud.',
        targetText: vocab[0].example,
        visualItem: vocab[0],
      });
    }
    if (vocab[2]) {
      prompts.push({
        id: `${lesson.id}-spk-sub-1`,
        mode: 'substitution',
        modeLabel: 'Vocabulary Substitution',
        cue: `Say this phonics word aloud: ${vocab[2].word}.`,
        targetText: vocab[2].example,
        visualItem: vocab[2],
      });
    }
    if (vocab[4]) {
      prompts.push({
        id: `${lesson.id}-spk-pic-1`,
        mode: 'picture',
        modeLabel: 'Sentence Production',
        cue: 'Look at the picture and say the word aloud!',
        targetText: vocab[4].word,
        visualItem: vocab[4],
      });
    }
    if (vocab[vocab.length - 1]) {
      const lastItem = vocab[vocab.length - 1];
      prompts.push({
        id: `${lesson.id}-spk-qa`,
        mode: 'qa',
        modeLabel: 'Question & Answer',
        cue: 'Listen to the question, then say the phonics word aloud:',
        partnerQuestion: 'What is the phonics word?',
        targetText: lastItem.word,
        visualItem: lastItem,
      });
    }
    return prompts.slice(0, 4);
  }

  const firstVariant = patterns.variants?.[0];
  const primaryBuilt =
    firstVariant && vocab[0] ? firstVariant.buildSentence(vocab[0].word) : null;

  const repeatText =
    primaryBuilt?.answer ||
    (patterns.lines[0] && !patterns.lines[0].fullText.includes('/')
      ? patterns.lines[0].fullText
      : vocab[0]?.example);

  if (repeatText) {
    prompts.push({
      id: `${lesson.id}-spk-rep-1`,
      mode: 'repeat',
      modeLabel: 'Listen & Repeat',
      cue: 'Listen carefully and say the sentence aloud.',
      targetText: repeatText,
      visualItem: vocab[0],
    });
  }

  if (vocab[1]) {
    const subBuilt = firstVariant
      ? firstVariant.buildSentence(vocab[1].word)
      : null;
    prompts.push({
      id: `${lesson.id}-spk-sub-1`,
      mode: 'substitution',
      modeLabel: 'Vocabulary Substitution',
      cue: `Swap in "${vocab[1].word}" to say a new sentence:`,
      targetText: subBuilt?.answer || vocab[1].example,
      visualItem: vocab[1],
    });
  }

  const picWord = vocab[2] || vocab[0];
  if (picWord) {
    prompts.push({
      id: `${lesson.id}-spk-pic-1`,
      mode: 'picture',
      modeLabel: 'Sentence Production',
      cue: `Look at the picture (${picWord.word}) and make your own sentence!`,
      targetText: picWord.example,
      visualItem: picWord,
    });
  }

  const qaVariant = patterns.variants?.find(
    (v) => vocab[0] && Boolean(v.buildSentence(vocab[0].word).question)
  );
  const qaTargetWord = vocab[3] || vocab[1] || vocab[0];

  if (qaVariant && qaTargetWord) {
    const builtQa = qaVariant.buildSentence(qaTargetWord.word);
    if (builtQa.question) {
      prompts.push({
        id: `${lesson.id}-spk-qa`,
        mode: 'qa',
        modeLabel: 'Question & Answer',
        cue: 'Listen to the question, then answer aloud:',
        partnerQuestion: builtQa.question,
        targetText: builtQa.answer,
        visualItem: qaTargetWord,
      });
    }
  } else {
    const qIndex = patterns.lines.findIndex((l) => l.role === 'question');
    if (qIndex !== -1 && patterns.lines[qIndex + 1]) {
      prompts.push({
        id: `${lesson.id}-spk-qa`,
        mode: 'qa',
        modeLabel: 'Question & Answer',
        cue: 'Listen to the question, then answer aloud:',
        partnerQuestion: patterns.lines[qIndex].fullText,
        targetText: patterns.lines[qIndex + 1].fullText,
        visualItem: vocab[2] || vocab[0],
      });
    }
  }

  return prompts.slice(0, 4);
}
