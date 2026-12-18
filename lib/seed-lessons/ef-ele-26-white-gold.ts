/**
 * EF-ELE (English File Elementary), 26-dars — «White gold».
 * Oziq-ovqat idishlari (a bottle of, a packet of, a jar of …), shakar va tuz,
 * /ʃ/ va /s/ tovushlari, so'zlarni bog'lab aytish.
 * Grammatika: how much / how many, a lot of, quite a lot, a little, a few,
 * not much / not many, none.
 * English File 4th ed. Elementary, 9B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_26_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🍾", "bottle", "ˈbɒtl|botl", "ot", "Shisha (idish)", "A glass or plastic container for drinks.", "I'd like a bottle of olive oil.", "Bir shisha zaytun moyi istayman."),
      w("📦", "box", "bɒks|boks", "ot", "Quti", "A container with flat sides, often made of card.", "I want a box of chocolates — a nice one.", "Bir quti shokolad istayman — yaxshisidan."),
      w("🥫", "can", "kæn|ken", "ot", "Banka (ichimlik)", "A metal container for drinks.", "I drink a can of Coke every day.", "Har kuni bir banka kola ichaman."),
      w("🧃", "carton", "ˈkɑːtn|kaatn", "ot", "Karton quti (sut, sharbat)", "A paper container for milk or juice.", "A carton of orange juice, please.", "Bir quti apelsin sharbati, iltimos."),
      w("🫙", "jar", "dʒɑː|jaa", "ot", "Shisha banka", "A glass container for jam, honey, etc.", "There's a jar of honey in the cupboard.", "Shkafda bir banka asal bor."),
      w("🍪", "packet", "ˈpækɪt|pekit", "ot", "Paket, qadoq", "A small paper or plastic container.", "Can I have a packet of biscuits?", "Bir paket pechenye olsam bo'ladimi?"),
      w("🥫", "tin", "tɪn|tin", "ot", "Konserva bankasi", "A metal container for food.", "I need a tin of tomatoes.", "Menga bir banka konserva pomidor kerak."),
      w("🍪", "biscuits", "ˈbɪskɪts|biskits", "ot", "Pechenye", "Small, dry, sweet cakes.", "We always have biscuits with tea.", "Choy bilan doim pechenye yeymiz."),
      w("🥔", "crisps", "krɪsps|krisps", "ot", "Chips", "Thin, salty pieces of fried potato in a packet.", "Crisps have a lot of salt.", "Chipsda tuz juda ko'p."),
      w("🍓", "jam", "dʒæm|jem", "ot", "Murabbo", "Sweet food made from fruit and sugar.", "I like bread with butter and jam.", "Sariyog' va murabbo surtilgan nonni yaxshi ko'raman."),
      w("🐟", "tuna", "ˈtjuːnə|tyuuna", "ot", "Tunets (baliq)", "A big sea fish, often sold in tins.", "Let's make a tuna salad.", "Tunetsli salat qilaylik."),
      w("🧂", "salt", "sɔːlt|soolt", "ot", "Tuz", "White food that makes food taste salty.", "Are you sure this is salt? I think it's sugar.", "Bu tuz ekaniga ishonchingiz komilmi? Menimcha, shakar."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🍬", "sweets", "swiːts|swiits", "ot", "Konfetlar", "Small pieces of sweet food.", "Children love sweets.", "Bolalar konfetni yaxshi ko'radi."),
      w("🧈", "butter", "ˈbʌtə|bata", "ot", "Sariyog'", "Yellow food made from milk.", "I don't eat butter.", "Men sariyog' yemayman."),
      w("🫒", "olive oil", "ˌɒlɪv ˈɔɪl|oliv oyl", "ot", "Zaytun moyi", "Oil from olives, used for cooking.", "Cook it in a little olive oil.", "Uni ozgina zaytun moyida pishiring."),
      w("🍔", "fast food", "ˌfɑːst ˈfuːd|faast fuud", "ot", "Fast-fud", "Food like burgers that you buy and eat quickly.", "I don't eat much fast food.", "Fast-fudni ko'p yemayman."),
      w("❓", "How much", "ˌhaʊ ˈmʌtʃ|hau mach", "ibora", "Qancha (sanalmaydigan)", "Ask about the amount of uncountable things.", "How much sugar do you eat? — Quite a lot.", "Qancha shakar yeysan? — Ancha ko'p."),
      w("🔢", "How many", "ˌhaʊ ˈmeni|hau meni", "ibora", "Nechta (sanaladigan)", "Ask about the number of countable things.", "How many eggs do you eat a week?", "Haftada nechta tuxum yeysan?"),
      w("📈", "a lot of", "ə ˈlɒt əv|a lot av", "ibora", "Ko'p", "A big amount or number.", "There's a lot of sugar in Coke.", "Kolada shakar juda ko'p."),
      w("📊", "quite a lot", "ˌkwaɪt ə ˈlɒt|kwayt a lot", "ibora", "Ancha ko'p", "More than a little, but not a lot.", "There's quite a lot of salt in bread.", "Nonda ancha ko'p tuz bor."),
      w("🤏", "a little", "ə ˈlɪtl|a litl", "ibora", "Ozgina (sanalmaydigan)", "A small amount.", "There's a little sugar in dark chocolate.", "Qora shokoladda ozgina shakar bor."),
      w("✌️", "a few", "ə ˈfjuː|a fyuu", "ibora", "Bir nechta (sanaladigan)", "A small number.", "I eat a few biscuits a week.", "Haftada bir nechta pechenye yeyman."),
      w("📉", "not much", "ˌnɒt ˈmʌtʃ|not mach", "ibora", "Ko'p emas (sanalmaydigan)", "A small amount.", "How much fruit do you eat? — Not much.", "Qancha meva yeysan? — Ko'p emas."),
      w("🫤", "not many", "ˌnɒt ˈmeni|not meni", "ibora", "Ko'p emas (sanaladigan)", "A small number.", "How many sweets do you eat? — Not many.", "Nechta konfet yeysan? — Ko'p emas."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🚫", "none", "nʌn|nan", "olmosh", "Hech qancha, umuman", "Not any.", "How much sugar do you have in your tea? — None.", "Choyingga qancha shakar solasan? — Umuman solmayman."),
      w("⚠️", "too much", "ˌtuː ˈmʌtʃ|tuu mach", "ibora", "Haddan ortiq ko'p", "More than is good.", "If you eat too much salt, you can die.", "Haddan ortiq tuz yesang, o'lishing mumkin."),
      w("🥚", "fresh", "freʃ|fresh", "sifat", "Yangi, toza", "Recently made or picked, not old.", "Is this egg fresh?", "Bu tuxum yangimi?"),
      w("😋", "delicious", "dɪˈlɪʃəs|dilishas", "sifat", "Mazali", "Tasting very good.", "Grandma's plov is delicious.", "Buvimning palovi juda mazali."),
      w("🎈", "float", "fləʊt|flout", "fe'l", "Suv ustida qalqib turmoq", "Stay on the top of water.", "If the egg floats, it isn't fresh. Old eggs float.", "Tuxum suv ustida qalqisa, u yangi emas. Eski tuxumlar qalqiydi."),
      w("🧽", "remove", "rɪˈmuːv|rimuuv", "fe'l", "Ketkazmoq, olib tashlamoq", "Take something away.", "Salt can remove red wine from a carpet.", "Tuz gilamdagi qizil vino dog'ini ketkaza oladi."),
      w("🗃️", "collect", "kəˈlekt|kalekt", "fe'l", "Yig'moq (kolleksiya)", "Keep things of the same kind as a hobby.", "Some people collect sugar packets.", "Ba'zi odamlar shakar paketlarini yig'adi."),
      w("📜", "introduce", "ˌɪntrəˈdjuːs|intradyuus", "fe'l", "Olib kirmoq, joriy qilmoq", "Bring something to a place for the first time.", "Columbus helped introduce sugar to the New World.", "Kolumb Yangi dunyoga shakarni olib kirishga yordam berdi."),
      w("👅", "taste", "teɪst|teyst", "fe'l", "Ta'tib ko'rmoq", "Put food in your mouth to see what it's like.", "Let's taste the salad.", "Salatni tatib ko'raylik."),
      w("💊", "medicine", "ˈmedsn|medsn", "ot", "Dori", "Something you take when you are ill.", "Sugar is in a lot of modern medicine.", "Ko'p zamonaviy dorilarda shakar bor."),
      w("🍽️", "a day", "ə ˈdeɪ|a dey", "ibora", "Kuniga", "Every day.", "How many cups of tea do you drink a day?", "Kuniga necha piyola choy ichasan?"),
    ],
  },
];

const ARTICLE = `HOW MUCH SUGAR IS IN YOUR DRINK?
Doctors say that adults shouldn't eat more than 30 grams of sugar a day — that's about seven teaspoons. But a lot of people have much more than that, and a lot of it comes from drinks.
There's a lot of sugar in a can of Coke — about 35 grams. That's more than you need for the whole day! A carton of orange juice also has quite a lot of sugar, about 20 grams in one glass, so don't drink too much of it.
Green tea and water have no sugar at all, of course. And what about a cup of tea with two spoons of sugar? That has 8 grams — not much, but if you drink five cups a day, it's 40 grams! So how many cups do YOU drink?`;
const read = reading(ARTICLE);
const tf = trueFalse(ARTICLE);

export const EF_ELE_26_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("How much sugar do you eat? — Quite a lot.", ["How much sugar do you eat? — Quite a lot.", "How many sweets do you eat? — Quite a lot.", "How much sugar do you eat? — Not much.", "How much salt do you eat? — Quite a lot."]),
      listen("I'd like a packet of biscuits.", ["I'd like a packet of biscuits.", "I'd like a box of biscuits.", "I'd like a packet of crisps.", "I like a packet of biscuits."]),
      listen("How many eggs do you eat a week?", ["How many eggs do you eat a week?", "How much egg do you eat a week?", "How many eggs do you eat a day?", "How many eggs did you eat last week?"]),
      listen("There's a little sugar in dark chocolate.", ["There's a little sugar in dark chocolate.", "There's a lot of sugar in dark chocolate.", "There isn't any sugar in dark chocolate.", "There's a little salt in dark chocolate."]),
      listen("Are you sure this is salt? I think it's sugar.", ["Are you sure this is salt? I think it's sugar.", "Are you sure this is sugar? I think it's salt.", "Is this salt? I think it's sugar.", "Are you sure it's salt? I know it's sugar."]),
    ],
  },
  {
    title: "Food containers",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to five people asking for things in shops. Answer the questions.",
    questions: [
      hearing(track("9.7"))("1 What does the first person want?", ["A bottle of olive oil", "A bottle of water", "A tin of olives", "A carton of milk"]),
      hearing(track("9.7"))("2 What kind of rice does the second person want?", ["Basmati rice", "Brown rice", "Ordinary rice", "Any rice"]),
      hearing(track("9.7"))("3 Where are the tins of tomatoes?", ["Next to the eggs", "Next to the rice", "Behind the bread", "Near the door"]),
      hearing(track("9.7"))("4 Who is the box of chocolates for?", ["The man's girlfriend — it's her birthday", "His mother", "His children", "A friend at work"]),
      hearing(track("9.7"))("5 How much is the carton of orange juice?", ["£1.50", "£1.15", "£5.10", "£15"]),
    ],
  },
  {
    title: "Sugar or salt?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to some fascinating facts. Is each fact about sugar or salt?",
    questions: [
      hearing(track("9.12"))("___ is used to make glass, washing powder and paper.", ["Salt", "Sugar"]),
      hearing(track("9.12"))("___ helps the medicine go down — it's in many modern medicines.", ["Sugar", "Salt"]),
      hearing(track("9.12"))("If you put ___ into a vase of flowers, the flowers last longer.", ["Sugar", "Salt"]),
      hearing(track("9.12"))("To check if an egg is fresh, put it in a cup with water and ___.", ["Salt", "Sugar"]),
      hearing(track("9.12"))("In the UK, there's a club for people who collect little packets of ___.", ["Sugar", "Salt"]),
      hearing(track("9.12"))("In the USA, 17% of the ___ is used for de-icing roads.", ["Salt", "Sugar"]),
      hearing(track("9.12"))("Sure and ___ are the only English words that begin with 'su' and are pronounced 'sh'.", ["Sugar", "Salt"]),
      hearing(track("9.12"))("___ removes red wine stains.", ["Salt", "Sugar"]),
    ],
  },
  {
    title: "Salt or sugar?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the conversation. Choose the missing word.",
    questions: [
      gaps(track("9.11"), [
        ["Are you ___ this is salt?", "sure", "certain", "OK"],
        ["I think it's ___.", "sugar", "salt", "rice"],
        ["I put some in the rice ___.", "salad", "soup", "sauce"],
        ["Let's ___ the salad.", "taste", "eat", "try"],
        ["It was sugar. I ___ you.", "told", "said", "asked"],
      ]),
    ],
  },
  {
    title: "Containers",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the containers to the food or drink.",
    questions: pairs([
      ["a packet of|crisps", "a jar of|jam", "a tin of|tuna", "a carton of|milk"],
      ["a can of|Coke", "a box of|chocolates", "a bottle of|mineral water", "a cup of|coffee"],
    ]),
  },
  {
    title: "How much or how many?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ sugar do you have in your tea?", ["How much", "How many", "How", "How lot"]),
      say("___ cans of Coke do you drink a day?", ["How many", "How much", "How", "How lot"]),
      say("I eat ___ biscuits a week — maybe three or four.", ["a few", "a little", "much", "none"]),
      say("There's ___ sugar in dark chocolate — not a lot.", ["a little", "a few", "many", "none"]),
      say("How much fruit do you eat? — Not ___.", ["much", "many", "few", "lot"]),
      say("How many sweets do you eat? — Not ___.", ["many", "much", "little", "lot"]),
      say("There's ___ salt in crisps.", ["a lot of", "a lot", "many", "a few"]),
      say("How much takeaway food do you eat? — ___. I never eat it.", ["None", "Not many", "A few", "A lot"]),
    ],
  },
  {
    title: "Write much or many",
    skill: "Grammar",
    kind: "type",
    instructions: "Write much or many.",
    questions: written([
      ["How ___ bread do you eat a day?", "much"],
      ["How ___ eggs are there?", "many"],
      ["I don't drink ___ coffee.", "much"],
      ["There aren't ___ potatoes.", "many"],
      ["How ___ packets of crisps do you eat?", "many"],
      ["How ___ water do you drink?", "much"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("How *many sugar do you eat?", "sugar is uncountable → How much."),
      mistake("How *much eggs do you want?", "eggs are countable → How many."),
      mistake("I eat *a little biscuits.", "Countable → a few biscuits."),
      mistake("There's a lot *sugar in Coke.", "a lot of sugar."),
      mistake("I don't eat *many fast food.", "Uncountable → much."),
      mistake("There are *a few milk in the fridge.", "Uncountable → There's a little milk."),
    ],
  },
  {
    title: "/ʃ/ or /s/?",
    skill: "Pronunciation",
    kind: "choice",
    instructions: "Choose the word with a different first sound.",
    questions: [
      say("Which word starts with /ʃ/?", ["sugar", "salt", "sweets", "salad"]),
      say("Which word starts with /s/?", ["cereal", "shopping", "sure", "shower"]),
      say("Which word has the sound /ʃ/?", ["delicious", "rice", "crisps", "science"]),
      say("Which word has the sound /s/?", ["centre", "fresh", "special", "information"]),
      say("Which word has the sound /ʃ/?", ["reception", "cinema", "salad", "rice"]),
    ],
  },
  {
    title: "How much sugar is in your drink?",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Answer the questions.",
    questions: [
      read("How much sugar can adults eat a day?", ["Not more than 30 grams", "35 grams", "About 7 grams", "40 grams"]),
      read("How much sugar is there in a can of Coke?", ["About 35 grams", "About 20 grams", "About 8 grams", "About 30 grams"]),
      read("Which drinks have no sugar?", ["Green tea and water", "Orange juice and Coke", "Tea with sugar", "Coke and water"]),
      read("How much sugar is in five cups of tea with two spoons of sugar?", ["40 grams", "8 grams", "30 grams", "10 grams"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the article again. Are the sentences true or false?",
    questions: [
      tf("Thirty grams of sugar is about seven teaspoons.", true),
      tf("A lot of our sugar comes from drinks.", true),
      tf("Orange juice has no sugar.", false, "It has quite a lot — about 20 grams in a glass."),
      tf("One cup of tea with two spoons of sugar has a lot of sugar.", false, "8 grams — not much."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "How much sugar do you eat?",
      "How many eggs do you eat a week?",
      "There's a lot of salt in crisps.",
      "I'd like a packet of biscuits.",
      "I don't drink much coffee.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Link the words together.",
    questions: phrases([
      "a bottle of olive oil",
      "a packet of biscuits",
      "a can of Coke and a box of chocolates",
      "Are you sure this is salt? I think it's sugar.",
      "Let's taste the salad.",
    ]),
  },
];
