import { LessonNode, VocabularyItem } from '../../types/curriculum';
import { getLessonVocabulary } from '../vocabulary/vocabularyCatalog';

export type PracticeExercise =
  | {
      id: string;
      type: 'listen-choose';
      instruction: string;
      audioText: string;
      correctId: string;
      options: VocabularyItem[];
    }
  | {
      id: string;
      type: 'multiple-choice';
      instruction: string;
      prompt: string;
      audioText?: string;
      isListeningTask?: boolean;
      visualItem?: VocabularyItem;
      correctOption: string;
      options: string[];
    }
  | {
      id: string;
      type: 'fill-blank';
      instruction: string;
      sentenceBefore: string;
      sentenceAfter: string;
      audioText: string;
      visualItem?: VocabularyItem;
      correctWord: string;
      wordBank: string[];
    }
  | {
      id: string;
      type: 'word-order';
      instruction: string;
      targetSentence: string;
      words: string[];
      visualItem?: VocabularyItem;
    }
  | {
      id: string;
      type: 'matching';
      instruction: string;
      pairs: { id: string; left: string; right: string; visual?: VocabularyItem }[];
    }
  | {
      id: string;
      type: 'true-false';
      instruction: string;
      statement: string;
      visualItem: VocabularyItem;
      isTrue: boolean;
    }
  | {
      id: string;
      type: 'sequence';
      instruction: string;
      items: string[];
    }
  | {
      id: string;
      type: 'clock-select';
      instruction: string;
      targetHour: number;
      targetMinute: number;
      targetLabel: string;
      options: { label: string; hour: number; minute: number }[];
    }
  | {
      id: string;
      type: 'number-count';
      instruction: string;
      itemLabel: string;
      count: number;
      answerSentence: string;
      options: number[];
    };

function pickSubset(items: VocabularyItem[], target: VocabularyItem): VocabularyItem[] {
  const others = items.filter((i) => i.id !== target.id).slice(0, 3);
  return [target, ...others].sort((a, b) => a.word.localeCompare(b.word));
}

function scrambleWords(sentence: string): string[] {
  const parts = sentence.split(' ');
  if (parts.length <= 2) return [...parts].reverse();
  // Deterministic non-identity shuffle
  const shifted = [...parts.slice(1), parts[0]];
  return shifted;
}

function shuffleOptionsDeterministic(options: string[], seed: string): string[] {
  if (options.length <= 1) return options;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  const copy = [...options].sort((a, b) => {
    const scoreA = (a.charCodeAt(0) * 13 + a.length * 7 + hash) % 97;
    const scoreB = (b.charCodeAt(0) * 13 + b.length * 7 + hash) % 97;
    return scoreA - scoreB || a.localeCompare(b);
  });
  // Ensure the first element isn't always locked when hash collides
  if (copy.every((v, idx) => v === options[idx]) && copy.length >= 2) {
    return [...copy.slice(1), copy[0]];
  }
  return copy;
}

function withIndefiniteArticle(word: string): string {
  const lower = word.toLowerCase();
  return /^[aeiou]/.test(lower) ? `an ${word}` : `a ${word}`;
}

function formatTrueFalseStatement(item: VocabularyItem): string {
  const w = item.word;
  const cat = item.category;

  if (cat.startsWith('Phonics:')) {
    return `The phonics word is "${w}".`;
  }
  if (cat === 'Days of the Week') {
    return `Today is ${w}.`;
  }
  if (cat === 'Feelings') {
    return `He or she feels ${w}.`;
  }
  if (cat === 'Jobs') {
    return `This person is ${withIndefiniteArticle(w)}.`;
  }
  if (cat === 'Places') {
    return w === 'home' ? 'This place is home.' : `This place is a ${w}.`;
  }
  if (cat === 'Food') {
    return ['eggs', 'french fries'].includes(w)
      ? `These are ${w}.`
      : `This is ${w}.`;
  }
  if (cat === 'Fruit') {
    return `This is ${withIndefiniteArticle(w)}.`;
  }
  if (cat === 'Dairy Products' || cat === 'Subjects' || cat === 'Countries') {
    if (cat === 'Subjects') return `This school subject is ${w}.`;
    if (cat === 'Countries') return `This country is ${w}.`;
    return `This is ${w}.`;
  }
  if (cat === 'Clothes') {
    return ['pants', 'socks', 'shoes', 'shorts', 'sneakers', 'boots'].includes(w)
      ? `These are ${w}.`
      : `This is ${withIndefiniteArticle(w)}.`;
  }
  if (cat === 'Things at Home') {
    return `This is ${withIndefiniteArticle(w)}.`;
  }
  if (cat === 'Rooms') {
    return `This room is the ${w}.`;
  }
  if (cat === 'Numbers 0–100') {
    return `The number is ${w}.`;
  }
  if (cat === 'Time') {
    return `The time is ${w}.`;
  }
  if (cat === 'Meals') {
    return `This meal is ${w}.`;
  }
  if (cat === 'Classes') {
    return `This activity is ${w}.`;
  }
  return `This picture shows "${w}".`;
}

