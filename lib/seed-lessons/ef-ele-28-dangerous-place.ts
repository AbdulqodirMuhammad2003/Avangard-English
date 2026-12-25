/**
 * EF-ELE (English File Elementary), 28-dars — «The most dangerous place…».
 * Shahardagi joylar va binolar (bridge, castle, cathedral, square …), transport,
 * undosh guruhlarini talaffuz qilish.
 * Grammatika: superlative adjectives (the oldest, the biggest, the most dangerous, the best).
 * English File 4th ed. Elementary, 10A asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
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

export const EF_ELE_28_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🌉", "bridge", "brɪdʒ|brij", "ot", "Ko'prik", "It goes over a river or a road.", "The Brooklyn Bridge connects Manhattan and Brooklyn.", "Bruklin ko'prigi Manxetten va Bruklinni bog'laydi."),
      w("🏰", "castle", "ˈkɑːsl|kaasl", "ot", "Qal'a", "A big old building with strong walls, where kings lived.", "Windsor Castle is the Royal Family's weekend home.", "Vindzor qal'asi qirollik oilasining dam olish kunlari uyi."),
      w("🖼️", "gallery", "ˈɡæləri|gelari", "ot", "Galereya", "A building where you can see paintings.", "The National Gallery is London's most famous art museum.", "Milliy galereya — Londonning eng mashhur san'at muzeyi."),
      w("🌳", "park", "pɑːk|paak", "ot", "Bog', park", "A big green space in a town.", "Central Park is a green space in the middle of New York.", "Markaziy park — Nyu-York o'rtasidagi yashil hudud."),
      w("⛲", "square", "skweə|skwea", "ot", "Maydon", "An open place in a town with buildings round it.", "Times Square is the centre of New York's theatre district.", "Tayms-skver — Nyu-York teatr tumanining markazi."),
      w("⛪", "cathedral", "kəˈθiːdrəl|kasiidral", "ot", "Kafedral sobor", "A very big, important church.", "The tallest cathedral in the world is in Ulm, in Germany.", "Dunyodagi eng baland sobor Germaniyaning Ulm shahrida."),
      w("🕌", "mosque", "mɒsk|mosk", "ot", "Masjid", "A building where Muslims pray.", "There's a beautiful old mosque in the centre of Bukhara.", "Buxoro markazida go'zal qadimiy masjid bor."),
      w("🏛️", "museum", "mjuˈziːəm|myuziiam", "ot", "Muzey", "A building with old or interesting things to see.", "What's the most interesting museum in your city?", "Shahringizdagi eng qiziqarli muzey qaysi?"),
      w("🏢", "town hall", "ˌtaʊn ˈhɔːl|taun hool", "ot", "Shahar hokimiyati", "The building where the town government works.", "The town hall is opposite the park.", "Shahar hokimiyati bog' qarshisida."),
      w("🚉", "railway station", "ˈreɪlweɪ ˌsteɪʃn|reylwey steyshn", "ot", "Temir yo'l vokzali", "Where you get on and off trains.", "The biggest railway station in the world is Grand Central Terminal.", "Dunyodagi eng katta vokzal — Grand Central Terminal."),
      w("🏞️", "river", "ˈrɪvə|riva", "ot", "Daryo", "Water that goes across the land to the sea.", "The longest river in the world is the Nile.", "Dunyodagi eng uzun daryo — Nil."),
      w("🛍️", "shopping street", "ˈʃɒpɪŋ ˌstriːt|shoping striit", "ot", "Savdo ko'chasi", "A street with a lot of shops.", "Oxford Street is the busiest shopping street in Europe.", "Oksford-strit — Yevropadagi eng gavjum savdo ko'chasi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🏚️", "the oldest", "ði ˈəʊldɪst|zi ouldist", "sifat", "Eng qadimiy, eng keksa", "Superlative of old.", "What's the oldest building in your town? — I'm not sure. Probably the cathedral.", "Shahringizdagi eng qadimiy bino qaysi? — Bilmadim. Ehtimol, sobor."),
      w("🗼", "the tallest", "ðə ˈtɔːlɪst|za toolist", "sifat", "Eng baland", "Superlative of tall.", "Which is the tallest building in Tashkent?", "Toshkentdagi eng baland bino qaysi?"),
      w("📏", "the longest", "ðə ˈlɒŋɡɪst|za longist", "sifat", "Eng uzun", "Superlative of long.", "The Nile is the longest river in the world.", "Nil dunyodagi eng uzun daryo."),
      w("🐘", "the biggest", "ðə ˈbɪɡɪst|za bigist", "sifat", "Eng katta", "Superlative of big.", "Russia is the biggest country in the world.", "Rossiya dunyodagi eng katta mamlakat."),
      w("🚦", "the busiest", "ðə ˈbɪziɪst|za biziist", "sifat", "Eng gavjum", "Superlative of busy.", "This is the busiest street in the city.", "Bu shahardagi eng gavjum ko'cha."),
      w("⚠️", "the most dangerous", "ðə ˌməʊst ˈdeɪndʒərəs|za moust deynjaras", "sifat", "Eng xavfli", "Superlative of dangerous.", "Ho Chi Minh City is the most dangerous place in the world to cross the road.", "Xoshimin — yo'lni kesib o'tish uchun dunyodagi eng xavfli joy."),
      w("🌸", "the most beautiful", "ðə ˌməʊst ˈbjuːtɪfl|za moust byuutifl", "sifat", "Eng go'zal", "Superlative of beautiful.", "What's the most beautiful square in your city?", "Shahringizdagi eng go'zal maydon qaysi?"),
      w("🥇", "the best", "ðə ˈbest|za best", "sifat", "Eng yaxshi", "Superlative of good.", "This is the best restaurant in town.", "Bu shahardagi eng yaxshi restoran."),
      w("💀", "the worst", "ðə ˈwɜːst|za woost", "sifat", "Eng yomon", "Superlative of bad.", "The traffic is the worst at eight in the morning.", "Tirbandlik ertalab soat sakkizda eng yomon bo'ladi."),
      w("🛡️", "the safest", "ðə ˈseɪfɪst|za seyfist", "sifat", "Eng xavfsiz", "Superlative of safe.", "Crossing with a local person is the safest way.", "Mahalliy odam bilan o'tish — eng xavfsiz yo'l."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🚸", "cross the road", "ˌkrɒs ðə ˈrəʊd|kros za roud", "ibora", "Yo'lni kesib o'tmoq", "Go from one side of the road to the other.", "Look left and right before you cross the road.", "Yo'lni kesib o'tishdan oldin chap va o'ngga qara."),
      w("🚗", "traffic", "ˈtræfɪk|trefik", "ot", "Yo'l harakati, tirbandlik", "All the cars, buses, etc. on the road.", "There's never a gap in the traffic.", "Mashinalar oqimida hech qachon bo'shliq bo'lmaydi."),
      w("🛵", "motorbike", "ˈməʊtəbaɪk|moutabayk", "ot", "Mototsikl", "A bike with an engine.", "In Vietnam, the motorbike is the most popular form of transport.", "Vyetnamda mototsikl eng ommabop transport turi."),
      w("🛴", "scooter", "ˈskuːtə|skuuta", "ot", "Skuter", "A small motorbike.", "She goes to work by scooter.", "U ishga skuterda boradi."),
      w("🚚", "lorry", "ˈlɒri|lori", "ot", "Yuk mashinasi", "A big vehicle that carries things (US: truck).", "Don't walk in front of a lorry.", "Yuk mashinasining oldidan yurma."),
      w("🦓", "zebra crossing", "ˌzebrə ˈkrɒsɪŋ|zebra krosing", "ot", "Piyodalar o'tish joyi", "Black and white lines where people cross the road.", "Do cars always stop at a zebra crossing?", "Mashinalar piyodalar o'tish joyida doim to'xtaydimi?"),
      w("👮", "policeman", "pəˈliːsmən|paliisman", "ot", "Politsiyachi", "A man who works for the police.", "Find a policeman — he can help you cross.", "Politsiyachi top — u o'tishingga yordam beradi."),
      w("🚶", "keep walking", "ˌkiːp ˈwɔːkɪŋ|kiip wooking", "ibora", "Yurishda davom etmoq", "Don't stop, continue to walk.", "Don't stop, keep walking!", "To'xtama, yuraver!"),
      w("🧭", "get around", "ˌɡet əˈraʊnd|get araund", "ibora", "(Shaharda) qatnamoq", "Travel from place to place.", "How do you normally get around? — By metro.", "Odatda qanday qatnaysan? — Metroda."),
      w("📸", "tourist sight", "ˈtʊərɪst ˌsaɪt|tuarist sayt", "ot", "Diqqatga sazovor joy", "A famous place that tourists visit.", "The Registan is the most famous tourist sight in Samarkand.", "Registon — Samarqanddagi eng mashhur diqqatga sazovor joy."),
      w("🌆", "in the world", "ɪn ðə ˈwɜːld|in za woold", "ibora", "Dunyoda", "On the whole planet.", "It's the tallest building in the world.", "Bu dunyodagi eng baland bino."),
    ],
  },
];

const ADVERT = `COME TO SAMARKAND!
Samarkand isn't the biggest city in Uzbekistan — Tashkent is bigger — but it's one of the oldest cities in the world. People lived here more than 2,700 years ago.
The most famous tourist sight is the Registan, a square with three beautiful old madrasas. Many people say it's the most beautiful square in Central Asia. Near the Registan is the Bibi-Khanym Mosque — when it was new, it was one of the biggest mosques in the world.
For the best bread in Uzbekistan, go to the Siyob Bazaar. Samarkand non is famous, and it's also the heaviest bread you can buy!
The best time to visit is spring or autumn. July and August are the hottest months, and it's very difficult to walk around in the afternoon.`;
const read = reading(ADVERT);
const tf = trueFalse(ADVERT);

export const EF_ELE_28_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("What's the oldest building in your town? — I'm not sure. Probably the cathedral.", ["What's the oldest building in your town? — I'm not sure. Probably the cathedral.", "What's the oldest building in your town? — I'm sure. It's the cathedral.", "What's the tallest building in your town? — I'm not sure. Probably the cathedral.", "Which is the oldest building in your city? — Probably the castle."]),
      listen("The longest river in the world is the Nile.", ["The longest river in the world is the Nile.", "The longer river in the world is the Nile.", "The biggest river in the world is the Nile.", "The longest river in Africa is the Nile."]),
      listen("What's the most beautiful square?", ["What's the most beautiful square?", "What's the more beautiful square?", "What's the most beautiful street?", "Where's the most beautiful square?"]),
      listen("Don't stop, keep walking!", ["Don't stop, keep walking!", "Don't walk, keep stopping!", "Stop, don't keep walking!", "Don't stop, keep talking!"]),
      listen("This is the best restaurant in town.", ["This is the best restaurant in town.", "This is the better restaurant in town.", "This is the best restaurant in the world.", "This is a good restaurant in town."]),
    ],
  },
  {
    title: "Famous tourist sights",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen and choose the missing word.",
    questions: [
      gaps(track("10.1"), [
        ["The Brooklyn ___ connects Manhattan and Brooklyn.", "Bridge", "Street", "Park"],
        ["Downing ___ is where the British Prime Minister lives.", "Street", "Square", "Castle"],
        ["Windsor ___ is the Royal Family's weekend home and the largest inhabited castle in the world.", "Castle", "Gallery", "Bridge"],
        ["Central ___ is a green space in the middle of New York.", "Park", "Square", "Street"],
        ["The National ___ is London's most famous art museum.", "Gallery", "Castle", "Park"],
        ["Times ___ is the centre of New York's theatre district.", "Square", "Street", "Bridge"],
      ]),
    ],
  },
  {
    title: "The biggest, the oldest…",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen and choose the missing superlative.",
    questions: [
      gaps(track("10.3"), [
        ["The ___ shopping street in Europe is Oxford Street.", "busiest", "biggest", "oldest"],
        ["The ___ railway station in the world is Grand Central Terminal.", "biggest", "busiest", "tallest"],
        ["The ___ bridge in Europe is the Ponte Fabricio.", "oldest", "longest", "biggest"],
        ["The ___ river in the world is the Nile.", "longest", "biggest", "oldest"],
        ["The ___ place in the world to cross the road is Ho Chi Minh City.", "most dangerous", "busiest", "biggest"],
        ["The ___ cathedral in the world is Ulm Münster.", "tallest", "oldest", "biggest"],
      ]),
    ],
  },
  {
    title: "Places in a town",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the places to what you do there.",
    questions: pairs([
      ["gallery|look at paintings", "railway station|get a train", "mosque|pray", "shopping street|buy clothes"],
      ["bridge|go over a river", "park|walk on the grass", "town hall|talk to the town government", "zebra crossing|cross the road"],
    ]),
  },
  {
    title: "Adjective, comparative, superlative",
    skill: "Grammar",
    kind: "match",
    instructions: "Match the adjectives to their superlatives.",
    questions: pairs([
      ["old|the oldest", "big|the biggest", "busy|the busiest", "good|the best"],
      ["bad|the worst", "dangerous|the most dangerous", "long|the longest", "safe|the safest"],
    ]),
  },
  {
    title: "Superlatives",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Russia is ___ country in the world.", ["the biggest", "the bigest", "the most big", "bigger"]),
      say("What's ___ building in your town?", ["the oldest", "the older", "the most old", "oldest of"]),
      say("This is ___ street in the city.", ["the busiest", "the busyest", "the most busy", "busier"]),
      say("It's ___ place in the world to cross the road.", ["the most dangerous", "the dangerousest", "the more dangerous", "most dangerous of"]),
      say("This is ___ restaurant in town.", ["the best", "the goodest", "the most good", "the better"]),
      say("It's the tallest cathedral ___ the world.", ["in", "of", "on", "at"]),
    ],
  },
  {
    title: "Write the superlative",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the superlative with the.",
    questions: written([
      ["tall → ___", "the tallest"],
      ["hot → ___", "the hottest"],
      ["happy → ___", "the happiest"],
      ["beautiful → ___", "the most beautiful"],
      ["good → ___", "the best"],
      ["bad → ___", "the worst"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("It's the *bigest city in Uzbekistan.", "big → the biggest (double g)."),
      mistake("She's the most *funniest person I know.", "the funniest (no most)."),
      mistake("It's the oldest bridge *of Europe.", "in Europe."),
      mistake("This is the *goodest café in town.", "good → the best."),
      mistake("Monday is *worst day of the week.", "the worst day."),
      mistake("The Nile is the *longer river in the world.", "Superlative → the longest."),
    ],
  },
  {
    title: "Consonant groups",
    skill: "Pronunciation",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("the most beautiful square", ["the most beautiful square", "the more beautiful square", "a most beautiful square", "the most beautiful street"]),
      listen("the oldest building", ["the oldest building", "the older building", "the old building", "the coldest building"]),
      listen("the best shopping street", ["the best shopping street", "the better shopping street", "the busiest shopping street", "the best shop in the street"]),
      listen("the most interesting museum", ["the most interesting museum", "the more interesting museum", "the most interested museum", "a most interesting museum"]),
    ],
  },
  {
    title: "Come to Samarkand!",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the advert. Answer the questions.",
    questions: [
      read("Which is the biggest city in Uzbekistan?", ["Tashkent", "Samarkand", "Bukhara", "Khiva"]),
      read("What's the most famous tourist sight in Samarkand?", ["The Registan", "The Siyob Bazaar", "The Bibi-Khanym Mosque", "A museum"]),
      read("Where can you buy the best bread?", ["At the Siyob Bazaar", "At the Registan", "In Tashkent", "In a supermarket"]),
      read("When is the best time to visit?", ["In spring or autumn", "In July", "In August", "In winter"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the advert again. Are the sentences true or false?",
    questions: [
      tf("Samarkand is one of the oldest cities in the world.", true),
      tf("The Registan is a square with three madrasas.", true),
      tf("Samarkand bread is the lightest bread you can buy.", false, "It's the heaviest."),
      tf("July and August are the coldest months.", false, "They are the hottest months."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What's the oldest building in your town?",
      "The Nile is the longest river in the world.",
      "This is the best restaurant in town.",
      "It's the most dangerous place to cross the road.",
      "How do you normally get around?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with groups of consonants.",
    questions: phrases([
      "What's the most beautiful square?",
      "What's the oldest building?",
      "What's the best shopping street?",
      "What's the nicest place?",
      "Don't stop, keep walking!",
    ]),
  },
];
