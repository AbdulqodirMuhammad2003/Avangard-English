/**
 * B1, 34-dars — «The working environment». Kasblar, sohalar va ish joylari
 * (accountant, judge, laboratory, construction …), ochiq ofislar.
 * Grammatika: present perfect + for / since, How long have you …?
 * Navigate B1, 12.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_34_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🧮", "accountant", "əˈkaʊntənt|akauntant", "ot", "Hisobchi, buxgalter", "A person who works with a company's money.", "I'd like to become an accountant.", "Men buxgalter bo'lmoqchiman."),
      w("⚖️", "judge", "dʒʌdʒ|jaj", "ot", "Sudya", "The person who decides in a court.", "Martha works as a judge.", "Marta sudya bo'lib ishlaydi."),
      w("👩‍⚕️", "nurse", "nɜːs|noos", "ot", "Hamshira", "A person who looks after ill people.", "I work as a nurse.", "Men hamshira bo'lib ishlayman."),
      w("👷", "builder", "ˈbɪldə|bilda", "ot", "Quruvchi", "A person who makes houses.", "The builder finished our house in May.", "Quruvchi uyimizni may oyida bitirdi."),
      w("💻", "software developer", "ˈsɒftweə dɪˌveləpə|softwea divelapa", "ot", "Dasturchi", "A person who writes computer programs.", "I'm a software developer for a big company.", "Men katta kompaniyada dasturchiman."),
      w("🗂️", "administrator", "ədˈmɪnɪstreɪtə|administreyta", "ot", "Administrator", "A person who organizes the work of an office.", "The administrator answered my email.", "Administrator emailimga javob berdi."),
      w("📅", "personal assistant", "ˌpɜːsənl əˈsɪstənt|poosanl asistant", "ot", "Shaxsiy yordamchi", "A person who helps a boss with meetings, letters, etc.", "She's a personal assistant to a film director.", "U kinorejissyorning shaxsiy yordamchisi."),
      w("🔬", "scientist", "ˈsaɪəntɪst|sayantist", "ot", "Olim", "A person who works in science.", "The scientist won an international prize.", "Olim xalqaro mukofot oldi."),
      w("🎓", "profession", "prəˈfeʃn|prafeshn", "ot", "Kasb, soha", "A job that needs special training.", "What profession do you work in?", "Qaysi sohada ishlaysiz?"),
      w("📋", "administration", "ədˌmɪnɪˈstreɪʃn|administreyshn", "ot", "Boshqaruv, ma'muriyat", "The work of organizing a company or office.", "I work in administration.", "Men ma'muriyatda ishlayman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧪", "laboratory", "ləˈbɒrətri|labaratri", "ot", "Laboratoriya", "A room where scientists work.", "He works in a laboratory.", "U laboratoriyada ishlaydi."),
      w("🏗️", "building site", "ˈbɪldɪŋ saɪt|bilding sayt", "ot", "Qurilish maydoni", "A place where a house or road is being made.", "Nicholas works on a building site.", "Nikolas qurilish maydonida ishlaydi."),
      w("🏛️", "court", "kɔːt|koot", "ot", "Sud", "The place where a judge works.", "The thief had to go to court.", "O'g'ri sudga borishga majbur bo'ldi."),
      w("🧱", "construction", "kənˈstrʌkʃn|kanstrakshn", "ot", "Qurilish (soha)", "The work of making buildings and roads.", "She works for a construction company.", "U qurilish kompaniyasida ishlaydi."),
      w("⚙️", "engineering", "ˌendʒɪˈnɪərɪŋ|enjinirring", "ot", "Muhandislik", "The work of designing machines, roads, bridges.", "I'm studying engineering at university.", "Men universitetda muhandislikni o'qiyapman."),
      w("🩺", "health care", "ˈhelθ keə|hels kea", "ot", "Sog'liqni saqlash", "The work of keeping people healthy.", "They both work in health care.", "Ularning ikkalasi ham sog'liqni saqlashda ishlaydi."),
      w("🛍️", "sales", "seɪlz|seylz", "ot", "Savdo bo'limi", "The part of a company that sells things.", "I work in sales, so I talk to customers all day.", "Men savdo bo'limidaman, kun bo'yi mijozlar bilan gaplashaman."),
      w("🏢", "politics", "ˈpɒlətɪks|politiks", "ot", "Siyosat", "The work of government.", "He wants to retire from politics next year.", "U kelasi yil siyosatdan ketmoqchi."),
      w("🧬", "medical research", "ˌmedɪkl rɪˈsɜːtʃ|medikl risooch", "ot", "Tibbiy tadqiqot", "Studying illnesses to find cures.", "She's in medical research at the university.", "U universitetda tibbiy tadqiqot bilan shug'ullanadi."),
      w("🪑", "open-plan", "ˌəʊpən ˈplæn|oupan plen", "sifat", "Ochiq (devorsiz ofis)", "With no walls between the desks.", "I work in an open-plan office.", "Men ochiq ofisda ishlayman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("⏱️", "for", "fɔː|foo", "predlog", "… davomida, … dan beri (muddat)", "Used with a length of time.", "I've worked here for five years.", "Bu yerda besh yildan beri ishlayman."),
      w("📍", "since", "sɪns|sins", "predlog", "… dan beri (boshlanish vaqti)", "Used with the beginning of a time.", "I've been a journalist since 2001.", "2001-yildan beri jurnalistman."),
      w("⌛", "for ages", "fər ˈeɪdʒɪz|far eyjiz", "ibora", "Ancha vaqtdan beri", "For a very long time.", "I haven't seen him for ages.", "Uni anchadan beri ko'rmadim."),
      w("🔊", "noise", "nɔɪz|noyz", "ot", "Shovqin", "Loud or unpleasant sound.", "I can't work with all this noise.", "Bunday shovqinda ishlay olmayman."),
      w("🤫", "silence", "ˈsaɪləns|saylans", "ot", "Jimlik", "When there is no sound.", "We worked in silence for an hour.", "Bir soat jimlikda ishladik."),
      w("📊", "productivity", "ˌprɒdʌkˈtɪvəti|prodaktivati", "ot", "Unumdorlik", "How much work people do.", "Noise can reduce productivity by 66%.", "Shovqin unumdorlikni 66% ga kamaytirishi mumkin."),
      w("🗣️", "communicate", "kəˈmjuːnɪkeɪt|kamyuunikeyt", "fe'l", "Muloqot qilmoq", "Share information with other people.", "We communicate mostly by email.", "Biz asosan email orqali muloqot qilamiz."),
      w("👥", "colleague", "ˈkɒliːɡ|koliig", "ot", "Hamkasb", "A person you work with.", "My colleague sits next to me.", "Hamkasbim yonimda o'tiradi."),
      w("🚪", "private", "ˈpraɪvət|prayvat", "sifat", "Shaxsiy, alohida", "Only for one person or group.", "My boss has a private office.", "Boshlig'imning alohida xonasi bor."),
      w("😖", "stressful", "ˈstresfl|stresfl", "sifat", "Asabiy, zo'riqtiradigan", "Making you feel worried and tired.", "Being a doctor is a stressful job.", "Shifokorlik — asabiy ish."),
    ],
  },
];

const POSTS = `WHERE DO YOU WORK?

Kamron: I've worked from home since 2020. At first I loved it: no bus, no noise, lunch from my own fridge. But I haven't spoken to a colleague face to face for three months, and my cat isn't a good listener. Last week I started going to a café on Tuesdays. I've already made two friends there.

Elif: I've been a nurse for fourteen years, so my «office» is a long corridor! I've had the same locker since my first day. It's a stressful job, but I've never wanted to change it. My sister works in a bank. She sits in silence all day. I couldn't do that.

Oscar: Our company moved to an open-plan office in March. Since then, I've worn headphones every day. I know my colleague's holiday plans, his wife's birthday and his blood pressure, but I haven't finished one report on time! My manager has a private office, of course. She thinks our new office is wonderful.`;
const read = reading(POSTS);
const tf = trueFalse(POSTS);

export const B1_34_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("How long have you worked here?", ["How long have you worked here?", "How long did you work here?", "How long do you work here?", "How long have you walked here?"]),
      listen("I've known her for years.", ["I've known her for years.", "I knew her for years.", "I've known her four years.", "I know her for tears."]),
      listen("She's been a nurse since 2015.", ["She's been a nurse since 2015.", "She was a nurse in 2015.", "She's been a nurse since 2050.", "She's a nurse since 2015."]),
      listen("He hasn't had a holiday for ages.", ["He hasn't had a holiday for ages.", "He had a holiday ages ago.", "He has a holiday for ages.", "He hasn't got a holiday for ages."]),
      listen("How long has he known her?", ["How long has he known her?", "How long have you known her?", "How long does he know her?", "How long has she known him?"]),
      listen("accountant", ["accountant", "account", "assistant", "a counter"]),
      listen("laboratory", ["laboratory", "library", "laborer", "lavatory"]),
      listen("court", ["court", "coat", "caught it", "cot"]),
    ],
  },
  {
    title: "Jobs and places",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the jobs to the places or professions.",
    questions: pairs([
      ["judge|court", "scientist|laboratory", "builder|building site", "nurse|hospital"],
      ["software developer|IT", "doctor|health care", "administrator|administration", "lawyer|law"],
    ]),
  },
  {
    title: "Job or profession?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("I'm studying ___ at university.", ["engineering", "engineer", "an engineer", "builder"]),
      say("She works as ___.", ["an accountant", "accountant", "construction", "sales"]),
      say("He works in ___.", ["sales", "a salesman", "an administrator", "nurse"]),
      say("I work for a ___ company.", ["construction", "builder", "judge", "scientist"]),
      say("I'd like to become ___.", ["a nurse", "nursing", "health care", "nurse"]),
      say("There are no walls in our office. It's ___.", ["open-plan", "private", "silent", "stressful"]),
    ],
  },
  {
    title: "Open-plan offices",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the podcast. Choose the correct answer.",
    questions: [
      hearing(track("12.1"))("What does the presenter dislike?", ["The office", "The job", "The boss", "The salary"]),
      hearing(track("12.1"))("Where did the first open-plan offices appear?", ["In the USA", "In Germany", "In the UK", "In Japan"]),
      hearing(track("12.1"))("Why did offices change in the 1960s?", ["To help people share ideas", "To save money", "To make them quieter", "To use more machines"]),
      hearing(track("12.1"))("Why is it hard to write when someone is talking?", ["We can't hear the voice in our head.", "We want to join in.", "We can't see the screen.", "We feel tired."]),
      hearing(track("12.1"))("What does «pink noise» sound like?", ["Rain or wind", "Soft music", "People talking", "A busy road"]),
      hearing(track("12.1"))("What is a «break out area» for?", ["Informal meetings", "Sleeping", "Phone calls only", "Doing sport"]),
    ],
  },
  {
    title: "Missing words",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("12.1"), [
        ["I've been a newspaper journalist ___ 2001.", "since", "for", "in"],
        ["I've worked here ___ five years.", "for", "since", "over"],
        ["How long ___ open-plan offices?", "have we had", "did we have", "do we have"],
        ["Open-plan offices have been around since the late ___ century.", "19th", "20th", "18th"],
        ["The noise in open-plan offices can reduce productivity by ___%.", "66", "16", "60"],
      ]),
    ],
  },
  {
    title: "Two sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear two sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-12.1"), [
        ["Ford ___ cars for 110 years.", "has made", "made", "makes"],
        ["I haven't worked ___ my accident.", "since", "for", "after"],
      ]),
    ],
  },
  {
    title: "Where do you work?",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the posts. Choose the correct answer.",
    questions: [
      read("What is Kamron's problem?", ["He feels lonely.", "His flat is noisy.", "His cat is ill.", "He hates his job."]),
      read("Why does Kamron go to a café?", ["To be with other people", "To eat cheap lunch", "To meet his boss", "To use the Wi-Fi"]),
      read("How does Elif feel about her job?", ["She has never wanted to leave it.", "She'd like to work in a bank.", "She finds it boring.", "She started it last year."]),
      read("What has Oscar done since the move?", ["Worn headphones", "Changed his job", "Finished all his reports", "Got a private office"]),
      read("Why is the manager happy with the new office?", ["She doesn't work in the noisy part.", "She designed it.", "She likes music.", "She works from home."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the posts again. True or false?",
    questions: [
      tf("Kamron worked from home only in 2020.", false, "He has worked from home since 2020: he still does."),
      tf("Elif has been a nurse for more than ten years.", true),
      tf("Elif's sister has a quiet job.", true),
      tf("Oscar's company has been in the new office since March.", true),
      tf("Oscar knows nothing about his colleague.", false, "He knows too much!"),
    ],
  },
  {
    title: "For or since?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose for or since.",
    questions: [
      say("I've lived here ___ 2018.", ["since", "for", "from", "in"]),
      say("She's had a cold ___ three days.", ["for", "since", "from", "during"]),
      say("We've been friends ___ we were children.", ["since", "for", "when", "from"]),
      say("He's been at work ___ eight o'clock.", ["since", "for", "at", "from"]),
      say("They haven't eaten ___ hours.", ["for", "since", "in", "from"]),
      say("I haven't slept well ___ last Monday.", ["since", "for", "on", "in"]),
      say("She's worked there ___ a long time.", ["for", "since", "from", "at"]),
    ],
  },
  {
    title: "Which tense?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I ___ this job since 2012.", ["have had", "have", "had", "am having"]),
      say("How long ___ your boss?", ["have you known", "do you know", "are you knowing", "did you know"]),
      say("She ___ in Paris from 2005 to 2010. Now she lives in Rome.", ["worked", "has worked", "works", "has been working"]),
      say("We ___ in this flat for two years and we love it.", ["have been", "are", "were", "be"]),
      say("He ___ his job last week.", ["left", "has left", "leaves", "has been leaving"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the present perfect.",
    questions: written([
      ["I ___ (know) Aziz for ten years.", "have known|'ve known"],
      ["She ___ (be) a teacher since 2009.", "has been|'s been"],
      ["They ___ (not / have) a holiday since last summer.", "haven't had|have not had"],
      ["We ___ (live) in this street since 1998.", "have lived|'ve lived"],
      ["My father ___ (drive) the same car for twenty years.", "has driven"],
      ["I ___ (not / see) her since Monday.", "haven't seen|have not seen"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I've worked here *since three years.", "length of time: for."),
      mistake("She *is my boss since 2019.", "She has been my boss."),
      mistake("How long *do you known him?", "How long have you known …?"),
      mistake("We've lived here *for 2010.", "beginning: since."),
      mistake("He has *knew her since school.", "Past participle: known."),
      mistake("I work *like an accountant.", "work as + job."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "How long have you worked here?",
      "I have been a nurse for ten years.",
      "She has known him since university.",
      "We have not had a meeting since Monday.",
      "I would like to become a software developer.",
      "How long has she been your manager?",
    ]),
  },
  {
    title: "Talking about work",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What do you do?", ["I'm an accountant.", "I'm doing my homework.", "I do it well.", "I'm fine."]),
      say("How long have you been a builder?", ["For about six years.", "Since six years.", "Six years ago.", "In six years."]),
      say("Do you like your office?", ["Not really. It's open-plan and very noisy.", "Yes, I'm office.", "It's since Monday.", "I've been there for."]),
      say("What profession does she work in?", ["She works in health care.", "She works as.", "She's working today.", "She works at nine."]),
      say("When did you start this job?", ["In September.", "For two months.", "Since September.", "I've started."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "How long have you worked here?",
      "How long has he known her?",
      "I've been a teacher since 2010.",
      "I haven't seen her for ages.",
      "She works for a construction company.",
      "I work in an open-plan office.",
    ]),
  },
];
