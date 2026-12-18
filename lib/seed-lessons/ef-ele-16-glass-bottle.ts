/**
 * EF-ELE (English File Elementary), 16-dars — «A North African story».
 * Hikoya so'zlari (desert, palace, valuable, towards …),
 * /aɪ/, /ɪ/, /iː/ tovushlari.
 * Grammatika: kelishikdagi olmoshlar — me, you, him, her, it, us, them.
 * English File 4th ed. Elementary, 6A asosida: tinglash mashqlarida kitob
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

export const EF_ELE_16_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🏜️", "desert", "ˈdezət|dezat", "ot", "Cho'l, sahro", "A big hot dry place with sand.", "They live in a small house in the desert.", "Ular cho'ldagi kichkina uyda yashaydi."),
      w("🌾", "field", "fiːld|fiild", "ot", "Dala", "An area of land where farmers grow food.", "Hassan works in the field every day.", "Hasan har kuni dalada ishlaydi."),
      w("⛰️", "mountain", "ˈmaʊntən|mauntan", "ot", "Tog'", "A very high hill.", "There's snow on the mountain.", "Tog'da qor bor."),
      w("🌌", "sky", "skaɪ|skay", "ot", "Osmon", "The space above the earth.", "The sky is blue today.", "Bugun osmon moviy."),
      w("🏘️", "village", "ˈvɪlɪdʒ|vilij", "ot", "Qishloq", "A very small town in the country.", "My grandparents live in a village.", "Bobom va buvim qishloqda yashaydi."),
      w("🏰", "palace", "ˈpæləs|pelas", "ot", "Saroy", "A very big house for a king or prince.", "The prince lives in a beautiful palace.", "Shahzoda chiroyli saroyda yashaydi."),
      w("🤴", "prince", "prɪns|prins", "ot", "Shahzoda", "The son of a king or queen.", "The prince gives him a box.", "Shahzoda unga quti beradi."),
      w("💍", "ring", "rɪŋ|ring", "ot", "Uzuk", "Jewellery you wear on your finger.", "She has a silver ring.", "Uning kumush uzugi bor."),
      w("🪙", "gold coin", "ˌɡəʊld ˈkɔɪn|gould koyn", "ot", "Oltin tanga", "Old money made of gold.", "Inside the box there's a gold coin!", "Quti ichida oltin tanga bor!"),
      w("🍾", "glass bottle", "ˌɡlɑːs ˈbɒtl|glaas botl", "ot", "Shisha idish", "A bottle made of glass.", "His mother gives him water in a glass bottle.", "Onasi unga shisha idishda suv beradi."),
      w("💸", "poor", "pɔː|poo", "sifat", "Kambag'al", "With very little money.", "The family is very poor.", "Oila juda kambag'al."),
      w("💰", "rich", "rɪtʃ|rich", "sifat", "Boy", "With a lot of money.", "The prince is very rich.", "Shahzoda juda boy."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🛬", "arrive", "əˈraɪv|arayv", "fe'l", "Yetib kelmoq", "Get to a place.", "What time do we arrive in Samarkand?", "Samarqandga soat nechada yetib boramiz?"),
      w("🤔", "decide", "dɪˈsaɪd|disayd", "fe'l", "Qaror qilmoq", "Choose what to do.", "I decide to leave home.", "Men uydan ketishga qaror qilaman."),
      w("🚶", "leave", "liːv|liiv", "fe'l", "Ketmoq, tark etmoq", "Go away from a place.", "Why don't you leave here and find work?", "Nega bu yerdan ketib ish topmaysan?"),
      w("🏷️", "sell", "sel|sel", "fe'l", "Sotmoq", "Give something to a person for money.", "I can't sell my ring.", "Uzugimni sota olmayman."),
      w("👵", "look after", "ˌlʊk ˈɑːftə|luk aafta", "fe'l", "G'amxo'rlik qilmoq", "Take care of somebody.", "Their mother can look after them.", "Onalari ularga g'amxo'rlik qila oladi."),
      w("🤗", "welcome", "ˈwelkəm|welkam", "fe'l", "Kutib olmoq", "Say hello to a visitor in a friendly way.", "Welcome to my palace!", "Saroyimga xush kelibsiz!"),
      w("🎁", "in return", "ɪn rɪˈtɜːn|in ritoon", "ibora", "Evaziga", "As a thank you for something.", "He gives Hassan a box in return.", "Evaziga u Hasanga quti beradi."),
      w("💎", "valuable", "ˈvæljuəbl|velyuabl", "sifat", "Qimmatbaho", "Worth a lot of money.", "Be careful with it. It's very valuable.", "Ehtiyot bo'l. U juda qimmatbaho."),
      w("😮", "surprised", "səˈpraɪzd|saprayzd", "sifat", "Hayron", "Feeling that something is unexpected.", "The prince is very surprised.", "Shahzoda juda hayron bo'ladi."),
      w("👽", "strange", "streɪndʒ|streynj", "sifat", "G'alati", "Not usual.", "There is one strange thing — the windows have no glass.", "Bitta g'alati narsa bor — derazalarda oyna yo'q."),
      w("🛏️", "comfortable", "ˈkʌmftəbl|kamftabl", "sifat", "Qulay", "Nice to sit or lie on.", "Hassan sleeps in a comfortable bed.", "Hasan qulay to'shakda uxlaydi."),
      w("🫙", "empty", "ˈempti|empti", "sifat", "Bo'sh", "With nothing inside.", "He only has his empty water bottle.", "Uning faqat bo'sh suv idishi bor."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("➡️", "towards", "təˈwɔːdz|tawoodz", "predlog", "Tomon", "In the direction of.", "He walks towards the mountains.", "U tog'lar tomon yuradi."),
      w("🚇", "through", "θruː|sruu", "predlog", "Orqali, oralab", "From one side to the other side.", "He walks through the mountains for five days.", "U besh kun tog'lar oralab yuradi."),
      w("📦", "inside", "ɪnˈsaɪd|insayd", "predlog", "Ichida", "In a box, room, etc.", "What's inside the box?", "Quti ichida nima bor?"),
      w("🚪", "into", "ˈɪntuː|intuu", "predlog", "Ichiga", "Moving to the inside of a place.", "Walid goes quietly into his mother's room.", "Valid sekin onasining xonasiga kiradi."),
      w("🤫", "quietly", "ˈkwaɪətli|kwayatli", "ravish", "Sekin, ovozsiz", "Without making noise.", "He opens the door quietly.", "U eshikni sekin ochadi."),
      w("🧠", "clever", "ˈklevə|kleva", "sifat", "Aqlli", "Intelligent, quick to learn.", "Hassan, you clever boy!", "Hasan, aqlli bolam!"),
      w("📜", "story", "ˈstɔːri|stoori", "ot", "Hikoya, ertak", "Words about people and things that happen.", "It's a traditional story from North Africa.", "Bu Shimoliy Afrikadan an'anaviy ertak."),
      w("📝", "plan", "plæn|plen", "ot", "Reja", "An idea of what you want to do.", "The next night, Walid makes a plan.", "Keyingi kecha Valid reja tuzadi."),
      w("🙌", "thank", "θæŋk|senk", "fe'l", "Rahmat aytmoq", "Say you are happy for help or a present.", "He wants to thank the prince.", "U shahzodaga rahmat aytmoqchi."),
      w("💋", "kiss", "kɪs|kis", "fe'l", "O'pmoq", "Touch somebody with your lips.", "He wants to kiss his mother goodbye.", "U onasini o'pib xayrlashmoqchi."),
    ],
  },
];

const SALT = `THE PRINCESS AND THE SALT
A king has three daughters. One day he asks them, "How much do you love me?"
The first daughter says, "I love you more than gold." The king is happy and gives her a big house.
The second daughter says, "I love you more than silver." The king gives her a beautiful ring.
The youngest daughter says, "I love you more than salt." The king is very angry with her. "Salt? Leave my palace!" he says.
She goes to a village and works in a kitchen. A year later, the king visits the village. She cooks him a big dinner, but with no salt. "This food is awful," says the king. "Now you understand," she says. "We need salt more than gold." The king understands, and he takes her home.`;
const read = reading(SALT);
const tf = trueFalse(SALT);

export const EF_ELE_16_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Do you know him? — Yes, but I don't like him.", ["Do you know him? — Yes, but I don't like him.", "Do you know her? — Yes, but I don't like her.", "Do you know them? — Yes, but I don't like them.", "Do you know him? — Yes, and I like him."]),
      listen("Can you help us?", ["Can you help us?", "Can you help me?", "Can we help you?", "Can you help them?"]),
      listen("I can't sell it.", ["I can't sell it.", "I can sell it.", "I can't tell it.", "I can't sell them."]),
      listen("His mother gives him bread.", ["His mother gives him bread.", "His mother gives her bread.", "Her mother gives him bread.", "His mother gives them bread."]),
      listen("Call me tomorrow.", ["Call me tomorrow.", "Call him tomorrow.", "Call her tomorrow.", "Call us tomorrow."]),
    ],
  },
  {
    title: "The Glass Bottle: Part 1",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Part 1 of a traditional story. Answer the questions.",
    questions: [
      hearing(track("6.1"))("Who are Hassan and Walid?", ["Brothers", "Friends", "Father and son", "Princes"]),
      hearing(track("6.1"))("Where do they live?", ["In a small house in the desert", "In a village", "In a palace", "In a town near the sea"]),
      hearing(track("6.1"))("What do they have for breakfast?", ["Sweet black coffee", "Bread and water", "Tea and bread", "Nothing"]),
      hearing(track("6.1"))("What does Walid do every day?", ["He sits and looks at the desert and the sky.", "He works in the fields.", "He looks after his mother.", "He goes to town."]),
      hearing(track("6.1"))("Why doesn't the mother want to sell her silver ring?", ["It's her husband's — she remembers him.", "It isn't valuable.", "It's Walid's.", "She wants to give it to Hassan."]),
      hearing(track("6.1"))("What does the mother give Hassan?", ["Bread, and water in a glass bottle", "Her silver ring", "Some money", "Coffee and bread"]),
    ],
  },
  {
    title: "The Glass Bottle: Part 2",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Part 2 of the story. Answer the questions.",
    questions: [
      hearing(track("6.4"))("How long does Hassan walk through the mountains?", ["Five days", "Three days", "One week", "Ten days"]),
      hearing(track("6.4"))("What's strange about the palace?", ["The windows have no glass.", "It has no doors.", "It's very small.", "Nobody lives there."]),
      hearing(track("6.4"))("What does Hassan give the prince?", ["His empty water bottle", "Bread", "A silver ring", "A gold coin"]),
      hearing(track("6.4"))("What does the prince give Hassan?", ["A box", "A bottle", "A horse", "A ring"]),
      hearing(track("6.4"))("What's inside the box?", ["100 gold coins", "1,000 gold coins", "A silver ring", "Bread and water"]),
      hearing(track("6.4"))("What does Walid take from his mother's room?", ["Her silver ring", "The gold coins", "The box", "Her glass bottle"]),
    ],
  },
  {
    title: "The Glass Bottle: Part 3",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Part 3 of the story. Answer the questions.",
    questions: [
      hearing(track("6.5"))("What's the weather like on Walid's journey?", ["The sun shines, and it's very cold at night.", "It rains every day.", "It's windy and foggy.", "It snows."]),
      hearing(track("6.5"))("Why can't Walid sleep at the palace?", ["He's thinking about the 1,000 gold coins.", "The bed isn't comfortable.", "It's very cold.", "He's hungry."]),
      hearing(track("6.5"))("What does Walid give the prince?", ["The silver ring", "A glass bottle", "Gold coins", "A box"]),
      hearing(track("6.5"))("What does the prince say about the box?", ["Don't open it until you get home.", "Open it now.", "Give it to your brother.", "Sell it in the village."]),
      hearing(track("6.5"))("How long does Walid run home?", ["Three days", "Five days", "One day", "A week"]),
      hearing(track("6.5"))("What does his mother ask when he arrives?", ["Where's my silver ring?", "Where's your brother?", "Are you hungry?", "What's in the box?"]),
    ],
  },
  {
    title: "Object pronouns",
    skill: "Grammar",
    kind: "match",
    instructions: "Match the subject pronouns to the object pronouns.",
    questions: pairs([
      ["I|me", "he|him", "she|her", "they|them"],
      ["we|us", "you|you", "it|it", "I like Anna.|I like her."],
    ]),
  },
  {
    title: "Choose the pronoun",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I don't know Mr Brown. Do you know ___?", ["him", "he", "his", "them"]),
      say("This is my sister. Do you like ___?", ["her", "she", "him", "hers"]),
      say("Where are my keys? I can't find ___.", ["them", "they", "it", "their"]),
      say("We're lost. Can you help ___?", ["us", "we", "our", "them"]),
      say("___ mother looks after them.", ["Their", "Them", "They", "There"]),
      say("Call ___ tonight. Here's my number.", ["me", "I", "my", "mine"]),
      say("I love this song. Listen to ___!", ["it", "them", "him", "its"]),
      say("___ works in the fields.", ["He", "Him", "His", "Them"]),
    ],
  },
  {
    title: "Use a pronoun",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the object pronoun instead of the words in brackets.",
    questions: written([
      ["I like (Anna). → I like ___.", "her"],
      ["She loves (Tom). → She loves ___.", "him"],
      ["We know (Ali and Sara). → We know ___.", "them"],
      ["Give (the ring) to me. → Give ___ to me.", "it"],
      ["Can you help (my friend and me)? → Can you help ___?", "us"],
      ["Wait for (me)! → Wait for ___!", "me"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I love *she.", "After a verb → her."),
      mistake("Can you help *we?", "After a verb → us."),
      mistake("*Him is my brother.", "Before a verb → He."),
      mistake("I don't like these shoes. Do you like *it?", "Plural → them."),
      mistake("*Them live in the desert.", "Before a verb → They."),
      mistake("Look at *they!", "After a preposition → them."),
    ],
  },
  {
    title: "/aɪ/, /ɪ/ or /iː/?",
    skill: "Pronunciation",
    kind: "listengap",
    instructions: "Listen to the pairs of words. Can you hear the difference? Choose the word you hear.",
    questions: [
      gaps(track("6.8"), [
        ["1a ___", "he's", "his"],
        ["1b ___", "his", "he's"],
        ["2a ___", "me", "my"],
        ["2b ___", "my", "me"],
        ["3a ___", "it", "eat"],
        ["3b ___", "eat", "it"],
        ["4a ___", "leave", "live"],
        ["4b ___", "live", "leave"],
        ["5a ___", "kiss", "keys"],
        ["5b ___", "keys", "kiss"],
        ["6a ___", "we", "why"],
        ["6b ___", "why", "we"],
      ]),
    ],
  },
  {
    title: "The princess and the salt",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Answer the questions.",
    questions: [
      read("How many daughters does the king have?", ["Three", "Two", "One", "Four"]),
      read("What does the king give the second daughter?", ["A beautiful ring", "A big house", "Gold", "Salt"]),
      read("Why is the king angry with the youngest daughter?", ["She says she loves him more than salt.", "She doesn't love him.", "She leaves the palace.", "She can't cook."]),
      read("What's wrong with the dinner?", ["It has no salt.", "It's cold.", "It has a lot of salt.", "It's very small."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the story again. Are the sentences true or false?",
    questions: [
      tf("The first daughter loves him more than gold.", true),
      tf("The king gives the youngest daughter a ring.", false, "He tells her to leave the palace."),
      tf("The youngest daughter works in a kitchen in a village.", true),
      tf("The king likes the dinner.", false, "He says the food is awful."),
      tf("At the end, the king takes her home.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Do you know him?",
      "Their mother looks after them.",
      "The prince gives him food and drink.",
      "Don't open it until you get home.",
      "He walks towards the mountains.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with /aɪ/, /ɪ/ and /iː/.",
    questions: phrases([
      "His mother has a silver ring.",
      "She looks at it and thinks of him.",
      "That night he decides to leave home.",
      "The prince gives him food and drink.",
      "After five days he arrives home.",
    ]),
  },
];
