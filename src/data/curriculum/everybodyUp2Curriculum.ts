import { CurriculumSection, LessonNode } from '../../types/curriculum';

export const EVERYBODY_UP_2_CURRICULUM: CurriculumSection[] = [
  {
    id: 'welcome',
    type: 'welcome',
    code: 'WELCOME',
    title: 'Welcome',
    subtitle: 'The Days of the Week & Classroom Verbs',
    lessons: [
      {
        id: 'welcome-days',
        sectionId: 'welcome',
        lessonNumber: 1,
        code: 'WELCOME · PART 1',
        title: 'The Days of the Week',
        subtitle: 'Sunday through Saturday',
        kind: 'welcome',
        vocabulary: [
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        targetPatterns: [
          'What day is it today?',
          "It's Sunday.",
        ],
        teacherPrompt:
          "Welcome to Everybody Up 2! Let's learn the seven days of the week and ask what day it is today.",
      },
      {
        id: 'welcome-verbs',
        sectionId: 'welcome',
        lessonNumber: 2,
        code: 'WELCOME · PART 2',
        title: 'Classroom Verbs',
        subtitle: 'Classroom actions and expressions',
        kind: 'welcome',
        vocabulary: [
          'read',
          'come',
          'write',
          'open',
          'spell',
          'close',
        ],
        targetPatterns: [
          'Come to the board.',
          'Open your book.',
          'Write on the board.',
          'Close your book.',
        ],
        classroomExpressions: [
          'Come to the board.',
          'Open your book.',
          'Write on the board.',
          'Close your book.',
        ],
        teacherPrompt:
          "Let's practice our classroom verbs and helpful expressions so we are ready for Unit 1!",
      },
    ],
  },

  {
    id: 'unit-1',
    type: 'unit',
    code: 'UNIT 1',
    title: 'How We Feel',
    subtitle: 'Feelings, Story & The Senses',
    lessons: [
      {
        id: 'u1-l1',
        sectionId: 'unit-1',
        lessonNumber: 1,
        code: 'UNIT 1 · LESSON 1',
        title: 'Lesson 1: Feelings',
        subtitle: 'happy, sad, hot, cold, hungry, thirsty',
        kind: 'standard',
        vocabulary: ['happy', 'sad', 'hot', 'cold', 'hungry', 'thirsty'],
        targetPatterns: [
          "I'm happy.",
          "I'm not sad.",
          'Are you happy?',
          'Yes, I am.',
          "No, I'm not.",
        ],
        teacherPrompt:
          "Welcome to Unit 1: How We Feel! Today we are learning how to talk about our feelings. Are you ready?",
      },
      {
        id: 'u1-l2',
        sectionId: 'unit-1',
        lessonNumber: 2,
        code: 'UNIT 1 · LESSON 2',
        title: 'Lesson 2: Feelings',
        subtitle: 'sick, tired, bored, excited',
        kind: 'standard',
        vocabulary: ['sick', 'tired', 'bored', 'excited'],
        targetPatterns: [
          "He's sick.",
          "She's sick.",
          'Is he sick?',
          'Yes, he is.',
          "No, he isn't.",
          'Is she sick?',
          'Yes, she is.',
          "No, she isn't.",
        ],
        teacherPrompt:
          "Let's talk about how he or she feels using sick, tired, bored, and excited.",
      },
      {
        id: 'u1-l3',
        sectionId: 'unit-1',
        lessonNumber: 3,
        code: 'UNIT 1 · LESSON 3',
        title: 'Lesson 3: Story: Are You OK?',
        subtitle: 'Value: Be kind.',
        kind: 'story',
        storyTitle: 'Are You OK?',
        vocabulary: [],
        targetPatterns: ['Ouch!', "What's wrong?", 'My leg hurts.'],
        conversation: ['Ouch!', "What's wrong?", 'My leg hurts.'],
        functionalLanguage: 'Be kind.',
        teacherPrompt:
          "Time for our story: Are You OK? Let's practice asking what's wrong and remembering to be kind.",
      },
      {
        id: 'u1-l4',
        sectionId: 'unit-1',
        lessonNumber: 4,
        code: 'UNIT 1 · LESSON 4',
        title: 'Lesson 4: The Senses',
        subtitle: 'see, hear, smell, taste, touch',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Science',
        vocabulary: ['see', 'hear', 'smell', 'taste', 'touch'],
        targetPatterns: [
          'What can he/she see?',
          'He/She can see a bird.',
        ],
        teacherPrompt:
          "Let's explore our five senses in Science: see, hear, smell, taste, and touch!",
      },
    ],
  },

  {
    id: 'unit-2',
    type: 'unit',
    code: 'UNIT 2',
    title: 'In Town',
    subtitle: 'Jobs, Story & Places',
    lessons: [
      {
        id: 'u2-l1',
        sectionId: 'unit-2',
        lessonNumber: 1,
        code: 'UNIT 2 · LESSON 1',
        title: 'Lesson 1: Jobs',
        subtitle: 'doctor, nurse, teacher, student, pilot, cook',
        kind: 'standard',
        vocabulary: ['doctor', 'nurse', 'teacher', 'student', 'pilot', 'cook'],
        targetPatterns: [
          "He's/She's a doctor.",
          "He/She isn't a nurse.",
          'Is he/she a doctor?',
          'Yes, he/she is.',
          "No, he/she isn't.",
        ],
        teacherPrompt:
          "Welcome to Unit 2: In Town! Let's learn six jobs and talk about what people do.",
      },
      {
        id: 'u2-l2',
        sectionId: 'unit-2',
        lessonNumber: 2,
        code: 'UNIT 2 · LESSON 2',
        title: 'Lesson 2: Jobs',
        subtitle: 'police officer, firefighter, bus driver, soccer player',
        kind: 'standard',
        vocabulary: [
          'police officer',
          'firefighter',
          'bus driver',
          'soccer player',
        ],
        targetPatterns: [
          "They're police officers.",
          "They aren't firefighters.",
          'Are they police officers?',
          'Yes, they are.',
          "No, they aren't.",
        ],
        teacherPrompt:
          "Let's learn more community jobs and talk about groups of people using They're and Are they?",
      },
      {
        id: 'u2-l3',
        sectionId: 'unit-2',
        lessonNumber: 3,
        code: 'UNIT 2 · LESSON 3',
        title: 'Lesson 3: Story: Oh, Danny',
        subtitle: 'Value: Be careful.',
        kind: 'story',
        storyTitle: 'Oh, Danny',
        vocabulary: [],
        targetPatterns: [
          'Excuse me. May I borrow your phone?',
          'Sure. Here you go.',
          'Thanks.',
        ],
        conversation: [
          'Excuse me. May I borrow your phone?',
          'Sure. Here you go.',
          'Thanks.',
        ],
        functionalLanguage: 'Be careful.',
        teacherPrompt:
          "In this story, Oh, Danny, we learn how to politely ask to borrow something and remember to be careful.",
      },
      {
        id: 'u2-l4',
        sectionId: 'unit-2',
        lessonNumber: 4,
        code: 'UNIT 2 · LESSON 4',
        title: 'Lesson 4: Places',
        subtitle: 'hospital, school, home, restaurant',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Social Studies',
        vocabulary: ['hospital', 'school', 'home', 'restaurant'],
        targetPatterns: [
          "Where's the doctor?",
          "He's/She's at the hospital.",
        ],
        teacherPrompt:
          "Let's connect people to places in town: hospital, school, home, and restaurant.",
      },
    ],
  },

  {
    id: 'checkup-1',
    type: 'checkup',
    code: 'CHECK UP 1',
    title: 'Check Up 1',
    subtitle: 'Units 1 and 2 · Phonics & Spinner Project',
    reviewUnits: 'Units 1 and 2',
    lessons: [
      {
        id: 'cu1-review',
        sectionId: 'checkup-1',
        code: 'CHECK UP 1 · UNITS 1 & 2',
        title: 'Check Up 1: Review, Phonics & Spinner',
        subtitle: 'Units 1–2 Review, Phonics (cave–box), Project: Spinner',
        kind: 'checkup',
        vocabulary: [
          'cave',
          'cub',
          'girl',
          'game',
          'jam',
          'jug',
          'hippo',
          'hose',
          'king',
          'kitten',
          'six',
          'box',
        ],
        phonicsWords: [
          'cave',
          'cub',
          'girl',
          'game',
          'jam',
          'jug',
          'hippo',
          'hose',
          'king',
          'kitten',
          'six',
          'box',
        ],
        projectTitle: 'Spinner',
        targetPatterns: [
          'Units 1 and 2 Vocabulary & Patterns Review',
          'Phonics: c, g, j, h, k, x',
          'Project: Interactive Spinner',
        ],
        teacherPrompt:
          "Great work completing Units 1 and 2! Let's review with Phonics and play the Spinner project.",
      },
    ],
  },

  {
    id: 'unit-3',
    type: 'unit',
    code: 'UNIT 3',
    title: 'Things to Eat',
    subtitle: 'Food, Fruit, Story & Dairy Products',
    lessons: [
      {
        id: 'u3-l1',
        sectionId: 'unit-3',
        lessonNumber: 1,
        code: 'UNIT 3 · LESSON 1',
        title: 'Lesson 1: Food',
        subtitle: 'soup, salad, spaghetti, french fries, steak, eggs',
        kind: 'standard',
        vocabulary: [
          'soup',
          'salad',
          'spaghetti',
          'french fries',
          'steak',
          'eggs',
        ],
        targetPatterns: [
          'I want soup.',
          "I don't want soup.",
          'He/She wants soup.',
          "He/She doesn't want soup.",
          'What do you want?',
          'What does he/she want?',
        ],
        teacherPrompt:
          "Welcome to Unit 3: Things to Eat! Let's learn six foods and talk about what we want.",
      },
      {
        id: 'u3-l2',
        sectionId: 'unit-3',
        lessonNumber: 2,
        code: 'UNIT 3 · LESSON 2',
        title: 'Lesson 2: Fruit',
        subtitle: 'apple, banana, orange, peach',
        kind: 'standard',
        vocabulary: ['apple', 'banana', 'orange', 'peach'],
        targetPatterns: [
          "I have/don't have apples.",
          'He/She has apples.',
          "He/She doesn't have apples.",
          'Do you have apples?',
          'Yes, I do.',
          "No, I don't.",
          'Does he/she have apples?',
          'Yes, he/she does.',
          "No, he/she doesn't.",
        ],
        teacherPrompt:
          "Let's practice fruit vocabulary and ask what someone has using Do you have and Does he/she have.",
      },
      {
        id: 'u3-l3',
        sectionId: 'unit-3',
        lessonNumber: 3,
        code: 'UNIT 3 · LESSON 3',
        title: 'Lesson 3: Story: Yes, Please',
        subtitle: 'Value: Be polite.',
        kind: 'story',
        storyTitle: 'Yes, Please',
        vocabulary: [],
        targetPatterns: [
          'Do you want an apple?',
          'Yes, please.',
          'No, thank you.',
        ],
        conversation: [
          'Do you want an apple?',
          'Yes, please.',
          'No, thank you.',
        ],
        functionalLanguage: 'Be polite.',
        teacherPrompt:
          "Let's read the story Yes, Please and practice polite answers when someone offers food.",
      },
      {
        id: 'u3-l4',
        sectionId: 'unit-3',
        lessonNumber: 4,
        code: 'UNIT 3 · LESSON 4',
        title: 'Lesson 4: Dairy Products',
        subtitle: 'milk, yogurt, cheese, butter',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Science',
        vocabulary: ['milk', 'yogurt', 'cheese', 'butter'],
        targetPatterns: [
          'Do you like milk?',
          'Yes, I do.',
          "No, I don't.",
        ],
        teacherPrompt:
          "Let's discover dairy products and ask friends what they like: Do you like milk?",
      },
    ],
  },

  {
    id: 'unit-4',
    type: 'unit',
    code: 'UNIT 4',
    title: 'Things to Wear',
    subtitle: 'Clothes & Story: Where’s Mom?',
    lessons: [
      {
        id: 'u4-l1',
        sectionId: 'unit-4',
        lessonNumber: 1,
        code: 'UNIT 4 · LESSON 1',
        title: 'Lesson 1: Clothes',
        subtitle: 'shirt, dress, skirt, pants, socks, shoes',
        kind: 'standard',
        vocabulary: ['shirt', 'dress', 'skirt', 'pants', 'socks', 'shoes'],
        targetPatterns: [
          "What's he/she wearing?",
          "He's/She's wearing a white shirt and gray pants.",
        ],
        teacherPrompt:
          "Welcome to Unit 4: Things to Wear! Let's describe what people are wearing.",
      },
      {
        id: 'u4-l2',
        sectionId: 'unit-4',
        lessonNumber: 2,
        code: 'UNIT 4 · LESSON 2',
        title: 'Lesson 2: Clothes',
        subtitle: 'cap, T-shirt, shorts, sneakers',
        kind: 'standard',
        vocabulary: ['cap', 'T-shirt', 'shorts', 'sneakers'],
        targetPatterns: [
          'What are you wearing?',
          "I'm wearing a red cap and green shorts.",
          "We're wearing red caps and green shorts.",
        ],
        teacherPrompt:
          "Let's talk about casual clothes and colors using I'm wearing and We're wearing.",
      },
      {
        id: 'u4-l3',
        sectionId: 'unit-4',
        lessonNumber: 3,
        code: 'UNIT 4 · LESSON 3',
        title: "Lesson 3: Story: Where's Mom?",
        subtitle: 'Value: Be safe.',
        kind: 'story',
        storyTitle: "Where's Mom?",
        vocabulary: [],
        targetPatterns: ["What's your phone number?", "It's 829-3071."],
        conversation: ["What's your phone number?", "It's 829-3071."],
        functionalLanguage: 'Be safe.',
        teacherPrompt:
          "In this story, Where's Mom?, we practice sharing a phone number and remembering to be safe.",
      },
      {
        id: 'u4-l4',
        sectionId: 'unit-4',
        lessonNumber: 4,
        code: 'UNIT 4 · LESSON 4',
        title: 'Lesson 4: Clothes',
        subtitle: 'hat, coat, sweater, boots',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Social Studies',
        vocabulary: ['hat', 'coat', 'sweater', 'boots'],
        targetPatterns: [
          'Is he/she wearing a hat?',
          'Yes, he/she is.',
          "No, he/she isn't.",
        ],
        teacherPrompt:
          "Let's learn warm clothes—hat, coat, sweater, and boots—and ask Is he/she wearing a hat?",
      },
    ],
  },

  {
    id: 'checkup-2',
    type: 'checkup',
    code: 'CHECK UP 2',
    title: 'Check Up 2',
    subtitle: 'Units 3 and 4 · Phonics & Menu Project',
    reviewUnits: 'Units 3 and 4',
    lessons: [
      {
        id: 'cu2-review',
        sectionId: 'checkup-2',
        code: 'CHECK UP 2 · UNITS 3 & 4',
        title: 'Check Up 2: Review, Phonics & Menu',
        subtitle: 'Units 3–4 Review, Phonics (black–friend), Project: Menu',
        kind: 'checkup',
        vocabulary: [
          'black',
          'blob',
          'clock',
          'clam',
          'flag',
          'fly',
          'brush',
          'bread',
          'crab',
          'crayon',
          'frog',
          'friend',
        ],
        phonicsWords: [
          'black',
          'blob',
          'clock',
          'clam',
          'flag',
          'fly',
          'brush',
          'bread',
          'crab',
          'crayon',
          'frog',
          'friend',
        ],
        projectTitle: 'Menu',
        targetPatterns: [
          'Units 3 and 4 Vocabulary & Patterns Review',
          'Phonics: bl, cl, fl, br, cr, fr',
          'Project: Interactive Menu',
        ],
        teacherPrompt:
          "Awesome progress through Units 3 and 4! Let's review Phonics blends and create a Menu project.",
      },
    ],
  },

  {
    id: 'unit-5',
    type: 'unit',
    code: 'UNIT 5',
    title: 'Things to Do',
    subtitle: 'Actions, Story & Activities',
    lessons: [
      {
        id: 'u5-l1',
        sectionId: 'unit-5',
        lessonNumber: 1,
        code: 'UNIT 5 · LESSON 1',
        title: 'Lesson 1: Actions',
        subtitle: 'read, write, draw, talk, sing, dance',
        kind: 'standard',
        vocabulary: ['read', 'write', 'draw', 'talk', 'sing', 'dance'],
        targetPatterns: [
          "I'm reading.",
          "I'm not writing.",
          "He's/She's reading.",
          "He/She isn't writing.",
          'What are you doing?',
          "What's he/she doing?",
        ],
        teacherPrompt:
          "Welcome to Unit 5: Things to Do! Let's talk about what people are doing right now.",
      },
      {
        id: 'u5-l2',
        sectionId: 'unit-5',
        lessonNumber: 2,
        code: 'UNIT 5 · LESSON 2',
        title: 'Lesson 2: Actions',
        subtitle: 'eat, drink, sleep, play',
        kind: 'standard',
        vocabulary: ['eat', 'drink', 'sleep', 'play'],
        targetPatterns: [
          "We're/They're eating.",
          "We/They aren't drinking.",
          'What are we/they doing?',
        ],
        teacherPrompt:
          "Let's practice group actions using eat, drink, sleep, and play with We're and They're.",
      },
      {
        id: 'u5-l3',
        sectionId: 'unit-5',
        lessonNumber: 3,
        code: 'UNIT 5 · LESSON 3',
        title: "Lesson 3: Story: Let's Play!",
        subtitle: 'Value: Be nice.',
        kind: 'story',
        storyTitle: "Let's Play!",
        vocabulary: [],
        targetPatterns: ["Let's play!", 'Good idea!'],
        conversation: ["Let's play!", 'Good idea!'],
        functionalLanguage: 'Be nice.',
        teacherPrompt:
          "Let's read the story Let's Play! and practice inviting friends kindly.",
      },
      {
        id: 'u5-l4',
        sectionId: 'unit-5',
        lessonNumber: 4,
        code: 'UNIT 5 · LESSON 4',
        title: 'Lesson 4: Activities',
        subtitle: 'play the guitar, listen to music, watch TV, do homework',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Art',
        vocabulary: [
          'play the guitar',
          'listen to music',
          'watch TV',
          'do homework',
        ],
        targetPatterns: [
          'Is he/she playing the guitar?',
          'Yes, he/she is.',
          "No, he/she isn't.",
          'Are they playing the guitar?',
          'Yes, they are.',
          "No, they aren't.",
        ],
        teacherPrompt:
          "Let's ask and answer questions about fun activities like playing the guitar and watching TV.",
      },
    ],
  },

  {
    id: 'unit-6',
    type: 'unit',
    code: 'UNIT 6',
    title: 'Home',
    subtitle: 'Things at Home, Rooms, Story & Numbers',
    lessons: [
      {
        id: 'u6-l1',
        sectionId: 'unit-6',
        lessonNumber: 1,
        code: 'UNIT 6 · LESSON 1',
        title: 'Lesson 1: Things at Home',
        subtitle: 'bed, bookshelf, table, sofa, clock, computer',
        kind: 'standard',
        vocabulary: [
          'bed',
          'bookshelf',
          'table',
          'sofa',
          'clock',
          'computer',
        ],
        targetPatterns: [
          "There's a bed next to the bookshelf.",
          'Is there a bed next to the bookshelf?',
          'Yes, there is.',
          "No, there isn't.",
        ],
        teacherPrompt:
          "Welcome to Unit 6: Home! Let's describe household furniture and where things are.",
      },
      {
        id: 'u6-l2',
        sectionId: 'unit-6',
        lessonNumber: 2,
        code: 'UNIT 6 · LESSON 2',
        title: 'Lesson 2: Rooms',
        subtitle: 'bedroom, bathroom, living room, kitchen',
        kind: 'standard',
        vocabulary: ['bedroom', 'bathroom', 'living room', 'kitchen'],
        targetPatterns: [
          "There's one bed in the bedroom.",
          'There are two beds in the bedroom.',
          'Are there two beds in the bedroom?',
          'Yes, there are.',
          "No, there aren't.",
        ],
        teacherPrompt:
          "Let's explore rooms in a home and count items using There's and There are.",
      },
      {
        id: 'u6-l3',
        sectionId: 'unit-6',
        lessonNumber: 3,
        code: 'UNIT 6 · LESSON 3',
        title: 'Lesson 3: Story: Surprise!',
        subtitle: 'Value: Be helpful.',
        kind: 'story',
        storyTitle: 'Surprise!',
        vocabulary: [],
        targetPatterns: [
          "The living room's messy!",
          "Let's clean up.",
          'OK.',
        ],
        conversation: [
          "The living room's messy!",
          "Let's clean up.",
          'OK.',
        ],
        functionalLanguage: 'Be helpful.',
        teacherPrompt:
          "In the story Surprise!, let's see how helping clean up makes everyone happy!",
      },
      {
        id: 'u6-l4',
        sectionId: 'unit-6',
        lessonNumber: 4,
        code: 'UNIT 6 · LESSON 4',
        title: 'Lesson 4: Numbers',
        subtitle: '0–100',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Math',
        vocabulary: ['0–100'],
        targetPatterns: [
          'How many pencils are there?',
          'There are 24 pencils.',
        ],
        teacherPrompt:
          "Let's count from 0 to 100 in Math and ask How many pencils are there?",
      },
    ],
  },

  {
    id: 'checkup-3',
    type: 'checkup',
    code: 'CHECK UP 3',
    title: 'Check Up 3',
    subtitle: 'Units 5 and 6 · Phonics & Model Room Project',
    reviewUnits: 'Units 5 and 6',
    lessons: [
      {
        id: 'cu3-review',
        sectionId: 'checkup-3',
        code: 'CHECK UP 3 · UNITS 5 & 6',
        title: 'Check Up 3: Review, Phonics & Model Room',
        subtitle: 'Units 5–6 Review, Phonics (sheep–photo), Project: Model Room',
        kind: 'checkup',
        vocabulary: [
          'sheep',
          'shell',
          'chair',
          'chin',
          'three',
          'think',
          'whale',
          'wheel',
          'phone',
          'photo',
        ],
        phonicsWords: [
          'sheep',
          'shell',
          'chair',
          'chin',
          'three',
          'think',
          'whale',
          'wheel',
          'phone',
          'photo',
        ],
        projectTitle: 'Model Room',
        targetPatterns: [
          'Units 5 and 6 Vocabulary & Patterns Review',
          'Phonics: sh, ch, th, wh, ph',
          'Project: Interactive Model Room',
        ],
        teacherPrompt:
          "You finished Units 5 and 6! Let's practice digraph Phonics sounds and build a Model Room.",
      },
    ],
  },

  {
    id: 'unit-7',
    type: 'unit',
    code: 'UNIT 7',
    title: 'My Day',
    subtitle: 'Time, Meals, Story & Daily Routine',
    lessons: [
      {
        id: 'u7-l1',
        sectionId: 'unit-7',
        lessonNumber: 1,
        code: 'UNIT 7 · LESSON 1',
        title: 'Lesson 1: Time',
        subtitle: "one o'clock, one fifteen, one thirty, one forty-five, two o'clock",
        kind: 'standard',
        vocabulary: [
          "one o'clock",
          'one fifteen',
          'one thirty',
          'one forty-five',
          "two o'clock",
        ],
        targetPatterns: [
          "It's one o'clock.",
          "It's one fifteen.",
          'What time is it?',
        ],
        teacherPrompt:
          "Welcome to Unit 7: My Day! Let's learn how to tell time and ask What time is it?",
      },
      {
        id: 'u7-l2',
        sectionId: 'unit-7',
        lessonNumber: 2,
        code: 'UNIT 7 · LESSON 2',
        title: 'Lesson 2: Meals',
        subtitle: 'breakfast, lunch, snack, dinner',
        kind: 'standard',
        vocabulary: ['breakfast', 'lunch', 'snack', 'dinner'],
        targetPatterns: [
          'When do you eat breakfast?',
          "I/We eat breakfast at seven o'clock.",
          'When does he/she eat breakfast?',
          "He/She eats breakfast at seven o'clock.",
        ],
        teacherPrompt:
          "Let's talk about meals of the day and when we eat breakfast, lunch, snack, and dinner.",
      },
      {
        id: 'u7-l3',
        sectionId: 'unit-7',
        lessonNumber: 3,
        code: 'UNIT 7 · LESSON 3',
        title: 'Lesson 3: Story: Time for Bed',
        subtitle: 'Value: Be healthy.',
        kind: 'story',
        storyTitle: 'Time for Bed',
        vocabulary: [],
        targetPatterns: [
          'What time is it?',
          "It's eight o'clock.",
          "It's time for bed.",
        ],
        conversation: [
          'What time is it?',
          "It's eight o'clock.",
          "It's time for bed.",
        ],
        functionalLanguage: 'Be healthy.',
        teacherPrompt:
          "Let's read Time for Bed and remember why good sleep helps us stay healthy!",
      },
      {
        id: 'u7-l4',
        sectionId: 'unit-7',
        lessonNumber: 4,
        code: 'UNIT 7 · LESSON 4',
        title: 'Lesson 4: Daily Routine',
        subtitle: 'wake up, go to school, come home, go to bed',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Health',
        vocabulary: ['wake up', 'go to school', 'come home', 'go to bed'],
        targetPatterns: [
          'When does he/she wake up?',
          "He/She wakes up at seven o'clock in the morning.",
        ],
        teacherPrompt:
          "Let's describe daily routines in Health from waking up to going to bed.",
      },
    ],
  },

  {
    id: 'unit-8',
    type: 'unit',
    code: 'UNIT 8',
    title: 'My Week',
    subtitle: 'Subjects, Classes, Story & Countries',
    lessons: [
      {
        id: 'u8-l1',
        sectionId: 'unit-8',
        lessonNumber: 1,
        code: 'UNIT 8 · LESSON 1',
        title: 'Lesson 1: Subjects',
        subtitle: 'science, art, math, P.E., music, social studies',
        kind: 'standard',
        vocabulary: [
          'science',
          'art',
          'math',
          'P.E.',
          'music',
          'social studies',
        ],
        targetPatterns: [
          'His/Her favorite subject is science.',
          "What's his/her favorite subject?",
        ],
        teacherPrompt:
          "Welcome to Unit 8: My Week! Let's talk about school subjects and favorites.",
      },
      {
        id: 'u8-l2',
        sectionId: 'unit-8',
        lessonNumber: 2,
        code: 'UNIT 8 · LESSON 2',
        title: 'Lesson 2: Classes',
        subtitle: 'karate class, dance class, swimming class, English class',
        kind: 'standard',
        vocabulary: [
          'karate class',
          'dance class',
          'swimming class',
          'English class',
        ],
        targetPatterns: [
          'Danny goes to karate class on Mondays.',
          'When does he/she go to karate class?',
          'He/She goes to karate class on Tuesdays.',
        ],
        teacherPrompt:
          "Let's connect weekly classes with days of the week using goes to and on Mondays.",
      },
      {
        id: 'u8-l3',
        sectionId: 'unit-8',
        lessonNumber: 3,
        code: 'UNIT 8 · LESSON 3',
        title: 'Lesson 3: Story: A Friend',
        subtitle: 'Value: Be friendly.',
        kind: 'story',
        storyTitle: 'A Friend',
        vocabulary: [],
        targetPatterns: ['Good-bye!', 'See you!', 'Bye!'],
        conversation: ['Good-bye!', 'See you!', 'Bye!'],
        functionalLanguage: 'Be friendly.',
        teacherPrompt:
          "Let's enjoy our final story, A Friend, and practice friendly good-byes!",
      },
      {
        id: 'u8-l4',
        sectionId: 'unit-8',
        lessonNumber: 4,
        code: 'UNIT 8 · LESSON 4',
        title: 'Lesson 4: Countries',
        subtitle: 'Brazil, Canada, Egypt, South Korea',
        kind: 'cross-curricular',
        crossCurricularSubject: 'Social Studies',
        vocabulary: ['Brazil', 'Canada', 'Egypt', 'South Korea'],
        targetPatterns: [
          "Where's he/she from?",
          "He's/She's from Brazil.",
        ],
        teacherPrompt:
          "Let's travel around the world in Social Studies: Brazil, Canada, Egypt, and South Korea!",
      },
    ],
  },

  {
    id: 'checkup-4',
    type: 'checkup',
    code: 'CHECK UP 4',
    title: 'Check Up 4',
    subtitle: 'Units 7 and 8 · Phonics & Day Planner Project',
    reviewUnits: 'Units 7 and 8',
    lessons: [
      {
        id: 'cu4-review',
        sectionId: 'checkup-4',
        code: 'CHECK UP 4 · UNITS 7 & 8',
        title: 'Check Up 4: Review, Phonics & Day Planner',
        subtitle: 'Units 7–8 Review, Phonics (rain–juice), Project: Day Planner',
        kind: 'checkup',
        vocabulary: [
          'rain',
          'play',
          'beach',
          'candy',
          'cry',
          'pie',
          'glue',
          'juice',
        ],
        phonicsWords: [
          'rain',
          'play',
          'beach',
          'candy',
          'cry',
          'pie',
          'glue',
          'juice',
        ],
        projectTitle: 'Day Planner',
        targetPatterns: [
          'Units 7 and 8 Vocabulary & Patterns Review',
          'Phonics: ai, ay, ea, y, ie, ue, ui',
          'Project: Interactive Day Planner',
        ],
        teacherPrompt:
          "Congratulations on reaching Check Up 4! Review long vowel Phonics and organize your Day Planner.",
      },
    ],
  },

  {
    id: 'yle-practice',
    type: 'yle',
    code: 'YLE PRACTICE',
    title: 'YLE Practice',
    subtitle: 'Cambridge Young Learners Review (Units 1–8)',
    lessons: [
      {
        id: 'yle-main',
        sectionId: 'yle-practice',
        code: 'YLE PRACTICE',
        title: 'YLE Practice Area',
        subtitle: 'Vocabulary, Listening, Reading & Speaking Review',
        kind: 'yle',
        vocabulary: [
          'Units 1–8 Core Vocabulary',
          'Listening & Picture Matching',
          'Reading & Sentence Completion',
          'Guided Speaking Prompts',
        ],
        targetPatterns: [
          'Feelings, Jobs & Places (Units 1–2)',
          'Food & Clothes (Units 3–4)',
          'Actions & Home (Units 5–6)',
          'My Day & My Week (Units 7–8)',
        ],
        teacherPrompt:
          "Welcome to YLE Practice! Review everything you learned across Everybody Up 2 with fun tasks.",
      },
    ],
  },
];

export const ALL_LESSONS_ORDERED: LessonNode[] = EVERYBODY_UP_2_CURRICULUM.flatMap(
  (section) => section.lessons
);

export function findSectionAndLesson(lessonId: string): {
  section: CurriculumSection;
  lesson: LessonNode;
} {
  for (const section of EVERYBODY_UP_2_CURRICULUM) {
    const lesson = section.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      return { section, lesson };
    }
  }
  const fallbackSection = EVERYBODY_UP_2_CURRICULUM[1]; // Unit 1
  return {
    section: fallbackSection,
    lesson: fallbackSection.lessons[0],
  };
}

export function getAdjacentLessons(lessonId: string): {
  prevLesson: LessonNode | null;
  nextLesson: LessonNode | null;
} {
  const idx = ALL_LESSONS_ORDERED.findIndex((l) => l.id === lessonId);
  if (idx === -1) {
    return { prevLesson: null, nextLesson: null };
  }
  return {
    prevLesson: idx > 0 ? ALL_LESSONS_ORDERED[idx - 1] : null,
    nextLesson:
      idx < ALL_LESSONS_ORDERED.length - 1 ? ALL_LESSONS_ORDERED[idx + 1] : null,
  };
}