const CUSTOM_EXERCISES: Record<string, PracticeExercise[]> = {
  'welcome-days': [
    {
      id: 'wd-seq',
      type: 'sequence',
      instruction: 'Put the days of the week in order from Sunday to Friday.',
      items: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    },
    {
      id: 'wd-fill',
      type: 'fill-blank',
      instruction: 'Complete the answer.',
      sentenceBefore: 'What day is it today? — ',
      sentenceAfter: ' Sunday.',
      audioText: "What day is it today? It's Sunday.",
      correctWord: "It's",
      wordBank: ["It's", "I'm", 'They'],
    },
    {
      id: 'wd-order',
      type: 'word-order',
      instruction: 'Build the question.',
      targetSentence: 'What day is it today?',
      words: ['day', 'today?', 'What', 'is', 'it'],
    },
  ],
  'welcome-verbs': [
    {
      id: 'wv-match',
      type: 'matching',
      instruction: 'Match each classroom expression to its action verb.',
      pairs: [
        { id: 'p1', left: 'Come to the board.', right: 'come' },
        { id: 'p2', left: 'Open your book.', right: 'open' },
        { id: 'p3', left: 'Write on the board.', right: 'write' },
        { id: 'p4', left: 'Close your book.', right: 'close' },
      ],
    },
    {
      id: 'wv-order',
      type: 'word-order',
      instruction: 'Put the words in order to make a classroom expression.',
      targetSentence: 'Open your book.',
      words: ['book.', 'Open', 'your'],
    },
  ],
  'u1-l1': [
    {
      id: 'u1l1-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: 'Are you happy? — Yes, ',
      sentenceAfter: '.',
      audioText: 'Are you happy? Yes, I am.',
      correctWord: 'I am',
      wordBank: ['I am', "I'm not", 'he is'],
    },
    {
      id: 'u1l1-mc',
      type: 'multiple-choice',
      instruction: 'Choose the correct negative sentence.',
      prompt: 'Are you sad? — No, ____.',
      audioText: "Are you sad? No, I'm not.",
      correctOption: "No, I'm not.",
      options: ['Yes, I am.', "No, I'm not.", 'Yes, he is.'],
    },
    {
      id: 'u1l1-order',
      type: 'word-order',
      instruction: 'Build the sentence.',
      targetSentence: "I'm not sad.",
      words: ['sad.', "I'm", 'not'],
    },
  ],
  'u1-l2': [
    {
      id: 'u1l2-fill-1',
      type: 'fill-blank',
      instruction: 'Complete the question.',
      sentenceBefore: '',
      sentenceAfter: ' he sick? — Yes, he is.',
      audioText: 'Is he sick? Yes, he is.',
      correctWord: 'Is',
      wordBank: ['Is', 'Are', 'Do'],
    },
    {
      id: 'u1l2-mc',
      type: 'multiple-choice',
      instruction: 'Choose he or she to complete the answer.',
      prompt: 'Is she tired? — No, ____.',
      audioText: "Is she tired? No, she isn't.",
      correctOption: "she isn't.",
      options: ["he isn't.", "she isn't.", 'I am.'],
    },
    {
      id: 'u1l2-order',
      type: 'word-order',
      instruction: 'Build the question.',
      targetSentence: 'Is he sick?',
      words: ['sick?', 'Is', 'he'],
    },
  ],
  'u1-l4': [
    {
      id: 'u1l4-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: 'He can ',
      sentenceAfter: ' a bird.',
      audioText: 'He can see a bird.',
      correctWord: 'see',
      wordBank: ['see', 'smell', 'taste'],
    },
    {
      id: 'u1l4-order',
      type: 'word-order',
      instruction: 'Build the question.',
      targetSentence: 'What can she see?',
      words: ['can', 'see?', 'What', 'she'],
    },
  ],
  'u2-l1': [
    {
      id: 'u2l1-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: "She's ",
      sentenceAfter: ' doctor.',
      audioText: "She's a doctor.",
      correctWord: 'a',
      wordBank: ['a', 'an', 'are'],
    },
    {
      id: 'u2l1-mc',
      type: 'multiple-choice',
      instruction: 'Choose the correct answer.',
      prompt: 'Is he a nurse? — No, ____.',
      audioText: "Is he a nurse? No, he isn't.",
      correctOption: "he isn't.",
      options: ["he isn't.", 'she is.', 'they are.'],
    },
  ],
  'u2-l2': [
    {
      id: 'u2l2-mc',
      type: 'multiple-choice',
      instruction: 'Choose singular or plural.',
      prompt: '____ police officers.',
      audioText: "They're police officers.",
      correctOption: "They're",
      options: ["He's", "She's", "They're"],
    },
    {
      id: 'u2l2-fill',
      type: 'fill-blank',
      instruction: 'Complete the question.',
      sentenceBefore: '',
      sentenceAfter: ' they firefighters? — No, they aren’t.',
      audioText: "Are they firefighters? No, they aren't.",
      correctWord: 'Are',
      wordBank: ['Is', 'Are', 'Do'],
    },
  ],
  'u2-l4': [
    {
      id: 'u2l4-match',
      type: 'matching',
      instruction: 'Match each person to the correct place.',
      pairs: [
        { id: 'm1', left: 'doctor', right: 'hospital' },
        { id: 'm2', left: 'teacher', right: 'school' },
        { id: 'm3', left: 'student', right: 'home' },
        { id: 'm4', left: 'cook', right: 'restaurant' },
      ],
    },
    {
      id: 'u2l4-order',
      type: 'word-order',
      instruction: 'Build the answer.',
      targetSentence: "He's at the hospital.",
      words: ['the', 'hospital.', "He's", 'at'],
    },
  ],
  'u3-l1': [
    {
      id: 'u3l1-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: 'She ',
      sentenceAfter: ' soup.',
      audioText: 'She wants soup.',
      correctWord: 'wants',
      wordBank: ['want', 'wants', 'have'],
    },
    {
      id: 'u3l1-mc',
      type: 'multiple-choice',
      instruction: 'Choose the correct question.',
      prompt: 'Ask your friend about food:',
      audioText: 'What do you want?',
      correctOption: 'What do you want?',
      options: ['What do you want?', 'What does you want?', 'What is you want?'],
    },
  ],
  'u3-l2': [
    {
      id: 'u3l2-count',
      type: 'number-count',
      instruction: 'Count the apples and choose the correct number.',
      itemLabel: '🍎',
      count: 6,
      answerSentence: 'I have 6 apples.',
      options: [4, 6, 8],
    },
    {
      id: 'u3l2-fill',
      type: 'fill-blank',
      instruction: 'Complete the question.',
      sentenceBefore: '',
      sentenceAfter: ' she have apples? — Yes, she does.',
      audioText: 'Does she have apples? Yes, she does.',
      correctWord: 'Does',
      wordBank: ['Do', 'Does', 'Is'],
    },
  ],
  'u3-l4': [
    {
      id: 'u3l4-mc',
      type: 'multiple-choice',
      instruction: 'Choose the correct answer.',
      prompt: 'Do you like milk?',
      audioText: 'Do you like milk? Yes, I do.',
      correctOption: 'Yes, I do.',
      options: ['Yes, I am.', 'Yes, I do.', 'Yes, she does.'],
    },
  ],
  'u4-l1': [
    {
      id: 'u4l1-fill',
      type: 'fill-blank',
      instruction: 'Complete the description.',
      sentenceBefore: "He's ",
      sentenceAfter: ' a white shirt and gray pants.',
      audioText: "He's wearing a white shirt and gray pants.",
      correctWord: 'wearing',
      wordBank: ['wear', 'wearing', 'want'],
    },
    {
      id: 'u4l1-order',
      type: 'word-order',
      instruction: 'Build the question.',
      targetSentence: "What's she wearing?",
      words: ['wearing?', "What's", 'she'],
    },
  ],
  'u4-l2': [
    {
      id: 'u4l2-order',
      type: 'word-order',
      instruction: 'Build the sentence.',
      targetSentence: "I'm wearing a red cap.",
      words: ['cap.', "I'm", 'a', 'wearing', 'red'],
    },
    {
      id: 'u4l2-fill',
      type: 'fill-blank',
      instruction: 'Complete the plural sentence.',
      sentenceBefore: "We're wearing red ",
      sentenceAfter: ' and green shorts.',
      audioText: "We're wearing red caps and green shorts.",
      correctWord: 'caps',
      wordBank: ['cap', 'caps', 'a cap'],
    },
  ],
  'u4-l3': [
    {
      id: 'u4l3-phone',
      type: 'multiple-choice',
      instruction: 'Listen to the phone number and choose the match.',
      prompt: "What's your phone number?",
      audioText: "It's 829-3071.",
      isListeningTask: true,
      correctOption: '829-3071',
      options: ['829-3071', '829-3701', '892-3071'],
    },
  ],
  'u4-l4': [
    {
      id: 'u4l4-mc',
      type: 'multiple-choice',
      instruction: 'Choose the correct short answer.',
      prompt: 'Is he wearing a hat? — No, ____.',
      audioText: "Is he wearing a hat? No, he isn't.",
      correctOption: "he isn't.",
      options: ["he isn't.", "she doesn't.", "I'm not."],
    },
  ],
  'u5-l1': [
    {
      id: 'u5l1-fill',
      type: 'fill-blank',
      instruction: 'Complete the action sentence.',
      sentenceBefore: "I'm ",
      sentenceAfter: ", I'm not writing.",
      audioText: "I'm reading, I'm not writing.",
      correctWord: 'reading',
      wordBank: ['read', 'reading', 'reads'],
    },
    {
      id: 'u5l1-order',
      type: 'word-order',
      instruction: 'Build the question.',
      targetSentence: 'What are you doing?',
      words: ['doing?', 'you', 'What', 'are'],
    },
  ],
  'u5-l2': [
    {
      id: 'u5l2-fill',
      type: 'fill-blank',
      instruction: 'Complete the group action sentence.',
      sentenceBefore: "They're ",
      sentenceAfter: '.',
      audioText: "They're eating.",
      correctWord: 'eating',
      wordBank: ['eating', 'eat', 'eats'],
    },
  ],
  'u5-l4': [
    {
      id: 'u5l4-mc',
      type: 'multiple-choice',
      instruction: 'Choose the correct question.',
      prompt: '____ they playing the guitar?',
      audioText: 'Are they playing the guitar?',
      correctOption: 'Are',
      options: ['Is', 'Are', 'Does'],
    },
  ],
  'u6-l1': [
    {
      id: 'u6l1-order',
      type: 'word-order',
      instruction: 'Build the room description.',
      targetSentence: "There's a bed next to the bookshelf.",
      words: ['bookshelf.', 'next', "There's", 'bed', 'to', 'a', 'the'],
    },
    {
      id: 'u6l1-fill',
      type: 'fill-blank',
      instruction: 'Complete the answer.',
      sentenceBefore: 'Is there a bed next to the bookshelf? — Yes, ',
      sentenceAfter: '.',
      audioText: 'Is there a bed next to the bookshelf? Yes, there is.',
      correctWord: 'there is',
      wordBank: ['there is', 'there are', 'it is'],
    },
  ],
  'u6-l2': [
    {
      id: 'u6l2-mc',
      type: 'multiple-choice',
      instruction: 'Choose There is or There are.',
      prompt: '____ two beds in the bedroom.',
      audioText: 'There are two beds in the bedroom.',
      correctOption: 'There are',
      options: ["There's", 'There are', 'Is there'],
    },
  ],
  'u6-l4': [
    {
      id: 'u6l4-count',
      type: 'number-count',
      instruction: 'Count the pencils in groups of 10 and 1s!',
      itemLabel: '✏️',
      count: 24,
      answerSentence: 'There are 24 pencils.',
      options: [14, 24, 42],
    },
    {
      id: 'u6l4-order',
      type: 'word-order',
      instruction: 'Build the counting question.',
      targetSentence: 'How many pencils are there?',
      words: ['are', 'pencils', 'How', 'there?', 'many'],
    },
  ],
  'u7-l1': [
    {
      id: 'u7l1-clock-1',
      type: 'clock-select',
      instruction: "Look at the clock and choose the time.",
      targetHour: 1,
      targetMinute: 15,
      targetLabel: 'one fifteen',
      options: [
        { label: "one o'clock", hour: 1, minute: 0 },
        { label: 'one fifteen', hour: 1, minute: 15 },
        { label: 'one thirty', hour: 1, minute: 30 },
        { label: 'one forty-five', hour: 1, minute: 45 },
      ],
    },
    {
      id: 'u7l1-clock-2',
      type: 'clock-select',
      instruction: "Read the clock! What time is it?",
      targetHour: 1,
      targetMinute: 45,
      targetLabel: 'one forty-five',
      options: [
        { label: 'one fifteen', hour: 1, minute: 15 },
        { label: 'one thirty', hour: 1, minute: 30 },
        { label: 'one forty-five', hour: 1, minute: 45 },
        { label: "two o'clock", hour: 2, minute: 0 },
      ],
    },
  ],
  'u7-l2': [
    {
      id: 'u7l2-match',
      type: 'matching',
      instruction: 'Match each meal to a daily time.',
      pairs: [
        { id: 'm1', left: 'breakfast', right: "seven o'clock (morning)" },
        { id: 'm2', left: 'lunch', right: "twelve o'clock (noon)" },
        { id: 'm3', left: 'snack', right: "three o'clock (afternoon)" },
        { id: 'm4', left: 'dinner', right: "six o'clock (evening)" },
      ],
    },
    {
      id: 'u7l2-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: 'He ',
      sentenceAfter: " breakfast at seven o'clock.",
      audioText: "He eats breakfast at seven o'clock.",
      correctWord: 'eats',
      wordBank: ['eat', 'eats', 'eating'],
    },
  ],
  'u7-l4': [
    {
      id: 'u7l4-seq',
      type: 'sequence',
      instruction: 'Put the daily routine in order from morning to night.',
      items: ['wake up', 'go to school', 'come home', 'go to bed'],
    },
    {
      id: 'u7l4-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: 'She wakes up at seven o’clock ',
      sentenceAfter: '.',
      audioText: "She wakes up at seven o'clock in the morning.",
      correctWord: 'in the morning',
      wordBank: ['in the morning', 'at night', 'on Mondays'],
    },
  ],
  'u8-l1': [
    {
      id: 'u8l1-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: 'His favorite ',
      sentenceAfter: ' is science.',
      audioText: 'His favorite subject is science.',
      correctWord: 'subject',
      wordBank: ['subject', 'country', 'snack'],
    },
    {
      id: 'u8l1-order',
      type: 'word-order',
      instruction: 'Build the question.',
      targetSentence: "What's her favorite subject?",
      words: ['favorite', "What's", 'subject?', 'her'],
    },
  ],
  'u8-l2': [
    {
      id: 'u8l2-match',
      type: 'matching',
      instruction: 'Match each class to a day on the weekly schedule.',
      pairs: [
        { id: 'c1', left: 'karate class', right: 'on Mondays' },
        { id: 'c2', left: 'dance class', right: 'on Tuesdays' },
        { id: 'c3', left: 'swimming class', right: 'on Wednesdays' },
        { id: 'c4', left: 'English class', right: 'on Thursdays' },
      ],
    },
    {
      id: 'u8l2-fill',
      type: 'fill-blank',
      instruction: 'Complete the sentence.',
      sentenceBefore: 'Danny ',
      sentenceAfter: ' to karate class on Mondays.',
      audioText: 'Danny goes to karate class on Mondays.',
      correctWord: 'goes',
      wordBank: ['go', 'goes', 'going'],
    },
  ],
  'u8-l4': [
    {
      id: 'u8l4-order',
      type: 'word-order',
      instruction: 'Build the question.',
      targetSentence: "Where's he from?",
      words: ['from?', "Where's", 'he'],
    },
    {
      id: 'u8l4-mc',
      type: 'multiple-choice',
      instruction: 'Choose the correct answer.',
      prompt: "Where's she from?",
      audioText: "She's from Brazil.",
      correctOption: "She's from Brazil.",
      options: ["She's from Brazil.", "She's at Brazil.", 'She has Brazil.'],
    },
  ],
};

