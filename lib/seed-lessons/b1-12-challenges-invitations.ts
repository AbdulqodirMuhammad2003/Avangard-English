/**
 * B1, 12-dars — «Challenges and invitations». «get» ning ma'nolari, 30 kunlik
 * sinov, taklif qilish va uchrashuv belgilash, xatni boshlash va tugatish.
 * Navigate B1, 4.3–4.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_12_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🏔️", "challenge", "ˈtʃælɪndʒ|chelinj", "ot", "Sinov, qiyin vazifa", "Something new and difficult that you try to do.", "My first challenge is to walk 10,000 steps a day.", "Birinchi sinovim — kuniga 10 000 qadam yurish."),
      w("🔁", "habit", "ˈhæbɪt|hebit", "ot", "Odat", "Something that you do often, without thinking.", "If you do something for 30 days, it can become a habit.", "Biror ishni 30 kun qilsangiz, u odatga aylanishi mumkin."),
      w("💪", "confident", "ˈkɒnfɪdənt|konfidant", "sifat", "O'ziga ishongan", "Sure that you can do something well.", "She feels more confident when she speaks English now.", "Endi u inglizcha gapirganda o'ziga ko'proq ishonadi."),
      w("👣", "step", "step|step", "ot", "Qadam", "One movement of your foot when you walk.", "This app counts every step you take.", "Bu ilova har bir qadamingizni sanaydi."),
      w("🏃‍♂️", "get fit", "ˌɡet ˈfɪt|get fit", "ibora", "Jismonan baquvvat bo'lmoq", "Become healthy and strong.", "I go to the gym because I want to get fit.", "Baquvvat bo'lish uchun sport zaliga boraman."),
      w("💍", "get engaged", "ˌɡet ɪnˈɡeɪdʒd|get ingeyjd", "ibora", "Unashtirilmoq", "Agree to marry somebody.", "When did you get engaged?", "Qachon unashtirilgansizlar?"),
      w("😠", "get angry", "ˌɡet ˈæŋɡri|get engri", "ibora", "Jahli chiqmoq", "Become angry.", "Please don't get angry — it was an accident.", "Iltimos, jahlingiz chiqmasin — bexosdan bo'ldi."),
      w("🏠", "get home", "ˌɡet ˈhəʊm|get houm", "ibora", "Uyga yetib kelmoq", "Arrive at your house.", "What time do you get home after class?", "Darsdan keyin soat nechada uyga yetib kelasiz?"),
      w("🚌", "get the bus", "ˌɡet ðə ˈbʌs|get za bas", "ibora", "Avtobusga o'tirmoq, avtobusda bormoq", "Catch or travel by bus.", "There are no trains today, so let's get the bus.", "Bugun poyezd yo'q, kel, avtobusda boramiz."),
      w("😴", "get enough sleep", "ˌɡet ɪˌnʌf ˈsliːp|get inaf sliip", "ibora", "Uyquga to'ymoq", "Sleep for as long as you need.", "You feel tired because you don't get enough sleep.", "Uyquga to'ymaganingiz uchun charchayapsiz."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📨", "receive", "rɪˈsiːv|risiiv", "fe'l", "Olmoq (xat, sovg'a)", "Get something that somebody gives or sends you.", "Did you receive my message?", "Xabarimni oldingizmi?"),
      w("🎁", "present", "ˈpreznt|preznt", "ot", "Sovg'a", "Something you give to somebody, for example on a birthday.", "I got a lovely present from my aunt.", "Xolamdan ajoyib sovg'a oldim."),
      w("🥕", "vegetarian", "ˌvedʒəˈteəriən|vejitearian", "sifat", "Go'shtsiz (taom); vegetarian", "Without meat.", "We're going to get a vegetarian cookbook.", "Biz go'shtsiz taomlar kitobini sotib olmoqchimiz."),
      w("🍀", "best of luck", "ˌbest əv ˈlʌk|best av lak", "ibora", "Omad yor bo'lsin", "We say it when we hope somebody will do well.", "Best of luck with your challenge!", "Sinovingda omad yor bo'lsin!"),
      w("💌", "invitation", "ˌɪnvɪˈteɪʃn|inviteyshn", "ot", "Taklif(noma)", "When you ask somebody to come to something.", "Thank you for the invitation to your party.", "Bazmingizga taklif uchun rahmat."),
      w("✅", "accept", "əkˈsept|aksept", "fe'l", "Qabul qilmoq", "Say yes to an invitation or a present.", "I'm happy to accept your invitation.", "Taklifingizni mamnuniyat bilan qabul qilaman."),
      w("❌", "refuse", "rɪˈfjuːz|rifyuuz", "fe'l", "Rad etmoq", "Say no to something.", "It's polite to give a reason when you refuse.", "Rad etganda sababini aytish odobdan."),
      w("⭐", "review", "rɪˈvjuː|rivyuu", "ot", "Taqriz, fikr-mulohaza", "An opinion about a film, hotel, restaurant, etc.", "The hotel got a great review in the newspaper.", "Mehmonxona haqida gazetada ajoyib taqriz chiqdi."),
      w("🏖️", "seafront", "ˈsiːfrʌnt|siifrant", "ot", "Dengiz bo'yi ko'chasi", "The part of a town next to the sea.", "The restaurant is on the seafront.", "Restoran dengiz bo'yida joylashgan."),
      w("🗣️", "catch up with", "ˌkætʃ ˈʌp wɪð|kech ap wiz", "fe'l", "(Ko'rishib) yangiliklardan gaplashmoq", "Talk to a friend you haven't seen for some time.", "It will be great to catch up with you.", "Siz bilan ko'rishib, gaplashib olish ajoyib bo'ladi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🎟️", "Would you like to", "ˌwʊd ju ˈlaɪk tə|wud yu layk ta", "ibora", "…ni xohlaysizmi? (taklif)", "We use it to invite somebody politely.", "Would you like to meet for lunch?", "Tushlikda uchrashishni xohlaysizmi?"),
      w("😎", "Do you fancy", "ˌdu ju ˈfænsi|du yu fensi", "ibora", "…ga qalaysan? (norasmiy)", "An informal way to invite somebody; + -ing.", "Do you fancy going to the cinema tonight?", "Bugun kinoga borishga qalaysan?"),
      w("😔", "I'm afraid", "ˌaɪm əˈfreɪd|aym afreyd", "ibora", "Afsuski", "A polite way to say something bad.", "I'm afraid I can't come on Friday.", "Afsuski, juma kuni kela olmayman."),
      w("🙅", "can't make it", "ˌkɑːnt ˈmeɪk ɪt|kaant meyk it", "ibora", "Kela olmaslik", "Not be able to come.", "Sorry, I can't make it tomorrow — I'm working.", "Kechir, ertaga kela olmayman — ishlayman."),
      w("🔀", "instead", "ɪnˈsted|insted", "ravish", "O'rniga", "In the place of another thing.", "I'm busy on Thursday. How about Friday instead?", "Payshanba bandman. O'rniga juma bo'lsa-chi?"),
      w("🤔", "How about", "ˈhaʊ əˌbaʊt|hau abaut", "ibora", "…bo'lsa-chi?", "We use it to suggest something; + -ing or noun.", "How about meeting next weekend?", "Kelasi dam olish kuni uchrashsak-chi?"),
      w("📍", "Shall we meet", "ˌʃæl wi ˈmiːt|shel wi miit", "ibora", "Uchrashsakmikan?", "We use it to suggest a time or place.", "Shall we meet outside the restaurant at eight?", "Sakkizda restoran oldida uchrashaylikmi?"),
      w("🎶", "Sounds great", "ˌsaʊndz ˈɡreɪt|saundz greyt", "ibora", "Zo'r-ku!", "An informal way to accept an idea.", "Sounds great! What time?", "Zo'r-ku! Soat nechada?"),
      w("✉️", "look forward to", "ˌlʊk ˈfɔːwəd tə|luk foowad ta", "ibora", "Intizorlik bilan kutmoq", "Be happy about something in the future; + -ing.", "I look forward to hearing from you.", "Javobingizni intizorlik bilan kutaman."),
      w("👋", "Best wishes", "ˌbest ˈwɪʃɪz|best wishiz", "ibora", "Eng yaxshi tilaklar bilan", "We write it at the end of an email.", "Best wishes, Seyit", "Eng yaxshi tilaklar bilan, Seyit"),
    ],
  },
];

const MESSAGES = `Dear Ms Olimova,
I hope you are well. We arranged to have dinner on Tuesday 12th, but I'm afraid I can't make that evening any more because my flight from Istanbul is arriving late. Could we meet on Wednesday 13th instead? I've found a nice restaurant near your office, and it gets excellent reviews. I could book a table for 7 p.m.
Please let me know if that is convenient. I look forward to hearing from you.
Best wishes,
Murat Demir

Hi Bek!
How's it going? Really sorry, but I can't play tennis on Saturday — I've hurt my foot! Do you fancy watching the match at my place instead? My brother's making pizza. Come at six if you're free.
See you soon,
Sam`;
const read = reading(MESSAGES);

export const B1_12_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Words often join together. Choose what you hear.",
    questions: [
      listen("We're going to eat soon.", ["We're going to eat soon.", "We're going to meet soon.", "We were going to eat soon.", "We're going to sleep soon."]),
      listen("She eats a lot.", ["She eats a lot.", "She needs a lot.", "He eats a lot.", "She hates a lot."]),
      listen("It's a quarter to eight.", ["It's a quarter to eight.", "It's a quarter past eight.", "It's a quarter to ten.", "It's a quarter to six."]),
      listen("We aren't ready.", ["We aren't ready.", "We are ready.", "We weren't ready.", "They aren't ready."]),
      listen("I'm afraid I can't make it.", ["I'm afraid I can't make it.", "I'm afraid I can make it.", "I'm afraid he can't make it.", "I'm afraid I can't take it."]),
      listen("habit", ["habit", "have it", "hobby", "happy"]),
      listen("refuse", ["refuse", "reviews", "reuse", "reduce"]),
      listen("instead", ["instead", "inside", "in stage", "understood"]),
    ],
  },
  {
    title: "Mia and Dino",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to two friends talking about the 30-day challenge. Choose the correct answer.",
    questions: [
      hearing(track("4.10"))("What is Mia's first challenge?", ["To walk 10,000 steps a day", "To stop eating meat", "To write a novel", "To run to work every day"]),
      hearing(track("4.10"))("How often is Mia going to walk to work?", ["Twice a week", "Every day", "Once a week", "Three times a week"]),
      hearing(track("4.10"))("What has she got to count her steps?", ["An app on her phone", "A special watch", "A notebook", "A new bike"]),
      hearing(track("4.10"))("Who is Dino doing his challenge with?", ["His partner", "His parents", "Mia", "Nobody"]),
      hearing(track("4.10"))("What are they going to get to help them?", ["A vegetarian cookbook", "A new cooker", "A pedometer", "A cooking lesson"]),
      hearing(track("4.10"))("Why does Dino need to cook something very tasty on Sunday?", ["His dad loves meat.", "It's his birthday.", "Mia is coming for lunch.", "It's the last day of the challenge."]),
    ],
  },
  {
    title: "What does get mean?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the meaning of get.",
    questions: [
      say("What time did you GET home?", ["arrive", "buy", "become", "receive"]),
      say("I GET about thirty emails a day.", ["receive", "catch", "become", "arrive"]),
      say("My dad GETS anxious when I'm late.", ["becomes", "buys", "receives", "catches"]),
      say("Let's GET a taxi.", ["catch / take", "become", "arrive", "receive"]),
      say("Can you GET some bread on your way home?", ["buy", "arrive", "become", "catch"]),
      say("It's GETTING dark.", ["becoming", "arriving", "buying", "receiving"]),
      say("Did you GET any presents for your birthday?", ["receive", "arrive", "become", "catch"]),
    ],
  },
  {
    title: "Phrases with get",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write one word.",
    questions: written([
      ["I go to bed early because I need to get enough ___.", "sleep"],
      ["My shoes are old. I'm going to get a new ___.", "pair"],
      ["They got ___ last month, and the wedding is in June.", "engaged"],
      ["She walks to work because she wants to get ___.", "fit"],
      ["I missed the bus, so I got ___ late.", "home"],
      ["There's no milk. Can you ___ some from the shop?", "get|buy"],
    ]),
  },
  {
    title: "Two voicemails",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to two messages from Max. Choose the correct answer.",
    questions: [
      hearing(track("4.11"))("What does Max do in the first message?", ["He invites Seyit to lunch.", "He refuses an invitation.", "He books a hotel.", "He says sorry for being late."]),
      hearing(track("4.11"))("When is Max visiting Izmir?", ["The week of 27th March", "The week of 7th March", "Next weekend", "On Thursday"]),
      hearing(track("4.11"))("What can't Max do?", ["See Agneta on Thursday", "Travel to Izmir", "Find Agneta's number", "Use Facebook"]),
      hearing(track("4.11"))("Which message is more informal?", ["The message to Agneta", "The message to Seyit"]),
    ],
  },
  {
    title: "Two phone calls",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Max talking to Seyit and Agneta. Choose the correct answer.",
    questions: [
      hearing(track("4.12"))("Why can't Seyit meet on the 28th?", ["He has another meeting.", "He's travelling.", "He's ill.", "It's his birthday."]),
      hearing(track("4.12"))("When are Max and Seyit having lunch?", ["On the 29th", "On the 27th", "On the 28th", "On the 30th"]),
      hearing(track("4.12"))("What is Seyit going to do?", ["Find a restaurant and book a table", "Cook lunch at home", "Call Max on the 28th", "Meet Max at the airport"]),
      hearing(track("4.12"))("Why can't Agneta meet Max tomorrow?", ["She's working.", "She's seeing Jens.", "She's tired.", "She's on holiday."]),
      hearing(track("4.12"))("Where are Max and Agneta meeting on Sunday?", ["Outside a Chinese restaurant", "At the cinema", "At Max's flat", "Inside a café"]),
    ],
  },
  {
    title: "Nine useful sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear nine sentences. Choose the missing words.",
    questions: [
      gaps(track("4.13"), [
        ["Are you free ___ at all?", "that week", "this week", "that day"],
        ["Would you like to ___ for lunch?", "meet", "come", "go out"],
        ["I'm afraid I can't ___ the twenty-eighth.", "make", "do", "take"],
        ["How about the ___ instead?", "twenty-ninth", "twenty-fifth", "nineteenth"],
        ["Do you fancy ___ this weekend?", "doing something", "going somewhere", "to do something"],
        ["That'd be ___.", "lovely", "fine", "great"],
        ["Is Sunday any ___ for you?", "good", "better", "use"],
        ["___ great!", "Sounds", "Looks", "That's"],
        ["Shall we meet ___ the restaurant at eight?", "outside", "inside", "near"],
      ]),
    ],
  },
  {
    title: "Inviting people",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the sentences to what they do.",
    questions: pairs([
      ["Are you doing anything on Friday?|checking someone is free", "Do you fancy going out?|making an invitation", "That'd be lovely!|accepting", "I'm afraid I can't make it.|refusing"],
      ["How are things?|starting a message", "See you soon|closing a message", "Dear Mr Aliyev|greeting", "Best wishes|signing off"],
    ]),
  },
  {
    title: "Changing arrangements",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the two messages. Choose the correct answer.",
    questions: [
      read("Why can't Murat meet on Tuesday?", ["His plane is arriving late.", "He's ill.", "The restaurant is closed.", "He has another meeting."]),
      read("What does Murat suggest?", ["Meeting one day later", "Meeting in his office", "Having lunch", "Meeting in Istanbul"]),
      read("Why can't Sam play tennis?", ["He's hurt his foot.", "He's cooking.", "He's working.", "He doesn't like tennis."]),
      read("What is Sam inviting Bek to do?", ["Watch a match at his home", "Go to a pizza restaurant", "Play tennis on Sunday", "Visit a doctor"]),
      read("Which is true about the messages?", ["The first is more formal than the second.", "The second is more formal than the first.", "Both are formal.", "Both are to old friends."]),
    ],
  },
  {
    title: "Formal or informal?",
    skill: "Writing",
    kind: "choice",
    instructions: "Is the phrase more formal or informal?",
    questions: [
      say("Hi there!", ["informal", "formal"]),
      say("I look forward to hearing from you.", ["formal", "informal"]),
      say("How's it going?", ["informal", "formal"]),
      say("Please let me know if that is convenient.", ["formal", "informal"]),
      say("Cheers", ["informal", "formal"]),
      say("I apologize, but I have to attend a meeting.", ["formal", "informal"]),
    ],
  },
  {
    title: "Which form?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct form after each phrase.",
    questions: [
      say("Do you fancy ___ to the museum?", ["going", "to go", "go"]),
      say("Would you like ___ my family?", ["to meet", "meeting", "meet"]),
      say("How about ___ a pizza?", ["ordering", "to order", "order"]),
      say("Shall we ___ at the station?", ["meet", "to meet", "meeting"]),
      say("I look forward to ___ you.", ["seeing", "see", "saw"]),
      say("Could we ___ on Monday instead?", ["meet", "to meet", "meeting"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Do you fancy *to watch a film?", "fancy + -ing: watching."),
      mistake("I'm afraid I can't *do it on Friday.", "can't make it."),
      mistake("How about *meet at six instead?", "How about + -ing: meeting."),
      mistake("I look forward to *hear from you.", "look forward to + -ing: hearing."),
      mistake("Is Sunday any *well for you?", "any good for you."),
      mistake("What time did you get *to home last night?", "get home — no to."),
      mistake("Shall we *to meet outside the cinema?", "Shall we meet — no to."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Would you like to meet for lunch?",
      "Do you fancy doing something this weekend?",
      "Shall we meet outside the restaurant at eight?",
      "How many emails do you get every day?",
      "I look forward to hearing from you.",
      "He got angry because I was late.",
    ]),
  },
  {
    title: "Making arrangements",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Do you fancy going for a walk on Sunday?", ["Sounds great! What time?", "Yes, I fancy.", "I'm walking.", "Sunday is a day."]),
      say("Are you free on Friday evening?", ["I'm afraid not. How about Saturday instead?", "Yes, it's free of money.", "Friday is the evening.", "I'm freeing."]),
      say("Would you like to come to my party?", ["I'd love to, thank you!", "Yes, I like parties yesterday.", "I'm a party.", "You would."]),
      say("Shall we meet at seven?", ["Could we make it eight? I finish work late.", "Yes, we shall met.", "It's seven o'clock now.", "I meet you."]),
      say("I'm starting my challenge tomorrow.", ["Best of luck!", "Best wishes, Sam.", "I'm sorry.", "See you yesterday."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Are you free that week at all?",
      "Would you like to meet for lunch?",
      "I'm afraid I can't make the twenty-eighth.",
      "Do you fancy doing something this weekend?",
      "Is Sunday any good for you?",
      "Shall we meet outside the restaurant at eight?",
    ]),
  },
];
