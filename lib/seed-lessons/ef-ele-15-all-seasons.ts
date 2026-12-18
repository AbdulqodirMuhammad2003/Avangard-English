/**
 * EF-ELE (English File Elementary), 15-dars — «A city for all seasons» +
 * Practical English 3 «In a clothes shop».
 * Ob-havo va fasllar (sunny, windy, foggy …), kiyimlar (jacket, trousers …),
 * kechirim so'rash va kiyim sotib olish iboralari.
 * Grammatika: Present Simple yoki Present Continuous?
 * English File 4th ed. Elementary, 5C va PE3 asosida: tinglash mashqlarida
 * kitob treklari (yopiq ombordan), Practical English videolari — YouTube
 * havolalari. Mashq matnlari o'zimizniki.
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
  stress,
  trueFalse,
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:englishfile-ele/audio/${n}.mp3`;
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const EF_ELE_15_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("☀️", "sunny", "ˈsʌni|sani", "sifat", "Quyoshli", "With a lot of sun.", "It's a sunny day. Let's go to the park.", "Quyoshli kun. Bog'ga boraylik."),
      w("☁️", "cloudy", "ˈklaʊdi|klaudi", "sifat", "Bulutli", "With a lot of clouds in the sky.", "It's often cloudy in London.", "Londonda ko'pincha bulutli bo'ladi."),
      w("🌧️", "raining", "ˈreɪnɪŋ|reyning", "fe'l", "Yomg'ir yog'yapti", "Water is falling from the sky now.", "Take an umbrella. It's raining.", "Soyabon ol. Yomg'ir yog'yapti."),
      w("🌨️", "snowing", "ˈsnəʊɪŋ|snouing", "fe'l", "Qor yog'yapti", "Snow is falling from the sky now.", "Look! It's snowing!", "Qara! Qor yog'yapti!"),
      w("💨", "windy", "ˈwɪndi|windi", "sifat", "Shamolli", "With a lot of wind.", "It's very windy today.", "Bugun juda shamolli."),
      w("🌫️", "foggy", "ˈfɒɡi|fogi", "sifat", "Tumanli", "With fog — you can't see very far.", "London is hardly ever foggy today.", "Hozir Londonda deyarli hech qachon tuman bo'lmaydi."),
      w("🥵", "hot", "hɒt|hot", "sifat", "Issiq", "With a very high temperature.", "In July it's very hot in Tashkent.", "Iyulda Toshkentda juda issiq."),
      w("🙂", "warm", "wɔːm|woom", "sifat", "Iliq", "Quite hot, nice.", "It's warm in May.", "May oyida havo iliq."),
      w("🧥", "cold", "kəʊld|kould", "sifat", "Sovuq", "With a low temperature.", "It's cold in winter.", "Qishda sovuq bo'ladi."),
      w("🥶", "freezing", "ˈfriːzɪŋ|friizing", "sifat", "Qahraton sovuq", "Very, very cold.", "It's freezing! Close the window.", "Juda sovuq! Derazani yop."),
      w("🌡️", "temperature", "ˈtemprətʃə|tempracha", "ot", "Harorat", "How hot or cold it is, in degrees.", "The temperature in summer is about 22 degrees.", "Yozda harorat taxminan 22 daraja."),
      w("🌦️", "What's the weather like", "ˌwɒts ðə ˈweðə laɪk|wots za weza layk", "ibora", "Havo qanaqa?", "Ask about the weather.", "What's the weather like in your town today?", "Bugun shahringizda havo qanaqa?"),
      w("🌸", "spring", "sprɪŋ|spring", "ot", "Bahor", "The season after winter.", "In spring the weather changes a lot.", "Bahorda havo ko'p o'zgaradi."),
      w("🏖️", "summer", "ˈsʌmə|sama", "ot", "Yoz", "The hottest season.", "We go to the mountains in summer.", "Yozda tog'ga boramiz."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🍂", "autumn", "ˈɔːtəm|ootam", "ot", "Kuz", "The season after summer.", "The trees are beautiful in autumn.", "Kuzda daraxtlar chiroyli."),
      w("❄️", "winter", "ˈwɪntə|winta", "ot", "Qish", "The coldest season.", "It hardly ever snows in winter here.", "Bu yerda qishda deyarli qor yog'maydi."),
      w("🕶️", "sunglasses", "ˈsʌnɡlɑːsɪz|sanglaasiz", "ot", "Quyosh ko'zoynagi", "Dark glasses for sunny days.", "Take your sunglasses and an umbrella!", "Ko'zoynagingni va soyabonni ol!"),
      w("☂️", "umbrella", "ʌmˈbrelə|ambrela", "ot", "Soyabon", "You hold it over your head when it rains.", "I always take an umbrella in London.", "Londonda doim soyabon olaman."),
      w("🌳", "atmosphere", "ˈætməsfɪə|etmasfia", "ot", "Muhit, kayfiyat", "The feeling of a place or event.", "The marathon has a fantastic atmosphere.", "Marafonda ajoyib muhit bo'ladi."),
      w("🧥", "jacket", "ˈdʒækɪt|jekit", "ot", "Kurtka, kostyum", "A short coat.", "Take a jacket. It's cold in the evening.", "Kurtka ol. Kechqurun sovuq bo'ladi."),
      w("👖", "jeans", "dʒiːnz|jiinz", "ot", "Jinsi shim", "Blue trousers made of strong cotton.", "I usually wear jeans at the weekend.", "Dam olish kunlari odatda jinsi kiyaman."),
      w("👔", "shirt", "ʃɜːt|shoot", "ot", "Ko'ylak (erkaklar)", "Clothes with buttons for the top of the body.", "Rob needs a new shirt.", "Robga yangi ko'ylak kerak."),
      w("👕", "T-shirt", "ˈtiː ʃɜːt|tii shoot", "ot", "Futbolka", "A shirt with short sleeves and no buttons.", "It's hot. I'm wearing a T-shirt.", "Issiq. Men futbolka kiyganman."),
      w("👗", "skirt", "skɜːt|skoot", "ot", "Yubka", "Clothes for women that hang from the waist.", "She's wearing a black skirt.", "U qora yubka kiygan."),
      w("👞", "shoes", "ʃuːz|shuuz", "ot", "Tufli, poyabzal", "You wear them on your feet.", "These shoes are very comfortable.", "Bu tuflilar juda qulay."),
      w("🧶", "sweater", "ˈswetə|sweta", "ot", "Sviter", "Warm clothes for the top of the body.", "It's cold. Put on a sweater.", "Sovuq. Sviter kiy."),
      w("👖", "trousers", "ˈtraʊzəz|trauzaz", "ot", "Shim", "Clothes for your legs.", "These trousers are too long.", "Bu shim juda uzun."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🙏", "I'm so sorry", "aɪm ˌsəʊ ˈsɒri|aym sou sori", "ibora", "Juda uzr", "Say this when you do something bad.", "Oh no, your shirt! I'm so sorry!", "Voy, ko'ylagingiz! Juda uzr!"),
      w("👌", "Don't worry", "ˌdəʊnt ˈwʌri|dount wari", "ibora", "Xavotir olmang", "Say this to make somebody feel better.", "Don't worry. It's only coffee.", "Xavotir olmang. Bu shunchaki qahva."),
      w("😊", "No problem", "ˌnəʊ ˈprɒbləm|nou problam", "ibora", "Hech gap emas", "It's OK.", "Sorry I'm late. — No problem.", "Kechikkanim uchun uzr. — Hech gap emas."),
      w("🛍️", "Can I help you", "kən aɪ ˈhelp juː|kan ay help yuu", "ibora", "Yordam bera olamanmi?", "What a shop assistant says to a customer.", "Can I help you? — Yes, what size is this shirt?", "Yordam bera olamanmi? — Ha, bu ko'ylak qaysi o'lchamda?"),
      w("📏", "size", "saɪz|sayz", "ot", "O'lcham", "How big clothes or shoes are: S, M, L, XL.", "What size do you need?", "Sizga qaysi o'lcham kerak?"),
      w("🅼", "medium", "ˈmiːdiəm|miidiam", "sifat", "O'rtacha (o'lcham)", "Not small and not large (M).", "This is a small. I need a medium.", "Bu kichik. Menga o'rtachasi kerak."),
      w("🚪", "changing rooms", "ˈtʃeɪndʒɪŋ ruːmz|cheynjing ruumz", "ot", "Kiyim almashtirish xonasi", "Small rooms in a shop where you try on clothes.", "The changing rooms are over there.", "Kiyim almashtirish xonalari ana u yerda."),
      w("🪞", "try it on", "ˌtraɪ ɪt ˈɒn|tray it on", "ibora", "Kiyib ko'rmoq", "Put clothes on to see if they are OK.", "Can I try it on?", "Kiyib ko'rsam bo'ladimi?"),
      w("💷", "How much is it", "ˌhaʊ ˈmʌtʃ ɪz ɪt|hau mach iz it", "ibora", "Qancha turadi?", "Ask the price.", "It's fine. How much is it?", "Yaxshi. Qancha turadi?"),
      w("👉", "over there", "ˌəʊvə ˈðeə|ouva zea", "ibora", "Ana u yerda", "In that place, not near you.", "There's a clothes shop over there.", "Ana u yerda kiyim do'koni bor."),
      w("🧊", "It's so cool", "ɪts ˌsəʊ ˈkuːl|its sou kuul", "ibora", "Zo'r-ku!", "Say this when you really like something.", "Look at this city — it's so cool!", "Bu shaharni qara — zo'r-ku!"),
      w("⏸️", "Wait a minute", "ˌweɪt ə ˈmɪnɪt|weyt a minit", "ibora", "Bir daqiqa", "Say this when you need a short time.", "Wait a minute. I can't find my phone.", "Bir daqiqa. Telefonimni topolmayapman."),
    ],
  },
];

const POSTS = `HOLIDAY POSTS
Kamola, Monday 9.15 a.m.
Hi from Samarkand! I usually go to the sea in summer, but this year I'm visiting my aunt. It's very hot — 38 degrees! I'm wearing a T-shirt and sunglasses, and I'm drinking a lot of water.
Jasur, Monday 9.40 a.m.
Lucky you! I'm in Moscow for work. It usually snows here in winter, but today it isn't snowing — it's raining. I'm sitting in a café and waiting for my colleague.
Nodira, Monday 10.05 a.m.
I'm at home in Tashkent. I don't usually work on Mondays, but today I'm working at home. It's a beautiful spring day — the sun's shining!`;
const read = reading(POSTS);
const tf = trueFalse(POSTS);

export const EF_ELE_15_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Look! It's snowing!", ["Look! It's snowing!", "Look! It snows!", "Look! It's raining!", "Look! It's sunny!"]),
      listen("It doesn't often snow here.", ["It doesn't often snow here.", "It isn't snowing here.", "It often snows here.", "It doesn't often rain here."]),
      listen("What's the weather like today?", ["What's the weather like today?", "What's the weather like in winter?", "Do you like the weather today?", "What's the temperature today?"]),
      listen("What size is this shirt?", ["What size is this shirt?", "What size is that shirt?", "How much is this shirt?", "What size are these shirts?"]),
      listen("I'm really sorry. — That's OK.", ["I'm really sorry. — That's OK.", "I'm so sorry. — Don't worry.", "I'm really sorry. — No problem.", "I'm sorry. — That's OK."]),
    ],
  },
  {
    title: "The weather in London",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a travel guide talking about the weather in London. Answer the questions.",
    questions: [
      hearing(track("5.19"))("What's the best thing about the weather in London?", ["It's never extreme.", "It's always sunny.", "It never rains.", "It's often very hot."]),
      hearing(track("5.19"))("What's the temperature in summer?", ["About 22 degrees", "About 32 degrees", "About 12 degrees", "Between 0 and 10 degrees"]),
      hearing(track("5.19"))("What's the temperature in winter?", ["Between 0 and 10 degrees", "About 22 degrees", "Below 0 degrees", "About 15 degrees"]),
      hearing(track("5.19"))("Does it often snow in winter?", ["No, it hardly ever snows.", "Yes, it often snows.", "Yes, every day.", "It snows in spring."]),
      hearing(track("5.19"))("What's the weather like in spring and autumn?", ["Very changeable", "Always sunny", "Always cold", "Always foggy"]),
      hearing(track("5.19"))("What does the guide tell tourists to take?", ["Their sunglasses and their umbrellas", "A warm jacket", "Their umbrellas only", "A map and a phone"]),
      hearing(track("5.19"))("Why was London foggy in the past?", ["Because the air was really dirty", "Because it rained a lot", "Because it was very cold", "Because of the river"]),
    ],
  },
  {
    title: "Present simple or continuous?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Look! It ___.", ["'s snowing", "snows", "snowing", "is snow"]),
      say("It ___ here in Valencia.", ["never snows", "is never snowing", "never snowing", "doesn't never snow"]),
      say("___ it often rain there in March?", ["Does", "Is", "Do", "Are"]),
      say("I ___ home now, and the sun's shining.", ["'m walking", "walk", "walks", "walking"]),
      say("I usually ___ jeans, but today I'm wearing a suit.", ["wear", "'m wearing", "wearing", "wears"]),
      say("What ___ now? — I'm reading.", ["are you doing", "do you do", "you are doing", "do you doing"]),
      say("What ___? — I'm a teacher.", ["do you do", "are you doing", "you do", "are you do"]),
      say("We're in Mexico, but it ___!", ["'s raining", "rains", "raining", "rain"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Look! It *rains.", "Happening now → It's raining."),
      mistake("I *'m going to work by bus every day.", "Every day → present simple: I go."),
      mistake("*Is it often snow in winter?", "Routine question → Does it often snow?"),
      mistake("Be quiet! The baby *sleeps.", "Now → is sleeping."),
      mistake("She *doesn't wearing a jacket today.", "Now → She isn't wearing."),
      mistake("What *are you do? — I'm a doctor.", "Job → What do you do?"),
    ],
  },
  {
    title: "Weather and seasons",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to their meanings.",
    questions: pairs([
      ["foggy|You can't see very far.", "windy|There's a lot of wind.", "freezing|It's very, very cold.", "warm|It's quite hot and nice."],
      ["spring|after winter", "summer|after spring", "autumn|after summer", "winter|after autumn"],
    ]),
  },
  {
    title: "Places in London",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Listen. Which syllable is stressed?",
    questions: stress([
      ["Buck|ing|ham", 0],
      ["Wem|bley", 0],
      ["Lon|don", 0],
      ["Pic|ca|dil|ly", 2],
      ["Par|lia|ment", 0],
      ["Tra|fal|gar", 1],
      ["Ca|the|dral", 1],
      ["West|min|ster", 1],
    ]),
  },
  {
    title: "Clothes",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch the video and listen to the clothes words.",
    questions: [
      hearing(yt("QBa0UARLcJE"))("Which word is NOT in the video?", ["a coat", "a jacket", "jeans", "a skirt"]),
      hearing(yt("QBa0UARLcJE"))("Which word is NOT in the video?", ["a dress", "trousers", "shoes", "a sweater"]),
    ],
  },
  {
    title: "Meeting in the street",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch Jenny and Rob. Answer the questions.",
    questions: [
      hearing(yt("e8pldjJ_puk"))("When is Rob's interview?", ["In twenty minutes", "In two hours", "At half past nine", "Tomorrow"]),
      hearing(yt("e8pldjJ_puk"))("Who is Rob interviewing?", ["A theatre director", "An actor", "A singer", "A shop assistant"]),
      hearing(yt("e8pldjJ_puk"))("What time is Jenny's meeting with Daniel?", ["Half past nine", "Half past ten", "Nine o'clock", "Twelve o'clock"]),
      hearing(yt("e8pldjJ_puk"))("What problem does Rob have?", ["There's coffee on his shirt.", "He's late.", "He can't find his phone.", "He doesn't have money."]),
      hearing(yt("e8pldjJ_puk"))("What does Rob need to buy?", ["A new shirt", "A new jacket", "A coffee", "A phone"]),
    ],
  },
  {
    title: "Buying a shirt",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch Rob buying a shirt. Answer the questions.",
    questions: [
      hearing(yt("YpeS4a9hYco"))("What size is the first shirt?", ["Small", "Medium", "Large", "Extra large"]),
      hearing(yt("YpeS4a9hYco"))("What size does Rob need?", ["Medium", "Small", "Large", "Extra large"]),
      hearing(yt("YpeS4a9hYco"))("Where are the changing rooms?", ["Over there", "Upstairs", "Next to the door", "Downstairs"]),
      hearing(yt("YpeS4a9hYco"))("How much is the shirt?", ["£44.99", "£14.99", "£49.99", "£44.90"]),
    ],
  },
  {
    title: "Jenny's on the phone",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch Jenny on the phone. Answer the questions.",
    questions: [
      hearing(yt("Hg_y-edUqOY"))("Who is Jenny talking to?", ["Eddie", "Rob", "Daniel", "Karen"]),
      hearing(yt("Hg_y-edUqOY"))("What does Jenny say about London?", ["She loves it.", "She doesn't like it.", "It's very cold.", "It's very expensive."]),
      hearing(yt("Hg_y-edUqOY"))("What does she say about the people in the office?", ["They're nice and polite.", "They're very noisy.", "They don't talk to her.", "They're very busy."]),
      hearing(yt("Hg_y-edUqOY"))("Where is Jenny standing?", ["Outside a men's clothing store", "In the office", "In a café", "In her hotel"]),
      hearing(yt("Hg_y-edUqOY"))("Does Jenny like Rob's new shirt?", ["No, she doesn't.", "Yes, she loves it.", "Yes, it's so cool.", "She doesn't see it."]),
    ],
  },
  {
    title: "In a clothes shop",
    skill: "Speaking",
    kind: "listengap",
    instructions: "Listen to the conversation in the shop. Choose the missing word.",
    questions: [
      gaps(track("5.25"), [
        ["Can I ___ you?", "help", "see", "ask"],
        ["Yes, what ___ is this shirt?", "size", "colour", "price"],
        ["Let's see. It's a ___.", "small", "medium", "large"],
        ["What size do you ___?", "need", "want", "have"],
        ["This is a ___.", "medium", "small", "large"],
        ["Thanks. Where can I ___ it on?", "try", "put", "take"],
        ["The changing ___ are over there.", "rooms", "places", "doors"],
        ["It's fine. How ___ is it?", "much", "many", "big"],
      ]),
    ],
  },
  {
    title: "Holiday posts",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the posts. Answer the questions.",
    questions: [
      read("Where is Kamola now?", ["In Samarkand", "At the sea", "In Moscow", "In Tashkent"]),
      read("What's the weather like in Moscow today?", ["It's raining.", "It's snowing.", "It's sunny.", "It's very hot."]),
      read("What's Jasur doing?", ["Sitting in a café", "Walking in the snow", "Working at home", "Drinking water"]),
      read("Why is Nodira at home?", ["She's working at home today.", "She's ill.", "It's raining.", "She's on holiday."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the posts again. Are the sentences true or false?",
    questions: [
      tf("Kamola usually goes to the sea in summer.", true),
      tf("It's cold in Samarkand.", false, "It's very hot — 38 degrees."),
      tf("It's snowing in Moscow today.", false, "It isn't snowing — it's raining."),
      tf("Nodira usually works on Mondays.", false, "She doesn't usually work on Mondays."),
      tf("It's spring in Tashkent.", true),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the present simple or present continuous.",
    questions: written([
      ["Listen! Somebody ___ (sing).", "is singing"],
      ["It ___ (not snow) very often here.", "doesn't snow"],
      ["I ___ (wear) a sweater today because it's cold.", "'m wearing"],
      ["She ___ (work) in a bank.", "works"],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What's the weather like today?",
      "It hardly ever snows here.",
      "Can I try it on?",
      "The changing rooms are over there.",
      "I'm wearing a jacket today.",
    ]),
  },
  {
    title: "Say it",
    skill: "Speaking",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Copy the rhythm.",
    questions: phrases([
      "Yes, what size is this shirt?",
      "A medium.",
      "Thanks. Where can I try it on?",
      "It's fine. How much is it?",
      "I'm so sorry. — Don't worry.",
    ]),
  },
];
