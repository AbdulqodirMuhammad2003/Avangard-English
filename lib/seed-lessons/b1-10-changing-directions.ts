/**
 * B1, 10-dars — «Changing directions». Hayot bosqichlari va voqealari
 * (teenager, middle-aged, retire, change career …).
 * Grammatika: -ing yoki to + infinitive talab qiladigan fe'llar.
 * Navigate B1, 4.1 asosida: tinglashda kitob treki, lug'at misollari kitob
 * Wordlist'idan yoki unga yaqin; matnlar va mashqlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_10_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🧑", "teenager", "ˈtiːneɪdʒə|tiineyja", "ot", "O'smir", "A person between 13 and 19 years old.", "As a teenager, he played concerts around the world.", "O'smirligida u dunyo bo'ylab konsertlar bergan."),
      w("👵", "elderly", "ˈeldəli|eldali", "sifat", "Keksa", "Old (a polite word).", "An elderly man lives next door to us.", "Yonimizda bir keksa kishi yashaydi."),
      w("👨‍🦳", "middle-aged", "ˌmɪdl ˈeɪdʒd|midl eyjd", "sifat", "O'rta yoshli", "Between about 45 and 60 years old.", "They're a middle-aged couple with grown-up children.", "Ular katta farzandlari bor o'rta yoshli juftlik."),
      w("2️⃣", "in his late twenties", "ɪn hɪz ˌleɪt ˈtwentiz|in hiz leyt twentiz", "ibora", "28–29 yoshlarda", "Aged 27, 28 or 29.", "I think he's in his late twenties.", "Menimcha, u 28–29 yoshlarda."),
      w("🔢", "in her mid-twenties", "ɪn hə ˌmɪd ˈtwentiz|in ha mid twentiz", "ibora", "25 yoshlar atrofida", "Aged about 24 to 26.", "She's in her mid-twenties and works as a nurse.", "U 25 yoshlar atrofida, hamshira bo'lib ishlaydi."),
      w("6️⃣", "in their sixties", "ɪn ðeə ˈsɪkstiz|in zea sikstiz", "ibora", "60–69 yoshda", "Aged 60 to 69.", "A lot of people retire in their sixties.", "Ko'p odamlar 60 yoshdan keyin nafaqaga chiqadi."),
      w("🎓", "go to university", "ˌɡəʊ tə ˌjuːnɪˈvɜːsəti|gou ta yuunivoosati", "ibora", "Universitetga kirmoq, o'qimoq", "Study at a university.", "She wants to go to university next year.", "U kelasi yil universitetga kirmoqchi."),
      w("🏫", "leave school", "ˌliːv ˈskuːl|liiv skuul", "ibora", "Maktabni bitirmoq", "Finish school for ever.", "What are you going to do when you leave school?", "Maktabni bitirgach, nima qilmoqchisan?"),
      w("🧳", "leave home", "ˌliːv ˈhəʊm|liiv houm", "ibora", "Ota-ona uyidan ketmoq", "Stop living with your parents.", "She decided to leave home at eighteen.", "U 18 yoshida ota-ona uyidan ketishga qaror qildi."),
      w("📜", "pass your exams", "ˌpɑːs jɔːr ɪɡˈzæmz|paas yoor igzemz", "ibora", "Imtihonlardan o'tmoq", "Get good enough results in exams.", "You need to pass your exams before you can be a doctor.", "Shifokor bo'lishdan oldin imtihonlardan o'tishingiz kerak."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("💍", "get married", "ˌɡet ˈmærid|get merid", "ibora", "Turmush qurmoq", "Become husband and wife.", "They want to get married on a beach.", "Ular plyajda turmush qurishmoqchi."),
      w("👶", "have a baby", "ˌhæv ə ˈbeɪbi|hev a beybi", "ibora", "Farzandli bo'lmoq", "Become a parent.", "My sister is going to have a baby in May.", "Opam may oyida farzandli bo'ladi."),
      w("📦", "move house", "ˌmuːv ˈhaʊs|muuv haus", "ibora", "Boshqa uyga ko'chmoq", "Go to live in a different house.", "I hate packing, so I don't want to move house again.", "Narsa yig'ishni yomon ko'raman, yana ko'chishni istamayman."),
      w("✈️", "spend time abroad", "ˌspend taɪm əˈbrɔːd|spend taym abrood", "ibora", "Chet elda yashab kelmoq", "Live or stay in another country.", "I'd like to spend time abroad and learn Spanish.", "Chet elda yashab, ispan tilini o'rganishni xohlardim."),
      w("💼", "start your own business", "ˌstɑːt jɔːr əʊn ˈbɪznəs|staat yoor oun biznas", "ibora", "O'z biznesingizni ochmoq", "Open a company that belongs to you.", "It's not easy to start your own business.", "O'z biznesingizni ochish oson emas."),
      w("🧭", "career", "kəˈrɪə|karia", "ot", "Kasb, martaba", "The jobs that you do during your life.", "He had a long career in music.", "Uning musiqadagi faoliyati uzoq davom etgan."),
      w("🔀", "change career", "ˌtʃeɪndʒ kəˈrɪə|cheynj karia", "ibora", "Kasbini o'zgartirmoq", "Start doing a very different kind of job.", "He was a teacher, but he wants to change career.", "U o'qituvchi edi, lekin kasbini o'zgartirmoqchi."),
      w("🎣", "take up", "ˌteɪk ˈʌp|teyk ap", "fe'l", "(Mashg'ulotni) boshlamoq", "Start doing a hobby or sport.", "I want to take up a new hobby.", "Yangi mashg'ulot boshlamoqchiman."),
      w("🛑", "give up", "ˌɡɪv ˈʌp|giv ap", "fe'l", "Tashlamoq, voz kechmoq", "Stop doing something.", "Don't give up! You're doing really well.", "Taslim bo'lma! Juda yaxshi ketyapsan."),
      w("🏖️", "retire", "rɪˈtaɪə|ritaya", "fe'l", "Nafaqaga chiqmoq", "Stop working because you are old.", "He's going to retire from teaching next year.", "U kelasi yil o'qituvchilikdan nafaqaga chiqadi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🤔", "decide", "dɪˈsaɪd|disayd", "fe'l", "Qaror qilmoq", "Choose what to do.", "I can't decide what to study.", "Nima o'qishni hal qila olmayapman."),
      w("🤞", "hope", "həʊp|houp", "fe'l", "Umid qilmoq", "Want something to happen.", "I hope to see you again soon.", "Tez orada yana ko'rishamiz degan umiddaman."),
      w("🗓️", "plan", "plæn|plen", "fe'l", "Rejalashtirmoq", "Decide what you are going to do.", "We plan to visit Japan next spring.", "Kelasi bahorda Yaponiyaga borishni rejalashtiryapmiz."),
      w("🤝", "agree", "əˈɡriː|agrii", "fe'l", "Rozi bo'lmoq", "Say yes to an idea.", "Did your dad agree to help you?", "Dadang senga yordam berishga rozi bo'ldimi?"),
      w("💭", "imagine", "ɪˈmædʒɪn|imejin", "fe'l", "Tasavvur qilmoq", "Make a picture in your mind.", "I can't imagine living in another country.", "Boshqa mamlakatda yashashni tasavvur qila olmayman."),
      w("🔁", "keep", "kiːp|kiip", "fe'l", "(Qilishda) davom etavermoq", "Continue to do something or do it many times.", "I keep losing my keys!", "Kalitlarimni yo'qotaveraman!"),
      w("🎹", "pianist", "ˈpiːənɪst|piianist", "ot", "Pianinochi", "A person who plays the piano.", "She wanted to follow her dream of being a pianist.", "U pianinochi bo'lish orzusi ortidan bormoqchi edi."),
      w("🎼", "conductor", "kənˈdʌktə|kandakta", "ot", "Dirijyor", "A person who leads an orchestra.", "The conductor walked onto the stage.", "Dirijyor sahnaga chiqdi."),
      w("🎤", "perform", "pəˈfɔːm|pafoom", "fe'l", "Chiqish qilmoq, ijro etmoq", "Act, sing or play in front of people.", "They perform in concerts all over the world.", "Ular butun dunyoda konsertlarda chiqish qiladi."),
      w("🤕", "injury", "ˈɪndʒəri|injari", "ot", "Jarohat", "Damage to a part of your body.", "He stopped playing football after a bad injury.", "Og'ir jarohatdan keyin u futbolni tashladi."),
    ],
  },
];

const TEXT = `IT'S NEVER TOO LATE
Gulnora is 58 and she's a baker. But this is her third career. When she left school, she wanted to be a dancer. She practised for hours every day and performed in theatres until her late twenties. Then a knee injury changed everything. «I had to stop dancing,» she says. «For a year I couldn't even listen to music.»
She decided to go to university and became an accountant. The money was good, but she couldn't stand sitting in an office. She kept looking at the clock! In the evenings she baked cakes for her friends, and they kept asking for more.
At fifty she agreed to make a wedding cake for a neighbour. The photos were a big success online, and six months later she gave up her office job and started her own business. «People say I need to slow down and think about retiring,» she laughs. «But I don't plan to stop. I hope to open a second shop next year!»`;
const read = reading(TEXT);

const DANIEL = hearing(
  "My name's Daniel and I'm in my early thirties. When I left school, I didn't go to university because I wanted to earn money. I got a job in a bank, but I hated it. I kept thinking about the sea. Two years ago I decided to change career and I learned to dive. Now I live in Egypt and I teach tourists. I enjoy meeting people from different countries. I don't earn a lot, but I can't imagine going back to the bank!"
);

export const B1_10_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("She's in her mid-twenties.", ["She's in her mid-twenties.", "She's in her late twenties.", "He's in his mid-twenties.", "She's in her mid-thirties."]),
      listen("I'd like to take up tennis.", ["I'd like to take up tennis.", "I like taking up tennis.", "I'd like to give up tennis.", "I'd like to take a tennis ball."]),
      listen("He kept changing his mind.", ["He kept changing his mind.", "He keeps changing his mind.", "He kept changing his mine.", "He can't change his mind."]),
      listen("They hope to have children.", ["They hope to have children.", "They hoped to have children.", "They hope to help children.", "They both have children."]),
      listen("We moved house last year.", ["We moved house last year.", "We move house next year.", "We lost our house last year.", "We moved out last year."]),
      listen("career", ["career", "carrier", "carry", "Korea"]),
      listen("retire", ["retire", "retry", "return", "tired"]),
      listen("elderly", ["elderly", "early", "elder", "easily"]),
    ],
  },
  {
    title: "How old are they?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the ages to the phrases.",
    questions: pairs([
      ["16 years old|a teenager", "22 years old|in your early twenties", "25 years old|in your mid-twenties", "29 years old|in your late twenties"],
      ["52 years old|middle-aged", "85 years old|elderly", "64 years old|in your sixties", "7 years old|a child"],
    ]),
  },
  {
    title: "Life events",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the rest of the phrase.",
    questions: pairs([
      ["get|married", "leave|home", "have|a baby", "pass|your driving test"],
      ["start|your own business", "go to|university", "take up|a new sport", "spend|time abroad"],
    ]),
  },
  {
    title: "Which word?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word or phrase.",
    questions: [
      say("My grandfather wants to ___ when he's 65. He's tired of working.", ["retire", "take up", "leave school", "get a job"]),
      say("I was bored at weekends, so I ___ painting.", ["took up", "gave up", "grew up", "got up"]),
      say("She ___ chocolate because she wanted to be healthier.", ["gave up", "took up", "passed", "left"]),
      say("They need a bigger flat, so they're going to ___.", ["move house", "leave school", "change career", "retire"]),
      say("He was a lawyer, but now he's a chef. He ___.", ["changed career", "left home", "got married", "moved house"]),
      say("A ___ stands in front of the orchestra.", ["conductor", "pianist", "boxer", "politician"]),
    ],
  },
  {
    title: "Daniel's new life",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Daniel. Choose the correct answer.",
    questions: [
      DANIEL("How old is Daniel now?", ["About 32", "About 27", "About 38", "About 22"]),
      DANIEL("Why didn't he go to university?", ["He wanted to earn money.", "He failed his exams.", "He was ill.", "He got married."]),
      DANIEL("What was his first job?", ["He worked in a bank.", "He was a diver.", "He was a tour guide.", "He was a teacher at a school."]),
      DANIEL("What did he learn to do two years ago?", ["Dive", "Cook", "Drive", "Speak Arabic"]),
      DANIEL("What does he enjoy about his new job?", ["Meeting people from other countries", "The good money", "Working alone", "The long holidays"]),
    ],
  },
  {
    title: "Four sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear four sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-4.1"), [
        ["I enjoy ___ in the morning.", "swimming", "singing", "running"],
        ["He hopes ___ the competition.", "to win", "winning", "to watch"],
        ["They go ___ every evening.", "jogging", "shopping", "dancing"],
        ["We don't like to ___ football on TV.", "watch", "play", "miss"],
      ]),
    ],
  },
  {
    title: "It's never too late",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("Why did Gulnora stop dancing?", ["She had a knee injury.", "She got married.", "She didn't enjoy it.", "She wanted more money."]),
      read("What did she do next?", ["She studied and became an accountant.", "She opened a bakery.", "She moved abroad.", "She taught dancing."]),
      read("How did she feel about her office job?", ["She couldn't stand it.", "She loved it.", "She was proud of it.", "It was too difficult."]),
      read("What helped her to start her business?", ["Photos of a wedding cake", "Money from her neighbour", "A cooking course", "A TV programme"]),
      read("What does she want to do next?", ["Open another shop", "Retire", "Go back to dancing", "Write a cookbook"]),
    ],
  },
  {
    title: "-ing or to?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct form.",
    questions: [
      say("I hope ___ a doctor one day.", ["to become", "becoming", "become", "to becoming"]),
      say("She enjoys ___ new food.", ["trying", "to try", "try", "tries"]),
      say("We decided ___ in a small village.", ["to live", "living", "live", "to living"]),
      say("He can't stand ___ in queues.", ["waiting", "wait", "to waiting", "waits"]),
      say("Can you imagine ___ 100 years old?", ["being", "to be", "be", "to being"]),
      say("I need ___ a new passport.", ["to get", "getting", "get", "gets"]),
      say("Please stop ___ that noise!", ["making", "to make", "make", "made"]),
      say("Would you like ___ a new sport?", ["to take up", "taking up", "take up", "took up"]),
      say("My little brother learned ___ last summer.", ["to swim", "swimming", "swim", "swam"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb with to or -ing.",
    questions: written([
      ["They're planning ___ (have) a big wedding.", "to have"],
      ["I keep ___ (forget) her name.", "forgetting"],
      ["He agreed ___ (help) us on Saturday.", "to help"],
      ["Do you want ___ (live) abroad one day?", "to live"],
      ["My parents enjoy ___ (work) in the garden.", "working"],
      ["I'd like ___ (change) my job.", "to change"],
      ["I can't imagine ___ (leave) my home town.", "leaving"],
      ["We go ___ (swim) every Sunday.", "swimming"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I enjoy *play the piano.", "enjoy + -ing: playing."),
      mistake("She wants to *starting her own business.", "want to + start."),
      mistake("He decided to *takes the exam.", "The second verb never changes: to take."),
      mistake("They keep *ask me the same question.", "keep + -ing: asking."),
      mistake("My uncle *gave down smoking last year.", "gave up."),
      mistake("She's in her *middle-twenties.", "mid-twenties."),
      mistake("I left *the home when I was nineteen.", "leave home — no article."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Would you like to take up a new hobby?",
      "I can't imagine living in a different country.",
      "She hopes to start her own business.",
      "People keep changing their minds.",
      "A lot of people retire in their sixties.",
      "He decided to become a conductor.",
    ]),
  },
  {
    title: "Talking about changes",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Do you want to live abroad one day?", ["Yes, I'd love to spend a year in Korea.", "Yes, I enjoy to live.", "No, I'm not abroad.", "I lived in a flat."]),
      say("When did you leave home?", ["Two years ago, when I got a job in Tashkent.", "At eight o'clock, by bus.", "I leave home.", "My home is big."]),
      say("Why did you give up the guitar?", ["I didn't have time to practise.", "I gave it to my friend.", "Because I love playing it.", "I'm giving up."]),
      say("How old is your teacher?", ["I think she's in her late thirties.", "She's fine, thanks.", "She's late.", "She's thirty late."]),
      say("What would you like to do when you retire?", ["I'd like to travel and grow vegetables.", "I like to retire yesterday.", "I'm retiring tired.", "When I'm sixty-five."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I want to take up a new hobby.",
      "She's in her mid-twenties.",
      "I keep losing my keys.",
      "He's going to retire next year.",
      "I can't imagine living abroad.",
      "They decided to move house.",
    ]),
  },
];
