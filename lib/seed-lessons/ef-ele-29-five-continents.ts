/**
 * EF-ELE (English File Elementary), 29-dars — «Five continents in a day».
 * Shahar sayohati so'zlari (book a flight, rent a flat, stay in a hostel …),
 * kelasi zamon vaqt iboralari, gap urg'usi.
 * Grammatika: be going to (rejalar).
 * English File 4th ed. Elementary, 10B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_29_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🌏", "continent", "ˈkɒntɪnənt|kontinant", "ot", "Qit'a", "One of the big areas of land, e.g. Asia or Africa.", "Asia is the biggest continent.", "Osiyo eng katta qit'a."),
      w("🏅", "world record", "ˌwɜːld ˈrekɔːd|woold rekood", "ibora", "Jahon rekordi", "The best result in the world.", "They're planning to break a world record.", "Ular jahon rekordini yangilashni rejalashtirmoqda."),
      w("✈️", "flight", "flaɪt|flayt", "ot", "Parvoz, reys", "A journey by plane.", "Our next flight is to Paris.", "Keyingi reysimiz Parijga."),
      w("🛫", "fly", "flaɪ|flay", "fe'l", "Uchmoq (samolyotda)", "Travel by plane.", "We're going to fly to Casablanca.", "Biz Kasablankaga uchib boramiz."),
      w("🛬", "arrive", "əˈraɪv|arayv", "fe'l", "Yetib kelmoq", "Get to a place.", "We're going to arrive in Caracas at 22.05.", "Karakasga soat 22:05 da yetib boramiz."),
      w("🥳", "celebrate", "ˈselɪbreɪt|selibreyt", "fe'l", "Nishonlamoq", "Do something special because something good happened.", "And then we're going to celebrate!", "Keyin esa nishonlaymiz!"),
      w("🚪", "go out", "ˌɡəʊ ˈaʊt|gou aut", "ibora", "Tashqariga chiqmoq; ko'ngilochar joyga bormoq", "Leave a building; go to a restaurant, cinema, etc.", "Are you going to go out on Friday night?", "Juma kechasi biror joyga chiqasanmi?"),
      w("🗺️", "plan", "plæn|plen", "ot", "Reja", "What you are going to do.", "Tell us your plan.", "Rejangizni aytib bering."),
      w("🎒", "trip", "trɪp|trip", "ot", "Sayohat, safar", "A short journey to a place and back.", "We're planning a dream trip.", "Orzudagi sayohatni rejalashtiryapmiz."),
      w("🏁", "succeed", "səkˈsiːd|saksiid", "fe'l", "Muvaffaqiyatga erishmoq", "Do what you wanted to do.", "Did they succeed? Do you think they'll succeed?", "Ular uddalashdimi? Sizningcha, ular uddalaydimi?"),
      w("🙌", "challenge", "ˈtʃælɪndʒ|chelinj", "ot", "Sinov, qiyin vazifa", "Something difficult that you try to do.", "It's one of the rules of our challenge.", "Bu bizning sinovimizning qoidalaridan biri."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🎫", "book", "bʊk|buk", "fe'l", "Bron qilmoq", "Arrange to have a ticket, a room, etc.", "We need to book a flight and a hotel.", "Reys va mehmonxonani bron qilishimiz kerak."),
      w("🏘️", "accommodation", "əˌkɒməˈdeɪʃn|akomadeyshn", "ot", "Turar joy", "A place to stay.", "Did you book your accommodation?", "Turar joyingni bron qildingmi?"),
      w("🔑", "rent", "rent|rent", "fe'l", "Ijaraga olmoq", "Pay money to use a car, a flat, etc.", "Where are you going to stay? — We're going to rent a flat.", "Qayerda turasizlar? — Kvartira ijaraga olamiz."),
      w("🛏️", "hostel", "ˈhɒstl|hostl", "ot", "Hostel", "A cheap place to stay, often for young people.", "We're going to stay in a hostel because we don't have much money.", "Pulimiz ko'p emas, shuning uchun hostelda turamiz."),
      w("🎁", "souvenir", "ˌsuːvəˈnɪə|suuvania", "ot", "Esdalik sovg'a", "A thing you buy to remember a place.", "I always buy a souvenir for my mother.", "Onam uchun doim esdalik sovg'a olaman."),
      w("😄", "have a good time", "ˌhæv ə ɡʊd ˈtaɪm|hev a gud taym", "ibora", "Yaxshi vaqt o'tkazmoq", "Enjoy yourself.", "Have a good time in Paris!", "Parijda yaxshi dam ol!"),
      w("🤝", "meet new people", "ˌmiːt njuː ˈpiːpl|miit nyuu piipl", "ibora", "Yangi odamlar bilan tanishmoq", "Get to know people you didn't know before.", "On holiday I love to meet new people.", "Ta'tilda yangi odamlar bilan tanishishni yaxshi ko'raman."),
      w("🍜", "eat out", "ˌiːt ˈaʊt|iit aut", "ibora", "Tashqarida ovqatlanmoq", "Eat in a restaurant, not at home.", "Let's eat out in local restaurants.", "Mahalliy restoranlarda ovqatlanaylik."),
      w("🧳", "go on holiday", "ˌɡəʊ ɒn ˈhɒlədeɪ|gou on holadey", "ibora", "Ta'tilga chiqmoq", "Go away from home for a rest.", "We're going to go on holiday in July.", "Iyulda ta'tilga chiqamiz."),
      w("💡", "That's a good idea", "ðæts ə ˌɡʊd aɪˈdɪə|zets a gud aydia", "ibora", "Yaxshi fikr", "What you say when you like a suggestion.", "Let's go to Samarkand. — That's a good idea.", "Samarqandga boraylik. — Yaxshi fikr."),
      w("🤔", "Why don't we", "ˌwaɪ ˈdəʊnt wi|way dount wi", "ibora", "Nega ... qilmaymiz? (taklif)", "Used to make a suggestion.", "Why don't we stay in a hostel?", "Nega hostelda turmaymiz?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌅", "tomorrow", "təˈmɒrəʊ|tamorou", "ravish", "Ertaga", "The day after today.", "I'm going to see a film tomorrow.", "Ertaga kino ko'raman."),
      w("📅", "next week", "ˌnekst ˈwiːk|nekst wiik", "ibora", "Kelasi hafta", "The week after this week.", "My cousins are going to come next week.", "Amakivachchalarim kelasi hafta kelishadi."),
      w("🗓️", "next month", "ˌnekst ˈmʌnθ|nekst mans", "ibora", "Kelasi oy", "The month after this month.", "She's going to start a new job next month.", "U kelasi oy yangi ishni boshlaydi."),
      w("🎆", "next year", "ˌnekst ˈjɪə|nekst yia", "ibora", "Kelasi yil", "The year after this year.", "I'm going to learn to drive next year.", "Kelasi yil mashina haydashni o'rganaman."),
      w("🌙", "tonight", "təˈnaɪt|tanayt", "ravish", "Bugun kechqurun", "This evening or night.", "What are you going to do tonight?", "Bugun kechqurun nima qilasan?"),
      w("🏖️", "this summer", "ˌðɪs ˈsʌmə|zis sama", "ibora", "Shu yoz", "In the summer of this year.", "What are you going to do this summer? — I'm going to go to France.", "Shu yoz nima qilasan? — Fransiyaga boraman."),
      w("⏭️", "the day after tomorrow", "ðə ˌdeɪ ˌɑːftə təˈmɒrəʊ|za dey aafta tamorou", "ibora", "Indinga", "In two days' time.", "We're going to leave the day after tomorrow.", "Indinga jo'nab ketamiz."),
      w("🕗", "in two weeks' time", "ɪn ˌtuː ˈwiːks taɪm|in tuu wiiks taym", "ibora", "Ikki haftadan keyin", "Two weeks from now.", "The exam is in two weeks' time.", "Imtihon ikki haftadan keyin."),
      w("🏙️", "city break", "ˈsɪti ˌbreɪk|siti breyk", "ibora", "Qisqa shahar sayohati", "A short holiday in a city.", "We're going to have a city break in Istanbul.", "Istanbulda qisqa sayohat qilamiz."),
      w("🛂", "passport", "ˈpɑːspɔːt|paaspoot", "ot", "Pasport", "The document you need to travel to another country.", "Don't forget your passport!", "Pasportingni unutma!"),
    ],
  },
];

const EMAIL = `Hi Dilnoza,
Great news — I'm going to visit you in Istanbul next month! I'm going to fly from Tashkent on Friday 12th and arrive at about six in the evening. I'm not going to stay in a hotel — my friend Kemal is going to lend me his flat for a week.
On Saturday I'm going to visit the Blue Mosque and Hagia Sophia, and in the evening I'd love to eat out with you. Are you going to be free? On Sunday I'm going to take a boat across the Bosphorus — so in one day I'm going to be in Europe and Asia! I'm not going to buy a lot of souvenirs this time, only some Turkish tea for my mum.
Why don't we meet at the airport? Let me know!
Aziz`;
const read = reading(EMAIL);
const tf = trueFalse(EMAIL);

export const EF_ELE_29_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Where are you going to stay? — We're going to rent a flat.", ["Where are you going to stay? — We're going to rent a flat.", "Where are you staying? — We're renting a flat.", "Where are you going to stay? — We're going to rent a car.", "Where did you stay? — We rented a flat."]),
      listen("What are you going to do this summer?", ["What are you going to do this summer?", "What are you doing this summer?", "What did you do last summer?", "What are you going to do this Sunday?"]),
      listen("I'm going to go to France.", ["I'm going to go to France.", "I'm going to France.", "I went to France.", "I'm going to go to Spain."]),
      listen("Are you going to go out on Friday night?", ["Are you going to go out on Friday night?", "Are you going out on Friday night?", "Did you go out on Friday night?", "Are you going to go out on Saturday night?"]),
      listen("We're not going to stay in a hotel.", ["We're not going to stay in a hotel.", "We're going to stay in a hotel.", "We didn't stay in a hotel.", "We aren't staying in a hostel."]),
    ],
  },
  {
    title: "The plan",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to Gunnar and Adrian's plan. Choose the missing verb.",
    questions: [
      gaps(track("10.8"), [
        ["We're going to ___ in Istanbul.", "start", "arrive", "visit"],
        ["At 1.10 in the morning we're going to ___ to Casablanca.", "fly", "go out", "get"],
        ["Are you going to ___ another flight immediately?", "get", "be", "fly"],
        ["No, first we're going to ___ the famous mosque.", "visit", "start", "celebrate"],
        ["How long are you going to ___ in Paris?", "be", "get", "arrive"],
        ["We're just going to ___ of the airport.", "go out", "fly", "visit"],
        ["We're going to ___ at 22.05.", "arrive", "start", "get"],
        ["And then we're going to ___!", "celebrate", "visit", "fly"],
      ]),
    ],
  },
  {
    title: "Did they succeed?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Gunnar talking about the day. Answer the questions.",
    questions: [
      hearing(track("10.10"))("What happened when they left Istanbul?", ["The plane left 20 minutes late.", "The plane left early.", "They missed the plane.", "The plane was on time."]),
      hearing(track("10.10"))("What time did they see the mosque in Casablanca?", ["At 4.30 in the morning", "At 1.30 in the morning", "At 7.35 in the morning", "At midday"]),
      hearing(track("10.10"))("How did they see the mosque?", ["Only from the outside", "They went inside.", "From the plane", "They didn't see it."]),
      hearing(track("10.10"))("Which part of the day was the most stressful?", ["Paris — they had to go to a different terminal.", "Casablanca", "Punta Cana", "Caracas"]),
      hearing(track("10.10"))("How far is the beach from the airport in Punta Cana?", ["20 km", "2 km", "200 km", "12 km"]),
      hearing(track("10.10"))("What time did they enter Venezuela?", ["At 10.15 p.m.", "At 10.00 p.m.", "At 22.05", "At midnight"]),
    ],
  },
  {
    title: "Sentence stress",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the conversations. Choose the missing word.",
    questions: [
      gaps(track("10.11"), [
        ["What are you going to do this ___?", "summer", "Sunday", "weekend"],
        ["I'm going to go to ___.", "France", "Spain", "Italy"],
        ["Are you going to go out on Friday ___?", "night", "morning", "afternoon"],
        ["Yes, I'm going to see a ___.", "film", "friend", "play"],
      ]),
    ],
  },
  {
    title: "City holidays",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the words.",
    questions: pairs([
      ["book|a flight", "rent|a flat", "stay|in a hostel", "buy|souvenirs"],
      ["go|by train", "eat|out", "meet|new people", "have|a good time"],
    ]),
  },
  {
    title: "be going to",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("We ___ going to rent a flat.", ["are", "is", "do", "be"]),
      say("She ___ going to stay in a hotel. She doesn't have much money.", ["isn't", "doesn't", "aren't", "not"]),
      say("___ you going to go out tonight?", ["Are", "Do", "Will", "Is"]),
      say("I'm going to ___ a film.", ["see", "seeing", "saw", "sees"]),
      say("What ___ he going to do next year?", ["is", "does", "are", "do"]),
      say("They're going to fly to Paris ___.", ["next week", "last week", "yesterday", "two days ago"]),
    ],
  },
  {
    title: "Write going to",
    skill: "Grammar",
    kind: "type",
    instructions: "Complete the sentences with one word.",
    questions: written([
      ["I'm going to ___ my grandparents. (visit)", "visit"],
      ["We ___ going to stay in a hotel. (not)", "aren't"],
      ["___ she going to buy a car?", "Is"],
      ["They're going ___ book a flight.", "to"],
      ["He ___ going to go on holiday this year. (not)", "isn't"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I'm going to *visiting Istanbul.", "going to + verb (visit)."),
      mistake("She *going to rent a flat.", "She's going to…"),
      mistake("*Do you going to stay in a hostel?", "Are you going to…?"),
      mistake("We're going to fly to Paris *last week.", "Future → next week."),
      mistake("He *don't going to come.", "He isn't going to come."),
    ],
  },
  {
    title: "An email to a friend",
    skill: "Reading",
    kind: "reading",
    instructions: "Read Aziz's email. Answer the questions.",
    questions: [
      read("When is Aziz going to visit Istanbul?", ["Next month", "Next week", "Tomorrow", "Next year"]),
      read("Where is he going to stay?", ["In Kemal's flat", "In a hotel", "In a hostel", "With Dilnoza"]),
      read("What is he going to do on Sunday?", ["Take a boat across the Bosphorus", "Visit the Blue Mosque", "Buy souvenirs", "Fly home"]),
      read("What is he going to buy?", ["Some Turkish tea for his mum", "A lot of souvenirs", "A new passport", "Nothing"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the email again. Are the sentences true or false?",
    questions: [
      tf("Aziz is going to fly from Tashkent.", true),
      tf("He's going to stay in a hotel.", false, "He isn't going to stay in a hotel — Kemal is going to lend him his flat."),
      tf("He wants to eat out with Dilnoza on Saturday evening.", true),
      tf("He's going to buy a lot of souvenirs.", false, "Only some Turkish tea."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Where are you going to stay?",
      "We're going to rent a flat.",
      "What are you going to do this summer?",
      "I'm not going to buy any souvenirs.",
      "Why don't we stay in a hostel?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Copy the rhythm.",
    questions: phrases([
      "What are you going to do this summer?",
      "I'm going to go to France.",
      "Are you going to go out on Friday night?",
      "Yes, I'm going to see a film.",
      "That's a good idea.",
    ]),
  },
];
