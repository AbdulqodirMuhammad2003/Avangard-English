/**
 * B1, 2-dars — «Free time». Bo'sh vaqt mashg'ulotlari (go camping, do yoga,
 * play chess …), yozuvchi va yuguruvchi Murakami haqidagi suhbat.
 * Grammatika: present simple va takroriylik ravishlari (nearly always,
 * hardly ever, every now and then …).
 * Navigate B1, 1.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_02_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("💯", "nearly always", "ˌnɪəli ˈɔːlweɪz|niali oolweyz", "ibora", "Deyarli har doim", "Almost 100% of the time.", "He nearly always plays computer games after school.", "U maktabdan keyin deyarli har doim kompyuter o'yinlari o'ynaydi."),
      w("📆", "most days", "ˌməʊst ˈdeɪz|moust deyz", "ibora", "Deyarli har kuni", "On almost every day of the week.", "He does karate most days.", "U deyarli har kuni karate bilan shug'ullanadi."),
      w("🔁", "every now and then", "ˌevri ˌnaʊ ən ˈðen|evri nau an zen", "ibora", "Ahyon-ahyonda", "Sometimes, but not regularly.", "I chat with my old classmates every now and then.", "Eski sinfdoshlarim bilan ahyon-ahyonda yozishib turaman."),
      w("🤏", "occasionally", "əˈkeɪʒnəli|akeyjnali", "ravish", "Goho, ba'zan", "Sometimes, but not often.", "We occasionally spend time with relatives.", "Goho qarindoshlar bilan vaqt o'tkazamiz."),
      w("🦄", "rarely", "ˈreəli|reali", "ravish", "Kamdan-kam", "Not often.", "She rarely goes for a walk.", "U kamdan-kam sayrga chiqadi."),
      w("🚫", "hardly ever", "ˌhɑːdli ˈevə|haadli eva", "ibora", "Deyarli hech qachon", "Almost never.", "We hardly ever go out for a coffee.", "Biz deyarli hech qachon qahva ichgani chiqmaymiz."),
      w("2️⃣", "once or twice a week", "ˌwʌns ɔː ˌtwaɪs ə ˈwiːk|wans oo tways a wiik", "ibora", "Haftada bir-ikki marta", "One or two times every week.", "She does aerobics once or twice a week.", "U haftada bir-ikki marta aerobika bilan shug'ullanadi."),
      w("🗓️", "one day off", "ˌwʌn deɪ ˈɒf|wan dey of", "ibora", "Bir kun dam (ishsiz kun)", "One day when you don't work or train.", "He usually has one day off a week.", "U odatda haftada bir kun dam oladi."),
      w("🧍", "on your own", "ˌɒn jər ˈəʊn|on yor oun", "ibora", "Yolg'iz, o'zingiz", "Alone, without other people.", "Running is something you can do on your own.", "Yugurish — yolg'iz o'zingiz qila oladigan mashg'ulot."),
      w("👫", "with other people", "wɪð ˌʌðə ˈpiːpl|wiz aza piipl", "ibora", "Boshqalar bilan birga", "Not alone; in a group.", "You usually play basketball with other people.", "Basketbolni odatda boshqalar bilan birga o'ynaysiz."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🏕️", "go camping", "ˌɡəʊ ˈkæmpɪŋ|gou kemping", "ibora", "Chodir bilan dam olishga bormoq", "Sleep in a tent on holiday.", "We usually go camping in the summer.", "Biz odatda yozda chodir bilan dam olishga boramiz."),
      w("🏃", "go running", "ˌɡəʊ ˈrʌnɪŋ|gou raning", "ibora", "Yugurishga chiqmoq", "Run for exercise.", "Do you ever go running?", "Hech yugurishga chiqasizmi?"),
      w("🚶", "go for a walk", "ˌɡəʊ fər ə ˈwɔːk|gou for a wook", "ibora", "Sayrga chiqmoq", "Walk somewhere because you enjoy it.", "Let's go for a walk in the park.", "Keling, parkda sayrga chiqaylik."),
      w("☕", "go out for a coffee", "ˌɡəʊ ˌaʊt fər ə ˈkɒfi|gou aut for a kofi", "ibora", "Kafega qahva ichgani chiqmoq", "Meet someone in a café.", "Do you want to go out for a coffee after work?", "Ishdan keyin qahva ichgani chiqishni xohlaysizmi?"),
      w("🏋️", "go to the gym", "ˌɡəʊ tə ðə ˈdʒɪm|gou ta za jim", "ibora", "Sport zaliga bormoq", "Visit a place with exercise machines.", "I sometimes go to the gym after work.", "Ba'zan ishdan keyin sport zaliga boraman."),
      w("🧘", "do yoga", "ˌduː ˈjəʊɡə|duu youga", "ibora", "Yoga bilan shug'ullanmoq", "Do slow exercises for the body and mind.", "They do yoga together every morning.", "Ular har kuni ertalab birga yoga bilan shug'ullanadi."),
      w("🤸", "do aerobics", "ˌduː eəˈrəʊbɪks|duu earoubiks", "ibora", "Aerobika qilmoq", "Do fast exercises to music.", "My mum and her friends do aerobics on Tuesdays.", "Onam va dugonalari seshanba kunlari aerobika qiladi."),
      w("♟️", "play chess", "ˌpleɪ ˈtʃes|pley ches", "ibora", "Shaxmat o'ynamoq", "Play a board game with a king and a queen.", "My grandfather taught me to play chess.", "Bobom menga shaxmat o'ynashni o'rgatgan."),
      w("🃏", "play cards", "ˌpleɪ ˈkɑːdz|pley kaadz", "ibora", "Karta o'ynamoq", "Play a game with a set of 52 cards.", "Marta and Felix often play cards together.", "Marta bilan Feliks tez-tez birga karta o'ynaydi."),
      w("🌳", "outdoors", "ˌaʊtˈdɔːz|autdooz", "ravish", "Ochiq havoda", "Outside, not in a building.", "The children always play outdoors in good weather.", "Havo yaxshi bo'lsa, bolalar doim ochiq havoda o'ynaydi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🏠", "indoors", "ˌɪnˈdɔːz|indooz", "ravish", "Bino ichida", "Inside a building.", "It's raining, so let's play cards indoors.", "Yomg'ir yog'yapti, keling, ichkarida karta o'ynaylik."),
      w("🎽", "marathon", "ˈmærəθən|merasan", "ot", "Marafon (42 km yugurish)", "A race of about 42 kilometres.", "He runs at least one marathon every year.", "U har yili kamida bitta marafonda yuguradi."),
      w("🏊", "triathlon", "traɪˈæθlən|trayeslan", "ot", "Triatlon", "A race with swimming, cycling and running.", "A triathlon is swimming, cycling and running in one race.", "Triatlon — bitta musobaqada suzish, velosiped va yugurish."),
      w("🥇", "beat other people", "ˌbiːt ˌʌðə ˈpiːpl|biit aza piipl", "ibora", "Boshqalarni yengmoq", "Win against others in a game or race.", "He isn't interested in trying to beat other people.", "Uni boshqalarni yengish qiziqtirmaydi."),
      w("🎯", "achieve your goals", "əˌtʃiːv jə ˈɡəʊlz|achiiv yo goulz", "ibora", "Maqsadlaringizga erishmoq", "Do what you wanted and planned to do.", "Work hard and you can achieve your goals.", "Ko'p mehnat qilsangiz, maqsadlaringizga erishasiz."),
      w("💪", "keep fit", "ˌkiːp ˈfɪt|kiip fit", "ibora", "Sog'lom, baquvvat bo'lib yurmoq", "Stay healthy by doing exercise.", "Many people go swimming to keep fit.", "Ko'pchilik baquvvat bo'lib yurish uchun suzishga boradi."),
      w("📈", "get better at", "ˌɡet ˈbetər ət|get betar at", "ibora", "…ni yaxshiroq bajaradigan bo'lmoq", "Improve a skill.", "If you practise, you get better at running.", "Mashq qilsangiz, yugurishni yaxshiroq bajaradigan bo'lasiz."),
      w("✍️", "novelist", "ˈnɒvəlɪst|novalist", "ot", "Romannavis", "A person who writes long stories (novels).", "Haruki Murakami is a famous Japanese novelist.", "Haruki Murakami — mashhur yapon romannavisi."),
      w("🛋️", "lazy", "ˈleɪzi|leyzi", "sifat", "Dangasa, erinchoq", "Not wanting to do any work or exercise.", "When I feel lazy, I stay at home and watch films.", "Dangasaligim tutsa, uyda qolib film ko'raman."),
      w("⚡", "full of energy", "ˌfʊl əv ˈenədʒi|ful av enaji", "ibora", "G'ayratga to'la", "Very active and not tired.", "After a good night's sleep I'm full of energy.", "Yaxshi uxlab turgach, g'ayratga to'la bo'laman."),
    ],
  },
];

const TEXT = `TWO PEOPLE, TWO WAYS TO RELAX
Dilnoza is a nurse in Tashkent. She works long hours, but she's nearly always full of energy. She goes swimming most days before work, and she does yoga with a friend once or twice a week. She hardly ever watches TV. «I spend all day indoors at the hospital,» she says, «so in my free time I want to be outdoors or in the water.»
Martin is a web designer from Germany. He sits at a computer all day, and in the evening he often plays computer games too! He rarely does any sport, but every now and then he goes for a walk with his dog. His real love is chess. He's a member of a chess club and plays there every Thursday. «People say I'm lazy,» he says, «but chess is sport for your brain.»`;
const read = reading(TEXT);

export const B1_02_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("He does karate most days.", ["He does karate most days.", "He does karate on Mondays.", "He did karate most days.", "He does karate some days."]),
      listen("She rarely goes for a walk.", ["She rarely goes for a walk.", "She really goes for a walk.", "She rarely goes to work.", "She rarely went for a walk."]),
      listen("We hardly ever go out for a coffee.", ["We hardly ever go out for a coffee.", "We nearly always go out for a coffee.", "We hardly ever go out for a copy.", "We never go out for a coffee."]),
      listen("I'm never late for work.", ["I'm never late for work.", "I'm nearly late for work.", "I was never late for work.", "I'm never late for a walk."]),
      listen("Do you ever go running?", ["Do you ever go running?", "Do you never go running?", "Did you ever go running?", "Do you often go running?"]),
      listen("They do yoga once or twice a week.", ["They do yoga once or twice a week.", "They do yoga once a week.", "They did yoga once or twice a week.", "They do yoga once or twice a month."]),
      listen("outdoors", ["outdoors", "indoors", "outside", "two doors"]),
      listen("marathon", ["marathon", "marathons", "triathlon", "maritime"]),
    ],
  },
  {
    title: "Murakami: why he runs",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a radio programme about a book by Haruki Murakami. Choose the correct answer.",
    questions: [
      hearing(track("1.4"))("What is the book about?", ["Running and Murakami's life", "How to write a novel", "Japanese baseball", "Jazz music in Tokyo"]),
      hearing(track("1.4"))("Why doesn't he really enjoy team sports?", ["He isn't worried about beating other people.", "He isn't very fit.", "He hasn't got any free time.", "He doesn't like being outdoors."]),
      hearing(track("1.4"))("What did he do in 1982?", ["He sold his jazz bar and became a writer.", "He opened a jazz bar.", "He ran his first marathon.", "He moved to Greece."]),
      hearing(track("1.4"))("How many miles does he run every week?", ["36", "26", "16", "63"]),
      hearing(track("1.4"))("How often does he do a marathon?", ["At least once a year", "Once a month", "Once or twice a week", "Every five years"]),
      hearing(track("1.4"))("What kind of music does he nearly always listen to when he runs?", ["Rock", "Jazz", "Classical", "Pop"]),
    ],
  },
  {
    title: "How often? Listen for the adverb",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the programme again. Choose the words that describe how often.",
    questions: [
      gaps(track("1.4"), [
        ["He says he runs ___.", "most days", "every now and then", "once a week"],
        ["He ___ has one day off a week.", "usually", "never", "hardly ever"],
        ["He ___ thinks about the weather.", "sometimes", "always", "rarely"],
        ["He ___ gets an idea for a book.", "occasionally", "usually", "never"],
        ["He ___ listens to rock music.", "nearly always", "hardly ever", "sometimes"],
      ]),
    ],
  },
  {
    title: "Find the stressed words",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear three sentences. Choose the missing words — they are all stressed.",
    questions: [
      gaps(track("1.5"), [
        ["He sometimes thinks about the ___.", "weather", "future", "winter"],
        ["Once or twice a ___ he does a triathlon.", "year", "month", "week"],
        ["It is often about getting ___ at something.", "better", "faster", "older"],
      ]),
    ],
  },
  {
    title: "play, do or go?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct verb.",
    questions: [
      say("I ___ yoga before breakfast.", ["do", "play", "go"]),
      say("We ___ camping every August.", ["go", "do", "play"]),
      say("They ___ chess in the school club.", ["play", "do", "go"]),
      say("Do you ___ swimming in the sea?", ["go", "do", "play"]),
      say("My cousins ___ karate twice a week.", ["do", "go", "play"]),
      say("Let's ___ basketball after class.", ["play", "go", "do"]),
      say("I want to ___ out for a meal tonight.", ["go", "do", "play"]),
      say("You should ___ more exercise.", ["do", "go", "play"]),
      say("They ___ cards when it rains.", ["play", "do", "go"]),
      say("Shall we ___ for a walk?", ["go", "play", "do"]),
    ],
  },
  {
    title: "From 0% to 100%",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the expressions to their meanings.",
    questions: pairs([
      ["nearly always|almost 100%", "hardly ever|almost never", "every now and then|sometimes", "never|0%"],
      ["most days|about five or six days a week", "twice a day|in the morning and in the evening", "once a week|only on Fridays", "once a year|every January"],
    ]),
  },
  {
    title: "Two ways to relax",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("How often does Dilnoza go swimming?", ["Most days", "Once or twice a week", "Every Thursday", "Hardly ever"]),
      read("Why does she like being outdoors?", ["She's indoors at work all day.", "She doesn't like water.", "Her friend has a garden.", "She hasn't got a TV."]),
      read("Which activity does Martin do every now and then?", ["He goes for a walk.", "He plays chess.", "He does yoga.", "He goes swimming."]),
      read("When does Martin go to his club?", ["On Thursdays", "Every evening", "At the weekend", "Once a month"]),
      read("What does Martin think about chess?", ["It's sport for your brain.", "It's only for lazy people.", "It's boring without friends.", "It's better with music."]),
    ],
  },
  {
    title: "Where does the adverb go?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct sentence.",
    questions: [
      say("(always)", ["She always goes to bed early.", "She goes always to bed early.", "Always she goes to bed early."]),
      say("(never)", ["He is never late.", "He never is late.", "He isn't never late."]),
      say("(usually)", ["We don't usually go abroad.", "We usually don't go never abroad.", "We don't go usually abroad."]),
      say("(often)", ["Do you often play tennis?", "Often do you play tennis?", "Do often you play tennis?"]),
      say("(every now and then)", ["I cook a nice meal every now and then.", "I cook every now and then a nice meal.", "I every now and then cook a nice meal."]),
      say("(hardly ever)", ["I hardly ever watch TV.", "I don't hardly ever watch TV.", "I watch hardly ever TV."]),
      say("(always, question with be)", ["Are you always tired on Fridays?", "Always are you tired on Fridays?", "Do you always are tired on Fridays?"]),
      say("(twice a month)", ["They go out for a meal twice a month.", "They go twice a month out for a meal.", "They twice a month go out for a meal."]),
    ],
  },
  {
    title: "Present simple: verb forms",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the correct form of the verb in brackets.",
    questions: written([
      ["My best friend usually ___ (go) to the gym after work.", "goes"],
      ["She often ___ (watch) films in the evening.", "watches"],
      ["We ___ (not / go) camping very often.", "don't go|do not go"],
      ["He ___ (not / like) team sports.", "doesn't like|does not like"],
      ["How often ___ (do) your sister go to yoga classes?", "does"],
      ["Tom rarely ___ (have) a day off.", "has"],
      ["My parents never ___ (play) computer games.", "play"],
      ["Anna ___ (study) English most days.", "studies"],
    ]),
  },
  {
    title: "Say it another way",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the sentence with the same meaning.",
    questions: [
      say("I play golf two or three times a year.", ["I rarely play golf.", "I usually play golf.", "I never play golf."]),
      say("He goes running on Monday, Tuesday, Wednesday, Friday and Saturday.", ["He goes running most days.", "He goes running once or twice a week.", "He hardly ever goes running."]),
      say("They almost never eat meat.", ["They hardly ever eat meat.", "They nearly always eat meat.", "They often eat meat."]),
      say("She sometimes goes swimming.", ["She goes swimming every now and then.", "She goes swimming every day.", "She rarely goes swimming, only once a year."]),
      say("We have pizza every Friday.", ["We have pizza once a week.", "We have pizza twice a week.", "We have pizza most days."]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She *go running every morning.", "she → goes."),
      mistake("I'm *not never late for work.", "never already has a negative meaning: I'm never late."),
      mistake("He doesn't often *plays chess.", "doesn't + base form: play."),
      mistake("We *make yoga twice a week.", "do yoga."),
      mistake("I hardly *never eat fast food.", "hardly ever."),
      mistake("They go *to camping in the summer.", "go camping (no «to»)."),
      mistake("How often *are you play football?", "Present simple question: do."),
      mistake("My brother goes to the gym two *time a week.", "two times a week / twice a week."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "He nearly always listens to rock music.",
      "We don't usually go abroad on holiday.",
      "I am never worried about beating other people.",
      "How often do you go swimming?",
      "She hardly ever has a day off.",
      "My family go out for a meal twice a month.",
      "Is James always at the gym?",
    ]),
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Listen and choose the stressed syllable.",
    questions: stress([
      ["mar|a|thon", 0],
      ["tri|ath|lon", 1],
      ["nov|el|ist", 0],
      ["out|doors", 1],
      ["o|cca|sion|ally", 1],
      ["en|er|gy", 0],
    ]),
  },
  {
    title: "Talk about your free time",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("How often do you go to the gym?", ["Once or twice a week.", "For an hour.", "With my brother.", "Yes, I often do."]),
      say("Do you ever go running?", ["No, hardly ever. I prefer swimming.", "Yes, I'm running now.", "No, I go running every day.", "Yes, I ever go running."]),
      say("We hardly ever see our cousins.", ["Oh? Why not?", "Great! Every day?", "Yes, I do.", "How much is it?"]),
      say("What do you usually do on Sundays?", ["I nearly always go for a walk.", "I went for a walk.", "I'm going for a walk now.", "I like Sundays because."]),
      say("Do you do any other sports?", ["Yes, I play tennis every now and then.", "Yes, I do tennis every now and then.", "Yes, I go tennis.", "No, I play a lot of sports."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "He sometimes thinks about the weather.",
      "Once or twice a year he does a triathlon.",
      "It is often about getting better at something.",
      "We hardly ever go out for a coffee.",
      "I'm nearly always in bed by eleven.",
      "Do you ever go running?",
      "How often do you go to the gym?",
    ]),
  },
];
