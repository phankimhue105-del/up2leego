import { LessonNode, VocabularyItem } from '../../types/curriculum';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function makeItem(
  lessonId: string,
  unitSlug: string,
  word: string,
  category: string,
  example: string,
  visualId?: string,
  accentColor?: string
): VocabularyItem {
  const id = `${lessonId}-${slugify(word)}`;
  const fileSlug = slugify(word);
  return {
    id,
    word,
    lessonId,
    unitSlug,
    category,
    image: `/images/vocabulary/${unitSlug}/${fileSlug}.png`,
    audio: `/audio/vocabulary/${unitSlug}/${fileSlug}.mp3`,
    example,
    visualId: visualId || fileSlug,
    accentColor,
  };
}

export const VOCABULARY_CATALOG: Record<string, VocabularyItem[]> = {
  // WELCOME
  'welcome-days': [
    makeItem('welcome-days', 'welcome', 'Sunday', 'Days of the Week', "It's Sunday.", 'day-sunday', '#EF4444'),
    makeItem('welcome-days', 'welcome', 'Monday', 'Days of the Week', "It's Monday.", 'day-monday', '#F97316'),
    makeItem('welcome-days', 'welcome', 'Tuesday', 'Days of the Week', "It's Tuesday.", 'day-tuesday', '#EAB308'),
    makeItem('welcome-days', 'welcome', 'Wednesday', 'Days of the Week', "It's Wednesday.", 'day-wednesday', '#10B981'),
    makeItem('welcome-days', 'welcome', 'Thursday', 'Days of the Week', "It's Thursday.", 'day-thursday', '#06B6D4'),
    makeItem('welcome-days', 'welcome', 'Friday', 'Days of the Week', "It's Friday.", 'day-friday', '#3B82F6'),
    makeItem('welcome-days', 'welcome', 'Saturday', 'Days of the Week', "It's Saturday.", 'day-saturday', '#8B5CF6'),
  ],
  'welcome-verbs': [
    makeItem('welcome-verbs', 'welcome', 'read', 'Classroom Verbs', 'Read your book.', 'read'),
    makeItem('welcome-verbs', 'welcome', 'come', 'Classroom Verbs', 'Come to the board.', 'come'),
    makeItem('welcome-verbs', 'welcome', 'write', 'Classroom Verbs', 'Write on the board.', 'write'),
    makeItem('welcome-verbs', 'welcome', 'open', 'Classroom Verbs', 'Open your book.', 'open'),
    makeItem('welcome-verbs', 'welcome', 'spell', 'Classroom Verbs', 'Spell the word.', 'spell'),
    makeItem('welcome-verbs', 'welcome', 'close', 'Classroom Verbs', 'Close your book.', 'close'),
  ],

  // UNIT 1 – HOW WE FEEL
  'u1-l1': [
    makeItem('u1-l1', 'unit1', 'happy', 'Feelings', "I'm happy."),
    makeItem('u1-l1', 'unit1', 'sad', 'Feelings', "I'm not sad."),
    makeItem('u1-l1', 'unit1', 'hot', 'Feelings', "I'm hot."),
    makeItem('u1-l1', 'unit1', 'cold', 'Feelings', "I'm cold."),
    makeItem('u1-l1', 'unit1', 'hungry', 'Feelings', "I'm hungry."),
    makeItem('u1-l1', 'unit1', 'thirsty', 'Feelings', "I'm thirsty."),
  ],
  'u1-l2': [
    makeItem('u1-l2', 'unit1', 'sick', 'Feelings', "He's sick."),
    makeItem('u1-l2', 'unit1', 'tired', 'Feelings', "She's tired."),
    makeItem('u1-l2', 'unit1', 'bored', 'Feelings', "He's bored."),
    makeItem('u1-l2', 'unit1', 'excited', 'Feelings', "She's excited."),
  ],
  'u1-l3': [
    makeItem('u1-l3', 'unit1', 'Ouch!', 'Story: Are You OK?', 'Ouch!', 'story-ouch'),
    makeItem('u1-l3', 'unit1', "What's wrong?", 'Story: Are You OK?', "What's wrong?", 'story-ask'),
    makeItem('u1-l3', 'unit1', 'My leg hurts.', 'Story: Are You OK?', 'My leg hurts.', 'story-leg'),
    makeItem('u1-l3', 'unit1', 'Be kind.', 'Functional Value', 'Be kind.', 'value-kind'),
  ],
  'u1-l4': [
    makeItem('u1-l4', 'unit1', 'see', 'The Senses', 'He can see a bird.'),
    makeItem('u1-l4', 'unit1', 'hear', 'The Senses', 'She can hear music.'),
    makeItem('u1-l4', 'unit1', 'smell', 'The Senses', 'He can smell a flower.'),
    makeItem('u1-l4', 'unit1', 'taste', 'The Senses', 'She can taste an apple.'),
    makeItem('u1-l4', 'unit1', 'touch', 'The Senses', 'He can touch the cat.'),
  ],

  // UNIT 2 – IN TOWN
  'u2-l1': [
    makeItem('u2-l1', 'unit2', 'doctor', 'Jobs', "She's a doctor."),
    makeItem('u2-l1', 'unit2', 'nurse', 'Jobs', "He isn't a nurse."),
    makeItem('u2-l1', 'unit2', 'teacher', 'Jobs', "She's a teacher."),
    makeItem('u2-l1', 'unit2', 'student', 'Jobs', "He's a student."),
    makeItem('u2-l1', 'unit2', 'pilot', 'Jobs', "She's a pilot."),
    makeItem('u2-l1', 'unit2', 'cook', 'Jobs', "He's a cook."),
  ],
  'u2-l2': [
    makeItem('u2-l2', 'unit2', 'police officer', 'Jobs', "They're police officers."),
    makeItem('u2-l2', 'unit2', 'firefighter', 'Jobs', "They aren't firefighters."),
    makeItem('u2-l2', 'unit2', 'bus driver', 'Jobs', "They're bus drivers."),
    makeItem('u2-l2', 'unit2', 'soccer player', 'Jobs', "They're soccer players."),
  ],
  'u2-l3': [
    makeItem('u2-l3', 'unit2', 'Excuse me. May I borrow your phone?', 'Story: Oh, Danny', 'Excuse me. May I borrow your phone?', 'phone'),
    makeItem('u2-l3', 'unit2', 'Sure. Here you go.', 'Story: Oh, Danny', 'Sure. Here you go.', 'story-hand'),
    makeItem('u2-l3', 'unit2', 'Thanks.', 'Story: Oh, Danny', 'Thanks.', 'value-kind'),
    makeItem('u2-l3', 'unit2', 'Be careful.', 'Functional Value', 'Be careful.', 'value-careful'),
  ],
  'u2-l4': [
    makeItem('u2-l4', 'unit2', 'hospital', 'Places', "He's at the hospital."),
    makeItem('u2-l4', 'unit2', 'school', 'Places', "She's at school."),
    makeItem('u2-l4', 'unit2', 'home', 'Places', "He's at home."),
    makeItem('u2-l4', 'unit2', 'restaurant', 'Places', "She's at the restaurant."),
  ],

  // CHECK UP 1
  'cu1-review': [
    makeItem('cu1-review', 'checkup1', 'cave', 'Phonics: c', 'c - cave'),
    makeItem('cu1-review', 'checkup1', 'cub', 'Phonics: c', 'c - cub'),
    makeItem('cu1-review', 'checkup1', 'girl', 'Phonics: g', 'g - girl'),
    makeItem('cu1-review', 'checkup1', 'game', 'Phonics: g', 'g - game'),
    makeItem('cu1-review', 'checkup1', 'jam', 'Phonics: j', 'j - jam'),
    makeItem('cu1-review', 'checkup1', 'jug', 'Phonics: j', 'j - jug'),
    makeItem('cu1-review', 'checkup1', 'hippo', 'Phonics: h', 'h - hippo'),
    makeItem('cu1-review', 'checkup1', 'hose', 'Phonics: h', 'h - hose'),
    makeItem('cu1-review', 'checkup1', 'king', 'Phonics: k', 'k - king'),
    makeItem('cu1-review', 'checkup1', 'kitten', 'Phonics: k', 'k - kitten'),
    makeItem('cu1-review', 'checkup1', 'six', 'Phonics: x', 'x - six'),
    makeItem('cu1-review', 'checkup1', 'box', 'Phonics: x', 'x - box'),
  ],

  // UNIT 3 – THINGS TO EAT
  'u3-l1': [
    makeItem('u3-l1', 'unit3', 'soup', 'Food', 'I want soup.'),
    makeItem('u3-l1', 'unit3', 'salad', 'Food', 'She wants salad.'),
    makeItem('u3-l1', 'unit3', 'spaghetti', 'Food', 'He wants spaghetti.'),
    makeItem('u3-l1', 'unit3', 'french fries', 'Food', 'I want french fries.'),
    makeItem('u3-l1', 'unit3', 'steak', 'Food', "He doesn't want steak."),
    makeItem('u3-l1', 'unit3', 'eggs', 'Food', 'She wants eggs.'),
  ],
  'u3-l2': [
    makeItem('u3-l2', 'unit3', 'apple', 'Fruit', 'I have apples.'),
    makeItem('u3-l2', 'unit3', 'banana', 'Fruit', 'He has bananas.'),
    makeItem('u3-l2', 'unit3', 'orange', 'Fruit', 'She has oranges.'),
    makeItem('u3-l2', 'unit3', 'peach', 'Fruit', "I don't have peaches."),
  ],
  'u3-l3': [
    makeItem('u3-l3', 'unit3', 'Do you want an apple?', 'Story: Yes, Please', 'Do you want an apple?', 'apple'),
    makeItem('u3-l3', 'unit3', 'Yes, please.', 'Story: Yes, Please', 'Yes, please.', 'value-polite'),
    makeItem('u3-l3', 'unit3', 'No, thank you.', 'Story: Yes, Please', 'No, thank you.', 'story-no-thanks'),
    makeItem('u3-l3', 'unit3', 'Be polite.', 'Functional Value', 'Be polite.', 'value-polite'),
  ],
  'u3-l4': [
    makeItem('u3-l4', 'unit3', 'milk', 'Dairy Products', 'Do you like milk?'),
    makeItem('u3-l4', 'unit3', 'yogurt', 'Dairy Products', 'Yes, I do. I like yogurt.'),
    makeItem('u3-l4', 'unit3', 'cheese', 'Dairy Products', 'Do you like cheese?'),
    makeItem('u3-l4', 'unit3', 'butter', 'Dairy Products', 'Do you like butter?'),
  ],

  // UNIT 4 – THINGS TO WEAR
  'u4-l1': [
    makeItem('u4-l1', 'unit4', 'shirt', 'Clothes', "He's wearing a white shirt."),
    makeItem('u4-l1', 'unit4', 'dress', 'Clothes', "She's wearing a dress."),
    makeItem('u4-l1', 'unit4', 'skirt', 'Clothes', "She's wearing a skirt."),
    makeItem('u4-l1', 'unit4', 'pants', 'Clothes', "He's wearing gray pants."),
    makeItem('u4-l1', 'unit4', 'socks', 'Clothes', "She's wearing socks."),
    makeItem('u4-l1', 'unit4', 'shoes', 'Clothes', "He's wearing shoes."),
  ],
  'u4-l2': [
    makeItem('u4-l2', 'unit4', 'cap', 'Clothes', "I'm wearing a red cap."),
    makeItem('u4-l2', 'unit4', 'T-shirt', 'Clothes', "I'm wearing a T-shirt.", 't-shirt'),
    makeItem('u4-l2', 'unit4', 'shorts', 'Clothes', "We're wearing green shorts."),
    makeItem('u4-l2', 'unit4', 'sneakers', 'Clothes', "I'm wearing sneakers."),
  ],
  'u4-l3': [
    makeItem('u4-l3', 'unit4', "What's your phone number?", "Story: Where's Mom?", "What's your phone number?", 'phone'),
    makeItem('u4-l3', 'unit4', "It's 829-3071.", "Story: Where's Mom?", "It's 829-3071.", 'phone-number'),
    makeItem('u4-l3', 'unit4', 'Be safe.', 'Functional Value', 'Be safe.', 'value-safe'),
  ],
  'u4-l4': [
    makeItem('u4-l4', 'unit4', 'hat', 'Clothes', 'Is he wearing a hat?'),
    makeItem('u4-l4', 'unit4', 'coat', 'Clothes', 'Is she wearing a coat?'),
    makeItem('u4-l4', 'unit4', 'sweater', 'Clothes', 'Yes, he is. A sweater.'),
    makeItem('u4-l4', 'unit4', 'boots', 'Clothes', 'Yes, she is. Boots.'),
  ],

  // CHECK UP 2
  'cu2-review': [
    makeItem('cu2-review', 'checkup2', 'black', 'Phonics: bl', 'bl - black'),
    makeItem('cu2-review', 'checkup2', 'blob', 'Phonics: bl', 'bl - blob'),
    makeItem('cu2-review', 'checkup2', 'clock', 'Phonics: cl', 'cl - clock'),
    makeItem('cu2-review', 'checkup2', 'clam', 'Phonics: cl', 'cl - clam'),
    makeItem('cu2-review', 'checkup2', 'flag', 'Phonics: fl', 'fl - flag'),
    makeItem('cu2-review', 'checkup2', 'fly', 'Phonics: fl', 'fl - fly'),
    makeItem('cu2-review', 'checkup2', 'brush', 'Phonics: br', 'br - brush'),
    makeItem('cu2-review', 'checkup2', 'bread', 'Phonics: br', 'br - bread'),
    makeItem('cu2-review', 'checkup2', 'crab', 'Phonics: cr', 'cr - crab'),
    makeItem('cu2-review', 'checkup2', 'crayon', 'Phonics: cr', 'cr - crayon'),
    makeItem('cu2-review', 'checkup2', 'frog', 'Phonics: fr', 'fr - frog'),
    makeItem('cu2-review', 'checkup2', 'friend', 'Phonics: fr', 'fr - friend'),
  ],

  // UNIT 5 – THINGS TO DO
  'u5-l1': [
    makeItem('u5-l1', 'unit5', 'read', 'Actions', "I'm reading."),
    makeItem('u5-l1', 'unit5', 'write', 'Actions', "I'm not writing."),
    makeItem('u5-l1', 'unit5', 'draw', 'Actions', "She's drawing."),
    makeItem('u5-l1', 'unit5', 'talk', 'Actions', "He's talking."),
    makeItem('u5-l1', 'unit5', 'sing', 'Actions', "She's singing."),
    makeItem('u5-l1', 'unit5', 'dance', 'Actions', "He's dancing."),
  ],
  'u5-l2': [
    makeItem('u5-l2', 'unit5', 'eat', 'Actions', "We're eating."),
    makeItem('u5-l2', 'unit5', 'drink', 'Actions', "They aren't drinking."),
    makeItem('u5-l2', 'unit5', 'sleep', 'Actions', "They're sleeping."),
    makeItem('u5-l2', 'unit5', 'play', 'Actions', "We're playing."),
  ],
  'u5-l3': [
    makeItem('u5-l3', 'unit5', "Let's play!", "Story: Let's Play!", "Let's play!", 'play'),
    makeItem('u5-l3', 'unit5', 'Good idea!', "Story: Let's Play!", 'Good idea!', 'value-nice'),
    makeItem('u5-l3', 'unit5', 'Be nice.', 'Functional Value', 'Be nice.', 'value-nice'),
  ],
  'u5-l4': [
    makeItem('u5-l4', 'unit5', 'play the guitar', 'Activities', 'Is he playing the guitar?'),
    makeItem('u5-l4', 'unit5', 'listen to music', 'Activities', 'Is she listening to music?'),
    makeItem('u5-l4', 'unit5', 'watch TV', 'Activities', 'Are they watching TV?'),
    makeItem('u5-l4', 'unit5', 'do homework', 'Activities', 'Is he doing homework?'),
  ],

  // UNIT 6 – HOME
  'u6-l1': [
    makeItem('u6-l1', 'unit6', 'bed', 'Things at Home', "There's a bed next to the bookshelf."),
    makeItem('u6-l1', 'unit6', 'bookshelf', 'Things at Home', 'Is there a bookshelf?'),
    makeItem('u6-l1', 'unit6', 'table', 'Things at Home', "There's a table."),
    makeItem('u6-l1', 'unit6', 'sofa', 'Things at Home', "There's a sofa."),
    makeItem('u6-l1', 'unit6', 'clock', 'Things at Home', "There's a clock."),
    makeItem('u6-l1', 'unit6', 'computer', 'Things at Home', "There's a computer."),
  ],
  'u6-l2': [
    makeItem('u6-l2', 'unit6', 'bedroom', 'Rooms', "There's one bed in the bedroom."),
    makeItem('u6-l2', 'unit6', 'bathroom', 'Rooms', 'In the bathroom.'),
    makeItem('u6-l2', 'unit6', 'living room', 'Rooms', 'In the living room.'),
    makeItem('u6-l2', 'unit6', 'kitchen', 'Rooms', 'In the kitchen.'),
  ],
  'u6-l3': [
    makeItem('u6-l3', 'unit6', "The living room's messy!", 'Story: Surprise!', "The living room's messy!", 'living-room'),
    makeItem('u6-l3', 'unit6', "Let's clean up.", 'Story: Surprise!', "Let's clean up.", 'value-helpful'),
    makeItem('u6-l3', 'unit6', 'OK.', 'Story: Surprise!', 'OK.', 'value-helpful'),
    makeItem('u6-l3', 'unit6', 'Be helpful.', 'Functional Value', 'Be helpful.', 'value-helpful'),
  ],
  'u6-l4': [
    makeItem('u6-l4', 'unit6', '0', 'Numbers 0–100', 'Zero', 'num-0'),
    makeItem('u6-l4', 'unit6', '10', 'Numbers 0–100', 'Ten pencils', 'num-10'),
    makeItem('u6-l4', 'unit6', '24', 'Numbers 0–100', 'There are 24 pencils.', 'num-24'),
    makeItem('u6-l4', 'unit6', '50', 'Numbers 0–100', 'Fifty', 'num-50'),
    makeItem('u6-l4', 'unit6', '100', 'Numbers 0–100', 'One hundred', 'num-100'),
  ],

  // CHECK UP 3
  'cu3-review': [
    makeItem('cu3-review', 'checkup3', 'sheep', 'Phonics: sh', 'sh - sheep'),
    makeItem('cu3-review', 'checkup3', 'shell', 'Phonics: sh', 'sh - shell'),
    makeItem('cu3-review', 'checkup3', 'chair', 'Phonics: ch', 'ch - chair'),
    makeItem('cu3-review', 'checkup3', 'chin', 'Phonics: ch', 'ch - chin'),
    makeItem('cu3-review', 'checkup3', 'three', 'Phonics: th', 'th - three'),
    makeItem('cu3-review', 'checkup3', 'think', 'Phonics: th', 'th - think'),
    makeItem('cu3-review', 'checkup3', 'whale', 'Phonics: wh', 'wh - whale'),
    makeItem('cu3-review', 'checkup3', 'wheel', 'Phonics: wh', 'wh - wheel'),
    makeItem('cu3-review', 'checkup3', 'phone', 'Phonics: ph', 'ph - phone'),
    makeItem('cu3-review', 'checkup3', 'photo', 'Phonics: ph', 'ph - photo'),
  ],

  // UNIT 7 – MY DAY
  'u7-l1': [
    makeItem('u7-l1', 'unit7', "one o'clock", 'Time', "It's one o'clock.", 'clock-100'),
    makeItem('u7-l1', 'unit7', 'one fifteen', 'Time', "It's one fifteen.", 'clock-115'),
    makeItem('u7-l1', 'unit7', 'one thirty', 'Time', "It's one thirty.", 'clock-130'),
    makeItem('u7-l1', 'unit7', 'one forty-five', 'Time', "It's one forty-five.", 'clock-145'),
    makeItem('u7-l1', 'unit7', "two o'clock", 'Time', "It's two o'clock.", 'clock-200'),
  ],
  'u7-l2': [
    makeItem('u7-l2', 'unit7', 'breakfast', 'Meals', "I eat breakfast at seven o'clock."),
    makeItem('u7-l2', 'unit7', 'lunch', 'Meals', "He eats lunch at twelve o'clock."),
    makeItem('u7-l2', 'unit7', 'snack', 'Meals', "She eats a snack at three o'clock."),
    makeItem('u7-l2', 'unit7', 'dinner', 'Meals', "We eat dinner at six o'clock."),
  ],
  'u7-l3': [
    makeItem('u7-l3', 'unit7', 'What time is it?', 'Story: Time for Bed', 'What time is it?', 'clock-800'),
    makeItem('u7-l3', 'unit7', "It's eight o'clock.", 'Story: Time for Bed', "It's eight o'clock.", 'clock-800'),
    makeItem('u7-l3', 'unit7', "It's time for bed.", 'Story: Time for Bed', "It's time for bed.", 'bed'),
    makeItem('u7-l3', 'unit7', 'Be healthy.', 'Functional Value', 'Be healthy.', 'value-healthy'),
  ],
  'u7-l4': [
    makeItem('u7-l4', 'unit7', 'wake up', 'Daily Routine', "He wakes up at seven o'clock in the morning."),
    makeItem('u7-l4', 'unit7', 'go to school', 'Daily Routine', "She goes to school at eight o'clock."),
    makeItem('u7-l4', 'unit7', 'come home', 'Daily Routine', "He comes home at three o'clock."),
    makeItem('u7-l4', 'unit7', 'go to bed', 'Daily Routine', "She goes to bed at eight o'clock."),
  ],

  // UNIT 8 – MY WEEK
  'u8-l1': [
    makeItem('u8-l1', 'unit8', 'science', 'Subjects', 'His favorite subject is science.'),
    makeItem('u8-l1', 'unit8', 'art', 'Subjects', 'Her favorite subject is art.'),
    makeItem('u8-l1', 'unit8', 'math', 'Subjects', 'His favorite subject is math.'),
    makeItem('u8-l1', 'unit8', 'P.E.', 'Subjects', 'Her favorite subject is P.E.', 'pe'),
    makeItem('u8-l1', 'unit8', 'music', 'Subjects', 'His favorite subject is music.'),
    makeItem('u8-l1', 'unit8', 'social studies', 'Subjects', 'Her favorite subject is social studies.'),
  ],
  'u8-l2': [
    makeItem('u8-l2', 'unit8', 'karate class', 'Classes', 'Danny goes to karate class on Mondays.'),
    makeItem('u8-l2', 'unit8', 'dance class', 'Classes', 'She goes to dance class on Tuesdays.'),
    makeItem('u8-l2', 'unit8', 'swimming class', 'Classes', 'He goes to swimming class on Wednesdays.'),
    makeItem('u8-l2', 'unit8', 'English class', 'Classes', 'We go to English class on Thursdays.'),
  ],
  'u8-l3': [
    makeItem('u8-l3', 'unit8', 'Good-bye!', 'Story: A Friend', 'Good-bye!', 'value-friendly'),
    makeItem('u8-l3', 'unit8', 'See you!', 'Story: A Friend', 'See you!', 'value-friendly'),
    makeItem('u8-l3', 'unit8', 'Bye!', 'Story: A Friend', 'Bye!', 'value-friendly'),
    makeItem('u8-l3', 'unit8', 'Be friendly.', 'Functional Value', 'Be friendly.', 'value-friendly'),
  ],
  'u8-l4': [
    makeItem('u8-l4', 'unit8', 'Brazil', 'Countries', "He's from Brazil."),
    makeItem('u8-l4', 'unit8', 'Canada', 'Countries', "She's from Canada."),
    makeItem('u8-l4', 'unit8', 'Egypt', 'Countries', "He's from Egypt."),
    makeItem('u8-l4', 'unit8', 'South Korea', 'Countries', "She's from South Korea."),
  ],

  // CHECK UP 4
  'cu4-review': [
    makeItem('cu4-review', 'checkup4', 'rain', 'Phonics: ai', 'ai - rain'),
    makeItem('cu4-review', 'checkup4', 'play', 'Phonics: ay', 'ay - play'),
    makeItem('cu4-review', 'checkup4', 'beach', 'Phonics: ea', 'ea - beach'),
    makeItem('cu4-review', 'checkup4', 'candy', 'Phonics: y', 'y - candy'),
    makeItem('cu4-review', 'checkup4', 'cry', 'Phonics: y', 'y - cry'),
    makeItem('cu4-review', 'checkup4', 'pie', 'Phonics: ie', 'ie - pie'),
    makeItem('cu4-review', 'checkup4', 'glue', 'Phonics: ue', 'ue - glue'),
    makeItem('cu4-review', 'checkup4', 'juice', 'Phonics: ui', 'ui - juice'),
  ],

  // YLE PRACTICE (Sample core review deck across Units 1-8)
  'yle-main': [
    makeItem('yle-main', 'unit1', 'happy', 'Unit 1: Feelings', "I'm happy."),
    makeItem('yle-main', 'unit2', 'doctor', 'Unit 2: Jobs', "She's a doctor."),
    makeItem('yle-main', 'unit3', 'spaghetti', 'Unit 3: Food', 'I want spaghetti.'),
    makeItem('yle-main', 'unit4', 'sneakers', 'Unit 4: Clothes', "I'm wearing sneakers."),
    makeItem('yle-main', 'unit5', 'play the guitar', 'Unit 5: Activities', 'Is he playing the guitar?'),
    makeItem('yle-main', 'unit6', 'bookshelf', 'Unit 6: Home', "There's a bed next to the bookshelf."),
    makeItem('yle-main', 'unit7', 'breakfast', 'Unit 7: Meals', "I eat breakfast at seven o'clock."),
    makeItem('yle-main', 'unit8', 'Brazil', 'Unit 8: Countries', "He's from Brazil."),
  ],
};

export function getLessonVocabulary(lesson: LessonNode): VocabularyItem[] {
  return VOCABULARY_CATALOG[lesson.id] || [];
}
