/**
 * B1, 23-dars — «The secrets of a successful education». Ta'lim: fanlar,
 * davlat va xususiy maktab, daraja, imtihon (degree, qualification, strict …).
 * Grammatika: must, have to, can, mustn't, don't have to.
 * Navigate B1, 8.2 asosida: tinglash mashqlarida kitob treki, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_23_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🏫", "education", "ˌedʒuˈkeɪʃn|ejukeyshn", "ot", "Ta'lim", "Teaching and learning in schools and universities.", "Every child needs a good education.", "Har bir bolaga yaxshi ta'lim kerak."),
      w("🏛️", "state school", "ˈsteɪt skuːl|steyt skuul", "ot", "Davlat maktabi", "A free school that the government pays for.", "I went to a state school near my house.", "Men uyim yaqinidagi davlat maktabida o'qiganman."),
      w("💰", "private school", "ˈpraɪvət skuːl|prayvat skuul", "ot", "Xususiy maktab", "A school where parents pay.", "Did you go to a private school?", "Siz xususiy maktabda o'qiganmisiz?"),
      w("👔", "uniform", "ˈjuːnɪfɔːm|yuunifoom", "ot", "Forma", "Special clothes that all students or workers wear.", "Did you have to wear a uniform at school?", "Maktabda forma kiyishingiz shart edimi?"),
      w("☝️", "strict", "strɪkt|strikt", "sifat", "Qattiqqo'l, talabchan", "With many rules that people must follow.", "Was your school strict?", "Maktabingiz qattiqqo'l edimi?"),
      w("🅰️", "grade", "ɡreɪd|greyd", "ot", "Baho", "A letter or number for your work at school.", "I got a very good grade in science.", "Tabiiy fanlardan juda yaxshi baho oldim."),
      w("🎓", "degree", "dɪˈɡriː|digrii", "ot", "Oliy ma'lumot darajasi, diplom", "What you get after finishing university.", "She's got a degree in history.", "U tarix bo'yicha oliy ma'lumotga ega."),
      w("📜", "qualification", "ˌkwɒlɪfɪˈkeɪʃn|kwolifikeyshn", "ot", "Malaka (hujjati)", "An exam or course you have passed.", "You don't need any qualification for this job.", "Bu ish uchun hech qanday malaka kerak emas."),
      w("🪪", "diploma", "dɪˈpləʊmə|diplouma", "ot", "Diplom, sertifikat", "A certificate after a practical course.", "I have a diploma in food safety.", "Menda oziq-ovqat xavfsizligi bo'yicha diplom bor."),
      w("🏆", "success", "səkˈses|sakses", "ot", "Muvaffaqiyat", "Getting what you want or doing very well.", "Hard work is the secret of success.", "Mehnat — muvaffaqiyat siri."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("➗", "maths", "mæθs|mess", "ot", "Matematika", "The study of numbers.", "When I was at school I didn't enjoy maths at all.", "Maktabda matematikani umuman yoqtirmasdim."),
      w("🔬", "science", "ˈsaɪəns|sayans", "ot", "Tabiiy fanlar", "The study of the natural world.", "I think science was the most useful subject.", "Menimcha, tabiiy fanlar eng foydali fan edi."),
      w("📚", "literature", "ˈlɪtrətʃə|litracha", "ot", "Adabiyot", "Books, plays and poems.", "Did you study literature at school?", "Maktabda adabiyot o'qiganmisiz?"),
      w("📈", "economics", "ˌiːkəˈnɒmɪks|iikanomiks", "ot", "Iqtisodiyot", "The study of money and trade.", "We studied economics for two years.", "Biz ikki yil iqtisodiyot o'qidik."),
      w("🧠", "psychology", "saɪˈkɒlədʒi|saykolaji", "ot", "Psixologiya", "The study of the mind.", "My brother's studying psychology.", "Akam psixologiya o'qiyapti."),
      w("🎭", "drama", "ˈdrɑːmə|draama", "ot", "Drama, sahna san'ati", "The study of acting and plays.", "We did a play in our drama class.", "Drama darsida spektakl qo'ydik."),
      w("🏃", "PE", "ˌpiː ˈiː|pii ii", "ot", "Jismoniy tarbiya", "Sport lessons at school.", "I really enjoyed PE at school.", "Maktabda jismoniy tarbiyani juda yoqtirardim."),
      w("🎨", "after-school", "ˈɑːftə skuːl|aafta skuul", "sifat", "Darsdan keyingi", "Happening when school finishes.", "What after-school activities do you do?", "Darsdan keyin qanday to'garaklarga qatnashasiz?"),
      w("📝", "take an exam", "ˌteɪk ən ɪɡˈzæm|teyk an igzem", "ibora", "Imtihon topshirmoq", "Do an official test.", "I have to take an exam on Monday.", "Dushanba kuni imtihon topshirishim kerak."),
      w("✅", "do well in", "ˌduː ˈwel ɪn|duu wel in", "ibora", "(Fandan) yaxshi o'qimoq", "Get good results in a subject or test.", "Which subjects did you do well in at school?", "Maktabda qaysi fanlardan yaxshi o'qigansiz?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🏅", "achieve", "əˈtʃiːv|achiiv", "fe'l", "Erishmoq", "Get something good after hard work.", "You can achieve great results if you work hard.", "Mehnat qilsangiz, ajoyib natijalarga erishasiz."),
      w("⚙️", "system", "ˈsɪstəm|sistam", "ot", "Tizim", "The way something is organized.", "Our education system is changing.", "Ta'lim tizimimiz o'zgaryapti."),
      w("🚪", "entrance exam", "ˈentrəns ɪɡˌzæm|entrans igzem", "ot", "Kirish imtihoni", "A test you pass to get into a school or university.", "The university entrance exam is in July.", "Universitetga kirish imtihoni iyulda."),
      w("🥇", "competition", "ˌkɒmpəˈtɪʃn|kompatishn", "ot", "Raqobat; musobaqa", "When people try to be better than others.", "There is strong competition for university places.", "Universitet o'rinlari uchun raqobat kuchli."),
      w("💼", "career", "kəˈrɪə|karia", "ot", "Kasb, karyera", "The job or jobs you do in your life.", "It depends which career you want later on.", "Bu keyinchalik qaysi kasbni xohlashingizga bog'liq."),
      w("👨‍🍳", "train", "treɪn|treyn", "fe'l", "Kasb o'rganmoq, tayyorgarlikdan o'tmoq", "Learn how to do a job.", "He wants to train as a chef.", "U oshpazlikni o'rganmoqchi."),
      w("📏", "rule", "ruːl|ruul", "ot", "Qoida", "What you must or mustn't do.", "It's a school rule: no phones in class.", "Bu maktab qoidasi: darsda telefon yo'q."),
      w("🌤️", "atmosphere", "ˈætməsfɪə|etmasfia", "ot", "Muhit, kayfiyat", "The feeling in a place.", "The atmosphere in our school is relaxed.", "Maktabimizda muhit erkin."),
      w("🙌", "allowed", "əˈlaʊd|alaud", "sifat", "Ruxsat etilgan", "If something is allowed, you can do it.", "Smoking isn't allowed here.", "Bu yerda chekish taqiqlangan."),
      w("💵", "fee", "fiː|fii", "ot", "To'lov", "Money you pay for a service, lessons, etc.", "Parents pay a small fee for books.", "Ota-onalar kitoblar uchun kichik to'lov to'laydi."),
    ],
  },
];

const SCHOOL = `A SCHOOL WITHOUT A BUILDING
Every morning at 8.30, eleven-year-old Aisuluu has to ride a horse for twenty minutes. That's how long it takes to get to the top of the hill, the only place near her home with a good internet signal. Her school is online.
Aisuluu's family keeps sheep in the mountains of Kyrgyzstan, and in summer they live far from any town. In the past, children like her couldn't study between May and September. Now they can join lessons from anywhere.
«It isn't easier than a normal school,» says her teacher, Mr Asanov. «Students must turn on their cameras, and they mustn't be late. But they don't have to wear a uniform, and they can wear a hat if it's cold!»
There are no grades in the summer school, but there's an exam in September. Last year Aisuluu got the best result in her class for maths. What career does she want? «I'd like to be a vet,» she says. «I have to get a degree first, so I can't stop studying, even in the mountains.»`;
const read = reading(SCHOOL);

const tf = trueFalse(`WELCOME TO THE CITY LIBRARY
• You must show your student card at the door.
• You can borrow six books at a time. You don't have to pay.
• You have to bring books back after three weeks.
• You can use your laptop, but you mustn't make phone calls.
• You can't bring food in. Water is allowed.
• You don't have to book a desk, except in June, when many students are preparing for exams.`);

const podcast = hearing("Hi, I'm Tom. I'm British, but I'm doing a Master's degree in psychology in Tashkent. The biggest surprise? At my old university lectures started at ten. Here I have to be in class at half past eight! I also have to take two exams every month. But there are good things too. I don't have to wear a uniform, of course, and I can ask my teachers questions at any time. My accommodation is free, but I can't have guests after eleven at night.");

export const B1_23_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("You mustn't be late.", ["You mustn't be late.", "You must be late.", "You might be late.", "You must relate."]),
      listen("We don't have to pay.", ["We don't have to pay.", "We have to pay.", "We didn't have to pay.", "We don't have the pay."]),
      listen("Can we go home now?", ["Can we go home now?", "Can't we go home now?", "Can we go home soon?", "Could we go home now?"]),
      listen("She has to study tonight.", ["She has to study tonight.", "She had to study tonight.", "She has studied tonight.", "She wants to study tonight."]),
      listen("What grade did you get?", ["What grade did you get?", "What great did you get?", "Which grade did she get?", "What grade do you get?"]),
      listen("degree", ["degree", "agree", "decree", "disagree"]),
      listen("strict", ["strict", "street", "stick", "struck"]),
      listen("career", ["career", "carrier", "Korea", "carer"]),
    ],
  },
  {
    title: "School words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the meanings.",
    questions: pairs([
      ["state school|parents don't pay for it", "private school|parents pay for it", "uniform|the same clothes for everyone", "grade|a mark for your work"],
      ["literature|novels and poems", "psychology|the study of the mind", "PE|sport lessons", "economics|the study of money"],
    ]),
  },
  {
    title: "Questions about education",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the best answer.",
    questions: [
      say("Was your school strict?", ["No, the atmosphere was quite relaxed.", "Yes, I did well in art.", "No, it was a state school.", "Yes, it was expensive."]),
      say("What qualifications do you have?", ["A diploma in cooking", "A blue uniform", "Maths and science", "Strict teachers"]),
      say("How do you feel about taking exams?", ["I get very nervous.", "I took a photo.", "They're on Monday.", "I'm sixteen."]),
      say("Which subjects did you do well in?", ["History and languages", "A private school", "Every morning", "At university"]),
      say("What's your brother studying?", ["He's doing a degree in psychology.", "He's a strict teacher.", "He's twenty-two.", "He studies every day."]),
      say("Do you need a degree to be successful?", ["No, I think hard work is more important.", "Yes, it's 20 degrees.", "No, I have a success.", "Yes, I need a uniform."]),
    ],
  },
  {
    title: "Tom in Tashkent",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Tom. Choose the correct answer.",
    questions: [
      podcast("What is Tom studying?", ["Psychology", "Economics", "Literature", "Languages"]),
      podcast("What time do his classes start now?", ["At 8.30", "At 10.00", "At 9.30", "At 11.00"]),
      podcast("How often does he take exams?", ["Twice a month", "Once a year", "Twice a year", "Every week"]),
      podcast("What does he say about his teachers?", ["He can ask them questions at any time.", "They're very strict.", "They don't answer questions.", "They speak no English."]),
      podcast("What isn't allowed where he lives?", ["Guests late at night", "Cooking", "Music", "Phones"]),
    ],
  },
  {
    title: "Rules you can hear",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear nine sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-8.2"), [
        ["Teachers ___ qualified.", "must be", "can be", "might be"],
        ["He ___ late.", "mustn't be", "must be", "can't be"],
        ["I ___ tonight.", "have to study", "don't have to study", "want to study"],
        ["Do you have to ___ early tomorrow?", "get up", "go out", "go to bed"],
        ["He ___ fill in a form.", "doesn't have to", "has to", "mustn't"],
        ["You ___ your books here, if you like.", "can leave", "can't leave", "must leave"],
        ["Can they wear ___ at school?", "their own clothes", "uniforms", "jewellery"],
        ["You can't ___, it's for staff only.", "enter this room", "use this door", "eat here"],
        ["You ___ anyone about this.", "mustn't tell", "must tell", "don't have to tell"],
      ]),
    ],
  },
  {
    title: "A school without a building",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("Why does Aisuluu ride to the top of the hill?", ["To get an internet signal", "To find the sheep", "To meet her teacher", "To get to a school building"]),
      read("What was the problem in the past?", ["Children couldn't study in the summer.", "There were too many exams.", "Teachers were too strict.", "The school was too expensive."]),
      read("What is a rule at the online school?", ["Cameras must be on.", "Students must wear a uniform.", "Hats aren't allowed.", "Students can arrive late."]),
      read("What does the text say about grades?", ["Students don't get them in summer.", "They're always bad.", "Parents pay for them.", "Students get them every day."]),
      read("What does Aisuluu want to do?", ["Work with animals", "Teach maths", "Live in a town", "Stop studying"]),
    ],
  },
  {
    title: "Library rules",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the rules. True or false?",
    questions: [
      tf("It's necessary to have a student card.", true),
      tf("It costs money to borrow books.", false, "You don't have to pay."),
      tf("You can keep a book for two months.", false, "You have to bring it back after three weeks."),
      tf("You can drink water in the library.", true),
      tf("You must book a desk in October.", false, "You only have to book in June."),
    ],
  },
  {
    title: "must, have to, can",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("It's free, so you ___ pay.", ["don't have to", "mustn't", "can't", "have to"]),
      say("You ___ touch that! It's very hot.", ["mustn't", "don't have to", "have to", "must"]),
      say("Students in this school ___ use their phones at lunchtime. It's allowed.", ["can", "must", "can't", "mustn't"]),
      say("A doctor ___ study for many years. It's necessary.", ["has to", "doesn't have to", "can't", "have to"]),
      say("Tomorrow's Sunday! I ___ get up early.", ["don't have to", "mustn't", "can't", "have to"]),
      say("___ you have to wear a uniform at work?", ["Do", "Must", "Are", "Can"]),
      say("You ___ leave your bike here. It isn't allowed.", ["can't", "don't have to", "can", "must"]),
      say("I ___ remember to thank my teacher. She's helped me so much!", ["must", "mustn't", "can't", "don't have to"]),
    ],
  },
  {
    title: "Same meaning",
    skill: "Grammar",
    kind: "type",
    instructions: "Complete the second sentence. Use can, can't, must, mustn't, have to or don't have to.",
    questions: written([
      ["Don't forget your passport! → You ___ forget your passport.", "mustn't|must not|can't"],
      ["It isn't necessary to bring food. → You ___ bring food.", "don't have to|do not have to"],
      ["It's OK to sit here. → You ___ sit here.", "can"],
      ["Homework is necessary in this class. → We ___ do homework.", "have to|must"],
      ["Parking isn't allowed here. → You ___ park here.", "can't|mustn't|cannot|must not"],
      ["It isn't necessary for her to work on Friday. → She ___ work on Friday.", "doesn't have to|does not have to"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("You must *to wear a helmet.", "must + infinitive without to."),
      mistake("She *have to finish this today.", "She has to."),
      mistake("*Must you have to leave now?", "Do you have to leave?"),
      mistake("I can't *to enter this room.", "can't + infinitive without to."),
      mistake("He's got a degree *on history.", "a degree in history."),
      mistake("He *don't have to work on Saturdays.", "He doesn't have to."),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Tap the stressed syllable.",
    questions: stress([
      ["e|du|ca|tion", 2],
      ["e|co|no|mics", 2],
      ["psy|cho|lo|gy", 1],
      ["u|ni|form", 0],
      ["di|plo|ma", 1],
      ["com|pe|ti|tion", 2],
      ["suc|cess", 1],
      ["at|mos|phere", 0],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Do you have to get up early tomorrow?",
      "Students do not have to wear a uniform.",
      "You must not tell anyone about this.",
      "Can we use our phones in class?",
      "She has a degree in economics.",
      "All teachers must have a qualification.",
    ]),
  },
  {
    title: "On the first day",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Do I have to bring my own laptop?", ["No, you don't. We have computers here.", "No, you mustn't have.", "Yes, you do bring.", "Yes, I must."]),
      say("Can I leave early today?", ["Yes, of course. It's a quiet day.", "Yes, you leave.", "No, you don't.", "I can leave it here."]),
      say("What time do we have to be here?", ["At nine. And you mustn't be late!", "It's nine years.", "We have the time.", "Yes, we have to."]),
      say("Is it OK to eat in the classroom?", ["I'm afraid not. You can eat in the café.", "Yes, you mustn't.", "It's tasty.", "No, it's OK."]),
      say("Do we have to take an exam?", ["Yes, there's one at the end of the course.", "Yes, we take a bus.", "No, we mustn't have.", "The exam takes."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "You mustn't be late.",
      "We don't have to wear a uniform.",
      "Do you have to get up early?",
      "She's got a degree in history.",
      "You can't enter this room.",
      "I have to take an exam tomorrow.",
    ]),
  },
];
