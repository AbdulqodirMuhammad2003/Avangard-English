/**
 * EF-ELE (English File Elementary), 30-dars — «The fortune teller».
 * Fe'l birikmalari (fall in love, get married, move house …), ikki bo'g'inli
 * so'zlarda urg'u, «It's written in the cards» hikoyasi.
 * Grammatika: be going to (bashoratlar).
 * English File 4th ed. Elementary, 10C asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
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

export const EF_ELE_30_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🔮", "fortune teller", "ˈfɔːtʃuːn ˌtelə|foochuun tela", "ot", "Folbin", "A person who says what is going to happen in your future.", "I want to see Madame Yolanda, the fortune teller.", "Folbin Madam Yolandani ko'rmoqchiman."),
      w("🌟", "become famous", "bɪˌkʌm ˈfeɪməs|bikam feymas", "ibora", "Mashhur bo'lmoq", "Start to be known by a lot of people.", "You're going to become famous.", "Sen mashhur bo'lasan."),
      w("💼", "get a new job", "ˌɡet ə njuː ˈdʒɒb|get a nyuu job", "ibora", "Yangi ish topmoq", "Start working in a different place.", "My brother is going to get a new job.", "Akam yangi ishga kiradi."),
      w("💍", "get married", "ˌɡet ˈmærid|get merid", "ibora", "Turmush qurmoq", "Become husband and wife.", "Very soon you're going to get married.", "Tez orada turmush qurasan."),
      w("👋", "meet somebody new", "ˌmiːt ˌsʌmbədi ˈnjuː|miit sambadi nyuu", "ibora", "Yangi odam bilan tanishmoq", "Get to know a person for the first time.", "You're going to meet somebody new at a party.", "Ziyofatda yangi odam bilan tanishasan."),
      w("❤️", "fall in love", "ˌfɔːl ɪn ˈlʌv|fool in lav", "ibora", "Sevib qolmoq", "Start to love somebody.", "Am I going to fall in love? — Yes, and you're going to be very happy.", "Men sevib qolamanmi? — Ha, va juda baxtli bo'lasan."),
      w("💰", "get a lot of money", "ˌɡet ə ˌlɒt əv ˈmʌni|get a lot av mani", "ibora", "Ko'p pul topmoq", "Become rich.", "This card means you're going to get a lot of money.", "Bu karta ko'p pul topishingni bildiradi."),
      w("🎁", "have a surprise", "ˌhæv ə səˈpraɪz|hev a sapraiz", "ibora", "Kutilmagan voqeaga duch kelmoq", "Something you didn't expect is going to happen.", "Tomorrow you're going to have a surprise.", "Ertaga seni kutilmagan narsa kutmoqda."),
      w("🍀", "be lucky", "ˌbiː ˈlʌki|bii laki", "ibora", "Omadli bo'lmoq", "Have good things happen to you by chance.", "This is a good card. You're going to be lucky.", "Bu yaxshi karta. Senga omad kulib boqadi."),
      w("✈️", "travel", "ˈtrævl|trevl", "fe'l", "Sayohat qilmoq", "Go to other places or countries.", "You're going to travel a lot this year.", "Bu yil ko'p sayohat qilasan."),
      w("🏠", "move house", "ˌmuːv ˈhaʊs|muuv haus", "ibora", "Ko'chib o'tmoq (yangi uyga)", "Go to live in a different house.", "We're going to move house next month.", "Kelasi oy yangi uyga ko'chamiz."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🔭", "future", "ˈfjuːtʃə|fyuucha", "ot", "Kelajak", "The time after now.", "I'm going to tell you about your future.", "Senga kelajagingni aytib beraman."),
      w("🃏", "card", "kɑːd|kaad", "ot", "Karta", "A small piece of thick paper with a picture.", "Please choose five cards, but don't look at them. This is a good card.", "Iltimos, beshta karta tanla, lekin ularga qarama. Bu yaxshi karta."),
      w("🗣️", "argue", "ˈɑːɡjuː|aagyuu", "fe'l", "Janjallashmoq, tortishmoq", "Speak angrily to somebody because you don't agree.", "We argue all the time.", "Biz doim janjallashamiz."),
      w("🙏", "believe", "bɪˈliːv|biliiv", "fe'l", "Ishonmoq", "Think that something is true.", "Do you believe in fortune telling?", "Folbinlikka ishonasanmi?"),
      w("👫", "boyfriend", "ˈbɔɪfrend|boyfrend", "ot", "Yigit (sevgili)", "The man or boy you are in love with.", "I have a problem with my boyfriend.", "Yigitim bilan muammom bor."),
      w("😟", "worry", "ˈwʌri|wari", "fe'l", "Xavotir olmoq", "Think about problems and feel bad.", "Don't worry. I'm going to tell you about your future.", "Xavotir olma. Senga kelajagingni aytib beraman."),
      w("❓", "problem", "ˈprɒbləm|problam", "ot", "Muammo", "Something difficult.", "What's the problem?", "Muammo nimada?"),
      w("🎭", "attractive", "əˈtræktɪv|atrektiv", "sifat", "Jozibali, chiroyli", "Nice to look at.", "I can see a tall dark man. He's very attractive.", "Baland bo'yli qora sochli erkakni ko'ryapman. U juda jozibali."),
      w("🧘", "concentrate", "ˈkɒnsntreɪt|konsntreyt", "fe'l", "Diqqatni jamlamoq", "Think very carefully about one thing.", "Let me concentrate.", "Diqqatimni jamlay."),
      w("🌑", "dark", "dɑːk|daak", "sifat", "Qorong'i", "With little or no light.", "She couldn't see him well because the room was very dark.", "Xona juda qorong'i bo'lgani uchun u uni yaxshi ko'ra olmadi."),
      w("⏰", "be late for work", "ˌbiː ˌleɪt fə ˈwɜːk|bii leyt fa wook", "ibora", "Ishga kechikmoq", "Arrive at work after the correct time.", "Oh no, look at the time. I'm going to be late for work.", "Voy, vaqtga qara. Ishga kechikaman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🔮", "prediction", "prɪˈdɪkʃn|pridikshn", "ot", "Bashorat", "What you think is going to happen.", "My prediction is that it's going to be hot tomorrow.", "Mening bashoratim — ertaga issiq bo'ladi."),
      w("🌧️", "It's going to rain", "ɪts ˌɡəʊɪŋ tə ˈreɪn|its gouing ta reyn", "ibora", "Yomg'ir yog'adi", "A prediction from what you can see now.", "Look at those black clouds. It's going to rain.", "Anavi qora bulutlarga qara. Yomg'ir yog'adi."),
      w("❄️", "snow", "snəʊ|snou", "fe'l", "Qor yog'moq", "White ice falls from the sky.", "I think it's going to snow tonight.", "Menimcha, bugun kechasi qor yog'adi."),
      w("⚽", "win the match", "ˌwɪn ðə ˈmætʃ|win za mech", "ibora", "O'yinda g'alaba qozonmoq", "Be the best team in a game.", "I think Pakhtakor is going to win the match.", "Menimcha, Paxtakor o'yinda g'alaba qozonadi."),
      w("🚦", "be careful", "ˌbiː ˈkeəfl|bii keafl", "ibora", "Ehtiyot bo'lmoq", "Think about what you are doing so nothing bad happens.", "Be careful! You're going to fall!", "Ehtiyot bo'l! Yiqilib tushasan!"),
      w("🤷", "maybe", "ˈmeɪbi|meybi", "ravish", "Balki", "Possibly.", "Maybe. We need to look at the other cards first.", "Balki. Avval boshqa kartalarga qarashimiz kerak."),
      w("✅", "I'm sure", "aɪm ˈʃʊə|aym shua", "ibora", "Ishonchim komil", "I know it's true.", "You're going to be very happy together. I'm sure of it.", "Birga juda baxtli bo'lasizlar. Bunga ishonchim komil."),
      w("😃", "happy", "ˈhæpi|hepi", "sifat", "Baxtli", "Feeling very good.", "Am I going to be happy with him?", "U bilan baxtli bo'lamanmi?"),
      w("🌍", "another country", "əˌnʌðə ˈkʌntri|anaza kantri", "ibora", "Boshqa mamlakat", "A different country.", "You're going to move to another country.", "Boshqa mamlakatga ko'chib ketasan."),
      w("🎉", "party", "ˈpɑːti|paati", "ot", "Ziyofat, bazm", "A social event with music, food and friends.", "Jim is a man I met at a party last month.", "Jim — o'tgan oy bir ziyofatda tanishgan odamim."),
    ],
  },
];

const STORY = `It's written in the cards — Part 3
He turned over the second card. "A house. A new house. You're going to move, very soon, to another country."
"But my boyfriend works here. He can't move to another country."
"Let's look at the next card," said the fortune teller. He turned over the third card. "A heart. You're going to fall in love."
"Who with?" asked Jane.
"Let me concentrate. I can see a tall dark man. He's very attractive."
"Oh, that's Jim," said Jane. "Jim is a man I met at a party last month. He's an actor, from New York. He says he's in love with me. It was his idea for me to come to Madame Yolanda."`;
const read = reading(STORY);
const tf = trueFalse(STORY);

export const EF_ELE_30_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Am I going to fall in love? — Yes, and you're going to be very happy.", ["Am I going to fall in love? — Yes, and you're going to be very happy.", "Am I going to fall in love? — No, but you're going to be very happy.", "Are you going to fall in love? — Yes, and I'm going to be very happy.", "Am I in love? — Yes, and you're very happy."]),
      listen("Look at those clouds. It's going to rain.", ["Look at those clouds. It's going to rain.", "Look at those clouds. It's raining.", "Look at those clouds. It isn't going to rain.", "Look at the sky. It's going to snow."]),
      listen("You're going to get married.", ["You're going to get married.", "You're going to get a new job.", "You got married.", "You're going to get money."]),
      listen("Be careful! You're going to fall!", ["Be careful! You're going to fall!", "Be careful! You're going to fail!", "Be careful! You fell!", "Be careful! You're going to fall in love!"]),
      listen("I'm going to be late for work.", ["I'm going to be late for work.", "I'm going to be late for school.", "I was late for work.", "I'm not going to be late for work."]),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Which syllable is stressed?",
    questions: stress([
      ["ar|gue", 0],
      ["be|lieve", 1, "Stress on the second syllable."],
      ["i|dea", 1, "Stress on the second syllable."],
      ["sur|prise", 1, "Stress on the second syllable."],
      ["to|day", 1, "Stress on the second syllable."],
      ["for|tune", 0],
      ["mar|ried", 0],
      ["wor|ry", 0],
    ]),
  },
  {
    title: "Part 2",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Part 2 of the story. Answer the questions.",
    questions: [
      hearing(track("10.15"))("Who does Jane have a problem with?", ["Her boyfriend", "Her mother", "Her boss", "Her friend"]),
      hearing(track("10.15"))("What do Jane and her boyfriend do all the time?", ["They argue.", "They travel.", "They laugh.", "They go out."]),
      hearing(track("10.15"))("How many cards does she choose?", ["Five", "Three", "Four", "Ten"]),
      hearing(track("10.15"))("What does her first card mean?", ["She's going to be very lucky.", "She's going to get married.", "She's going to move house.", "She's going to be famous."]),
      hearing(track("10.15"))("What does Jane want to know?", ["If she's going to stay with her boyfriend", "If she's going to get a new job", "If she's going to be rich", "If she's going to travel"]),
    ],
  },
  {
    title: "Part 4",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Part 4 of the story. Answer the questions.",
    questions: [
      hearing(track("10.17"))("What does the fortune teller say Jane is going to do?", ["Leave her boyfriend and go away with Jim", "Stay with her boyfriend", "Move to New York alone", "Become an actor"]),
      hearing(track("10.17"))("What's going to happen very soon?", ["She's going to get married.", "She's going to have a baby.", "She's going to get a new job.", "She's going to be famous."]),
      hearing(track("10.17"))("Is she going to be happy with Jim?", ["Yes — very happy. The fortune teller is sure.", "No, she isn't.", "Maybe — he isn't sure.", "He doesn't say."]),
      hearing(track("10.17"))("Why does Jane have to go?", ["She's going to be late for work.", "She's going to meet Jim.", "It's very dark.", "She doesn't have any money."]),
    ],
  },
  {
    title: "Fortune teller's cards",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the cards to the verb phrases.",
    questions: pairs([
      ["a heart|fall in love", "a ring|get married", "a star|become famous", "a house|move house"],
      ["money|get a lot of money", "a plane|travel", "a four-leaf clover|be lucky", "!|have a surprise"],
    ]),
  },
  {
    title: "Plan or prediction?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Is it a plan or a prediction?",
    questions: [
      say("She's going to go on holiday next week.", ["A plan", "A prediction"]),
      say("She's going to be very lucky.", ["A prediction", "A plan"]),
      say("Look at the sky! It's going to rain.", ["A prediction", "A plan"]),
      say("We're going to rent a flat in Paris.", ["A plan", "A prediction"]),
      say("I think Uzbekistan is going to win the match.", ["A prediction", "A plan"]),
    ],
  },
  {
    title: "be going to",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Look at those clouds. It ___ going to rain.", ["'s", "'re", "does", "will"]),
      say("___ I going to be happy?", ["Am", "Do", "Is", "Are"]),
      say("You're going to ___ a lot of money.", ["get", "getting", "got", "gets"]),
      say("Be careful! You ___ going to fall!", ["'re", "'s", "do", "'m"]),
      say("I don't think they're going ___ the match.", ["to win", "win", "winning", "to winning"]),
    ],
  },
  {
    title: "Write a prediction",
    skill: "Grammar",
    kind: "type",
    instructions: "Complete the predictions with one word.",
    questions: written([
      ["Look at the time! We're ___ to be late.", "going"],
      ["It's very cold. I think it's going to ___ tonight.", "snow"],
      ["___ she going to be famous?", "Is"],
      ["You ___ going to fall in love. (+)", "are"],
      ["He's not going ___ win.", "to"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("It's going to *raining.", "going to + verb (rain)."),
      mistake("*Do I going to be rich?", "Am I going to…?"),
      mistake("You *going to meet somebody new.", "You're going to…"),
      mistake("She's going to *gets married.", "going to + verb (get)."),
      mistake("I think it *are going to snow.", "it's going to…"),
    ],
  },
  {
    title: "It's written in the cards",
    skill: "Reading",
    kind: "reading",
    instructions: "Read Part 3 of the story. Answer the questions.",
    questions: [
      read("What's the second card?", ["A house", "A heart", "A star", "Money"]),
      read("Why is this a problem for Jane?", ["Her boyfriend works here and can't move.", "She doesn't like houses.", "She has no money.", "She can't travel."]),
      read("What does the third card mean?", ["She's going to fall in love.", "She's going to move.", "She's going to be lucky.", "She's going to get a new job."]),
      read("Where did Jane meet Jim?", ["At a party", "At work", "In New York", "At the fortune teller's"]),
      read("Whose idea was it to see Madame Yolanda?", ["Jim's", "Jane's", "Her boyfriend's", "Her mother's"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the story again. Are the sentences true or false?",
    questions: [
      tf("Jane is going to move to another country.", true),
      tf("Jim is Jane's boyfriend.", false, "Jim is a man she met at a party."),
      tf("Jim is an actor from New York.", true),
      tf("Jim met Jane last year.", false, "Last month."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Am I going to fall in love?",
      "You're going to be very happy.",
      "I think it's going to snow tonight.",
      "I'm going to tell you about your future.",
      "Are we going to stay together?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Your first card is a star. You're going to become famous.",
      "Am I going to fall in love?",
      "Look at those clouds. It's going to rain.",
      "Don't worry. I'm sure of it.",
      "I believe it's a good idea.",
    ]),
  },
];
