/**
 * B1, 4-dars — «Street life». Ko'cha hayoti (street performer, pedestrian
 * area, parking space …), ko'chada ishlaydigan uch kishi haqidagi dastur.
 * Grammatika: present simple va present continuous, holat fe'llari.
 * Navigate B1, 2.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_04_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🎨", "pavement artist", "ˈpeɪvmənt ˌɑːtɪst|peyvmant aatist", "ot", "Yo'lak rassomi", "A person who draws pictures on the pavement.", "A pavement artist is drawing a huge picture outside the station.", "Yo'lak rassomi stansiya oldida ulkan rasm chizyapti."),
      w("🧹", "street cleaner", "ˈstriːt ˌkliːnə|striit kliina", "ot", "Ko'cha tozalovchi", "A person who keeps the streets clean.", "The street cleaner starts work at five in the morning.", "Ko'cha tozalovchi ishini ertalab soat beshda boshlaydi."),
      w("🤹", "street performer", "ˈstriːt pəˌfɔːmə|striit pafooma", "ot", "Ko'cha artisti", "A person who sings, dances or does tricks in the street.", "The street performer was singing and playing the guitar.", "Ko'cha artisti qo'shiq aytib, gitara chalayotgan edi."),
      w("🪆", "souvenir seller", "ˌsuːvəˈnɪə ˌselə|suuvania sela", "ot", "Suvenir sotuvchi", "A person who sells small gifts to tourists.", "I bought this little camel from a souvenir seller.", "Bu kichkina tuyani suvenir sotuvchidan oldim."),
      w("🏪", "stall", "stɔːl|stool", "ot", "Rasta", "A table or small open shop in a market.", "She sells fruit at a stall in the market.", "U bozordagi rastada meva sotadi."),
      w("🛍️", "market place", "ˈmɑːkɪt pleɪs|maakit pleys", "ot", "Bozor maydoni", "An open area in a town where there is a market.", "I really like the market place in your town.", "Shahringizdagi bozor maydoni menga juda yoqadi."),
      w("🚶", "pedestrian area", "pəˈdestriən ˌeəriə|padestrian earia", "ot", "Piyodalar hududi", "A part of town where cars cannot go.", "The pedestrian area is good for shopping.", "Piyodalar hududi xarid uchun qulay."),
      w("🅿️", "parking space", "ˈpɑːkɪŋ speɪs|paaking speys", "ot", "Mashina qo'yish joyi", "A place where you can leave one car.", "It's difficult to find a parking space.", "Mashina qo'yish joyini topish qiyin."),
      w("🗽", "statue", "ˈstætʃuː|stechuu", "ot", "Haykal", "A large figure of a person or animal made of stone or metal.", "The city is famous for its statue of a lion.", "Shahar sher haykali bilan mashhur."),
      w("🗑️", "rubbish bin", "ˈrʌbɪʃ bɪn|rabish bin", "ot", "Axlat qutisi", "A container for things you don't want.", "Please put your bottle in the rubbish bin.", "Iltimos, shishangizni axlat qutisiga tashlang."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🎉", "lively", "ˈlaɪvli|layvli", "sifat", "Gavjum, jonli", "Full of life and activity.", "The nightlife is lively, with lots of cafés and music.", "Tungi hayot jonli: kafelar va musiqa ko'p."),
      w("😴", "dull", "dʌl|dal", "sifat", "Zerikarli", "Boring; not interesting.", "The town is dull in winter because nothing happens.", "Qishda shahar zerikarli, chunki hech narsa bo'lmaydi."),
      w("👨‍👩‍👧‍👦", "crowded", "ˈkraʊdɪd|kraudid", "sifat", "Odam gavjum, tiqilinch", "Full of people.", "The streets are crowded in the summer.", "Yozda ko'chalar odam bilan to'la."),
      w("🔒", "safe", "seɪf|seyf", "sifat", "Xavfsiz", "Not dangerous.", "The city centre is safe at night.", "Shahar markazi kechasi xavfsiz."),
      w("🏔️", "huge", "hjuːdʒ|hyuuj", "sifat", "Ulkan", "Very big.", "Some of his paintings are huge — over 300 square metres.", "Uning ba'zi rasmlari ulkan — 300 kvadrat metrdan katta."),
      w("🛣️", "narrow", "ˈnærəʊ|nerou", "sifat", "Tor", "Not wide.", "Big trucks can't drive down these narrow streets.", "Katta yuk mashinalari bu tor ko'chalardan o'ta olmaydi."),
      w("💩", "dirty", "ˈdɜːti|dooti", "sifat", "Iflos", "Not clean.", "The pavement is dirty because people drop food.", "Odamlar ovqat tashlagani uchun yo'lak iflos."),
      w("🚯", "drop rubbish", "ˌdrɒp ˈrʌbɪʃ|drop rabish", "ibora", "Axlat tashlamoq (yerga)", "Let rubbish fall on the ground.", "I get angry when people drop rubbish in the park.", "Odamlar parkda axlat tashlasa, jahlim chiqadi."),
      w("♻️", "recycle", "ˌriːˈsaɪkl|riisaykl", "fe'l", "Qayta ishlamoq", "Use old paper, glass or plastic again.", "These days we recycle more and more paper and glass.", "Hozir qog'oz va shishani tobora ko'proq qayta ishlaymiz."),
      w("🔧", "improve", "ɪmˈpruːv|impruuv", "fe'l", "Yaxshilamoq", "Make something better.", "The city is trying to improve public transport.", "Shahar jamoat transportini yaxshilashga harakat qilyapti."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("📍", "at the moment", "ət ðə ˈməʊmənt|at za moumant", "ibora", "Hozir, ayni paytda", "Now or around now.", "I'm living with my aunt at the moment.", "Hozir xolamnikida yashayapman."),
      w("⏱️", "right now", "ˌraɪt ˈnaʊ|rayt nau", "ibora", "Ayni shu damda", "Exactly at this time.", "She can't talk right now because she's driving.", "U ayni damda gaplasha olmaydi, chunki mashina haydayapti."),
      w("📆", "these days", "ˈðiːz ˌdeɪz|ziiz deyz", "ibora", "Hozirgi kunlarda", "In the present time, not in the past.", "More people are working from home these days.", "Hozirgi kunlarda ko'proq odam uydan ishlayapti."),
      w("📈", "more and more", "ˌmɔːr ən ˈmɔː|moor an moo", "ibora", "Tobora ko'proq", "A number that is growing all the time.", "There are more and more tourists in our city.", "Shahrimizda sayyohlar tobora ko'paymoqda."),
      w("🌟", "famous for", "ˈfeɪməs fə|feymas fo", "ibora", "…bilan mashhur", "Known by many people because of something.", "Samarkand is famous for its beautiful buildings.", "Samarqand go'zal binolari bilan mashhur."),
      w("🎡", "plenty to do", "ˌplenti tə ˈduː|plenti ta duu", "ibora", "Qiladigan ish (mashg'ulot) ko'p", "A lot of interesting activities.", "There's plenty to do here, so you won't be bored.", "Bu yerda mashg'ulot ko'p, zerikmaysiz."),
      w("🌈", "all kinds of", "ˌɔːl ˈkaɪndz əv|ool kayndz av", "ibora", "Har xil", "Many different types of.", "You can buy all kinds of spices at the market.", "Bozorda har xil ziravorlar olish mumkin."),
      w("⚠️", "a huge problem with", "ə ˌhjuːdʒ ˈprɒbləm wɪð|a hyuuj problam wiz", "ibora", "… bilan katta muammo", "Great difficulty because of something.", "We have a huge problem with traffic in the city centre.", "Shahar markazida tirbandlik bilan katta muammo bor."),
      w("🍀", "my luck is changing", "maɪ ˌlʌk ɪz ˈtʃeɪndʒɪŋ|may lak iz cheynjing", "ibora", "Omadim kulib boqyapti", "Good things are starting to happen to me.", "I've got a new job, so I think my luck is changing.", "Yangi ish topdim, menimcha, omadim kulib boqyapti."),
      w("🚨", "get in trouble", "ˌɡet ɪn ˈtrʌbl|get in trabl", "ibora", "Baloga qolmoq (gap eshitmoq)", "Have problems because you did something wrong.", "I get in trouble if I'm late for work.", "Ishga kechiksam, gap eshitaman."),
    ],
  },
];

const TEXT = `A MORNING AT THE OLD MARKET
It's seven o'clock and the old market is waking up. Farmers are putting their fruit on the stalls, and a street cleaner is collecting yesterday's rubbish. Nodira is making tea in her tiny café.
«I open at seven every day except Monday,» she says. «Local people usually come first. The tourists arrive at about ten.» Nodira knows nearly everyone here. «I love this place,» she says. «It's never dull.»
But the market is changing. The city is building a new pedestrian area next to it, so there are no parking spaces at the moment and some customers are shopping in other places. «This year I'm earning less money,» says Rustam, who sells nuts. «But I understand why they're doing it. Cars make the streets dirty and dangerous. I hope more and more people will come on foot.»`;
const read = reading(TEXT);

export const B1_04_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("What hours are you working today?", ["What hours are you working today?", "What hours do you work today?", "What hours are you walking today?", "What hours were you working today?"]),
      listen("My luck is changing.", ["My luck is changing.", "My luck has changed.", "My lock is changing.", "My life is changing."]),
      listen("The nightlife is lively.", ["The nightlife is lively.", "The nightlife is lovely.", "The night is lively.", "The nightlife was lively."]),
      listen("It's difficult to find a parking space.", ["It's difficult to find a parking space.", "It's difficult to pay for a parking space.", "It isn't difficult to find a parking space.", "It's difficult to find a parking place."]),
      listen("She works in a pedestrian area.", ["She works in a pedestrian area.", "She was working in a pedestrian area.", "She walks in a pedestrian area.", "She worked in a pedestrian area."]),
      listen("statue", ["statue", "station", "status", "stall"]),
      listen("dull", ["dull", "doll", "dark", "bull"]),
      listen("narrow", ["narrow", "arrow", "marrow", "nearly"]),
    ],
  },
  {
    title: "Compound nouns",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to make compound nouns.",
    questions: pairs([
      ["pavement|artist", "parking|space", "souvenir|seller", "pedestrian|area"],
      ["market|place", "street|cleaner", "rubbish|bin", "flower|stall"],
    ]),
  },
  {
    title: "Words for your town",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to their opposites or meanings.",
    questions: pairs([
      ["lively|dull", "safe|dangerous", "huge|tiny", "dirty|clean"],
      ["narrow|not wide", "crowded|full of people", "statue|a stone figure", "stall|a small open shop"],
    ]),
  },
  {
    title: "Three street workers",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a radio programme with Edgar, Laxman and Harry. Choose the correct answer.",
    questions: [
      hearing(track("2.3"))("What is Edgar's job?", ["He's a 3D pavement artist.", "He's a street cleaner.", "He sells newspapers.", "He works in a museum."]),
      hearing(track("2.3"))("Why does Edgar do such huge paintings?", ["He wants to change how the street looks.", "He wants to earn more money.", "He doesn't like museums.", "His boss asks him to."]),
      hearing(track("2.3"))("What does Laxman do besides selling tea?", ["He writes novels and plays.", "He teaches Hindi.", "He works in a restaurant.", "He paints pictures."]),
      hearing(track("2.3"))("Why does Laxman think his luck is changing?", ["One of his novels is selling well.", "He has a new tea stall.", "He's moving to London.", "He won a prize."]),
      hearing(track("2.3"))("How does Harry feel about the neighbourhood where he works?", ["He thinks it's lively and never dull.", "He thinks it's dangerous.", "He feels lonely there.", "He thinks it's too quiet."]),
      hearing(track("2.3"))("When does Harry get in trouble?", ["When he's chatting or drinking tea", "When he starts late", "When it rains", "When he works alone"]),
    ],
  },
  {
    title: "Which form do you hear?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the programme again. Choose the missing words.",
    questions: [
      gaps(track("2.3"), [
        ["The art ___ outside.", "happens", "is happening", "happened"],
        ["They ___ getting close to the art.", "love", "are loving", "hate"],
        ["I think my luck ___ now.", "is changing", "changes", "changed"],
        ["More and more people ___ books and newspapers in Hindi these days.", "are reading", "read", "don't read"],
        ["Every now and then, my boss ___ my work.", "checks", "is checking", "checked"],
        ["Today I ___ from 7 a.m. to 3 p.m.", "'m working", "work", "worked"],
      ]),
    ],
  },
  {
    title: "A morning at the old market",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("What is the street cleaner doing?", ["Collecting rubbish", "Drinking tea", "Selling fruit", "Parking a truck"]),
      read("When does Nodira NOT open her café?", ["On Mondays", "On Sundays", "At weekends", "In the mornings"]),
      read("Who usually comes to the café first?", ["Local people", "Tourists", "Farmers from other towns", "Builders"]),
      read("Why are there no parking spaces now?", ["The city is building a pedestrian area.", "There are too many tourists.", "The market is closed.", "The streets are too narrow."]),
      read("How does Rustam feel about the change?", ["He's earning less, but he understands it.", "He's very angry and wants to leave.", "He's happy because he's earning more.", "He doesn't know about it."]),
    ],
  },
  {
    title: "Simple or continuous?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct form.",
    questions: [
      say("Shh! The baby ___.", ["is sleeping", "sleeps", "sleep"]),
      say("The market ___ at six every morning.", ["opens", "is opening", "open"]),
      say("I ___ what you mean now.", ["understand", "am understanding", "understands"]),
      say("Look! That street performer ___ three balls in the air!", ["is throwing", "throws", "throw"]),
      say("My sister ___ in a bank, but she's on holiday this week.", ["works", "is working", "work"]),
      say("They ___ a new cinema near our house at the moment.", ["are building", "build", "builds"]),
      say("___ to buy a souvenir?", ["Do you want", "Are you wanting", "You want do"]),
      say("We ___ our food at the market — we never go to supermarkets.", ["buy", "are buying", "buys"]),
      say("Why ___ a coat? It's 30 degrees!", ["are you wearing", "do you wear", "you are wearing"]),
      say("How often ___ into the city centre?", ["do you go", "are you going", "you go"]),
    ],
  },
  {
    title: "Action or state?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Can we use this verb in the present continuous here?",
    questions: [
      say("I (love) this city.", ["No — it's a state: I love", "Yes: I'm loving"]),
      say("He (run) to the bus stop right now.", ["Yes: He's running", "No — it's a state: He runs"]),
      say("They (know) all their neighbours.", ["No — it's a state: They know", "Yes: They're knowing"]),
      say("We (wait) for a taxi at the moment.", ["Yes: We're waiting", "No — it's a state: We wait"]),
      say("She (prefer) small towns.", ["No — it's a state: She prefers", "Yes: She's preferring"]),
      say("This car (belong) to my uncle.", ["No — it's a state: It belongs", "Yes: It's belonging"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the present simple or present continuous.",
    questions: written([
      ["We ___ (sit) in Brown's Café now — come and join us!", "are sitting|'re sitting"],
      ["Tourists usually ___ (visit) the castle first.", "visit"],
      ["The city ___ (change) very quickly these days.", "is changing|'s changing"],
      ["He ___ (not / like) crowded places.", "doesn't like|does not like"],
      ["I can't come out. I ___ (do) my homework right now.", "am doing|'m doing"],
      ["A street cleaner ___ (start) work very early.", "starts"],
      ["They ___ (not / work) today because it's a holiday.", "aren't working|are not working|'re not working"],
      ["What ___ (happen) outside right now?", "is happening|'s happening"],
    ]),
  },
  {
    title: "Time expressions",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the best time expression.",
    questions: [
      say("She's talking to a customer ___.", ["at the moment", "every day", "usually"]),
      say("He ___ walks to work.", ["usually", "right now", "at the moment"]),
      say("We go to the market ___.", ["every Sunday", "right now", "at the moment"]),
      say("I'm having lunch ___. Can I call you back?", ["right now", "always", "every Sunday"]),
      say("They ___ drop rubbish in the street.", ["never", "at the moment", "right now"]),
      say("More and more people are cycling ___.", ["these days", "always", "never"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("This bag is *belonging to my sister.", "belong is a state verb: This bag belongs …"),
      mistake("Listen! Somebody *sings outside.", "Happening now → is singing."),
      mistake("She usually *start work at eight.", "she → starts."),
      mistake("What *do you doing at the moment?", "What are you doing?"),
      mistake("The town is famous *with its market.", "famous for."),
      mistake("They *doesn't like noisy streets.", "they don't."),
      mistake("We are *try to recycle more paper.", "are trying."),
      mistake("There is plenty *for do in our city.", "plenty to do."),
    ],
  },
  {
    title: "Make a question or sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What hours are you working today?",
      "How is your city changing at the moment?",
      "The market has all kinds of stalls.",
      "There is a huge problem with rubbish.",
      "What do tourists usually visit in your town?",
      "More and more people are working from home.",
    ]),
  },
  {
    title: "Talk about your town",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What's your town like?", ["It's small but lively, and there's plenty to do.", "I like it very much.", "It's liking me.", "Yes, it's a town."]),
      say("What's your town famous for?", ["Its old market and a statue of a horse.", "For ten years.", "It's a famous.", "Because it's famous."]),
      say("How is your city changing at the moment?", ["They're building a lot of new flats.", "They build flats in 1990.", "It changes never.", "It's a big city."]),
      say("Is it easy to park in the centre?", ["No, it's very difficult to find a parking space.", "No, I'm not parking.", "Yes, there's a park.", "Yes, I park right now."]),
      say("What do you do?", ["I'm a street artist.", "I'm doing my homework.", "I'm fine, thanks.", "I do, yes."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Stress the first word in compound nouns.",
    questions: phrases([
      "market place",
      "souvenir seller",
      "pavement artist",
      "parking space",
      "street performer",
      "It's difficult to find a parking space.",
      "More and more people are reading books these days.",
      "What hours are you working today?",
    ]),
  },
];
