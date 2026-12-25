/**
 * EF-ELE (English File Elementary), 31-dars — «Culture shock».
 * Ravishlar (quickly, politely, hard, well …), pul so'zlari (salary, tip, pay bills),
 * bog'langan nutq.
 * Grammatika: holat ravishlari (adverbs of manner) va kuchaytiruvchilar
 * (very, really, incredibly, quite).
 * English File 4th ed. Elementary, 11A asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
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

export const EF_ELE_31_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("😲", "culture shock", "ˈkʌltʃə ˌʃɒk|kalcha shok", "ibora", "Madaniy zarba", "The surprise you feel in a new country with different habits.", "A lot of students have culture shock in their first month abroad.", "Ko'p talabalar chet eldagi birinchi oyida madaniy zarbaga uchraydi."),
      w("🏃", "quickly", "ˈkwɪkli|kwikli", "ravish", "Tez", "In a fast way.", "Please don't speak so quickly.", "Iltimos, bunchalik tez gapirmang."),
      w("🐢", "slowly", "ˈsləʊli|slouli", "ravish", "Sekin", "In a slow way.", "I drive quite slowly and carefully.", "Men ancha sekin va ehtiyotkorlik bilan haydayman."),
      w("🦺", "carefully", "ˈkeəfəli|keafali", "ravish", "Ehtiyotkorlik bilan", "In a careful way.", "Read the question carefully.", "Savolni diqqat bilan o'qing."),
      w("🙇", "politely", "pəˈlaɪtli|palaytli", "ravish", "Odob bilan, xushmuomalalik bilan", "In a polite way.", "People don't always speak politely to older people.", "Odamlar keksalar bilan doim ham odob bilan gaplashmaydi."),
      w("🚨", "dangerously", "ˈdeɪndʒərəsli|deynjarasli", "ravish", "Xavfli tarzda", "In a dangerous way.", "Some young men drive dangerously.", "Ba'zi yigitlar mashinani xavfli haydaydi."),
      w("🤫", "quietly", "ˈkwaɪətli|kwayatli", "ravish", "Jimgina, sekin (ovoz)", "Making very little noise.", "They're speaking quietly.", "Ular past ovozda gaplashyapti."),
      w("📢", "loudly", "ˈlaʊdli|laudli", "ravish", "Baland ovozda", "Making a lot of noise.", "Do people in your country talk loudly?", "Mamlakatingizda odamlar baland ovozda gaplashadimi?"),
      w("⏳", "patiently", "ˈpeɪʃntli|peyshntli", "ravish", "Sabr bilan", "Without getting angry when you wait.", "Do people wait patiently in queues?", "Odamlar navbatda sabr bilan kutadimi?"),
      w("🗣️", "fluently", "ˈfluːəntli|fluuantli", "ravish", "Ravon", "Easily and well (a language).", "She speaks three foreign languages fluently.", "U uchta chet tilida ravon gapiradi."),
      w("😌", "calmly", "ˈkɑːmli|kaamli", "ravish", "Xotirjamlik bilan", "Without being nervous or angry.", "It's important to behave calmly in a crisis.", "Qiyin vaziyatda xotirjam bo'lish muhim."),
      w("🧥", "warmly", "ˈwɔːmli|woomli", "ravish", "Issiq (kiyinmoq)", "In clothes that keep you warm.", "Some people don't dress warmly in winter.", "Ba'zi odamlar qishda issiq kiyinmaydi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("💪", "hard", "hɑːd|haad", "ravish", "Qattiq, astoydil", "With a lot of effort (not hardly!).", "People can earn good salaries without working hard. My father works hard.", "Odamlar astoydil ishlamay ham yaxshi maosh olishi mumkin. Otam qattiq ishlaydi."),
      w("👌", "well", "wel|wel", "ravish", "Yaxshi", "The adverb of good.", "They drive quite fast, but very well.", "Ular ancha tez, lekin juda yaxshi haydashadi."),
      w("🏎️", "fast", "fɑːst|faast", "ravish", "Tez", "Quickly (the adverb is fast, not fastly).", "How do they drive? — They drive quite fast.", "Ular qanday haydashadi? — Ancha tez haydashadi."),
      w("🌙", "late", "leɪt|leyt", "ravish", "Kech", "After the usual or correct time.", "We have our meals really late.", "Biz juda kech ovqatlanamiz."),
      w("🛡️", "safely", "ˈseɪfli|seyfli", "ravish", "Xavfsiz", "Without danger.", "You can travel safely on public transport.", "Jamoat transportida xavfsiz sayohat qilish mumkin."),
      w("🔥", "really", "ˈrɪəli|riali", "ravish", "Juda, rostdan", "Very.", "People have really big portions when they eat out.", "Odamlar tashqarida ovqatlanganda juda katta porsiya olishadi."),
      w("🤯", "incredibly", "ɪnˈkredəbli|inkredabli", "ravish", "Aql bovar qilmas darajada", "Extremely.", "Some hospitals are incredibly luxurious.", "Ba'zi kasalxonalar aql bovar qilmas darajada hashamatli."),
      w("➗", "quite", "kwaɪt|kwayt", "ravish", "Ancha, birmuncha", "More than a little, but not very.", "We were quite frightened.", "Biz ancha qo'rqib ketdik."),
      w("🚫", "not very", "ˌnɒt ˈveri|not veri", "ibora", "Uncha emas", "A little; less than you think.", "The roads are not very good.", "Yo'llar uncha yaxshi emas."),
      w("🏝️", "luxurious", "lʌɡˈʒʊəriəs|lagzhuarias", "sifat", "Hashamatli", "Very comfortable and expensive.", "Some hospitals are like luxurious hotels.", "Ba'zi kasalxonalar hashamatli mehmonxonalarga o'xshaydi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("💵", "salary", "ˈsæləri|selari", "ot", "Maosh", "The money you get every month for your job.", "The President's salary is about the same as a doctor's salary.", "Prezidentning maoshi shifokor maoshi bilan deyarli bir xil."),
      w("🪙", "tip", "tɪp|tip", "ot", "Choychaqa", "Extra money you give to a waiter, a hairdresser, etc.", "Why do I need to give you a tip as well?", "Nega senga choychaqa ham berishim kerak?"),
      w("💸", "earn money", "ˌɜːn ˈmʌni|oon mani", "ibora", "Pul topmoq", "Get money for your work.", "As a chef, he could earn money to pay for everything.", "Oshpaz sifatida u hamma narsaga yetadigan pul topa olardi."),
      w("🧾", "pay bills", "ˌpeɪ ˈbɪlz|pey bilz", "ibora", "To'lovlarni to'lamoq", "Pay for electricity, water, the phone, etc.", "I pay bills on the first day of the month.", "To'lovlarni oyning birinchi kuni to'layman."),
      w("🏠", "pay rent", "ˌpeɪ ˈrent|pey rent", "ibora", "Ijara haqini to'lamoq", "Pay money every month to live in a flat or house.", "Students often pay rent for a small flat.", "Talabalar ko'pincha kichik kvartira uchun ijara haqi to'lashadi."),
      w("🏥", "insurance", "ɪnˈʃʊərəns|inshuarans", "ot", "Sug'urta", "Money you pay so a company helps you if you are ill or have an accident.", "A lot of people can't go there because they don't have medical insurance.", "Ko'p odamlar tibbiy sug'urtasi yo'qligi uchun u yerga bora olmaydi."),
      w("🍽️", "portion", "ˈpɔːʃn|pooshn", "ot", "Porsiya", "The amount of food for one person.", "In America, a portion of food is often huge.", "Amerikada ovqat porsiyasi ko'pincha juda katta bo'ladi."),
      w("🤝", "share", "ʃeə|shea", "fe'l", "Bo'lishmoq", "Have or use something with another person.", "We usually share a pizza.", "Odatda bitta pitsani bo'lishib yeymiz."),
      w("😊", "friendly", "ˈfrendli|frendli", "sifat", "Do'stona, samimiy", "Kind and nice to other people.", "The people are incredibly friendly.", "Odamlar nihoyatda samimiy."),
      w("🌋", "volcano", "vɒlˈkeɪnəʊ|volkeynou", "ot", "Vulqon", "A mountain that sometimes sends out fire and hot rock.", "He was quite frightened the first time the volcano erupted.", "Vulqon birinchi marta otilganda u ancha qo'rqib ketdi."),
      w("🌧️", "rainy season", "ˈreɪni ˌsiːzn|reyni siizn", "ibora", "Yomg'irli fasl", "The months when it rains a lot.", "In the rainy season it rains really heavily.", "Yomg'irli faslda juda kuchli yomg'ir yog'adi."),
      w("☕", "cheap", "tʃiːp|chiip", "sifat", "Arzon", "Not expensive.", "Fruit, vegetables and coffee are cheap.", "Meva, sabzavot va qahva arzon."),
    ],
  },
];

const POST = `THINGS THAT SURPRISED ME IN UZBEKISTAN
I'm Emma, from England, and I came to Tashkent last year to teach English.
The first thing I noticed was how incredibly friendly people are. When I walked in the mahalla, people always said hello, and my neighbours invited me for tea really often.
The second thing was the bread. In England, people sometimes put bread on the table carelessly. Here, people treat bread very carefully. They never put it upside down, and they don't throw it away.
People drive quite fast in Tashkent, and taxi drivers often talk loudly on the phone. But the metro is beautiful and you can travel safely and cheaply. The only problem for me is the summer — it's incredibly hot, so I walk slowly and drink a lot of green tea!`;
const read = reading(POST);
const tf = trueFalse(POST);

export const EF_ELE_31_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("How do they drive? — They drive quite fast, but very well.", ["How do they drive? — They drive quite fast, but very well.", "How do they drive? — They drive very fast, but quite well.", "How did they drive? — They drove quite fast, but very well.", "How do they drive? — They drive quite slowly, but very well."]),
      listen("They're speaking quietly.", ["They're speaking quietly.", "They're speaking quickly.", "They're speaking loudly.", "They speak quietly."]),
      listen("People don't always speak politely.", ["People don't always speak politely.", "People always speak politely.", "People don't speak polite.", "People don't always speak quietly."]),
      listen("You can travel safely on public transport.", ["You can travel safely on public transport.", "You can't travel safely on public transport.", "You can travel cheaply on public transport.", "You can travel safely by taxi."]),
      listen("how incredibly friendly", ["how incredibly friendly", "how really friendly", "how incredible friendly", "how incredibly funny"]),
    ],
  },
  {
    title: "Living in Costa Rica",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Jack talking about what surprised him in Costa Rica. Answer the questions.",
    questions: [
      hearing(track("11.4"))("What are the people (the 'ticos') like?", ["Much friendlier than people in Europe", "Not very friendly", "Very quiet", "Very serious"]),
      hearing(track("11.4"))("What does 'pura vida' really mean?", ["Things are great.", "Good morning.", "Pure water.", "Be careful."]),
      hearing(track("11.4"))("Why are people often late?", ["They use 'tico time'.", "The roads are terrible.", "The buses are slow.", "They work hard."]),
      hearing(track("11.4"))("What's the temperature all year round?", ["About 25 degrees", "About 35 degrees", "About 15 degrees", "About 30 degrees"]),
      hearing(track("11.4"))("In the rainy season, how long does it rain every day?", ["About two hours", "All day", "About ten minutes", "All night"]),
      hearing(track("11.4"))("How did Jack feel the first time a volcano erupted?", ["Quite frightened", "Very happy", "Not worried", "Bored"]),
      hearing(track("11.4"))("What can you buy cheaply?", ["Fruit, vegetables and coffee", "Imported food", "Meat and fish", "Clothes"]),
      hearing(track("11.4"))("What are the roads like?", ["Terrible, especially in the rain", "Very good", "Quite safe", "New"]),
    ],
  },
  {
    title: "Adjective or adverb?",
    skill: "Grammar",
    kind: "match",
    instructions: "Match the adjectives to the adverbs.",
    questions: pairs([
      ["quick|quickly", "careful|carefully", "good|well", "fast|fast"],
      ["hard|hard", "polite|politely", "easy|easily", "dangerous|dangerously"],
    ]),
  },
  {
    title: "Adverbs",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("He drives very ___.", ["carefully", "careful", "carefuly", "care"]),
      say("She speaks English ___.", ["well", "good", "goodly", "nice"]),
      say("My father works very ___.", ["hard", "hardly", "hardy", "harder"]),
      say("They speak very ___. I can't understand them.", ["quickly", "quick", "quicker", "quickily"]),
      say("The food was ___ good.", ["really", "real", "much", "too"]),
      say("We waited ___ for an hour.", ["patiently", "patient", "patiencely", "patiences"]),
      say("He drives ___. He's never had an accident.", ["well", "good", "badly", "dangerous"]),
    ],
  },
  {
    title: "Write the adverb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the adverb.",
    questions: written([
      ["slow → ___", "slowly"],
      ["quiet → ___", "quietly"],
      ["happy → ___", "happily"],
      ["good → ___", "well"],
      ["fast → ___", "fast"],
      ["safe → ___", "safely"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She sings *good.", "Adverb of good → well."),
      mistake("Please drive *careful.", "Adverb → carefully."),
      mistake("He works very *hardly.", "hard is the adverb (hardly means almost not)."),
      mistake("They drive very *fastly.", "fast is the adverb."),
      mistake("I speak *fluently English.", "Adverb after the object: I speak English fluently."),
      mistake("The test was *incredible easy.", "Before an adjective → incredibly."),
    ],
  },
  {
    title: "Money words",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("The money you get every month for your job:", ["salary", "tip", "rent", "bill"]),
      say("Extra money you give to a waiter:", ["a tip", "a salary", "insurance", "rent"]),
      say("Money you pay every month to live in a flat:", ["rent", "a tip", "a salary", "a portion"]),
      say("You pay it so a company helps you when you are ill:", ["insurance", "rent", "a tip", "a bill"]),
      say("I ___ my bills every month.", ["pay", "earn", "give", "take"]),
    ],
  },
  {
    title: "Things that surprised me",
    skill: "Reading",
    kind: "reading",
    instructions: "Read Emma's post. Answer the questions.",
    questions: [
      read("Why did Emma come to Tashkent?", ["To teach English", "To study", "On holiday", "To visit friends"]),
      read("What was the first thing she noticed?", ["People are incredibly friendly.", "The bread is cheap.", "The metro is old.", "Taxis are slow."]),
      read("How do people treat bread in Uzbekistan?", ["Very carefully", "Carelessly", "Quickly", "Badly"]),
      read("How can you travel on the metro?", ["Safely and cheaply", "Slowly and dangerously", "Quickly but expensively", "Only at night"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the post again. Are the sentences true or false?",
    questions: [
      tf("Emma's neighbours invited her for tea really often.", true),
      tf("People in Tashkent drive very slowly.", false, "They drive quite fast."),
      tf("Taxi drivers often talk loudly on the phone.", true),
      tf("Emma walks quickly in the summer.", false, "She walks slowly — it's incredibly hot."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "They drive quite fast but very well.",
      "She speaks English very fluently.",
      "Please read the question carefully.",
      "The people are incredibly friendly.",
      "Do people wait patiently in queues?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Link the words together.",
    questions: phrases([
      "how incredibly friendly",
      "It's really hot and sunny.",
      "They drive quite fast, but very well.",
      "I drive quite slowly and carefully.",
      "We were quite frightened.",
    ]),
  },
];
