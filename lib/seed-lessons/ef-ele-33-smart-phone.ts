/**
 * EF-ELE (English File Elementary), 33-dars — «How smart is your phone?» + Practical English 6.
 * Telefon va internet so'zlari (download an app, send a text, log in, wi-fi …),
 * jamoat transporti (bus, coach, tram, taxi rank, platform), «the» talaffuzi.
 * Grammatika: aniq artikl — the yoki the siz.
 * English File 4th ed. Elementary, 11C va Practical English 6 «Going home»
 * asosida: tinglash mashqlarida kitob treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 * PE6 videosi YouTube ro'yxatida yo'q, shuning uchun undan faqat so'zlar olingan.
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
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:englishfile-ele/audio/${n}.mp3`;

export const EF_ELE_33_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("📲", "download an app", "ˌdaʊnləʊd ən ˈæp|daunloud an ep", "ibora", "Ilova yuklab olmoq", "Get a new program on your phone from the internet.", "You can download an app from the App Store.", "App Store'dan ilova yuklab olish mumkin."),
      w("💬", "send a text message", "ˌsend ə ˈtekst ˌmesɪdʒ|send a tekst mesij", "ibora", "SMS yubormoq", "Write a short message on your phone.", "I'll send a text message when I arrive.", "Yetib borganimda SMS yuboraman."),
      w("📧", "send an email", "ˌsend ən ˈiːmeɪl|send an iimeyl", "ibora", "Elektron xat yubormoq", "Write a message on the internet.", "Can you send an email to the teacher?", "O'qituvchiga elektron xat yubora olasanmi?"),
      w("🎞️", "upload a video", "ˌʌpləʊd ə ˈvɪdiəʊ|aploud a vidiou", "ibora", "Video joylamoq", "Put a video on the internet.", "He wants to upload a video of the concert.", "U konsert videosini joylamoqchi."),
      w("🖼️", "share a photo", "ˌʃeər ə ˈfəʊtəʊ|shear a foutou", "ibora", "Surat ulashmoq", "Put a photo on a social media website.", "I always share a photo of my food!", "Men doim ovqatimning suratini ulashaman!"),
      w("📸", "take a photo", "ˌteɪk ə ˈfəʊtəʊ|teyk a foutou", "ibora", "Suratga olmoq", "Make a picture with a camera or phone.", "What do you use your phone for the most? — I take photos and I play games. I take a photo every day.", "Telefoningni ko'proq nimaga ishlatasan? — Suratga olaman va o'yin o'ynayman. Har kuni bitta surat olaman."),
      w("🗺️", "get directions", "ˌɡet dəˈrekʃnz|get darekshnz", "ibora", "Yo'l so'rab bilmoq", "Find out how to go somewhere.", "I use Google Maps to get directions.", "Yo'lni bilish uchun Google Maps'dan foydalanaman."),
      w("🎵", "listen to a song", "ˌlɪsn tu ə ˈsɒŋ|lisn tu a song", "ibora", "Qo'shiq tinglamoq", "Hear music.", "Let's listen to a song on Spotify.", "Spotify'da qo'shiq tinglaylik."),
      w("📱", "message a friend", "ˌmesɪdʒ ə ˈfrend|mesij a frend", "ibora", "Do'stga xabar yozmoq", "Send a message, e.g. on WhatsApp.", "I message a friend on WhatsApp every day.", "Har kuni WhatsApp'da do'stimga xabar yozaman."),
      w("🏋️", "get fitter", "ˌɡet ˈfɪtə|get fita", "ibora", "Sog'lomroq bo'lmoq (jismonan)", "Become stronger and healthier.", "This app helps me get fitter.", "Bu ilova jismonan baquvvatroq bo'lishimga yordam beradi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📎", "attachment", "əˈtætʃmənt|atechmant", "ot", "Ilova (xatga biriktirilgan fayl)", "A file you send with an email.", "Open the attachment to see the photos.", "Suratlarni ko'rish uchun ilovani oching."),
      w("🌐", "broadband", "ˈbrɔːdbænd|broodbend", "ot", "Keng polosali internet", "A fast internet connection at home.", "We have fast broadband at home.", "Uyimizda tez internet bor."),
      w("🔐", "log in", "ˌlɒɡ ˈɪn|log in", "ibora", "Tizimga kirmoq", "Write your user name and password to use a website.", "You need a password to log in.", "Kirish uchun parol kerak."),
      w("🔍", "search", "sɜːtʃ|sooch", "fe'l", "Qidirmoq", "Look for information on the internet.", "Search for the hotel on the internet.", "Mehmonxonani internetdan qidir."),
      w("📶", "wi-fi", "ˈwaɪ faɪ|way fay", "ot", "Wi-Fi", "Internet without a cable.", "Is there free wi-fi in this café?", "Bu kafeda bepul Wi-Fi bormi?"),
      w("🔑", "password", "ˈpɑːswɜːd|paaswood", "ot", "Parol", "A secret word you use to log in.", "Don't tell anybody your password.", "Parolingni hech kimga aytma."),
      w("👆", "online", "ˌɒnˈlaɪn|onlayn", "ravish", "Internetda, onlayn", "Connected to the internet.", "I buy most of my clothes online.", "Kiyimlarimning ko'pini internetdan sotib olaman."),
      w("📕", "encyclopaedia", "ɪnˌsaɪkləˈpiːdiə|insaykla piidia", "ot", "Ensiklopediya", "A big book with information about everything.", "Before the internet, people looked things up in an encyclopaedia.", "Internetdan oldin odamlar ma'lumotni ensiklopediyadan qidirishardi."),
      w("📮", "stamp", "stæmp|stemp", "ot", "Pochta markasi", "A small paper you put on a letter.", "Do you still buy a stamp to send a letter?", "Xat jo'natish uchun hali ham marka sotib olasanmi?"),
      w("✍️", "by hand", "baɪ ˈhænd|bay hend", "ibora", "Qo'lda", "Not with a computer.", "I never write letters by hand now.", "Hozir hech qachon qo'lda xat yozmayman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🚌", "bus", "bʌs|bas", "ot", "Avtobus", "A big vehicle that carries people in a town.", "You get on the bus at a bus stop.", "Avtobusga bekatda chiqasiz."),
      w("🚍", "coach", "kəʊtʃ|kouch", "ot", "Shaharlararo avtobus", "A comfortable bus for long journeys.", "We went to Samarkand by coach.", "Samarqandga shaharlararo avtobusda bordik."),
      w("🚋", "tram", "træm|trem", "ot", "Tramvay", "A vehicle that runs on rails in the street.", "Is there a tram in your city?", "Shahringizda tramvay bormi?"),
      w("🚕", "taxi rank", "ˈtæksi ˌræŋk|teksi renk", "ibora", "Taksi turargohi", "A place where taxis wait.", "You get a taxi at a taxi rank.", "Taksini turargohda olasiz."),
      w("🚉", "platform", "ˈplætfɔːm|pletfoom", "ot", "Platforma", "Where you get on a train at a station.", "The train to Bukhara leaves from platform 2.", "Buxoro poyezdi 2-platformadan jo'naydi."),
      w("🚇", "the Tube", "ðə ˈtjuːb|za tyuub", "ot", "London metrosi", "The underground train in London.", "In London, the underground is called the Tube.", "Londonda metro «the Tube» deb ataladi."),
      w("🛂", "check in", "ˌtʃek ˈɪn|chek in", "ibora", "Ro'yxatdan o'tmoq (aeroportda)", "Show your ticket and give your bags at an airport.", "First you have to check in.", "Avval ro'yxatdan o'tishingiz kerak."),
      w("🛃", "security", "sɪˈkjʊərəti|sikyuarati", "ot", "Xavfsizlik nazorati", "Where people check your bags at an airport.", "Then you go through security.", "Keyin xavfsizlik nazoratidan o'tasiz."),
      w("🛫", "gate", "ɡeɪt|geyt", "ot", "Chiqish (aeroportda)", "Where you get on the plane.", "Finally you go to your gate.", "Oxirida chiqish joyingizga borasiz."),
      w("☀️", "the sun", "ðə ˈsʌn|za san", "ot", "Quyosh", "The star that gives us light (only one).", "The sun is very hot today.", "Bugun quyosh juda qizitayapti."),
      w("🌍", "the world", "ðə ˈwɜːld|za woold", "ot", "Dunyo", "The earth with all its countries (only one).", "It's the best app in the world.", "Bu dunyodagi eng yaxshi ilova."),
      w("🏢", "go to work", "ˌɡəʊ tə ˈwɜːk|gou ta wook", "ibora", "Ishga bormoq", "Travel to your job (no the).", "I go to work by metro.", "Ishga metroda boraman."),
    ],
  },
];

const ARTICLE = `LIFE BEFORE SMARTPHONES
My grandfather is 75, and he often tells me about life before the internet.
"When I was young, we didn't have mobile phones. If I wanted to talk to a friend, I went to his house, or I used the phone box at the end of the street. Letters were very important. I wrote them by hand and bought stamps at the post office.
To find information, we went to the library and looked it up in an encyclopaedia. To get directions, we asked people in the street — or we got lost!
And music? We listened to the radio. The best singers in the world were on the radio on Sunday evenings."
Now Grandpa has a smartphone too. He sends text messages to all his grandchildren — and he takes more photos than I do!`;
const read = reading(ARTICLE);
const tf = trueFalse(ARTICLE);

export const EF_ELE_33_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("What do you use your phone for the most? — I take photos and I play games.", ["What do you use your phone for the most? — I take photos and I play games.", "What do you use your phone for? — I send emails and I play games.", "What did you use your phone for? — I took photos and I played games.", "What do you use the phone for the most? — I take photos and I listen to music."]),
      listen("I'm going to download an app.", ["I'm going to download an app.", "I'm going to upload a video.", "I'm going to delete an app.", "I downloaded an app."]),
      listen("Is there free wi-fi here?", ["Is there free wi-fi here?", "Is there a free table here?", "Is the wi-fi free here?", "Was there free wi-fi here?"]),
      listen("You need a password to log in.", ["You need a password to log in.", "You need a password to log out.", "You don't need a password to log in.", "You need a user name to log in."]),
      listen("I go to work by bus.", ["I go to work by bus.", "I go to the work by bus.", "I go to work by coach.", "I went to work by bus."]),
    ],
  },
  {
    title: "How do you use your phone?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three people (A–C) talking about their phones. Answer the questions.",
    questions: [
      hearing(track("11.11"))("A: How old is A's iPhone?", ["About two years old", "About six months old", "Brand new", "About five years old"]),
      hearing(track("11.11"))("A: What does A use the phone for the most?", ["The internet and messaging", "Phone calls", "Taking photos", "Reading books"]),
      hearing(track("11.11"))("A: Why does A use Skype?", ["To talk to a brother in Spain", "For work", "To talk to a girlfriend", "To watch films"]),
      hearing(track("11.11"))("B: What phone does B have?", ["A Samsung Galaxy", "An iPhone", "A Nokia", "A very old phone"]),
      hearing(track("11.11"))("B: What does B prefer?", ["Real paper books", "E-books", "Audiobooks", "Films"]),
      hearing(track("11.11"))("C: When does C change phones?", ["When the contract lets C upgrade — every two or three years", "Every year", "Never", "Every six months"]),
      hearing(track("11.11"))("C: What unusual app does C have?", ["A 'night sky' app", "A food app", "A banking app", "A taxi app"]),
    ],
  },
  {
    title: "Pronouncing the",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the phrases. Choose the missing word.",
    questions: [
      gaps(track("11.13"), [
        ["the ___", "alphabet", "answer", "office"],
        ["the ___", "end", "egg", "east"],
        ["the ___", "internet", "island", "idea"],
        ["the ___", "centre", "city", "cinema"],
        ["the ___", "sun", "sea", "sky"],
        ["the ___", "world", "weather", "work"],
      ]),
    ],
  },
  {
    title: "Phone activities",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the words.",
    questions: pairs([
      ["download|an app", "upload|a video", "post|a tweet", "get|directions"],
      ["send|an email", "take|a photo", "read|a book", "listen to|a song"],
    ]),
  },
  {
    title: "Public transport",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("You get one at a rank. They are also called cabs.", ["a taxi", "a bus", "a tram", "a coach"]),
      say("You get one at an airport. First you have to check in.", ["a plane", "a train", "a taxi", "a coach"]),
      say("You get one at a station. Then you need to find the right platform.", ["a train", "a plane", "a taxi", "a bus"]),
      say("You get one at a bus stop. In London they are red.", ["a bus", "a taxi", "a train", "a plane"]),
      say("A comfortable bus for long journeys between cities:", ["a coach", "a tram", "a taxi", "the Tube"]),
    ],
  },
  {
    title: "the or no the?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ use the internet more than women.", ["Men", "The men", "A men", "The man"]),
      say("It's ___ best app in the world.", ["the", "—", "a", "an"]),
      say("I have ___ at one o'clock.", ["lunch", "the lunch", "a lunch the", "the lunches"]),
      say("She goes to ___ by bus.", ["work", "the work", "a work", "works"]),
      say("___ sun is very hot today.", ["The", "—", "A", "An"]),
      say("I love ___.", ["dogs", "the dogs", "a dogs", "dog"]),
      say("Can you close ___ door, please?", ["the", "—", "a", "an"]),
    ],
  },
  {
    title: "the or nothing?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Do we need the? Choose the correct sentence.",
    questions: [
      say("Which is correct?", ["What's the biggest city in the world?", "What's biggest city in the world?", "What's the biggest city in world?", "What's a biggest city in the world?"]),
      say("Which is correct?", ["I don't like cats.", "I don't like the cats in general.", "I don't like a cats.", "I don't like the cat in general."]),
      say("Which is correct?", ["We have dinner at seven.", "We have the dinner at seven.", "We have a dinner at the seven.", "We have the dinner at the seven."]),
      say("Which is correct?", ["My brother is at university.", "My brother is at the university in general.", "My brother is at a university the.", "My brother is the at university."]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("*The women usually like shopping.", "People in general → no the: Women usually like shopping."),
      mistake("I go to *the work by metro.", "go to work (no the)."),
      mistake("It's *best restaurant in town.", "Superlative → the best."),
      mistake("We have *the breakfast at eight.", "Meals → no the."),
      mistake("*Sun is shining.", "Only one → The sun."),
    ],
  },
  {
    title: "Life before smartphones",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Answer the questions.",
    questions: [
      read("How old is the writer's grandfather?", ["75", "57", "65", "85"]),
      read("How did he talk to a friend?", ["He went to his house or used the phone box.", "He sent a text message.", "He used Skype.", "He sent an email."]),
      read("Where did he buy stamps?", ["At the post office", "At the library", "At a shop", "Online"]),
      read("How did people get directions?", ["They asked people in the street.", "They used an app.", "They phoned a friend.", "They used an encyclopaedia."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the article again. Are the sentences true or false?",
    questions: [
      tf("Grandpa wrote letters by hand.", true),
      tf("He found information on the internet.", false, "He looked it up in an encyclopaedia in the library."),
      tf("The best singers were on the radio on Sunday evenings.", true),
      tf("Grandpa doesn't have a smartphone.", false, "He has a smartphone now."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What do you use your phone for the most?",
      "I take photos and I play games.",
      "Men use the internet more than women.",
      "First you have to check in.",
      "I go to work by bus.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. the = /ði/ before a vowel sound, /ðə/ before a consonant sound.",
    questions: phrases([
      "the alphabet, the end, the internet",
      "the centre, the sun, the world",
      "I take photos and I play games.",
      "Is there free wi-fi here?",
      "You need a password to log in.",
    ]),
  },
];
