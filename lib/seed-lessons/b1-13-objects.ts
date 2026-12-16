/**
 * B1, 13-dars — «Your world in objects». Buyumlarni tasvirlash: materiali,
 * rangi, og'irligi, yoshi (leather, pale, brand new, valuable …).
 * Grammatika: artikllar — a/an, the va artiklsiz otlar.
 * Navigate B1, 5.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_13_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🎒", "possession", "pəˈzeʃn|pazeshn", "ot", "Shaxsiy buyum, mulk", "A thing that you own.", "My favourite possession is an old guitar.", "Eng sevimli buyumim — eski gitara."),
      w("👜", "leather", "ˈleðə|leza", "ot", "Charm", "Animal skin used to make shoes, bags, etc.", "This seat's made of leather.", "Bu o'rindiq charmdan qilingan."),
      w("🔩", "metal", "ˈmetl|metl", "ot", "Metall", "A hard material such as gold or iron.", "The box is made of metal.", "Quti metalldan yasalgan."),
      w("🥤", "plastic", "ˈplæstɪk|plestik", "sifat", "Plastik", "Made of a light material that is not natural.", "My phone has got a plastic cover.", "Telefonimning plastik g'ilofi bor."),
      w("🥇", "gold", "ɡəʊld|gould", "sifat", "Oltin, tilla", "Made of an expensive yellow metal.", "She's wearing a gold ring.", "U oltin uzuk taqib olgan."),
      w("🕰️", "antique", "ænˈtiːk|entiik", "sifat", "Antikvar, qadimiy", "Old and often worth a lot of money.", "We bought an antique clock at the market.", "Bozordan qadimiy soat sotib oldik."),
      w("✨", "brand new", "ˌbrænd ˈnjuː|brend nyuu", "sifat", "Yap-yangi", "Completely new.", "It's brand new. I only got it a few weeks ago.", "U yap-yangi. Bir necha hafta oldin olganman."),
      w("💎", "valuable", "ˈvæljuəbl|velyuabl", "sifat", "Qimmatbaho", "Worth a lot of money.", "This watch isn't very valuable.", "Bu soat unchalik qimmatbaho emas."),
      w("💝", "special", "ˈspeʃl|speshl", "sifat", "Alohida, o'zgacha", "Different and more important than others.", "Somebody special gave it to me.", "Uni menga alohida bir inson bergan."),
      w("🙂", "ordinary", "ˈɔːdnri|oodnri", "sifat", "Oddiy", "Normal, not special.", "It's just an ordinary phone, but I love it.", "Bu shunchaki oddiy telefon, lekin uni yaxshi ko'raman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🪨", "heavy", "ˈhevi|hevi", "sifat", "Og'ir", "Difficult to lift.", "This box is really heavy.", "Bu quti juda og'ir."),
      w("🪶", "light", "laɪt|layt", "sifat", "Yengil", "Easy to lift; not heavy.", "My new laptop is light, so it's easy to carry.", "Yangi noutbukim yengil, ko'tarib yurish oson."),
      w("📏", "thin", "θɪn|sin", "sifat", "Yupqa, ingichka", "Not thick.", "The phone is very thin.", "Telefon juda yupqa."),
      w("🐜", "tiny", "ˈtaɪni|tayni", "sifat", "Mitti, juda kichik", "Very, very small.", "She has tiny hands.", "Uning qo'llari mittigina."),
      w("🐘", "large", "lɑːdʒ|laaj", "sifat", "Katta", "Big.", "This is difficult to carry — it's quite large.", "Buni ko'tarish qiyin — ancha katta."),
      w("⭕", "round", "raʊnd|raund", "sifat", "Dumaloq", "With the shape of a circle or ball.", "We sat at a round table.", "Biz dumaloq stol atrofida o'tirdik."),
      w("🌚", "dark", "dɑːk|daak", "sifat", "To'q (rang); qorong'i", "Not light in colour.", "It's got a dark blue stone.", "Uning to'q ko'k toshi bor."),
      w("🌸", "pale", "peɪl|peyl", "sifat", "Och (rang)", "Light in colour, not strong.", "The walls are pale green.", "Devorlar och yashil."),
      w("🌟", "shiny", "ˈʃaɪni|shayni", "sifat", "Yaltiroq", "Bright because it reflects light.", "He polished his shoes until they were shiny.", "U tuflisini yaltiraguncha artdi."),
      w("🌈", "bright", "braɪt|brayt", "sifat", "Yorqin", "Strong and easy to see.", "It's a lovely bright colour.", "Bu ajoyib yorqin rang."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🛵", "scooter", "ˈskuːtə|skuuta", "ot", "Skuter", "A small motorbike.", "Riding my scooter is great fun.", "Skuterimda yurish juda maroqli."),
      w("💍", "ring", "rɪŋ|ring", "ot", "Uzuk", "A small piece of jewellery you wear on your finger.", "This ring was my grandmother's.", "Bu uzuk buvimniki edi."),
      w("🛋️", "comfortable", "ˈkʌmftəbl|kamftabl", "sifat", "Qulay", "Nice to sit on, wear or use.", "The bike is very comfortable to ride.", "Velosipedda yurish juda qulay."),
      w("🛠️", "useful", "ˈjuːsfl|yuusfl", "sifat", "Foydali", "Helping you to do something.", "It's so useful that I can't imagine life without it.", "U shunchalik foydaliki, usiz hayotni tasavvur qila olmayman."),
      w("🔐", "personal", "ˈpɜːsənl|poosanl", "sifat", "Shaxsiy", "Belonging to one person.", "The box contains personal things.", "Qutida shaxsiy narsalar bor."),
      w("💰", "be worth", "ˌbi ˈwɜːθ|bi woos", "ibora", "(Narxi) …ga teng bo'lmoq, arzimoq", "Have a value in money.", "The painting might be worth a lot of money.", "Rasm ko'p pul turishi mumkin."),
      w("🧱", "be made of", "ˌbi ˈmeɪd əv|bi meyd av", "ibora", "…dan yasalgan bo'lmoq", "Used to say what material something is.", "Toys for babies should be made of soft material.", "Chaqaloqlar o'yinchoqlari yumshoq materialdan bo'lishi kerak."),
      w("💭", "remind", "rɪˈmaɪnd|rimaynd", "fe'l", "Eslatmoq", "Make you think of somebody or something.", "These photos remind me of my childhood.", "Bu rasmlar menga bolaligimni eslatadi."),
      w("📦", "contain", "kənˈteɪn|kanteyn", "fe'l", "Ichida … bo'lmoq", "Have something inside.", "What does this parcel contain?", "Bu posilkaning ichida nima bor?"),
      w("⏳", "time capsule", "ˈtaɪm ˌkæpsjuːl|taym kepsyuul", "ot", "Kelajakka xat qutisi", "A container with typical things that people open in the future.", "A time capsule is a special container with objects inside.", "Vaqt kapsulasi — ichida buyumlar bo'lgan maxsus idish."),
    ],
  },
];

const BOX = `THE BOX IN THE WALL
Last spring, builders were repairing an old library in our town when they found a metal box in a wall. The box was heavy and very dirty, so they took it to the local museum.
Museum workers opened it carefully the next day. It was a time capsule! Children from a primary school hid it there in 1974. The box contained letters, coins, a map of the town and a small plastic radio. There was also a drawing of a flying bus. «In the year 2024, buses fly,» a boy wrote under the picture.
The museum put the drawing on its website, and a week later a man called. «I'm the boy who drew the bus,» he said. He's 60 now and he drives a bus — an ordinary one, on the ground!`;
const read = reading(BOX);

const tf = trueFalse(`FOR SALE: an old wooden chair. The chair is about 100 years old, but it's in good condition. It has a dark red leather seat and it's very comfortable. It isn't heavy, so one person can carry it easily. It was my grandfather's favourite chair, but our new flat is tiny and we don't have a place for it. Price: £40. You can see the chair any evening after six.`);

export const B1_13_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("It's made of leather.", ["It's made of leather.", "It's made of letters.", "It's made for her.", "It's made of metal."]),
      listen("It's very thin and light.", ["It's very thin and light.", "It's very tiny and light.", "It's very thin and white.", "It's a thin light."]),
      listen("She's wearing an antique ring.", ["She's wearing an antique ring.", "She's wearing a pink ring.", "She's wearing her antique ring.", "She's buying an antique ring."]),
      listen("It isn't worth much money.", ["It isn't worth much money.", "It's worth much more money.", "It isn't worth any money.", "It wasn't worth much money."]),
      listen("The box contains a map.", ["The box contains a map.", "The box contained a map.", "The box contains a cap.", "The books contain a map."]),
      listen("pale", ["pale", "play", "pile", "pole"]),
      listen("tiny", ["tiny", "shiny", "thin", "tidy"]),
      listen("valuable", ["valuable", "available", "value", "terrible"]),
    ],
  },
  {
    title: "Opposites",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words with opposite meanings.",
    questions: pairs([
      ["heavy|light", "tiny|very large", "antique|brand new", "ordinary|special"],
      ["pale|dark", "thin|thick", "useful|useless", "valuable|not worth much"],
    ]),
  },
  {
    title: "Material, age, size …",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "What does the word describe?",
    questions: [
      say("leather", ["material", "age", "weight", "opinion"]),
      say("brand new", ["age", "colour", "weight", "shape"]),
      say("heavy", ["weight", "colour", "material", "age"]),
      say("round", ["shape", "opinion", "age", "material"]),
      say("amazing", ["opinion", "weight", "material", "size"]),
      say("pale grey", ["colour", "material", "age", "size"]),
    ],
  },
  {
    title: "My favourite possession",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Sandra, Omar, Helena and Marcus. Choose the correct answer.",
    questions: [
      hearing(track("5.1"))("What is Sandra's favourite possession?", ["A scooter", "A car", "A leather bag", "A bicycle"]),
      hearing(track("5.1"))("When did Sandra get it?", ["A few weeks ago", "A few years ago", "On her birthday", "Yesterday"]),
      hearing(track("5.1"))("What does Omar say about his phone?", ["It's ordinary but very useful.", "It's special and expensive.", "It's heavy.", "It's a present."]),
      hearing(track("5.1"))("Who did Helena's ring belong to?", ["Her grandmother", "Her mother", "Her aunt", "Her sister"]),
      hearing(track("5.1"))("What does the stone in the ring look like?", ["An eye", "A star", "A heart", "A spot of paint"]),
      hearing(track("5.1"))("When can Marcus open his box?", ["When he's 25", "When he's 18", "Next year", "When his parents say yes"]),
    ],
  },
  {
    title: "How do they describe it?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("5.1"), [
        ["It's ___. I only got it a few weeks ago.", "brand new", "quite old", "a present"],
        ["The seat's made of ___.", "leather", "plastic", "metal"],
        ["It's very ___, so it's easy to carry around.", "thin and light", "small and round", "tiny and light"],
        ["And it's got a ___ cover, to protect it.", "plastic", "leather", "paper"],
        ["It's not very ___, but it's very special to me.", "valuable", "useful", "comfortable"],
        ["It's got a ___ stone with a black spot on it.", "dark blue", "pale blue", "dark green"],
        ["It's made of a kind of ___ metal.", "pale grey", "dark grey", "shiny"],
        ["It's quite large and really ___.", "heavy", "light", "special"],
      ]),
    ],
  },
  {
    title: "The box in the wall",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Choose the correct answer.",
    questions: [
      read("Where did the builders find the box?", ["In a library wall", "Under a school", "In a museum", "In a garden"]),
      read("Who put the box there?", ["School children", "Museum workers", "A bus driver", "The builders"]),
      read("Which object was NOT in the box?", ["A newspaper", "A map", "Coins", "A radio"]),
      read("What did the boy think about the future?", ["Buses would fly.", "Cars would disappear.", "People would live on the moon.", "Libraries would close."]),
      read("What is the man's job now?", ["He's a bus driver.", "He's a pilot.", "He's an artist.", "He works in a museum."]),
    ],
  },
  {
    title: "For sale",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the advert. True or false?",
    questions: [
      tf("The chair is brand new.", false, "It's about 100 years old."),
      tf("The seat is made of leather.", true),
      tf("You need two people to carry it.", false, "It isn't heavy."),
      tf("The family are selling it because their flat is small.", true),
      tf("You can see it at any time of day.", false, "Only after six in the evening."),
    ],
  },
  {
    title: "Six sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear these sentences in order. Choose the missing words.",
    questions: [
      gaps(track("gr-5.1"), [
        ["He works for ___ company.", "an American", "the American", "a Mexican"],
        ["We waited for ___, but he didn't come.", "an hour", "two hours", "the bus"],
        ["I bought ___ and a smartphone yesterday.", "a tablet", "the tablet", "a table"],
        ["Was ___ expensive?", "the tablet", "a tablet", "the table"],
        ["Neil Armstrong walked on ___ in 1969.", "the moon", "a moon", "moon"],
        ["Could you open ___, please?", "the window", "a window", "the door"],
        ["___ are more interesting than art galleries.", "Museums", "The museums", "Musicians"],
      ]),
    ],
  },
  {
    title: "a, an, the or nothing?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option. (–) means no article.",
    questions: [
      say("Don't forget to take ___ umbrella.", ["an", "a", "the", "–"]),
      say("I've got a cat and a dog. ___ cat is black.", ["The", "A", "An", "–"]),
      say("___ knives are dangerous for children.", ["–", "The", "A", "An"]),
      say("She studies at ___ university in Germany.", ["a", "an", "–"]),
      say("Look at ___ sun! It's so red tonight.", ["the", "a", "an", "–"]),
      say("I don't like ___ coffee. I prefer tea.", ["–", "a", "the", "an"]),
      say("We waited for ___ hour at the airport.", ["an", "a", "the", "–"]),
      say("Who's ___ man next to your sister in this photo?", ["the", "a", "an", "–"]),
      say("The ticket only costs ___ euro.", ["a", "an", "–"]),
    ],
  },
  {
    title: "Write the article",
    skill: "Grammar",
    kind: "type",
    instructions: "Write a, an or the.",
    questions: written([
      ["There's ___ camera on the table. Is it yours?", "a"],
      ["I found ___ old photo in this book.", "an"],
      ["He gave me a watch and a pen. ___ pen doesn't work!", "The|the"],
      ["My uncle is ___ engineer.", "an"],
      ["What's ___ capital of Japan?", "the"],
      ["Can you close ___ door, please? It's cold in here.", "the"],
      ["It's ___ useful app for learners.", "a"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She's *a honest person.", "an honest — the h is silent."),
      mistake("*The life is difficult without a phone.", "Life in general — no article."),
      mistake("I love *the old furniture, especially wooden chairs.", "In general — no article."),
      mistake("We can see *a moon from our window tonight.", "There is only one: the moon."),
      mistake("The bag is made *from of leather.", "made of leather."),
      mistake("This song reminds me *about my grandmother.", "remind me of."),
      mistake("My brother is *an university student.", "a university — it starts with a /j/ sound."),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Tap the stressed syllable.",
    questions: stress([
      ["plas|tic", 0],
      ["use|ful", 0],
      ["a|ma|zing", 1],
      ["per|son|al", 0],
      ["spe|cial", 0],
      ["an|tique", 1],
      ["po|sse|ssion", 1],
      ["con|tain", 1],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "The seat is made of leather.",
      "It is not worth much money.",
      "This ring reminds me of my grandmother.",
      "I bought a watch but the watch is broken.",
      "It has got a dark blue stone.",
      "Could you open the window please?",
    ]),
  },
  {
    title: "Describe it!",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What's your favourite possession?", ["My old camera. My dad gave it to me.", "I possess favourite.", "It's an ordinary.", "Yes, I have."]),
      say("What's it made of?", ["It's made of wood.", "It's made in 2010.", "I made it yesterday.", "It's of heavy."]),
      say("Is it valuable?", ["Not really, but it's very special to me.", "It's value is.", "Yes, it's 20 years.", "It's blue."]),
      say("How big is it?", ["It's tiny. It fits in your pocket.", "It's brand new.", "It's made of gold.", "It's very old."]),
      say("Is that bike new?", ["Yes, it's brand new. I got it last week.", "Yes, it's antique.", "It's a new's bike.", "It's new from metal."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "It's made of leather.",
      "It's very thin and light.",
      "It isn't valuable, but it's special to me.",
      "It's got a dark blue stone.",
      "Could you open the window, please?",
      "We waited for an hour.",
    ]),
  },
];
