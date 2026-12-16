/**
 * B1, 15-dars — «Living with less». Keraksiz narsalardan qutulish, sabab va
 * natija bog'lovchilari (as, since, therefore, as a result), -ment/-ion/-er,
 * -ful/-able/-al qo'shimchalari, bilmagan so'zni tushuntirish, tovarni qaytarish.
 * Navigate B1, 5.3–5.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_15_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🗑️", "get rid of", "ˌɡet ˈrɪd əv|get rid av", "ibora", "…dan qutulmoq", "Throw away, sell or give away something you don't want.", "We need to get rid of some furniture.", "Ba'zi mebellardan qutulishimiz kerak."),
      w("🎁", "give away", "ˌɡɪv əˈweɪ|giv awey", "fe'l", "Tekinga berib yubormoq", "Give something to somebody for free.", "I'm going to give away my old clothes.", "Eski kiyimlarimni birovlarga berib yubormoqchiman."),
      w("🚮", "throw away", "ˌθrəʊ əˈweɪ|srou awey", "fe'l", "Tashlab yubormoq", "Put something in the rubbish.", "Don't throw away that bag — I need it.", "U sumkani tashlab yuborma — menga kerak."),
      w("📦", "take up space", "ˌteɪk ʌp ˈspeɪs|teyk ap speys", "ibora", "Joy egallamoq", "Use or fill a place.", "Books take up space, so I use an e-reader.", "Kitoblar joy egallaydi, shuning uchun elektron kitob o'qiyman."),
      w("🧺", "stuff", "stʌf|staf", "ot", "Narsalar, buyumlar", "Things (informal, uncountable).", "I've got too much stuff in my room.", "Xonamda narsalar haddan tashqari ko'p."),
      w("📚", "collection", "kəˈlekʃn|kalekshn", "ot", "To'plam, kolleksiya", "A group of things that somebody has collected.", "He has a huge book collection.", "Uning ulkan kitob to'plami bor."),
      w("⚖️", "decision", "dɪˈsɪʒn|disijn", "ot", "Qaror", "A choice you make after thinking.", "It was a difficult decision.", "Bu qiyin qaror edi."),
      w("🍳", "equipment", "ɪˈkwɪpmənt|ikwipmant", "ot", "Jihozlar, anjomlar", "Things you need for an activity.", "We sold some of our kitchen equipment.", "Oshxona jihozlarimizning bir qismini sotdik."),
      w("😣", "stressful", "ˈstresfl|stresfl", "sifat", "Asabiylashtiradigan", "Making you feel worried and tired.", "Having too many things can be stressful.", "Narsalar ko'p bo'lishi asabga tegishi mumkin."),
      w("😊", "enjoyable", "ɪnˈdʒɔɪəbl|injoyabl", "sifat", "Yoqimli, maroqli", "Giving pleasure.", "We had a very enjoyable evening.", "Kechamiz juda maroqli o'tdi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("👔", "suitable", "ˈsuːtəbl|suutabl", "sifat", "Mos, munosib", "Right for a person or situation.", "That bag isn't suitable for work.", "U sumka ishga mos emas."),
      w("❗", "essential", "ɪˈsenʃl|isenshl", "sifat", "Juda zarur", "Very important and necessary.", "It's essential to save some money.", "Biroz pul jamg'arish juda zarur."),
      w("🕶️", "fashionable", "ˈfæʃnəbl|feshnabl", "sifat", "Modaga mos, urfdagi", "Popular at the moment.", "Her jacket is quite fashionable.", "Uning kurtkasi ancha zamonaviy."),
      w("😞", "disappointment", "ˌdɪsəˈpɔɪntmənt|disapoyntmant", "ot", "Hafsalasi pir bo'lish, umidsizlik", "The feeling when something isn't as good as you hoped.", "The film was a big disappointment.", "Film hafsalamizni pir qildi."),
      w("🔍", "in good condition", "ɪn ˌɡʊd kənˈdɪʃn|in gud kandishn", "ibora", "Yaxshi holatda", "Not broken or damaged.", "The bike is old but in good condition.", "Velosiped eski, lekin yaxshi holatda."),
      w("🛍️", "buyer", "ˈbaɪə|baya", "ot", "Xaridor", "A person who buys something.", "I'm sure we'll find a buyer for it.", "Ishonchim komil, unga xaridor topamiz."),
      w("💻", "digital", "ˈdɪdʒɪtl|dijitl", "sifat", "Raqamli", "Using computer technology.", "Digital technology has changed our lives.", "Raqamli texnologiya hayotimizni o'zgartirdi."),
      w("➡️", "therefore", "ˈðeəfɔː|zeafoo", "ravish", "Shuning uchun, demak", "For that reason (formal).", "My flat is tiny. Therefore, I can't keep everything.", "Kvartiram juda kichik. Shuning uchun hamma narsani saqlay olmayman."),
      w("🎯", "as a result", "ˌæz ə rɪˈzʌlt|ez a rizalt", "ibora", "Natijada", "Because of that.", "I stopped shopping. As a result, I saved a lot of money.", "Xarid qilishni to'xtatdim. Natijada ko'p pul tejadim."),
      w("❓", "since", "sɪns|sins", "predlog", "Chunki, …gani uchun", "Because (it gives the reason).", "I love my things more, since there aren't many of them.", "Buyumlarimni ko'proq qadrlayman, chunki ular ko'p emas."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🕯️", "candle", "ˈkændl|kendl", "ot", "Sham", "A stick that you burn to give light.", "Light a candle — there's no electricity.", "Sham yoq — elektr yo'q."),
      w("🔥", "matches", "ˈmætʃɪz|mechiz", "ot", "Gugurt", "Small sticks that you use to make fire.", "Have you got any matches for the candles?", "Shamlarni yoqishga gugurting bormi?"),
      w("💡", "light bulb", "ˈlaɪt bʌlb|layt balb", "ot", "Lampochka", "The glass part of a lamp that gives light.", "We need a new light bulb in the kitchen.", "Oshxonaga yangi lampochka kerak."),
      w("🎧", "headphones", "ˈhedfəʊnz|hedfounz", "ot", "Quloqchin (naushnik)", "Things you wear on your ears to listen to music.", "I can't hear you — I'm wearing headphones.", "Seni eshitmayapman — quloqchin taqqanman."),
      w("🦟", "mosquito", "məˈskiːtəʊ|maskiitou", "ot", "Chivin", "A small flying insect that bites people.", "There's a mosquito in my bedroom!", "Yotoqxonamda chivin bor!"),
      w("🔌", "plug", "plʌɡ|plag", "ot", "Vilka, shtepsel", "You put it into the wall to get electricity.", "This plug doesn't fit the wall in England.", "Bu vilka Angliyadagi rozetkaga tushmaydi."),
      w("💬", "What's it called", "ˌwɒts ɪt ˈkɔːld|wots it koold", "ibora", "Buni nima deyishadi", "You say it when you don't know a name.", "What's it called in English?", "Inglizchada buni nima deyishadi?"),
      w("🛒", "order", "ˈɔːdə|ooda", "fe'l", "Buyurtma qilmoq", "Ask a shop to send you something.", "I want to order a running watch online.", "Internetdan sport soati buyurtma qilmoqchiman."),
      w("📮", "return", "rɪˈtɜːn|ritoon", "fe'l", "Qaytarmoq", "Send or take something back.", "I'd like to return this wallet, please.", "Mana bu hamyonni qaytarmoqchiman."),
      w("💷", "refund", "ˈriːfʌnd|riifand", "ot", "Qaytarilgan pul", "Money you get back when you return something.", "Can I get a refund, please?", "Pulimni qaytarib olsam bo'ladimi?"),
    ],
  },
];

const LESS = `ONE BOX A WEEK
When Otabek and his wife moved to a smaller flat, they had sixty boxes of stuff. There wasn't enough space for everything, so most of the boxes stayed closed in the hall. «We walked past them every day,» says Otabek, «and we never opened them, since we didn't need anything inside!»
So they made a rule: one box every week. They opened it together and made three groups: keep, give away and sell. Some decisions were easy. Others were more difficult, as a lot of the things were presents from their families.
It took more than a year. As a result, they now have an empty hall, and about 900 dollars in the bank. Old toys went to a children's hospital, and the local library was happy to take 200 books.
«We still buy things,» says his wife, «but we always wait for three days first. Usually we forget about them. Therefore, I know that we didn't really need them!»`;
const read = reading(LESS);

const MAIL = reading(`Dear Sir/Madam,
Re: order number 5172KB
I recently ordered a pair of blue headphones from your online store. They arrived yesterday, but I'm afraid they are completely different from the photo on the website. They are green, and they are much bigger. Also, one side doesn't work.
I am going to return them this week. Could you please send me the correct headphones as soon as possible? If you don't have them any more, I would like a refund.
Yours faithfully,
Kamila Saidova`);

export const B1_15_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("Let's get rid of it.", ["Let's get rid of it.", "Let's get a lot of it.", "Let's get ready for it.", "Let's read all of it."]),
      listen("It takes up too much space.", ["It takes up too much space.", "It takes too much time.", "It takes up two spaces.", "It took up too much space."]),
      listen("I've forgotten the word.", ["I've forgotten the word.", "I forget the word.", "I haven't forgotten the word.", "I've forgotten the world."]),
      listen("You use it to record things.", ["You use it to record things.", "You used to record things.", "You use it for old things.", "You use it to repeat things."]),
      listen("I'd like to return this watch.", ["I'd like to return this watch.", "I'd like to turn this watch.", "I like returning this watch.", "I'd like to return to the watch."]),
      listen("suitable", ["suitable", "suitcase", "sweetable", "stable"]),
      listen("candle", ["candle", "camel", "handle", "cancel"]),
      listen("decision", ["decision", "decide", "division", "delicious"]),
    ],
  },
  {
    title: "One box a week",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("Why did most of the boxes stay in the hall?", ["The new flat was too small.", "They were too heavy.", "They belonged to friends.", "The hall was beautiful."]),
      read("Why didn't they open the boxes at first?", ["They didn't need the things inside.", "They lost the key.", "They were too busy.", "They were afraid."]),
      read("Why were some decisions difficult?", ["Many things were presents.", "The things were expensive.", "They couldn't agree.", "The things were brand new."]),
      read("What happened to the books?", ["They gave them to a library.", "They sold them.", "They kept them all.", "They threw them away."]),
      read("What do they do before they buy something now?", ["They wait for three days.", "They ask their family.", "They open a box.", "They compare prices."]),
    ],
  },
  {
    title: "Keep it or get rid of it?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a couple talking about three objects. Choose the correct answer.",
    questions: [
      hearing(track("5.4"))("Why does she want to get rid of the knife?", ["It takes up a lot of space in the drawer.", "It's broken.", "It's dangerous.", "It's very old."]),
      hearing(track("5.4"))("What do they decide about the knife?", ["They keep it.", "They sell it.", "They give it to a friend.", "They throw it away."]),
      hearing(track("5.4"))("Who gave them the bag?", ["His mother", "Her sister", "A friend", "His boss"]),
      hearing(track("5.4"))("What are they going to do with the bag?", ["Give it to somebody", "Keep it", "Put it in the rubbish", "Use it for work"]),
      hearing(track("5.4"))("Why don't they need the e-book reader?", ["They've got a newer one.", "It doesn't work.", "They don't like reading.", "It's too expensive."]),
      hearing(track("5.4"))("What are they going to do with the e-book reader?", ["Sell it online", "Keep it", "Give it to his mother", "Repair it"]),
    ],
  },
  {
    title: "What did they say?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("5.4"), [
        ["It takes up so much space in the drawer, and it's not very ___.", "useful", "beautiful", "careful"],
        ["Not very useful? It's ___!", "essential", "special", "suitable"],
        ["It isn't ___ for work.", "suitable", "comfortable", "available"],
        ["Keep it. It's quite ___, you know.", "fashionable", "valuable", "enjoyable"],
        ["But it'll be a ___ to her if we throw it away.", "disappointment", "decision", "problem"],
        ["But it's in very good ___.", "condition", "collection", "position"],
        ["I'm sure we'll get a ___ for it.", "buyer", "refund", "seller"],
      ]),
    ],
  },
  {
    title: "Reason or result?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct linker.",
    questions: [
      say("I sold my car ___ I live near my office now.", ["because", "so", "therefore", "as a result"]),
      say("The sofa was too big, ___ we gave it to my cousin.", ["so", "since", "because", "as"]),
      say("He spent all his money on clothes. ___, he couldn't pay his rent.", ["As a result", "Since", "Because", "As"]),
      say("We paid in cash ___ they didn't accept cards.", ["since", "therefore", "so", "as a result"]),
      say("My flat is tiny. ___, I don't buy much furniture.", ["For this reason", "Because", "As", "Since"]),
      say("She didn't buy the dishwasher, ___ her kitchen was too small.", ["as", "so", "therefore", "for this reason"]),
      say("The phone was broken. ___, I returned it to the shop.", ["Therefore", "Since", "Because", "As"]),
    ],
  },
  {
    title: "Noun or adjective?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match each word to a word from the same family.",
    questions: pairs([
      ["decide|decision", "possess|possession", "equip|equipment", "compute|computer"],
      ["stress|stressful", "comfort|comfortable", "digit|digital", "fashion|fashionable"],
    ]),
  },
  {
    title: "Build the word",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the correct form of the word in brackets.",
    questions: written([
      ["Moving house is very ___ (stress).", "stressful"],
      ["I need to make a ___ (decide) today.", "decision"],
      ["These shoes aren't ___ (suit) for the mountains.", "suitable"],
      ["The meal was a ___ (disappoint). It was cold!", "disappointment"],
      ["The gym has got a lot of new ___ (equip).", "equipment"],
      ["We found a ___ (buy) for our old car.", "buyer"],
      ["Thanks for a very ___ (enjoy) evening!", "enjoyable"],
      ["Could you give me some ___ (inform) about the course?", "information"],
    ]),
  },
  {
    title: "In the shop",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three conversations in shops. Choose the correct answer.",
    questions: [
      hearing(track("5.5"))("What does the first customer want?", ["A voice recorder", "A mobile phone", "A camera", "A radio"]),
      hearing(track("5.5"))("Why does the first customer need it?", ["To record lessons", "To call home", "To record music", "To interview people"]),
      hearing(track("5.5"))("Does the first shop sell it?", ["No, the customer should try another shop.", "Yes, it's next to the phones.", "Yes, but it's expensive.", "No, nobody sells them now."]),
      hearing(track("5.5"))("What does the second customer want?", ["Candles", "Matches", "A light bulb", "A torch"]),
      hearing(track("5.5"))("Where are they?", ["On the left, next to the matches", "On the right, near the door", "In another shop", "Behind the assistant"]),
      hearing(track("5.5"))("What is the third customer's problem?", ["Mosquitoes", "No electricity", "A cold apartment", "Noisy neighbours"]),
    ],
  },
  {
    title: "Explaining words",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear nine sentences. Choose the correct ending.",
    questions: [
      gaps(track("5.6"), [
        ["You use it to ___.", "record things", "cut things", "carry things"],
        ["It looks like a ___.", "mobile phone", "computer", "camera"],
        ["Exactly! That's what ___!", "I'm looking for", "I mean", "I want"],
        ["I've forgotten ___.", "the word in English", "the name", "my dictionary"],
        ["What's it ___?", "called", "for", "like"],
        ["It's long and thin, like ___.", "a stick", "a pen", "a finger"],
        ["I don't ___.", "know the word in English", "remember the name", "speak English"],
        ["It's a thing which you put ___.", "into the wall", "on the table", "in your ear"],
        ["Do you know what ___?", "I mean", "it is", "I want"],
      ]),
    ],
  },
  {
    title: "What is it?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Read the description. Which object is it?",
    questions: [
      say("You wear them on your ears to listen to music.", ["headphones", "matches", "candles", "gloves"]),
      say("It's made of glass and it gives light when you turn it on.", ["a light bulb", "a candle", "a match", "a plug"]),
      say("They're small wooden sticks. You use them to make fire.", ["matches", "candles", "pencils", "plugs"]),
      say("It's a thing which you use to cut bread or vegetables.", ["a knife", "a spoon", "a drawer", "a plate"]),
      say("It's a piece of paper. You need it when you want to return something.", ["a receipt", "a note", "a ticket", "a letter"]),
    ],
  },
  {
    title: "Returning a product",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the email. Choose the correct answer.",
    questions: [
      MAIL("What did Kamila order?", ["Blue headphones", "Green headphones", "A phone", "A photo"]),
      MAIL("How many problems does she describe?", ["Three", "One", "Two", "Four"]),
      MAIL("What does she want first of all?", ["The correct headphones", "Her money back", "A new photo", "A phone call"]),
      MAIL("When does she want a refund?", ["If the shop doesn't have the right headphones", "If the headphones are late", "Immediately", "Never"]),
      MAIL("Which word describes the email?", ["formal", "friendly and funny", "informal", "angry and rude"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I want to get rid *off these old chairs.", "get rid of."),
      mistake("It looks *as a mobile phone.", "It looks like + noun."),
      mistake("You use it *for cut vegetables.", "use it to + infinitive."),
      mistake("How is this *call in English?", "called."),
      mistake("It's a thing *who you put into the wall.", "a thing which / that."),
      mistake("It's a very *comfort chair.", "comfortable (adjective)."),
      mistake("I'm *disappointment with the watch.", "I'm disappointed."),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Tap the stressed syllable.",
    questions: stress([
      ["de|ci|sion", 1],
      ["e|quip|ment", 1],
      ["suit|a|ble", 0],
      ["e|ssen|tial", 1],
      ["en|joy|a|ble", 1],
      ["di|sa|ppoint|ment", 2],
      ["in|for|ma|tion", 2],
      ["di|gi|tal", 0],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I have forgotten the word in English.",
      "You use it to cut vegetables.",
      "It is long and thin like a stick.",
      "Could you please send me the correct size?",
      "I would like to return the watch.",
      "We got rid of most of our books.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "What's it called in English?",
      "It looks like a mobile phone.",
      "You use it to record things.",
      "Do you know what I mean?",
      "That's what I'm looking for!",
      "I'd like to return this and get a refund.",
    ]),
  },
];
