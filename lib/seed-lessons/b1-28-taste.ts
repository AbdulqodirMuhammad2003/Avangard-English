/**
 * B1, 28-dars — «A question of taste». Taomni ta'riflash: mazasi, tayyorlanishi,
 * tarkibi (bitter, sour, spicy, raw, baked, stew, sauce …), milliy taomlar.
 * Grammatika: -ing shakli (ega, fe'ldan keyin, predlogdan keyin).
 * Navigate B1, 10.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_28_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("😋", "taste", "teɪst|teyst", "ot", "Ta'm, maza", "The flavour of food when you eat it.", "This has a nice, bitter taste.", "Buning yoqimli, achchiq ta'mi bor."),
      w("☕", "bitter", "ˈbɪtə|bita", "sifat", "Achchiq (qahva kabi)", "With a strong taste like black coffee; not sweet.", "Dark chocolate is quite bitter.", "Qora shokolad ancha achchiq."),
      w("🍋", "sour", "ˈsaʊə|saua", "sifat", "Nordon", "With a taste like lemon.", "The sauce has lime juice in it to make it sour.", "Sousni nordon qilish uchun laym sharbati qo'shilgan."),
      w("🌶️", "spicy", "ˈspaɪsi|spaysi", "sifat", "Achchiq, ziravorli", "With a hot, strong taste.", "There's some chilli in the sauce to make it spicy.", "Sousni achchiq qilish uchun chili qo'shilgan."),
      w("🧀", "savoury", "ˈseɪvəri|seyvari", "sifat", "Shirin bo'lmagan, tuzli", "With salt, not sugar.", "Do you prefer sweet or savoury food?", "Shirin ovqatni yoqtirasizmi yoki tuzlisini?"),
      w("🍚", "plain", "pleɪn|pleyn", "sifat", "Oddiy, ziravorsiz", "Simple; with nothing added.", "I prefer plain food. Nothing spicy.", "Men oddiy ovqatni afzal ko'raman. Achchiq narsa kerak emas."),
      w("🥛", "mild", "maɪld|mayld", "sifat", "Yengil, achchiq emas", "Not strong or spicy.", "The soup is mild, so children can eat it.", "Sho'rva achchiq emas, bolalar ham yeya oladi."),
      w("🥣", "thick", "θɪk|sik", "sifat", "Quyuq", "Not like water; not thin.", "This is quite a thick sauce.", "Bu ancha quyuq sous."),
      w("🥕", "raw", "rɔː|roo", "sifat", "Xom", "Not cooked.", "I like raw carrots in salad.", "Salatda xom sabzini yoqtiraman."),
      w("🍰", "dessert", "dɪˈzɜːt|dizoot", "ot", "Desert, shirinlik", "Something sweet at the end of a meal.", "Would you like some cake for dessert?", "Desertga tort yeysizmi?"),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🍞", "bake", "beɪk|beyk", "fe'l", "(Pechda) pishirmoq", "Cook bread, cakes, etc. in the oven.", "I bake bread every Saturday.", "Men har shanba non yopaman."),
      w("🍳", "fried", "fraɪd|frayd", "sifat", "Qovurilgan", "Cooked in hot oil.", "I love fried potatoes.", "Qovurilgan kartoshkani yaxshi ko'raman."),
      w("♨️", "boiled", "bɔɪld|boyld", "sifat", "Qaynatib pishirilgan", "Cooked in very hot water.", "I don't like boiled vegetables.", "Qaynatilgan sabzavotlarni yoqtirmayman."),
      w("🍲", "stew", "stjuː|styuu", "ot", "Dimlama", "Meat and vegetables cooked slowly in liquid.", "I'm making a lamb stew tonight.", "Bugun qo'y go'shtidan dimlama qilaman."),
      w("🐑", "lamb", "læm|lem", "ot", "Qo'zi go'shti", "Meat from a young sheep.", "This dish is made with pieces of lamb.", "Bu taom qo'zi go'shti bo'laklaridan tayyorlanadi."),
      w("🥫", "sauce", "sɔːs|soos", "ot", "Sous, qayla", "A liquid you eat with food.", "Dip the meat into this sauce.", "Go'shtni shu sousga botiring."),
      w("🌿", "herb", "hɜːb|hoob", "ot", "Ko'kat", "A plant that gives food flavour, e.g. mint.", "My favourite herb is basil.", "Eng sevgan ko'katim — rayhon."),
      w("🧂", "spice", "spaɪs|spays", "ot", "Ziravor", "Something like pepper or cumin that gives flavour.", "Cumin is an important spice in plov.", "Zira — oshdagi muhim ziravor."),
      w("🍯", "honey", "ˈhʌni|hani", "ot", "Asal", "The sweet food that bees make.", "The dish has some honey in it, so it tastes sweet.", "Taomda asal bor, shuning uchun shirin."),
      w("🥨", "snack", "snæk|snek", "ot", "Yengil tamaddi", "A small thing you eat between meals.", "I have a small snack at 11 a.m.", "Soat 11 da yengil tamaddi qilaman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🍽️", "dish", "dɪʃ|dish", "ot", "Taom", "Food prepared in a special way.", "Plov is our national dish.", "Palov — milliy taomimiz."),
      w("👅", "flavour", "ˈfleɪvə|fleyva", "ot", "Ta'm, xushbo'y maza", "How food tastes.", "Herbs give the soup extra flavour.", "Ko'katlar sho'rvaga qo'shimcha maza beradi."),
      w("🧾", "ingredient", "ɪnˈɡriːdiənt|ingriidiant", "ot", "Masalliq", "One of the things you use to make a dish.", "Flour is the main ingredient in bread.", "Un — nonning asosiy masallig'i."),
      w("🤌", "kind of", "ˈkaɪnd əv|kaynd av", "ibora", "Bir turi", "A type of.", "It's a kind of soup with noodles.", "Bu ugrali sho'rvaning bir turi."),
      w("🍛", "curry", "ˈkʌri|kari", "ot", "Karri", "A spicy Indian dish.", "I made a chicken curry last night.", "Kecha kechqurun tovuqli karri pishirdim."),
      w("🥬", "spinach", "ˈspɪnɪtʃ|spinich", "ot", "Ismaloq", "A vegetable with dark green leaves.", "In spring we make somsa with spinach.", "Bahorda ismaloqli somsa qilamiz."),
      w("🍓", "strawberry", "ˈstrɔːbəri|stroobari", "ot", "Qulupnay", "A small, soft, red fruit.", "You put strawberry jam on them.", "Ularning ustiga qulupnay murabbosi qo'yasiz."),
      w("🚫", "avoid", "əˈvɔɪd|avoyd", "fe'l", "Qochmoq, tiyilmoq", "Try not to do something.", "I avoid eating late at night.", "Kechasi kech ovqatlanishdan tiyilaman."),
      w("🤔", "consider", "kənˈsɪdə|kansida", "fe'l", "O'ylab ko'rmoq", "Think about doing something.", "You should consider becoming a chef.", "Oshpaz bo'lishni o'ylab ko'rishing kerak."),
      w("🥦", "vegetarian", "ˌvedʒəˈteəriən|vejateerian", "ot", "Vegetarian, go'sht yemaydigan", "A person who doesn't eat meat.", "My sister is a vegetarian.", "Singlim vegetarian."),
    ],
  },
];

const CHEF = `THE CHEF WHO CAN'T SMELL
Cooking without a sense of smell sounds impossible. But Bahrom Saidov, a chef in Bukhara, has done it for six years.
«I lost my sense of smell after an illness,» he says. «For a month I thought about giving up my job. Eating was boring! I could tell that something was sweet, sour or bitter, but there was no flavour.»
Then his daughter had an idea. She started standing next to him in the kitchen and describing everything: «The onions smell sweet now, Dad. The spices are ready.» By listening to her, Bahrom learned to cook again. He also began to use his eyes and ears more. «Fried onions make a different sound when they're ready,» he explains.
Today his most popular dish is a thick lamb stew with raw onion and herbs on top. «I love putting different textures together,» he says. «If you can't smell, feeling the food in your mouth becomes very important.»
And his daughter? She's fifteen now and she's interested in opening her own restaurant one day.`;
const read = reading(CHEF);

const tf = trueFalse(`SUMALAK
Sumalak is a traditional sweet dish for Navruz. It's a kind of thick, brown paste. It's made with wheat, oil, flour and water — there's no sugar in it, but it still tastes sweet! Making sumalak takes almost 24 hours and you can't stop stirring, so women usually cook it together at night, singing and telling stories. People put small stones in the pot. Finding one in your bowl means good luck. It's often served in small cups and eaten with a spoon or with bread.`);

export const B1_28_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I'm good at baking cakes.", ["I'm good at baking cakes.", "I'm good at making cakes.", "I'm not good at baking cakes.", "I'm good at taking cakes."]),
      listen("Cooking is fun.", ["Cooking is fun.", "Cooking isn't fun.", "Cook if it's fun.", "Cooking was fun."]),
      listen("It tastes a bit sour.", ["It tastes a bit sour.", "It tastes a bit sweet.", "It tasted a bit sour.", "It's a bit of sauce."]),
      listen("I avoid eating sugar.", ["I avoid eating sugar.", "I avoided eating sugar.", "I enjoy eating sugar.", "I've always eaten sugar."]),
      listen("Thanks for making dinner.", ["Thanks for making dinner.", "Thanks for baking dinner.", "Thanks for the dinner.", "Thanks, I'm making dinner."]),
      listen("bitter", ["bitter", "better", "butter", "bit"]),
      listen("dessert", ["dessert", "deserve", "decide", "depart"]),
      listen("spicy", ["spicy", "spices", "space", "spy"]),
    ],
  },
  {
    title: "Food words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the meanings.",
    questions: pairs([
      ["raw|not cooked", "fried|cooked in oil", "boiled|cooked in hot water", "baked|cooked in the oven"],
      ["sour|like a lemon", "bitter|like black coffee", "spicy|with lots of chilli", "savoury|with salt, not sugar"],
    ]),
  },
  {
    title: "Which word?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("Sushi is often made with ___ fish.", ["raw", "boiled", "bitter", "sour"]),
      say("Ice cream is my favourite ___.", ["dessert", "spice", "stew", "herb"]),
      say("This curry is too ___ for me. I need some water!", ["spicy", "mild", "plain", "raw"]),
      say("Salt, flour, eggs … What other ___ do we need?", ["ingredients", "dishes", "snacks", "tastes"]),
      say("The soup is like water. I wanted a ___ soup.", ["thick", "sour", "raw", "fried"]),
      say("Nuts are a healthy ___ between meals.", ["snack", "sauce", "stew", "dessert"]),
    ],
  },
  {
    title: "Four dishes",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to four people describing a dish. Choose the correct answer.",
    questions: [
      hearing(track("10.1"))("What is in the middle of the Austrian cake?", ["Apricot jam", "Cream", "Honey", "Strawberries"]),
      hearing(track("10.1"))("What is a tagine?", ["A kind of stew", "A kind of cake", "A kind of bread", "A cold salad"]),
      hearing(track("10.1"))("What do people in Morocco usually eat with a tagine?", ["Bread", "Rice", "Potatoes", "Noodles"]),
      hearing(track("10.1"))("What makes the Vietnamese sauce sour?", ["Lime juice", "Chilli", "Sugar", "Herbs"]),
      hearing(track("10.1"))("What do people in Britain put on sweet scones?", ["Jam and cream", "Cheese", "Chocolate", "Butter and honey"]),
      hearing(track("10.1"))("How does the last speaker like scones?", ["Warm", "Cold", "Savoury", "With tea"]),
    ],
  },
  {
    title: "Describing food",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("10.1"), [
        ["It's covered with ___ which has a nice, bitter taste.", "dark chocolate", "apricot jam", "thick cream"],
        ["It's often served with ___.", "thick cream", "ice cream", "hot chocolate"],
        ["It's made with ___ lamb.", "pieces of", "a lot of", "a little"],
        ["The tagine has some ___ in it, so it tastes quite sweet.", "honey", "sugar", "fruit"],
        ["The sauce has ___ in it to make it sour.", "lime juice", "lemon", "chilli"],
        ["They are served as part of a meal or ___.", "as a snack", "as a dessert", "for breakfast"],
        ["It's a sort of cake but ___ than a cake.", "less sweet", "sweeter", "smaller"],
        ["You can eat them ___ temperature.", "at room", "at high", "at any"],
      ]),
    ],
  },
  {
    title: "Short vowels",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear six sentences. Choose the missing words.",
    questions: [
      gaps(track("10.2"), [
        ["These are called ___ spring rolls.", "vegetable", "strawberry", "chocolate"],
        ["Cover them with strawberry or ___ jam.", "raspberry", "cherry", "apricot"],
        ["My ___ are the sweet ones.", "favourite", "favourites", "different"],
        ["There are many ___ sorts of spring roll.", "different", "delicious", "difficult"],
        ["You can eat them at room ___.", "temperature", "texture", "taste"],
        ["There are ___ types of tagine.", "several", "seven", "special"],
      ]),
    ],
  },
  {
    title: "The chef who can't smell",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("Why did Bahrom think about leaving his job?", ["He couldn't smell anything.", "The kitchen was too hot.", "His daughter was ill.", "Customers didn't like his food."]),
      read("How did his daughter help?", ["By describing the smells", "By cooking for him", "By buying better ingredients", "By finding a doctor"]),
      read("How does he know that the onions are ready?", ["By their sound", "By their smell", "By using a clock", "By tasting them"]),
      read("What is on top of his famous stew?", ["Uncooked onion and herbs", "Fried eggs", "Cream", "Cheese"]),
      read("What does his daughter want to do?", ["Have her own restaurant", "Become a doctor", "Work for her father", "Write a cookbook"]),
    ],
  },
  {
    title: "Sumalak",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read about the dish. True or false?",
    questions: [
      tf("Sumalak is savoury.", false, "It tastes sweet."),
      tf("People add sugar to make it sweet.", false, "There's no sugar in it."),
      tf("It takes nearly a whole day to cook.", true),
      tf("You have to mix it all the time.", true),
      tf("If you find a stone, it's bad luck.", false, "It means good luck."),
    ],
  },
  {
    title: "The -ing form",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ with friends is fun.", ["Eating", "Eat", "Eaten", "To eating"]),
      say("She's really good at ___ soup.", ["making", "make", "to make", "made"]),
      say("You can stay healthy by ___ vegetables.", ["eating", "eat", "to eat", "ate"]),
      say("I avoid ___ in supermarkets.", ["shopping", "shop", "to shop", "shopped"]),
      say("He left the restaurant without ___ the bill.", ["paying", "pay", "to pay", "paid"]),
      say("Thank you for ___ us to dinner.", ["inviting", "invite", "to invite", "invited"]),
      say("___ too much coffee is bad for you.", ["Drinking", "Drink", "Drank", "For drink"]),
      say("Have you considered ___ a cooking course?", ["doing", "do", "to do", "did"]),
    ],
  },
  {
    title: "Write the -ing form",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the correct form of the verb.",
    questions: written([
      ["Do you enjoy ___ (watch) cookery programmes?", "watching"],
      ["___ (become) a chef takes years.", "Becoming"],
      ["I'm interested in ___ (try) new food.", "trying"],
      ["He can't stand ___ (wash) dishes.", "washing"],
      ["They stopped ___ (talk) when the food arrived.", "talking"],
      ["Is ___ (take) photos of your food normal?", "taking"],
      ["She's thinking of ___ (have) pizza tonight.", "having"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("*Cook for ten people isn't easy.", "Subject: Cooking."),
      mistake("I'm not very good at *bake.", "at + -ing."),
      mistake("He gave up *to eat sugar last year.", "give up + -ing: eating."),
      mistake("It tastes *as lemon.", "taste like lemon."),
      mistake("She left without *say goodbye.", "without + -ing."),
      mistake("It's a kind *from stew.", "a kind of."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Making an omelette is easy.",
      "It is often served with bread.",
      "I avoid eating late at night.",
      "You can make it sweet by adding honey.",
      "Are you interested in trying new food?",
      "It is a kind of spicy soup.",
    ]),
  },
  {
    title: "What's in it?",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What's lagman?", ["It's a kind of noodle soup with meat and vegetables.", "It's delicious eating.", "Yes, I like lagman.", "It's made yesterday."]),
      say("What does it taste like?", ["It's quite spicy and a little sour.", "I like it.", "It tastes by spoon.", "It's a red one."]),
      say("How is it cooked?", ["It's baked in the oven for an hour.", "It's cook.", "With my family.", "It cooks good."]),
      say("Do you like cooking?", ["I love it, but I hate doing the washing-up!", "Yes, I like cook.", "Yes, I'm cooking like.", "Cooking is a verb."]),
      say("Would you like some more?", ["No, thanks. It was delicious, but I'm full.", "Yes, I'm like.", "No, I don't.", "More is better than some."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "It's a kind of stew.",
      "Making an omelette is easy.",
      "I'm good at baking cakes.",
      "It's often served with bread.",
      "My favourite dessert is chocolate cake.",
      "I avoid eating junk food.",
    ]),
  },
];
