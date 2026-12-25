/**
 * EF-ELE (English File Elementary), 27-dars — «Facts and figures» + Practical English 5.
 * Katta sonlar (hundred, thousand, million), qiyoslash sifatlari, viktorina so'zlari,
 * restoranda buyurtma berish va tabrik/hamdardlik iboralari.
 * Grammatika: comparative adjectives (louder, bigger, heavier, more dangerous, better).
 * English File 4th ed. Elementary, 9C va Practical English 5 «At a restaurant»
 * asosida: kitob treklari (yopiq ombordan) va YouTube videolari, mashq matnlari o'zimizniki.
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
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const EF_ELE_27_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("💯", "hundred", "ˈhʌndrəd|handrad", "son", "Yuz", "100.", "There are six hundred and fifty politicians in the British Parliament.", "Britaniya parlamentida olti yuz ellikta siyosatchi bor."),
      w("🔢", "thousand", "ˈθaʊznd|sauznd", "son", "Ming", "1,000.", "It's about four thousand kilometres from New York to Los Angeles.", "Nyu-Yorkdan Los-Anjelesgacha taxminan to'rt ming kilometr."),
      w("🌍", "million", "ˈmɪljən|milyan", "son", "Million", "1,000,000.", "The population of the UK is about sixty-seven million.", "Buyuk Britaniya aholisi taxminan oltmish yetti million."),
      w("👥", "population", "ˌpɒpjuˈleɪʃn|popyuleyshn", "ot", "Aholi", "The number of people who live in a place.", "What's the population of your city?", "Shahringiz aholisi qancha?"),
      w("🏛️", "politician", "ˌpɒləˈtɪʃn|politishn", "ot", "Siyosatchi", "A person who works in politics, e.g. in parliament.", "He's a famous politician.", "U taniqli siyosatchi."),
      w("❓", "quiz", "kwɪz|kwiz", "ot", "Viktorina", "A game where you answer questions.", "We do a quiz in the café every Monday.", "Har dushanba kafeda viktorina o'tkazamiz."),
      w("🙋", "contestant", "kənˈtestənt|kantestant", "ot", "Ishtirokchi", "A person who takes part in a quiz or a competition.", "The contestant has five seconds to answer.", "Ishtirokchida javob berish uchun besh soniya bor."),
      w("👨‍👩‍👧", "team", "tiːm|tiim", "ot", "Jamoa", "A group of people who play or work together.", "Choose your team carefully.", "Jamoangizni ehtiyotkorlik bilan tanlang."),
      w("🏆", "win", "wɪn|win", "fe'l", "Yutmoq, g'olib bo'lmoq", "Be the best; get money in a game.", "How much money can you win?", "Qancha pul yutish mumkin?"),
      w("💸", "lose", "luːz|luuz", "fe'l", "Yutqazmoq", "Not win; stop having something.", "If you get an answer wrong, you lose half your money.", "Noto'g'ri javob bersang, pulingning yarmini yutqazasan."),
      w("🙈", "cheat", "tʃiːt|chiit", "fe'l", "Aldamoq, ko'chirmoq", "Do something dishonest to win.", "Don't cheat! Phones are not permitted.", "Aldama! Telefonlar taqiqlangan."),
      w("🧑‍🎓", "expert", "ˈekspɜːt|ekspoot", "ot", "Mutaxassis", "A person who knows a lot about a subject.", "My friend is an expert on football.", "Do'stim futbol bo'yicha mutaxassis."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🔊", "loud", "laʊd|laud", "sifat", "Baland (ovoz)", "Making a lot of noise.", "A whale can make a louder noise than a lion. It's very loud.", "Kit sherdan balandroq ovoz chiqara oladi. U juda baland."),
      w("🐘", "big", "bɪɡ|big", "sifat", "Katta", "Large.", "Russia is bigger than China. It's a very big country.", "Rossiya Xitoydan kattaroq. U juda katta mamlakat."),
      w("🌡️", "hot", "hɒt|hot", "sifat", "Issiq", "With a high temperature.", "In July, Edinburgh is hotter than Sydney — but it isn't very hot.", "Iyulda Edinburg Sidneydan issiqroq — lekin u uncha issiq emas."),
      w("🏋️", "heavy", "ˈhevi|hevi", "sifat", "Og'ir", "Weighing a lot.", "Gold is heavier than silver. It's very heavy.", "Oltin kumushdan og'irroq. U juda og'ir."),
      w("⏱️", "short", "ʃɔːt|shoot", "sifat", "Qisqa", "Not long.", "The First World War was shorter than the Second. It was short, but terrible.", "Birinchi jahon urushi Ikkinchisidan qisqaroq edi. U qisqa, lekin dahshatli edi."),
      w("🧗", "difficult", "ˈdɪfɪkəlt|difikalt", "sifat", "Qiyin", "Not easy.", "K2 is more difficult to climb than Everest. It's very difficult.", "K2 ga chiqish Everestga chiqishdan qiyinroq. Bu juda qiyin."),
      w("⚠️", "dangerous", "ˈdeɪndʒərəs|deynjaras", "sifat", "Xavfli", "Can hurt or kill you.", "Is driving in Italy more dangerous? Driving is dangerous everywhere.", "Italiyada mashina haydash xavfliroqmi? Mashina haydash hamma joyda xavfli."),
      w("👍", "better", "ˈbetə|beta", "sifat", "Yaxshiroq", "The comparative of good.", "Is it better to do exercise in the morning?", "Ertalab mashq qilish yaxshiroqmi?"),
      w("👎", "worse", "wɜːs|woos", "sifat", "Yomonroq", "The comparative of bad.", "The weather today is worse than yesterday.", "Bugun havo kechagidan yomonroq."),
      w("📏", "than", "ðæn|zen", "bog'lovchi", "...dan (qiyoslashda)", "Used to compare two things.", "Gold is heavier than silver.", "Oltin kumushdan og'irroq."),
      w("🥈", "silver", "ˈsɪlvə|silva", "ot", "Kumush", "A white-grey metal.", "Silver is cheaper than gold.", "Kumush oltindan arzonroq."),
      w("🥇", "gold", "ɡəʊld|gould", "ot", "Oltin", "A yellow metal that is very expensive.", "Gold is heavier than silver.", "Oltin kumushdan og'irroq."),
      w("🐋", "whale", "weɪl|weyl", "ot", "Kit", "A very big animal that lives in the sea.", "A whale can make a louder noise than a lion.", "Kit sherdan balandroq ovoz chiqara oladi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🍽️", "a table for two", "ə ˌteɪbl fə ˈtuː|a teybl fa tuu", "ibora", "Ikki kishilik stol", "What you say when you arrive at a restaurant.", "Good evening. A table for two, please.", "Xayrli kech. Ikki kishilik stol, iltimos."),
      w("📋", "menu", "ˈmenjuː|menyuu", "ot", "Menyu", "A list of the food in a restaurant.", "Can we see the menu, please?", "Menyuni ko'rsak bo'ladimi?"),
      w("🍲", "starter", "ˈstɑːtə|staata", "ot", "Birinchi taom, zakuska", "A small dish before the main course.", "What would you like as a starter?", "Birinchi taomga nima istaysiz?"),
      w("🍗", "main course", "ˌmeɪn ˈkɔːs|meyn koos", "ibora", "Asosiy taom", "The biggest dish of the meal.", "And for your main course?", "Asosiy taomga-chi?"),
      w("🙋", "Are you ready to order?", "ɑː jə ˌredi tə ˈɔːdə|aa ya redi ta ooda", "ibora", "Buyurtma berishga tayyormisiz?", "What a waiter asks.", "Are you ready to order? — Yes, please.", "Buyurtma berishga tayyormisiz? — Ha, marhamat."),
      w("🍝", "I'd like", "aɪd ˈlaɪk|ayd layk", "ibora", "...ni istardim", "A polite way to say what you want.", "I'd like the soup, please.", "Sho'rva istardim, iltimos."),
      w("💧", "still or sparkling", "ˌstɪl ɔː ˈspɑːklɪŋ|stil oo spaakling", "ibora", "Gazsiz yoki gazli", "Water without or with bubbles.", "Still or sparkling? — Sparkling, please.", "Gazsizmi yoki gazli? — Gazli, iltimos."),
      w("🧾", "the bill", "ðə ˈbɪl|za bil", "ot", "Hisob (restoranda)", "The paper that says how much to pay.", "Could we have the bill, please?", "Hisobni bera olasizmi?"),
      w("🎂", "Happy birthday!", "ˌhæpi ˈbɜːθdeɪ|hepi boosdey", "ibora", "Tug'ilgan kuning bilan!", "What you say on someone's birthday.", "Rob, Happy birthday! This is for you.", "Rob, tug'ilgan kuning bilan! Bu senga."),
      w("🎉", "Congratulations!", "kənˌɡrætʃuˈleɪʃnz|kangrechuleyshnz", "ibora", "Tabriklayman!", "What you say when something good happens.", "I passed my exam! — Congratulations!", "Imtihondan o'tdim! — Tabriklayman!"),
      w("🍀", "Good luck!", "ˌɡʊd ˈlʌk|gud lak", "ibora", "Omad!", "What you say before an exam or interview.", "I have an interview tomorrow. — Good luck!", "Ertaga suhbatim bor. — Omad!"),
      w("👏", "Well done!", "ˌwel ˈdʌn|wel dan", "ibora", "Barakalla!", "What you say when someone does something well.", "I won the quiz! — Well done!", "Viktorinada yutdim! — Barakalla!"),
      w("😕", "never mind", "ˌnevə ˈmaɪnd|neva maynd", "ibora", "Hechqisi yo'q", "Don't worry about it.", "I lost the game. — Oh dear, never mind.", "O'yinda yutqazdim. — Voy, hechqisi yo'q."),
    ],
  },
];

const ARTICLE = `PUB QUIZZES
A pub quiz is a general knowledge quiz in a pub or a café. Pub quizzes started in the UK in the 1970s, and today there are more than twenty thousand every week.
Friends make a team — usually five or six people — and choose a funny name. The quizmaster reads the questions and the teams write their answers on a piece of paper. You can't use your phone! In some pubs each person pays from 50p to £5, and the winning team gets the money. But a lot of quizzes are free, because pubs want people to come on quiet nights like Monday and Tuesday.
How can you win? Choose friends who are experts on different subjects. Read the news. Learn the names of famous singers, actors and sports stars. And remember: it's only a game. If you don't win, there's always next week!`;
const read = reading(ARTICLE);
const tf = trueFalse(ARTICLE);

export const EF_ELE_27_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Is the USA bigger than China? — No, China is bigger.", ["Is the USA bigger than China? — No, China is bigger.", "Is China bigger than the USA? — No, the USA is bigger.", "Is the USA bigger than China? — Yes, it is.", "Is the UK bigger than China? — No, China is bigger."]),
      listen("Six hundred and fifty", ["Six hundred and fifty", "Six hundred and fifteen", "Sixty-five", "Six thousand and fifty"]),
      listen("Four thousand kilometres", ["Four thousand kilometres", "Four hundred kilometres", "Forty thousand kilometres", "Fourteen thousand kilometres"]),
      listen("Sixty-seven million", ["Sixty-seven million", "Seventy-six million", "Six hundred and seven million", "Sixty-seven thousand"]),
      listen("Gold is heavier than silver.", ["Gold is heavier than silver.", "Silver is heavier than gold.", "Gold is cheaper than silver.", "Gold is heavier than iron."]),
    ],
  },
  {
    title: "A radio quiz",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three questions from a radio quiz and the answers.",
    questions: [
      hearing(track("9.13"))("What is the population of the UK?", ["67,000,000", "47,000,000", "57,000,000", "76,000,000"]),
      hearing(track("9.13"))("How far is it from New York to Los Angeles?", ["About 4,000 km", "About 2,500 km", "About 5,000 km", "About 400 km"]),
      hearing(track("9.13"))("How many politicians are there in the British Parliament?", ["650", "750", "450", "560"]),
    ],
  },
  {
    title: "Quiz Night",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a contestant on Quiz Night. Are the sentences true or false?",
    questions: [
      hearing(track("9.17"))("A whale can make a louder noise than a lion.", ["True", "False"]),
      hearing(track("9.17"))("The First World War was shorter than the Second World War.", ["True", "False"]),
      hearing(track("9.17"))("The American film industry is bigger than the Indian film industry.", ["False", "True"]),
      hearing(track("9.17"))("In July, Edinburgh is hotter than Sydney.", ["True", "False"]),
      hearing(track("9.17"))("Silver is heavier than gold.", ["False", "True"]),
      hearing(track("9.17"))("K2 is more difficult to climb than Mount Everest.", ["True", "False"]),
      hearing(track("9.17"))("Driving in Italy is more dangerous than driving in Belgium.", ["False", "True"]),
      hearing(track("9.17"))("Who does Eddie phone for the last question?", ["His girlfriend Sandra", "His friend Dave", "His mother", "Nobody"]),
    ],
  },
  {
    title: "Rob's birthday",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch the video (Practical English 5). Answer the questions.",
    questions: [
      hearing(yt("eVZ3vJTNUMo"))("What did Jenny do last night?", ["She had a lot of work — emails and phone calls.", "She went to a restaurant.", "She went to the theatre.", "She went to bed early."]),
      hearing(yt("eVZ3vJTNUMo"))("What did Rob write?", ["His article about the artist", "An email to his mother", "A birthday card", "A report for Daniel"]),
      hearing(yt("eVZ3vJTNUMo"))("Why is today special for Rob?", ["It's his birthday.", "He has a new job.", "He's going home.", "He won a prize."]),
      hearing(yt("eVZ3vJTNUMo"))("Who takes Jenny out to dinner this evening?", ["Daniel — it's a working dinner.", "Rob — for his birthday.", "Her mother.", "Nobody — she stays at the hotel."]),
    ],
  },
  {
    title: "Reactions",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch the video. Then choose what you say in each situation.",
    questions: [
      hearing(yt("-DDvsalnrSE"))("It's my birthday today!", ["Happy birthday!", "Good luck!", "Never mind.", "Well done!"]),
      hearing(yt("-DDvsalnrSE"))("We're getting married!", ["Congratulations!", "Never mind.", "Good luck!", "Happy birthday!"]),
      hearing(yt("-DDvsalnrSE"))("I have an exam tomorrow.", ["Good luck!", "Congratulations!", "Happy birthday!", "Oh dear!"]),
    ],
  },
  {
    title: "More reactions",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch the second video. Then choose what you say in each situation.",
    questions: [
      hearing(yt("ekWT0S2c89o"))("I passed my driving test!", ["Well done!", "Never mind.", "Good luck!", "Oh dear!"]),
      hearing(yt("ekWT0S2c89o"))("I didn't win the quiz.", ["Oh dear, never mind.", "Well done!", "Congratulations!", "Happy birthday!"]),
    ],
  },
  {
    title: "At a restaurant",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch Jenny and Daniel at a restaurant. Answer the questions.",
    questions: [
      hearing(yt("tc3HJGsZ-Ms"))("What's the name on the reservation?", ["Daniel O'Connor", "Jenny Zielinski", "Rob Walker", "Eddie Smith"]),
      hearing(yt("tc3HJGsZ-Ms"))("What does Daniel have?", ["Soup and mushroom ravioli", "Mozzarella salad and chicken", "Soup and steak", "Fish and chips"]),
      hearing(yt("tc3HJGsZ-Ms"))("What does Jenny have?", ["Mozzarella salad, then chicken", "Soup, then ravioli", "Only a salad", "Steak and salad"]),
      hearing(yt("tc3HJGsZ-Ms"))("What do they drink?", ["A bottle of sparkling mineral water", "A bottle of still water", "Orange juice", "Coffee"]),
    ],
  },
  {
    title: "Big numbers",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the numbers to the words.",
    questions: pairs([
      ["199|one hundred and ninety-nine", "650|six hundred and fifty", "4,000|four thousand", "67,000,000|sixty-seven million"],
      ["1,500|one thousand five hundred", "25,000|twenty-five thousand", "320|three hundred and twenty", "2,000,000|two million"],
    ]),
  },
  {
    title: "Comparatives",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("China is ___ than Japan.", ["bigger", "biger", "more big", "bigest"]),
      say("Gold is ___ than silver.", ["heavier", "heavyer", "more heavy", "heavyier"]),
      say("K2 is ___ to climb than Everest.", ["more difficult", "difficulter", "most difficult", "more difficulter"]),
      say("Is it ___ to do exercise in the morning?", ["better", "gooder", "more good", "best"]),
      say("The weather is ___ today than yesterday.", ["worse", "badder", "more bad", "worst"]),
      say("A whale is louder ___ a lion.", ["than", "that", "then", "as"]),
    ],
  },
  {
    title: "Write the comparative",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the comparative form.",
    questions: written([
      ["loud → ___", "louder"],
      ["hot → ___", "hotter"],
      ["easy → ___", "easier"],
      ["dangerous → ___", "more dangerous"],
      ["good → ___", "better"],
      ["bad → ___", "worse"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("My brother is taller *that me.", "Use than: taller than me."),
      mistake("Russia is *more big than China.", "big → bigger (no more)."),
      mistake("This exam is *more easier than the last one.", "easier (no more)."),
      mistake("Her English is *gooder than mine.", "good → better."),
      mistake("Italy is *hoter than Scotland.", "hot → hotter (double t)."),
      mistake("A lion is *dangerouser than a cat.", "Long adjective → more dangerous."),
    ],
  },
  {
    title: "Pub quizzes",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Answer the questions.",
    questions: [
      read("When did pub quizzes start?", ["In the 1970s", "In the 1990s", "Last year", "In the 1870s"]),
      read("How many people are usually in a team?", ["Five or six", "Two", "Ten", "Twenty"]),
      read("Why are a lot of quizzes free?", ["Pubs want people to come on quiet nights.", "The quizmaster pays.", "Teams don't have money.", "It's the law."]),
      read("What can't you use in a quiz?", ["Your phone", "A pen", "A piece of paper", "Your friends"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the article again. Are the sentences true or false?",
    questions: [
      tf("There are more than twenty thousand pub quizzes every week in the UK.", true),
      tf("The teams say their answers to the quizmaster.", false, "They write their answers on a piece of paper."),
      tf("In some pubs the winning team gets money.", true),
      tf("It's a good idea to choose friends who know about the same things.", false, "Choose experts on different subjects."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Is the USA bigger than China?",
      "Gold is heavier than silver.",
      "Driving is more dangerous than flying.",
      "A table for two, please.",
      "Are you ready to order?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Say -er and than with /ə/.",
    questions: phrases([
      "A whale can make a louder noise than a lion.",
      "Russia is bigger than China.",
      "Sixty-seven million people",
      "I'd like the soup, please.",
      "Could we have the bill, please?",
    ]),
  },
];
