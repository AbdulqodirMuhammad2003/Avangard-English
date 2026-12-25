/**
 * EF-ELE (English File Elementary), 36-dars — «The English File interview».
 * Intervyu so'zlari (actor, biography, tidy, housework, abilities …).
 * Grammatika: takrorlash — savol tuzish (do / does / did, be, can, have, going to).
 * English File 4th ed. Elementary, 12C asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 * «Judi Dench — a life in acting» hujjatli filmi YouTube ro'yxatida yo'q.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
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

export const EF_ELE_36_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🎙️", "interview", "ˈɪntəvjuː|intavyuu", "ot", "Intervyu, suhbat", "A meeting where somebody asks another person questions.", "Read the interview with Sir Ian McKellen.", "Ser Ian Makkellen bilan intervyuni o'qing."),
      w("🎭", "actor", "ˈæktə|ekta", "ot", "Aktyor", "A person who acts in films or plays.", "He became an actor when he was a student.", "U talabalik paytida aktyor bo'ldi."),
      w("📘", "biography", "baɪˈɒɡrəfi|bayografi", "ot", "Biografiya, tarjimai hol", "A book about somebody's life.", "I'm reading a biography of a famous singer.", "Mashhur qo'shiqchining tarjimai holini o'qiyapman."),
      w("🧹", "tidy", "ˈtaɪdi|taydi", "sifat", "Tartibli, ozoda", "With everything in the right place.", "Are you tidy or untidy?", "Sen tartiblimisan yoki betartib?"),
      w("🗑️", "untidy", "ʌnˈtaɪdi|antaydi", "sifat", "Betartib", "Not tidy.", "My desk is very untidy.", "Stolim juda betartib."),
      w("🧺", "housework", "ˈhaʊswɜːk|hauswook", "ot", "Uy ishlari", "Cleaning, washing, cooking, etc. at home.", "Did you do a lot of housework last week?", "O'tgan hafta ko'p uy ishi qildingmi?"),
      w("🎹", "musical instrument", "ˌmjuːzɪkl ˈɪnstrəmənt|myuuzikl instramant", "ibora", "Musiqa asbobi", "Something you play to make music, e.g. a piano.", "Can you play a musical instrument?", "Biror musiqa asbobini chala olasanmi?"),
      w("🧩", "relax", "rɪˈlæks|rileks", "fe'l", "Dam olmoq", "Rest and do something you enjoy.", "How do you relax? — I enjoy a late-night Sudoku.", "Qanday dam olasan? — Kech kechqurun sudoku yechishni yoqtiraman."),
      w("🌇", "lifestyle", "ˈlaɪfstaɪl|layfstayl", "ot", "Turmush tarzi", "The way you live.", "Questions about your lifestyle.", "Turmush tarzing haqida savollar."),
      w("💪", "ability", "əˈbɪləti|abilati", "ot", "Qobiliyat", "Something you can do.", "Singing is not my best ability!", "Qo'shiq aytish mening eng kuchli qobiliyatim emas!"),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("❓", "What", "wɒt|wot", "so'roq", "Nima", "Asks about a thing.", "What do you usually do in the morning?", "Ertalab odatda nima qilasan?"),
      w("📍", "Where", "weə|wea", "so'roq", "Qayerda, qayerga", "Asks about a place.", "Where did you go for your last holiday?", "Oxirgi ta'tilingda qayerga bording?"),
      w("⏰", "When", "wen|wen", "so'roq", "Qachon", "Asks about a time.", "When did you first read The Lord of the Rings?", "«Uzuklar hukmdori»ni birinchi marta qachon o'qigansiz?"),
      w("🤷", "Why", "waɪ|way", "so'roq", "Nega", "Asks about a reason.", "Why are you learning English?", "Nega ingliz tilini o'rganyapsan?"),
      w("🛠️", "How", "haʊ|hau", "so'roq", "Qanday", "Asks about the way.", "How do you relax?", "Qanday dam olasan?"),
      w("👤", "Who", "huː|huu", "so'roq", "Kim", "Asks about a person.", "Who is your favourite historical character?", "Sevimli tarixiy shaxsing kim?"),
      w("🕐", "What time", "ˌwɒt ˈtaɪm|wot taym", "so'roq", "Soat nechada", "Asks about the time on a clock.", "What time do you usually get up?", "Odatda soat nechada turasan?"),
      w("⏳", "How much time", "ˌhaʊ ˌmʌtʃ ˈtaɪm|hau mach taym", "so'roq", "Qancha vaqt", "Asks about an amount of time.", "How much time do you spend a day on the internet?", "Kuniga internetda qancha vaqt o'tkazasan?"),
      w("📚", "What kind of", "ˌwɒt ˈkaɪnd əv|wot kaynd av", "so'roq", "Qanday turdagi", "Asks about the type of something.", "What kind of music do you like?", "Qanday musiqani yoqtirasan?"),
      w("🔢", "How many", "ˌhaʊ ˈmeni|hau meni", "so'roq", "Nechta", "Asks about a number.", "How many languages do you speak?", "Nechta tilda gaplashasan?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🎻", "classical music", "ˌklæsɪkl ˈmjuːzɪk|klesikl myuuzik", "ibora", "Klassik musiqa", "Music by composers like Mozart.", "I enjoy classical music and pop.", "Klassik musiqa va popni yoqtiraman."),
      w("🎷", "jazz", "dʒæz|jez", "ot", "Jaz", "A kind of music from America.", "My favourite kind of music is jazz.", "Mening sevimli musiqam — jaz."),
      w("🏛️", "historical character", "hɪˌstɒrɪkl ˈkærəktə|histarikl kerakta", "ibora", "Tarixiy shaxs", "A famous person from history.", "Amir Temur is my favourite historical character.", "Amir Temur — mening sevimli tarixiy shaxsim."),
      w("🐕", "pet", "pet|pet", "ot", "Uy hayvoni", "An animal that lives with you, e.g. a cat.", "Do you have any pets? — I love dogs, but I can't have one. I'd like a pet.", "Uy hayvoning bormi? — Itlarni yaxshi ko'raman, lekin ololmayman. Uy hayvonim bo'lishini xohlardim."),
      w("🏞️", "countryside", "ˈkʌntrisaɪd|kantrisayd", "ot", "Qishloq tabiati", "Land outside towns with fields and trees.", "The best thing was discovering the countryside of New Zealand.", "Eng zo'ri Yangi Zelandiya tabiatini kashf etish edi."),
      w("🏠", "away from home", "əˌweɪ frəm ˈhəʊm|awey fram houm", "ibora", "Uydan uzoqda", "Not at your house for a long time.", "The worst thing was living away from home for a year.", "Eng yomoni bir yil uydan uzoqda yashash edi."),
      w("💼", "first job", "ˌfɜːst ˈdʒɒb|foost job", "ibora", "Birinchi ish", "The first work you did for money.", "What was your first job?", "Birinchi ishing nima edi?"),
      w("🎬", "film", "fɪlm|film", "fe'l", "Suratga olmoq (kino)", "Make a film or video.", "They're going to film the next part in New Zealand.", "Keyingi qismini Yangi Zelandiyada suratga olishadi."),
      w("📩", "letters", "ˈletəz|letaz", "ot", "Xatlar", "Messages on paper that you send.", "I always have too many letters on my desk.", "Stolimda doim xatlar juda ko'p bo'ladi."),
      w("🌉", "view", "vjuː|vyuu", "ot", "Manzara", "What you can see from a place.", "I love the river and the view from the bridge.", "Daryoni va ko'prikdan ochiladigan manzarani yaxshi ko'raman."),
    ],
  },
];

const INTERVIEW = `AN INTERVIEW WITH SIR IAN McKELLEN (adapted)
What time do you usually get up? If I'm working, I get up one hour before I have to leave the house. If not, I get up at about ten.
How much time do you spend on the internet? Three or four hours a day — emails, the news… The internet is a wonderful encyclopaedia.
Do you have any pets? I love dogs, but I can't have one because I'm often away from home.
What languages do you speak? Only English, but I remember a little of the French I learned at school.
Where are you going to go for your next holiday? To India, for the first time, in February.
What was your first job? I was a student at Cambridge University in 1959. I played small parts in audio recordings of Shakespeare's plays.`;
const read = reading(INTERVIEW);
const tf = trueFalse(INTERVIEW);

export const EF_ELE_36_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("What do you usually do in the morning?", ["What do you usually do in the morning?", "What did you do in the morning?", "What are you doing in the morning?", "What do you usually do in the evening?"]),
      listen("Where are you going to go for your next holiday?", ["Where are you going to go for your next holiday?", "Where did you go for your last holiday?", "Where do you go on holiday?", "When are you going to go on holiday?"]),
      listen("Have you ever been to Britain or the USA?", ["Have you ever been to Britain or the USA?", "Did you go to Britain or the USA?", "Have you ever been to Britain and the USA?", "Are you going to go to Britain or the USA?"]),
      listen("Can you play a musical instrument?", ["Can you play a musical instrument?", "Do you play a musical instrument?", "Could you play a musical instrument?", "Can you play the piano?"]),
      listen("What's the most beautiful place you've ever been to?", ["What's the most beautiful place you've ever been to?", "What was the most beautiful place you went to?", "What's the best place you've ever been to?", "Where's the most beautiful place you've been?"]),
    ],
  },
  {
    title: "Question formation",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the questions and choose the missing word.",
    questions: [
      gaps(track("12.13"), [
        ["What ___ you usually do in the morning?", "do", "did", "are"],
        ["How ___ you relax?", "do", "are", "did"],
        ["What ___ you do last weekend?", "did", "do", "have"],
        ["What's your favourite room in your home? ___ you tidy or untidy?", "Are", "Do", "Have"],
        ["___ you do a lot of housework last week?", "Did", "Do", "Have"],
        ["What languages ___ you speak?", "can", "are", "did"],
        ["Why ___ you learning English?", "are", "do", "can"],
        ["Where ___ you go for your last holiday?", "did", "are", "have"],
        ["What kind of TV programmes ___ you like watching?", "do", "are", "did"],
        ["What films ___ you seen recently?", "have", "did", "are"],
      ]),
    ],
  },
  {
    title: "Question words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the question words to the answers.",
    questions: pairs([
      ["Where?|In Tashkent.", "When?|Last summer.", "Who?|My sister.", "Why?|Because I like it."],
      ["What time?|At seven o'clock.", "How many?|Three.", "How much?|20,000 so'm.", "How?|By bus."],
    ]),
  },
  {
    title: "Complete the questions",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the missing word: 's, are, can, do, did or have.",
    questions: [
      say("What ___ your favourite time of year?", ["'s", "are", "do", "did"]),
      say("What book ___ you reading at the moment?", ["are", "do", "have", "did"]),
      say("Where ___ you going to go for your next holiday?", ["are", "do", "did", "have"]),
      say("___ you sing or play a musical instrument?", ["Can", "Are", "Have", "Did"]),
      say("___ you ever been to Britain or the USA?", ["Have", "Did", "Are", "Do"]),
      say("What ___ the most beautiful place you've ever been to?", ["'s", "are", "did", "have"]),
      say("Where ___ you go for your last holiday?", ["did", "have", "are", "do"]),
    ],
  },
  {
    title: "Write the question",
    skill: "Grammar",
    kind: "type",
    instructions: "Complete the question with one word.",
    questions: written([
      ["What time ___ you get up yesterday?", "did"],
      ["___ she like jazz?", "Does"],
      ["How many brothers ___ you got?", "have"],
      ["___ you going to study tonight?", "Are"],
      ["Where ___ your parents from?", "are"],
      ["___ you swim?", "Can"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each question has one wrong word. Tap it.",
    questions: [
      mistake("Where *you live?", "Where do you live?"),
      mistake("What time *did you got up?", "did + get: What time did you get up?"),
      mistake("*Do you going to travel?", "Are you going to…?"),
      mistake("*Does he can swim?", "Can he swim?"),
      mistake("Why *you are learning English?", "Why are you learning…?"),
      mistake("*Did you ever been to India?", "Have you ever been…?"),
    ],
  },
  {
    title: "Which tense?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct question.",
    questions: [
      say("You want to know about yesterday:", ["What did you do yesterday?", "What do you do yesterday?", "What have you done yesterday?", "What are you doing yesterday?"]),
      say("You want to know about now:", ["What are you doing?", "What do you doing?", "What did you do?", "What you are doing?"]),
      say("You want to know about plans:", ["What are you going to do tomorrow?", "What did you do tomorrow?", "What you going to do tomorrow?", "What do you going to do tomorrow?"]),
      say("You want to know about life experience:", ["Have you ever been to Paris?", "Did you ever been to Paris?", "Are you ever been to Paris?", "Have you ever went to Paris?"]),
      say("You want to know about habits:", ["How often do you go to the gym?", "How often are you go to the gym?", "How often you go to the gym?", "How often did you went to the gym?"]),
    ],
  },
  {
    title: "An interview with Sir Ian McKellen",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the interview. Answer the questions.",
    questions: [
      read("When does he get up if he isn't working?", ["At about ten", "One hour before he leaves", "Very early", "At seven"]),
      read("Why can't he have a dog?", ["He's often away from home.", "He doesn't like dogs.", "His flat is small.", "He hasn't got time."]),
      read("Where is he going to go on holiday?", ["India", "France", "New Zealand", "Cambridge"]),
      read("What was his first job?", ["Small parts in audio recordings of Shakespeare's plays", "A teacher", "Gandalf", "A writer"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the interview again. Are the sentences true or false?",
    questions: [
      tf("He became an actor when he was a student.", true),
      tf("He gets up early every day.", false, "If he isn't working, he gets up at about ten."),
      tf("He spends a long time on the internet every day.", true),
      tf("He's been to India many times.", false, "He's going to go for the first time."),
      tf("He speaks French very well.", false, "He only remembers a little French."),
    ],
  },
  {
    title: "Make a question",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What do you usually do in the morning?",
      "What did you do last weekend?",
      "Why are you learning English?",
      "Have you ever been to Britain?",
      "Where are you going to go for your next holiday?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "What do you usually do in the morning?",
      "How do you relax?",
      "What kind of music do you like?",
      "Have you ever been to Britain or the USA?",
      "Thank you for the interview!",
    ]),
  },
];
