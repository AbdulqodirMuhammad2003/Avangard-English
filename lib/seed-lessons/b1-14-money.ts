/**
 * B1, 14-dars — «It's all about the money». Pul: bank hisobi, qarz berish va
 * olish, tejash (bank account, borrow, lend, owe, afford …).
 * Grammatika: miqdor so'zlari — some/any, much/many, a few/a little, enough.
 * Navigate B1, 5.2 asosida: tinglashda kitob treki, lug'at misollari kitob
 * Wordlist'idan yoki unga yaqin; matnlar va mashqlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_14_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("👛", "purse", "pɜːs|poos", "ot", "(Ayollar) hamyoni", "A small bag for money, usually for women.", "I think I've got some money in my purse.", "Hamyonimda ozgina pul bor shekilli."),
      w("💼", "wallet", "ˈwɒlɪt|wolit", "ot", "Hamyon, portmone", "A small flat case for money and cards.", "What's in your wallet at the moment?", "Hozir hamyoningizda nima bor?"),
      w("🪙", "coin", "kɔɪn|koyn", "ot", "Tanga", "A round piece of money made of metal.", "I found an old coin in the garden.", "Bog'dan eski tanga topib oldim."),
      w("💶", "note", "nəʊt|nout", "ot", "Qog'oz pul", "A piece of paper money.", "Can you change this twenty-pound note?", "Mana bu yigirma funtlik pulni maydalab bera olasizmi?"),
      w("💵", "cash", "kæʃ|kesh", "ot", "Naqd pul", "Money in coins and notes.", "Sorry, we don't take cash here.", "Kechirasiz, bu yerda naqd pul olmaymiz."),
      w("🫰", "change", "tʃeɪndʒ|cheynj", "ot", "Qaytim; mayda pul", "Coins; or the money you get back when you pay too much.", "I need some change for the bus.", "Avtobusga mayda pul kerak."),
      w("💳", "credit card", "ˈkredɪt kɑːd|kredit kaad", "ot", "Kredit karta", "A plastic card that you use to buy things and pay later.", "Can I pay for this by credit card, please?", "Buni kredit karta bilan to'lasam bo'ladimi?"),
      w("🧾", "receipt", "rɪˈsiːt|risiit", "ot", "Chek", "A piece of paper that shows what you paid.", "Keep the receipt in case you want to return it.", "Qaytarmoqchi bo'lsangiz, chekni saqlab qo'ying."),
      w("📃", "bill", "bɪl|bil", "ot", "Hisob (to'lov qog'ozi)", "A paper that shows how much you must pay.", "Ask the waiter for the bill.", "Ofitsiantdan hisobni so'rang."),
      w("🏠", "rent", "rent|rent", "ot", "Ijara haqi", "Money you pay to live in someone else's house.", "How much is the rent for your flat?", "Kvartirangizning ijara haqi qancha?"),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🏦", "bank account", "ˈbæŋk əˌkaʊnt|benk akaunt", "ot", "Bank hisobi", "An arrangement to keep your money in a bank.", "Do you know how much money is in your bank account?", "Bank hisobingizda qancha pul borligini bilasizmi?"),
      w("⚖️", "balance", "ˈbæləns|belans", "ot", "(Hisobdagi) qoldiq", "The amount of money in your bank account.", "I check my balance on my phone every week.", "Har hafta telefonimda qoldiqni tekshiraman."),
      w("🙏", "borrow", "ˈbɒrəʊ|borou", "fe'l", "Qarz olmoq", "Take something and give it back later.", "Can I borrow ten dollars until Monday?", "Dushanbagacha o'n dollar qarz olsam bo'ladimi?"),
      w("🤲", "lend", "lend|lend", "fe'l", "Qarz bermoq", "Give something to somebody for a short time.", "Could you lend me some money?", "Menga ozgina pul qarz bera olasanmi?"),
      w("📝", "owe", "əʊ|ou", "fe'l", "Qarzdor bo'lmoq", "Have to pay money back to somebody.", "I still owe my brother fifty dollars.", "Men hali ham akamga ellik dollar qarzdorman."),
      w("↩️", "pay back", "ˌpeɪ ˈbæk|pey bek", "fe'l", "Qarzni qaytarmoq", "Return money that you borrowed.", "When can you pay back the money?", "Pulni qachon qaytara olasan?"),
      w("📉", "in debt", "ɪn ˈdet|in det", "ibora", "Qarzga botgan", "Owing money to people or a bank.", "I don't like being in debt.", "Qarzdor bo'lishni yoqtirmayman."),
      w("🐷", "save up", "ˌseɪv ˈʌp|seyv ap", "fe'l", "Pul yig'moq", "Keep money to buy something later.", "I want to save up for a new car.", "Yangi mashina uchun pul yig'moqchiman."),
      w("😕", "afford", "əˈfɔːd|afood", "fe'l", "Qurbi yetmoq", "Have enough money to buy something.", "I can't afford a new phone right now.", "Hozir yangi telefonga qurbim yetmaydi."),
      w("💸", "spend", "spend|spend", "fe'l", "Sarflamoq", "Use money to buy things.", "I spend too much money on clothes.", "Men kiyimga juda ko'p pul sarflayman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🧮", "amount", "əˈmaʊnt|amaunt", "ot", "Miqdor", "How much there is of something.", "It's a large amount of money.", "Bu katta miqdordagi pul."),
      w("📲", "transfer", "trænsˈfɜː|trensfoo", "fe'l", "O'tkazmoq (pul)", "Move money from one account to another.", "You can transfer money from your phone.", "Pulni telefoningizdan o'tkazishingiz mumkin."),
      w("🏫", "fee", "fiː|fii", "ot", "To'lov, haq", "Money you pay for a service or a school.", "The fee for the course is 200 dollars.", "Kurs to'lovi — 200 dollar."),
      w("👍", "benefit", "ˈbenɪfɪt|benifit", "ot", "Foyda, afzallik", "A good result of something.", "What is the main benefit of paying by card?", "Karta bilan to'lashning asosiy afzalligi nima?"),
      w("🚨", "crime", "kraɪm|kraym", "ot", "Jinoyat", "Things people do that are against the law.", "There isn't much crime in our town.", "Shahrimizda jinoyat ko'p emas."),
      w("🦹", "robbery", "ˈrɒbəri|robari", "ot", "Talonchilik", "Taking money from a bank, shop or person.", "The police are looking for two men after a bank robbery.", "Bank talonchiligidan keyin politsiya ikki erkakni qidiryapti."),
      w("📈", "economy", "ɪˈkɒnəmi|ikonami", "ot", "Iqtisodiyot", "The money, business and trade of a country.", "Tourism is important for the economy.", "Turizm iqtisodiyot uchun muhim."),
      w("📊", "statistics", "stəˈtɪstɪks|statistiks", "ot", "Statistika", "Information given in numbers.", "The statistics show that fewer people use cash.", "Statistika naqd puldan kamroq odam foydalanayotganini ko'rsatadi."),
      w("🤏", "a few", "ə ˈfjuː|a fyuu", "ibora", "Bir nechta", "A small number of.", "There are a few receipts in my wallet.", "Hamyonimda bir nechta chek bor."),
      w("👌", "enough", "ɪˈnʌf|inaf", "ravish", "Yetarli", "As much or as many as you need.", "Do you have enough change for the bus?", "Avtobusga yetarli mayda pulingiz bormi?"),
    ],
  },
];

const WEEK = `A MONTH WITHOUT CARDS
Last month Jamshid put all his bank cards in a drawer and paid for everything with cash. Why? «I never knew how much I was spending,» he explains. «With a card, you don't feel it.»
On the first day he took out a fixed amount of money and put it into four envelopes: food, transport, fun and «other». In the first week there wasn't enough money in the fun envelope — he spent it all in two days! In the second week he made a few changes. He cooked at home and walked to work.
It wasn't always easy. Some cafés didn't take any cash, and his pockets were full of coins. But at the end of the month Jamshid still had a little money in every envelope. «Now I use my card again,» he says, «but I check my balance every evening, and I've started to save up for a bike.»`;
const read = reading(WEEK);

const tf = trueFalse(`Hi Aziza,
Do you remember that I lent you £30 for the concert tickets in May? I know you don't have much money at the moment, but I have to pay my rent on Friday and I haven't got enough. Could you pay back some of the money this week? Even a few pounds will help. You can transfer it to my bank account.
Thanks a lot!
Nina`);

const NODIRA = hearing(
  "I run a small flower shop. A few years ago, most customers paid with cash. Now only a few people use coins and notes. Cards are quick and safe, and I don't have to carry a lot of money to the bank. But there's one problem. Every time a customer pays by card, I pay the bank a little money. It isn't much for one bunch of flowers, but I sell hundreds every month! My elderly customers still prefer cash, so I always keep enough change for them."
);

export const B1_14_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("Can I borrow some money?", ["Can I borrow some money?", "Can I borrow any money?", "Can you borrow some money?", "Can I bring some money?"]),
      listen("She owes me twenty pounds.", ["She owes me twenty pounds.", "She owns twenty pounds.", "She owed me twenty pounds.", "She owes me twelve pounds."]),
      listen("I can't afford it.", ["I can't afford it.", "I can afford it.", "I can't find it.", "I can't offer it."]),
      listen("There are too many coins.", ["There are too many coins.", "There are two coins.", "There aren't many coins.", "There is too much coin."]),
      listen("We don't have enough change.", ["We don't have enough change.", "We didn't have enough change.", "We don't have any change.", "We have enough change."]),
      listen("debt", ["debt", "date", "dead", "depth"]),
      listen("receipt", ["receipt", "receive", "recipe", "repeat"]),
      listen("purse", ["purse", "purpose", "person", "pass"]),
    ],
  },
  {
    title: "Money words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the meanings.",
    questions: pairs([
      ["rent|money you pay to live in a flat", "receipt|paper that shows you paid", "coin|metal money", "balance|money in your account"],
      ["borrow|take and give back later", "lend|give for a short time", "owe|have to pay back", "save up|keep money for something"],
    ]),
  },
  {
    title: "Which word?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("Can you ___ me ten pounds? I'll give it back tomorrow.", ["lend", "borrow", "owe", "save"]),
      say("I ___ some money from my sister last week.", ["borrowed", "lent", "paid", "afforded"]),
      say("This hotel is too expensive. We can't ___ it.", ["afford", "owe", "spend", "lend"]),
      say("She spends a lot of money ___ books.", ["on", "for", "in", "to"]),
      say("How much did you pay ___ that coat?", ["for", "on", "to", "of"]),
      say("I'm ___ for a holiday in Turkey.", ["saving up", "paying back", "owing", "borrowing"]),
      say("The waiter brought us the ___ after dinner.", ["bill", "rent", "fee", "ticket"]),
    ],
  },
  {
    title: "Cash or card?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Nodira, who has a flower shop. Choose the correct answer.",
    questions: [
      NODIRA("How do most customers pay now?", ["By card", "With coins", "With notes", "By phone call"]),
      NODIRA("What does she like about cards?", ["They're quick and safe.", "They're free.", "Elderly people love them.", "She gets more customers."]),
      NODIRA("What is the problem with cards?", ["She has to pay the bank each time.", "They often don't work.", "They're too slow.", "Customers lose them."]),
      NODIRA("Who still likes to pay with cash?", ["Older customers", "Young customers", "Tourists", "Other shops"]),
    ],
  },
  {
    title: "Five sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear five sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-5.2"), [
        ["I need ___ money to pay my bills.", "some", "any", "more"],
        ["Do you have ___ Chinese coins in your collection?", "any", "many", "some"],
        ["There are ___ receipts in my wallet.", "a few", "a lot of", "too many"],
        ["I don't carry ___ cash with me.", "too much", "much", "enough"],
        ["Do you have ___ change for the bus?", "enough", "some", "any"],
      ]),
    ],
  },
  {
    title: "A month without cards",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("Why did Jamshid stop using his cards?", ["He didn't know how much he was spending.", "He lost them.", "The bank closed his account.", "He was in debt to a friend."]),
      read("What happened in the first week?", ["He spent the fun money very quickly.", "He saved a lot.", "He forgot to buy food.", "He lost an envelope."]),
      read("What did he change in the second week?", ["He cooked at home and walked to work.", "He took more money from the bank.", "He stopped going to work.", "He used a credit card."]),
      read("What was a problem with cash?", ["Some cafés didn't accept it.", "It was dangerous.", "Banks were closed.", "He didn't like notes."]),
      read("What does he do now?", ["He checks his balance every day.", "He never uses cards.", "He keeps money in envelopes.", "He doesn't spend anything."]),
    ],
  },
  {
    title: "Nina's message",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the message. True or false?",
    questions: [
      tf("Nina borrowed money from Aziza.", false, "Nina lent Aziza £30."),
      tf("Aziza needs to pay Nina back.", true),
      tf("Nina has to pay for her flat on Friday.", true),
      tf("Nina wants all the money this week.", false, "Even a few pounds will help."),
      tf("Aziza must bring the money in cash.", false, "She can transfer it."),
    ],
  },
  {
    title: "How much? How many?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct quantifier.",
    questions: [
      say("I haven't got ___ money in my wallet.", ["any", "some", "a few", "many"]),
      say("There are too ___ people on this bus!", ["many", "much", "lot of", "little"]),
      say("We only have ___ time, so let's go now.", ["a little", "a few", "many", "any"]),
      say("Would you like ___ coffee?", ["some", "many", "a few", "a"]),
      say("Only ___ shops in the village take cards.", ["a few", "a little", "much", "any"]),
      say("She has ___ friends in London.", ["a lot of", "much", "a lot", "a little"]),
      say("I can't buy it. I haven't got ___.", ["enough money", "money enough", "too much money", "a few money"]),
      say("How ___ does the rent cost?", ["much", "many", "a lot", "little"]),
      say("I ate too ___ cake and now I feel ill.", ["much", "many", "few", "enough"]),
    ],
  },
  {
    title: "much, many, few, little",
    skill: "Grammar",
    kind: "type",
    instructions: "Write one word: much, many, few, little, some, any or enough.",
    questions: written([
      ["How ___ coins have you got?", "many"],
      ["There isn't ___ milk in the fridge — only a drop.", "much"],
      ["I have a ___ questions. Have you got two minutes?", "few"],
      ["Can I have a ___ sugar in my tea, please?", "little"],
      ["We don't need ___ help, thank you.", "any|much"],
      ["Are there ___ chairs for everyone? We are twelve.", "enough"],
      ["Could I have ___ water, please?", "some"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I don't have *some cash with me today.", "Negative: any."),
      mistake("There are too *much shops in this street.", "Countable: too many."),
      mistake("Can you *borrow me your pen for a minute?", "lend me."),
      mistake("He spends all his money *for computer games.", "spend money on."),
      mistake("I've got a *few money in my account.", "Uncountable: a little."),
      mistake("She *owe me thirty dollars.", "She owes."),
      mistake("How *many money do you need?", "Uncountable: how much."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Could you lend me some money?",
      "I do not have enough change for the bus.",
      "She is saving up for a new car.",
      "We spend a lot of money on food.",
      "How much do you pay for your flat?",
      "There are only a few coins in my purse.",
    ]),
  },
  {
    title: "Talking about money",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Can I pay by card?", ["Sorry, we only take cash.", "Yes, I'm a card.", "It's my card.", "You pay a card back."]),
      say("Why don't you buy a new laptop?", ["I can't afford one at the moment.", "Because I owe it.", "I'm enough.", "I borrow it to you."]),
      say("Could you lend me £10?", ["Sure, but please pay me back by Friday.", "Yes, I borrow you.", "No, thanks, I'm not hungry.", "I spend on £10."]),
      say("What do you spend most of your money on?", ["Rent and food, I think.", "At the weekend.", "With my wallet.", "I spend it from the bank."]),
      say("Here's your change.", ["Thanks. And could I have a receipt, please?", "I don't change.", "You're changed.", "It's a good change of weather."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I need some money to pay my bills.",
      "Can I pay by credit card?",
      "I don't have enough change for the bus.",
      "I can't afford a new phone.",
      "Could you lend me some money?",
      "I'm saving up for a holiday.",
    ]),
  },
];
