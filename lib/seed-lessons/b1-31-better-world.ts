/**
 * B1, 31-dars — «Making the world a better place». Global muammolar
 * (unemployment, global warming, hunger, cure …), dunyoni yaxshilash g'oyalari.
 * Grammatika: if + past tense + would (ikkinchi shart gap).
 * Navigate B1, 11.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_31_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🌍", "global", "ˈɡləʊbl|gloubl", "sifat", "Global, butunjahon", "About the whole world.", "Climate change is a global problem.", "Iqlim o'zgarishi — global muammo."),
      w("❗", "issue", "ˈɪʃuː|ishuu", "ot", "Muammo, masala", "An important subject that people discuss.", "Water is an important issue in our region.", "Suv — mintaqamizdagi muhim masala."),
      w("🌿", "environment", "ɪnˈvaɪrənmənt|invayranmant", "ot", "Atrof-muhit", "The air, water and land around us.", "We must protect the environment.", "Biz atrof-muhitni himoya qilishimiz kerak."),
      w("🌡️", "global warming", "ˌɡləʊbl ˈwɔːmɪŋ|gloubl wooming", "ot", "Global isish", "The Earth's temperature slowly going up.", "Is global warming really happening?", "Global isish rostdan ham sodir bo'lyaptimi?"),
      w("💼", "unemployment", "ˌʌnɪmˈplɔɪmənt|animployment", "ot", "Ishsizlik", "When people can't find a job.", "Many people go abroad because of high unemployment.", "Ishsizlik yuqori bo'lgani uchun ko'pchilik chet elga ketadi."),
      w("👥", "population", "ˌpɒpjuˈleɪʃn|popyuleyshn", "ot", "Aholi soni", "The number of people in a place.", "The population of the city is slowly rising.", "Shahar aholisi sekin ortib boryapti."),
      w("💹", "economic", "ˌiːkəˈnɒmɪk|iikanomik", "sifat", "Iqtisodiy", "About money, work and trade in a country.", "The economic situation is getting better.", "Iqtisodiy vaziyat yaxshilanmoqda."),
      w("🍽️", "hunger", "ˈhʌŋɡə|hanga", "ot", "Ochlik", "When people don't have enough food.", "They do a lot to fight world hunger.", "Ular dunyodagi ochlikka qarshi ko'p ish qiladi."),
      w("💊", "cure", "kjʊə|kyua", "ot", "Davo", "Something that makes an illness go away.", "Scientists are looking for a cure.", "Olimlar davo izlamoqda."),
      w("📉", "crisis", "ˈkraɪsɪs|kraysis", "ot", "Inqiroz", "A very difficult or dangerous time.", "Many shops closed during the financial crisis.", "Moliyaviy inqiroz paytida ko'p do'konlar yopildi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧠", "intelligent", "ɪnˈtelɪdʒənt|intelijant", "sifat", "Aqlli", "Good at learning and understanding.", "Dolphins are very intelligent animals.", "Delfinlar juda aqlli hayvonlar."),
      w("📈", "improve", "ɪmˈpruːv|impruuv", "fe'l", "Yaxshilamoq", "Make something better; become better.", "How can we improve the world?", "Dunyoni qanday yaxshilashimiz mumkin?"),
      w("🎁", "benefit", "ˈbenɪfɪt|benifit", "fe'l", "Foyda ko'rmoq", "Get something good from something.", "Everybody would benefit from cleaner air.", "Toza havodan hamma foyda ko'rar edi."),
      w("🧩", "solve", "sɒlv|solv", "fe'l", "Hal qilmoq", "Find the answer to a problem.", "Money doesn't solve every problem.", "Pul hamma muammoni hal qilmaydi."),
      w("🚔", "crime", "kraɪm|kraym", "ot", "Jinoyat", "Doing things that are against the law.", "There's very little crime in our town.", "Shahrimizda jinoyat juda kam."),
      w("⚔️", "war", "wɔː|woo", "ot", "Urush", "Fighting between countries.", "My grandfather was a soldier in the war.", "Bobom urushda askar bo'lgan."),
      w("⚖️", "law", "lɔː|loo", "ot", "Qonun", "The rules of a country.", "It's against the law to drive without a licence.", "Guvohnomasiz mashina haydash qonunga zid."),
      w("🏘️", "neighbour", "ˈneɪbə|neyba", "ot", "Qo'shni", "Someone who lives near you.", "Our neighbour often brings us fruit.", "Qo'shnimiz bizga tez-tez meva olib keladi."),
      w("💐", "bunch", "bʌntʃ|banch", "ot", "Dasta, bog'lam", "A group of things together, e.g. flowers.", "She gave me a bunch of flowers.", "U menga bir dasta gul berdi."),
      w("🍯", "home-made", "ˌhəʊm ˈmeɪd|houm meyd", "sifat", "Uyda tayyorlangan", "Made at home, not in a factory.", "This is lovely home-made jam.", "Bu uyda tayyorlangan ajoyib murabbo."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("✈️", "abroad", "əˈbrɔːd|abrood", "ravish", "Chet elda, chet elga", "In or to another country.", "Many people are looking for jobs abroad.", "Ko'pchilik chet eldan ish qidirmoqda."),
      w("🌪️", "extreme", "ɪkˈstriːm|ikstriim", "sifat", "Keskin, haddan tashqari", "Very strong or very unusual.", "Extreme weather is becoming more common.", "Keskin ob-havo tez-tez uchrayapti."),
      w("💰", "financial", "faɪˈnænʃl|faynenshl", "sifat", "Moliyaviy", "About money.", "The company has financial problems.", "Kompaniyada moliyaviy muammolar bor."),
      w("😌", "well-being", "ˈwel ˌbiːɪŋ|wel biing", "ot", "Farovonlik, salomatlik", "Being healthy and happy.", "Sleep is important for your well-being.", "Uyqu salomatligingiz uchun muhim."),
      w("🔬", "advance", "ədˈvɑːns|advaans", "ot", "Yutuq, taraqqiyot", "Progress in science or technology.", "It's an important advance in medicine.", "Bu tibbiyotdagi muhim yutuq."),
      w("🚜", "farming", "ˈfɑːmɪŋ|faaming", "ot", "Dehqonchilik", "The work of growing food and keeping animals.", "Farming is difficult without water.", "Suvsiz dehqonchilik qilish qiyin."),
      w("💵", "afford", "əˈfɔːd|afood", "fe'l", "(Puli) yetmoq", "Have enough money for something.", "We can't afford a new car.", "Yangi mashinaga pulimiz yetmaydi."),
      w("🤷", "unfair", "ˌʌnˈfeə|anfeea", "sifat", "Adolatsiz", "Not right; not the same for everybody.", "It's unfair that she earns less.", "Uning kamroq maosh olishi adolatsizlik."),
      w("🎯", "advantage", "ədˈvɑːntɪdʒ|advaantij", "ot", "Afzallik, ustunlik", "Something that helps you do better.", "Speaking two languages is a big advantage.", "Ikki tilda gapirish — katta afzallik."),
      w("☀️", "solar power", "ˌsəʊlə ˈpaʊə|soula paua", "ot", "Quyosh energiyasi", "Electricity from the sun.", "Our school uses solar power.", "Maktabimiz quyosh energiyasidan foydalanadi."),
    ],
  },
];

const IDEAS = `WHAT WOULD YOU CHANGE?
We asked three readers: «If you were president of the world for one day, what would you do?»

Sevara, 24, nurse
I'd make clean water free for everyone. Where I work, half the children are ill because of dirty water. If every village had clean water, hospitals wouldn't be so crowded. And if parents didn't spend money on medicine, they could buy books instead.

Daniel, 41, taxi driver
You'll laugh, but I'd close all city centres to cars on Fridays! Yes, I'd lose a day's money. But if people walked more, they'd be healthier, and they'd talk to each other. I tried it last month: I left my car at home and met two neighbours I'd never spoken to.

Mei, 17, student
I would give every child a tree on their first birthday. If a child looked after one tree for eighteen years, they'd understand nature better than from any lesson. It wouldn't stop global warming, of course, but it would be a good start.`;
const read = reading(IDEAS);
const tf = trueFalse(IDEAS);

export const B1_31_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("If I had more time, I'd help.", ["If I had more time, I'd help.", "If I have more time, I'll help.", "I had more time, so I helped.", "If I had more time, I'd hope."]),
      listen("What would you do?", ["What would you do?", "What do you do?", "What did you do?", "What will you do?"]),
      listen("I wouldn't live abroad.", ["I wouldn't live abroad.", "I would live abroad.", "I won't live abroad.", "I wouldn't leave a board."]),
      listen("She'd be happier.", ["She'd be happier.", "She'll be happier.", "She's happier.", "She'd be happy."]),
      listen("If it was cheaper, we'd buy it.", ["If it was cheaper, we'd buy it.", "If it's cheaper, we'll buy it.", "It was cheaper, so we bought it.", "If it was cheap, we'd buy it."]),
      listen("population", ["population", "pollution", "popular", "position"]),
      listen("crisis", ["crisis", "crime", "cries", "prices"]),
      listen("environment", ["environment", "government", "employment", "entertainment"]),
    ],
  },
  {
    title: "Global issues",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the issues to the headlines.",
    questions: pairs([
      ["unemployment|Factory closes: 900 people lose their jobs", "population|The city will have 5 million people by 2040", "global warming|The hottest summer in 100 years", "hunger|Millions don't have enough to eat"],
      ["crime|Police catch three thieves", "health|New cure for heart disease?", "economy|Prices go up again", "technology|The first robot teacher"],
    ]),
  },
  {
    title: "Choose the word",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("I'd love that phone, but I can't ___ it.", ["afford", "benefit", "solve", "improve"]),
      say("Solar ___ is better for the environment.", ["power", "law", "issue", "crime"]),
      say("Doctors have found a ___ for the disease.", ["cure", "crisis", "war", "bunch"]),
      say("It's ___ that only rich students can go there.", ["unfair", "economic", "home-made", "global"]),
      say("She studied ___ for two years, in Germany.", ["abroad", "extreme", "global", "financial"]),
      say("They passed a new ___ about plastic bags.", ["law", "hunger", "neighbour", "population"]),
    ],
  },
  {
    title: "Three ideas in 60 seconds",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the programme. Choose the correct answer.",
    questions: [
      hearing(track("11.1"))("What is Alessandro's idea?", ["Drugs that make people more intelligent", "Free medicine for everyone", "More schools", "A new kind of computer"]),
      hearing(track("11.1"))("Why would Alessandro's idea help scientists?", ["They'd find cures more easily.", "They'd earn more money.", "They'd work fewer hours.", "They'd live longer."]),
      hearing(track("11.1"))("What does Pilar want everybody to do?", ["Dance salsa every day", "Run in the morning", "Learn Spanish", "Stop driving"]),
      hearing(track("11.1"))("What would we have less of with Pilar's idea?", ["Crime and war", "Music and noise", "Work and money", "Illness and hunger"]),
      hearing(track("11.1"))("What would happen on Dovydas's special day?", ["People would give a gift to a neighbour.", "Nobody would go to work.", "People would plant flowers.", "Everyone would cook dinner together."]),
      hearing(track("11.1"))("What does Dovydas say about his idea?", ["It wouldn't solve the world's serious problems.", "It would stop global warming.", "It would cost a lot of money.", "It would create jobs."]),
    ],
  },
  {
    title: "What the judge thinks",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the judge. Choose the missing words.",
    questions: [
      gaps(track("11.2"), [
        ["I ___ a smart pill if I knew it was safe.", "would take", "will take", "would buy"],
        ["If only a few people ___ them, that would give them an unfair advantage.", "could afford", "can afford", "could find"],
        ["If you danced a little bit every day, then you ___ confident.", "would become", "will become", "would feel"],
        ["If everybody ___ a gift to a neighbour once a year, it wouldn't solve the world's problems.", "gave", "gives", "made"],
      ]),
    ],
  },
  {
    title: "And the winner is …",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the judge again. Choose the correct answer.",
    questions: [
      hearing(track("11.2"))("What worries the judge about smart pills?", ["The cost", "The taste", "The colour", "The size"]),
      hearing(track("11.2"))("What is the problem with dancing every day?", ["It takes a lot of effort.", "It's bad for your feet.", "It's expensive.", "It isn't fun."]),
      hearing(track("11.2"))("Why does she love the third idea?", ["Both people feel good.", "It's free.", "It's easy to forget.", "It solves unemployment."]),
      hearing(track("11.2"))("What score does the third idea get?", ["10 out of 10", "8 out of 10", "7 out of 10", "9 out of 10"]),
    ],
  },
  {
    title: "Four conditionals",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear four sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-11.1"), [
        ["If my country ___ richer, I wouldn't want to live abroad.", "was", "is", "would be"],
        ["If we ___ a cure for malaria, millions of lives would be saved.", "found", "find", "had"],
        ["If people didn't drive, the air ___ cleaner.", "would be", "will be", "was"],
        ["If we ___ solar power, would we save money?", "used", "use", "bought"],
      ]),
    ],
  },
  {
    title: "What would you change?",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the answers of three readers. Choose the correct answer.",
    questions: [
      read("Why does Sevara choose clean water?", ["She sees children who are ill.", "She lives near a river.", "Water is expensive in her town.", "She wants to sell water."]),
      read("What would parents do with the extra money, in Sevara's view?", ["Buy books", "Buy medicine", "Go on holiday", "Build a hospital"]),
      read("Why is Daniel's idea surprising?", ["He drives a taxi.", "He hates walking.", "He doesn't have a car.", "He lives in a village."]),
      read("What happened when Daniel left his car at home?", ["He met some neighbours.", "He was late.", "He lost his job.", "He felt ill."]),
      read("Why does Mei want to give trees to children?", ["So they learn about nature", "So they can sell fruit", "Because lessons are boring", "To stop global warming completely"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the answers again. True or false?",
    questions: [
      tf("Sevara works in health care.", true),
      tf("Daniel would close city centres to cars every day.", false, "Only on Fridays."),
      tf("Daniel would earn less money with his idea.", true),
      tf("Mei thinks trees would stop global warming.", false, "It wouldn't stop global warming, of course."),
      tf("Mei is the youngest of the three.", true),
    ],
  },
  {
    title: "If + past, would",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("If I ___ a lot of money, I'd travel the world.", ["had", "have", "would have", "will have"]),
      say("If we all ate less meat, we ___ healthier.", ["would be", "will be", "are", "were"]),
      say("What would you do if you ___ a wallet?", ["found", "find", "would find", "have found"]),
      say("I ___ there if it wasn't so far.", ["would go", "went", "will go", "go"]),
      say("If people ___ so much, there would be less rubbish.", ["didn't buy", "don't buy", "wouldn't buy", "won't buy"]),
      say("If I were you, I ___ to the doctor.", ["would go", "went", "go", "would went"]),
      say("___ you move abroad if you got a good job there?", ["Would", "Did", "Do", "Were"]),
      say("She can't speak English. If she ___ English, she'd get the job.", ["spoke", "speaks", "would speak", "speak"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the correct form.",
    questions: written([
      ["If I ___ (know) the answer, I'd tell you.", "knew"],
      ["The world would be better if there ___ (be) no wars.", "were"],
      ["If he ___ (not / work) so much, he'd see his children more.", "didn't work|did not work"],
      ["If I could meet anyone, I ___ (meet) my great-grandfather.", "would meet|'d meet|I'd meet"],
      ["We ___ (not / need) so many roads if fewer people drove.", "wouldn't need|would not need"],
      ["If you ___ (win) a million dollars, what would you buy?", "won"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("If I *have a garden, I'd grow roses.", "if + past: had."),
      mistake("If everyone recycled, there *will be less rubbish.", "would be."),
      mistake("She would *to help you if you asked.", "would + infinitive without to."),
      mistake("What *do you do if you lost your passport?", "What would you do …?"),
      mistake("I'd buy that house if I *can afford it.", "if + past: could."),
      mistake("If he *don't smoke, he'd feel better.", "if + past: didn't."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What would you do if you lost your job?",
      "I would travel more if I had the money.",
      "The air would be cleaner without cars.",
      "I would never live abroad.",
      "People would be happier if they danced every day.",
      "Where would you live if you could choose?",
    ]),
  },
  {
    title: "Imagine …",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What would you do if you won the lottery?", ["I'd buy my parents a house.", "I'll win the lottery.", "I bought a ticket.", "Yes, I would."]),
      say("Would you live on the moon?", ["No, I wouldn't. I'd miss my family.", "No, I didn't.", "Yes, I am.", "The moon is far."]),
      say("If you could change one law, what would it be?", ["I'd make school start at ten!", "The law is changed.", "I can change.", "It was a law."]),
      say("I can't sleep at night.", ["If I were you, I'd stop drinking coffee.", "If I am you, I stop coffee.", "You didn't sleep.", "I would sleep well."]),
      say("Where would you go if you could travel anywhere?", ["I'd go to Japan.", "I went to Japan.", "I'm going to the shop.", "Yes, I could."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "What would you do?",
      "If I had more time, I'd learn to dance.",
      "I wouldn't live abroad.",
      "If I were you, I'd talk to her.",
      "The air would be cleaner.",
      "It wouldn't solve every problem.",
    ]),
  },
];
