/**
 * EF-ELE (English File Elementary), 8-dars — «9 to 5».
 * Kasblar (accountant, nurse, police officer …) va ish haqida iboralar
 * (work long hours, wear a uniform, earn a lot of money …).
 * Grammatika: Present Simple so'roq gap (Do you…? / Does he…?) va qisqa javoblar.
 * English File 4th ed. Elementary, 3B asosida: tinglash mashqlarida kitob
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
  stress,
  trueFalse,
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:englishfile-ele/audio/${n}.mp3`;

export const EF_ELE_08_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🧮", "accountant", "əˈkaʊntənt|akauntant", "ot", "Buxgalter", "A person who works with money and numbers for a company.", "My mother is an accountant in a bank.", "Onam bankda buxgalter."),
      w("🎭", "actor", "ˈæktə|ekta", "ot", "Aktyor", "A person who works in films or in a theatre.", "An actor works in a theatre.", "Aktyor teatrda ishlaydi."),
      w("🗂️", "administrator", "ədˈmɪnɪstreɪtə|administreyta", "ot", "Ma'mur, administrator", "A person who organizes things in an office.", "Jess is an administrator. She works in an office.", "Jess administrator. U ofisda ishlaydi."),
      w("📐", "architect", "ˈɑːkɪtekt|aakitekt", "ot", "Me'mor, arxitektor", "A person who designs buildings.", "An architect designs houses and offices.", "Me'mor uylar va ofislarni loyihalaydi."),
      w("🧱", "builder", "ˈbɪldə|bilda", "ot", "Quruvchi", "A person who makes houses and buildings.", "My brother is a builder. He works outside.", "Akam quruvchi. U ochiq havoda ishlaydi."),
      w("👨‍🍳", "chef", "ʃef|shef", "ot", "Oshpaz", "A person who cooks in a restaurant.", "The chef works in the kitchen.", "Oshpaz oshxonada ishlaydi."),
      w("🧽", "cleaner", "ˈkliːnə|kliina", "ot", "Farrosh, tozalovchi", "A person who cleans houses or offices.", "The cleaner works in the evening.", "Farrosh kechqurun ishlaydi."),
      w("🦷", "dentist", "ˈdentɪst|dentist", "ot", "Tish shifokori", "A doctor for your teeth.", "I go to the dentist twice a year.", "Yiliga ikki marta tish shifokoriga boraman."),
      w("🩺", "doctor", "ˈdɒktə|dokta", "ot", "Shifokor", "A person who helps people when they are ill.", "I'm ill. I need a doctor.", "Kasalman. Menga shifokor kerak."),
      w("⚙️", "engineer", "ˌendʒɪˈnɪə|enjinia", "ot", "Muhandis", "A person who designs or builds machines, roads, etc.", "He's an engineer in a big company.", "U katta kompaniyada muhandis."),
      w("🏭", "factory worker", "ˈfæktəri ˌwɜːkə|fektari wooka", "ot", "Zavod ishchisi", "A person who works in a factory.", "My father is a factory worker.", "Otam zavod ishchisi."),
      w("✈️", "flight attendant", "ˈflaɪt əˌtendənt|flayt atendant", "ot", "Styuardessa, styuard", "A person who looks after passengers on a plane.", "A flight attendant travels a lot.", "Styuardessa ko'p sayohat qiladi."),
      w("📰", "journalist", "ˈdʒɜːnəlɪst|joonalist", "ot", "Jurnalist", "A person who writes for a newspaper or a website.", "Rob is a journalist. He writes about London.", "Rob jurnalist. U London haqida yozadi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("⚖️", "lawyer", "ˈlɔːjə|looya", "ot", "Huquqshunos, advokat", "A person who helps people with the law.", "Tim is a lawyer.", "Tim huquqshunos."),
      w("💼", "manager", "ˈmænɪdʒə|menija", "ot", "Menejer, rahbar", "A person who controls a bank, a shop, a team, etc.", "She's a bank manager.", "U bank rahbari."),
      w("🎻", "musician", "mjuˈzɪʃn|myuzishn", "ot", "Musiqachi", "A person who plays music.", "I'm a musician. I play the guitar.", "Men musiqachiman. Gitara chalaman."),
      w("💉", "nurse", "nɜːs|noos", "ot", "Hamshira", "A person who looks after people in a hospital.", "My sister is a nurse. She works at night.", "Opam hamshira. U kechasi ishlaydi."),
      w("🧑‍✈️", "pilot", "ˈpaɪlət|paylat", "ot", "Uchuvchi", "A person who flies a plane.", "A pilot wears a uniform.", "Uchuvchi forma kiyadi."),
      w("👮", "police officer", "pəˈliːs ˌɒfɪsə|paliis ofisa", "ot", "Politsiyachi", "A person who works for the police.", "Carl is a police officer. He works at night.", "Karl politsiyachi. U kechasi ishlaydi."),
      w("🛎️", "receptionist", "rɪˈsepʃənɪst|risepshanist", "ot", "Qabulxona xodimi", "A person who meets people in a hotel or an office.", "A receptionist works in a hotel.", "Qabulxona xodimi mehmonxonada ishlaydi."),
      w("🛍️", "shop assistant", "ˈʃɒp əˌsɪstənt|shop asistant", "ot", "Do'kon sotuvchisi", "A person who sells things in a shop.", "I'm a shop assistant in a clothes shop.", "Men kiyim do'konida sotuvchiman."),
      w("🪖", "soldier", "ˈsəʊldʒə|souldja", "ot", "Askar", "A person in the army.", "A soldier wears a uniform.", "Askar forma kiyadi."),
      w("🚕", "taxi driver", "ˈtæksi ˌdraɪvə|teksi drayva", "ot", "Taksi haydovchisi", "A person who drives a taxi.", "He's a taxi driver. He works thirty hours a week.", "U taksi haydovchisi. Haftasiga o'ttiz soat ishlaydi."),
      w("🐾", "vet", "vet|vet", "ot", "Veterinar", "A doctor for animals.", "Take your dog to the vet.", "Itingni veterinarga olib bor."),
      w("🍽️", "waiter", "ˈweɪtə|weyta", "ot", "Ofitsiant", "A person who brings food in a restaurant.", "I'm a waiter in a burger restaurant.", "Men burger restoranida ofitsiantman."),
      w("💇", "hairdresser", "ˈheədresə|headresa", "ot", "Sartarosh", "A person who cuts people's hair.", "My hairdresser works on Saturdays.", "Sartaroshim shanba kunlari ishlaydi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("❓", "What do you do", "ˌwɒt də juː ˈduː|wot da yuu duu", "ibora", "Kasbingiz nima? Nima ish qilasiz?", "A question about a person's job.", "What do you do? — I'm a nurse.", "Kasbingiz nima? — Hamshiraman."),
      w("⏰", "work long hours", "ˌwɜːk lɒŋ ˈaʊəz|wook long auaz", "ibora", "Uzoq soat ishlamoq", "Work for a lot of hours every day.", "Do you work long hours?", "Siz uzoq soat ishlaysizmi?"),
      w("🌙", "work at night", "ˌwɜːk ət ˈnaɪt|wook at nayt", "ibora", "Kechasi ishlamoq", "Work when other people sleep.", "Police officers often work at night.", "Politsiyachilar ko'pincha kechasi ishlaydi."),
      w("🌳", "work outside", "ˌwɜːk ˌaʊtˈsaɪd|wook autsayd", "ibora", "Ochiq havoda ishlamoq", "Work in the street, in a garden, etc., not in a building.", "Builders work outside.", "Quruvchilar ochiq havoda ishlaydi."),
      w("👥", "work with the public", "ˌwɜːk wɪð ðə ˈpʌblɪk|wook wiz za pablik", "ibora", "Odamlar bilan ishlamoq", "Talk to and help a lot of people in your job.", "Shop assistants work with the public.", "Do'kon sotuvchilari odamlar bilan ishlaydi."),
      w("🤝", "work in a team", "ˌwɜːk ɪn ə ˈtiːm|wook in a tiim", "ibora", "Jamoada ishlamoq", "Work together with other people.", "I work in a team with ten other people.", "Men yana o'n kishi bilan birga jamoada ishlayman."),
      w("👔", "wear a uniform", "ˌweər ə ˈjuːnɪfɔːm|wear a yuunifoom", "ibora", "Forma kiymoq", "Wear special clothes for your job.", "Do you wear a uniform at work?", "Ishda forma kiyasizmi?"),
      w("💰", "earn", "ɜːn|oon", "fe'l", "Pul topmoq, ishlab topmoq", "Get money for your work.", "Doctors earn a lot of money.", "Shifokorlar ko'p pul topadi."),
      w("💳", "salary", "ˈsæləri|selari", "ot", "Maosh, oylik", "The money you get every month for your job.", "I don't have a salary.", "Mening maoshim yo'q."),
      w("🤷", "it depends", "ɪt dɪˈpendz|it dipendz", "ibora", "Vaziyatga bog'liq", "Sometimes yes and sometimes no.", "Do you work outside? — It depends.", "Ochiq havoda ishlaysizmi? — Vaziyatga bog'liq."),
      w("🚫", "unemployed", "ˌʌnɪmˈplɔɪd|animployd", "sifat", "Ishsiz", "Without a job.", "Kate is unemployed. She doesn't have a job.", "Keyt ishsiz. Uning ishi yo'q."),
      w("👴", "retired", "rɪˈtaɪəd|ritayad", "sifat", "Nafaqadagi", "Old and not working now.", "My grandfather is retired.", "Bobom nafaqada."),
    ],
  },
];

const NURSE = `DAY AND NIGHT
Amina is a nurse in a big hospital in Tashkent. She works long hours — twelve hours a day, four days a week. "I work with the public, so I talk to a lot of people every day. I like my job, but I don't earn a lot of money."
Her husband, Bobur, is a taxi driver. He works at night, from eight o'clock in the evening to six in the morning. "Night is good for taxi drivers," he says. "People go to restaurants and to the theatre, and they need a taxi home."
Do they have time together? "Not really," says Amina. "When Bobur comes home, I go to work. We don't have breakfast together. But on Sundays we don't work, so we go to my parents' house for lunch."`;
const read = reading(NURSE);
const tf = trueFalse(NURSE);

export const EF_ELE_08_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Do you work at night?", ["Do you work at night?", "Does he work at night?", "Do you work at nine?", "Do you walk at night?"]),
      listen("Does he have free weekends?", ["Does he have free weekends?", "Do he have free weekends?", "Does she have free weekends?", "Does he have three weekends?"]),
      listen("What does your husband do?", ["What does your husband do?", "What do your husband do?", "What does your husband say?", "Where does your husband work?"]),
      listen("No, he doesn't.", ["No, he doesn't.", "No, he don't.", "No, she doesn't.", "No, he isn't."]),
      listen("Yes, I do. I love it.", ["Yes, I do. I love it.", "Yes, I am. I love it.", "Yes, I do. I like it.", "Yes, I does. I love it."]),
      listen("She's a receptionist in a hotel.", ["She's a receptionist in a hotel.", "She's a receptionist in a hospital.", "He's a receptionist in a hotel.", "She's a reception in a hotel."]),
    ],
  },
  {
    title: "He works at night, but she works during the day",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to an interview with Jess. Her husband Carl works at night. Answer the questions.",
    questions: [
      hearing(track("3.8"))("What does Jess do?", ["She's an administrator.", "She's a police officer.", "She's a teacher.", "She's a receptionist."]),
      hearing(track("3.8"))("When does Jess work?", ["From 9.00 to 5.00, Monday to Friday", "At night", "At the weekend", "From 8.00 p.m. to 6.00 a.m."]),
      hearing(track("3.8"))("What does Carl do?", ["He's a police officer.", "He's a taxi driver.", "He's an administrator.", "He's a doctor."]),
      hearing(track("3.8"))("When does Carl work?", ["From 8.00 p.m. to 6.00 in the morning", "From 9.00 to 5.00", "Only on Saturdays", "From 6.00 a.m. to 8.00 p.m."]),
      hearing(track("3.8"))("What are Carl's free days?", ["Wednesday and Thursday", "Saturday and Sunday", "Monday and Friday", "He doesn't have free days."]),
      hearing(track("3.8"))("Why does Carl work on Saturday and Sunday?", ["They're busy nights for police officers.", "He likes the weekend.", "Jess works at the weekend too.", "He earns a lot of money."]),
      hearing(track("3.8"))("What does Jess sometimes have for dinner?", ["Cookies", "Pizza", "Vegetables", "Nothing"]),
    ],
  },
  {
    title: "Sounds: /ɜː/ and /ə/",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the sentences. Choose the missing word.",
    questions: [
      gaps(track("3.13"), [
        ["Doctors and lawyers ___ a lot.", "earn", "learn", "work"],
        ["Journalists ___ all over the world.", "work", "walk", "travel"],
        ["She's a ___. Her name's Ursula.", "teacher", "nurse", "doctor"],
        ["He's a taxi driver. He works ___ hours a week.", "thirty", "thirteen", "forty"],
        ["I'm a ___ in a burger restaurant.", "waiter", "chef", "cleaner"],
        ["I study ___ at university.", "German", "journalism", "history"],
      ]),
    ],
  },
  {
    title: "His job, her job: Alex",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a radio game. A team asks Alex questions about his job. What are Alex's answers?",
    questions: [
      hearing(track("3.14"))("Do you work in an office?", ["No, I don't.", "Yes, I do.", "It depends.", "Sometimes."]),
      hearing(track("3.14"))("Do you work in the evening?", ["It depends. Yes, sometimes.", "No, never.", "Yes, every evening.", "No, I don't."]),
      hearing(track("3.14"))("Do you make things?", ["No, I don't.", "Yes, I do.", "Sometimes.", "It depends."]),
      hearing(track("3.14"))("Do you wear a uniform or special clothes?", ["Yes, special clothes.", "No, I don't.", "Yes, a uniform.", "It depends."]),
      hearing(track("3.14"))("Do you drive in your job?", ["No, I don't.", "Yes, I do.", "Sometimes.", "Yes, every day."]),
      hearing(track("3.14"))("Do you work in a team?", ["Yes, with ten other people.", "No, I work alone.", "Yes, with two other people.", "It depends."]),
      hearing(track("3.14"))("Do you speak foreign languages?", ["No, only English.", "Yes, French and Spanish.", "Yes, a little German.", "It depends."]),
      hearing(track("3.14"))("Do you travel?", ["Yes, at weekends — but not every weekend.", "No, never.", "Yes, every day.", "Only on holiday."]),
    ],
  },
  {
    title: "His job, her job: Sue",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Now the team asks Sue about her job. What are Sue's answers?",
    questions: [
      hearing(track("3.15"))("Do you work outside?", ["It depends. Outside and inside.", "Yes, always.", "No, I don't.", "Only at the weekend."]),
      hearing(track("3.15"))("Do you work at the weekend?", ["Yes, I do.", "No, I don't.", "It depends.", "Only on Sundays."]),
      hearing(track("3.15"))("Do you work with the public?", ["No, I don't.", "Yes, I do.", "Sometimes.", "It depends."]),
      hearing(track("3.15"))("Do you have good holidays?", ["No, I don't. I never have any holidays.", "Yes, very good holidays.", "Yes, in the summer.", "It depends."]),
      hearing(track("3.15"))("Do you earn a lot of money?", ["No, nothing! I don't have a salary.", "Yes, a lot.", "Not much.", "It depends."]),
      hearing(track("3.15"))("Do you like your job?", ["Yes, I do! I love it.", "No, I don't.", "Not really.", "It depends."]),
    ],
  },
  {
    title: "Where do they work?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the jobs to the places.",
    questions: pairs([
      ["police officer|a police station", "actor|a theatre", "teacher|a school", "receptionist|a hotel"],
      ["nurse|a hospital", "chef|a kitchen", "pilot|a plane", "shop assistant|a shop"],
      ["administrator|an office", "factory worker|a factory", "vet|an animal hospital", "waiter|a restaurant"],
    ]),
  },
  {
    title: "Which job?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Read the sentence. Choose the job.",
    questions: [
      say("I cut people's hair. I'm a ___.", ["hairdresser", "dentist", "cleaner", "builder"]),
      say("I look after people on a plane. I'm a ___.", ["flight attendant", "pilot", "receptionist", "soldier"]),
      say("I'm a doctor for animals. I'm a ___.", ["vet", "nurse", "dentist", "chef"]),
      say("I design buildings. I'm an ___.", ["architect", "engineer", "accountant", "actor"]),
      say("I write for a newspaper. I'm a ___.", ["journalist", "musician", "lawyer", "manager"]),
      say("I don't have a job. I'm ___.", ["unemployed", "retired", "a student", "a manager"]),
      say("I'm 70 and I don't work now. I'm ___.", ["retired", "unemployed", "a soldier", "a cleaner"]),
    ],
  },
  {
    title: "a or an?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose a or an.",
    questions: [
      say("She's ___ engineer.", ["an", "a"]),
      say("He's ___ taxi driver.", ["a", "an"]),
      say("I'm ___ accountant.", ["an", "a"]),
      say("My sister is ___ nurse.", ["a", "an"]),
      say("He's ___ actor.", ["an", "a"]),
      say("She's ___ musician.", ["a", "an"]),
    ],
  },
  {
    title: "Do or Does?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("___ you work at night?", ["Do", "Does", "Are", "Is"]),
      say("___ your husband work at the weekend?", ["Does", "Do", "Is", "Are"]),
      say("___ they have free weekends?", ["Do", "Does", "Are", "Have"]),
      say("What ___ your sister do?", ["does", "do", "is", "are"]),
      say("Where ___ you live?", ["do", "does", "are", "is"]),
      say("___ Jess like her job?", ["Does", "Do", "Is", "Has"]),
      say("Does he speak English? — Yes, he ___.", ["does", "do", "is", "speaks"]),
      say("Do you wear a uniform? — No, I ___.", ["don't", "doesn't", "am not", "not"]),
    ],
  },
  {
    title: "Ask the question",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the missing words to make a question.",
    questions: written([
      ["You work in an office. → ___ work in an office?", "Do you"],
      ["He works long hours. → ___ work long hours?", "Does he"],
      ["She earns a lot of money. → ___ earn a lot of money?", "Does she"],
      ["They wear a uniform. → ___ wear a uniform?", "Do they"],
      ["Carl works at night. → ___ Carl work at night?", "Does"],
      ["Your parents speak French. → ___ your parents speak French?", "Do"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("*Do he work at night?", "he / she / it → Does: Does he work at night?"),
      mistake("Does she *works in a hotel?", "After does use the base form: work."),
      mistake("What *do your husband do?", "your husband = he → does."),
      mistake("*Are you work long hours?", "Present simple questions use do / does, not be."),
      mistake("Do you like your job? — Yes, I *like.", "Short answer: Yes, I do."),
      mistake("She's *nurse.", "Use a / an with jobs: She's a nurse."),
      mistake("He's *a engineer.", "engineer starts with a vowel sound → an."),
    ],
  },
  {
    title: "Day and night",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Answer the questions.",
    questions: [
      read("What does Amina do?", ["She's a nurse.", "She's a taxi driver.", "She's a doctor.", "She's a receptionist."]),
      read("How many days a week does Amina work?", ["Four", "Five", "Six", "Twelve"]),
      read("What does Bobur do?", ["He's a taxi driver.", "He's a nurse.", "He's a police officer.", "He's a waiter."]),
      read("When does Bobur work?", ["At night", "During the day", "At the weekend", "In the morning"]),
      read("What do they do on Sundays?", ["They have lunch at Amina's parents' house.", "They go to the theatre.", "They work.", "They have breakfast together."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Amina works in a small hospital.", false, "She works in a big hospital in Tashkent."),
      tf("Amina works with the public.", true),
      tf("Amina earns a lot of money.", false, "She says: I don't earn a lot of money."),
      tf("Bobur finishes work at six in the morning.", true),
      tf("Amina and Bobur have breakfast together.", false, "When Bobur comes home, Amina goes to work."),
    ],
  },
  {
    title: "Word stress: jobs",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Listen to the word. Tap the stressed syllable.",
    questions: stress([
      ["ac|coun|tant", 1],
      ["ad|min|is|tra|tor", 1],
      ["ar|chi|tect", 0],
      ["en|gi|neer", 2, "en-gi-NEER: the stress is at the end."],
      ["jour|nal|ist", 0],
      ["mu|si|cian", 1],
      ["re|cep|tion|ist", 1],
      ["po|lice", 1],
    ]),
  },
  {
    title: "Make a question",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What do you do?",
      "Do you work long hours?",
      "Does he have free weekends?",
      "What does your husband do?",
      "Do you have time together?",
      "Does she work with the public?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "What do you do?",
      "I'm a nurse. I work at night.",
      "Do you work at the weekend? — Yes, I do.",
      "Does he wear a uniform? — No, he doesn't.",
      "Doctors and lawyers earn a lot.",
      "It depends.",
    ]),
  },
];
