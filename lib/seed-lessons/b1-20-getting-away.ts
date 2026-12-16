/**
 * B1, 20-dars — «Getting away». Ta'til: chipta, turar joy, viza, sug'urta
 * (book a flight, accommodation, apply for a visa …), Yaponiyadagi manga-kafe.
 * Grammatika: something, anyone, everybody, nowhere va h.k.
 * Navigate B1, 7.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_20_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("✈️", "book a flight", "ˌbʊk ə ˈflaɪt|buk a flayt", "ibora", "Samolyot chiptasini band qilmoq", "Reserve a seat on a plane.", "I need to book a flight to Istanbul.", "Istanbulga chipta band qilishim kerak."),
      w("🏨", "accommodation", "əˌkɒməˈdeɪʃn|akomadeyshn", "ot", "Turar joy", "A place to stay, for example a hotel.", "What type of accommodation do you prefer?", "Qanday turar joyni afzal ko'rasiz?"),
      w("🛂", "apply for a visa", "əˌplaɪ fər ə ˈviːzə|aplay fara viiza", "ibora", "Vizaga hujjat topshirmoq", "Ask for permission to enter a country.", "You have to apply for a visa before you travel.", "Sayohatdan oldin vizaga hujjat topshirish kerak."),
      w("🛡️", "travel insurance", "ˈtrævl ɪnˌʃʊərəns|trevl inshuarans", "ot", "Sayohat sug'urtasi", "Protection if you are ill or lose things on a trip.", "We need to buy travel insurance before we go.", "Ketishdan oldin sayohat sug'urtasini olishimiz kerak."),
      w("💱", "foreign currency", "ˌfɒrən ˈkʌrənsi|foran karansi", "ot", "Chet el valyutasi", "The money of another country.", "Where can I get foreign currency?", "Chet el valyutasini qayerdan olsam bo'ladi?"),
      w("📕", "guidebook", "ˈɡaɪdbʊk|gaydbuk", "ot", "Yo'lboshchi kitob", "A book with information for tourists.", "Do you usually take a guidebook on holiday?", "Ta'tilga odatda yo'lboshchi kitob olasizmi?"),
      w("🚙", "hire a car", "ˌhaɪər ə ˈkɑː|haya a kaa", "ibora", "Mashina ijaraga olmoq", "Pay to use a car for a short time.", "How much does it cost to hire a car for a week?", "Bir haftaga mashina ijarasi qancha turadi?"),
      w("🗼", "go sightseeing", "ˌɡəʊ ˈsaɪtsiːɪŋ|gou saytsiing", "ibora", "Diqqatga sazovor joylarni tomosha qilmoq", "Visit famous places as a tourist.", "On the first day we want to go sightseeing.", "Birinchi kuni shaharni tomosha qilmoqchimiz."),
      w("🧲", "souvenir", "ˌsuːvəˈnɪə|suuvania", "ot", "Esdalik sovg'a", "Something you buy to remember a place.", "I always buy a souvenir for my mum.", "Onamga doim esdalik sovg'a olaman."),
      w("🏊", "lie by the pool", "ˌlaɪ baɪ ðə ˈpuːl|lay bay za puul", "ibora", "Basseyn bo'yida yotmoq", "Relax next to a swimming pool.", "I just want to lie by the pool and read.", "Shunchaki basseyn bo'yida yotib kitob o'qigim bor."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧭", "explore", "ɪkˈsplɔː|iksploo", "fe'l", "Kashf etmoq, aylanib ko'rmoq", "Travel around a place to learn about it.", "We hired bikes to explore the area.", "Atrofni aylanib ko'rish uchun velosiped oldik."),
      w("🎎", "culture", "ˈkʌltʃə|kalcha", "ot", "Madaniyat", "The way of life, art and ideas of a people.", "Comic books are a part of Japanese culture.", "Komikslar yapon madaniyatining bir qismi."),
      w("📍", "local", "ˈləʊkl|loukl", "sifat", "Mahalliy", "From the area where you are.", "You should try the local food.", "Mahalliy taomlarni tatib ko'rishingiz kerak."),
      w("🛏️", "hostel", "ˈhɒstl|hostl", "ot", "Hostel, yotoqxona", "A cheap place to stay, often with shared rooms.", "We stayed in a cheap hostel near the station.", "Vokzal yaqinidagi arzon hostelda turdik."),
      w("🍳", "self-catering", "ˌself ˈkeɪtərɪŋ|self keytaring", "sifat", "Ovqatni o'zi pishiradigan (turar joy)", "Where you cook your own meals.", "I prefer self-catering holidays because I love cooking.", "Pishirishni yaxshi ko'rganim uchun oshxonali joylarni afzal ko'raman."),
      w("⏰", "last-minute", "ˌlɑːst ˈmɪnɪt|laast minit", "sifat", "So'nggi daqiqadagi", "Done at the last possible time.", "We found a cheap last-minute holiday.", "So'nggi daqiqada arzon sayohat topdik."),
      w("🌃", "spend the night", "ˌspend ðə ˈnaɪt|spend za nayt", "ibora", "Tunamoq", "Sleep somewhere.", "It's a cheap place to spend the night.", "Bu tunash uchun arzon joy."),
      w("📚", "comic book", "ˈkɒmɪk bʊk|komik buk", "ot", "Komiks", "A magazine that tells a story in pictures.", "He's reading a Japanese comic book.", "U yaponcha komiks o'qiyapti."),
      w("🥤", "vending machine", "ˈvendɪŋ məˌʃiːn|vending mashiin", "ot", "Savdo avtomati", "A machine that sells food or drinks.", "I got a coffee from the vending machine.", "Savdo avtomatidan kofe oldim."),
      w("🔒", "private", "ˈpraɪvət|prayvat", "sifat", "Shaxsiy, alohida", "Only for one person or group.", "Each guest has a small private room.", "Har bir mehmonning kichik alohida xonasi bor."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("❔", "something", "ˈsʌmθɪŋ|samsing", "ot", "Nimadir", "A thing (we don't say which).", "I need something to eat.", "Menga biror yegulik kerak."),
      w("🧑", "somebody", "ˈsʌmbədi|sambadi", "ot", "Kimdir", "A person (we don't say who).", "Somebody called, but they didn't leave a name.", "Kimdir qo'ng'iroq qildi, lekin ismini aytmadi."),
      w("📌", "somewhere", "ˈsʌmweə|samwea", "ravish", "Qayergadir, biror joyda", "In or to a place (we don't say which).", "Let's go somewhere hot this year.", "Bu yil biror issiq joyga boraylik."),
      w("🫥", "anything", "ˈeniθɪŋ|enising", "ot", "Hech narsa; biror narsa", "Used in negatives and questions about things.", "I haven't seen anything like this before.", "Bunaqasini hech ko'rmaganman."),
      w("👤", "anyone", "ˈeniwʌn|eniwan", "ot", "Hech kim; biror kishi", "Used in negatives and questions about people.", "Does anyone speak English here?", "Bu yerda inglizcha biladigan bormi?"),
      w("👥", "everyone", "ˈevriwʌn|evriwan", "ot", "Hamma", "All the people.", "Everyone leaves their shoes outside.", "Hamma oyoq kiyimini tashqarida qoldiradi."),
      w("🌍", "everywhere", "ˈevriweə|evriwea", "ravish", "Hamma joyda", "In all places.", "I've looked everywhere for my keys.", "Kalitlarimni hamma joydan qidirdim."),
      w("💯", "everything", "ˈevriθɪŋ|evrising", "ot", "Hamma narsa", "All the things.", "It's a basic room, but it has everything you need.", "Xona oddiy, lekin kerakli hamma narsa bor."),
      w("🚷", "nobody", "ˈnəʊbədi|noubadi", "ot", "Hech kim", "No people.", "Nobody checked our tickets on the train.", "Poyezdda hech kim chiptamizni tekshirmadi."),
      w("🕳️", "nothing", "ˈnʌθɪŋ|nasing", "ot", "Hech narsa", "Not one thing.", "There's nothing to do in my village.", "Qishlog'imda qiladigan ish yo'q."),
    ],
  },
];

const DESERT = `THREE DAYS IN THE DESERT
We wanted to go somewhere different, somewhere without crowds. So last May four of us hired a car and drove to the Ustyurt plateau, near the old Aral Sea.
On the first night we slept in a yurt. There was nothing around us — no lights, no roads, nobody. «Is there anything to eat?» asked Jasur. Our guide, Murod, laughed. He had everything: bread, tea, melons and a huge pot of soup.
The next morning we explored the area. Someone in our group found a shell in the sand, many kilometres from the water. Murod told us that everyone in his family was once a fisherman. Now old ships lie in the desert, and tourists take photos of them.
Would I recommend it? If you want somewhere to lie by the pool, choose another place. There isn't anywhere to buy souvenirs, and the accommodation is basic. But the sky was full of stars. I've never seen anything like it.`;
const read = reading(DESERT);

export const B1_20_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("There's nobody at reception.", ["There's nobody at reception.", "There's somebody at reception.", "There isn't anybody at reception.", "There was nobody at reception."]),
      listen("Let's go somewhere nice.", ["Let's go somewhere nice.", "Let's go everywhere nice.", "Let's do something nice.", "Let's go somewhere now."]),
      listen("Everyone needs a visa.", ["Everyone needs a visa.", "Anyone needs a visa.", "Everyone needed a visa.", "No one needs a visa."]),
      listen("I didn't buy anything.", ["I didn't buy anything.", "I didn't find anything.", "I bought everything.", "I didn't buy everything."]),
      listen("We hired a car.", ["We hired a car.", "We hire a car.", "We had a car.", "We heard a car."]),
      listen("souvenir", ["souvenir", "seventy", "survey", "severe"]),
      listen("insurance", ["insurance", "entrance", "instance", "assistance"]),
      listen("foreign", ["foreign", "forest", "four", "forget"]),
    ],
  },
  {
    title: "Holiday phrases",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the nouns.",
    questions: pairs([
      ["apply for|a visa", "book|a flight", "hire|a car", "lie by|the pool"],
      ["read|a guidebook", "explore|the area", "try|the local food", "go|sightseeing"],
    ]),
  },
  {
    title: "Holiday words",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct answer.",
    questions: [
      say("What do you do before you travel?", ["buy travel insurance", "lie by the pool", "experience the local culture", "buy souvenirs"]),
      say("What do you do during your trip?", ["go sightseeing", "apply for a visa", "choose a country", "book your flight there"]),
      say("We didn't have a car, so we ___ one for three days.", ["hired", "applied", "explored", "packed"]),
      say("Before you go to Japan, you need to get some ___.", ["foreign currency", "souvenirs", "local people", "cultures"]),
      say("A hotel, a hostel and a holiday flat are types of ___.", ["accommodation", "culture", "flight", "guidebook"]),
      say("In a ___ flat, you cook your own food.", ["self-catering", "last-minute", "crowded", "foreign"]),
    ],
  },
  {
    title: "A night in a Manga café",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a travel journalist in Tokyo. Choose the correct answer.",
    questions: [
      hearing(track("7.4"))("What is a «Manga Kissa»?", ["A comic book café", "A Japanese hotel", "A bookshop", "A computer game"]),
      hearing(track("7.4"))("Why do people stay the night there?", ["It's cheaper than a hotel.", "It's quieter than a hotel.", "It's near the airport.", "There's free food."]),
      hearing(track("7.4"))("How do you pay?", ["By the hour", "Once a week", "For each book", "For the bed and breakfast"]),
      hearing(track("7.4"))("What are most people doing in the café?", ["Watching videos and playing games", "Reading", "Eating", "Sleeping"]),
      hearing(track("7.4"))("How can the journalist get food?", ["From a vending machine", "From a waiter", "From a shop outside", "From the kitchen"]),
      hearing(track("7.4"))("What is the journalist's room like?", ["Very small and basic", "Large and modern", "Dirty", "Like a five-star hotel"]),
    ],
  },
  {
    title: "Sentences from the podcast",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear six sentences. Choose the missing words.",
    questions: [
      gaps(track("7.5"), [
        ["Manga cafés are a good choice if you're looking for ___ cheap to spend the night.", "somewhere", "something", "anywhere"],
        ["Manga cafés are ___ in Japan.", "everywhere", "somewhere", "nowhere"],
        ["You have to try ___ once!", "everything", "something", "anything"],
        ["I haven't seen ___ like this before!", "anything", "nothing", "something"],
        ["Nobody's serving food – but if I need ___ to eat there are loads of vending machines.", "something", "anything", "nothing"],
        ["___ leaves their shoes outside the room.", "Everyone", "Someone", "No one"],
      ]),
    ],
  },
  {
    title: "Four sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear four sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-7.2"), [
        ["___ is wrong, but I don't know what.", "Something", "Someone", "Nothing"],
        ["I can't find my keys. I've looked ___.", "everywhere", "anywhere", "somewhere"],
        ["___ visited her while she was in hospital.", "No one", "Someone", "Everyone"],
        ["Has ___ called?", "anybody", "somebody", "everybody"],
      ]),
    ],
  },
  {
    title: "Three days in the desert",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the travel story. Choose the correct answer.",
    questions: [
      read("Why did the group choose this place?", ["They wanted to be away from crowds.", "It was cheap.", "They wanted to swim.", "A friend lived there."]),
      read("What was near the yurt on the first night?", ["Nothing", "A small town", "A road", "A river"]),
      read("What did Murod bring?", ["Food for everybody", "Only tea", "Fish", "Some maps"]),
      read("What did Murod's family do in the past?", ["They caught fish.", "They built ships.", "They sold melons.", "They worked with tourists."]),
      read("Who should choose another place?", ["People who want a pool and shops", "People who love nature", "People who like stars", "People who like photos"]),
    ],
  },
  {
    title: "some-, any-, every-, no-",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("I couldn't find ___ to stay. All the hotels were full.", ["anywhere", "nowhere", "somewhere", "everywhere"]),
      say("___ in Dublin was so friendly. I want to go back!", ["Everyone", "No one", "Anyone", "Everything"]),
      say("It's dark and there's ___ here. Let's go home.", ["nobody", "anybody", "anything", "everybody"]),
      say("Would you like ___ to drink?", ["something", "nothing", "somewhere", "someone"]),
      say("She didn't say ___. She was very quiet.", ["anything", "nothing", "something", "anywhere"]),
      say("Everybody ___ their shoes off at the door.", ["takes", "take", "are taking", "have taken"]),
      say("There's ___ to eat in the fridge. It's empty!", ["nothing", "anything", "everything", "nobody"]),
      say("A receptionist is ___ who meets you when you arrive.", ["someone", "something", "anything", "somewhere"]),
    ],
  },
  {
    title: "Write one word",
    skill: "Grammar",
    kind: "type",
    instructions: "Write a word with some-, any-, every- or no-.",
    questions: written([
      ["I know ___ who can help you. Her name's Dilnoza.", "someone|somebody"],
      ["He's looked ___ for his passport: in the car, in the bag, at home …", "everywhere"],
      ["We don't have ___ to do today. Let's go out!", "anything"],
      ["___ came to the meeting. The room was empty.", "Nobody|No one"],
      ["Let's go ___ quiet. It's too noisy here.", "somewhere"],
      ["The hotel burned down, and they lost ___ — clothes, money, passports.", "everything"],
      ["Is there ___ at home? I can't see any lights.", "anyone|anybody"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I didn't see *nobody in the hotel.", "didn't + anybody."),
      mistake("Everyone *have a guidebook.", "Everyone has."),
      mistake("Let's go *something hot for our holiday.", "A place: somewhere."),
      mistake("You need to apply *to a visa.", "apply for a visa."),
      mistake("We want to go *sightsee in Rome.", "go sightseeing."),
      mistake("Is there *somewhere who speaks Russian here?", "A person: someone / anyone."),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Tap the stressed syllable.",
    questions: stress([
      ["a|cco|mmo|da|tion", 3],
      ["sou|ve|nir", 2],
      ["in|su|rance", 1],
      ["cu|rren|cy", 0],
      ["cul|ture", 0],
      ["fo|reign", 0],
      ["a|pply", 1],
      ["re|view", 1],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Is there anywhere to buy a sandwich?",
      "Nobody in my family cycles to work.",
      "I have never seen anything like this.",
      "We are looking for somewhere cheap to stay.",
      "You have to apply for a visa.",
      "Everything in this market is cheap.",
    ]),
  },
  {
    title: "Holiday plans",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What do you like doing on holiday?", ["I love exploring and trying the local food.", "I like to holiday.", "Something is nice.", "I did it."]),
      say("Are you going anywhere this summer?", ["Yes, somewhere near the sea, I hope.", "Yes, anything.", "No, I'm going nowhere place.", "I'm going everyone."]),
      say("Do you book your holidays in advance?", ["No, I'm a last-minute person!", "Yes, I read a book.", "In advance is early.", "I book you."]),
      say("Did you buy anything at the market?", ["Yes, some souvenirs for my family.", "No, I bought anything.", "Yes, somewhere.", "Nobody."]),
      say("Is there anyone at reception?", ["No, there's nobody there.", "No, there isn't nobody.", "Yes, something.", "It's everywhere."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I haven't seen anything like this before.",
      "We're looking for somewhere to stay.",
      "Everyone leaves their shoes outside.",
      "Do I need to apply for a visa?",
      "Has anybody called?",
      "There's nothing to do here.",
    ]),
  },
];
