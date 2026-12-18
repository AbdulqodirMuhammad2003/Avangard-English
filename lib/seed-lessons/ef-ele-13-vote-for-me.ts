/**
 * EF-ELE (English File Elementary), 13-dars — «Vote for me!».
 * Fe'l birikmalari (call a taxi, find a parking space, wait for a bus …),
 * iste'dod shousi so'zlari (audition, judge, nervous …).
 * Grammatika: can / can't — qobiliyat, imkoniyat, ruxsat va iltimos.
 * English File 4th ed. Elementary, 5A asosida: tinglash mashqlarida kitob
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

export const EF_ELE_13_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("💃", "dance the tango", "ˌdɑːns ðə ˈtæŋɡəʊ|daans za tengou", "ibora", "Tango raqsini tushmoq", "Do a famous dance from Argentina.", "Can you dance the tango?", "Tango tusha olasanmi?"),
      w("🚕", "call a taxi", "ˌkɔːl ə ˈtæksi|kool a teksi", "ibora", "Taksi chaqirmoq", "Phone for a taxi.", "It's late. Let's call a taxi.", "Kech bo'ldi. Taksi chaqiraylik."),
      w("📰", "buy a newspaper", "ˌbaɪ ə ˈnjuːzpeɪpə|bay a nyuuzpeypa", "ibora", "Gazeta sotib olmoq", "Pay for a newspaper in a shop.", "I don't buy a newspaper — I read the news online.", "Men gazeta olmayman — yangiliklarni internetda o'qiyman."),
      w("🏊", "swim in the sea", "ˌswɪm ɪn ðə ˈsiː|swim in za sii", "ibora", "Dengizda suzmoq", "Move through the water in the sea.", "In July we swim in the sea.", "Iyulda dengizda suzamiz."),
      w("🧗", "try to do something difficult", "ˌtraɪ tə ˌduː ˌsʌmθɪŋ ˈdɪfɪkəlt|tray ta duu samsing difikalt", "ibora", "Qiyin ishni qilishga urinmoq", "Make an effort to do a hard thing.", "I like to try to do something difficult.", "Qiyin ish qilishga urinishni yoqtiraman."),
      w("🎒", "leave your bag on a train", "ˌliːv jə ˈbæɡ ɒn ə ˈtreɪn|liiv ya beg on a treyn", "ibora", "Sumkangni poyezdda qoldirib ketmoq", "Forget to take your bag with you.", "Don't leave your bag on a train!", "Sumkangni poyezdda qoldirib ketma!"),
      w("🅿️", "find a parking space", "ˌfaɪnd ə ˈpɑːkɪŋ speɪs|faynd a paaking speys", "ibora", "Mashina qo'yish uchun joy topmoq", "See a free place for your car.", "In the city centre I can't find a parking space.", "Shahar markazida mashina qo'yishga joy topa olmayman."),
      w("🤔", "forget somebody's name", "fəˌɡet ˌsʌmbədiz ˈneɪm|faget sambadiz neym", "ibora", "Birovning ismini unutmoq", "Not remember the name of a person.", "I often forget somebody's name.", "Ko'pincha odamlarning ismini unutaman."),
      w("💡", "remember somebody's name", "rɪˌmembə ˌsʌmbədiz ˈneɪm|rimemba sambadiz neym", "ibora", "Birovning ismini eslab qolmoq", "Keep the name of a person in your head.", "Can you remember somebody's name after one meeting?", "Bir uchrashuvdan keyin birovning ismini eslab qola olasanmi?"),
      w("🤫", "tell somebody a secret", "ˌtel ˌsʌmbədi ə ˈsiːkrət|tel sambadi a siikrat", "ibora", "Birovga sir aytmoq", "Say something private to a person.", "Can I tell somebody a secret?", "Kimgadir sir aytsam bo'ladimi?"),
      w("💐", "give somebody flowers", "ˌɡɪv ˌsʌmbədi ˈflaʊəz|giv sambadi flauaz", "ibora", "Birovga gul sovg'a qilmoq", "Bring flowers to a person as a present.", "On March 8th we give somebody flowers.", "8-martda kimgadir gul sovg'a qilamiz."),
      w("🗣️", "talk to a friend", "ˌtɔːk tʊ ə ˈfrend|took tu a frend", "ibora", "Do'st bilan gaplashmoq", "Have a conversation with a friend.", "When I'm sad, I talk to a friend.", "Xafa bo'lsam, do'stim bilan gaplashaman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🎤", "sing a song", "ˌsɪŋ ə ˈsɒŋ|sing a song", "ibora", "Qo'shiq aytmoq", "Use your voice to make music.", "Amy wants to sing a song on TV.", "Emi televizorda qo'shiq aytmoqchi."),
      w("👂", "hear a noise", "ˌhɪər ə ˈnɔɪz|hiar a noyz", "ibora", "Shovqin eshitmoq", "Notice a sound with your ears.", "I can hear a noise in the kitchen.", "Oshxonada shovqin eshityapman."),
      w("📸", "take a photo", "ˌteɪk ə ˈfəʊtəʊ|teyk a foutou", "ibora", "Suratga olmoq", "Use a camera or phone to make a picture.", "Can you take a photo of us, please?", "Bizni suratga olib bera olasizmi?"),
      w("🤝", "help somebody", "ˈhelp ˌsʌmbədi|help sambadi", "ibora", "Birovga yordam bermoq", "Make things easier for a person.", "I like to help somebody with their homework.", "Birovga uy vazifasida yordam berishni yoqtiraman."),
      w("🌐", "use the internet", "ˌjuːz ði ˈɪntənet|yuuz zi intanet", "ibora", "Internetdan foydalanmoq", "Go online with a computer or phone.", "My grandmother can use the internet.", "Buvim internetdan foydalana oladi."),
      w("💬", "send a text message", "ˌsend ə ˈtekst ˌmesɪdʒ|send a tekst mesij", "ibora", "SMS yubormoq", "Write a short message on your phone.", "I can't call now, but I can send a text message.", "Hozir qo'ng'iroq qila olmayman, lekin SMS yubora olaman."),
      w("🔑", "look for your keys", "ˌlʊk fə jə ˈkiːz|luk fa ya kiiz", "ibora", "Kalitlaringni qidirmoq", "Try to find your keys.", "Always look for your keys before you go out.", "Ko'chaga chiqishdan oldin doim kalitlaringni qidirib top."),
      w("☕", "meet a friend", "ˌmiːt ə ˈfrend|miit a frend", "ibora", "Do'st bilan uchrashmoq", "See a friend and spend time together.", "I meet a friend for coffee on Fridays.", "Juma kunlari do'stim bilan qahvaga uchrashaman."),
      w("🎨", "paint a picture", "ˌpeɪnt ə ˈpɪktʃə|peynt a pikcha", "ibora", "Rasm chizmoq (bo'yoq bilan)", "Make a picture with paint.", "My sister can paint a picture of anything.", "Opam har narsaning rasmini bo'yoqda chiza oladi."),
      w("🚏", "wait for a bus", "ˌweɪt fər ə ˈbʌs|weyt far a bas", "ibora", "Avtobus kutmoq", "Stay at the bus stop until the bus comes.", "I usually wait for a bus for ten minutes.", "Odatda avtobusni o'n daqiqa kutaman."),
      w("🏃", "run a race", "ˌrʌn ə ˈreɪs|ran a reys", "ibora", "Poygada yugurmoq", "Run in a competition.", "Can you run a race of ten kilometres?", "O'n kilometrlik poygada yugura olasanmi?"),
      w("✏️", "draw a picture", "ˌdrɔːr ə ˈpɪktʃə|droor a pikcha", "ibora", "Rasm chizmoq (qalam bilan)", "Make a picture with a pencil or pen.", "My son likes to draw a picture of our cat.", "O'g'lim mushugimizning rasmini chizishni yoqtiradi."),
      w("🍿", "see a film", "ˌsiː ə ˈfɪlm|sii a film", "ibora", "Film ko'rmoq", "Watch a film, usually at the cinema.", "Let's see a film on Saturday.", "Shanba kuni film ko'raylik."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🎙️", "audition", "ɔːˈdɪʃn|oodishn", "ot", "Tanlov sinovi (kasting)", "A short test for singers, actors, etc.", "Amy goes to an audition for a TV show.", "Emi teleshou kastingiga boradi."),
      w("🧑‍⚖️", "judge", "dʒʌdʒ|jaj", "ot", "Hakam", "A person who decides who wins a competition.", "The judge says: You can't sing!", "Hakam aytadi: Sen qo'shiq ayta olmaysan!"),
      w("🧍‍♂️🧍‍♀️", "queue", "kjuː|kyuu", "ot", "Navbat", "A line of people waiting for something.", "We're in a long queue outside the centre.", "Biz markaz oldidagi uzun navbatdamiz."),
      w("😬", "nervous", "ˈnɜːvəs|noovas", "sifat", "Hayajonlangan, asabiy", "A bit afraid before something important.", "I'm so nervous before my exam.", "Imtihon oldidan juda hayajondaman."),
      w("🏆", "competition", "ˌkɒmpəˈtɪʃn|kompatishn", "ot", "Musobaqa, tanlov", "An event where people try to win.", "Amy wants to be in a TV singing competition.", "Emi teleko'rsatuvdagi qo'shiq tanlovida qatnashmoqchi."),
      w("🌟", "talent", "ˈtælənt|telant", "ot", "Iste'dod", "A natural ability to do something well.", "What's your talent?", "Sening iste'doding nima?"),
      w("🗳️", "vote", "vəʊt|vout", "fe'l", "Ovoz bermoq", "Choose a person in an election or a competition.", "Vote for me!", "Menga ovoz bering!"),
      w("🎸", "musical instrument", "ˌmjuːzɪkl ˈɪnstrəmənt|myuuzikl instrumant", "ot", "Musiqa asbobi", "A thing for playing music, like a guitar.", "Can you play a musical instrument?", "Biror musiqa asbobini chala olasanmi?"),
      w("⭐", "very well", "ˌveri ˈwel|veri wel", "ibora", "Juda yaxshi", "In a very good way.", "She can dance very well.", "U juda yaxshi raqs tusha oladi."),
      w("🪪", "ID", "ˌaɪ ˈdiː|ay dii", "ot", "Shaxsni tasdiqlovchi hujjat", "A document with your name and photo, e.g. a passport.", "You can't come in if you don't have ID.", "Hujjatingiz bo'lmasa, kira olmaysiz."),
      w("🍀", "Good luck", "ˌɡʊd ˈlʌk|gud lak", "ibora", "Omad!", "Say this to a person before a test, exam, etc.", "Good luck, Amy! You can do it!", "Omad, Emi! Sen buni uddalaysan!"),
    ],
  },
];

const TALENT = `TASHKENT HAS TALENT
Every year hundreds of people come to the audition for Tashkent Has Talent. They can sing, dance, play musical instruments or do magic.
This year one of the stars is Malika, 11. She can't sing very well, but she can play the piano fantastically. "I practise for two hours every day," she says. "I can't go out with my friends a lot, but that's OK."
Another favourite is Rustam, 67. He's a retired taxi driver and he can dance the tango! "My wife can't dance at all, so I dance with my granddaughter," he says.
The three judges can't choose the winner — you can! Send a text message with the name of your favourite. You can vote until Friday.`;
const read = reading(TALENT);
const tf = trueFalse(TALENT);

export const EF_ELE_13_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Can you sing? — Yes, but I can't dance.", ["Can you sing? — Yes, but I can't dance.", "Can you sing? — Yes, and I can dance.", "Can you swim? — Yes, but I can't dance.", "Can you sing? — No, but I can dance."]),
      listen("You can't park here.", ["You can't park here.", "You can park here.", "You can't park there.", "You can't sit here."]),
      listen("She can dance very well.", ["She can dance very well.", "She can't dance very well.", "She can dance quite well.", "He can dance very well."]),
      listen("Where can I sit?", ["Where can I sit?", "Where can I sing?", "Where can I see it?", "Where do I sit?"]),
      listen("Can I take a photo, please?", ["Can I take a photo, please?", "Can you take a photo, please?", "Can I take a phone, please?", "Can I make a photo, please?"]),
    ],
  },
  {
    title: "More verb phrases",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the verb phrases. Choose the missing verb.",
    questions: [
      gaps(track("5.1"), [
        ["___ the tango", "dance", "play", "sing"],
        ["___ a taxi", "call", "drive", "take"],
        ["___ a newspaper", "buy", "write", "send"],
        ["___ in the sea", "swim", "run", "wait"],
        ["___ to do something difficult", "try", "help", "use"],
        ["___ your bag on a train", "leave", "look for", "find"],
        ["___ a parking space", "find", "look", "see"],
        ["___ somebody's name", "forget", "tell", "say"],
        ["___ somebody's name", "remember", "meet", "hear"],
        ["___ somebody a secret", "tell", "say", "talk"],
        ["___ somebody flowers", "give", "send", "buy"],
        ["___ to a friend", "talk", "tell", "say"],
        ["___ a song", "sing", "play", "listen"],
        ["___ a noise", "hear", "listen", "see"],
        ["___ a photo", "take", "make", "do"],
        ["___ somebody", "help", "meet", "call"],
        ["___ the internet", "use", "find", "look"],
        ["___ a text message", "send", "write", "give"],
        ["___ your keys", "look for", "wait for", "find"],
        ["___ a friend", "meet", "see", "help"],
        ["___ a picture", "paint", "take", "draw"],
        ["___ a bus", "wait for", "look for", "call"],
        ["___ a race", "run", "do", "win"],
        ["___ a picture", "draw", "paint", "take"],
        ["___ a film", "see", "look", "make"],
      ]),
    ],
  },
  {
    title: "Amy's audition",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Amy goes to an audition for a TV singing competition. Listen and answer the questions.",
    questions: [
      hearing(track("5.2"))("What does Amy need to go into the Conference Centre?", ["ID", "A ticket", "Money", "A friend"]),
      hearing(track("5.2"))("What does she show the man?", ["Her passport", "Her phone", "Her ticket", "Her driving licence"]),
      hearing(track("5.2"))("How many other singers are in the waiting area?", ["350", "300", "35", "150"]),
      hearing(track("5.2"))("How many people does the first organizer call?", ["Three", "Two", "One", "Four"]),
      hearing(track("5.2"))("What does Amy's friend say to her before the audition?", ["Good luck, Amy! You can do it!", "You can't sing!", "Can I come with you?", "Wait here."]),
      hearing(track("5.2"))("What does Amy do with her bag?", ["She leaves it with her friend.", "She takes it into the audition.", "She leaves it on a chair.", "She gives it to a judge."]),
      hearing(track("5.2"))("What's Amy's song?", ["One Day", "Someday", "One Night", "My Day"]),
      hearing(track("5.2"))("What's the problem with the microphone?", ["The judges can't hear her — is it on?", "It's very loud.", "It's broken.", "She can't find it."]),
      hearing(track("5.2"))("What does Amy say when they ask her to start?", ["Oh no! I can't remember the first line.", "I'm ready!", "Can I have some water?", "I can't sing."]),
    ],
  },
  {
    title: "Sentence stress",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the conversations. Choose the missing word.",
    questions: [
      gaps(track("5.6"), [
        ["Can you play a musical ___?", "instrument", "song", "game"],
        ["Yes, I ___.", "can", "can't", "do"],
        ["What can you ___?", "play", "do", "sing"],
        ["I can play the ___.", "guitar", "piano", "violin"],
        ["Where can I ___?", "sit", "park", "wait"],
        ["You can sit over ___.", "there", "here", "it"],
        ["Can I ___ here?", "park", "sit", "wait"],
        ["No, you ___. You can't park here.", "can't", "can", "don't"],
      ]),
    ],
  },
  {
    title: "can or can't?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the pairs of sentences. Can you hear the difference? Choose can or can't.",
    questions: [
      gaps(track("5.7"), [
        ["I ___ sing.", "can", "can't"],
        ["I ___ sing.", "can't", "can"],
        ["She ___ dance very well.", "can", "can't"],
        ["She ___ dance very well.", "can't", "can"],
        ["He ___ cook.", "can", "can't"],
        ["He ___ cook.", "can't", "can"],
        ["I ___ come to the meeting.", "can", "can't"],
        ["I ___ come to the meeting.", "can't", "can"],
        ["You ___ park here.", "can", "can't"],
        ["You ___ park here.", "can't", "can"],
        ["I ___ drive.", "can", "can't"],
        ["I ___ drive.", "can't", "can"],
      ]),
    ],
  },
  {
    title: "What does can mean?",
    skill: "Grammar",
    kind: "match",
    instructions: "Match the sentences to their meanings.",
    questions: pairs([
      ["You can't sing!|You don't know how.", "You can't come in if you don't have ID.|It isn't OK.", "Can you come with me, please?|Please do it.", "She can wait there.|It's possible."],
    ]),
  },
  {
    title: "can / can't",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ you swim? — Yes, I can.", ["Can", "Do", "Are", "Does"]),
      say("He ___ play the guitar, but he can't sing.", ["can", "cans", "can to", "is can"]),
      say("I can't ___ a parking space.", ["find", "finding", "to find", "finds"]),
      say("___ I take a photo, please?", ["Can", "Do", "Am", "Must"]),
      say("Can she speak French? — No, she ___.", ["can't", "doesn't", "isn't", "not"]),
      say("You ___ smoke here. It's a hospital.", ["can't", "can", "don't", "aren't"]),
      say("What languages ___?", ["can you speak", "you can speak", "can speak you", "do you can speak"]),
      say("How ___ can you dance? — Quite well.", ["well", "good", "much", "often"]),
    ],
  },
  {
    title: "Write can or can't",
    skill: "Grammar",
    kind: "type",
    instructions: "Write can or can't.",
    questions: written([
      ["It's very dark. I ___ see anything.", "can't"],
      ["My grandmother is 80, but she ___ use the internet.", "can"],
      ["Sorry, I ___ come to your party. I'm busy.", "can't"],
      ["___ you help me with my homework?", "Can"],
      ["You ___ sit here. This chair is free.", "can"],
      ["Babies ___ walk.", "can't"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She *cans play the piano.", "can doesn't change: she can."),
      mistake("I can *to swim.", "can + verb (no to): I can swim."),
      mistake("*Do you can drive?", "Question: Can you drive?"),
      mistake("He can *sings very well.", "can + base form: sing."),
      mistake("Can you dance? — Yes, I *dance.", "Short answer: Yes, I can."),
      mistake("I *don't can cook.", "Negative: I can't cook."),
    ],
  },
  {
    title: "Tashkent has talent",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Answer the questions.",
    questions: [
      read("What can Malika do very well?", ["Play the piano", "Sing", "Dance the tango", "Do magic"]),
      read("How long does Malika practise every day?", ["Two hours", "One hour", "Three hours", "Eleven hours"]),
      read("Rustam is a retired ___.", ["taxi driver", "dancer", "judge", "teacher"]),
      read("Who does Rustam dance with?", ["His granddaughter", "His wife", "Malika", "A judge"]),
      read("How can you vote?", ["Send a text message.", "Call the judges.", "Go to the audition.", "Write a letter."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Malika can sing very well.", false, "She can't sing very well."),
      tf("Malika can't go out with her friends a lot.", true),
      tf("Rustam's wife can dance very well.", false, "His wife can't dance at all."),
      tf("The judges choose the winner.", false, "The judges can't choose — you can."),
      tf("You can vote until Friday.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Can you play a musical instrument?",
      "I can play the guitar.",
      "You can't park here.",
      "She can dance very well.",
      "Where can I sit?",
      "I can't remember the first line.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Copy the rhythm.",
    questions: phrases([
      "Can you sing? — Yes, but I can't dance.",
      "Can you play a musical instrument? — Yes, I can.",
      "Where can I sit? — You can sit over there.",
      "Can I park here? — No, you can't.",
      "Good luck! You can do it!",
    ]),
  },
];
