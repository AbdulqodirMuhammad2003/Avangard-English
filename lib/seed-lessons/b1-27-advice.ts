/**
 * B1, 27-dars — «Social media, doctors and letters». Fe'l + predlog (depend on,
 * belong to, believe in …), shifokorda va dorixonada maslahat so'rash,
 * rasmiy xat (Dear Sir/Madam, Please find enclosed …).
 * Navigate B1, 9.3–9.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_27_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🔗", "depend on", "dɪˈpend ɒn|dipend on", "fe'l", "Bog'liq bo'lmoq; tayanmoq", "Need someone or something; be decided by something.", "Your success doesn't depend on other people.", "Muvaffaqiyatingiz boshqalarga bog'liq emas."),
      w("🏷️", "belong to", "bɪˈlɒŋ tə|bilong tu", "fe'l", "Tegishli bo'lmoq", "Be someone's thing; be a member of a group.", "Does this bag belong to you?", "Bu sumka sizga tegishlimi?"),
      w("🙏", "believe in", "bɪˈliːv ɪn|biliiv in", "fe'l", "Ishonmoq (mavjudligiga, kuchiga)", "Think that something is real, good or possible.", "I believe in hard work, not in luck.", "Men omadga emas, mehnatga ishonaman."),
      w("🧱", "consist of", "kənˈsɪst əv|kansist av", "fe'l", "…dan iborat bo'lmoq", "Be made of different parts.", "A good breakfast should consist of eggs, bread and fruit.", "Yaxshi nonushta tuxum, non va mevadan iborat bo'lishi kerak."),
      w("💤", "dream of", "ˈdriːm əv|driim av", "fe'l", "Orzu qilmoq", "Want something very much.", "I dream of visiting New York one day.", "Bir kun Nyu-Yorkka borishni orzu qilaman."),
      w("💥", "happen to", "ˈhæpən tə|hepan tu", "fe'l", "(Kimdir bilan) sodir bo'lmoq", "Be something that a person experiences.", "Did anything interesting happen to you today?", "Bugun siz bilan biror qiziq voqea bo'ldimi?"),
      w("🏆", "succeed in", "səkˈsiːd ɪn|saksiid in", "fe'l", "Muvaffaqiyat qozonmoq", "Manage to do something you wanted.", "You can succeed in anything if you try hard.", "Harakat qilsangiz, har qanday ishda muvaffaqiyat qozonasiz."),
      w("💡", "think of", "ˈθɪŋk əv|sink av", "fe'l", "O'ylab topmoq; eslamoq", "Have an idea or a name in your mind.", "I can't think of the right word in English.", "Inglizcha to'g'ri so'z esimga kelmayapti."),
      w("😟", "worry about", "ˈwʌri əˌbaʊt|wari abaut", "fe'l", "Xavotir olmoq", "Be unhappy because you think about problems.", "Don't worry about the exam. You're ready!", "Imtihondan xavotir olma. Tayyorsan!"),
      w("🏢", "work for", "ˈwɜːk fə|wook fa", "fe'l", "(Kompaniyada) ishlamoq", "Have a job in a company.", "My brother and I work for the same bank.", "Akam ikkimiz bitta bankda ishlaymiz."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🤕", "headache", "ˈhedeɪk|hedeyk", "ot", "Bosh og'rig'i", "A pain in your head.", "I've got a terrible headache.", "Boshim qattiq og'riyapti."),
      w("🗣️", "sore throat", "ˌsɔː ˈθrəʊt|soo srout", "ot", "Tomoq og'rig'i", "Pain in your throat when you're ill.", "I've got a sore throat and I can't speak.", "Tomog'im og'riyapti, gapira olmayapman."),
      w("🤢", "feel sick", "ˌfiːl ˈsɪk|fiil sik", "ibora", "Ko'ngil aynimoq", "Feel that food will come up from your stomach.", "I always feel sick on boats.", "Qayiqda doim ko'nglim ayniydi."),
      w("🌡️", "have a temperature", "ˌhæv ə ˈtemprətʃə|hev a tempracha", "ibora", "Isitmasi bo'lmoq", "Be hotter than normal because you're ill.", "You're very hot. I think you have a temperature.", "Juda issiqsan. Menimcha, isitmang bor."),
      w("🦟", "bite", "baɪt|bayt", "fe'l", "Chaqmoq, tishlamoq", "Cut with teeth; what a mosquito does.", "Mosquitoes always bite me in summer.", "Yozda chivinlar meni doim chaqadi."),
      w("🦴", "broken arm", "ˌbrəʊkən ˈɑːm|broukan aam", "ot", "Singan qo'l", "When the bone in your arm is in two pieces.", "He's in hospital with a broken arm.", "U qo'li singani uchun kasalxonada."),
      w("💊", "painkiller", "ˈpeɪnkɪlə|peynkila", "ot", "Og'riq qoldiruvchi dori", "Medicine that stops pain.", "Take a painkiller before you go to bed.", "Uxlashdan oldin og'riq qoldiruvchi iching."),
      w("📄", "prescription", "prɪˈskrɪpʃn|priskripshn", "ot", "Retsept", "A paper from the doctor for getting medicine.", "The doctor gave me a prescription for some tablets.", "Shifokor tabletkalar uchun retsept berdi."),
      w("🩻", "X-ray", "ˈeks reɪ|eks rey", "ot", "Rentgen", "A photo of the inside of your body.", "The hospital did an X-ray of my leg.", "Kasalxonada oyog'imni rentgen qilishdi."),
      w("🛋️", "take it easy", "ˌteɪk ɪt ˈiːzi|teyk it iizi", "ibora", "O'zini zo'riqtirmaslik, dam olmoq", "Relax and not do too much.", "You should take it easy for a few days.", "Bir necha kun o'zingizni zo'riqtirmang."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("💌", "covering letter", "ˌkʌvərɪŋ ˈletə|kavaring leta", "ot", "Ilova xat (hujjatlar bilan yuboriladigan)", "A letter that you send with documents.", "Send your CV with a short covering letter.", "CV'ingizni qisqa ilova xat bilan yuboring."),
      w("🎩", "formal", "ˈfɔːml|fooml", "sifat", "Rasmiy", "Serious and official; not for friends.", "«Dear Sir» is a formal greeting.", "«Dear Sir» — rasmiy murojaat."),
      w("📎", "enclose", "ɪnˈkləʊz|inklouz", "fe'l", "Xatga ilova qilmoq", "Put something in an envelope with a letter.", "I enclose a copy of my degree certificate.", "Diplomim nusxasini ilova qilaman."),
      w("📜", "certificate", "səˈtɪfɪkət|satifikat", "ot", "Sertifikat, guvohnoma", "An official paper that proves something.", "Here's a copy of my medical certificate.", "Mana tibbiy guvohnomam nusxasi."),
      w("🙇", "request", "rɪˈkwest|rikwest", "fe'l", "So'ramoq (rasman)", "Ask for something politely or formally.", "I am writing to request more time.", "Qo'shimcha vaqt so'rab yozmoqdaman."),
      w("📚", "assignment", "əˈsaɪnmənt|asaynmant", "ot", "Topshiriq, yozma ish", "A piece of work that a student has to do.", "Can I have more time to do my assignment?", "Topshirig'im uchun qo'shimcha vaqt bera olasizmi?"),
      w("👀", "look forward to", "ˌlʊk ˈfɔːwəd tə|luk foowad tu", "ibora", "Intiqib kutmoq", "Feel happy about something in the future.", "I look forward to hearing from you.", "Javobingizni kutib qolaman."),
      w("🖋️", "Yours sincerely", "ˌjɔːz sɪnˈsɪəli|yooz sinsiali", "ibora", "Hurmat bilan (ismi ma'lum odamga)", "The end of a formal letter when you know the name.", "Yours sincerely, Aziza Karimova", "Hurmat bilan, Aziza Karimova"),
      w("📱", "social media", "ˌsəʊʃl ˈmiːdiə|soushl miidia", "ot", "Ijtimoiy tarmoqlar", "Websites and apps where people share things.", "I spend too much time on social media.", "Ijtimoiy tarmoqlarda juda ko'p vaqt o'tkazaman."),
      w("❤️‍🩹", "charity", "ˈtʃærəti|cherati", "ot", "Xayriya tashkiloti", "An organization that helps people.", "She gives money to a charity for children.", "U bolalarga yordam beradigan xayriya tashkilotiga pul beradi."),
    ],
  },
];

const LETTER = `12 Navoi Street
Samarkand
5th October

Dear Mrs Holt,

I am writing to apply for the evening course in business English. I work for a small travel company and my job depends on speaking to customers from many countries.

As requested, I enclose a copy of my passport and my B1 certificate. Please note that I will be away from 20th to 27th October because I have to go to hospital for a small operation on my knee.

I am happy to provide any additional information that you need. I look forward to hearing from you.

Yours sincerely,
Kamola Yusupova

Enclosures: passport (copy), B1 certificate`;
const read = reading(LETTER);

const tf = trueFalse(`Q: Dear Doctor Lee, I'm a student and I've got a headache every evening. I worry about my exams and I study until 2 a.m. What should I do? — Otabek
A: Dear Otabek, It's normal to worry about exams, but success doesn't consist of working all night! Firstly, you should drink more water — at least eight glasses a day. Secondly, try going for a short walk every two hours. Then, look at your phone: I don't think you should use it after ten in the evening. Finally, you mustn't take painkillers every day. If you still have headaches in two weeks, see a doctor.`);

export const B1_27_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("It depends on the weather.", ["It depends on the weather.", "It depended on the weather.", "It depends on whether.", "He depends on the weather."]),
      listen("You shouldn't go to work.", ["You shouldn't go to work.", "You should go to work.", "You couldn't go to work.", "You shouldn't go to walk."]),
      listen("What happened to your leg?", ["What happened to your leg?", "What happens to your leg?", "What happened to her leg?", "What's happened to your leg?"]),
      listen("Have you got anything for a headache?", ["Have you got anything for a headache?", "Have you got a headache?", "Has he got anything for a headache?", "Have you got something for a head cold?"]),
      listen("You could try this cream.", ["You could try this cream.", "You could try ice cream.", "Could you try this cream?", "You should try this cream."]),
      listen("prescription", ["prescription", "description", "subscription", "presentation"]),
      listen("throat", ["throat", "throw it", "thought", "coat"]),
      listen("charity", ["charity", "cherry tea", "chair", "clarity"]),
    ],
  },
  {
    title: "Which preposition?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct preposition.",
    questions: [
      say("The price depends ___ the size.", ["on", "of", "in", "to"]),
      say("This phone doesn't belong ___ me.", ["to", "for", "of", "with"]),
      say("The exam consists ___ three parts.", ["of", "in", "on", "from"]),
      say("She doesn't believe ___ ghosts.", ["in", "on", "to", "at"]),
      say("He finally succeeded ___ passing his driving test.", ["in", "of", "to", "for"]),
      say("They work ___ an international company.", ["for", "of", "on", "about"]),
      say("Try not to worry ___ money all the time.", ["about", "of", "for", "to"]),
      say("What's happened ___ the old cinema? It's gone!", ["to", "of", "for", "in"]),
    ],
  },
  {
    title: "Problems and advice",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the problems to the advice.",
    questions: pairs([
      ["I've got a headache.|Take a painkiller.", "I've broken my arm.|Go to hospital for an X-ray.", "I've got insect bites.|Put some cream on them.", "I've hurt my back.|Don't lift anything heavy."],
      ["I've got a temperature.|Stay in bed and drink water.", "I've hurt my ankle.|Don't walk on it.", "I've got a sore throat.|Have some tea with honey.", "I feel stressed.|Take it easy this weekend."],
    ]),
  },
  {
    title: "Meet Ilaria",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the introduction. Choose the missing words.",
    questions: [
      gaps(track("9.5"), [
        ["Ilaria di Genaro is a professional ___.", "photographer", "journalist", "doctor"],
        ["She's worked ___ newspapers from all around the world.", "for", "with", "at"],
        ["She ___ social media for her job.", "depends on", "believes in", "thinks of"],
        ["She started to ___ spending too much time on it.", "worry about", "dream of", "talk about"],
        ["Her average day ___ checking social media sites.", "consisted of", "depended on", "started with"],
      ]),
    ],
  },
  {
    title: "Giving up social media",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the interview with Ilaria. Choose the correct answer.",
    questions: [
      hearing(track("9.6"))("Why did she use social media?", ["For work and for friends and family", "Only for work", "To read the news", "To sell her phone"]),
      hearing(track("9.6"))("How did she find out about the problem?", ["She counted how often she checked the sites.", "Her boss told her.", "She lost her job.", "She read an article."]),
      hearing(track("9.6"))("What happened when she just tried to stop?", ["She couldn't do it.", "It worked for a year.", "She felt much better.", "She sold her tablet."]),
      hearing(track("9.6"))("Why didn't the app help in the end?", ["She didn't have it on her new phone.", "It was too expensive.", "It stopped working.", "She forgot the password."]),
      hearing(track("9.6"))("What was her final idea?", ["Giving money to charity each time she looked", "Throwing away her phone", "Asking a friend to help", "Working without a computer"]),
      hearing(track("9.6"))("How often does she check social media now?", ["A few times a day", "Twelve times an hour", "Never", "Once a week"]),
    ],
  },
  {
    title: "Three patients",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three conversations. Choose the correct answer.",
    questions: [
      hearing(track("9.7"))("How did the first patient hurt his back?", ["Lifting suitcases", "Playing football", "Driving", "Falling off a bike"]),
      hearing(track("9.7"))("How often should he take the tablets?", ["Three times a day before meals", "Twice a day after meals", "Once a day", "Every night"]),
      hearing(track("9.7"))("What bit the woman in conversation 2?", ["Probably a mosquito", "A dog", "A snake", "A spider"]),
      hearing(track("9.7"))("What should she do at night?", ["Keep the windows closed", "Use the cream", "Wear long clothes", "Turn off the lights"]),
      hearing(track("9.7"))("What happened to Joseph?", ["He ran into a wall.", "He fell from a tree.", "A car hit him.", "He fought with a friend."]),
      hearing(track("9.7"))("What will they do with Joseph next?", ["Give him painkillers and an X-ray", "Send him home", "Give him a cream", "Phone his mother"]),
    ],
  },
  {
    title: "Who says what?",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear eight sentences. Choose the missing words.",
    questions: [
      gaps(track("9.8"), [
        ["You should ___.", "take it easy", "take a tablet", "stay in bed"],
        ["You ___ lift anything heavy.", "mustn't", "shouldn't", "must"],
        ["Can I ___ you?", "help", "ask", "tell"],
        ["Have you got anything ___ insect bites?", "for", "about", "against"],
        ["You ___ this cream, which should help.", "could try", "should try", "must try"],
        ["It's ___ to keep your windows closed at night.", "a good idea", "important", "a bad idea"],
        ["He must try to ___.", "keep still", "stay calm", "sit down"],
        ["I don't think you ___ feel bad.", "should", "must", "could"],
      ]),
    ],
  },
  {
    title: "A formal letter",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the letter. Choose the correct answer.",
    questions: [
      read("Why is Kamola writing?", ["To join an English course", "To ask for a job", "To complain about a course", "To cancel her place"]),
      read("Why is English important for her?", ["She speaks to foreign customers at work.", "She wants to live abroad.", "She teaches English.", "Her boss is British."]),
      read("What does she send with the letter?", ["Copies of two documents", "Money for the course", "Her CV and a photo", "A medical certificate"]),
      read("Why will she be away in October?", ["She's having an operation.", "She's going on holiday.", "She has a business trip.", "She's taking an exam."]),
      read("Why does she finish with «Yours sincerely»?", ["She knows Mrs Holt's name.", "She's a friend of Mrs Holt.", "The letter is informal.", "She doesn't know the name."]),
    ],
  },
  {
    title: "Ask Doctor Lee",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the question and the answer. True or false?",
    questions: [
      tf("Otabek goes to bed very late.", true),
      tf("The doctor thinks it's strange to worry about exams.", false, "It's normal."),
      tf("The doctor's second idea is to walk a little during the day.", true),
      tf("Otabek should take a painkiller every evening.", false, "You mustn't take painkillers every day."),
      tf("He should see a doctor if the problem continues.", true),
    ],
  },
  {
    title: "Formal or informal?",
    skill: "Writing",
    kind: "choice",
    instructions: "Choose the more formal expression.",
    questions: [
      say("Start of a letter to a university (you don't know the name):", ["Dear Sir/Madam,", "Hi there,", "Hello Prof,", "Dear friend,"]),
      say("The end of a letter that starts «Dear Sir/Madam»:", ["Yours faithfully,", "Take care,", "Love,", "See you,"]),
      say("The end of a letter that starts «Dear Dr Cheung»:", ["Yours sincerely,", "Bye for now,", "Yours faithfully,", "Cheers,"]),
      say("«Here's my CV» →", ["Please find enclosed my CV.", "Look, my CV!", "I've got my CV.", "Take my CV."]),
      say("«Can't wait to hear from you!» →", ["I look forward to hearing from you.", "Write soon!", "Answer me, please.", "Talk to you later."]),
      say("«Please can I have more time?» →", ["I am writing to request more time.", "I want more time.", "Give me more time, please.", "More time would be cool."]),
    ],
  },
  {
    title: "Write the preposition",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the missing preposition.",
    questions: written([
      ["My brother dreams ___ becoming a pilot.", "of|about"],
      ["I look forward ___ meeting you.", "to"],
      ["Water consists ___ hydrogen and oxygen.", "of"],
      ["It depends ___ the traffic.", "on|upon"],
      ["Do you belong ___ any clubs?", "to"],
      ["I really believe ___ you. You can do it!", "in"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I look forward to *hear from you.", "look forward to + -ing."),
      mistake("It depends *from the price.", "depend on."),
      mistake("You should *to see a doctor.", "should + infinitive without to."),
      mistake("I'm worried about *fail the exam.", "preposition + -ing: failing."),
      mistake("Have you got anything *of a sore throat?", "something for a problem."),
      mistake("This car belongs *for my uncle.", "belong to."),
    ],
  },
  {
    title: "At the chemist's",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What can I do for you?", ["I've got a terrible cough. Have you got anything for it?", "I do it for you.", "You can do it.", "I'm a chemist."]),
      say("How often should I take these tablets?", ["Twice a day after meals.", "Two days ago.", "With your hand.", "For the headache."]),
      say("I've hurt my ankle.", ["I think you should go to hospital for an X-ray.", "You should run more.", "Your ankle is nice.", "I don't hurt it."]),
      say("I feel so bad about the accident.", ["I don't think you should feel bad. It wasn't your fault.", "You must feel very bad.", "Accidents are good.", "Put some cream on it."]),
      say("I can't sleep at night.", ["You could try reading a book before bed.", "You mustn't sleep.", "Night is dark.", "It's a good idea to drink coffee."]),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I do not think you should go to work.",
      "It is a good idea to drink lots of water.",
      "Have you got anything for a sore throat?",
      "I am writing to apply for the course.",
      "She worries about spending too much money.",
      "I look forward to hearing from you.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "You should take it easy.",
      "Have you got anything for a headache?",
      "It depends on the weather.",
      "You mustn't lift anything heavy.",
      "Does this bag belong to you?",
      "I look forward to hearing from you.",
    ]),
  },
];
