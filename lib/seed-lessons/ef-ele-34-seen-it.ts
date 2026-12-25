/**
 * EF-ELE (English File Elementary), 34-dars — «I've seen it ten times!».
 * Noto'g'ri fe'llarning uchinchi shakli (seen, read, given, left …),
 * kino, kitob va serial so'zlari, gap urg'usi.
 * Grammatika: present perfect (have / has + past participle), ever / never.
 * English File 4th ed. Elementary, 12A asosida: tinglash mashqlarida kitob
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

export const EF_ELE_34_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("👀", "seen", "siːn|siin", "fe'l", "Ko'rgan (see — saw — seen)", "Past participle of see.", "Have you seen Game of Thrones? — No, but I've read the books. I've seen the first film.", "«Taxtlar o'yini»ni ko'rganmisan? — Yo'q, lekin kitoblarini o'qiganman. Birinchi filmni ko'rganman."),
      w("📖", "read", "red|red", "fe'l", "O'qigan (read — read — read)", "Past participle of read (pronounced /red/).", "I've read the book twice.", "Kitobni ikki marta o'qiganman."),
      w("👂", "heard", "hɜːd|hood", "fe'l", "Eshitgan (hear — heard — heard)", "Past participle of hear.", "I've heard of it, but I haven't seen it.", "U haqida eshitganman, lekin ko'rmaganman."),
      w("🛍️", "bought", "bɔːt|boot", "fe'l", "Sotib olgan (buy — bought — bought)", "Past participle of buy.", "Tim's bought some tickets for the match.", "Tim o'yinga chipta sotib olibdi."),
      w("🍂", "fallen", "ˈfɔːlən|foolan", "fe'l", "Yiqilgan, tushgan (fall — fell — fallen)", "Past participle of fall.", "Ben's fallen in love with Sally.", "Ben Sallini sevib qolibdi."),
      w("🎁", "given", "ˈɡɪvn|givn", "fe'l", "Bergan (give — gave — given)", "Past participle of give.", "I've given my old computer to my brother.", "Eski kompyuterimni ukamga berdim."),
      w("👜", "left", "left|left", "fe'l", "Qoldirgan, ketgan (leave — left — left)", "Past participle of leave.", "Oh no! I've left my bag on the train.", "Voy! Sumkamni poyezdda qoldiribman."),
      w("🗣️", "told", "təʊld|tould", "fe'l", "Aytgan (tell — told — told)", "Past participle of tell.", "Have you told Mike about the party?", "Mayga ziyofat haqida aytdingmi?"),
      w("😴", "fall asleep", "ˌfɔːl əˈsliːp|fool asliip", "ibora", "Uxlab qolmoq", "Start sleeping.", "Have you ever fallen asleep in the cinema? I sometimes fall asleep in front of the TV.", "Hech kinoteatrda uxlab qolganmisan? Men ba'zan televizor oldida uxlab qolaman."),
      w("😢", "cry", "kraɪ|kray", "fe'l", "Yig'lamoq", "Have tears coming from your eyes.", "Have you ever cried in a film? I always cry at the end.", "Hech filmda yig'laganmisan? Men doim oxirida yig'layman."),
      w("🎬", "ever", "ˈevə|eva", "ravish", "Hech (qachondir)", "At any time in your life.", "Have you ever been to London?", "Hech Londonda bo'lganmisan?"),
      w("🚫", "never", "ˈnevə|neva", "ravish", "Hech qachon", "Not at any time.", "I've never opened a bank account.", "Hech qachon bank hisobi ochmaganman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📚", "novel", "ˈnɒvl|novl", "ot", "Roman", "A long story in a book.", "Have you ever read a Japanese novel?", "Hech yapon romanini o'qiganmisan?"),
      w("📺", "TV series", "ˌtiː ˈviː ˌsɪəriːz|tii vii siariiz", "ot", "Teleserial", "A programme with a lot of episodes.", "Have you watched the TV series?", "Teleserialni ko'rganmisan?"),
      w("🎞️", "episode", "ˈepɪsəʊd|episoud", "ot", "Qism, seriya", "One part of a TV series.", "Have you seen the last episode?", "Oxirgi qismini ko'rdingmi?"),
      w("🗓️", "season", "ˈsiːzn|siizn", "ot", "Mavsum (serialda)", "A group of episodes of a TV series.", "The first season was the best.", "Birinchi mavsum eng zo'ri edi."),
      w("💬", "subtitles", "ˈsʌbtaɪtlz|sabtaytlz", "ot", "Subtitrlar", "The words of a film written at the bottom of the screen.", "Have you ever seen a film in English with subtitles?", "Hech subtitrli ingliz filmini ko'rganmisan?"),
      w("🎶", "soundtrack", "ˈsaʊndtræk|saundtrek", "ot", "Saundtrek, film musiqasi", "The music of a film.", "I bought the soundtrack after I saw the film.", "Filmni ko'rgandan keyin uning musiqasini sotib oldim."),
      w("🎧", "audiobook", "ˈɔːdiəʊbʊk|oodioubuk", "ot", "Audiokitob", "A book that somebody reads and you listen to.", "Have you ever listened to an audiobook?", "Hech audiokitob tinglaganmisan?"),
      w("🎭", "act", "ækt|ekt", "fe'l", "Rol o'ynamoq", "Be in a play or film.", "I'd love to act in a film.", "Filmda rol o'ynashni juda xohlardim."),
      w("🎅", "believe in", "bɪˈliːv ɪn|biliiv in", "ibora", "...ga ishonmoq", "Think something exists.", "Did you believe in Father Christmas when you were a child?", "Bolaligingda Qorbobo borligiga ishonganmisan?"),
      w("🏀", "team sport", "ˈtiːm ˌspɔːt|tiim spoot", "ibora", "Jamoaviy sport", "A sport you play in a team, e.g. football.", "Basketball is my favourite team sport.", "Basketbol — mening sevimli jamoaviy sportim."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("✌️", "twice", "twaɪs|tways", "ravish", "Ikki marta", "Two times.", "Have you read the book? — Yes, I have. I've read it twice.", "Kitobni o'qiganmisan? — Ha. Ikki marta o'qiganman."),
      w("🔟", "ten times", "ˌten ˈtaɪmz|ten taymz", "ibora", "O'n marta", "On ten occasions.", "I've seen Blade Runner ten times!", "«Blade Runner»ni o'n marta ko'rganman!"),
      w("🍿", "more than once", "ˌmɔː ðən ˈwʌns|moo zan wans", "ibora", "Bir martadan ko'p", "Two or more times.", "Have you ever read a book more than once?", "Hech bir kitobni bir martadan ko'p o'qiganmisan?"),
      w("🎟️", "the cinema", "ðə ˈsɪnəmə|za sinama", "ot", "Kinoteatr", "A place where you watch films on a big screen.", "Have you ever left the cinema before the end of a film?", "Hech film tugamasdan kinoteatrdan chiqib ketganmisan?"),
      w("📰", "the news", "ðə ˈnjuːz|za nyuuz", "ot", "Yangilik", "New information about something.", "We've heard the news — congratulations!", "Yangilikni eshitdik — tabriklaymiz!"),
      w("🛑", "stop watching", "ˌstɒp ˈwɒtʃɪŋ|stop woching", "ibora", "Ko'rishni to'xtatmoq", "Not watch any more.", "I want to stop watching that series. It's boring.", "U serialni ko'rishni to'xtatmoqchiman. U zerikarli."),
      w("✅", "Yes, I have", "ˌjes aɪ ˈhæv|yes ay hev", "ibora", "Ha, ...ganman", "Short positive answer to Have you…?", "Have you seen it? — Yes, I have.", "Uni ko'rganmisan? — Ha, ko'rganman."),
      w("❌", "No, I haven't", "ˌnəʊ aɪ ˈhævnt|nou ay hevnt", "ibora", "Yo'q, ...maganman", "Short negative answer to Have you…?", "Have you read the books? — No, I haven't. They're really long!", "Kitoblarni o'qiganmisan? — Yo'q. Ular juda uzun!"),
      w("🌍", "travel to another continent", "ˌtrævl tu əˌnʌðə ˈkɒntɪnənt|trevl tu anaza kontinant", "ibora", "Boshqa qit'aga sayohat qilmoq", "Go to Africa, America, etc. from your continent.", "I want to travel to another continent one day.", "Bir kun boshqa qit'aga sayohat qilmoqchiman."),
    ],
  },
];

const BLOG = `MY FILM DIARY
I love films. I've seen more than five hundred films in my life, and I've watched some of them more than once. My favourite is an old Uzbek comedy — I've seen it ten times!
I've never fallen asleep in the cinema, but I've left the cinema before the end of a film twice, because the films were really boring.
I've read a lot of books too. Usually the book is better than the film, but not always. I haven't read the Harry Potter books, but I've seen all the films.
This year I've started a new hobby — I've bought a small camera and I've made two short films with my friends. We haven't shown them to anybody yet!`;
const read = reading(BLOG);
const tf = trueFalse(BLOG);

export const EF_ELE_34_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Have you seen Game of Thrones? — No, but I've read the books.", ["Have you seen Game of Thrones? — No, but I've read the books.", "Did you see Game of Thrones? — No, but I read the books.", "Have you seen Game of Thrones? — Yes, and I've read the books.", "Have you read Game of Thrones? — No, but I've seen the series."]),
      listen("I've seen it ten times!", ["I've seen it ten times!", "I saw it ten times!", "I've seen it two times!", "I haven't seen it!"]),
      listen("Oh no! I've left my bag on the train.", ["Oh no! I've left my bag on the train.", "Oh no! I left my bag on the train.", "Oh no! I've lost my bag on the train.", "Oh no! I've left my bag on the bus."]),
      listen("Have you ever cried in a film?", ["Have you ever cried in a film?", "Did you cry in the film?", "Have you ever cried at a film?", "Have you ever tried a film?"]),
      listen("She's never seen X-Men.", ["She's never seen X-Men.", "She's seen X-Men.", "She never saw X-Men.", "She's never read X-Men."]),
    ],
  },
  {
    title: "Three conversations",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to three conversations. Choose the missing phrase.",
    questions: [
      gaps(track("12.1"), [
        ["The first Jurassic Park is on TV tonight. ___?", "Have you seen it", "Did you see it", "Have you read it"],
        ["___. And I've read the book.", "Yes, I have", "No, I haven't", "Yes, I did"],
        ["Have you read the Game of Thrones books? — ___. They're really long!", "No, I haven't", "Yes, I have", "No, I didn't"],
        ["I've heard of it, but ___. I've read the book.", "I haven't seen it", "I've seen it", "I didn't see it"],
      ]),
    ],
  },
  {
    title: "Have you seen The Martian?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the conversation. Choose the missing word.",
    questions: [
      gaps(track("12.3"), [
        ["Have you seen The ___?", "Martian", "Matrix", "Mummy"],
        ["No, I ___.", "haven't", "didn't", "don't"],
        ["Have you read the ___?", "book", "books", "story"],
        ["Yes, I have. I've read it ___.", "twice", "once", "three times"],
      ]),
    ],
  },
  {
    title: "Films, books and TV",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to six people (A–F) answering questions about films, books and TV. Answer the questions.",
    questions: [
      hearing(track("12.6"))("A: What does A listen to in the car?", ["Audiobooks", "The radio", "Music", "The news"]),
      hearing(track("12.6"))("B: How many times has B seen Blade Runner?", ["At least ten times", "Twice", "Three times", "Once"]),
      hearing(track("12.6"))("C: Where has C fallen asleep?", ["In front of the TV — never in the cinema", "In the cinema", "On a train", "Never anywhere"]),
      hearing(track("12.6"))("D: How many episodes of Downton Abbey did D watch one after another?", ["Four", "Two", "Ten", "Twelve"]),
      hearing(track("12.6"))("E: Why doesn't E read books more than once?", ["It takes a long time to finish a book.", "E doesn't like books.", "E prefers films.", "E forgets them."]),
      hearing(track("12.6"))("F: What did F buy after seeing a film?", ["The soundtrack", "The book", "A DVD", "A poster"]),
    ],
  },
  {
    title: "Irregular past participles",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the infinitives to the past participles.",
    questions: pairs([
      ["see|seen", "buy|bought", "fall|fallen", "give|given"],
      ["hear|heard", "leave|left", "tell|told", "read|read"],
    ]),
  },
  {
    title: "Present perfect",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I ___ seen that film.", ["'ve", "'s", "did", "am"]),
      say("She ___ read the book.", ["has", "have", "did", "is"]),
      say("___ you ever been to London?", ["Have", "Did", "Has", "Are"]),
      say("Have you seen it? — No, I ___.", ["haven't", "didn't", "don't", "hasn't"]),
      say("Ben's ___ in love with Sally.", ["fallen", "fell", "fall", "falled"]),
      say("We've ___ the news — congratulations!", ["heard", "hear", "heared", "hearing"]),
      say("I've never ___ a bank account.", ["opened", "open", "opening", "opens"]),
    ],
  },
  {
    title: "Write the past participle",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the past participle of the verb in brackets.",
    questions: written([
      ["Have you ever ___ a Japanese novel? (read)", "read"],
      ["Tim's ___ some tickets for the match. (buy)", "bought"],
      ["Have you ___ Mike about the party? (tell)", "told"],
      ["I've ___ my old computer to my brother. (give)", "given"],
      ["I've never ___ a flight online. (book)", "booked"],
      ["She's never ___ in a play. (act)", "acted"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I've *saw that film three times.", "Past participle of see → seen."),
      mistake("She *have read all his books.", "she → has."),
      mistake("*Did you ever been to Paris?", "Have you ever been…?"),
      mistake("Have you seen it? — No, I *didn't.", "Short answer → No, I haven't."),
      mistake("I've never *eat sushi.", "Past participle → eaten."),
    ],
  },
  {
    title: "My film diary",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the blog. Answer the questions.",
    questions: [
      read("How many films has the writer seen?", ["More than five hundred", "Ten", "Fifty", "Two hundred"]),
      read("How many times has the writer seen the Uzbek comedy?", ["Ten times", "Twice", "Once", "Five hundred times"]),
      read("Why did the writer leave the cinema early?", ["The films were really boring.", "The writer fell asleep.", "He felt ill.", "The cinema was cold."]),
      read("What has the writer bought this year?", ["A small camera", "A TV", "The Harry Potter books", "A cinema ticket"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the blog again. Are the sentences true or false?",
    questions: [
      tf("The writer has fallen asleep in the cinema.", false, "The writer has never fallen asleep in the cinema."),
      tf("The writer hasn't read the Harry Potter books.", true),
      tf("The writer has made two short films.", true),
      tf("A lot of people have seen the short films.", false, "They haven't shown them to anybody yet."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Have you ever cried in a film?",
      "I've read the book twice.",
      "She's never seen a Bond film.",
      "Have you told Mike about the party?",
      "I've left my bag on the train.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Copy the rhythm.",
    questions: phrases([
      "Have you seen The Martian?",
      "No, I haven't.",
      "Have you read the book?",
      "Yes, I have. I've read it twice.",
      "I've never fallen asleep in the cinema.",
    ]),
  },
];
