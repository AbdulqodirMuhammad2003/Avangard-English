/**
 * EF-ELE (English File Elementary), 20-dars — «Wrong name, wrong place».
 * Sayohat so'zlari (book, flight, check in, terminal …), o'tgan zamon vaqt
 * iboralari (last week, three days ago …), -ed talaffuzi.
 * Grammatika: Past Simple — to'g'ri fe'llar (-ed), did / didn't.
 * English File 4th ed. Elementary, 7B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_20_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🎫", "book", "bʊk|buk", "fe'l", "Bron qilmoq", "Buy tickets or reserve a room before you travel.", "Kevin booked the flights online. Did you book a hotel?", "Kevin parvozlarni internetda bron qildi. Mehmonxona bron qildingmi?"),
      w("✈️", "flight", "flaɪt|flayt", "ot", "Parvoz, reys", "A journey by plane.", "Our flight is at nine in the morning.", "Reysimiz ertalab soat to'qqizda."),
      w("🛄", "check in", "ˌtʃek ˈɪn|chek in", "ibora", "Ro'yxatdan o'tmoq (aeroportda)", "Show your ticket and give your bags at the airport.", "They tried to check in their bags.", "Ular sumkalarini ro'yxatdan o'tkazishga urinishdi."),
      w("🏢", "terminal", "ˈtɜːmɪnl|toominl", "ot", "Terminal", "A building at an airport.", "They walked into the terminal building.", "Ular terminal binosiga kirishdi."),
      w("🅿️", "car park", "ˈkɑː pɑːk|kaa paak", "ot", "Avtoturargoh", "A place where you leave your car.", "We parked in the long-stay car park.", "Uzoq muddatli avtoturargohga mashina qo'ydik."),
      w("🏷️", "surname", "ˈsɜːneɪm|sooneym", "ot", "Familiya", "Your family name.", "He wasn't sure of Adam's surname.", "U Adamning familiyasini aniq bilmasdi."),
      w("🛂", "passport", "ˈpɑːspɔːt|paaspoot", "ot", "Pasport", "A document you need to travel to other countries.", "He needed a new passport with his new name.", "Unga yangi ismli yangi pasport kerak edi."),
      w("🎟️", "boarding pass", "ˈbɔːdɪŋ pɑːs|booding paas", "ot", "Samolyotga chiqish talonchasi", "A card you need to get on a plane.", "The assistant looked at their boarding pass.", "Xodim ularning talonchasiga qaradi."),
      w("❌", "mistake", "mɪˈsteɪk|misteyk", "ot", "Xato", "Something that is wrong.", "When Adam realized the mistake, he phoned the airline.", "Adam xatoni anglaganida aviakompaniyaga qo'ng'iroq qildi."),
      w("💡", "realize", "ˈriːəlaɪz|riialayz", "fe'l", "Anglamoq, tushunib qolmoq", "Suddenly understand.", "Did you realize it was the wrong airport?", "Bu noto'g'ri aeroport ekanini angladingmi?"),
      w("🔄", "change", "tʃeɪndʒ|cheynj", "fe'l", "O'zgartirmoq", "Make something different.", "He decided to change his surname.", "U familiyasini o'zgartirishga qaror qildi."),
      w("💷", "pay", "peɪ|pey", "fe'l", "To'lamoq", "Give money for something.", "He didn't want to pay £220.", "U 220 funt to'lashni xohlamadi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🐷", "save", "seɪv|seyv", "fe'l", "Tejamoq", "Keep money and not spend it.", "Adam saved £117. You can save money if you book early.", "Adam 117 funt tejadi. Erta bron qilsang pul tejashing mumkin."),
      w("🆓", "free", "friː|frii", "sifat", "Bepul", "You don't pay for it.", "It was free to change his name.", "Ismini o'zgartirish bepul edi."),
      w("😂", "joke", "dʒəʊk|jouk", "ot", "Hazil", "Something you say or do to make people laugh.", "He used the name as a joke.", "U bu ismni hazil uchun ishlatgan."),
      w("👨‍👧", "stepfather", "ˈstepfɑːðə|stepfaaza", "ot", "O'gay ota", "Your mother's husband, but not your real father.", "Her stepfather booked the tickets.", "Uning o'gay otasi chiptalarni bron qildi."),
      w("✈️", "travel", "ˈtrævl|trevl", "fe'l", "Sayohat qilmoq", "Go from one place to another.", "They travelled to Ibiza on 11th June. I love to travel.", "Ular 11-iyunda Ibitsaga uchishdi. Sayohat qilishni yaxshi ko'raman."),
      w("🛬", "arrive", "əˈraɪv|arayv", "fe'l", "Yetib kelmoq", "Get to a place.", "What time did you arrive at the airport?", "Aeroportga soat nechada yetib kelding?"),
      w("🌐", "online", "ˌɒnˈlaɪn|onlayn", "ravish", "Internetda", "On the internet.", "They looked for flights online.", "Ular internetda reyslarni qidirishdi."),
      w("😲", "surprised", "səˈpraɪzd|saprayzd", "sifat", "Hayron", "Feeling that something is unexpected.", "The check-in assistant looked surprised.", "Ro'yxatga oluvchi xodim hayron bo'ldi."),
      w("🤦", "You idiot", "juː ˈɪdiət|yuu idiat", "ibora", "Ahmoq!", "What you say when somebody does something stupid.", "You didn't check the airport? You idiot!", "Aeroportni tekshirmadingmi? Ahmoq!"),
      w("📞", "phone", "fəʊn|foun", "fe'l", "Qo'ng'iroq qilmoq", "Call somebody.", "Did you phone the airline?", "Aviakompaniyaga qo'ng'iroq qildingmi?"),
      w("❓", "Did you", "ˈdɪd juː|did yuu", "ibora", "...dingmi?", "Start a question in the past.", "Did you check the airport when you booked?", "Bron qilganda aeroportni tekshirdingmi?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌅", "yesterday morning", "ˌjestədeɪ ˈmɔːnɪŋ|yestadey mooning", "ibora", "Kecha ertalab", "In the morning of the day before today.", "I called a taxi yesterday morning.", "Kecha ertalab taksi chaqirdim."),
      w("🌙", "last night", "ˌlɑːst ˈnaɪt|laast nayt", "ibora", "Kecha kechqurun", "The evening or night before today.", "Did you watch football last night?", "Kecha kechqurun futbol ko'rdingmi?"),
      w("📆", "last week", "ˌlɑːst ˈwiːk|laast wiik", "ibora", "O'tgan hafta", "The week before this week.", "We booked a hotel last week.", "O'tgan hafta mehmonxona bron qildik."),
      w("🗓️", "last month", "ˌlɑːst ˈmʌnθ|laast mans", "ibora", "O'tgan oy", "The month before this month.", "But we booked last month!", "Lekin biz o'tgan oy bron qilgandik!"),
      w("🏖️", "last summer", "ˌlɑːst ˈsʌmə|laast sama", "ibora", "O'tgan yozda", "The summer before this year's.", "We travelled to Turkey last summer.", "O'tgan yozda Turkiyaga sayohat qildik."),
      w("⏪", "three days ago", "ˌθriː deɪz əˈɡəʊ|srii deyz agou", "ibora", "Uch kun oldin", "Three days before today.", "I started a new book three days ago.", "Uch kun oldin yangi kitob boshladim."),
      w("⏱️", "five minutes ago", "ˌfaɪv ˈmɪnɪts əˈɡəʊ|fayv minits agou", "ibora", "Besh daqiqa oldin", "Five minutes before now.", "She arrived five minutes ago.", "U besh daqiqa oldin keldi."),
      w("📅", "the day before yesterday", "ðə ˌdeɪ bɪˌfɔː ˈjestədeɪ|za dey bifoo yestadey", "ibora", "O'tgan kuni (kechadan oldingi kun)", "Two days ago.", "I posted a photo online the day before yesterday.", "O'tgan kuni internetga rasm joyladim."),
      w("🕰️", "a year ago", "ə ˌjɪər əˈɡəʊ|a yiar agou", "ibora", "Bir yil oldin", "One year before now.", "I downloaded this song a year ago.", "Bu qo'shiqni bir yil oldin yuklab olganman."),
      w("🚕", "call a taxi", "ˌkɔːl ə ˈtæksi|kool a teksi", "ibora", "Taksi chaqirmoq", "Phone for a taxi.", "Did you call a taxi? — Yes, I used an app.", "Taksi chaqirdingmi? — Ha, ilovadan foydalandim."),
      w("🤖", "app", "æp|ep", "ot", "Ilova", "A program on your phone.", "I booked the tickets with an app.", "Chiptalarni ilova orqali bron qildim."),
    ],
  },
];

const STORY = `THE WRONG BUS
Last summer, my friend Nodir and I decided to visit Khiva. Nodir booked the bus tickets online. We arrived at the bus station at 7 a.m. and we waited for our bus. At 7.30 a bus arrived, and we showed the driver our tickets. He looked at them and laughed. "These tickets are for yesterday!" he said.
Nodir looked at the tickets — the driver was right. We didn't want to wait for another day, so we asked the driver to help us. He phoned his office, and they changed the tickets. We only needed to pay 20,000 sum. We travelled to Khiva, and we loved it. But now I always book the tickets!`;
const read = reading(STORY);
const tf = trueFalse(STORY);

export const EF_ELE_20_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Where did they want to go? — They wanted to go to Trinidad.", ["Where did they want to go? — They wanted to go to Trinidad.", "Where do they want to go? — They want to go to Trinidad.", "Where did they go? — They went to Trinidad.", "Where did they want to go? — They wanted to go to Ibiza."]),
      listen("Did you check the airport?", ["Did you check the airport?", "Do you check the airport?", "Did you check in at the airport?", "Did you call the airport?"]),
      listen("I didn't play tennis yesterday.", ["I didn't play tennis yesterday.", "I played tennis yesterday.", "I don't play tennis.", "I didn't play tennis last week."]),
      listen("We booked a hotel last week.", ["We booked a hotel last week.", "We book a hotel every week.", "We looked at a hotel last week.", "We booked a hotel last month."]),
      listen("He needed a passport.", ["He needed a passport.", "He needs a passport.", "He wanted a passport.", "He didn't need a passport."]),
    ],
  },
  {
    title: "Kevin and Jeanette: Part 1",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the first part of a true story. Answer the questions.",
    questions: [
      hearing(track("7.6"))("Where do Kevin and Jeanette live?", ["In Birmingham, England", "In Birmingham, Alabama", "In Manchester", "In Trinidad"]),
      hearing(track("7.6"))("Where did they want to go?", ["To Trinidad in the Caribbean", "To Ibiza", "To Alabama", "To New York"]),
      hearing(track("7.6"))("How much were the flights?", ["£800 return for the two of them", "£800 each", "£220", "£103"]),
      hearing(track("7.6"))("Who booked the flights?", ["Kevin", "Jeanette", "Jeanette's stepfather", "A travel agent"]),
      hearing(track("7.6"))("Where did they park their car?", ["In the long-stay car park", "At home", "Outside the terminal", "In the city centre"]),
      hearing(track("7.6"))("How did the check-in assistant look?", ["Surprised", "Happy", "Angry", "Tired"]),
    ],
  },
  {
    title: "Kevin and Jeanette: Part 2",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the end of the story. What was the problem?",
    questions: [
      hearing(track("7.7"))("What does the assistant say first?", ["There are no flights from here to Trinidad.", "Your flight is late.", "You're at the wrong terminal.", "Your passports are wrong."]),
      hearing(track("7.7"))("When did they book?", ["Last month", "Last week", "Last year", "Yesterday"]),
      hearing(track("7.7"))("Where is their flight from?", ["Birmingham, Alabama, in the United States", "Birmingham, England", "London", "Manchester"]),
      hearing(track("7.7"))("What's BHM?", ["The code for the airport in Alabama", "The flight number", "The terminal", "The code for Trinidad"]),
      hearing(track("7.7"))("Did Kevin check which Birmingham?", ["No, he didn't.", "Yes, he did.", "Yes, twice.", "Jeanette checked."]),
      hearing(track("7.7"))("Can they fly today?", ["No, they can't.", "Yes, from Alabama.", "Yes, later.", "Yes, from London."]),
    ],
  },
  {
    title: "-ed endings",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the sentences. Choose the missing verb.",
    questions: [
      gaps(track("7.10"), [
        ["I ___ a taxi.", "called", "booked", "needed"],
        ["I ___ an app.", "used", "wanted", "looked"],
        ["It ___ in five minutes.", "arrived", "waited", "started"],
        ["We ___ about a holiday.", "talked", "looked", "booked"],
        ["We ___ online.", "looked", "talked", "used"],
        ["We ___ a hotel.", "booked", "looked", "called"],
        ["He ___ a passport.", "needed", "wanted", "waited"],
        ["He ___ it fast.", "wanted", "needed", "waited"],
        ["He ___ a long time.", "waited", "wanted", "needed"],
      ]),
    ],
  },
  {
    title: "/ɪd/ or not?",
    skill: "Pronunciation",
    kind: "match",
    instructions: "Match the verbs to the sound of -ed.",
    questions: pairs([
      ["waited|/ɪd/", "called|/d/", "booked|/t/", "decided|/ɪd/"],
      ["painted|/ɪd/", "lived|/d/", "watched|/t/", "started|/ɪd/"],
    ]),
  },
  {
    title: "Past simple: regular verbs",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Last March, Adam ___ to go to Ibiza.", ["decided", "decides", "decide", "deciding"]),
      say("He ___ want to pay £220.", ["didn't", "doesn't", "wasn't", "not"]),
      say("___ you check the airport when you booked?", ["Did", "Do", "Were", "Was"]),
      say("Did they arrive late? — Yes, they ___.", ["did", "were", "arrived", "do"]),
      say("We ___ to Turkey last summer.", ["travelled", "travel", "travels", "were travel"]),
      say("She ___ for an exam last night.", ["studied", "studyed", "studies", "study"]),
      say("The bus ___ at 7.30.", ["stopped", "stoped", "stops", "stop"]),
      say("I didn't ___ football on TV yesterday.", ["watch", "watched", "watching", "watches"]),
    ],
  },
  {
    title: "Write the past",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the past simple.",
    questions: written([
      ["ask → ___", "asked"],
      ["decide → ___", "decided"],
      ["reply → ___", "replied"],
      ["stop → ___", "stopped"],
      ["travel → ___", "travelled"],
      ["don't want → ___", "didn't want"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I didn't *watched TV last night.", "didn't + base form: watch."),
      mistake("*Did she booked the tickets?", "Did she book…? — the main verb has no -ed."),
      mistake("We *arrive at the airport two hours ago.", "Past → arrived."),
      mistake("He *studyed until late.", "study → studied."),
      mistake("They phoned me *the last week.", "last week — no the."),
      mistake("*Were you call a taxi?", "Did you call…?"),
    ],
  },
  {
    title: "Past time expressions",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I travelled by bus ___.", ["last week", "the last week", "last week ago", "in last week"]),
      say("She arrived ___.", ["five minutes ago", "ago five minutes", "before five minutes ago", "five minutes last"]),
      say("We lived in Bukhara ___ 2017.", ["in", "on", "at", "last"]),
      say("Two days ago = ___", ["the day before yesterday", "yesterday", "last night", "the day after tomorrow"]),
      say("I watched a really good film ___.", ["last night", "next night", "the last night", "night ago"]),
    ],
  },
  {
    title: "The wrong bus",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Answer the questions.",
    questions: [
      read("Where did they want to go?", ["To Khiva", "To Bukhara", "To Tashkent", "To Samarkand"]),
      read("Who booked the tickets?", ["Nodir", "The writer", "The driver", "Nodir's father"]),
      read("Why did the driver laugh?", ["The tickets were for yesterday.", "They arrived late.", "They were at the wrong station.", "The tickets were very cheap."]),
      read("How much did they pay?", ["20,000 sum", "Nothing", "200,000 sum", "2,000 sum"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the story again. Are the sentences true or false?",
    questions: [
      tf("They arrived at the bus station at 7.30.", false, "They arrived at 7 a.m."),
      tf("Nodir booked the tickets online.", true),
      tf("They waited for another day.", false, "They didn't want to wait for another day."),
      tf("The driver phoned his office.", true),
      tf("They liked Khiva.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Where did they want to go?",
      "Kevin booked the flights online.",
      "Did you check the airport?",
      "I didn't play tennis yesterday.",
      "We travelled to Turkey last summer.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with -ed.",
    questions: phrases([
      "I called a taxi. I used an app.",
      "We talked about a holiday. We booked a hotel.",
      "He needed a passport. He waited a long time.",
      "Did you watch football on TV yesterday?",
      "No, I didn't.",
    ]),
  },
];
