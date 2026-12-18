/**
 * EF-ELE (English File Elementary), 17-dars — «The third Friday in June».
 * Tartib sonlar (first, second, twelfth …), sanani aytish, kayfiyat
 * sifatlari (depressing, festive, tired …), /ð/ va /θ/ tovushlari.
 * Grammatika: like / love / don't mind / hate + fe'l-ing.
 * English File 4th ed. Elementary, 6B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_17_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("1️⃣", "first", "fɜːst|foost", "son", "Birinchi", "Number 1 in order (1st).", "The first of March is my birthday.", "Birinchi mart — mening tug'ilgan kunim."),
      w("2️⃣", "second", "ˈsekənd|sekand", "son", "Ikkinchi", "Number 2 in order (2nd).", "We live on the second floor.", "Biz ikkinchi qavatda yashaymiz."),
      w("3️⃣", "third", "θɜːd|sood", "son", "Uchinchi", "Number 3 in order (3rd).", "The third Friday in June is the happiest day.", "Iyunning uchinchi jumasi eng baxtli kun."),
      w("4️⃣", "fourth", "fɔːθ|foos", "son", "To'rtinchi", "Number 4 in order (4th).", "Today is the fourth of July.", "Bugun to'rtinchi iyul."),
      w("5️⃣", "fifth", "fɪfθ|fifs", "son", "Beshinchi", "Number 5 in order (5th).", "This is my fifth coffee this morning!", "Bu bugun ertalabki beshinchi qahvam!"),
      w("6️⃣", "sixth", "sɪksθ|siksz", "son", "Oltinchi", "Number 6 in order (6th).", "Her office is on the sixth floor.", "Uning ofisi oltinchi qavatda."),
      w("8️⃣", "eighth", "eɪtθ|eyts", "son", "Sakkizinchi", "Number 8 in order (8th).", "Women's Day is on the eighth of March.", "Xotin-qizlar kuni — sakkizinchi mart."),
      w("🔟", "twelfth", "twelfθ|twelfs", "son", "O'n ikkinchi", "Number 12 in order (12th).", "December is the twelfth month.", "Dekabr — o'n ikkinchi oy."),
      w("📅", "twentieth", "ˈtwentiəθ|twentias", "son", "Yigirmanchi", "Number 20 in order (20th).", "The exam is on the twentieth of May.", "Imtihon yigirmanchi mayda."),
      w("🎂", "twenty-first", "ˌtwenti ˈfɜːst|twenti foost", "son", "Yigirma birinchi", "Number 21 in order (21st).", "It's my brother's twenty-first birthday.", "Bu akamning yigirma birinchi tug'ilgan kuni."),
      w("🗓️", "thirtieth", "ˈθɜːtiəθ|sootias", "son", "O'ttizinchi", "Number 30 in order (30th).", "I'm back on the thirtieth.", "O'ttizinchi kuni qaytaman."),
      w("📆", "date", "deɪt|deyt", "ot", "Sana", "The day and month, e.g. 1st March.", "What's the date today?", "Bugun nechanchi sana?"),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("😍", "love", "lʌv|lav", "fe'l", "Juda yaxshi ko'rmoq", "Like very much.", "I love celebrating New Year's Eve.", "Yangi yil kechasini nishonlashni juda yaxshi ko'raman."),
      w("🙂", "like", "laɪk|layk", "fe'l", "Yoqtirmoq", "Think something is nice.", "I like getting up early.", "Erta turishni yoqtiraman."),
      w("😐", "don't mind", "ˌdəʊnt ˈmaɪnd|dount maynd", "ibora", "Qarshi emasman", "It's OK for me — I don't like it or hate it.", "I don't mind working on Saturdays.", "Shanba kunlari ishlashga qarshi emasman."),
      w("😡", "hate", "heɪt|heyt", "fe'l", "Yomon ko'rmoq", "Really don't like.", "I hate getting up early!", "Erta turishni yomon ko'raman!"),
      w("⭐", "favourite", "ˈfeɪvərɪt|feyvarit", "sifat", "Sevimli", "Liked more than the others.", "My favourite day is Friday.", "Sevimli kunim — juma."),
      w("👎", "least favourite", "ˌliːst ˈfeɪvərɪt|liist feyvarit", "ibora", "Eng yoqmagan", "Liked less than the others.", "Monday is my least favourite day of the week.", "Dushanba — haftaning eng yoqmagan kunim."),
      w("😞", "depressing", "dɪˈpresɪŋ|dipresing", "sifat", "Kayfiyatni tushiradigan", "Making you feel sad.", "The third Monday in January is the most depressing day.", "Yanvarning uchinchi dushanbasi eng ma'yus kun."),
      w("🎄", "festive", "ˈfestɪv|festiv", "sifat", "Bayramona", "Happy, like a holiday.", "The atmosphere is fun and festive.", "Muhit quvnoq va bayramona."),
      w("🎈", "fun", "fʌn|fan", "sifat", "Qiziqarli, quvnoq", "Enjoyable.", "The party was fun.", "Bazm qiziqarli bo'ldi."),
      w("😢", "sad", "sæd|sed", "sifat", "G'amgin", "Not happy.", "Autumn makes me feel sad.", "Kuz kayfiyatimni tushiradi."),
      w("😴", "tired", "ˈtaɪəd|tayad", "sifat", "Charchagan", "Needing to rest or sleep.", "I'm always tired on Friday evening.", "Juma oqshomi doim charchagan bo'laman."),
      w("🌑", "dark", "dɑːk|daak", "sifat", "Qorong'i", "With no light.", "In winter it's dark at five o'clock.", "Qishda soat beshda qorong'i bo'ladi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌤️", "light", "laɪt|layt", "sifat", "Yorug'", "Not dark.", "In June it's light until nine o'clock.", "Iyunda soat to'qqizgacha yorug' bo'ladi."),
      w("🌁", "grey", "ɡreɪ|grey", "sifat", "Kulrang, xira", "The colour between black and white; with clouds.", "The sky is grey and cold today.", "Bugun osmon xira va sovuq."),
      w("🚇", "dirty", "ˈdɜːti|dooti", "sifat", "Iflos", "Not clean.", "The train is dirty and full.", "Poyezd iflos va odamga to'la."),
      w("🎉", "public holiday", "ˌpʌblɪk ˈhɒlədeɪ|pablik holadey", "ot", "Bayram (dam olish kuni)", "A day when most people don't work.", "The first of January is a public holiday.", "Birinchi yanvar — bayram, dam olish kuni."),
      w("🎆", "New Year's Eve", "ˌnjuː jɪəz ˈiːv|nyuu yiaz iiv", "ot", "Yangi yil kechasi", "The 31st of December.", "What do you do on New Year's Eve?", "Yangi yil kechasi nima qilasan?"),
      w("⏰", "get up early", "ˌɡet ʌp ˈɜːli|get ap ooli", "ibora", "Erta turmoq", "Get out of bed at, e.g., 6 a.m.", "On Mondays I have to get up early.", "Dushanba kunlari erta turishim kerak."),
      w("🤳", "take selfies", "ˌteɪk ˈselfiz|teyk selfiz", "ibora", "Selfi tushmoq", "Take photos of yourself with your phone.", "Do you like to take selfies?", "Selfi tushishni yoqtirasanmi?"),
      w("🛒", "shop online", "ˌʃɒp ɒnˈlaɪn|shop onlayn", "ibora", "Internetda xarid qilmoq", "Buy things on the internet.", "I don't mind going to shops, but I prefer to shop online.", "Do'konga borishga qarshi emasman, lekin internetda xarid qilishni afzal ko'raman."),
      w("🧹", "do housework", "ˌduː ˈhaʊswɜːk|duu hauswook", "ibora", "Uy ishlarini qilmoq", "Clean, wash, etc. at home.", "I hate having to do housework at the weekend.", "Dam olish kunlari uy ishlarini qilishni yomon ko'raman."),
      w("🌅", "morning person", "ˈmɔːnɪŋ ˌpɜːsn|mooning poosn", "ibora", "Ertalabki odam", "A person who likes getting up early.", "I'm not a morning person.", "Men ertalab turishni yoqtiradigan odam emasman."),
      w("🎊", "celebrate", "ˈseləbreɪt|selabreyt", "fe'l", "Nishonlamoq", "Do something special on a special day.", "How do you celebrate your birthday?", "Tug'ilgan kuningni qanday nishonlaysan?"),
    ],
  },
];

const FORUM = `MY FAVOURITE DAY
Dilshod, Tashkent: My favourite day of the year is the twenty-first of March — Navruz! It's spring, the weather is warm, and we celebrate with our family. I love cooking sumalak with my mother — we cook it all night!
Gulnora, Bukhara: I really like the first of January. I don't mind staying up late on New Year's Eve, and I love watching the fireworks. But I hate cleaning the flat the next morning!
Aziz, Namangan: My least favourite day is the first of September. I don't like going back to school after the summer, and I hate getting up early. But I like seeing my friends again.`;
const read = reading(FORUM);
const tf = trueFalse(FORUM);

export const EF_ELE_17_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("I like getting up early. — I hate it!", ["I like getting up early. — I hate it!", "I like getting up early. — I love it!", "I hate getting up early. — I like it!", "I like get up early. — I hate it!"]),
      listen("My birthday is on the third of May.", ["My birthday is on the third of May.", "My birthday is on the first of May.", "My birthday is on the third of March.", "My birthday is on the thirtieth of May."]),
      listen("I don't mind working at the weekend.", ["I don't mind working at the weekend.", "I don't like working at the weekend.", "I don't mind walking at the weekend.", "I don't want working at the weekend."]),
      listen("It's the twelfth of February.", ["It's the twelfth of February.", "It's the twentieth of February.", "It's the twelfth of November.", "It's the second of February."]),
      listen("What's your least favourite month?", ["What's your least favourite month?", "What's your favourite month?", "What's your least favourite day?", "What's your best favourite month?"]),
    ],
  },
  {
    title: "Ordinal numbers",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to five conversations. Answer the questions.",
    questions: [
      hearing(track("6.14"))("1 Whose birthday is it on Saturday?", ["Kim's brother's — his twenty-first", "Kim's — her twenty-first", "Kim's brother's — his twenty-sixth", "Kim's sister's — her fifteenth"]),
      hearing(track("6.14"))("2 When does the woman get back from Australia?", ["On the thirtieth", "On the thirteenth", "On the third", "In three weeks — on the twentieth"]),
      hearing(track("6.14"))("3 Which coffee is it this morning?", ["The fifth", "The sixth", "The seventh", "The first"]),
      hearing(track("6.14"))("4 Where's the restaurant?", ["On the corner of Park Avenue and 53rd", "On the corner of Park Avenue and 50th", "On 51st Street", "On the corner of Park Avenue and 33rd"]),
      hearing(track("6.14"))("5 Which floor is Lynn Mody on?", ["The sixth floor", "The ninth floor", "The sixteenth floor", "The first floor"]),
    ],
  },
  {
    title: "Saying the date",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the dates. Choose the missing word.",
    questions: [
      gaps(track("6.13"), [
        ["1/3 — the ___ of March", "first", "third", "fourth"],
        ["2/11 — the ___ of November", "second", "eleventh", "twelfth"],
        ["3/5 — the ___ of May", "third", "fifth", "thirtieth"],
        ["4/6 — the fourth of ___", "June", "July", "April"],
        ["5/1 — the fifth of ___", "January", "February", "May"],
        ["6/7 — the ___ of July", "sixth", "seventh", "sixteenth"],
        ["12/9 — the ___ of September", "twelfth", "twentieth", "ninth"],
        ["17/10 — the ___ of October", "seventeenth", "seventh", "seventieth"],
        ["20/8 — the ___ of August", "twentieth", "twenty-eighth", "eighth"],
        ["23/2 — the twenty-___ of February", "third", "second", "first"],
        ["28/4 — the twenty-___ of April", "eighth", "fourth", "eighteenth"],
        ["31/12 — the thirty-first of ___", "December", "November", "October"],
      ]),
    ],
  },
  {
    title: "Write the ordinal number",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the ordinal number in words.",
    questions: written([
      ["1st", "first"],
      ["2nd", "second"],
      ["3rd", "third"],
      ["5th", "fifth"],
      ["9th", "ninth"],
      ["12th", "twelfth"],
      ["20th", "twentieth"],
    ]),
  },
  {
    title: "How do you feel?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the faces.",
    questions: pairs([
      ["😍|I love it.", "🙂|I like it.", "😐|I don't mind it.", "😡|I hate it."],
      ["dark|not light", "dirty|not clean", "sad|not happy", "festive|happy, like a holiday"],
    ]),
  },
  {
    title: "like + -ing",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I love ___ Christmas and New Year's Eve.", ["celebrating", "celebrate", "to celebrating", "celebrates"]),
      say("She hates ___ up early.", ["getting", "get", "gets", "geting"]),
      say("I don't mind ___ on Saturdays.", ["working", "work", "to working", "works"]),
      say("Do you like ___ in the sea?", ["swimming", "swiming", "swim", "swims"]),
      say("He ___ like watching football.", ["doesn't", "don't", "isn't", "not"]),
      say("___ you like taking selfies?", ["Do", "Are", "Does", "Is"]),
      say("I like ___ outside on summer evenings.", ["sitting", "siting", "sit", "sits"]),
      say("We love ___ new people.", ["meeting", "meet", "meets", "meetting"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I love *cook for my family.", "love + -ing: cooking."),
      mistake("She doesn't like *drive at night.", "like + -ing: driving."),
      mistake("I hate *geting up early.", "get → getting (double t)."),
      mistake("*Does you like shopping online?", "you → Do you like…?"),
      mistake("My birthday is on the *three of May.", "Dates use ordinal numbers: the third of May."),
      mistake("December is the *twelveth month.", "twelfth."),
    ],
  },
  {
    title: "My favourite day",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the forum. Answer the questions.",
    questions: [
      read("When is Navruz?", ["On the twenty-first of March", "On the first of March", "On the first of January", "On the twenty-first of May"]),
      read("What does Dilshod love doing?", ["Cooking sumalak with his mother", "Watching fireworks", "Getting up early", "Seeing his friends"]),
      read("What does Gulnora hate?", ["Cleaning the flat after New Year's Eve", "Staying up late", "Watching fireworks", "Going to school"]),
      read("Why doesn't Aziz like the first of September?", ["He doesn't like going back to school.", "It's cold.", "It's his birthday.", "He doesn't like his friends."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the forum again. Are the sentences true or false?",
    questions: [
      tf("Dilshod celebrates Navruz with his family.", true),
      tf("Gulnora doesn't like staying up late on New Year's Eve.", false, "She doesn't mind staying up late."),
      tf("Gulnora loves watching the fireworks.", true),
      tf("Aziz is a morning person.", false, "He hates getting up early."),
      tf("Aziz likes seeing his friends again.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I like getting up early.",
      "She doesn't mind working on Saturdays.",
      "Do you like taking selfies?",
      "My birthday is on the third of May.",
      "What's your favourite month?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with /ð/ and /θ/.",
    questions: phrases([
      "the first of March",
      "the third Thursday in the month",
      "the twelfth of February",
      "I like getting up early. — I hate it!",
      "My favourite month is July.",
    ]),
  },
];
