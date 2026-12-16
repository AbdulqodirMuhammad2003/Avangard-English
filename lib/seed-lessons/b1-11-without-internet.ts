/**
 * B1, 11-dars — «Living without the internet». Internetdagi ishlar (download,
 * share photos, log out …), internetsiz bir kun, uchrashuv rejalari.
 * Grammatika: kelajak rejalari — going to va present continuous.
 * Navigate B1, 4.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_11_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🌐", "go online", "ˌɡəʊ ˌɒnˈlaɪn|gou onlayn", "ibora", "Internetga kirmoq", "Start using the internet.", "Why don't you go online to book the hotel?", "Mehmonxonani band qilish uchun internetga kirsang-chi?"),
      w("⬇️", "download", "ˌdaʊnˈləʊd|daunloud", "fe'l", "Yuklab olmoq", "Move files from the internet to your phone or computer.", "You can download this app for free.", "Bu ilovani bepul yuklab olsangiz bo'ladi."),
      w("📤", "share", "ʃeə|shea", "fe'l", "Ulashmoq, bo'lishmoq", "Let other people see or use something.", "I only share photos with my family.", "Men rasmlarni faqat oilam bilan ulashaman."),
      w("🔄", "update", "ˌʌpˈdeɪt|apdeyt", "fe'l", "Yangilamoq", "Add new information to something.", "How often do you update your page?", "Sahifangizni qanchalik tez-tez yangilaysiz?"),
      w("📌", "post", "pəʊst|poust", "fe'l", "(Internetga) joylamoq", "Put something on a website.", "I'm going to post the photos on our website.", "Rasmlarni saytimizga joylamoqchiman."),
      w("📱", "social media", "ˌsəʊʃl ˈmiːdiə|soushl miidia", "ot", "Ijtimoiy tarmoqlar", "Websites and apps where people share things.", "I use social media all the time.", "Men doim ijtimoiy tarmoqlardan foydalanaman."),
      w("🛒", "shop online", "ˌʃɒp ˌɒnˈlaɪn|shop onlayn", "ibora", "Internetdan xarid qilmoq", "Buy things on the internet.", "I like to shop online because it's quick.", "Tez bo'lgani uchun internetdan xarid qilishni yoqtiraman."),
      w("🏦", "online banking", "ˌɒnlaɪn ˈbæŋkɪŋ|onlayn benking", "ot", "Onlayn bank xizmati", "Looking after your money on the internet.", "How often do you do online banking?", "Onlayn bankdan qanchalik tez-tez foydalanasiz?"),
      w("🚪", "log out", "ˌlɒɡ ˈaʊt|log aut", "fe'l", "Tizimdan chiqmoq", "Stop using a website with your name and password.", "Make sure you log out when you have finished.", "Tugatgach, albatta tizimdan chiqing."),
      w("📰", "read the news", "ˌriːd ðə ˈnjuːz|riid za nyuuz", "ibora", "Yangiliklarni o'qimoq", "Find out what is happening in the world.", "I read the news on my phone every morning.", "Har kuni ertalab yangiliklarni telefonimda o'qiyman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📧", "check my emails", "ˌtʃek maɪ ˈiːmeɪlz|chek may iimeylz", "ibora", "Pochtamni tekshirmoq", "Look to see if I have new emails.", "I check my emails as soon as I wake up.", "Uyg'onishim bilan pochtamni tekshiraman."),
      w("🗂️", "deal with", "ˈdiːl wɪð|diil wiz", "fe'l", "Shug'ullanmoq, hal qilmoq", "Do what is necessary about something.", "I need to deal with these emails today.", "Bugun shu xatlar bilan shug'ullanishim kerak."),
      w("🔬", "do research", "ˌduː rɪˈsɜːtʃ|duu risooch", "ibora", "Izlanish olib bormoq", "Try to find information about a subject.", "I do research online before I buy anything expensive.", "Qimmat narsa olishdan oldin internetda izlanaman."),
      w("💬", "chat online", "ˌtʃæt ˌɒnˈlaɪn|chet onlayn", "ibora", "Internetda suhbatlashmoq", "Write messages to people on the internet.", "We chat online every evening.", "Har kuni kechqurun internetda suhbatlashamiz."),
      w("📴", "switch off", "ˌswɪtʃ ˈɒf|swich of", "fe'l", "O'chirmoq; dam olmoq", "Stop a machine; or stop thinking about work.", "I can't switch off after a busy day.", "Band kundan keyin ishni o'ylashdan to'xtay olmayman."),
      w("🥺", "miss", "mɪs|mis", "fe'l", "Yetishmasligini his qilmoq", "Feel sad because you don't have something.", "Would you miss your phone for a day?", "Telefoningizsiz bir kun qiynalarmidingiz?"),
      w("⏳", "waste time", "ˌweɪst ˈtaɪm|weyst taym", "ibora", "Vaqtni behuda sarflamoq", "Use time badly.", "I waste time online when I should be studying.", "O'qishim kerak paytda internetda vaqtimni behuda sarflayman."),
      w("🛏️", "have an early night", "ˌhæv ən ˌɜːli ˈnaɪt|hev an ooli nayt", "ibora", "Erta yotmoq", "Go to bed earlier than usual.", "I'm tired, so I'm going to have an early night.", "Charchadim, shuning uchun erta yotmoqchiman."),
      w("👗", "fashion show", "ˈfæʃn ʃəʊ|feshn shou", "ot", "Moda namoyishi", "An event where models wear new clothes.", "She's visiting a fashion show this morning.", "U bugun ertalab moda namoyishiga boradi."),
      w("🤝", "colleague", "ˈkɒliːɡ|koliig", "ot", "Hamkasb", "A person who works with you.", "I'm having lunch with a colleague at one.", "Soat birda hamkasbim bilan tushlik qilaman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🎉", "reunion", "ˌriːˈjuːniən|riiyuunian", "ot", "(Sinfdoshlar) uchrashuvi", "A party for people who haven't met for a long time.", "I'm organizing a school reunion in July.", "Men iyulda sinfdoshlar uchrashuvini uyushtiryapman."),
      w("📋", "organize", "ˈɔːɡənaɪz|ooganayz", "fe'l", "Uyushtirmoq", "Plan an event and make it happen.", "Who is going to organize the party?", "Bazmni kim uyushtiradi?"),
      w("🗓️", "appointment", "əˈpɔɪntmənt|apoyntmant", "ot", "Belgilangan uchrashuv, qabul", "A time when you agree to meet somebody.", "I've got an appointment at the dentist's at four.", "Soat to'rtda tish shifokori qabuliga yozilganman."),
      w("📅", "book", "bʊk|buk", "fe'l", "Band qilmoq", "Arrange to have or use something later.", "I'm going to book a table for six people.", "Olti kishilik stol band qilmoqchiman."),
      w("🎸", "live band", "ˌlaɪv ˈbænd|layv bend", "ot", "Jonli musiqa guruhi", "Musicians who play in front of people.", "There's going to be a live band at the wedding.", "To'yda jonli musiqa guruhi bo'ladi."),
      w("📍", "venue", "ˈvenjuː|venyuu", "ot", "Tadbir o'tadigan joy", "A place where an event happens.", "The hotel is a perfect venue for our party.", "Mehmonxona bazmimiz uchun ajoyib joy."),
      w("🗳️", "vote", "vəʊt|vout", "fe'l", "Ovoz bermoq", "Choose something by putting up your hand or writing.", "Everyone can vote for the best photo.", "Hamma eng yaxshi rasm uchun ovoz berishi mumkin."),
      w("🆓", "Are you free", "ˌɑː ju ˈfriː|aa yu frii", "ibora", "Vaqtingiz bormi", "Have you got time?", "Are you free on Saturday evening?", "Shanba kuni kechqurun vaqtingiz bormi?"),
      w("😮", "What a lovely surprise", "wɒt ə ˌlʌvli səˈpraɪz|wot a lavli saprayz", "ibora", "Qanday yoqimli kutilmagan hol", "We say it when something nice happens suddenly.", "What a lovely surprise! I didn't know you were here.", "Qanday yoqimli syurpriz! Shu yerdaligingni bilmagan edim."),
      w("🕰️", "for ages", "fər ˈeɪdʒɪz|far eyjiz", "ibora", "Anchadan beri", "For a very long time.", "I haven't seen you for ages!", "Seni anchadan beri ko'rmadim!"),
    ],
  },
];

const PLAN = `FAMILY OFFLINE WEEKEND
Next weekend the Yusupov family are doing something unusual. They're going to live without phones, computers and TV for two days! It was fourteen-year-old Sitora's idea.
«We all sit in the same room, but nobody talks,» she says. «So on Friday evening at eight, we're giving all our phones to Grandma. She's keeping them until Sunday night!»
On Saturday morning they're going hiking in the mountains with their neighbours, and they're having lunch at a tea house at one o'clock. The table is already booked. In the evening, Sitora's father is going to teach everyone to play chess. «I'm not going to check my emails,» he promises, «but I'm a bit nervous about it.»
And Sunday? «We haven't decided yet,» says her mother. «Perhaps we're going to bake something, or just read. I'm going to have a very long sleep!»`;
const read = reading(PLAN);

const tf = trueFalse(`Hi everyone!
The reunion is on 14th July at the River Hotel. We're meeting in the garden at 6 p.m. and dinner is at 7. Tom is bringing his old school photos, so you're going to laugh a lot! I'm going to book a band, but I need to know what music you like — please vote on our page before Friday. If you aren't coming, send me a message this week.
See you soon! Lena`);

export const B1_11_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. «Going to» often sounds like one word. Choose what you hear.",
    questions: [
      listen("I'm going to take some photos.", ["I'm going to take some photos.", "I'm going to make some photos.", "I'm taking some photos.", "I went to take some photos."]),
      listen("I'm going to book a live band.", ["I'm going to book a live band.", "I'm going to look for a band.", "I'm booking a live band.", "I'm going to book a big van."]),
      listen("We aren't going to watch a film.", ["We aren't going to watch a film.", "We are going to watch a film.", "We aren't watching a film.", "We weren't going to watch a film."]),
      listen("Are you doing anything tonight?", ["Are you doing anything tonight?", "Are you going anywhere tonight?", "What are you doing tonight?", "Are you doing anything on Friday?"]),
      listen("She's meeting a friend at one.", ["She's meeting a friend at one.", "She's eating with a friend at one.", "She meets a friend at one.", "She's meeting a friend at nine."]),
      listen("colleague", ["colleague", "college", "collect", "colour"]),
      listen("venue", ["venue", "menu", "value", "view"]),
      listen("share", ["share", "chair", "shirt", "shore"]),
    ],
  },
  {
    title: "Internet activities",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the nouns.",
    questions: pairs([
      ["download|an app", "update|your page", "check|your emails", "do|research"],
      ["log|out", "go|online", "share|photos with friends", "post|a comment on a website"],
    ]),
  },
  {
    title: "What are they doing?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the activity.",
    questions: [
      say("Karim is paying for his electricity on his phone.", ["He's doing online banking.", "He's chatting online.", "He's doing research.", "He's logging out."]),
      say("Lola is looking for information for her history project.", ["She's doing research.", "She's shopping online.", "She's sharing photos.", "She's deleting an app."]),
      say("Anvar is buying trainers on a website.", ["He's shopping online.", "He's reading the news.", "He's updating his page.", "He's doing online banking."]),
      say("Zara finishes on the library computer and closes her account.", ["She logs out.", "She goes online.", "She downloads it.", "She posts it."]),
      say("Timur has 40 emails. He is answering them one by one.", ["He's dealing with his emails.", "He's missing his emails.", "He's wasting his emails.", "He's downloading his emails."]),
    ],
  },
  {
    title: "Internet-free for a day",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Sylvie's podcast. Choose the correct answer.",
    questions: [
      hearing(track("4.1"))("What does Sylvie usually do before she goes to bed?", ["She checks social media, email and the weather.", "She reads a magazine.", "She phones her sister.", "She switches off her phone."]),
      hearing(track("4.1"))("Why is social media important for her?", ["She needs it for her job.", "Her family live abroad.", "She's studying it.", "She sells clothes online."]),
      hearing(track("4.1"))("How does she feel about the next day, at ten in the evening?", ["She's looking forward to being online again.", "She wants another day offline.", "She's worried about her emails.", "She's bored."]),
      hearing(track("4.1"))("What was good about the day?", ["She felt more relaxed.", "She finished a lot of work.", "She saved money.", "She wrote a new post."]),
      hearing(track("4.1"))("What did she do more of?", ["Spend time with family and friends", "Watch TV", "Take photos", "Listen to music"]),
    ],
  },
  {
    title: "Sylvie's plans",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("4.1"), [
        ["This morning I'm ___ a fashion show with colleagues.", "visiting", "going to visit", "watching"],
        ["Then I'm ___ a friend for lunch at one o'clock.", "meeting", "going to meet", "calling"],
        ["I'm ___ through some magazines this afternoon.", "going to look", "looking", "going to go"],
        ["I'm ___ my sister later on.", "going to see", "seeing", "going to call"],
        ["In future, I'm ___ a few things.", "going to change", "changing", "going to buy"],
        ["I'm not ___ with work emails outside work.", "going to deal", "dealing", "going to help"],
        ["I'm not ___ my phone all the time!", "going to check", "checking", "going to charge"],
      ]),
    ],
  },
  {
    title: "Lucas calls Sophie",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the phone call. Choose the correct answer.",
    questions: [
      hearing(track("4.2"))("Why is Lucas calling?", ["He's organizing a school reunion.", "He's getting married.", "He needs a hotel room.", "He's lost his phone."]),
      hearing(track("4.2"))("When is the event?", ["14th July", "4th July", "14th June", "Next Saturday"]),
      hearing(track("4.2"))("What is Lucas doing next week?", ["Visiting three hotels", "Booking a band", "Meeting Sophie", "Taking a holiday"]),
      hearing(track("4.2"))("Why is he going to post photos on the website?", ["So that everyone can vote", "So that people can buy them", "To find old friends", "To show the band"]),
      hearing(track("4.2"))("How did he find the old students?", ["Through Facebook", "Through the school", "He phoned everyone.", "He had their addresses."]),
      hearing(track("4.2"))("What time are some of them meeting next Saturday?", ["At 7.30", "At 7.00", "At 8.30", "At 6.30"]),
    ],
  },
  {
    title: "Family offline weekend",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("Who had the idea of an offline weekend?", ["Sitora", "Grandma", "The father", "The neighbours"]),
      read("What is happening on Friday at eight?", ["The family are giving Grandma their phones.", "They're going hiking.", "They're buying new phones.", "Grandma is cooking dinner."]),
      read("Which plan is already fixed?", ["Lunch on Saturday at a tea house", "Baking on Sunday", "Reading books", "A long sleep"]),
      read("How does the father feel?", ["A bit nervous", "Very angry", "Bored", "Confused"]),
      read("What is true about Sunday?", ["They don't have a definite plan.", "They're going hiking again.", "They're visiting friends.", "They're getting their phones back in the morning."]),
    ],
  },
  {
    title: "The reunion",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the message. True or false?",
    questions: [
      tf("People are meeting an hour before dinner.", true),
      tf("Tom is going to take new photos of the school.", false, "He's bringing his old photos."),
      tf("The band is already booked.", false, "Lena is going to book it."),
      tf("People can choose the kind of music.", true),
      tf("You should write to Lena only if you are coming.", false, "If you aren't coming, send a message."),
    ],
  },
  {
    title: "Plan or arrangement?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the more natural form.",
    questions: [
      say("___ the dentist at 4 p.m. tomorrow.", ["I'm seeing", "I see", "I going to see", "I saw"]),
      say("One day I ___ a book about my life.", ["'m going to write", "'m writing at", "write", "wrote"]),
      say("We ___ dinner with the Smiths at eight tonight.", ["'re having", "have", "going to have", "had"]),
      say("She ___ her job — she hasn't told her boss yet.", ["is going to leave", "leaves", "going leave", "is going leave"]),
      say("What time ___ tomorrow?", ["is the taxi coming", "the taxi is coming", "does the taxi coming", "the taxi comes"]),
      say("They ___ married on 6th July. The restaurant is booked.", ["'re getting", "get", "going to get", "got"]),
      say("I ___ so much time online in future.", ["'m not going to waste", "don't going to waste", "'m not waste", "not going to waste"]),
      say("___ to the gym after work?", ["Are you going", "Do you going", "You are going", "Are you go"]),
    ],
  },
  {
    title: "Write the plans",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb with going to or the present continuous, as the word in brackets shows.",
    questions: written([
      ["I ___ (get, going to) a new laptop.", "am going to get|'m going to get"],
      ["We ___ (meet, continuous) Gary at 10 a.m.", "are meeting|'re meeting"],
      ["She ___ (not / cook, going to) today.", "isn't going to cook|is not going to cook|'s not going to cook"],
      ["My relatives ___ (arrive, continuous) at 10.30 tomorrow.", "are arriving|'re arriving"],
      ["They ___ (make, going to) a video for the party.", "are going to make|'re going to make"],
      ["He ___ (not / go, continuous) on holiday this year.", "isn't going|is not going|'s not going"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I'm going to *booking a table.", "going to + book."),
      mistake("We *going to visit three hotels.", "We are going to."),
      mistake("*Do you going to finish your food?", "Are you going to …?"),
      mistake("She's *meet her cousin at six tonight.", "She's meeting."),
      mistake("He *don't going to check his phone.", "He isn't going to."),
      mistake("I need to deal *about these emails.", "deal with."),
      mistake("I haven't seen you *from ages!", "for ages."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I am going to change a few things.",
      "Where are you having the party?",
      "We are meeting next Saturday at seven.",
      "She is not going to check her phone.",
      "Are you going to share that photo?",
      "Make sure you log out when you finish.",
    ]),
  },
  {
    title: "Making plans",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Are you doing anything on Saturday?", ["Yes, I'm visiting my grandparents.", "Yes, I do.", "I did my homework.", "On Saturday."]),
      say("Have you got any plans for the summer?", ["Yes, I'm going to learn to drive.", "Yes, I learned.", "The summer is hot.", "I plan it every day."]),
      say("Hi Sophie, it's Lucas!", ["What a lovely surprise! How are you?", "I'm a surprise.", "You are Lucas.", "Goodbye, Lucas."]),
      say("Could you live without the internet for a week?", ["No way! I need it for my job.", "I live in a flat.", "Yes, I'm online now.", "It's a nice week."]),
      say("What are you going to do this evening?", ["I'm going to have an early night.", "I have an early night yesterday.", "I'm doing it now.", "This evening is Monday."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'm going to take some photos.",
      "I'm going to book a live band.",
      "Are you free on Saturday?",
      "I'm meeting a friend for lunch at one o'clock.",
      "I'm not going to check my phone all the time.",
      "I haven't seen you for ages!",
    ]),
  },
];
