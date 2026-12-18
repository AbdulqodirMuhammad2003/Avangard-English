/**
 * EF-ELE (English File Elementary), 23-dars — «A house with a history».
 * Uy: xonalar, mebel va jihozlar (living room, armchair, dishwasher …),
 * /eə/ va /ɪə/ tovushlari.
 * Grammatika: there is / there are, some / any + ko'plikdagi otlar.
 * English File 4th ed. Elementary, 8B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_23_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🚪", "hall", "hɔːl|hool", "ot", "Dahliz", "The room just inside the front door.", "Leave your shoes in the hall.", "Poyabzalingni dahlizda qoldir."),
      w("🛋️", "living room", "ˈlɪvɪŋ ruːm|living ruum", "ot", "Mehmonxona (xona)", "The room where you sit and relax.", "This is the living room. It's very light.", "Bu mehmonxona. U juda yorug'."),
      w("🍽️", "dining room", "ˈdaɪnɪŋ ruːm|dayning ruum", "ot", "Ovqatlanish xonasi", "The room where you eat.", "We have dinner in the dining room.", "Kechki ovqatni ovqatlanish xonasida yeymiz."),
      w("🍳", "kitchen", "ˈkɪtʃɪn|kichin", "ot", "Oshxona", "The room where you cook.", "And this is the kitchen. It's very big.", "Bu esa oshxona. U juda katta."),
      w("🛁", "bathroom", "ˈbɑːθruːm|baasruum", "ot", "Hammom, vannaxona", "The room with a bath or shower.", "Is there a bathroom downstairs?", "Pastki qavatda vannaxona bormi?"),
      w("🛏️", "bedroom", "ˈbedruːm|bedruum", "ot", "Yotoqxona", "The room where you sleep.", "There are six bedrooms. This was my father's bedroom.", "Oltita yotoqxona bor. Bu otamning yotoqxonasi edi."),
      w("📚", "study", "ˈstʌdi|stadi", "ot", "Ish xonasi", "A room where you work or study at home.", "Is there a study?", "Ish xonasi bormi?"),
      w("🚗", "garage", "ˈɡærɑːʒ|geraaj", "ot", "Garaj", "A building for your car.", "There's a big garage over there.", "Ana u yerda katta garaj bor."),
      w("🌇", "balcony", "ˈbælkəni|belkani", "ot", "Balkon", "A small area outside a window, upstairs.", "Our flat has a small balcony.", "Kvartiramizda kichkina balkon bor."),
      w("🌷", "garden", "ˈɡɑːdn|gaadn", "ot", "Bog', hovli", "Land next to a house with grass and flowers.", "The garden is wonderful. I love it.", "Bog' ajoyib. Menga juda yoqdi."),
      w("🪜", "stairs", "steəz|steaz", "ot", "Zinapoya", "Steps that go up to the next floor.", "Be careful on the stairs.", "Zinapoyada ehtiyot bo'l."),
      w("⬆️", "upstairs", "ˌʌpˈsteəz|apsteaz", "ravish", "Yuqori qavatda", "On a higher floor.", "There are three bathrooms upstairs.", "Yuqori qavatda uchta vannaxona bor."),
      w("⬇️", "downstairs", "ˌdaʊnˈsteəz|daunsteaz", "ravish", "Pastki qavatda", "On a lower floor.", "There's one bathroom downstairs.", "Pastki qavatda bitta vannaxona bor."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🛋️", "sofa", "ˈsəʊfə|soufa", "ot", "Divan", "A long soft seat for two or more people.", "I love the old sofa.", "Eski divan menga juda yoqdi."),
      w("💺", "armchair", "ˈɑːmtʃeə|aamchea", "ot", "Kreslo", "A comfortable chair with arms.", "Sit in the armchair next to the fireplace.", "Kamin yonidagi kresloga o'tiring."),
      w("🔥", "fireplace", "ˈfaɪəpleɪs|fayapleys", "ot", "Kamin", "A place in a wall for a fire.", "We sat next to the fireplace.", "Kamin yonida o'tirdik."),
      w("🗄️", "cupboard", "ˈkʌbəd|kabad", "ot", "Shkaf (javon)", "A piece of furniture with doors for keeping things.", "The cups are in the cupboard.", "Piyolalar shkafda."),
      w("📖", "shelves", "ʃelvz|shelvz", "ot", "Tokchalar, javonlar", "Long flat boards on a wall for books.", "There are a lot of books on the shelves.", "Javonlarda ko'p kitob bor."),
      w("🟫", "carpet", "ˈkɑːpɪt|kaapit", "ot", "Gilam", "A big soft cover for the floor.", "There's a beautiful carpet on the floor.", "Polda chiroyli gilam bor."),
      w("💡", "lamp", "læmp|lemp", "ot", "Chiroq (lampa)", "A light you can move.", "There's a lamp next to the bed.", "Karavot yonida chiroq bor."),
      w("🪞", "mirror", "ˈmɪrə|mira", "ot", "Oyna, ko'zgu", "Glass where you can see yourself.", "There's a big mirror in the hall.", "Dahlizda katta ko'zgu bor."),
      w("🧊", "fridge", "frɪdʒ|frij", "ot", "Muzlatgich", "A cold cupboard for food.", "There's some milk in the fridge.", "Muzlatgichda biroz sut bor."),
      w("🍲", "cooker", "ˈkʊkə|kuka", "ot", "Plita", "A machine for cooking food.", "We have an old gas cooker.", "Bizda eski gaz plita bor."),
      w("🍽️", "dishwasher", "ˈdɪʃwɒʃə|dishwosha", "ot", "Idish yuvish mashinasi", "A machine that washes plates and cups.", "Is there a dishwasher? — No, there isn't.", "Idish yuvish mashinasi bormi? — Yo'q."),
      w("🌀", "washing machine", "ˈwɒʃɪŋ məˌʃiːn|woshing mashiin", "ot", "Kir yuvish mashinasi", "A machine that washes clothes.", "The washing machine is in the bathroom.", "Kir yuvish mashinasi vannaxonada."),
      w("🚿", "shower", "ˈʃaʊə|shaua", "ot", "Dush", "You stand under it to wash.", "There's a shower, but there isn't a bath.", "Dush bor, lekin vanna yo'q."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("♨️", "central heating", "ˌsentrəl ˈhiːtɪŋ|sentral hiiting", "ot", "Markaziy isitish", "A system that makes all the rooms warm.", "Is there central heating in the house?", "Uyda markaziy isitish bormi?"),
      w("❄️", "air conditioning", "ˈeə kənˌdɪʃənɪŋ|ea kandishaning", "ot", "Konditsioner", "A system that makes the air cool.", "In Tashkent you need air conditioning in summer.", "Toshkentda yozda konditsioner kerak."),
      w("🏠", "rent", "rent|rent", "fe'l", "Ijaraga olmoq", "Pay money to live in a house that isn't yours.", "We want to rent the house.", "Biz uyni ijaraga olmoqchimiz."),
      w("📦", "move in", "ˌmuːv ˈɪn|muuv in", "ibora", "Ko'chib kirmoq", "Start living in a new home.", "When can we move in?", "Qachon ko'chib kira olamiz?"),
      w("🧱", "ceiling", "ˈsiːlɪŋ|siiling", "ot", "Ship", "The top of a room.", "Be careful. The ceiling is very low here.", "Ehtiyot bo'ling. Bu yerda ship juda past."),
      w("☀️", "light", "laɪt|layt", "sifat", "Yorug'", "With a lot of sun inside.", "It's a lovely room, very light.", "Bu juda yorug', yoqimli xona."),
      w("👻", "horrible", "ˈhɒrəbl|horabl", "sifat", "Dahshatli", "Very bad or frightening.", "Oh, how horrible!", "Voy, qanday dahshat!"),
      w("🍺", "pub", "pʌb|pab", "ot", "Pab (bar)", "A bar in Britain.", "Kim and Leo go to the local pub.", "Kim va Leo mahalliy pabga borishadi."),
      w("🏘️", "flat", "flæt|flet", "ot", "Kvartira", "Rooms to live in, in a big building.", "Is it a house or a flat?", "Bu uymi yoki kvartira?"),
    ],
  },
];

const AD = `FLAT TO RENT — CHILANZAR, TASHKENT
Modern flat on the 4th floor. There are two bedrooms, a living room, a kitchen and a bathroom. There's a big balcony with a view of the park.
In the kitchen there's a new fridge, a cooker and a washing machine, but there isn't a dishwasher. There's air conditioning in every room, and there's central heating for winter.
There aren't any shops in the building, but there are some good shops and a metro station five minutes away. There isn't a garage, but there's a car park behind the building.
No pets, please. Call Aziza: 90 123 45 67.`;
const read = reading(AD);
const tf = trueFalse(AD);

export const EF_ELE_23_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Is there a dishwasher? — No, there isn't.", ["Is there a dishwasher? — No, there isn't.", "Is there a dishwasher? — Yes, there is.", "Are there any dishwashers? — No, there aren't.", "Is there a washing machine? — No, there isn't."]),
      listen("There are some families in the village.", ["There are some families in the village.", "There are three families in the village.", "There aren't any families in the village.", "There's a family in the village."]),
      listen("Are there any neighbours?", ["Are there any neighbours?", "Are there any neighbours near here?", "Are there some neighbours?", "Is there a neighbour?"]),
      listen("There's a big garage over there.", ["There's a big garage over there.", "There's a big garden over there.", "There's a big garage here.", "There are big garages over there."]),
      listen("How many bedrooms are there?", ["How many bedrooms are there?", "How many bathrooms are there?", "How many bedrooms is there?", "Are there many bedrooms?"]),
    ],
  },
  {
    title: "Kim and Leo see the house",
    skill: "Listening",
    kind: "listengap",
    instructions: "Kim and Leo want to rent a house. Listen and choose the missing word.",
    questions: [
      gaps(track("8.11"), [
        ["Is there a ___?", "garage", "garden", "gate"],
        ["And this is the ___. It's very big, as you can see.", "kitchen", "garden", "garage"],
        ["Is there a dishwasher? — No, there ___.", "isn't", "aren't", "is"],
        ["Is there a ___ downstairs?", "bathroom", "bedroom", "kitchen"],
        ["Are there any ___ with children?", "neighbours", "families", "friends"],
        ["Now let's go ___…", "upstairs", "downstairs", "outside"],
      ]),
    ],
  },
  {
    title: "Upstairs",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Barbara shows Kim and Leo the bedrooms. Listen and answer the questions.",
    questions: [
      hearing(track("8.12"))("How old is the house?", ["300 years old", "80 years old", "30 years old", "100 years old"]),
      hearing(track("8.12"))("How many bedrooms are there?", ["Six", "Four", "Three", "Eight"]),
      hearing(track("8.12"))("Whose bedroom was it?", ["Barbara's father's", "Barbara's", "Barbara's mother's", "The children's"]),
      hearing(track("8.12"))("Why does Kim ask about central heating?", ["She's cold.", "She's hot.", "The house is very new.", "She doesn't like the fireplace."]),
      hearing(track("8.12"))("Where are Kim and Leo from?", ["California", "New York", "London", "Oxford"]),
      hearing(track("8.12"))("Why does Leo like the house?", ["It's perfect for the kids.", "It's very modern.", "It's near the city.", "It's very cheap."]),
      hearing(track("8.12"))("When can they move in?", ["As soon as they like", "Next month", "Next week", "In a year"]),
    ],
  },
  {
    title: "In the pub",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Kim and Leo go to the local pub. Listen and answer the questions.",
    questions: [
      hearing(track("8.14"))("What do Kim and Leo drink?", ["Champagne", "Beer", "Wine", "Orange juice"]),
      hearing(track("8.14"))("What did Kim and Leo do this afternoon?", ["They rented the big house.", "They bought the big house.", "They sold their house.", "They visited Oxford."]),
      hearing(track("8.14"))("When was Mr Travers murdered?", ["In 1965", "In 1956", "Last year", "In 1985"]),
      hearing(track("8.14"))("According to the barman, who killed Mr Travers?", ["Barbara's lover", "Barbara", "His wife", "His secretary"]),
      hearing(track("8.14"))("Why is the house always rented?", ["Nobody wanted to buy it after the murder.", "It's very expensive.", "It's very old.", "Barbara doesn't want to sell it."]),
      hearing(track("8.14"))("What do Kim and Leo decide?", ["They don't want to live there.", "They want to buy the house.", "They want to move in tomorrow.", "They want to meet Barbara again."]),
    ],
  },
  {
    title: "Rooms and things",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the things to the rooms where you usually find them.",
    questions: pairs([
      ["fridge|kitchen", "shower|bathroom", "bed|bedroom", "sofa|living room"],
      ["car|garage", "flowers|garden", "books|study", "coats|hall"],
    ]),
  },
  {
    title: "Same sound",
    skill: "Pronunciation",
    kind: "match",
    instructions: "Match the words that sound the same.",
    questions: pairs([
      ["there|they're", "here|hear", "wear|where", "dear|deer"],
    ]),
  },
  {
    title: "there is / there are",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ a library in the house.", ["There's", "There are", "It's", "Is there"]),
      say("___ some families in the village.", ["There are", "There's", "There is", "They are"]),
      say("There ___ a dishwasher.", ["isn't", "aren't", "not", "no"]),
      say("___ a garage? — Yes, there is.", ["Is there", "Are there", "There is", "Has it"]),
      say("Are there ___ neighbours?", ["any", "some", "a", "an"]),
      say("There aren't ___ shops near here.", ["any", "some", "a", "no"]),
      say("There are ___ books on the shelves.", ["some", "any", "a", "an"]),
      say("How many bedrooms ___?", ["are there", "there are", "is there", "there is"]),
    ],
  },
  {
    title: "Complete the sentences",
    skill: "Grammar",
    kind: "type",
    instructions: "Write is, are, isn't, aren't, some or any.",
    questions: written([
      ["There ___ a big garden.", "is"],
      ["There ___ three bathrooms upstairs.", "are"],
      ["There ___ any neighbours near here.", "aren't"],
      ["___ there a shower? — Yes, there is.", "Is"],
      ["Are there ___ chairs in the kitchen?", "any"],
      ["There are ___ pictures on the wall.", "some"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("There *is two bedrooms.", "Plural → There are."),
      mistake("There aren't *some shops.", "Negative → any."),
      mistake("*Is there any neighbours?", "Plural → Are there any…?"),
      mistake("*It has a garage in the house.", "There's a garage."),
      mistake("There *are a lamp next to the bed.", "Singular → There's."),
      mistake("How many rooms *there are?", "Question → are there."),
    ],
  },
  {
    title: "Flat to rent",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the advertisement. Answer the questions.",
    questions: [
      read("How many bedrooms are there?", ["Two", "One", "Three", "Four"]),
      read("What can you see from the balcony?", ["The park", "The metro station", "The shops", "The car park"]),
      read("What isn't there in the kitchen?", ["A dishwasher", "A fridge", "A cooker", "A washing machine"]),
      read("Where can you park your car?", ["In the car park behind the building", "In the garage", "In front of the building", "At the metro station"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the advertisement again. Are the sentences true or false?",
    questions: [
      tf("The flat is on the fourth floor.", true),
      tf("There's air conditioning in every room.", true),
      tf("There are some shops in the building.", false, "There aren't any shops in the building."),
      tf("The metro is five minutes away.", true),
      tf("You can have a dog in the flat.", false, "No pets."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Is there a dishwasher?",
      "There are some families in the village.",
      "There aren't any neighbours near here.",
      "How many bedrooms are there?",
      "When can we move in?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with /eə/ and /ɪə/.",
    questions: phrases([
      "Is there a chair over there?",
      "Be careful on the stairs, dear.",
      "Where are they? — They're here.",
      "Is there a dishwasher? — No, there isn't.",
      "Are there any neighbours near here?",
    ]),
  },
];
