/**
 * B1, 36-dars — «How (not) to get that job». Kutilmagan ma'lumot uchun
 * bog'lovchilar (although, even though, despite, however, instead), «in» bilan
 * iboralar (in charge of, in a hurry, in trouble …), CV yozish va ish
 * suhbatida savollarga javob berish.
 * Navigate B1, 12.3–12.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_36_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🔀", "although", "ɔːlˈðəʊ|oolzou", "bog'lovchi", "Garchi … bo'lsa ham", "Used before surprising information.", "Although it was hot, he wore a heavy suit.", "Havo issiq bo'lsa ham, u qalin kostyum kiydi."),
      w("❗", "even though", "ˌiːvn ˈðəʊ|iivn zou", "bog'lovchi", "… ga qaramay (kuchliroq)", "A stronger way to say «although».", "He answered his phone even though he was in an interview.", "Suhbatda bo'lishiga qaramay, u telefonga javob berdi."),
      w("🛡️", "despite", "dɪˈspaɪt|dispayt", "predlog", "… ga qaramay", "Used before a noun or -ing.", "She went to work despite feeling ill.", "Mazasi yo'qligiga qaramay, u ishga bordi."),
      w("↩️", "however", "haʊˈevə|haueva", "ravish", "Biroq", "Used at the start of a sentence to show contrast.", "They offered me the job. However, I didn't take it.", "Menga ishni taklif qilishdi. Biroq men olmadim."),
      w("🔄", "instead", "ɪnˈsted|insted", "ravish", "Buning o'rniga", "In place of something else.", "I asked her to call me. Instead, she emailed me.", "Unga qo'ng'iroq qilishini so'radim. Buning o'rniga u email yozdi."),
      w("👤", "candidate", "ˈkændɪdət|kendidat", "ot", "Nomzod", "A person who wants a job.", "The best candidate got the job.", "Eng yaxshi nomzod ishga olindi."),
      w("🎙️", "interview", "ˈɪntəvjuː|intavyuu", "ot", "Suhbat (ishga qabul)", "A meeting where someone asks you questions for a job.", "I've got a job interview on Friday.", "Juma kuni ishga qabul suhbatim bor."),
      w("📝", "apply for", "əˈplaɪ fə|aplay fa", "fe'l", "(Ishga) ariza bermoq", "Ask formally for a job.", "I want to apply for a job in sales.", "Savdo bo'limidagi ishga ariza bermoqchiman."),
      w("🌟", "impression", "ɪmˈpreʃn|impreshn", "ot", "Taassurot", "What people think of you when they first meet you.", "Try to make a good impression.", "Yaxshi taassurot qoldirishga harakat qiling."),
      w("🏢", "corporate", "ˈkɔːpərət|kooparat", "sifat", "Korporativ, kompaniyaga oid", "About a big company.", "He works at the corporate office of a shoe company.", "U poyabzal kompaniyasining bosh ofisida ishlaydi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("👑", "in charge of", "ɪn ˈtʃɑːdʒ əv|in chaaj av", "ibora", "… ga mas'ul", "Having control over something.", "The assistant manager's in charge of the hotel while the manager's away.", "Menejer yo'qligida mehmonxonaga yordamchi mas'ul."),
      w("🏃", "in a hurry", "ɪn ə ˈhʌri|in a hari", "ibora", "Shoshib", "Quickly, without much time.", "It's easy to make mistakes if you do things in a hurry.", "Shoshib ishlasang, xato qilish oson."),
      w("😬", "in trouble", "ɪn ˈtrʌbl|in trabl", "ibora", "Baloga qolgan", "In a situation where someone will be angry with you.", "If I'm late again, I'll be in trouble with the boss.", "Yana kechiksam, boshliqdan gap eshitaman."),
      w("🗃️", "in a mess", "ɪn ə ˈmes|in a mes", "ibora", "Tartibsiz", "Untidy.", "He never tidies his desk. It's always in a mess.", "U stolini hech yig'ishtirmaydi. Doim tartibsiz."),
      w("🔍", "in detail", "ɪn ˈdiːteɪl|in diiteyl", "ibora", "Batafsil", "Including many small facts.", "There isn't time to explain the plan in detail now.", "Hozir rejani batafsil tushuntirishga vaqt yo'q."),
      w("🤝", "in common", "ɪn ˈkɒmən|in koman", "ibora", "Umumiy (qiziqish, jihat)", "Shared by two or more people.", "My colleague and I have lots in common.", "Hamkasbim bilan ko'p umumiy jihatlarimiz bor."),
      w("⏸️", "in the middle", "ɪn ðə ˈmɪdl|in za midl", "ibora", "O'rtasida", "Not at the start or the end.", "His phone rang in the middle of the interview.", "Suhbat o'rtasida uning telefoni jiringladi."),
      w("🧍", "in front of", "ɪn ˈfrʌnt əv|in frant av", "ibora", "Oldida", "Where other people can see.", "I hate speaking in front of a big audience.", "Ko'p odam oldida gapirishni yomon ko'raman."),
      w("📅", "in five years' time", "ɪn faɪv jɪəz ˈtaɪm|in fayv yiaz taym", "ibora", "Besh yildan keyin", "Five years from now.", "Where do you see yourself in five years' time?", "Besh yildan keyin o'zingizni qayerda ko'rasiz?"),
      w("🦋", "tattoo", "təˈtuː|tatuu", "ot", "Tatuirovka", "A picture drawn on your skin.", "He has a tattoo of a snake on his arm.", "Uning qo'lida ilon tatuirovkasi bor."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("📄", "CV", "ˌsiː ˈviː|sii vii", "ot", "Rezyume", "A document about your education and work.", "Send your CV and a covering letter.", "Rezyumengiz va ilova xatingizni yuboring."),
      w("🎓", "qualification", "ˌkwɒlɪfɪˈkeɪʃn|kwolifikeyshn", "ot", "Malaka, diplom", "An exam or course you have passed.", "A teaching qualification takes a year.", "O'qituvchilik malakasini olish bir yil davom etadi."),
      w("🧰", "experience", "ɪkˈspɪəriəns|ikspirians", "ot", "Tajriba", "Knowledge from doing a job for some time.", "How much experience do you have?", "Qancha tajribangiz bor?"),
      w("💪", "strength", "streŋθ|strengs", "ot", "Kuchli tomon", "Something you are good at.", "My greatest strength is that I stay calm.", "Eng kuchli tomonim — xotirjam qola olaman."),
      w("🪫", "weakness", "ˈwiːknəs|wiiknas", "ot", "Zaif tomon", "Something you are not good at.", "My weakness is that I talk too much.", "Zaif tomonim — juda ko'p gapiraman."),
      w("🏆", "achievement", "əˈtʃiːvmənt|achiivmant", "ot", "Yutuq", "Something good you did after a lot of work.", "What's your greatest achievement?", "Eng katta yutug'ingiz nima?"),
      w("🗣️", "fluent", "ˈfluːənt|fluuant", "sifat", "Ravon (tilda)", "Able to speak a language very well.", "She's fluent in Spanish and Turkish.", "U ispan va turk tillarida ravon gapiradi."),
      w("🙋", "referee", "ˌrefəˈriː|refarii", "ot", "Tavsiya beruvchi shaxs", "A person who writes about you for a new job.", "My old boss is my referee.", "Eski boshlig'im mening tavsiya beruvchim."),
      w("🚀", "get into", "ˌɡet ˈɪntə|get inta", "fe'l", "(Sohaga) kirmoq", "Start working in a type of job.", "I'd really like to get into online publishing.", "Onlayn nashriyotchilikka kirishni juda istardim."),
      w("🤲", "assist", "əˈsɪst|asist", "fe'l", "Yordam bermoq (rasmiy)", "Help (formal).", "I assist the manager with special projects.", "Men menejerga maxsus loyihalarda yordam beraman."),
    ],
  },
];

const STORIES = `FIVE INTERVIEWS I'LL NEVER FORGET
A recruiter from Tashkent tells her stories.

1. A young man arrived forty minutes late. Instead of apologizing, he asked for a cup of tea and a sandwich.
2. Although we told everyone to wear smart clothes, one candidate came in his football kit. He said he had a match at six.
3. I asked a woman about her weaknesses. She thought for a moment and said: «Chocolate.» Despite that answer, she got the job. She's my best manager now!
4. A candidate's mother phoned me in the middle of the interview to ask how her son was doing. He was thirty-five.
5. Even though the job was in Tashkent, one man asked if he could work from the beach in Antalya «because the Wi-Fi is better there».`;
const read = reading(STORIES);

const CV = `CURRICULUM VITAE – Dilnoza Ergasheva
Date of birth: 3 March 1998
Education and Qualifications
2015–2019 Bachelor's degree in Tourism, Samarkand
Work Experience
2021–present Hotel Receptionist, Registan Plaza: deal with guest enquiries, train new reception staff, prepare weekly reports
2019–2021 Tour guide, Silk Road Tours: managed groups of up to 30 tourists
Skills
Languages: Uzbek, Russian (fluent), English (B1), basic French
Interests: photography, volleyball
Referees: available on request`;
const tf = trueFalse(CV);

export const B1_36_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("Although he was late, he got the job.", ["Although he was late, he got the job.", "Because he was late, he lost the job.", "He was late, so he got the job.", "Although she was late, she got the job."]),
      listen("I'm good at working in a team.", ["I'm good at working in a team.", "I'm good at working with a team.", "I'm going to work in a team.", "I'm good at walking in a team."]),
      listen("I find it hard to say no.", ["I find it hard to say no.", "I find it hard to say so.", "I found it hard to say no.", "I find it hard to stay."]),
      listen("What qualifications have you got?", ["What qualifications have you got?", "What qualifications do you want?", "Which qualification have you got?", "What qualifications did you get?"]),
      listen("He's in charge of the team.", ["He's in charge of the team.", "He's in charge of the time.", "He's changed the team.", "He's in the team."]),
      listen("despite", ["despite", "dispute", "decide", "the spite"]),
      listen("candidate", ["candidate", "candle", "can do it", "condition"]),
      listen("strength", ["strength", "straight", "stretch", "length"]),
    ],
  },
  {
    title: "Phrases with «in»",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the phrases to the meanings.",
    questions: pairs([
      ["in a mess|untidy", "in a hurry|quickly", "in trouble|someone will be angry", "in charge of|controlling"],
      ["in detail|with all the facts", "in common|shared", "in five years' time|five years from now", "in front of|where people can see"],
    ]),
  },
  {
    title: "Choose the phrase",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct words.",
    questions: [
      say("Who's ___ the kitchen when the chef is ill?", ["in charge of", "in common", "in a hurry", "in detail"]),
      say("Sorry, I can't talk now. I'm ___.", ["in a hurry", "in charge", "in common", "in detail"]),
      say("We have nothing ___. She loves sport and I hate it.", ["in common", "in trouble", "in a mess", "in detail"]),
      say("Your room is ___! Tidy it up.", ["in a mess", "in charge", "in common", "in front"]),
      say("If you break that window, you'll be ___.", ["in trouble", "in detail", "in common", "in time"]),
      say("He stood up ___ everybody and sang.", ["in front of", "in charge of", "in common with", "in a hurry"]),
    ],
  },
  {
    title: "Which job?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the start of an interview. Choose the correct answer.",
    questions: [
      hearing(track("12.6"))("Who is Philippa Hart?", ["The Head of HR", "A sports writer", "Danielle's teacher", "The company director"]),
      hearing(track("12.6"))("What kind of company is it?", ["A new online news company", "An old newspaper", "A sports club", "A TV channel"]),
      hearing(track("12.6"))("Which job is the interview for?", ["Sports writer", "Office administrator", "Flight attendant", "Photographer"]),
    ],
  },
  {
    title: "Danielle's interview",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the rest of the interview. Choose the correct answer.",
    questions: [
      hearing(track("12.7"))("What is Danielle's degree in?", ["Journalism", "Sports science", "Business", "English"]),
      hearing(track("12.7"))("How long has she been a sports journalist?", ["Six years", "Two years", "Ten years", "Six months"]),
      hearing(track("12.7"))("Where does she work now?", ["At an ice-hockey magazine", "At a local newspaper", "At a teenage magazine", "At a TV station"]),
      hearing(track("12.7"))("Why does she want this job?", ["To write about different sports", "To earn more money", "To work from home", "To travel"]),
      hearing(track("12.7"))("What is her weakness?", ["She finds it hard to say «no».", "She works too slowly.", "She's not creative.", "She's often late."]),
      hearing(track("12.7"))("What did she win two years ago?", ["An award for best young sports journalist", "An ice-hockey match", "A writing competition at school", "A free trip"]),
    ],
  },
  {
    title: "Answers in an interview",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen and repeat. Choose the missing words.",
    questions: [
      gaps(track("12.8"), [
        ["I've got a university degree in ___.", "journalism", "sports science", "business"],
        ["I've worked as a sports journalist for ___ years.", "six", "two", "ten"],
        ["I'm currently working for ___ magazine.", "an ice-hockey", "a teenage sport", "a football"],
        ["I'd really like to get into ___ publishing.", "online", "newspaper", "book"],
        ["I can work ___.", "quickly", "well in a team", "alone"],
        ["I'm good at ___ sports people.", "interviewing", "meeting", "training"],
        ["I find it hard to ___.", "say 'no'", "get up early", "relax"],
        ["I won an award for best young ___ journalist.", "sports", "football", "online"],
      ]),
    ],
  },
  {
    title: "Nine quick questions",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to nine questions about jobs. Choose the missing words.",
    questions: [
      gaps(track("12.9"), [
        ["Does an ___ work in a court?", "accountant", "administrator", "architect"],
        ["Do you pay a ___ to do work for you?", "client", "customer", "colleague"],
        ["Does a medical researcher work in a ___?", "laboratory", "library", "hospital"],
        ["If you ___ somebody, do you give them a job?", "recruit", "train", "advise"],
        ["If you fill in a form, are you doing ___?", "paperwork", "homework", "housework"],
        ["If you ___ someone, do you tell them what they should do?", "advise", "entertain", "manage"],
        ["If your desk is in a mess, is it ___?", "tidy", "clean", "new"],
        ["If you manage a team, are you ___ of the team?", "in charge", "in front", "in common"],
        ["If you are ___ with your boss, is he or she pleased with you?", "in trouble", "in a hurry", "in detail"],
      ]),
    ],
  },
  {
    title: "Five interviews",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the stories. Which candidate …?",
    questions: [
      read("… didn't say sorry for something?", ["The man who was late", "The man in football kit", "The woman who likes chocolate", "The man who wanted the beach"]),
      read("… wore the wrong clothes?", ["Candidate 2", "Candidate 1", "Candidate 4", "Candidate 5"]),
      read("… got the job?", ["The woman who said «chocolate»", "The man who wanted tea", "The man whose mother phoned", "The man in football kit"]),
      read("… had a parent who called?", ["Candidate 4", "Candidate 1", "Candidate 3", "Candidate 5"]),
      read("… didn't really want to work in Tashkent?", ["Candidate 5", "Candidate 2", "Candidate 3", "Candidate 1"]),
    ],
  },
  {
    title: "A CV",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read Dilnoza's CV. True or false?",
    questions: [
      tf("Dilnoza studied tourism.", true),
      tf("She has been a receptionist since 2019.", false, "Since 2021. Before that she was a tour guide."),
      tf("She is in charge of training new staff.", true),
      tf("She speaks French very well.", false, "Basic French."),
      tf("The names of her referees are on the CV.", false, "Available on request."),
    ],
  },
  {
    title: "Linkers",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ it was raining, we went to the beach.", ["Although", "Despite", "However", "Instead"]),
      say("She got the job ___ being late.", ["despite", "although", "even though", "however"]),
      say("The interview went well. ___, I didn't get the job.", ["However", "Although", "Despite", "Even though"]),
      say("I didn't go to university. ___, I started my own business.", ["Instead", "Although", "Despite", "Even though"]),
      say("He bought the car ___ he couldn't afford it.", ["even though", "despite", "however", "instead"]),
      say("Although it was hot, ___.", ["he wore a heavy suit", "he wore shorts", "he was hot", "it was summer"]),
      say("They offered me the job. However, ___.", ["I didn't take it", "I took it", "I was happy", "they liked me"]),
    ],
  },
  {
    title: "Formal words for a CV",
    skill: "Writing",
    kind: "choice",
    instructions: "Choose the more formal word for a CV.",
    questions: [
      say("«was the boss of» a team of 20", ["managed", "was big in", "bossed", "ran with"]),
      say("«went to» sales conferences", ["attended", "visited to", "was at", "went on"]),
      say("«helped» the manager", ["assisted", "worked", "did help", "gave a hand"]),
      say("Spanish «brilliant»", ["fluent", "super", "very cool", "amazing"]),
      say("Turkish «a few words»", ["basic", "little bit", "not much", "some"]),
      say("Referees: «I can give you these if you ask me»", ["available on request", "ask me", "maybe later", "I've got some"]),
    ],
  },
  {
    title: "Write the word",
    skill: "Grammar",
    kind: "type",
    instructions: "Write one word.",
    questions: written([
      ["I've got a degree ___ engineering.", "in"],
      ["I've worked ___ an administrator for six years.", "as"],
      ["I'm good ___ working in a team.", "at"],
      ["I find it hard ___ manage my time.", "to"],
      ["I'd really like to get ___ children's TV.", "into"],
      ["___ being tired, she finished the report.", "Despite"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("*Despite it was cold, we went out.", "Before a clause: Although."),
      mistake("Although he was ill, *but he went to work.", "Don't use but after although."),
      mistake("I'm good *in working with people.", "good at."),
      mistake("I've worked *like a nurse for ten years.", "worked as."),
      mistake("She's in charge *for the whole team.", "in charge of."),
      mistake("I find it hard *saying no.", "find it hard to say."),
    ],
  },
  {
    title: "The interview",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What qualifications have you got?", ["I've got a degree in business.", "I've got a car.", "I qualify every day.", "It's in my bag."]),
      say("How much experience do you have?", ["I've worked as a receptionist for three years.", "I have much experience.", "Since three years.", "I've experienced it."]),
      say("What are your strengths?", ["I'm good at solving problems.", "I'm strong.", "I can lift heavy things.", "My strength is weak."]),
      say("What would you like to do in the future?", ["I'd really like to get into management.", "I'll like to future.", "In the future is good.", "I'd like to get in the car."]),
      say("Do you have any questions for us?", ["Yes. What does a typical day involve?", "No, I don't know.", "What's your name, please?", "Yes, can I go now?"]),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Although he was late, he got the job.",
      "I have worked as a sports journalist for six years.",
      "I find it hard to say no.",
      "She went to work despite feeling ill.",
      "I would really like to get into online publishing.",
      "Where do you see yourself in five years' time?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I've got a university degree in law.",
      "I'm good at working in a team.",
      "I find it hard to say no.",
      "I'd really like to get into publishing.",
      "Although it was difficult, I didn't give up.",
      "Thank you for your time.",
    ]),
  },
];
