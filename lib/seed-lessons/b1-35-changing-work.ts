/**
 * B1, 35-dars — «The changing face of work». Ish vazifalari (advise clients,
 * attend meetings, deal with enquiries, recruit staff …), ishga qabul
 * qilishda o'yinlar. Grammatika: to + infinitive (maqsad, sifatdan keyin,
 * ba'zi fe'llardan keyin, not to).
 * Navigate B1, 12.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_35_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🤝", "client", "ˈklaɪənt|klayant", "ot", "Mijoz (xizmat oluvchi)", "A person who pays a company for a service.", "Every client gets a free coffee.", "Har bir mijozga bepul qahva beriladi."),
      w("💬", "advise", "ədˈvaɪz|advayz", "fe'l", "Maslahat bermoq", "Tell someone what you think they should do.", "Lawyers advise people about the law.", "Huquqshunoslar odamlarga qonun bo'yicha maslahat beradi."),
      w("🍽️", "entertain", "ˌentəˈteɪn|entateyn", "fe'l", "Mehmon qilmoq, ko'ngil ochmoq", "Take guests to restaurants, shows, etc.", "It's my job to entertain clients.", "Mijozlarni mehmon qilish — mening ishim."),
      w("🪑", "attend", "əˈtend|atend", "fe'l", "Qatnashmoq", "Go to a meeting, a class, etc.", "I attend five or six meetings a day.", "Kuniga besh-olti yig'ilishda qatnashaman."),
      w("❓", "enquiry", "ɪnˈkwaɪəri|inkwayari", "ot", "So'rov, savol", "A question that a customer asks.", "I answer every enquiry within one hour.", "Har bir so'rovga bir soat ichida javob beraman."),
      w("📨", "deal with", "ˈdiːl wɪð|diil wiz", "fe'l", "Hal qilmoq, shug'ullanmoq", "Do what is necessary to answer or solve something.", "Who can deal with complaints here?", "Bu yerda shikoyatlar bilan kim shug'ullana oladi?"),
      w("🧑‍💼", "staff", "stɑːf|staaf", "ot", "Xodimlar", "All the people who work for a company.", "I train kitchen and waiting staff.", "Oshxona va ofitsiant xodimlarini o'qitaman."),
      w("📢", "recruit", "rɪˈkruːt|rikruut", "fe'l", "Ishga olmoq", "Find new people to work for a company.", "The way companies recruit new staff has changed.", "Kompaniyalarning yangi xodim olish usuli o'zgardi."),
      w("📈", "manage", "ˈmænɪdʒ|menij", "fe'l", "Boshqarmoq", "Be in charge of people or a business.", "I manage a team of fifteen people.", "Men o'n besh kishilik jamoani boshqaraman."),
      w("📑", "paperwork", "ˈpeɪpəwɜːk|peypawook", "ot", "Qog'ozbozlik, hujjat ishi", "Work with documents and forms.", "I also do a lot of paperwork.", "Hujjatlar bilan ham ko'p ishlayman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("👥", "team", "tiːm|tiim", "ot", "Jamoa", "A group of people who work together.", "I work in a team of four people.", "To'rt kishilik jamoada ishlayman."),
      w("📊", "report", "rɪˈpɔːt|ripoot", "ot", "Hisobot", "A document about something that has happened.", "I have to write a report every Friday.", "Har juma hisobot yozishim kerak."),
      w("📣", "advertising campaign", "ˈædvətaɪzɪŋ kæmˌpeɪn|edvatayzing kempeyn", "ot", "Reklama kampaniyasi", "A plan to tell people about a product.", "We need some help with our advertising campaign.", "Reklama kampaniyamiz uchun yordam kerak."),
      w("🎓", "train", "treɪn|treyn", "fe'l", "O'qitmoq, tayyorlamoq", "Teach someone the skills for a job.", "We train all new staff for two weeks.", "Barcha yangi xodimlarni ikki hafta o'qitamiz."),
      w("📆", "day-to-day", "ˌdeɪ tə ˈdeɪ|dey ta dey", "sifat", "Kundalik", "Happening every day as a normal part of work.", "She is responsible for the day-to-day business.", "U kundalik ishlarga mas'ul."),
      w("😊", "positive", "ˈpɒzətɪv|pozativ", "sifat", "Ijobiy", "Hopeful; seeing the good side.", "Mike is very positive about the future.", "Mayk kelajakka juda ijobiy qaraydi."),
      w("☹️", "negative", "ˈneɡətɪv|negativ", "sifat", "Salbiy", "Seeing the bad side of things.", "She's quite a negative person.", "U ancha salbiy odam."),
      w("😐", "neutral", "ˈnjuːtrəl|nyuutral", "sifat", "Betaraf", "Not positive and not negative.", "He sounds neutral. He doesn't really have an opinion.", "U betaraf ko'rinadi. Aniq fikri yo'q."),
      w("💡", "light bulb", "ˈlaɪt bʌlb|layt balb", "ot", "Lampochka", "The glass part of a lamp that gives light.", "Thomas Edison is famous for inventing the light bulb.", "Tomas Edison lampochkani ixtiro qilgani bilan mashhur."),
      w("👨‍🔬", "inventor", "ɪnˈventə|inventa", "ot", "Ixtirochi", "A person who makes something new.", "Who was the inventor of the light bulb?", "Lampochkaning ixtirochisi kim edi?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🎮", "virtual", "ˈvɜːtʃuəl|voochual", "sifat", "Virtual", "Made by a computer; not real.", "Players manage a virtual hotel.", "O'yinchilar virtual mehmonxonani boshqaradi."),
      w("🌍", "real-life", "ˈrɪəl laɪf|rial layf", "sifat", "Hayotiy, haqiqiy", "Happening in the real world.", "You have to solve real-life problems.", "Hayotiy muammolarni hal qilishingiz kerak."),
      w("✅", "manage to", "ˈmænɪdʒ tə|menij tu", "fe'l", "Uddalamoq", "Succeed in doing something difficult.", "Did you manage to pass the test?", "Testdan o'tishni uddaladingmi?"),
      w("🧲", "attract", "əˈtrækt|atrekt", "fe'l", "Jalb qilmoq", "Make people interested and want to come.", "The game can attract thousands of young people.", "O'yin minglab yoshlarni jalb qila oladi."),
      w("🏅", "success", "səkˈses|sakses", "ot", "Muvaffaqiyat", "When something goes well.", "The new café was a great success.", "Yangi kafe katta muvaffaqiyat qozondi."),
      w("📝", "employment test", "ɪmˈplɔɪmənt test|imployment test", "ot", "Ishga qabul testi", "A test for people who want a job.", "Everyone has to do an employment test.", "Hamma ishga qabul testini topshirishi kerak."),
      w("👁️", "eye contact", "ˈaɪ ˌkɒntækt|ay kontekt", "ot", "Ko'z bilan aloqa", "Looking into someone's eyes when you talk.", "Make eye contact with the interviewer.", "Suhbatdoshga ko'zingizni tikib gapiring."),
      w("🧹", "tidy", "ˈtaɪdi|taydi", "fe'l", "Yig'ishtirmoq", "Put things in the right place.", "Tidy your room before the video call.", "Video qo'ng'iroqdan oldin xonangni yig'ishtir."),
      w("👔", "smart", "smɑːt|smaat", "sifat", "Ozoda, rasmiy (kiyim)", "Clean, neat and nice; good for work.", "Wear smart clothes to an interview.", "Suhbatga ozoda kiyim kiying."),
      w("💼", "career", "kəˈrɪə|karia", "ot", "Martaba, kasbiy yo'l", "The jobs you do during your working life.", "She started her career as a waitress.", "U martabasini ofitsiantlikdan boshlagan."),
    ],
  },
];

const FIRST_DAY = `YOUR FIRST DAY AT WORK: SIX TIPS
1. Plan your journey the night before. It's easy to get lost in a new place, so leave twenty minutes early.
2. Bring a notebook to write down names. Nobody remembers fifteen names in one morning!
3. Try not to say «In my old job we did it differently». Your new colleagues don't want to hear it.
4. Ask questions. It's better to ask twice than to make a big mistake.
5. Don't forget to smile and say hello to the cleaners and security staff, not only to the boss.
6. Go for lunch with your team, even if you're shy. It's the best way to learn how the office really works.`;
const tf = trueFalse(FIRST_DAY);

const GAME = `HIRED BY A GAME
When Malika finished university, she sent her CV to forty companies. Only two replied. «I was beginning to lose hope,» she says. Then a friend told her about a bank that recruits new staff with an online game.
In the game, players have to run a small virtual bank for a month. «I had to deal with angry customers, decide who could borrow money and manage a team of cartoon workers,» Malika laughs. «It was difficult to stop playing!»
The bank uses the game to find people who stay calm and make good decisions. It doesn't look at the players' university marks at all. More than 12,000 people played last year, and the best 200 were invited to an interview.
Malika was one of them. She has worked in the bank's customer service team since May. «Funny thing,» she says. «The real customers are much nicer than the ones in the game.»`;
const read = reading(GAME);

export const B1_35_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I'm here to see the manager.", ["I'm here to see the manager.", "I'm here to be the manager.", "I hear you see the manager.", "I'm here so see the manager."]),
      listen("It's nice to meet you.", ["It's nice to meet you.", "It's nice to see you.", "It was nice to meet you.", "It's nice to meet her."]),
      listen("Try not to be late.", ["Try not to be late.", "Try to be late.", "Try not to wait.", "I'm trying not to be late."]),
      listen("I deal with enquiries.", ["I deal with enquiries.", "I deal with injuries.", "I deal with inquiries every day.", "I feel the enquiries."]),
      listen("She manages a team.", ["She manages a team.", "She manages the time.", "She managed a team.", "She manages to see him."]),
      listen("recruit", ["recruit", "recruits", "recruited", "reach it"]),
      listen("client", ["client", "climb", "clean", "quiet"]),
      listen("career", ["career", "Korea", "carrier", "carer"]),
    ],
  },
  {
    title: "Work activities",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the nouns.",
    questions: pairs([
      ["recruit|new staff", "deal with|customer enquiries", "write|reports", "attend|meetings"],
      ["advise|clients", "manage|a team", "give|presentations", "answer|the phone"],
    ]),
  },
  {
    title: "Choose the word",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("We need to ___ ten new waiters for the summer.", ["recruit", "attend", "advise", "entertain"]),
      say("I spend hours every week on ___: forms, letters, reports.", ["paperwork", "clients", "staff", "careers"]),
      say("She's the boss. She ___ a team of twelve.", ["manages", "attends", "deals", "trains with"]),
      say("We often take ___ to restaurants.", ["clients", "reports", "enquiries", "light bulbs"]),
      say("Can you ___ this complaint? I'm busy.", ["deal with", "attend", "recruit", "attract"]),
      say("He always sees the good side. He's very ___.", ["positive", "negative", "neutral", "virtual"]),
    ],
  },
  {
    title: "Three jobs",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three people talking about their jobs. Choose the correct answer.",
    questions: [
      hearing(track("12.5"))("Where does the first speaker work?", ["In an advertising agency", "In a bank", "In a court", "In a hotel"]),
      hearing(track("12.5"))("Why is the first speaker's job stressful?", ["He often gives presentations.", "He works at night.", "His boss is rude.", "He travels a lot."]),
      hearing(track("12.5"))("How does the second speaker feel about her job?", ["She loves it.", "She wants to leave.", "She's bored.", "She doesn't say."]),
      hearing(track("12.5"))("What does the restaurant manager write every evening?", ["A report on food sales", "The next day's menu", "Emails to clients", "A letter to staff"]),
      hearing(track("12.5"))("Where does the third speaker work?", ["At the law court", "In a hospital", "In a restaurant", "At a school"]),
      hearing(track("12.5"))("What does the third speaker think about the future?", ["She won't stay in the job forever.", "She wants to be a judge.", "She'll move to Las Vegas.", "She'll manage the team."]),
    ],
  },
  {
    title: "Job responsibilities",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("12.5"), [
        ["My job is to advise ___ about their advertising campaigns.", "clients", "staff", "customers"],
        ["I attend five or six ___ a day.", "meetings", "classes", "clients"],
        ["I often have to give ___.", "presentations", "reports", "advice"],
        ["I manage a ___ of fifteen people.", "team", "group", "staff"],
        ["I train kitchen and waiting ___.", "staff", "teams", "people"],
        ["I also do a lot of ___.", "paperwork", "presentations", "cooking"],
        ["I work in a ___ of four people.", "team", "group", "room"],
        ["We run the day-to-day ___ of the court.", "business", "work", "meetings"],
        ["We answer phone ___ and deal with emails.", "enquiries", "calls", "questions"],
      ]),
    ],
  },
  {
    title: "Four sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear sentences with to + infinitive. Choose the missing words.",
    questions: [
      gaps(track("gr-12.2"), [
        ["I'm here ___ the manager.", "to see", "for see", "seeing"],
        ["He called me ___ a meeting.", "to arrange", "for arranging", "arrange"],
      ]),
      gaps(track("gr-12.2-continued"), [
        ["It's nice ___ you, Ms Evans.", "to meet", "meeting", "meet"],
        ["It's interesting ___ the Director speak.", "to hear", "hearing", "hear"],
      ]),
    ],
  },
  {
    title: "Hired by a game",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What happened when Malika sent her CV to companies?", ["Very few answered.", "Forty answered.", "She got two jobs.", "Her friend sent it back."]),
      read("What do players do in the game?", ["Run a virtual bank", "Fight cartoon workers", "Build a city", "Answer quiz questions"]),
      read("What does the bank want to find with the game?", ["Calm people who decide well", "People with top marks", "Good computer players", "People who like cartoons"]),
      read("How many players were invited to an interview?", ["200", "12,000", "40", "2"]),
      read("What surprised Malika about her job?", ["Real customers are nicer.", "The work is easier than the game.", "Her team is very big.", "She has to play games at work."]),
    ],
  },
  {
    title: "Your first day at work",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the tips. True or false?",
    questions: [
      tf("You should leave home early on your first day.", true),
      tf("It's a good idea to talk a lot about your old job.", false, "Try not to say it."),
      tf("The tips say it's better not to ask too many questions.", false, "It's better to ask twice."),
      tf("You should be friendly to everybody, not only to the boss.", true),
      tf("If you're shy, you can have lunch alone.", false, "Go for lunch with your team, even if you're shy."),
    ],
  },
  {
    title: "To + infinitive",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I went to the bank ___ some money.", ["to get", "for get", "for getting", "get"]),
      say("It's difficult ___ a job in this town.", ["to find", "find", "finding to", "for find"]),
      say("Did you manage ___ the report?", ["to finish", "finish", "finishing", "for finish"]),
      say("Try ___ late again!", ["not to be", "to not be", "not be", "don't be"]),
      say("Don't forget ___ your mum.", ["to call", "call", "calling", "for calling"]),
      say("She's saving money ___ a car.", ["to buy", "for buy", "buying", "to buying"]),
      say("I'm happy ___ you our office.", ["to show", "show", "showing", "for show"]),
      say("We decided ___ a new manager.", ["to recruit", "recruit", "recruiting", "for recruit"]),
    ],
  },
  {
    title: "Add «to»",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the missing words.",
    questions: written([
      ["Tidy your desk ___ (make) a good impression.", "to make"],
      ["It's important ___ (make) eye contact.", "to make"],
      ["Remember ___ (look) into the camera.", "to look"],
      ["Try ___ (not / look) at the video of yourself.", "not to look"],
      ["I'm writing ___ (ask) for more information.", "to ask"],
      ["It's sensible ___ (test) your internet connection.", "to test"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I came here *for see the director.", "Reason: to see."),
      mistake("It's easy *make mistakes.", "adjective + to: to make."),
      mistake("Try to *not move.", "Negative: try not to move."),
      mistake("He managed *passing the test.", "manage + to: to pass."),
      mistake("She attends *to five meetings a day.", "attend has no preposition: attends five meetings."),
      mistake("I deal *for customer enquiries.", "deal with."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I am here to see the manager.",
      "It is nice to meet you.",
      "Try not to be late for the interview.",
      "Only a few people managed to pass the test.",
      "She called me to arrange a meeting.",
      "Don't forget to switch off your phone.",
    ]),
  },
  {
    title: "What does your job involve?",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What does your job involve?", ["I deal with customer enquiries and write reports.", "I involve my job.", "It's at nine.", "Yes, it does."]),
      say("Why are you here?", ["I'm here to see Ms Evans.", "I'm here for see Ms Evans.", "Because I'm.", "I here to see her."]),
      say("Do you like your job?", ["Yes, but it's hard to say «no» to clients.", "Yes, it's hard say no.", "I like to job.", "It likes me."]),
      say("Any advice for my interview tomorrow?", ["Try not to talk too fast.", "Try to not talk.", "Don't to talk.", "Not try talk."]),
      say("How many people work in your team?", ["Twelve. I manage them.", "I manage to twelve.", "The team is working.", "For twelve years."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'm here to see the manager.",
      "It's nice to meet you.",
      "My job is to advise clients.",
      "I deal with customer enquiries.",
      "Try not to be late.",
      "Don't forget to call me.",
    ]),
  },
];
