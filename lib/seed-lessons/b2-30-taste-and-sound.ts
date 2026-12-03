/**
 * B2, 30-dars — «Taste, sound and clarifying». Umami va ta'm, ovozning ta'mga
 * ta'siri, assimilation (tez nutqda tovush o'zgarishi), oson adashtiriladigan
 * sezgi fe'llari (see/look/watch, hear/listen, touch/feel), tushunishni
 * tekshirish va aniqlashtirish, rang haqidagi video so'zlari.
 * Navigate B2, 10.3 + 10.4 + 10.5 asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), lug'at misollari kitob matni va Wordlist'idan
 * yoki unga yaqin; mashq matnlari o'zimizniki. Mashqlar inglizcha.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
  hearing,
  hearingTwo,
  mistake,
  pairs,
  phrases,
  say,
  w,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:navigate-b2/audio/${n}.mp3`;

export const B2_30_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🍋", "sour", "ˈsaʊə|saua", "sifat", "Nordon", "Having a sharp taste like a lemon.", "Lemons have a very sour taste.", "Limonning ta'mi juda nordon."),
      w("☕", "taste bitter", "ˌteɪst ˈbɪtə|teyst bita", "ibora", "Achchiq ta'mli bo'lmoq", "Have a sharp taste like black coffee.", "Black coffee without sugar can taste bitter.", "Shakarsiz qora qahva achchiq ta'mli bo'lishi mumkin."),
      w("🥜", "salty", "ˈsɔːlti|soolti", "sifat", "Sho'r", "Containing or tasting of salt.", "Peanuts and olives are often very salty.", "Yeryong'oq va zaytun ko'pincha juda sho'r bo'ladi."),
      w("🍜", "umami", "uːˈmɑːmi|uumaami", "ot", "Umami (beshinchi ta'm)", "A savoury taste, found in cheese, tomatoes and meat.", "Umami is best described as a kind of savoury taste.", "Umamini bir turdagi mazali, tuzli ta'm deb ta'riflash mumkin."),
      w("🍖", "savoury", "ˈseɪvəri|seyvari", "sifat", "Shirin bo'lmagan, tuzli-mazali", "Tasting of salt or spices, not sweet.", "Umami makes something taste really good and savoury.", "Umami taomni juda mazali va tuzli qiladi."),
      w("🌿", "seaweed", "ˈsiːwiːd|siiwiid", "ot", "Dengiz o'ti", "A plant that grows in the sea.", "A Japanese chemist sensed that his seaweed soup had a different flavour.", "Yapon kimyogari dengiz o'ti sho'rvasining ta'mi boshqacha ekanini sezdi."),
      w("👅", "flavour", "ˈfleɪvə|fleyva", "ot", "Ta'm, maza", "The taste of food or drink.", "The flavour was also found in tomatoes and cheese.", "Bu ta'm pomidor va pishloqda ham topilgan."),
      w("🎺", "brass instruments", "ˌbrɑːs ˈɪnstrəmənts|braas instramants", "ibora", "Mis puflama cholg'ular", "Musical instruments like the trumpet.", "Diners believed food tasted bitter when listening to brass instruments.", "Mijozlar mis cholg'ular sadosini tinglaganda taom achchiq tuyulgan."),
      w("🎹", "high-pitched", "ˌhaɪ ˈpɪtʃt|hay picht", "sifat", "Yuqori (ingichka) ovozli", "Having a high sound.", "High-pitched notes played by the piano made food taste sweeter.", "Pianinoda chalingan yuqori notalar taomni shirinroq qildi."),
      w("🥔", "crunchiness", "ˈkrʌntʃinəs|kranchinas", "ot", "Qarsillash (taomda)", "The quality of making a noise when you bite it.", "Noisy packets add to the sensation of crunchiness.", "Shovqinli qadoqlar qarsillash tuyg'usini kuchaytiradi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("👀", "see", "siː|sii", "fe'l", "Ko'rmoq (beixtiyor)", "Notice with your eyes automatically.", "It's hard to see very far in this fog.", "Bu tumanda uzoqni ko'rish qiyin."),
      w("🖼️", "look at", "ˈlʊk ət|luk at", "fe'l", "…ga qaramoq", "Turn your eyes towards something to observe it.", "Look at that beautiful house! I'd love to live there.", "Anavi chiroyli uyga qarang! U yerda yashashni xohlardim."),
      w("⚽", "watch the match", "ˌwɒtʃ ðə ˈmætʃ|woch za mech", "ibora", "O'yinni tomosha qilmoq", "Look at a game that is happening.", "Shhh! I'm trying to watch the match.", "Jim! O'yinni tomosha qilmoqchiman."),
      w("📻", "listening to", "ˈlɪsnɪŋ tə|lisning ta", "ibora", "…ni tinglash", "Paying attention to sounds.", "I like listening to the radio while I work.", "Ishlayotganda radio tinglashni yaxshi ko'raman."),
      w("👂", "hear", "hɪə|hia", "fe'l", "Eshitmoq (beixtiyor)", "Notice sounds automatically.", "Can you speak a bit louder? I can't hear you.", "Biroz balandroq gapira olasizmi? Sizni eshitmayapman."),
      w("✋", "touched", "tʌtʃt|tacht", "fe'l", "Tegdi", "Put a hand on someone or something.", "She touched me gently on the hand.", "U qo'limga sekin tegdi."),
      w("🧶", "feel how soft", "ˌfiːl haʊ ˈsɒft|fiil hau soft", "ibora", "Qanchalik yumshoqligini ushlab ko'rmoq", "Touch to find out how soft something is.", "Feel how soft my hair is after that treatment.", "Bu muolajadan keyin sochim qanchalik yumshoqligini ushlab ko'ring."),
      w("🔊", "sound", "saʊnd|saund", "ot", "Ovoz, tovush", "Something that you hear.", "The sense of sound has an impact on how we taste things.", "Eshitish hissi ta'mni sezishimizga ta'sir qiladi."),
      w("🍽️", "white plate", "ˌwaɪt ˈpleɪt|wayt pleyt", "ibora", "Oq likopcha", "A plate that is white.", "A dessert on a white plate tasted 10% sweeter.", "Oq likopchadagi shirinlik 10% shirinroq tuyulgan."),
      w("✈️", "on board", "ɒn ˈbɔːd|on bood", "ibora", "Bortda (samolyotda)", "On a plane, ship or train.", "Umami may affect your choice of drinks while on board an aeroplane.", "Umami samolyot bortida ichimlik tanlashingizga ta'sir qilishi mumkin."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("❓", "are you still with me", "ɑː ju ˌstɪl ˈwɪð mi|aa yu stil wiz mi", "ibora", "Meni tushunyapsizmi?", "A way to check someone understands you.", "So that's the first step. Are you still with me?", "Demak, bu birinchi qadam. Meni tushunyapsizmi?"),
      w("🤔", "do you mean", "duː ju ˈmiːn|duu yu miin", "ibora", "…demoqchimisiz?", "A way to check you understand.", "Do you mean the café on the corner?", "Burchakdagi kafeni demoqchimisiz?"),
      w("🔄", "so, are you saying", "ˌsəʊ ɑː ju ˈseɪɪŋ|sou aa yu seying", "ibora", "Demak, …demoqchisiz?", "A way to check you understand.", "So, are you saying that the sellers are in boats?", "Demak, sotuvchilar qayiqlarda demoqchisizmi?"),
      w("✔️", "am I right in thinking", "æm aɪ ˌraɪt ɪn ˈθɪŋkɪŋ|em ay rayt in sinking", "ibora", "To'g'ri tushunyapmanmi?", "A polite way to check you understand.", "Am I right in thinking the market is on the river?", "Bozor daryoda deb to'g'ri tushunyapmanmi?"),
      w("👂", "I didn't quite catch that", "aɪ ˌdɪdnt kwaɪt ˈkætʃ ðæt|ay didnt kwayt kech zet", "ibora", "Buni yaxshi eshitmadim", "A way to ask someone to repeat.", "I'm sorry, I didn't quite catch that last bit.", "Kechirasiz, oxirgi qismini yaxshi eshitmadim."),
      w("🛶", "floating market", "ˌfləʊtɪŋ ˈmɑːkɪt|flouting maakit", "ibora", "Suzuvchi bozor", "A market where sellers sell from boats.", "It's a floating market — all the sellers are in boats.", "Bu suzuvchi bozor — hamma sotuvchilar qayiqlarda."),
      w("🌍", "symbolizes", "ˈsɪmbəlaɪzɪz|simbalayziz", "fe'l", "Ramzi hisoblanadi", "Represents an idea.", "In China, red symbolizes good fortune and happiness.", "Xitoyda qizil rang omad va baxt ramzi hisoblanadi."),
      w("⚠️", "warning", "ˈwɔːnɪŋ|wooning", "ot", "Ogohlantirish", "Something that tells you about danger.", "In the West, red is often used as a warning.", "G'arbda qizil rang ko'pincha ogohlantirish sifatida ishlatiladi."),
      w("🎨", "perceptions", "pəˈsepʃnz|pasepshnz", "ot", "Idrok, qabul qilish", "The way you notice and understand things.", "His research is discovering a lot about our perceptions of colour.", "Uning tadqiqoti rangni qanday idrok etishimiz haqida ko'p narsa ochmoqda."),
      w("🔍", "subtle", "ˈsʌtl|satl", "sifat", "Nozik, deyarli sezilmaydigan", "Small and difficult to notice.", "We can make lots of subtle distinctions between colours.", "Biz ranglar orasidagi ko'plab nozik farqlarni ajrata olamiz."),
    ],
  },
];

export const B2_30_EXERCISES: SeedExercise[] = [
  {
    title: "Umami",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a short extract from a radio podcast about the fifth taste. Answer the questions.",
    questions: [
      hearing(track("10.7"))("Who first identified the four classic tastes?", ["The Greek philosopher Plato", "A Japanese chemist", "Professor Spence", "Christopher Columbus"]),
      hearing(track("10.7"))("When did Kikunae Ikeda sense the new flavour?", ["In 1908", "In 1980", "In 1890", "In 2008"]),
      hearing(track("10.7"))("In what food did he first notice it?", ["His seaweed soup", "Tomato juice", "Cheese", "Green tea"]),
      hearing(track("10.7"))("What does «umami» mean in Japanese?", ["Delicious", "Salty", "Savoury", "Sweet"]),
      hearingTwo(track("10.7"))("Which TWO foods does the speaker say are strong in umami?", ["Italian meatballs", "A cheeseburger with tomato ketchup"], ["Lemons", "Chocolate cake"]),
    ],
  },
  {
    title: "The sound of taste",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to another extract from the podcast. Answer the questions.",
    questions: [
      hearing(track("10.10"))("What drink do many people choose on an aeroplane?", ["Tomato juice", "Orange juice", "Coffee", "Water"]),
      hearing(track("10.10"))("Why do they choose it?", ["The umami flavour is strong enough to be noticed over the sound of the engines.", "It's free.", "It's healthy.", "It's the only drink on board."]),
      hearing(track("10.10"))("What effect does brass music have on food?", ["It makes food taste bitter.", "It makes food taste sweeter.", "It makes food taste salty.", "It has no effect."]),
      hearing(track("10.10"))("How could piano music help chefs?", ["They could use less sugar without affecting the taste.", "They could cook faster.", "They could use more salt.", "They could charge more."]),
      hearing(track("10.10"))("What happened when crunching sounds were played louder?", ["People rated the crisps as fresher and tastier.", "People stopped eating.", "People said the crisps were too salty.", "Nothing changed."]),
      hearing(track("10.10"))("What difference does the colour of the plate make?", ["A dessert on a white plate tasted 10% sweeter.", "Food on a black plate tasted sweeter.", "No difference.", "Black plates made food taste salty."]),
    ],
  },
  {
    title: "Assimilation",
    skill: "Listening",
    kind: "listengap",
    instructions: "In fast speech, the sound at the end of a word changes to match the next word (ten boys → «tem boys»). You will hear seven pairs of words. Choose what you hear.",
    questions: [
      gaps(track("10.9"), [
        ["___", "put back", "pub back", "put bag"],
        ["___", "old man", "own man", "hold man"],
        ["___", "brown paper", "brown pepper", "bowl paper"],
        ["___", "short cut", "shot cut", "sort cut"],
        ["___", "had come", "hat come", "had gone"],
        ["___", "nice shirt", "night shirt", "nice short"],
        ["___", "cheese shop", "cheap shop", "she shop"],
      ]),
    ],
  },
  {
    title: "Taste words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match each food to the taste you associate with it.",
    questions: pairs([
      ["lemon|sour", "black coffee|bitter", "cupcakes|sweet", "peanuts|salty"],
      ["soy sauce|umami", "olives|salty", "dark chocolate|bitter", "grapefruit|sour"],
    ]),
  },
  {
    title: "Easily confused sense verbs",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the best option.",
    questions: [
      say("It's hard to ___ very far in this fog.", ["see", "look", "watch", "look at"]),
      say("I like ___ the radio while I work.", ["listening to", "hearing", "listening", "hearing to"]),
      say("Shhh! I'm trying to ___ the football match.", ["watch", "look at", "see to", "look"]),
      say("She ___ me gently on the hand.", ["touched", "felt", "watched", "heard"]),
      say("___ that beautiful house! I'd love to live there.", ["Look at", "Watch", "See at", "Listen to"]),
      say("___ how soft my hair is after that treatment.", ["Feel", "Touch", "Watch", "Hear"]),
      say("Can you speak a bit louder? I can't ___ you.", ["hear", "listen to", "listen", "watch"]),
      say("I ___ really happy today.", ["feel", "touch", "look at", "watch"]),
    ],
  },
  {
    title: "Which verb?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match each verb to its meaning.",
    questions: pairs([
      ["see|notice automatically with your eyes", "look at|observe something in detail", "watch|observe movement or change", "hear|notice sounds automatically"],
      ["listen to|decide to pay attention to sounds", "touch|put your hand on (maybe by accident)", "feel|touch to find out what it's like", "feel (happy)|have an emotion"],
    ]),
  },
  {
    title: "Two photos of markets",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to two people describing photos of markets without seeing each other's photo. Answer the questions.",
    questions: [
      hearing(track("10.12"))("What is the man in the foreground of A's photo doing?", ["Cooking something", "Selling fish", "Rowing a boat", "Eating"]),
      hearing(track("10.12"))("Who is in B's photo?", ["Only women, wearing headscarves or straw hats", "Men and women", "Only men", "Children"]),
      hearing(track("10.12"))("What are both markets selling?", ["Fruit and vegetables", "Clothes", "Fish", "Flowers"]),
      hearing(track("10.12"))("What doesn't A understand at first?", ["What B means by «on the water»", "The word «bananas»", "Where the market is", "What «headscarves» are"]),
      hearing(track("10.12"))("What is special about B's market?", ["It's a floating market — the sellers are in boats.", "It's indoors.", "It's at night.", "It's very small."]),
    ],
  },
  {
    title: "Checking and clarifying",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear three extracts from the conversation. Choose the missing words.",
    questions: [
      gaps(track("10.13"), [
        ["Sorry, did you say ___?", "cooking", "looking", "booking"],
        ["I'm not quite sure what you ___ by on the water …", "mean", "say", "think"],
        ["You look a bit ___ … you know … it's a floating market.", "confused", "surprised", "tired"],
      ]),
    ],
  },
  {
    title: "What's the purpose?",
    skill: "Speaking",
    kind: "match",
    instructions: "Match each phrase to its purpose.",
    questions: pairs([
      ["Are you still with me?|checking the other person understands", "Do you see what I mean?|checking the other person understands", "Do you mean …?|checking you understand", "Am I right in thinking …?|checking you understand"],
      ["So, if I understand you correctly, …|checking you understand", "I'm sorry, I didn't quite catch that last bit.|asking someone to repeat", "Sorry, did you say …?|asking someone to repeat", "You look a bit confused …|checking the other person understands"],
    ]),
  },
  {
    title: "What would you say?",
    skill: "Speaking",
    kind: "situation",
    instructions: "Choose the best phrase.",
    questions: [
      say("You didn't hear the end of what someone said.", ["I'm sorry, I didn't quite catch that last bit.", "Are you still with me?", "Do you see what I mean?", "You look a bit confused."]),
      say("You've explained something long and want to check your friend is following.", ["Are you still with me?", "Did you say …?", "Am I right in thinking …?", "I didn't quite catch that."]),
      say("You want to check you've understood correctly.", ["So, if I understand you correctly, …", "Are you still with me?", "Do you see what I mean?", "You look confused."]),
      say("Your friend looks lost while you're explaining.", ["You look a bit confused …", "Sorry, did you say …?", "I didn't quite catch that.", "Do you mean …?"]),
      say("You aren't sure which café your friend is talking about.", ["Do you mean the one on the corner?", "Are you still with me?", "Do you see what I mean?", "You look a bit confused."]),
    ],
  },
  {
    title: "Video: Why we see colour",
    skill: "Vocabulary",
    kind: "match",
    instructions: "In the video «Why we see colour», Beau Lotto answers six questions. Match each question to the idea of his answer.",
    questions: pairs([
      ["What is colour for?|It helps us distinguish different surfaces.", "Do we see in only four colours?|Everything is basically red, green, blue and yellow.", "How do we make sense of what we see?|No one knows exactly how the brain helps us see.", "What is a practical outcome of your research?|Seeing colour differently helps us see life differently."],
    ]),
  },
  {
    title: "Red in different cultures",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the culture.",
    questions: [
      say("Red is a very lucky colour and symbolizes good fortune and happiness.", ["China", "India", "the West"]),
      say("Red is a spiritual colour, signifying purity and commitment.", ["India", "China", "the West"]),
      say("Red is often used as a warning, to alert people to possible dangers.", ["the West", "China", "India"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Vocabulary",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I like *hearing to music while I work.", "listening to music."),
      mistake("Can you speak louder? I can't *listen you.", "I can't hear you."),
      mistake("Shhh! I'm *looking the match.", "watching the match."),
      mistake("*Watch at that beautiful house!", "Look at that house!"),
      mistake("She *felt me gently on the arm.", "Put your hand on someone → touched."),
      mistake("It's hard to *watch very far in the fog.", "see very far."),
      mistake("Lemons have a very *bitter taste — like vinegar.", "Lemons and vinegar are sour."),
      mistake("I'm sorry, I didn't quite *catched that.", "catch that."),
      mistake("Are you still *on me?", "Are you still with me?"),
      mistake("Am I right in *think that it's a floating market?", "Am I right in thinking …"),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then say it yourself.",
    questions: phrases([
      "Are you still with me?",
      "Do you see what I mean?",
      "So, are you saying the sellers are in boats?",
      "Am I right in thinking it's a floating market?",
      "I'm sorry, I didn't quite catch that last bit.",
      "Sorry, did you say cooking?",
      "ten boys",
      "that man",
      "good girl",
      "this shop",
    ]),
  },
];
