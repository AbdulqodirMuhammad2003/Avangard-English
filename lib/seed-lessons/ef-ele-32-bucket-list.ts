/**
 * EF-ELE (English File Elementary), 32-dars — «Experiences or things?».
 * Infinitiv oladigan fe'llar (decide, forget, hope, need, plan, promise …),
 * «bucket list» orzular ro'yxati, kuchsiz «to» talaffuzi.
 * Grammatika: verb + to + infinitive; would like to.
 * English File 4th ed. Elementary, 11B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_32_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🤔", "decide", "dɪˈsaɪd|disayd", "fe'l", "Qaror qilmoq", "Choose what to do after thinking.", "You need to decide today.", "Bugun qaror qilishing kerak."),
      w("🙈", "forget", "fəˈɡet|faget", "fe'l", "Unutmoq", "Not remember (past: forgot).", "Don't forget to call me!", "Menga qo'ng'iroq qilishni unutma!"),
      w("🤞", "hope", "həʊp|houp", "fe'l", "Umid qilmoq", "Want something to happen and think it's possible.", "I hope to meet a famous person one day.", "Bir kun mashhur odam bilan uchrashishga umid qilaman."),
      w("📚", "learn", "lɜːn|loon", "fe'l", "O'rganmoq", "Get new knowledge or a new skill.", "I want to learn to swim.", "Suzishni o'rganmoqchiman."),
      w("❗", "need", "niːd|niid", "fe'l", "Kerak bo'lmoq, muhtoj bo'lmoq", "Must have or do something.", "I need to buy a new phone.", "Menga yangi telefon olish kerak."),
      w("📝", "plan", "plæn|plen", "fe'l", "Rejalashtirmoq", "Decide what you are going to do.", "We plan to visit my aunt in May.", "May oyida xolamnikiga borishni rejalashtiryapmiz."),
      w("🤙", "promise", "ˈprɒmɪs|promis", "fe'l", "Va'da bermoq", "Say that you will certainly do something.", "I promise to help you.", "Senga yordam berishga va'da beraman."),
      w("🧠", "remember", "rɪˈmembə|rimemba", "fe'l", "Esda tutmoq, eslamoq", "Not forget.", "Remember to buy her a present!", "Unga sovg'a olishni esdan chiqarma!"),
      w("💪", "try", "traɪ|tray", "fe'l", "Harakat qilmoq, urinmoq", "Make an effort to do something.", "Try to speak English in class.", "Darsda ingliz tilida gapirishga harakat qil."),
      w("🙏", "want", "wɒnt|wont", "fe'l", "Xohlamoq", "Would like to have or do.", "I want to know your plans.", "Rejalaringni bilmoqchiman."),
      w("😊", "would like to", "wʊd ˈlaɪk tə|wud layk ta", "ibora", "...ni xohlardim", "A polite way to say want to.", "I would like to learn Chinese.", "Xitoy tilini o'rganishni xohlardim."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🪣", "bucket list", "ˈbʌkɪt ˌlɪst|bakit list", "ibora", "Orzular ro'yxati", "A list of things you want to do before you die.", "Travelling to India is number one on my bucket list.", "Hindistonga sayohat — orzular ro'yxatimda birinchi raqam."),
      w("🌠", "make a dream come true", "ˌmeɪk ə ˈdriːm kʌm ˈtruː|meyk a driim kam truu", "ibora", "Orzuni ro'yobga chiqarmoq", "Do what you always wanted to do.", "This year I want to make a dream come true.", "Bu yil bir orzuni ro'yobga chiqarmoqchiman."),
      w("🐴", "ride a horse", "ˌraɪd ə ˈhɔːs|rayd a hoos", "ibora", "Ot minmoq", "Sit on a horse and travel.", "I'd like to ride a horse on the beach.", "Sohilda ot minishni xohlardim."),
      w("🎸", "play the guitar", "ˌpleɪ ðə ɡɪˈtɑː|pley za gitaa", "ibora", "Gitara chalmoq", "Make music with a guitar.", "Learn to play the guitar.", "Gitara chalishni o'rgan."),
      w("🤿", "dive", "daɪv|dayv", "fe'l", "Suvga sho'ng'imoq", "Swim under the water.", "Learn to dive and take underwater photos.", "Sho'ng'ishni va suv ostida suratga olishni o'rgan."),
      w("🏄", "windsurf", "ˈwɪndsɜːf|windsoof", "fe'l", "Vindsörfing qilmoq", "Stand on a board with a sail on the water.", "Would you like to learn to windsurf?", "Vindsörfingni o'rganishni xohlaysanmi?"),
      w("🎤", "do karaoke", "ˌduː ˌkæriˈəʊki|duu keriouki", "ibora", "Karaoke kuylamoq", "Sing songs with music and words on a screen.", "Let's do karaoke on Friday!", "Juma kuni karaoke qilaylik!"),
      w("🎪", "festival", "ˈfestɪvl|festivl", "ot", "Festival, bayram", "A big event with music, food, etc.", "Go to a festival or an outdoor concert.", "Festival yoki ochiq havodagi konsertga bor."),
      w("🏘️", "hometown", "ˈhəʊmtaʊn|houmtaun", "ot", "Ona shahar", "The town where you were born or grew up.", "Explore my hometown.", "Ona shahrimni kashf etish."),
      w("📖", "recipe", "ˈresəpi|resapi", "ot", "Retsept", "Instructions for cooking a dish.", "Cook every recipe in a cookbook.", "Oshpazlik kitobidagi har bir retseptni pishirish."),
      w("😱", "scare", "skeə|skea", "fe'l", "Qo'rqitmoq", "Make somebody afraid.", "Snakes scare me.", "Ilonlar meni qo'rqitadi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌍", "experience", "ɪkˈspɪəriəns|ikspiarians", "ot", "Tajriba, taassurot", "Something that happens to you and you remember.", "The trip was a great experience.", "Sayohat ajoyib taassurot bo'ldi."),
      w("💰", "save money", "ˌseɪv ˈmʌni|seyv mani", "ibora", "Pul yig'moq", "Keep money and not spend it.", "First, I worked for six months to save money.", "Avval pul yig'ish uchun olti oy ishladim."),
      w("🏖️", "working holiday", "ˌwɜːkɪŋ ˈhɒlədeɪ|wooking holadey", "ibora", "Ishlab dam olish (viza)", "A visa to travel and work in another country.", "She went to Australia on a working holiday visa.", "U Avstraliyaga «ishlab dam olish» vizasi bilan bordi."),
      w("🔁", "routine", "ruːˈtiːn|ruutiin", "ot", "Kundalik tartib", "The things you do at the same time every day.", "I was happy to have a routine again.", "Yana kundalik tartibim borligidan xursand edim."),
      w("🙋", "volunteer", "ˌvɒlənˈtɪə|volantia", "ot", "Ko'ngilli", "A person who works without money to help.", "Sometimes she works as a volunteer.", "U ba'zan ko'ngilli bo'lib ishlaydi."),
      w("✈️", "abroad", "əˈbrɔːd|abrood", "ravish", "Chet elda", "In or to another country.", "She works sometimes here, sometimes abroad.", "U goh shu yerda, goh chet elda ishlaydi."),
      w("💡", "imagine", "ɪˈmædʒɪn|imejin", "fe'l", "Tasavvur qilmoq", "Make a picture in your mind.", "I couldn't imagine sitting in an office for forty years.", "Qirq yil ofisda o'tirishni tasavvur ham qila olmasdim."),
      w("🔒", "lock the door", "ˌlɒk ðə ˈdɔː|lok za doo", "ibora", "Eshikni qulflamoq", "Close the door with a key.", "Don't forget to lock the door.", "Eshikni qulflashni unutma."),
      w("🪴", "look after", "ˌlʊk ˈɑːftə|luk aafta", "ibora", "Qarab turmoq, g'amxo'rlik qilmoq", "Take care of somebody or something.", "Can you look after my cat?", "Mushugimga qarab tura olasanmi?"),
      w("🐍", "Why not?", "ˌwaɪ ˈnɒt|way not", "ibora", "Nega?", "Ask the reason for a negative answer.", "Would you like to go to Australia? — No, I wouldn't. — Why not?", "Avstraliyaga borishni xohlaysanmi? — Yo'q. — Nega?"),
    ],
  },
];

const BLOG = `MY BUCKET LIST — by Malika, 24, from Fergana
Last year I decided to make a bucket list of twenty things I wanted to do. I promised to do at least five of them before my birthday. These are the ones I did.
1. I learned to ride a horse. My uncle has two horses in his village, and he was very patient with me.
2. I went to a music festival in Tashkent with my best friend. We planned to stay for one day, but we stayed for three!
3. I tried to cook every recipe in my grandmother's cookbook. I didn't finish — there are 300!
4. I worked as a volunteer at a children's hospital for a month.
5. I started to learn Korean. I hope to visit Seoul next year.
Now I need to make a new list. Would you like to help me?`;
const read = reading(BLOG);
const tf = trueFalse(BLOG);

export const EF_ELE_32_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear. Notice how to is pronounced.",
    questions: [
      listen("Would you like to learn a new language? — Yes, I want to learn Chinese.", ["Would you like to learn a new language? — Yes, I want to learn Chinese.", "Do you like learning languages? — Yes, I like learning Chinese.", "Would you like to learn a new language? — No, I don't want to.", "Would you like to learn Chinese? — Yes, I want to learn a new language."]),
      listen("I decided to go to Australia.", ["I decided to go to Australia.", "I decided to go to Austria.", "I need to go to Australia.", "I decide to go to Australia."]),
      listen("Oh no! I forgot to lock the door!", ["Oh no! I forgot to lock the door!", "Oh no! I forgot to close the door!", "Oh no! I forget to lock the door!", "Don't forget to lock the door!"]),
      listen("I'm planning to have a holiday soon.", ["I'm planning to have a holiday soon.", "I planned to have a holiday soon.", "I'm planning a holiday soon.", "I'm hoping to have a holiday soon."]),
      listen("She promised to help me.", ["She promised to help me.", "She promises to help me.", "She hoped to help me.", "She promised to call me."]),
    ],
  },
  {
    title: "Would you like to go to Australia?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the conversation. Choose the missing word.",
    questions: [
      gaps(track("11.8"), [
        ["Would you like to go to ___?", "Australia", "Austria", "America"],
        ["No, I ___.", "wouldn't", "don't", "won't"],
        ["Why ___?", "not", "no", "don't"],
        ["Because I don't like snakes or ___.", "insects", "spiders", "animals"],
      ]),
    ],
  },
  {
    title: "Bucket list verbs",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the words.",
    questions: pairs([
      ["make|a list", "ride|a horse", "learn|a language", "go|for a walk"],
      ["make|a dream come true", "cook|a recipe", "get|in a taxi", "play|the guitar"],
    ]),
  },
  {
    title: "Verbs + to",
    skill: "Grammar",
    kind: "choice",
    instructions: "Complete the sentences with a verb in the past tense.",
    questions: [
      say("It was my mum's birthday — luckily I ___ to buy her a present!", ["remembered", "forgot", "learned", "tried"]),
      say("They looked at some places on the internet and finally they ___ to go to Sicily.", ["decided", "forgot", "learned", "remembered"]),
      say("Oh no! I ___ to lock the door!", ["forgot", "remembered", "decided", "learned"]),
      say("I ___ hard to open the bottle, but I couldn't.", ["tried", "planned", "needed", "wanted"]),
      say("She ___ to swim when she was eight years old.", ["learned", "forgot", "needed", "remembered"]),
      say("We ___ to have good weather, but unfortunately it rained.", ["hoped", "forgot", "learned", "promised"]),
      say("My neighbour ___ to look after my plants while I was on holiday.", ["promised", "learned", "hoped", "needed"]),
      say("I went to the bank because I ___ to talk to the manager.", ["needed", "forgot", "learned", "remembered"]),
    ],
  },
  {
    title: "to or not?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I want ___ a new car.", ["to buy", "buy", "buying", "to buying"]),
      say("Would you like ___ to the cinema?", ["to come", "come", "coming", "to coming"]),
      say("She decided ___ her job.", ["to leave", "leave", "leaving", "left"]),
      say("We need ___ some milk.", ["to get", "get", "getting", "got"]),
      say("Learn ___ the guitar.", ["to play", "play", "playing", "to playing"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write to + the verb in brackets.",
    questions: written([
      ["I'd like ___ Japan one day. (visit)", "to visit"],
      ["Don't forget ___ me! (call)", "to call"],
      ["He promised ___ early. (come)", "to come"],
      ["We're planning ___ a flat. (rent)", "to rent"],
      ["I hope ___ you soon. (see)", "to see"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I want *go home.", "want to go."),
      mistake("She decided *learning Spanish.", "decided to learn."),
      mistake("Would you like *come with us?", "would like to come."),
      mistake("I need *to buying a new phone.", "need to buy."),
      mistake("He forgot to *locked the door.", "to + verb: to lock."),
      mistake("We hope *visit you next year.", "hope to visit."),
    ],
  },
  {
    title: "My bucket list",
    skill: "Reading",
    kind: "reading",
    instructions: "Read Malika's blog. Answer the questions.",
    questions: [
      read("How many things did Malika promise to do before her birthday?", ["At least five", "Twenty", "Three", "One hundred"]),
      read("Who helped her to ride a horse?", ["Her uncle", "Her grandmother", "Her best friend", "A volunteer"]),
      read("How long did she stay at the festival?", ["Three days", "One day", "A week", "A month"]),
      read("Why didn't she finish the cookbook?", ["There are 300 recipes.", "She can't cook.", "She lost the book.", "She was too busy."]),
      read("Where does she hope to go next year?", ["Seoul", "Tashkent", "Fergana", "Australia"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the blog again. Are the sentences true or false?",
    questions: [
      tf("Malika's bucket list had twenty things on it.", true),
      tf("She planned to stay at the festival for three days.", false, "She planned to stay for one day."),
      tf("She worked as a volunteer at a children's hospital.", true),
      tf("She doesn't need to make a new list.", false, "She needs to make a new list."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Would you like to learn a new language?",
      "I decided to go to Australia.",
      "Don't forget to lock the door.",
      "I need to save some money.",
      "We're planning to go to a festival.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Say to with a weak /tə/.",
    questions: phrases([
      "Would you like to go to Australia?",
      "No, I wouldn't.",
      "Because I don't like snakes or insects.",
      "I want to learn to play the guitar.",
      "I hope to make my dream come true.",
    ]),
  },
];
