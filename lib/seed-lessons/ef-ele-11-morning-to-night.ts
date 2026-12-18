/**
 * EF-ELE (English File Elementary), 11-dars — «From morning to night».
 * Kun tartibi (wake up, get dressed, get home, go to bed …), vaqt iboralari.
 * Grammatika: vaqt predloglari (at / in / on) va joy predloglari (at / in / to).
 * English File 4th ed. Elementary, 4B asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
  hearing,
  listen,
  mistake,
  pairs,
  phrases,
  reading,
  say,
  sentences,
  trueFalse,
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:englishfile-ele/audio/${n}.mp3`;

export const EF_ELE_11_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("⏰", "wake up", "ˌweɪk ˈʌp|weyk ap", "ibora", "Uyg'onmoq", "Stop sleeping.", "I wake up at 6.30.", "Soat 6:30 da uyg'onaman."),
      w("🛏️", "get up", "ˌɡet ˈʌp|get ap", "ibora", "O'rnidan turmoq", "Leave your bed in the morning.", "I get up at seven.", "Soat yettida o'rnimdan turaman."),
      w("🚿", "have a shower", "ˌhæv ə ˈʃaʊə|hev a shaua", "ibora", "Dush qabul qilmoq", "Wash your body under water.", "I have a shower in the morning.", "Ertalab dush qabul qilaman."),
      w("👕", "get dressed", "ˌɡet ˈdrest|get drest", "ibora", "Kiyinmoq", "Put on your clothes.", "I get dressed after breakfast.", "Nonushtadan keyin kiyinaman."),
      w("🥣", "have breakfast", "ˌhæv ˈbrekfəst|hev brekfast", "ibora", "Nonushta qilmoq", "Eat the first meal of the day.", "I have breakfast at seven.", "Soat yettida nonushta qilaman."),
      w("🚶", "go to work", "ˌɡəʊ tə ˈwɜːk|gou ta wook", "ibora", "Ishga bormoq", "Travel to the place where you work.", "I go to work by bus.", "Ishga avtobusda boraman."),
      w("🏢", "get to work", "ˌɡet tə ˈwɜːk|get ta wook", "ibora", "Ishga yetib kelmoq", "Arrive at the place where you work.", "I get to work at 7.00.", "Ishga soat 7:00 da yetib kelaman."),
      w("🥪", "have lunch", "ˌhæv ˈlʌntʃ|hev lanch", "ibora", "Tushlik qilmoq", "Eat the meal in the middle of the day.", "I have lunch at my desk.", "Tushlikni ish stolimda qilaman."),
      w("☕", "have a coffee", "ˌhæv ə ˈkɒfi|hev a kofi", "ibora", "Qahva ichmoq", "Drink a cup of coffee.", "We have a coffee at eleven.", "Soat o'n birda qahva ichamiz."),
      w("🏁", "finish work", "ˌfɪnɪʃ ˈwɜːk|finish wook", "ibora", "Ishni tugatmoq", "Stop working at the end of the day.", "What time do you finish work?", "Ishni soat nechada tugatasan?"),
      w("🏠", "go home", "ˌɡəʊ ˈhəʊm|gou houm", "ibora", "Uyga bormoq", "Travel back to your house.", "I go home at five.", "Soat beshda uyga ketaman."),
      w("🏡", "get home", "ˌɡet ˈhəʊm|get houm", "ibora", "Uyga yetib kelmoq", "Arrive at your house.", "I get home at six.", "Uyga soat oltida yetib kelaman."),
      w("🍲", "make the dinner", "ˌmeɪk ðə ˈdɪnə|meyk za dina", "ibora", "Kechki ovqat qilmoq", "Cook the evening meal.", "I make the dinner.", "Kechki ovqatni men qilaman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🍽️", "have dinner", "ˌhæv ˈdɪnə|hev dina", "ibora", "Kechki ovqatlanmoq", "Eat the evening meal.", "At home, I have dinner with my son.", "Uyda o'g'lim bilan kechki ovqatlanaman."),
      w("🛋️", "relax", "rɪˈlæks|rileks", "fe'l", "Dam olmoq", "Rest and do nothing difficult.", "What do you do to relax?", "Dam olish uchun nima qilasan?"),
      w("🛌", "go to bed", "ˌɡəʊ tə ˈbed|gou ta bed", "ibora", "Uxlashga yotmoq", "Get into your bed at night.", "I go to bed at ten.", "Soat o'nda uxlashga yotaman."),
      w("😴", "go to sleep", "ˌɡəʊ tə ˈsliːp|gou ta sliip", "ibora", "Uxlab qolmoq", "Start sleeping.", "I'm so tired I go to sleep straight away.", "Shunchalik charchaymanki, darrov uxlab qolaman."),
      w("🛒", "go shopping", "ˌɡəʊ ˈʃɒpɪŋ|gou shoping", "ibora", "Xarid qilgani bormoq", "Go to shops to buy things.", "We go shopping on Saturdays.", "Shanba kunlari xaridga boramiz."),
      w("🐕", "take the dog for a walk", "ˌteɪk ðə ˌdɒɡ fər ə ˈwɔːk|teyk za dog far a wook", "ibora", "Itni sayrga olib chiqmoq", "Go out with your dog.", "I take the dog for a walk after dinner.", "Kechki ovqatdan keyin itni sayrga olib chiqaman."),
      w("⏸️", "have a break", "ˌhæv ə ˈbreɪk|hev a breyk", "ibora", "Tanaffus qilmoq", "Stop working for a short time.", "After that, I don't have a break.", "Shundan keyin tanaffus qilmayman."),
      w("⏳", "spend time", "ˌspend ˈtaɪm|spend taym", "ibora", "Vaqt o'tkazmoq", "Use your time to be with people or do things.", "I like to spend time with my family.", "Oilam bilan vaqt o'tkazishni yoqtiraman."),
      w("🌅", "early", "ˈɜːli|ooli", "sifat/ravish", "Erta", "Before the usual time.", "Half past seven is early for me.", "Yetti yarim men uchun erta."),
      w("🌃", "late", "leɪt|leyt", "sifat/ravish", "Kech", "After the usual time.", "I play the piano late at night.", "Kechasi kech pianino chalaman."),
      w("🏃‍♀️", "busy", "ˈbɪzi|bizi", "sifat", "Band", "With a lot of things to do.", "My mother has a very busy life.", "Onamning hayoti juda band."),
      w("📋", "typical", "ˈtɪpɪkl|tipikl", "sifat", "Odatdagi, odatiy", "Normal, usual.", "Can you describe a typical day?", "Odatdagi kuningni tasvirlab bera olasanmi?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌄", "in the morning", "ɪn ðə ˈmɔːnɪŋ|in za mooning", "ibora", "Ertalab", "Between the night and 12 o'clock.", "I have a shower in the morning.", "Ertalab dush qabul qilaman."),
      w("🌞", "in the afternoon", "ɪn ði ˌɑːftəˈnuːn|in zi aaftanuun", "ibora", "Tushdan keyin", "Between 12 o'clock and the evening.", "I have two lessons in the afternoon.", "Tushdan keyin ikkita darsim bor."),
      w("🌆", "in the evening", "ɪn ði ˈiːvnɪŋ|in zi iivning", "ibora", "Kechqurun", "The time after work and before night.", "Do you watch TV in the evening?", "Kechqurun televizor ko'rasanmi?"),
      w("🌙", "at night", "ət ˈnaɪt|at nayt", "ibora", "Kechasi", "When it's dark and people sleep.", "Sometimes she works at night.", "Ba'zan u kechasi ishlaydi."),
      w("🎉", "at the weekend", "ət ðə ˌwiːkˈend|at za wiikend", "ibora", "Dam olish kunlari", "On Saturday and Sunday.", "I often work at the weekend, too.", "Ko'pincha dam olish kunlari ham ishlayman."),
      w("📅", "on Tuesdays", "ɒn ˈtjuːzdeɪz|on tyuuzdeyz", "ibora", "Seshanba kunlari", "Every Tuesday.", "I sing in the school choir on Tuesdays.", "Seshanba kunlari maktab xorida qo'shiq aytaman."),
      w("💼", "at work", "ət ˈwɜːk|at wook", "ibora", "Ishda", "In the place where you work.", "What does she do when she's at work?", "U ishda nima qiladi?"),
      w("🏠", "at home", "ət ˈhəʊm|at houm", "ibora", "Uyda", "In your house.", "At home, I have dinner with my family.", "Uyda oilam bilan kechki ovqatlanaman."),
      w("🏫", "at school", "ət ˈskuːl|at skuul", "ibora", "Maktabda", "In the school building.", "I have lunch at school.", "Tushlikni maktabda qilaman."),
      w("🚌", "by bus", "baɪ ˈbʌs|bay bas", "ibora", "Avtobusda", "Using a bus to travel.", "My sister goes to work by bus.", "Opam ishga avtobusda boradi."),
      w("🔁", "every day", "ˌevri ˈdeɪ|evri dey", "ibora", "Har kuni", "On all days.", "We speak on the phone every day.", "Har kuni telefonda gaplashamiz."),
      w("↔️", "between", "bɪˈtwiːn|bitwiin", "predlog", "Orasida", "In the time from one point to another.", "I get up between 6.00 and 6.30.", "6:00 bilan 6:30 orasida turaman."),
    ],
  },
];

const BAKER = `THE BAKER OF SAMARKAND
Javlon is 32. He's a baker and he has a small bakery in the centre of Samarkand.
His day starts very early. He gets up at three o'clock in the morning — "It's dark and everybody is asleep!" he says. He doesn't have breakfast at home. He gets to work at half past three and he makes the bread. The shop opens at six, and people come for hot bread before work.
Javlon finishes work at two in the afternoon. He goes home by bus, has lunch with his wife and then he sleeps for two hours. In the evening he plays football with his friends or takes the dog for a walk. He goes to bed at nine.
"At the weekend I don't work on Sundays," he says. "I get up late — at seven!"`;
const read = reading(BAKER);
const tf = trueFalse(BAKER);

export const EF_ELE_11_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("I get up at seven.", ["I get up at seven.", "I get up at eleven.", "I go up at seven.", "I get up at seven-thirty."]),
      listen("She gets dressed after breakfast.", ["She gets dressed after breakfast.", "She gets dressed before breakfast.", "She has dressed after breakfast.", "She gets dressed after lunch."]),
      listen("We go shopping on Saturdays.", ["We go shopping on Saturdays.", "We go shopping on Sundays.", "We go shopping at Saturday.", "We're going shopping on Saturday."]),
      listen("He gets home at six.", ["He gets home at six.", "He goes home at six.", "He gets home at seven.", "He gets home at sixty."]),
      listen("I usually go to sleep straight away.", ["I usually go to sleep straight away.", "I usually go to bed straight away.", "I usually go to sleep right away.", "I always go to sleep straight away."]),
    ],
  },
  {
    title: "Linking",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the sentences. People link the words together. Choose the missing word.",
    questions: [
      gaps(track("4.10"), [
        ["I get up at ___.", "seven", "eleven", "six"],
        ["I have a ___.", "shower", "sandwich", "coffee"],
        ["I go to ___.", "work", "bed", "school"],
        ["I have a sandwich for ___.", "lunch", "breakfast", "dinner"],
        ["I get home at ___.", "six", "seven", "ten"],
        ["I make the ___.", "dinner", "lunch", "bed"],
        ["I go to bed at ___.", "ten", "eleven", "nine"],
        ["What a ___!", "life", "day", "night"],
      ]),
    ],
  },
  {
    title: "Darius's day",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Darius, a 17-year-old student in London, talking about his day. Answer the questions.",
    questions: [
      hearing(track("4.11"))("What time does Darius get up?", ["At about half past seven", "At seven", "At six", "At eight"]),
      hearing(track("4.11"))("What does he have for breakfast?", ["Cereal and milk, and bread with honey or jam", "Nothing", "Eggs and coffee", "Only coffee"]),
      hearing(track("4.11"))("How does he go to school?", ["By Tube", "He walks.", "By bus", "By car"]),
      hearing(track("4.11"))("What time does he usually get to school?", ["At about twenty past eight", "At nine", "At half past eight", "At eight"]),
      hearing(track("4.11"))("Where does he have lunch?", ["At school", "At home", "In a café", "In the park"]),
      hearing(track("4.11"))("What does he say about the school food?", ["It's really good.", "It's terrible.", "It's OK.", "He doesn't eat it."]),
      hearing(track("4.11"))("What does he do on Thursdays?", ["He plays percussion in the orchestra.", "He sings in the choir.", "He plays football.", "He studies in the library."]),
      hearing(track("4.11"))("How much homework does he do?", ["Two or three hours", "One hour", "Thirty minutes", "Four hours"]),
      hearing(track("4.11"))("Does he watch TV in the evening?", ["No, never. He doesn't have time.", "Yes, every evening.", "Sometimes.", "Only at the weekend."]),
      hearing(track("4.11"))("What time does he go to bed?", ["At about half past ten", "At ten", "At eleven", "At midnight"]),
    ],
  },
  {
    title: "at, in, on, or to?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to some sentences from Darius's day. Choose the missing word.",
    questions: [
      gaps(track("4.12"), [
        ["I get up ___ 7.30.", "at", "in", "on"],
        ["I usually go ___ school by Tube.", "to", "at", "in"],
        ["I have lunch ___ school.", "at", "to", "on"],
        ["I usually have two or three lessons ___ the afternoon.", "in", "on", "at"],
        ["I sing in the school choir ___ Tuesdays.", "on", "in", "at"],
      ]),
    ],
  },
  {
    title: "Prepositions of time",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose at, in, or on.",
    questions: [
      say("I get up ___ seven o'clock.", ["at", "in", "on"]),
      say("We go shopping ___ Saturday.", ["on", "in", "at"]),
      say("I have a shower ___ the morning.", ["in", "on", "at"]),
      say("She works ___ night.", ["at", "in", "on"]),
      say("They relax ___ the weekend.", ["at", "on", "in"]),
      say("My birthday is ___ March.", ["in", "on", "at"]),
      say("I watch TV ___ the evening.", ["in", "at", "on"]),
      say("The lesson is ___ Monday morning.", ["on", "in", "at"]),
    ],
  },
  {
    title: "Prepositions of place",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct preposition.",
    questions: [
      say("I go ___ work by bus.", ["to", "at", "in"]),
      say("She has lunch ___ work.", ["at", "to", "on"]),
      say("He lives ___ Tashkent.", ["in", "at", "to"]),
      say("What time do you get ___ school?", ["to", "at", "in"]),
      say("I'm ___ home this evening.", ["at", "in", "to"]),
      say("I get home ___ six.", ["at", "to", "in"]),
      say("My sister works ___ a hospital.", ["in", "to", "on"]),
    ],
  },
  {
    title: "get, have, or go?",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write get, have, or go.",
    questions: written([
      ["___ dressed", "get"],
      ["___ a shower", "have"],
      ["___ to bed", "go"],
      ["___ breakfast", "have"],
      ["___ home (arrive at your house)", "get"],
      ["___ shopping", "go"],
      ["___ up", "get"],
      ["___ a break", "have"],
    ]),
  },
  {
    title: "Daily routine",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the two parts of the phrases.",
    questions: pairs([
      ["wake|up", "have|a shower", "get|dressed", "go|to work"],
      ["make|the dinner", "take the dog|for a walk", "go|to sleep", "spend|time with your family"],
    ]),
  },
  {
    title: "The baker of Samarkand",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Answer the questions.",
    questions: [
      read("What does Javlon do?", ["He's a baker.", "He's a taxi driver.", "He's a teacher.", "He's a chef."]),
      read("What time does he get up?", ["At three o'clock in the morning", "At half past three", "At six", "At seven"]),
      read("What time does the shop open?", ["At six", "At three", "At half past three", "At two"]),
      read("How does he go home?", ["By bus", "By car", "He walks.", "By Tube"]),
      read("What does he do after lunch?", ["He sleeps for two hours.", "He plays football.", "He makes bread.", "He goes shopping."]),
      read("What time does he go to bed?", ["At nine", "At ten", "At eleven", "At two"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Javlon has breakfast at home.", false, "He doesn't have breakfast at home."),
      tf("He gets to work at half past three.", true),
      tf("He finishes work in the evening.", false, "He finishes work at two in the afternoon."),
      tf("He has lunch with his wife.", true),
      tf("On Sundays he gets up at seven.", true),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I get up *in seven o'clock.", "Times: at seven o'clock."),
      mistake("We go shopping *in Saturday.", "Days: on Saturday."),
      mistake("She works *in night.", "at night."),
      mistake("I go *at work by bus.", "Movement: go to work."),
      mistake("He has lunch *to school.", "Place: at school."),
      mistake("I have a shower *on the morning.", "Parts of the day: in the morning."),
      mistake("They relax *in the weekend.", "British English: at the weekend."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "He has breakfast and then he goes to school.",
      "I usually have lunch at school.",
      "What time do you get up?",
      "I go to bed at about half past ten.",
      "She works at the weekend, too.",
      "I spend a lot of time with my son.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Link the words together.",
    questions: phrases([
      "I get up at seven.",
      "I have a shower.",
      "I have a sandwich for lunch.",
      "I get home at six.",
      "I go to bed at ten.",
      "What a life!",
    ]),
  },
];
