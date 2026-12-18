/**
 * EF-ELE (English File Elementary), 4-dars — «Are you tidy or untidy?».
 * Kundalik buyumlar (sumka, hamyon, ko'zoynak …), in / on / under.
 * Grammatika: birlik va ko'plik otlar, a / an, -s / -es / -ies, noto'g'ri
 * ko'plik (men, women, children, people).
 * English File 4th ed. Elementary, 2A asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
  hearing,
  hearingTwo,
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

export const EF_ELE_04_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("👜", "bag", "bæɡ|beg", "ot", "Sumka", "You carry your things in it.", "I have a lot of things in my bag.", "Sumkamda juda ko'p narsa bor."),
      w("🔌", "charger", "ˈtʃɑːdʒə|chaaja", "ot", "Zaryadlovchi qurilma", "You use it to give power to your phone.", "I have the charger for my phone.", "Telefonimning zaryadlovchisi menda."),
      w("🪙", "coin", "kɔɪn|koyn", "ot", "Tanga", "A small round piece of money.", "I have a coin for the coffee machine.", "Qahva apparati uchun tangam bor."),
      w("💳", "credit card", "ˈkredɪt ˌkɑːd|kredit kaad", "ot", "Kredit karta", "A plastic card to pay for things.", "Can I pay by credit card?", "Kredit karta bilan to'lasam bo'ladimi?"),
      w("📔", "diary", "ˈdaɪəri|dayari", "ot", "Kundalik, yon daftar", "A book with the days of the year for your plans.", "It's a diary. They're diaries.", "Bu kundalik. Ular kundaliklar."),
      w("📚", "dictionary", "ˈdɪkʃənri|dikshanri", "ot", "Lug'at (kitob)", "A book that tells you what words mean.", "I have a big dictionary on the desk.", "Stolimda katta lug'at bor."),
      w("📁", "file", "faɪl|fayl", "ot", "Papka", "A cover to keep papers together.", "Put the papers in the red file.", "Qog'ozlarni qizil papkaga soling."),
      w("👓", "glasses", "ˈɡlɑːsɪz|glaasiz", "ot", "Ko'zoynak", "You wear them to see better.", "The glasses are on the notebook.", "Ko'zoynak daftar ustida."),
      w("🎧", "headphones", "ˈhedfəʊnz|hedfounz", "ot", "Quloqchin", "You put them on your ears to listen to music.", "My headphones are in my bag.", "Quloqchinim sumkamda."),
      w("🪪", "identity card", "aɪˈdentəti ˌkɑːd|aydentati kaad", "ot", "Shaxsiy guvohnoma (ID karta)", "A card with your photo and name.", "It's an identity card.", "Bu shaxsiy guvohnoma."),
      w("💡", "lamp", "læmp|lemp", "ot", "Chiroq (stol chirog'i)", "A thing that gives light on a desk or table.", "I have a lamp and a photo of my family.", "Menda chiroq va oilamning surati bor."),
      w("💻", "laptop", "ˈlæptɒp|leptop", "ot", "Noutbuk", "A small computer you can carry.", "My laptop is on the table.", "Noutbukim stol ustida."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📰", "magazine", "ˌmæɡəˈziːn|megaziin", "ot", "Jurnal", "A thin book with pictures that comes out every week or month.", "There's a magazine under the chair.", "Stul tagida jurnal bor."),
      w("🗞️", "newspaper", "ˈnjuːzpeɪpə|nyuuzpeypa", "ot", "Gazeta", "Big pages with the news of the day.", "My father reads the newspaper every morning.", "Otam har kuni ertalab gazeta o'qiydi."),
      w("📓", "notebook", "ˈnəʊtbʊk|noutbuk", "ot", "Daftar", "A book with empty pages to write in.", "The glasses are on the notebook.", "Ko'zoynak daftar ustida."),
      w("✏️", "pencil", "ˈpensl|pensl", "ot", "Qalam", "You write with it; it is made of wood.", "Have you got a pencil?", "Qalaming bormi?"),
      w("📄", "piece of paper", "ˌpiːs əv ˈpeɪpə|piis av peypa", "ot", "Bir varaq qog'oz", "One sheet of paper.", "Can I have a piece of paper, please?", "Bir varaq qog'oz bera olasizmi?"),
      w("👛", "purse", "pɜːs|poos", "ot", "Ayollar hamyoni", "A small bag for money, usually for women.", "I have my house keys and my purse.", "Uy kalitlarim va hamyonim menda."),
      w("✂️", "scissors", "ˈsɪzəz|sizaz", "ot", "Qaychi", "You cut paper with them.", "The scissors are in the desk.", "Qaychi stol tortmasida."),
      w("🕶️", "sunglasses", "ˈsʌnɡlɑːsɪz|sanglaasiz", "ot", "Quyosh ko'zoynagi", "Dark glasses for sunny days.", "I have my sunglasses and tissues.", "Quyosh ko'zoynagim va salfetkalarim bor."),
      w("📱", "tablet", "ˈtæblət|teblat", "ot", "Planshet", "A flat computer with a touch screen.", "My son watches films on his tablet.", "O'g'lim planshetida film ko'radi."),
      w("🎫", "ticket", "ˈtɪkɪt|tikit", "ot", "Chipta", "A piece of paper to travel or go to a concert.", "I have a train ticket to London.", "Menda Londonga poyezd chiptasi bor."),
      w("🤧", "tissue", "ˈtɪʃuː|tishuu", "ot", "Qog'oz salfetka", "A soft paper for your nose.", "Have you got a tissue?", "Salfetkang bormi?"),
      w("☂️", "umbrella", "ʌmˈbrelə|ambrela", "ot", "Soyabon", "You open it when it rains.", "It's an umbrella. They're umbrellas.", "Bu soyabon. Ular soyabonlar."),
      w("👛", "wallet", "ˈwɒlɪt|wolit", "ot", "Hamyon (erkaklar)", "A small flat case for money and cards.", "The credit cards are in the wallet.", "Kredit kartalar hamyonda."),
      w("⌚", "watch", "wɒtʃ|woch", "ot", "Qo'l soati", "A small clock you wear on your arm.", "It's a watch. They're watches.", "Bu soat. Ular soatlar."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("✨", "tidy", "ˈtaɪdi|taydi", "sifat", "Tartibli, ozoda", "With everything in the right place.", "My desk is very tidy.", "Mening stolim juda tartibli."),
      w("🌪️", "untidy", "ʌnˈtaɪdi|antaydi", "sifat", "Tartibsiz", "Not tidy; with things everywhere.", "Ian Rankin's room is very untidy.", "Ian Renkinning xonasi juda tartibsiz."),
      w("📥", "in", "ɪn|in", "predlog", "…ichida", "Inside something.", "My phone is in my bag.", "Telefonim sumkamda."),
      w("🔝", "on", "ɒn|on", "predlog", "…ustida", "Touching the top of something.", "The book is on the desk.", "Kitob stol ustida."),
      w("⬇️", "under", "ˈʌndə|anda", "predlog", "…ostida, tagida", "Below something.", "The bag is under the desk.", "Sumka stol tagida."),
      w("❔", "What are they?", "ˌwɒt ˈɑː ðeɪ|wot aa zey", "ibora", "Ular nima?", "A question about more than one thing.", "What are they? — They're keys.", "Ular nima? — Ular kalitlar."),
      w("👨", "men", "men|men", "ot", "Erkaklar (man ning ko'pligi)", "More than one man.", "One man, two men.", "Bitta erkak, ikkita erkak."),
      w("👩", "women", "ˈwɪmɪn|wimin", "ot", "Ayollar (woman ning ko'pligi)", "More than one woman.", "There are three women in the photo.", "Suratda uchta ayol bor."),
      w("🧒", "children", "ˈtʃɪldrən|childran", "ot", "Bolalar (child ning ko'pligi)", "More than one child.", "Their children are at school.", "Ularning bolalari maktabda."),
      w("🧑‍🤝‍🧑", "people", "ˈpiːpl|piipl", "ot", "Odamlar (person ning ko'pligi)", "More than one person.", "Are you a tidy or an untidy person? Many people are untidy.", "Siz tartiblimisiz yoki tartibsiz? Ko'p odamlar tartibsiz."),
    ],
  },
];

const ROOMS = `TWO WRITERS, TWO ROOMS
Virginia Woolf was an English writer (1882–1941). Her room is very tidy. On her big wooden desk there are some notebooks, a lamp and a pair of glasses. There's a chair in front of the desk and some flowers on the table.
Ian Rankin is a Scottish writer (born 1960). His room is very untidy! There's a laptop on his desk with lots of pieces of paper. There are photos of his family, and there are CDs, books and newspapers on the floor.`;
const read = reading(ROOMS);
const tf = trueFalse(ROOMS);

export const EF_ELE_04_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("They're watches.", ["They're watches.", "It's a watch.", "They're watch.", "There watches."]),
      listen("It's an umbrella.", ["It's an umbrella.", "It's a umbrella.", "They're umbrellas.", "Is an umbrella."]),
      listen("The glasses are on the notebook.", ["The glasses are on the notebook.", "The glasses are in the notebook.", "The glass is on the notebook.", "The glasses are under the notebook."]),
      listen("The bag is under the desk.", ["The bag is under the desk.", "The bag is on the desk.", "The bags are under the desk.", "The back is under the desk."]),
      listen("What are they?", ["What are they?", "What is it?", "Where are they?", "What are these?"]),
      listen("headphones", ["headphones", "head phone", "earphones", "telephones"]),
      listen("dictionaries", ["dictionaries", "dictionary", "diaries", "directions"]),
      listen("scissors", ["scissors", "sisters", "sizes", "seasons"]),
    ],
  },
  {
    title: "It's … They're …",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the sentences. Choose the missing words.",
    questions: [
      gaps(track("2.2"), [
        ["It's a book. They're ___.", "books", "book", "a books"],
        ["It's a watch. They're ___.", "watches", "watchs", "watch"],
        ["It's a diary. They're ___.", "diaries", "diarys", "dairies"],
        ["It's ___ umbrella. They're umbrellas.", "an", "a", "the"],
        ["It's an identity card. They're identity ___.", "cards", "card", "cardes"],
      ]),
    ],
  },
  {
    title: "Bag, desk, study",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three people. Answer the questions.",
    questions: [
      hearingTwo(track("2.5"))("What does the first person have on the desk? Choose TWO.", ["A computer", "A lamp"], ["A map of Europe", "Sunglasses", "A big dictionary"]),
      hearing(track("2.5"))("Is the first person's desk tidy?", ["Yes, it's very tidy.", "No, it isn't very tidy.", "It's quite untidy.", "We don't know."]),
      hearing(track("2.5"))("How many chairs are in the second person's study?", ["Two", "One", "Three", "Four"]),
      hearing(track("2.5"))("What is on the wall in the study?", ["A map of Europe", "A photo of the family", "A big dictionary", "A lamp"]),
      hearing(track("2.5"))("Is the study tidy?", ["No, it isn't very tidy.", "Yes, it's very tidy.", "Yes, it's quite tidy.", "We don't know."]),
      hearing(track("2.5"))("What does the third person have in the bag?", ["Her phone, charger, sunglasses, tissues, keys and purse", "Her laptop, pens and a diary", "A big dictionary and books", "A wallet, a watch and an umbrella"]),
    ],
  },
  {
    title: "Two rooms",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("Whose room is tidy?", ["Virginia Woolf's", "Ian Rankin's", "Both rooms", "Neither room"]),
      read("Where is Ian Rankin from?", ["Scotland", "England", "Ireland", "Wales"]),
      read("What is on Virginia Woolf's desk?", ["Notebooks, a lamp and glasses", "A laptop and papers", "CDs and newspapers", "Photos of her family"]),
      read("What is on Ian Rankin's floor?", ["CDs, books and newspapers", "Flowers", "A lamp", "Notebooks and glasses"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Virginia Woolf was an English writer.", true),
      tf("There's a laptop on Virginia Woolf's desk.", false, "There's a laptop on Ian Rankin's desk."),
      tf("There are some flowers on the table in her room.", true),
      tf("Ian Rankin's room is very tidy.", false, "His room is very untidy!"),
      tf("There are photos of his family in his room.", true),
    ],
  },
  {
    title: "a or an?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose a or an.",
    questions: [
      say("It's ___ umbrella.", ["an", "a"]),
      say("It's ___ pen.", ["a", "an"]),
      say("It's ___ identity card.", ["an", "a"]),
      say("It's ___ old book.", ["an", "a"]),
      say("It's ___ dictionary.", ["a", "an"]),
      say("She's at ___ university in London.", ["a", "an"], "university starts with the sound /juː/, so we use a."),
      say("It's ___ email from my teacher.", ["an", "a"]),
      say("It's ___ euro.", ["a", "an"], "euro starts with the sound /juː/, so we use a."),
    ],
  },
  {
    title: "Make it plural",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the plural.",
    questions: written([
      ["a key → two ___", "keys"],
      ["a watch → two ___", "watches"],
      ["a box → two ___", "boxes"],
      ["a diary → two ___", "diaries"],
      ["a country → two ___", "countries"],
      ["a credit card → two ___", "credit cards"],
      ["a man → two ___", "men"],
      ["a woman → two ___", "women"],
      ["a child → two ___", "children"],
      ["a person → two ___", "people"],
    ]),
  },
  {
    title: "It's or They're?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct answer.",
    questions: [
      say("What are they? — ___ glasses.", ["They're", "It's a", "It's", "They're a"]),
      say("What is it? — ___ wallet.", ["It's a", "They're", "It's", "They're a"]),
      say("What are they? — ___ scissors.", ["They're", "It's a", "They're a", "It's"]),
      say("What is it? — ___ umbrella.", ["It's an", "It's a", "They're", "They're an"]),
      say("What are they? — They're ___.", ["headphones", "a headphones", "headphone", "an headphones"]),
      say("___ are they? — They're tickets.", ["What", "What is", "Who", "Where is"]),
    ],
  },
  {
    title: "in, on or under?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct preposition.",
    questions: [
      say("The glasses are ___ the notebook.", ["on", "in", "under"]),
      say("The credit cards are ___ the wallet.", ["in", "on", "under"]),
      say("The bag is ___ the desk. You can't see it from the window.", ["under", "on", "in"]),
      say("My phone is ___ my bag.", ["in", "on", "under"]),
      say("There's a map of Europe ___ the wall.", ["on", "in", "under"]),
      say("The cat is sleeping ___ the table.", ["under", "in", "at"]),
      say("The coins are ___ my purse.", ["in", "on", "under"]),
    ],
  },
  {
    title: "/s/, /z/ or /ɪz/?",
    skill: "Pronunciation",
    kind: "choice",
    instructions: "Which word ends in the sound /ɪz/?",
    questions: [
      say("Which plural ends in /ɪz/?", ["classes", "files", "phones", "pens"]),
      say("Which plural ends in /ɪz/?", ["boxes", "books", "keys", "tickets"]),
      say("Which plural ends in /ɪz/?", ["pieces", "lamps", "photos", "headphones"]),
      say("Which plural ends in /ɪz/?", ["pages", "tissues", "files", "coins"]),
      say("Which plural ends in /ɪz/?", ["watches", "wallets", "diaries", "pens"]),
      say("Which plural ends in /ɪz/?", ["purses", "laptops", "keys", "cards"]),
    ],
  },
  {
    title: "Things in your bag",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the things to what you do with them.",
    questions: pairs([
      ["scissors|cut paper", "umbrella|stay dry in the rain", "charger|give power to a phone", "headphones|listen to music"],
      ["dictionary|find what a word means", "wallet|keep money and cards", "sunglasses|on sunny days", "ticket|travel by train"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("They're *a books.", "No a / an with plural nouns: They're books."),
      mistake("It's *a umbrella.", "umbrella starts with a vowel: an umbrella."),
      mistake("I have two *watchs.", "After ch we add -es: watches."),
      mistake("There are three *diarys.", "Consonant + y → -ies: diaries."),
      mistake("Where are my *credits cards?", "Only the second noun is plural: credit cards."),
      mistake("I have *a glasses.", "glasses is always plural: I have glasses."),
      mistake("Three *womans are in the photo.", "Irregular plural: women."),
      mistake("Look at *a board, please.", "We know which board: Look at the board."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "The glasses are on the notebook.",
      "The credit cards are in the wallet.",
      "The bag is under the desk.",
      "I have a lot of things in my bag.",
      "My desk is very tidy.",
      "What are they? They're keys.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "What is it? It's a watch.",
      "What are they? They're glasses.",
      "In my bag I have a purse, keys and my phone.",
      "My desk isn't very tidy.",
      "The bag is under the desk.",
      "Are you tidy or untidy?",
      "They're watches and boxes.",
    ]),
  },
];
