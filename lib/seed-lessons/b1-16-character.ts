/**
 * B1, 16-dars — «The quiet revolution». Xarakterni tasvirlash (shy, sociable,
 * honest, hard-working …), introvert va extrovertlar.
 * Grammatika: qiyoslash — comparative, superlative, (not) as … as.
 * Navigate B1, 6.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_16_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🤫", "quiet", "ˈkwaɪət|kwayat", "sifat", "Sokin, kamgap", "Not saying much; not noisy.", "She's a quiet person who thinks before she speaks.", "U gapirishdan oldin o'ylaydigan kamgap inson."),
      w("🙈", "shy", "ʃaɪ|shay", "sifat", "Uyatchan", "Nervous about talking to people.", "He's quite a shy person.", "U ancha uyatchan odam."),
      w("🥳", "sociable", "ˈsəʊʃəbl|soushabl", "sifat", "Kirishimli, davrani yoqtiradigan", "Enjoying being with other people.", "They're very sociable and enjoy having parties.", "Ular juda kirishimli, bazm qilishni yoqtirishadi."),
      w("🙅‍♂️", "unsociable", "ʌnˈsəʊʃəbl|ansoushabl", "sifat", "Odamovi", "Not liking to be with other people.", "He hates going out and is quite unsociable.", "U ko'chaga chiqishni yomon ko'radi, ancha odamovi."),
      w("🎨", "creative", "kriˈeɪtɪv|krieytiv", "sifat", "Ijodkor", "Good at making things and having new ideas.", "He's quite creative and often has new ideas.", "U ancha ijodkor, ko'pincha yangi g'oyalari bo'ladi."),
      w("🧹", "tidy", "ˈtaɪdi|taydi", "sifat", "Ozoda, tartibli", "Liking everything to be in the right place.", "My flatmate is very tidy.", "Kvartiradoshim juda tartibli."),
      w("👕", "untidy", "ʌnˈtaɪdi|antaydi", "sifat", "Tartibsiz", "Not tidy.", "The children are so untidy. Look at their bedroom!", "Bolalar shunchalik tartibsiz. Xonalariga qarang!"),
      w("⏳", "patient", "ˈpeɪʃnt|peyshnt", "sifat", "Sabrli", "Able to wait without getting angry.", "I'm patient and don't mind if things take a long time.", "Men sabrliman, ish uzoq cho'zilsa ham xafa bo'lmayman."),
      w("🤝", "honest", "ˈɒnɪst|onist", "sifat", "Halol, rostgo'y", "Always telling the truth.", "She's honest — she always tells the truth.", "U rostgo'y — doim haqiqatni aytadi."),
      w("🧠", "clever", "ˈklevə|kleva", "sifat", "Aqlli", "Quick at learning and understanding.", "My sister is clever and gets top marks.", "Opam aqlli, eng yuqori baholarni oladi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("💻", "smart", "smɑːt|smaat", "sifat", "Aqlli, zukko", "Clever.", "He's really smart. He knows everything about computers.", "U juda zukko. Kompyuter haqida hamma narsani biladi."),
      w("🤪", "stupid", "ˈstjuːpɪd|styuupid", "sifat", "Ahmoqona, ahmoq", "Not clever.", "It was a stupid mistake, and I'm sorry.", "Bu ahmoqona xato edi, kechiring."),
      w("🛋️", "lazy", "ˈleɪzi|leyzi", "sifat", "Dangasa", "Not wanting to work.", "My flatmate is quite lazy. He never does the washing-up.", "Kvartiradoshim ancha dangasa. Hech qachon idish yuvmaydi."),
      w("🐝", "hard-working", "ˌhɑːd ˈwɜːkɪŋ|haad wooking", "sifat", "Mehnatkash", "Working a lot and with energy.", "She's very hard-working and works long hours.", "U juda mehnatkash, uzoq soatlab ishlaydi."),
      w("🤔", "introvert", "ˈɪntrəvɜːt|intravoot", "ot", "Introvert", "A quiet person who often prefers to be alone.", "I'm an introvert, so I don't enjoy big parties.", "Men introvertman, shuning uchun katta bazmlarni yoqtirmayman."),
      w("🎤", "extrovert", "ˈekstrəvɜːt|ekstravoot", "ot", "Extrovert", "A person who loves being with other people.", "She's an extrovert and loves meeting new people.", "U extrovert, yangi odamlar bilan tanishishni yaxshi ko'radi."),
      w("🏷️", "characteristic", "ˌkærəktəˈrɪstɪk|kerektaristik", "ot", "Xususiyat", "A typical quality of somebody or something.", "Being calm is his main characteristic.", "Vazminlik — uning asosiy xususiyati."),
      w("🏢", "workplace", "ˈwɜːkpleɪs|wookpleys", "ot", "Ish joyi", "The place where people work.", "Our workplace is open and very noisy.", "Ish joyimiz ochiq va juda shovqinli."),
      w("📈", "best-selling", "ˌbest ˈselɪŋ|best seling", "sifat", "Eng ko'p sotilgan, bestseller", "Bought by a lot of people.", "She's the author of a best-selling book.", "U eng ko'p sotilgan kitob muallifi."),
      w("🏠", "flatmate", "ˈflætmeɪt|fletmeyt", "ot", "Kvartiradosh", "A person who shares a flat with you.", "I have a new flatmate called Max.", "Maks ismli yangi kvartiradoshim bor."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🗣️", "tell the truth", "ˌtel ðə ˈtruːθ|tel za truus", "ibora", "Rostini aytmoq", "Say what is really true.", "Please tell the truth — did you like the meal?", "Iltimos, rostini ayt — ovqat yoqdimi?"),
      w("🤥", "tell a lie", "ˌtel ə ˈlaɪ|tel a lay", "ibora", "Yolg'on gapirmoq", "Say something that isn't true.", "Never tell a lie to your friends.", "Do'stlaringga hech qachon yolg'on gapirma."),
      w("🎯", "be good at", "ˌbi ˈɡʊd ət|bi gud at", "ibora", "…ga usta bo'lmoq", "Be able to do something well; + -ing or noun.", "You have to be good at listening in this job.", "Bu ishda tinglay bilish kerak."),
      w("💬", "opinion", "əˈpɪnjən|apinyan", "ot", "Fikr", "What you think about something.", "Quiet people don't always give their opinion.", "Kamgap odamlar har doim ham fikrini aytavermaydi."),
      w("🧍", "alone", "əˈləʊn|aloun", "ravish", "Yolg'iz, o'zi", "Without other people.", "Introverts enjoy spending time alone.", "Introvertlar yolg'iz vaqt o'tkazishni yoqtiradi."),
      w("👤", "stranger", "ˈstreɪndʒə|streynja", "ot", "Notanish odam", "A person you don't know.", "He isn't afraid to talk to a stranger.", "U notanish odam bilan gaplashishdan qo'rqmaydi."),
      w("🎲", "take a risk", "ˌteɪk ə ˈrɪsk|teyk a risk", "ibora", "Tavakkal qilmoq", "Do something that could go wrong.", "Sometimes you have to take a risk.", "Ba'zan tavakkal qilishga to'g'ri keladi."),
      w("🧩", "solve", "sɒlv|solv", "fe'l", "Yechmoq, hal qilmoq", "Find the answer to a problem.", "She can solve difficult problems quickly.", "U qiyin muammolarni tez hal qila oladi."),
      w("🏆", "successful", "səkˈsesfl|saksesfl", "sifat", "Muvaffaqiyatli", "Doing well and getting what you want.", "Quiet people can be just as successful as loud people.", "Kamgap odamlar ham gapdonlar kabi muvaffaqiyatli bo'la oladi."),
      w("😌", "calm", "kɑːm|kaam", "sifat", "Vazmin, xotirjam", "Not worried, angry or excited.", "She stays calm when things go wrong.", "Ishlar yurishmay qolganda ham u xotirjam qoladi."),
    ],
  },
];

const DESK = `THE QUIET ROOM
Three years ago, Laylo Rahimova's company moved into a new office. It was brighter and more modern than the old one, but there were no walls! Forty people worked in one big room. «The extroverts loved it,» says Laylo, the manager. «They were happier than before. But the quieter workers became less productive, and two of them left.»
So Laylo asked everybody a simple question: where do you do your best work? The answers surprised her. Her most creative designer worked at home at 6 a.m. Her fastest programmer often sat in his car!
Laylo decided to build a small room with six desks and one rule: no talking. At first some people laughed at the idea. Now it's the most popular place in the building. «Quiet people aren't less confident than loud people,» Laylo says. «They just need a different place to think. And you know what? The extroverts use the room just as often as the introverts!»`;
const read = reading(DESK);

const tf = trueFalse(`My brother Aziz and I are twins, but we're very different. He's two centimetres taller than me, and he's much tidier — my desk is the untidiest in the house! I'm more sociable than him: I love parties, but he prefers a quiet evening with a book. At school, he was better at maths and I was better at languages. But we're the same in one way: he's just as patient as I am. That's why we never argue!`);

export const B1_16_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("He's not as lazy as you.", ["He's not as lazy as you.", "He's lazier than you.", "He's as lazy as you.", "She's not as lazy as you."]),
      listen("She's the cleverest in the class.", ["She's the cleverest in the class.", "She's cleverer than the class.", "She's clever in the class.", "He's the cleverest in the class."]),
      listen("I'm happier than before.", ["I'm happier than before.", "I'm happy as before.", "I was happier before.", "I'm happier than four."]),
      listen("They're less confident than us.", ["They're less confident than us.", "They're more confident than us.", "They're the least confident.", "They're less confident than others."]),
      listen("My flatmate never tells a lie.", ["My flatmate never tells a lie.", "My flatmate never tells me why.", "My flatmate ever tells a lie.", "My flatmates never tell a lie."]),
      listen("quiet", ["quiet", "quite", "quick", "quit"]),
      listen("patient", ["patient", "passion", "parent", "patent"]),
      listen("honest", ["honest", "onion", "harvest", "honey"]),
    ],
  },
  {
    title: "What are they like?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the adjectives to the descriptions.",
    questions: pairs([
      ["shy|nervous about talking to people", "tidy|likes things in the right place", "honest|always tells the truth", "creative|has lots of new ideas"],
      ["patient|doesn't mind waiting", "sociable|enjoys being with people", "clever|learns things quickly", "lazy|doesn't like working"],
    ]),
  },
  {
    title: "Choose the adjective",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the best word.",
    questions: [
      say("Umida is in the office from eight to eight every day. She's ___.", ["hard-working", "lazy", "shy", "untidy"]),
      say("Karim's clothes are always on the floor. He's ___.", ["untidy", "tidy", "honest", "smart"]),
      say("He gets angry if he waits for two minutes. He isn't ___.", ["patient", "creative", "lazy", "quiet"]),
      say("She's sure that she can pass the exam. She's ___.", ["confident", "shy", "unsociable", "honest"]),
      say("The opposite of clever is ___.", ["stupid", "lazy", "unsociable", "quiet"]),
      say("Someone who loves parties and meeting strangers is an ___.", ["extrovert", "introvert", "author", "adult"]),
    ],
  },
  {
    title: "People we know",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three people talking. Choose the correct answer.",
    questions: [
      hearing(track("6.1"))("Which two words describe Max?", ["tidy and honest", "lazy and untidy", "shy and creative", "clever and sociable"]),
      hearing(track("6.1"))("How does Max keep his books?", ["In alphabetical order", "On the floor", "In a cupboard", "In order of size"]),
      hearing(track("6.1"))("Which two words describe Lena?", ["clever and sociable", "honest and tidy", "shy and hard-working", "lazy and stupid"]),
      hearing(track("6.1"))("What does Lena often do?", ["Go out with her friends", "Stay at home", "Study at night", "Help her brother"]),
      hearing(track("6.1"))("Which two words describe Nico?", ["creative and hard-working", "unsociable and quiet", "patient and shy", "tidy and lazy"]),
      hearing(track("6.1"))("What do Nico and the speaker design?", ["Kitchens", "Clothes", "Offices", "Websites"]),
    ],
  },
  {
    title: "than and as",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear four sentences. Choose the missing words.",
    questions: [
      gaps(track("6.2"), [
        ["My sister's ___ me.", "cleverer than", "as clever as", "clever like"],
        ["My brother isn't ___ my sister.", "as confident as", "more confident than", "less confident than"],
        ["I'm ___ my parents.", "taller than", "as tall as", "older than"],
        ["My youngest brother isn't ___ I am.", "as lazy as", "lazier than", "as crazy as"],
      ]),
    ],
  },
  {
    title: "Five comparisons",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear five sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-6.1"), [
        ["Pilar is ___ than I am.", "smarter", "smaller", "shorter"],
        ["I'm more creative than my brother, but ___ than my sister.", "less creative", "more creative", "less active"],
        ["Mrs Fiore is ___ person I've ever met.", "the most patient", "the least patient", "a more patient"],
        ["They are ___ students in the class.", "the least sociable", "the most sociable", "less sociable"],
        ["Evan isn't as ___ as me.", "confident", "competent", "different"],
      ]),
    ],
  },
  {
    title: "The quiet room",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What was different about the new office?", ["Everybody worked in one large room.", "It was darker.", "It was smaller.", "It was further from the city."]),
      read("How did the new office change the quieter workers?", ["They worked less well.", "They became louder.", "They were happier.", "They earned more."]),
      read("Where did the fastest programmer often work?", ["In his car", "At home", "In a café", "In the library"]),
      read("What is the rule in the small room?", ["You can't talk.", "You can't eat.", "Only introverts can use it.", "You can't use a phone or computer."]),
      read("Who uses the room?", ["Introverts and extroverts equally", "Only introverts", "Mostly managers", "Nobody"]),
    ],
  },
  {
    title: "Twins",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text. True or false?",
    questions: [
      tf("Aziz is taller than the writer.", true),
      tf("Nobody in the house has an untidier desk than Aziz.", false, "The writer's desk is the untidiest."),
      tf("Aziz isn't as sociable as the writer.", true),
      tf("The writer was the better student in maths.", false, "Aziz was better at maths."),
      tf("The two brothers are equally patient.", true),
    ],
  },
  {
    title: "Which comparison?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct form.",
    questions: [
      say("My room is ___ than yours.", ["tidier", "more tidy as", "tidyer", "the tidiest"]),
      say("She's ___ person in our family.", ["the most confident", "more confident", "the confidentest", "most confident"]),
      say("He isn't as ___ his brother.", ["shy as", "shyer than", "shy than", "shyest as"]),
      say("This book is ___ interesting than the last one.", ["less", "least", "fewer", "as"]),
      say("Today is ___ than yesterday.", ["hotter", "hoter", "more hot", "hottest"]),
      say("My English is bad, but my French is ___.", ["worse", "badder", "worst", "more bad"]),
      say("The station is ___ from here than the airport.", ["further", "more far", "farest", "far"]),
      say("Our cousins are younger than ___.", ["us", "we", "our", "ours are"]),
    ],
  },
  {
    title: "Write the form",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the comparative or superlative form.",
    questions: written([
      ["I'm ___ (happy) in a small group than in a big one.", "happier"],
      ["He's the ___ (lazy) person I know.", "laziest"],
      ["People tell me I'm ___ (good) at listening than my sister.", "better"],
      ["This is the ___ (big) chair in the office.", "biggest"],
      ["She's ___ (patient) than me. I hate waiting!", "more patient"],
      ["It was the ___ (bad) day of my life.", "worst"],
      ["My voice isn't as ___ (loud) as yours.", "loud"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("My brother is taller *that me.", "taller than."),
      mistake("She is the *cleverer student in the whole school.", "The whole group: the cleverest."),
      mistake("He's the *more honest person in the team.", "The whole group: the most honest."),
      mistake("I'm not as confident *than my friends.", "as confident as."),
      mistake("This test was *easyer than the last one.", "easy → easier."),
      mistake("She's very good *in solving problems.", "good at."),
      mistake("My friend always *says the truth.", "tells the truth."),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Tap the stressed syllable.",
    questions: stress([
      ["cre|a|tive", 1],
      ["so|cia|ble", 0],
      ["con|fi|dent", 0],
      ["pa|tient", 0],
      ["in|tro|vert", 0],
      ["suc|cess|ful", 1],
      ["o|pi|nion", 1],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "My sister is more creative than me.",
      "He is the most patient person I know.",
      "I am not as tall as my father.",
      "She is just as clever as her brother.",
      "Introverts enjoy spending time alone.",
      "This is the least interesting book in the library.",
    ]),
  },
  {
    title: "Talking about people",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What's your new flatmate like?", ["She's very tidy and quite shy.", "She likes coffee.", "She's a flat.", "Yes, I like her."]),
      say("Who's older, you or your brother?", ["He is. He's three years older than me.", "I'm as older.", "We're the oldest than.", "My brother is old man."]),
      say("Are you an introvert?", ["I think so. I'm happier in small groups.", "Yes, I'm introverting.", "No, I'm at home.", "I'm the introvert than you."]),
      say("Is your job as stressful as mine?", ["No, mine's much less stressful.", "Yes, it's stressfuller.", "It's as than yours.", "No, it's the job."]),
      say("Who's the most hard-working person you know?", ["My mum. She never stops!", "I know him yesterday.", "He works hard than me.", "Because she's lazy."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "My sister's cleverer than me.",
      "My brother isn't as confident as my sister.",
      "I'm taller than my parents.",
      "She's the most patient person I know.",
      "He's just as creative as his sister.",
      "I'm happier in small groups.",
    ]),
  },
];
