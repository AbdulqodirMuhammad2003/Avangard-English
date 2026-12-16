/**
 * B1, 24-dars — «Words, mistakes and bad connections». make va do iboralari,
 * telefonda tushunmaganda so'rash (Sorry, what was that?), anketa to'ldirish.
 * Navigate B1, 8.3–8.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_24_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("⚖️", "make a decision", "ˌmeɪk ə dɪˈsɪʒn|meyk a disijn", "ibora", "Qaror qabul qilmoq", "Decide something.", "We have to make a decision today.", "Bugun qaror qabul qilishimiz kerak."),
      w("❌", "make a mistake", "ˌmeɪk ə mɪˈsteɪk|meyk a misteyk", "ibora", "Xato qilmoq", "Do something wrong.", "Don't worry if you make a mistake.", "Xato qilsang, xavotir olma."),
      w("🔊", "make a noise", "ˌmeɪk ə ˈnɔɪz|meyk a noyz", "ibora", "Shovqin qilmoq", "Do something that people can hear.", "Don't make a noise. The children are asleep.", "Shovqin qilma. Bolalar uxlayapti."),
      w("📝", "make a list", "ˌmeɪk ə ˈlɪst|meyk a list", "ibora", "Ro'yxat tuzmoq", "Write things one under another.", "I always make a list before I go shopping.", "Xarid qilishdan oldin doim ro'yxat tuzaman."),
      w("🤑", "make money", "ˌmeɪk ˈmʌni|meyk mani", "ibora", "Pul topmoq", "Earn money.", "He wants to make money from his hobby.", "U sevimli mashg'ulotidan pul topmoqchi."),
      w("🤝", "make friends", "ˌmeɪk ˈfrendz|meyk frendz", "ibora", "Do'st orttirmoq", "Meet people and become their friend.", "It's easy to make friends at university.", "Universitetda do'st orttirish oson."),
      w("🏋️", "do exercise", "ˌduː ˈeksəsaɪz|duu eksasayz", "ibora", "Mashq (sport) qilmoq", "Move your body to stay healthy.", "You should do exercise every day.", "Har kuni mashq qilishingiz kerak."),
      w("🍽️", "do the washing-up", "ˌduː ðə ˌwɒʃɪŋ ˈʌp|duu za woshing ap", "ibora", "Idish yuvmoq", "Wash the dirty plates and cups.", "Whose turn is it to do the washing-up?", "Idish yuvish navbati kimniki?"),
      w("👕", "ironing", "ˈaɪənɪŋ|ayaning", "ot", "Dazmollash", "Making clothes flat with an iron.", "Who usually does the ironing in your house?", "Uyingizda odatda kim dazmol qiladi?"),
      w("👏", "do a good job", "ˌduː ə ˌɡʊd ˈdʒɒb|duu a gud job", "ibora", "Ishni yaxshi bajarmoq", "Do something well.", "I want to do a good job and please my boss.", "Ishni yaxshi bajarib, boshlig'imni xursand qilmoqchiman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📶", "connection", "kəˈnekʃn|kanekshn", "ot", "Aloqa, ulanish", "The link between two phones or computers.", "It's a really bad connection. Could you repeat that?", "Aloqa juda yomon. Qaytarib yubora olasizmi?"),
      w("📡", "signal", "ˈsɪɡnəl|signal", "ot", "Signal, antenna", "What your phone needs to work.", "I keep losing the signal on the train.", "Poyezdda signal yo'qolib qolyapti."),
      w("🔁", "repeat", "rɪˈpiːt|ripiit", "fe'l", "Takrorlamoq", "Say something again.", "Could you repeat that, please?", "Shuni takrorlab yubora olasizmi?"),
      w("🗣️", "speak up", "ˌspiːk ˈʌp|spiik ap", "fe'l", "Balandroq gapirmoq", "Talk louder.", "Please could you speak up? I can't hear you.", "Balandroq gapira olasizmi? Eshitmayapman."),
      w("✂️", "cut off", "ˌkʌt ˈɒf|kat of", "fe'l", "Uzib qo'ymoq", "Stop a phone call suddenly.", "Sorry, we got cut off. The battery died.", "Uzr, aloqa uzilib qoldi. Batareya tugadi."),
      w("🌀", "lost", "lɒst|lost", "sifat", "Adashgan; tushunmay qolgan", "Confused; not knowing where you are.", "Sorry, I'm a bit lost. Can you explain it again?", "Uzr, sal tushunmay qoldim. Yana tushuntira olasizmi?"),
      w("❓", "What do you mean by", "ˌwɒt du ju ˈmiːn baɪ|wot du yu miin bay", "ibora", "… deganda nimani nazarda tutyapsiz", "You say this to ask what a word means.", "What do you mean by «soon»?", "«Tez orada» deganda nimani nazarda tutyapsiz?"),
      w("🤷", "never mind", "ˌnevə ˈmaɪnd|neva maynd", "ibora", "Mayli, muhim emas", "Don't worry; it isn't important.", "Never mind, I'll tell you later.", "Mayli, keyin aytaman."),
      w("🌸", "blossom", "ˈblɒsəm|blosam", "ot", "Daraxt guli", "Flowers on a tree in spring.", "The apple trees are full of blossom.", "Olma daraxtlari gulga to'lgan."),
      w("🐙", "octopus", "ˈɒktəpəs|oktapas", "ot", "Sakkizoyoq", "A sea animal with eight arms.", "An octopus has three hearts.", "Sakkizoyoqning uchta yuragi bor."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🖊️", "complete a form", "kəmˌpliːt ə ˈfɔːm|kampliit a foom", "ibora", "Anketa to'ldirmoq", "Write your details on a form.", "You need to complete a form to join the gym.", "Sport zalga yozilish uchun anketa to'ldirish kerak."),
      w("🔲", "field", "fiːld|fiild", "ot", "(Anketadagi) maydon, qator", "A space on a form for one piece of information.", "You must fill in every required field.", "Har bir majburiy maydonni to'ldirishingiz kerak."),
      w("👪", "surname", "ˈsɜːneɪm|sooneym", "ot", "Familiya", "Your family name.", "How do you spell your surname?", "Familiyangiz qanday yoziladi?"),
      w("🎂", "date of birth", "ˌdeɪt əv ˈbɜːθ|deyt av boos", "ot", "Tug'ilgan sana", "The day, month and year you were born.", "Write your date of birth in numbers.", "Tug'ilgan sanangizni raqamlar bilan yozing."),
      w("💍", "marital status", "ˌmærɪtl ˈsteɪtəs|merital steytas", "ot", "Oilaviy holat", "If you are married, single or divorced.", "You don't have to give your marital status.", "Oilaviy holatingizni yozish shart emas."),
      w("👷", "occupation", "ˌɒkjuˈpeɪʃn|okyupeyshn", "ot", "Kasb, mashg'ulot", "A formal word for your job.", "What's your occupation? — I'm an engineer.", "Kasbingiz nima? — Muhandisman."),
      w("🆘", "next of kin", "ˌnekst əv ˈkɪn|nekst av kin", "ot", "Eng yaqin qarindosh", "The family member to call in an emergency.", "Who's your next of kin?", "Eng yaqin qarindoshingiz kim?"),
      w("✍️", "signature", "ˈsɪɡnətʃə|signacha", "ot", "Imzo", "Your name as you usually write it.", "We need your signature at the bottom of the page.", "Sahifa pastida imzoyingiz kerak."),
      w("🤧", "medical condition", "ˈmedɪkl kənˌdɪʃn|medikl kandishn", "ot", "Kasallik, sog'liqdagi muammo", "A health problem.", "Do you have any medical condition or allergy?", "Biror kasallik yoki allergiyangiz bormi?"),
      w("🔠", "capital letters", "ˌkæpɪtl ˈletəz|kepital letaz", "ot", "Bosh harflar", "Big letters: A, B, C.", "Please write your name in capital letters.", "Ismingizni bosh harflar bilan yozing."),
    ],
  },
];

const WORDS = `HOW TO REMEMBER NEW WORDS
When I started learning Spanish, I made every mistake possible. I made long lists of words on Sunday and forgot them by Tuesday. I did my homework, I did well in tests, but I couldn't remember anything a month later.
Then I made friends with Lucía, a language teacher, and she gave me three ideas. First, don't learn single words. Learn them with a partner: not «decision», but «make a decision». Second, put the words into a silly story. I still remember the story about an octopus who did the ironing with eight irons!
The third idea was the most important. «Use each new word five times in five days,» she said. So I made a decision: every day I made one phone call in Spanish. The connection was often bad, and I had to say «Could you repeat that?» a hundred times. But it worked. Two years later I'm doing a course in Madrid, and I make fewer mistakes than I did at the start. Well, usually!`;
const read = reading(WORDS);

const tf = trueFalse(`GREEN HILL CLIMBING CLUB — MEMBERSHIP FORM
PLEASE USE CAPITAL LETTERS
First name: ZAFAR   Surname: RAHIMOV
Date of birth: 14/05/1998   Occupation: NURSE
Marital status: SINGLE
Next of kin: LOLA RAHIMOVA   Relationship: SISTER
Medical conditions: ASTHMA
Have you climbed before? YES, TWICE`);

export const B1_24_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("Could you repeat that, please?", ["Could you repeat that, please?", "Could you read that, please?", "Can you repeat that, please?", "Could you reply to that, please?"]),
      listen("I've made a mistake.", ["I've made a mistake.", "I made a mistake.", "I'll make a mistake.", "I've made it a mistake."]),
      listen("Don't make a noise.", ["Don't make a noise.", "Don't make noise.", "I don't make a noise.", "Don't make it noisy."]),
      listen("Sorry, what did you say?", ["Sorry, what did you say?", "Sorry, what do you say?", "Sorry, what did you see?", "Sorry, what did he say?"]),
      listen("Who does the ironing?", ["Who does the ironing?", "Who did the ironing?", "Who does the iron?", "Who's doing the ironing?"]),
      listen("connection", ["connection", "collection", "correction", "condition"]),
      listen("signature", ["signature", "signal", "single", "singer"]),
      listen("surname", ["surname", "summer", "same name", "shown"]),
    ],
  },
  {
    title: "make or do?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct verb.",
    questions: [
      say("I ___ a phone call to my grandmother every Sunday.", ["make", "do"]),
      say("Have you ___ your homework?", ["done", "made"]),
      say("She ___ a course in web design last year.", ["did", "made"]),
      say("Let's ___ a cake for her birthday.", ["make", "do"]),
      say("I'm tired. I want to ___ nothing today!", ["do", "make"]),
      say("They ___ a lot of noise last night.", ["made", "did"]),
      say("He ___ very well in his exams.", ["did", "made"]),
      say("I need to ___ an appointment with the dentist.", ["make", "do"]),
    ],
  },
  {
    title: "Word partners",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the phrases.",
    questions: pairs([
      ["make|a decision", "do|the washing-up", "complete|a form", "take|an exam"],
      ["speak|up", "never|mind", "cut|off", "next|of kin"],
    ]),
  },
  {
    title: "Favourite words",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to seven people talking about their favourite English words. Choose the correct answer.",
    questions: [
      hearing(track("8.8"))("Why does the first speaker like «tomorrow»?", ["It's about a new start.", "It's a short word.", "It's easy to spell.", "It's a funny word."]),
      hearing(track("8.8"))("What happens when you say «happiness»?", ["You have to smile.", "You want to sing.", "You feel tired.", "You remember school."]),
      hearing(track("8.8"))("Why did the child get excited about «octopus»?", ["Dad didn't know the word.", "The child saw one in the sea.", "It was the first English word.", "The teacher liked it."]),
      hearing(track("8.8"))("When is «probably» a good answer?", ["When you don't want to decide", "When you know the answer", "When you're angry", "When you're on the phone"]),
      hearing(track("8.8"))("What does «blossom» make the speaker think of?", ["Spring mornings", "Winter nights", "The sea", "School"]),
      hearing(track("8.8"))("What does the last speaker remember?", ["Having fun in the snow as a child", "A cold classroom", "A white house", "Learning to ski"]),
    ],
  },
  {
    title: "Words that join together",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear six sentences from the recording. Choose the missing words.",
    questions: [
      gaps(track("8.9"), [
        ["Then ___ I was telling him all the new words.", "one day", "on Monday", "today"],
        ["Snow – ___ the quiet snow world.", "because I like", "because I'm like", "because of"],
        ["It's ___ the first words that I learnt in English.", "one of", "one", "some of"],
        ["It seems ___ possibilities leading to a bright future.", "full of", "four", "a lot of"],
        ["It's a very short and simple word, but it ___.", "means a lot", "meant a lot", "needs a lot"],
        ["It ___ of young flowers.", "makes me think", "makes me sing", "made me think"],
      ]),
    ],
  },
  {
    title: "Six conversations",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to six short conversations. Choose the correct answer.",
    questions: [
      hearing(track("8.10"))("Why must the person in conversation 1 be quiet?", ["The children are sleeping.", "Someone is on the phone.", "There's an exam.", "The neighbours are angry."]),
      hearing(track("8.10"))("What is the newspaper article in conversation 2 about?", ["Women and exercise", "Men and cooking", "Children and school", "Football results"]),
      hearing(track("8.10"))("How does the person in conversation 3 decide things?", ["With a list of good and bad points", "By asking friends", "Very quickly", "They never decide."]),
      hearing(track("8.10"))("What jobs are finished in conversation 5?", ["The washing-up, ironing and hoovering", "The cooking and shopping", "The gardening and painting", "Only the washing-up"]),
      hearing(track("8.10"))("What does the book in conversation 6 tell us about?", ["A very rich man", "A famous cook", "A sportsman", "A president"]),
    ],
  },
  {
    title: "Communication problems",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three conversations. Choose the correct answer.",
    questions: [
      hearing(track("8.11"))("Where is Helen calling from?", ["A train", "Her office", "An airport", "A concert"]),
      hearing(track("8.11"))("When will Helen get to the office?", ["At about half past eleven", "At eleven", "At half past ten", "At twelve"]),
      hearing(track("8.11"))("What does the student in conversation 2 want to borrow?", ["Lecture notes", "A pen", "A book", "A laptop"]),
      hearing(track("8.11"))("What's the problem in conversation 3?", ["It's too noisy.", "The phone isn't working.", "They're late.", "They don't like the band."]),
    ],
  },
  {
    title: "Phrases for problems",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear seven sentences. Choose the missing words.",
    questions: [
      gaps(track("8.12"), [
        ["You're ___ up.", "breaking", "speaking", "getting"],
        ["Could you ___ that, please?", "repeat", "read", "explain"],
        ["Please could you speak ___?", "up", "out", "slowly"],
        ["What does she ___ by «the literature»?", "mean", "say", "need"],
        ["Sorry, I'm a bit ___.", "lost", "late", "confused"],
        ["Sorry, what did you ___?", "say", "see", "mean"],
        ["It's too ___ in here.", "noisy", "hot", "dark"],
      ]),
    ],
  },
  {
    title: "Adam books a course",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Adam on the phone. Choose the correct answer.",
    questions: [
      hearing(track("8.13"))("Who is the course good for?", ["All levels, including beginners", "Only experts", "Only young people", "Families"]),
      hearing(track("8.13"))("When does the course start?", ["On the 6th of January", "On the 16th of January", "On the 13th of August", "On the 1st of January"]),
      hearing(track("8.13"))("What is Adam's date of birth?", ["13 August 1996", "30 August 1996", "13 April 1996", "3 August 1990"]),
      hearing(track("8.13"))("Who is Adam's next of kin?", ["His mother", "His wife", "His brother", "His friend"]),
      hearing(track("8.13"))("What must Adam get before the trip?", ["Travel insurance", "Diving equipment", "A new passport", "A medical certificate"]),
    ],
  },
  {
    title: "How to remember new words",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the blog. Choose the correct answer.",
    questions: [
      read("What was the writer's problem at first?", ["Forgetting words quickly", "Getting bad grades in tests", "Not doing homework", "Not having a teacher"]),
      read("What was Lucía's first idea?", ["Learn words together with other words.", "Learn one word a day.", "Write long lists.", "Read stories."]),
      read("Why does the writer mention the octopus?", ["It was in a funny story to remember words.", "It lives in Spain.", "It was at the zoo.", "It's a hard word to spell."]),
      read("What did the writer do every day?", ["Phoned someone and spoke Spanish", "Wrote five stories", "Did the ironing", "Met Lucía"]),
      read("What is the writer doing now?", ["Studying in Madrid", "Teaching Spanish", "Learning a third language", "Working with Lucía"]),
    ],
  },
  {
    title: "Zafar's form",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the form. True or false?",
    questions: [
      tf("Zafar works in medicine.", true),
      tf("He is married.", false, "Marital status: single."),
      tf("In an emergency, the club will call his sister.", true),
      tf("He doesn't have any health problems.", false, "He has asthma."),
      tf("This is his first time climbing.", false, "He has climbed twice before."),
    ],
  },
  {
    title: "Write make or do",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write make or do in the correct form.",
    questions: written([
      ["I ___ a big mistake yesterday.", "made|did make"],
      ["My dad ___ the cooking every evening.", "does"],
      ["Have you ever ___ a speech?", "made"],
      ["She's ___ a Master's degree at the moment.", "doing"],
      ["It isn't easy to ___ friends in a new city.", "make"],
      ["You haven't ___ the washing-up!", "done"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Vocabulary",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I hate *doing decisions.", "make a decision."),
      mistake("You should *make more exercise.", "do exercise."),
      mistake("What do you mean *with «next of kin»?", "mean by."),
      mistake("Sorry, could you speak *on, please?", "speak up = talk louder."),
      mistake("She *did a lot of money last year.", "make money."),
      mistake("Please write in *big letters: A, B, C.", "capital letters."),
    ],
  },
  {
    title: "On the phone",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("My train gets in at eleven.", ["Sorry, what was that? You're breaking up.", "Sorry, never mind the train.", "Yes, I'm eleven.", "I'm getting in."]),
      say("I'm afraid I can't follow this lecture.", ["Don't worry, I'll explain it after class.", "Follow me, please.", "It's in room 5.", "I'm afraid of it too."]),
      say("Sorry, I can't hear a word!", ["Never mind. I'll tell you later.", "What word do you want?", "I hear you well.", "Write it in capital letters."]),
      say("Could you speak up, please?", ["Sorry! Is that better?", "I'm up already.", "I speak Uzbek.", "Up and down."]),
      say("Who's your next of kin?", ["My father, Anvar Karimov.", "My next holiday.", "My neighbour is next.", "I'm very kind."]),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Could you repeat that please?",
      "What do you mean by that word?",
      "I always make a list of advantages.",
      "Who does the washing-up in your house?",
      "Please write your surname in capital letters.",
      "We have to make a decision today.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Sorry, what was that?",
      "Could you repeat that, please?",
      "Please could you speak up?",
      "It's a really bad connection.",
      "I've made a mistake.",
      "I hate making decisions.",
    ]),
  },
];