export function getLessonPracticeExercises(lesson: LessonNode): PracticeExercise[] {
  const vocab = getLessonVocabulary(lesson);
  const exercises: PracticeExercise[] = [];

  // 1. Story lessons: add Story Sequence + Polite/Functional Response + Listen & Choose
  if (lesson.kind === 'story' && lesson.conversation) {
    exercises.push({
      id: `${lesson.id}-seq`,
      type: 'sequence',
      instruction: `Put the story "${lesson.storyTitle}" in the right order.`,
      items: lesson.conversation,
    });

    if (lesson.conversation.length >= 2) {
      const promptLine = lesson.conversation[0];
      const replyLine = lesson.conversation[1];
      const replyOptions = shuffleOptionsDeterministic(
        [replyLine, 'Good-bye!', "I'm hungry."].filter(
          (v, idx, arr) => arr.indexOf(v) === idx
        ),
        `${lesson.id}-reply`
      );
      exercises.push({
        id: `${lesson.id}-reply`,
        type: 'multiple-choice',
        instruction: 'Choose the best reply in the story.',
        prompt: promptLine,
        audioText: promptLine,
        isListeningTask: true,
        correctOption: replyLine,
        options: replyOptions,
      });
    }

    if (lesson.functionalLanguage) {
      const valOptions = shuffleOptionsDeterministic(
        [
          lesson.functionalLanguage,
          lesson.functionalLanguage === 'Be kind.' ? 'Be late.' : 'Be kind.',
          lesson.functionalLanguage === 'Be polite.' ? 'Be noisy.' : 'Be polite.',
        ],
        `${lesson.id}-val`
      );
      exercises.push({
        id: `${lesson.id}-val`,
        type: 'multiple-choice',
        instruction: 'What is the lesson value in this story?',
        prompt: `Story: ${lesson.storyTitle}`,
        correctOption: lesson.functionalLanguage,
        options: valOptions,
      });
    }
  }

  // 2. Listen & Choose using the lesson's real Vocabulary items
  if (vocab.length >= 2 && lesson.kind !== 'story') {
    const first = vocab[0];
    exercises.push({
      id: `${lesson.id}-listen-1`,
      type: 'listen-choose',
      instruction: 'Listen and choose the matching picture.',
      audioText: first.word,
      correctId: first.id,
      options: pickSubset(vocab, first),
    });

    const second = vocab[Math.min(2, vocab.length - 1)];
    if (second && second.id !== first.id) {
      exercises.push({
        id: `${lesson.id}-listen-2`,
        type: 'listen-choose',
        instruction: 'Listen carefully and tap the matching picture.',
        audioText: second.word,
        correctId: second.id,
        options: pickSubset(vocab, second),
      });
    }
  }

  // 3. Add lesson-specific exercises from CUSTOM_EXERCISES
  const custom = CUSTOM_EXERCISES[lesson.id];
  if (custom) {
    exercises.push(...custom);
  }

  // 4. Add a True/False picture check if vocabulary exists and exercises < 5
  if (vocab.length >= 2 && exercises.length < 5 && lesson.kind !== 'story') {
    const shown = vocab[1];
    const isTrueStatement = lesson.id.endsWith('l1') || lesson.id.endsWith('l4');
    const statementTarget = isTrueStatement ? shown : vocab[0];
    exercises.push({
      id: `${lesson.id}-tf`,
      type: 'true-false',
      instruction: 'Look at the picture. Is this sentence True or False?',
      statement: formatTrueFalseStatement(statementTarget),
      visualItem: shown,
      isTrue: shown.word === statementTarget.word,
    });
  }

  // 5. Fallback word-order if needed (e.g. Check Ups / YLE)
  if (exercises.length < 3 && lesson.targetPatterns.length > 0) {
    const sample = lesson.targetPatterns[0];
    exercises.push({
      id: `${lesson.id}-wo-fallback`,
      type: 'word-order',
      instruction: 'Put the words in order.',
      targetSentence: sample,
      words: scrambleWords(sample),
    });
  }

  return exercises.slice(0, 6);
}
