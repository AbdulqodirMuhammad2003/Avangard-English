/**
 * EF-ELE (English File Elementary), 14-dars — «A quiet life?».
 * Shovqin: fe'l va birikmalar (bark, cry, argue, have a noisy party …),
 * qo'shnilar, /ŋ/ tovushi.
 * Grammatika: Present Continuous (be + fe'l + -ing) — hozir bo'layotgan ish.
 * English File 4th ed. Elementary, 5B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_14_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("😭", "cry", "kraɪ|kray", "fe'l", "Yig'lamoq", "Have tears in your eyes because you're sad or hurt.", "Babies often cry at night.", "Chaqaloqlar ko'pincha kechasi yig'laydi."),
      w("🎹", "practise the piano", "ˌpræktɪs ðə piˈænəʊ|praktis za pianou", "ibora", "Pianino chalishni mashq qilmoq", "Play the piano again and again to get better.", "My sister likes to practise the piano for hours.", "Singlim soatlab pianino mashq qilishni yoqtiradi."),
      w("🐕", "bark", "bɑːk|baak", "fe'l", "Hurmoq (it)", "Make the loud short sound of a dog.", "Dogs bark when they hear a noise.", "Itlar shovqin eshitsa, hurishadi."),
      w("🎉", "have a noisy party", "ˌhæv ə ˌnɔɪzi ˈpɑːti|hev a noyzi paati", "ibora", "Shovqinli bazm qilmoq", "Have a party with loud music and a lot of people.", "The people next door often have a noisy party.", "Qo'shnilar tez-tez shovqinli bazm qilishadi."),
      w("🔊", "play loud music", "ˌpleɪ ˌlaʊd ˈmjuːzɪk|pley laud myuuzik", "ibora", "Baland ovozda musiqa qo'ymoq", "Have music on very loud.", "My son likes to play loud music in his room.", "O'g'lim xonasida baland musiqa qo'yishni yoqtiradi."),
      w("😠", "argue", "ˈɑːɡjuː|aagyuu", "fe'l", "Janjallashmoq, tortishmoq", "Speak angrily to somebody because you don't agree.", "The couple next door argue a lot.", "Qo'shni er-xotin ko'p janjallashadi."),
      w("📺", "have the TV on", "ˌhæv ðə ˌtiː ˈviː ɒn|hev za tii vii on", "ibora", "Televizorni yoqib qo'ymoq", "Leave the TV working.", "They have the TV on very loud.", "Ular televizorni juda baland qo'yib qo'yishadi."),
      w("📢", "make a lot of noise", "ˌmeɪk ə ˌlɒt əv ˈnɔɪz|meyk a lot av noyz", "ibora", "Juda shovqin qilmoq", "Make a lot of loud sounds.", "The builders make a lot of noise.", "Quruvchilar juda shovqin qilishadi."),
      w("📣", "noisy", "ˈnɔɪzi|noyzi", "sifat", "Shovqinli", "Making a lot of noise.", "My neighbours are very noisy.", "Qo'shnilarim juda shovqinli."),
      w("🤫", "quiet", "ˈkwaɪət|kwayat", "sifat", "Tinch, sokin", "Making very little noise.", "I want a quiet life.", "Men tinch hayot xohlayman."),
      w("🏘️", "neighbour", "ˈneɪbə|neyba", "ot", "Qo'shni", "A person who lives near you.", "Paul is our neighbour.", "Pol bizning qo'shnimiz."),
      w("🚪", "next door", "ˌnekst ˈdɔː|nekst doo", "ibora", "Qo'shni uyda", "In the house or flat next to yours.", "The people next door are having a party.", "Qo'shni uydagilar bazm qilishyapti."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("⬆️", "upstairs", "ˌʌpˈsteəz|apsteaz", "ravish", "Yuqori qavatda", "On a higher floor.", "The baby in the flat upstairs cries all the time.", "Yuqori qavatdagi chaqaloq doim yig'laydi."),
      w("⬇️", "downstairs", "ˌdaʊnˈsteəz|daunsteaz", "ravish", "Pastki qavatda", "On a lower floor.", "You can study downstairs.", "Pastki qavatda o'qishing mumkin."),
      w("💑", "couple", "ˈkʌpl|kapl", "ot", "Er-xotin, juftlik", "Two people who are married or together.", "A young couple lives next door.", "Qo'shni uyda yosh er-xotin yashaydi."),
      w("🎼", "concert", "ˈkɒnsət|konsat", "ot", "Konsert", "An event where people play music.", "I have a school concert tomorrow.", "Ertaga maktab konsertim bor."),
      w("🎮", "video game", "ˈvɪdiəʊ ɡeɪm|vidiou geym", "ot", "Video o'yin", "A game you play on a computer or TV.", "Jake's playing a video game.", "Jeyk video o'yin o'ynayapti."),
      w("🚫", "impossible", "ɪmˈpɒsəbl|imposabl", "sifat", "Imkonsiz", "Not possible.", "It's impossible to work in this house!", "Bu uyda ishlash imkonsiz!"),
      w("😩", "Not again", "ˌnɒt əˈɡen|not agen", "ibora", "Yana-ya?!", "Say this when a bad thing happens again.", "They're having a party. — Not again!", "Ular bazm qilishyapti. — Yana-ya?!"),
      w("❓", "What are you doing", "ˌwɒt ə juː ˈduːɪŋ|wot a yuu duuing", "ibora", "Nima qilyapsan?", "Ask about an action happening now.", "What are you doing? — I'm trying to study.", "Nima qilyapsan? — O'qishga harakat qilyapman."),
      w("⏱️", "at the moment", "ət ðə ˈməʊmənt|at za moumant", "ibora", "Ayni paytda, hozir", "Now.", "She's cooking at the moment.", "U hozir ovqat pishiryapti."),
      w("👉", "right now", "ˌraɪt ˈnaʊ|rayt nau", "ibora", "Aynan hozir", "Exactly now.", "I can't talk right now. I'm driving.", "Hozir gaplasha olmayman. Mashina haydayapman."),
      w("🤢", "awful", "ˈɔːfl|oofl", "sifat", "Dahshatli, juda yomon", "Very bad.", "He plays loud music — awful music, too.", "U baland musiqa qo'yadi — dahshatli musiqa."),
      w("💪", "try", "traɪ|tray", "fe'l", "Harakat qilmoq, urinmoq", "Make an effort to do something.", "I try to study every evening.", "Har oqshom o'qishga harakat qilaman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🧒", "young", "jʌŋ|yang", "sifat", "Yosh", "Not old.", "I'm too young to get married!", "Turmush qurishga hali yoshman!"),
      w("❌", "wrong", "rɒŋ|rong", "sifat", "Noto'g'ri", "Not correct.", "Sorry, that's the wrong answer.", "Kechirasiz, bu noto'g'ri javob."),
      w("🗣️", "language", "ˈlæŋɡwɪdʒ|lenggwij", "ot", "Til", "English, Uzbek, Russian, etc.", "How many languages can you speak? I speak one language well.", "Nechta tilda gaplasha olasan? Men bitta tilni yaxshi bilaman."),
      w("🤔", "think", "θɪŋk|sink", "fe'l", "O'ylamoq", "Use your mind.", "I think the neighbours are having a party.", "Menimcha, qo'shnilar bazm qilishyapti."),
      w("🏦", "bank", "bæŋk|benk", "ot", "Bank", "A place where you keep your money.", "My mother works in a bank.", "Onam bankda ishlaydi."),
      w("🩷", "pink", "pɪŋk|pink", "sifat", "Pushti", "A light red colour.", "She's wearing a pink dress.", "U pushti ko'ylak kiygan."),
      w("🎤", "singer", "ˈsɪŋə|singa", "ot", "Qo'shiqchi", "A person who sings.", "Who's your favourite singer?", "Sevimli qo'shiqching kim?"),
      w("🛋️", "living room", "ˈlɪvɪŋ ruːm|living ruum", "ot", "Mehmonxona (uyda)", "The room where you sit and relax.", "Their living room is next to my bedroom.", "Ularning mehmonxonasi yotoqxonam yonida."),
      w("🛏️", "bedroom", "ˈbedruːm|bedruum", "ot", "Yotoqxona", "The room where you sleep.", "My bedroom is upstairs.", "Yotoqxonam yuqori qavatda."),
      w("🛎️", "check in", "ˌtʃek ˈɪn|chek in", "ibora", "Ro'yxatdan o'tmoq (mehmonxonada)", "Tell the hotel you are here and get your key.", "You can check in at two o'clock.", "Soat ikkida ro'yxatdan o'tishingiz mumkin."),
      w("💳", "key card", "ˈkiː kɑːd|kii kaad", "ot", "Kalit-karta", "A plastic card that opens a hotel room.", "Here's your key card. You're in room 212.", "Mana kalit-kartangiz. Siz 212-xonadasiz."),
      w("⏳", "until", "ənˈtɪl|antil", "predlog", "...gacha", "Up to a time.", "They have noisy parties until 3 a.m.", "Ular tungi soat 3 gacha shovqinli bazm qilishadi."),
    ],
  },
];

const FORUM = `QUIET, PLEASE!
Posted by Dilnoza, 11.30 p.m.
I'm writing this in bed. I'm not sleeping because it's impossible! It's Saturday night and the people upstairs are having a party again. They're playing loud music and some people are dancing — I can hear them on my ceiling. The neighbours' dog is barking, too.
My husband isn't helping. He's sitting in the living room and he's watching football on TV. He says he can't hear anything!
What can I do? I have a meeting at nine tomorrow morning. Please help!
Reply from Tom: Go upstairs and talk to them. Maybe they don't know you can hear the music. Take some cake — it always helps!`;
const read = reading(FORUM);
const tf = trueFalse(FORUM);

export const EF_ELE_14_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("What are you doing? — I'm trying to study.", ["What are you doing? — I'm trying to study.", "What do you do? — I'm a student.", "What are you doing? — I'm trying to sleep.", "What are you doing? — I try to study."]),
      listen("They're having a party next door.", ["They're having a party next door.", "They have a party next door.", "They're having a party downstairs.", "There's a party next door."]),
      listen("Why's their dog barking?", ["Why's their dog barking?", "Why does their dog bark?", "Why's the dog barking?", "Why's their dog parking?"]),
      listen("Are they playing music? — No, they aren't.", ["Are they playing music? — No, they aren't.", "Are they playing music? — Yes, they are.", "Do they play music? — No, they don't.", "Is he playing music? — No, he isn't."]),
      listen("She's practising the piano.", ["She's practising the piano.", "She practises the piano.", "She's playing the piano.", "He's practising the piano."]),
    ],
  },
  {
    title: "A noisy house",
    skill: "Listening",
    kind: "listengap",
    instructions: "Max and his mother are unhappy. Listen and choose the missing verb.",
    questions: [
      gaps(track("5.10"), [
        ["Hey, Lucy. I'm ___ to study…", "trying", "having", "listening"],
        ["…and you're ___ an awful noise.", "making", "playing", "having"],
        ["I'm ___ — I have a school concert tomorrow.", "practising", "playing", "trying"],
        ["I can't, Jake's ___ a video game.", "playing", "making", "practising"],
        ["No, Mum's ___ dinner…", "cooking", "making", "having"],
        ["…and she's ___ to the radio.", "listening", "playing", "trying"],
        ["What's ___ next door?", "happening", "having", "making"],
        ["Why's their dog ___?", "barking", "crying", "playing"],
        ["They're ___ a party in the garden.", "having", "making", "doing"],
      ]),
    ],
  },
  {
    title: "Paul goes next door",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen. What happens when Paul goes next door? Answer the questions.",
    questions: [
      hearing(track("5.11"))("Why are the neighbours having a party?", ["It's the woman's birthday.", "It's Paul's birthday.", "It's New Year.", "They have a new house."]),
      hearing(track("5.11"))("What does Paul say first?", ["Oh! Er, Happy Birthday!", "Please be quiet!", "Can I come in?", "What's happening?"]),
      hearing(track("5.11"))("What does Paul want to talk about?", ["The noise", "The dog", "The music", "The garden"]),
      hearing(track("5.11"))("Does the woman understand him the first time?", ["No — she says 'Sorry?'", "Yes, she does.", "Yes, and she turns the music off.", "No, and she closes the door."]),
      hearing(track("5.11"))("What does the woman say about the party?", ["We're having a great time!", "It's finishing now.", "We're very sorry.", "It's a quiet party."]),
      hearing(track("5.11"))("What does the woman ask Paul at the end?", ["Do you want to dance, Paul?", "Do you want to go home?", "Can you be quiet, Paul?", "Where do you live, Paul?"]),
    ],
  },
  {
    title: "What's the woman doing?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a short conversation. What's happening? Answer the questions.",
    questions: [
      hearing(track("5.15"))("What's the woman doing?", ["She's checking in at a hotel.", "She's buying a ticket.", "She's ordering a meal.", "She's asking the way."]),
      hearing(track("5.15"))("How many nights is her reservation for?", ["Two", "Three", "One", "Twelve"]),
      hearing(track("5.15"))("What's her name?", ["Carter", "Carver", "Parker", "Taylor"]),
      hearing(track("5.15"))("What does she get?", ["A key card", "A key and a map", "A ticket", "A passport"]),
      hearing(track("5.15"))("What's her room number?", ["212", "202", "221", "112"]),
      hearing(track("5.15"))("Which floor is her room on?", ["The second floor", "The first floor", "The twelfth floor", "The third floor"]),
    ],
  },
  {
    title: "Noisy neighbours",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the people or animals to the noise they make.",
    questions: pairs([
      ["The baby upstairs|cries all the time.", "The neighbours' dog|barks all night.", "My sister|practises the piano for hours.", "The couple next door|argue a lot."],
      ["The people next door|have noisy parties.", "My son|plays loud music.", "The old people|have the TV on very loud.", "The builders|make a lot of noise."],
    ]),
  },
  {
    title: "Present continuous",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Be quiet! I ___ to study.", ["'m trying", "try", "trying", "'m try"]),
      say("Listen! The dog ___.", ["is barking", "barks", "barking", "are barking"]),
      say("They ___ a party in the garden.", ["'re having", "'s having", "having", "are have"]),
      say("___ you watching TV? — No, I'm not.", ["Are", "Do", "Is", "Does"]),
      say("What ___ Mum doing? — She's cooking.", ["is", "are", "does", "do"]),
      say("We ___ playing music. We're talking.", ["aren't", "isn't", "don't", "not"]),
      say("Is he sleeping? — Yes, he ___.", ["is", "does", "sleeping", "are"]),
      say("What's ___ next door?", ["happening", "happen", "happens", "happened"]),
    ],
  },
  {
    title: "-ing spelling",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the -ing form.",
    questions: written([
      ["make → ___", "making"],
      ["swim → ___", "swimming"],
      ["practise → ___", "practising"],
      ["study → ___", "studying"],
      ["sit → ___", "sitting"],
      ["argue → ___", "arguing"],
      ["cry → ___", "crying"],
      ["run → ___", "running"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She *cooking dinner now.", "Present continuous needs be: She's cooking."),
      mistake("They *is having a party.", "they → are."),
      mistake("I'm *study for my exam.", "be + verb + -ing: I'm studying."),
      mistake("*Do you listening to me?", "Question: Are you listening?"),
      mistake("He's *runing in the park.", "Short vowel + one consonant → double it: running."),
      mistake("Listen! The baby *cries.", "Happening now → The baby's crying."),
      mistake("What *does she doing?", "What is she doing?"),
    ],
  },
  {
    title: "Quiet, please!",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the forum post. Answer the questions.",
    questions: [
      read("Where is Dilnoza now?", ["In bed", "In the living room", "At a party", "Upstairs"]),
      read("What are the people upstairs doing?", ["Having a party", "Arguing", "Watching TV", "Sleeping"]),
      read("What's the dog doing?", ["Barking", "Sleeping", "Eating", "Running"]),
      read("What's her husband doing?", ["Watching football on TV", "Sleeping", "Dancing upstairs", "Writing to the forum"]),
      read("What does Tom say she can do?", ["Go upstairs and talk to them.", "Call the police.", "Play loud music too.", "Go to a hotel."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Dilnoza is sleeping.", false, "She's not sleeping — it's impossible."),
      tf("It's Saturday night.", true),
      tf("Her husband is helping her.", false, "He isn't helping. He's watching football."),
      tf("She has a meeting tomorrow morning.", true),
      tf("Tom thinks cake can help.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What are you doing?",
      "I'm trying to study.",
      "They're having a party in the garden.",
      "Why is their dog barking?",
      "She isn't listening to me.",
      "Are they playing music?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with the /ŋ/ sound.",
    questions: phrases([
      "What are you doing?",
      "I'm trying to study.",
      "She's singing and he's playing the guitar.",
      "Thanks. I think it's wrong.",
      "The young singer is going to the bank.",
      "It's impossible to work in this house!",
    ]),
  },
];
