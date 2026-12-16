/**
 * B1, 19-dars — «On the move». Transport: yo'l haqi, tirbandlik, ifloslanish
 * (fare, traffic jam, pollution, reliable, convenient …), kelajak transporti.
 * Grammatika: bashorat — will, won't, might, probably.
 * Navigate B1, 7.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_19_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🚌", "public transport", "ˌpʌblɪk ˈtrænspɔːt|pablik trenspoot", "ot", "Jamoat transporti", "Buses, trains, etc. that everyone can use.", "I use public transport to get to work.", "Ishga borish uchun jamoat transportidan foydalanaman."),
      w("🧍‍♀️", "crowded", "ˈkraʊdɪd|kraudid", "sifat", "Odam gavjum", "Full of people.", "The bus was so crowded that I couldn't sit down.", "Avtobus shunchalik gavjum ediki, o'tira olmadim."),
      w("🛣️", "main road", "ˌmeɪn ˈrəʊd|meyn roud", "ot", "Katta yo'l", "A big, important road in a town.", "There's a lot of noise from the main road.", "Katta yo'ldan ko'p shovqin keladi."),
      w("👍", "convenient", "kənˈviːniənt|kanviiniant", "sifat", "Qulay", "Easy and quick to use.", "The bus is the most convenient form of transport for me.", "Avtobus men uchun eng qulay transport turi."),
      w("⛽", "fuel", "ˈfjuːəl|fyuual", "ot", "Yoqilg'i", "Petrol, diesel, gas, etc.", "Small cars use less fuel.", "Kichik mashinalar kamroq yoqilg'i ishlatadi."),
      w("🏭", "pollution", "pəˈluːʃn|paluushn", "ot", "Ifloslanish", "Dirty air, water, etc.", "Electric buses create less pollution.", "Elektr avtobuslar havoni kamroq ifloslaydi."),
      w("💶", "fare", "feə|fea", "ot", "Yo'l haqi", "The money you pay for a journey.", "How much is the bus fare to the centre?", "Markazgacha avtobus yo'l haqi qancha?"),
      w("🎫", "bus pass", "ˈbʌs pɑːs|bas paas", "ot", "Avtobus abonementi", "A ticket that gives you many bus journeys.", "I buy a bus pass once a month.", "Men oyiga bir marta avtobus abonementi olaman."),
      w("🚗", "traffic jam", "ˈtræfɪk dʒæm|trefik jem", "ot", "Tirbandlik", "A long line of cars that can't move.", "We were in a traffic jam for an hour.", "Biz bir soat tirbandlikda qoldik."),
      w("⏱️", "reliable", "rɪˈlaɪəbl|rilayabl", "sifat", "Ishonchli", "Always working well; that you can trust.", "The trains are very reliable — they usually leave on time.", "Poyezdlar juda ishonchli — odatda vaqtida jo'naydi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📅", "in advance", "ˌɪn ədˈvɑːns|in advaans", "ibora", "Oldindan", "Before a particular time.", "Train fares are much cheaper if you book in advance.", "Oldindan band qilsangiz, poyezd ancha arzon tushadi."),
      w("🚴", "cycle lane", "ˈsaɪkl leɪn|saykl leyn", "ot", "Velosiped yo'lagi", "A part of the road for bicycles.", "There's a cycle lane on every big street.", "Har bir katta ko'chada velosiped yo'lagi bor."),
      w("🛤️", "motorway", "ˈməʊtəweɪ|moutawey", "ot", "Avtomagistral", "A wide road for fast traffic.", "There was an accident on the motorway.", "Avtomagistralda avariya bo'ldi."),
      w("🅿️", "parking space", "ˈpɑːkɪŋ speɪs|paaking speys", "ot", "Mashina qo'yish joyi", "A place where you can leave your car.", "It's hard to find a parking space in the centre.", "Markazda mashina qo'yishga joy topish qiyin."),
      w("💺", "seat", "siːt|siit", "ot", "O'rindiq", "A place where you sit.", "You often can't get a seat in the morning.", "Ertalab ko'pincha o'rindiq topib bo'lmaydi."),
      w("🌿", "green", "ɡriːn|griin", "sifat", "Ekologik toza", "Good for the environment.", "Cycling is a very green way to travel.", "Velosipedda yurish juda ekologik usul."),
      w("🛢️", "petrol", "ˈpetrəl|petral", "ot", "Benzin", "A liquid that cars use as fuel.", "Does your car run on petrol?", "Mashinangiz benzinda yuradimi?"),
      w("🚄", "high-speed", "ˌhaɪ ˈspiːd|hay spiid", "sifat", "Tezyurar", "Moving very fast.", "The high-speed train to Samarkand is called Afrosiyob.", "Samarqandga boradigan tezyurar poyezd Afrosiyob deb ataladi."),
      w("🚆", "track", "træk|trek", "ot", "Temir yo'l izi", "The metal lines that a train runs on.", "A tree has fallen on the track.", "Temir yo'lga daraxt qulagan."),
      w("🛞", "wheel", "wiːl|wiil", "ot", "G'ildirak", "A round thing that turns under a car, bike or train.", "My suitcase has lost a wheel!", "Jomadonimning g'ildiragi chiqib ketdi!"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🔮", "predict", "prɪˈdɪkt|pridikt", "fe'l", "Bashorat qilmoq", "Say what will happen in the future.", "It's hard to predict the future.", "Kelajakni bashorat qilish qiyin."),
      w("➕", "advantage", "ədˈvɑːntɪdʒ|advaantij", "ot", "Afzallik", "A good thing about something.", "Speed is the main advantage of flying.", "Tezlik — uchishning asosiy afzalligi."),
      w("➖", "disadvantage", "ˌdɪsədˈvɑːntɪdʒ|disadvaantij", "ot", "Kamchilik", "A bad thing about something.", "The big disadvantage is the cost.", "Katta kamchiligi — narxi."),
      w("🔁", "replace", "rɪˈpleɪs|ripleys", "fe'l", "O'rnini bosmoq", "Take the place of something.", "Electric cars might replace petrol cars.", "Elektromobillar benzinli mashinalar o'rnini bosishi mumkin."),
      w("🎈", "float", "fləʊt|flout", "fe'l", "Suzib (muallaq) turmoq", "Stay in the air or on water.", "These trains float above the track.", "Bu poyezdlar iz ustida muallaq turadi."),
      w("🌤️", "in the future", "ɪn ðə ˈfjuːtʃə|in za fyuucha", "ibora", "Kelajakda", "At a time after now.", "Cars won't need drivers in the future.", "Kelajakda mashinalarga haydovchi kerak bo'lmaydi."),
      w("🤷", "probably", "ˈprɒbəbli|probabli", "ravish", "Ehtimol, balki", "Almost certainly.", "We'll probably be late.", "Biz ehtimol kechikamiz."),
      w("💯", "definitely", "ˈdefɪnətli|definatli", "ravish", "Albatta, aniq", "Certainly; without doubt.", "I'll definitely come to your party.", "Bazmingga albatta boraman."),
      w("🧑‍✈️", "pilot", "ˈpaɪlət|paylat", "ot", "Uchuvchi", "A person who flies a plane.", "Will planes fly without a pilot one day?", "Bir kun kelib samolyotlar uchuvchisiz uchadimi?"),
      w("🚕", "get stuck", "ˌɡet ˈstʌk|get stak", "ibora", "Tiqilib qolmoq", "Not be able to move.", "Leave early or you'll get stuck in traffic.", "Erta chiq, bo'lmasa tirbandlikda qolib ketasan."),
    ],
  },
];

const TAXI = `A TAXI IN THE SKY?
Imagine this: it's 8 a.m. and the main road is full of cars. You open an app, walk to the roof of your office and get into a small electric aircraft. Seven minutes later you're at the airport.
Flying taxis sound like science fiction, but several companies have already tested them. Their engineers predict that the first passengers will pay high fares, probably more than for a normal taxi. Later, when more people use them, the price might go down.
Flying taxis have clear advantages. They don't burn fuel, so they create less pollution, and they never get stuck in traffic jams. But there are problems too. They can't carry more than four people, and they can't fly in very bad weather. Some people also worry about noise over their homes.
So will they replace buses and trains? Most experts say no. «Flying taxis won't change every journey,» says transport planner Nilufar Azimova, «but they might save lives. A doctor will be able to reach a mountain village in minutes.»`;
const read = reading(TAXI);

const tf = trueFalse(`Hi Sam,
My train gets in at 6.15, but it might be a bit late — there are problems on the line. Don't come to the station. You won't find a parking space at that time! I'll take the number 12 bus. It's really convenient because it stops outside your building. I'll probably be there at about seven. I haven't eaten, so I'll definitely be hungry!
See you soon, Malika`);

export const B1_19_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("We'll probably be late.", ["We'll probably be late.", "We were probably late.", "We probably won't be late.", "Will we be late?"]),
      listen("It won't be expensive.", ["It won't be expensive.", "It will be expensive.", "I want it to be expensive.", "It wasn't expensive."]),
      listen("She might take a taxi.", ["She might take a taxi.", "She might not take a taxi.", "She must take a taxi.", "She'll take my taxi."]),
      listen("How much is the bus fare?", ["How much is the bus fare?", "How much is the bus pass?", "How far is the bus?", "How much was the bus fare?"]),
      listen("They'll get stuck in traffic.", ["They'll get stuck in traffic.", "They got stuck in traffic.", "They get stuck in traffic.", "They'll get back in traffic."]),
      listen("reliable", ["reliable", "available", "relative", "reliant"]),
      listen("crowded", ["crowded", "cloudy", "crowd", "clouds"]),
      listen("fare", ["fare", "far", "fear", "fire"]),
    ],
  },
  {
    title: "Transport words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the meanings.",
    questions: pairs([
      ["fare|the price of a journey", "crowded|full of people", "pollution|dirty air", "traffic jam|cars that can't move"],
      ["convenient|easy to use", "reliable|that you can trust", "in advance|before you travel", "fuel|petrol or diesel"],
    ]),
  },
  {
    title: "Complete the sentence",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("I never drive to the centre because I can't find a ___.", ["parking space", "bus pass", "motorway", "track"]),
      say("The 8 o'clock bus always comes at 8 o'clock. It's very ___.", ["reliable", "crowded", "green", "foreign"]),
      say("The new electric buses are ___ — they create less pollution.", ["greener", "busier", "dirtier", "later"]),
      say("If you travel every day, a ___ is cheaper than single tickets.", ["bus pass", "cycle lane", "wheel", "seat"]),
      say("I ride my bike in the ___, so I feel safe.", ["cycle lane", "motorway", "railway", "traffic jam"]),
      say("One ___ of trains is that you can work on the journey.", ["advantage", "disadvantage", "pollution", "seat"]),
    ],
  },
  {
    title: "How do you travel?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Kazimierz, Elise and Aldo. Choose the correct answer.",
    questions: [
      hearing(track("7.1"))("How does Kazimierz prefer to travel?", ["By bus", "By car", "By bike", "By train"]),
      hearing(track("7.1"))("When does Kazimierz use his car?", ["For the supermarket and friends out of town", "Every day for work", "Only at night", "Never"]),
      hearing(track("7.1"))("Why doesn't Elise take the bus?", ["The journey is much slower.", "It's more expensive.", "It's never comfortable.", "It doesn't go to her city."]),
      hearing(track("7.1"))("When are train tickets cheaper?", ["If you book in advance", "At the weekend", "If you travel at night", "If you buy them on the train"]),
      hearing(track("7.1"))("What does Elise dislike about trains?", ["They're sometimes too crowded.", "They're always late.", "They're dirty.", "They're noisy."]),
      hearing(track("7.1"))("Why does Aldo cycle in quieter streets?", ["They're safer and cleaner.", "They're shorter.", "They have cycle lanes.", "His friends live there."]),
    ],
  },
  {
    title: "Missing words",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("7.1"), [
        ["I use ___ whenever possible.", "public transport", "my bike", "a taxi"],
        ["The bus is the most ___ form of transport for me.", "convenient", "comfortable", "expensive"],
        ["They use less fuel and create less ___.", "pollution", "noise", "traffic"],
        ["There are often bad ___ on the motorway.", "traffic jams", "accidents", "drivers"],
        ["The trains are ___ – they usually leave on time.", "reliable", "available", "regular"],
        ["It's really hard to find ___ in the city centre.", "parking spaces", "a seat", "a bus stop"],
        ["The main roads have special ___.", "cycle lanes", "bus lanes", "traffic lights"],
      ]),
    ],
  },
  {
    title: "Five predictions",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear five sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-7.1"), [
        ["People ___ public transport more.", "will use", "might use", "use"],
        ["Public transport ___ more crowded soon.", "might be", "will be", "won't be"],
        ["Driving ___ dangerous one day.", "won't be", "might not be", "will be"],
        ["Workers ___ to offices in the future.", "might not travel", "won't travel", "will travel"],
        ["___ without pilots soon?", "Will planes fly", "Do planes fly", "Did planes fly"],
      ]),
    ],
  },
  {
    title: "A taxi in the sky?",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What do engineers say about the first flights?", ["They won't be cheap.", "They'll be free.", "They'll be dangerous.", "They'll be in the mountains."]),
      read("Why are flying taxis green?", ["They're electric.", "They're small.", "They fly slowly.", "They carry many people."]),
      read("What is one problem with them?", ["They can't fly in terrible weather.", "They need long roads.", "They use a lot of petrol.", "They get stuck in traffic."]),
      read("What do most experts think?", ["Buses and trains won't disappear.", "Everyone will fly to work.", "Flying taxis will never exist.", "Cars will disappear soon."]),
      read("What example does Nilufar Azimova give?", ["Doctors travelling to remote places", "Tourists visiting villages", "People going to the airport", "Children going to school"]),
    ],
  },
  {
    title: "Malika's message",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the message. True or false?",
    questions: [
      tf("Malika is sure that her train will be late.", false, "It might be late."),
      tf("She wants Sam to drive to the station.", false, "She says: don't come."),
      tf("The bus stop is near Sam's home.", true),
      tf("She thinks she'll arrive at around seven.", true),
      tf("She has already had dinner.", false, "She hasn't eaten."),
    ],
  },
  {
    title: "will, won't or might?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Don't worry. I've booked seats, so we ___ have to stand.", ["won't", "will", "might", "don't"]),
      say("I haven't decided yet. I ___ take a taxi.", ["might", "will definitely", "won't", "am"]),
      say("She'll probably ___ the exam.", ["pass", "to pass", "passing", "passes"]),
      say("He's in a traffic jam, so he ___ late.", ["'ll probably be", "probably is be", "might to be", "will probably being"]),
      say("They ___ win. They're a terrible team!", ["probably won't", "won't to", "definitely will", "might to"]),
      say("I don't think it ___ tomorrow.", ["will rain", "raining", "might raining", "to rain"]),
      say("___ people live on Mars one day?", ["Will", "Do", "Are", "Have"]),
      say("Take some money. The fare ___ more than two euros — I'm not sure.", ["might be", "won't be", "is being", "might is"]),
    ],
  },
  {
    title: "Write the prediction",
    skill: "Grammar",
    kind: "type",
    instructions: "Write will, won't or might (not) and the verb.",
    questions: written([
      ["I'm sure you ___ (love) this city.", "will love|'ll love"],
      ["I'm not sure, but we ___ (go) by train.", "might go"],
      ["Book early or you ___ (not / get) a ticket. It's certain!", "won't get|will not get"],
      ["I'm certain that people ___ (drive) electric cars in 2050.", "will drive"],
      ["Perhaps she isn't hungry. She ___ (not / want) dinner.", "might not want"],
      ["I hope the bus ___ (come) soon.", "will come"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Trains will *to be faster in the future.", "will + infinitive without to."),
      mistake("She *mights come to the party.", "might never changes."),
      mistake("He will probably *passes his driving test.", "will + pass."),
      mistake("We *don't will need cars in fifty years.", "We won't need."),
      mistake("You should book your ticket *on advance.", "in advance."),
      mistake("How much is the bus *fair to the airport?", "bus fare."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Cars probably will not need drivers.",
      "It might rain this afternoon.",
      "I do not think they will win.",
      "Will planes fly without pilots soon?",
      "Train fares are cheaper if you book in advance.",
      "Public transport gets very crowded in the morning.",
    ]),
  },
  {
    title: "Travel talk",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("How do you usually get to work?", ["By bus. It's the most convenient way.", "I get work.", "It's a main road.", "Yes, I usually do."]),
      say("Will you be home for dinner?", ["I might be late. There's a lot of traffic.", "Yes, I might to.", "I was at home.", "Dinner will be yesterday."]),
      say("Do you think people will go on holiday to space?", ["Perhaps, but it'll be very expensive.", "Yes, they went.", "No, I don't go.", "Space is big holiday."]),
      say("Why don't you drive to the centre?", ["It's impossible to find a parking space.", "Because I have a car.", "I'll drive you yesterday.", "The centre is in the middle."]),
      say("What's the main disadvantage of the train?", ["The fares are quite high.", "It's fast and comfortable.", "It's a train.", "I have an advantage."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'll probably be late.",
      "It might be more crowded soon.",
      "I don't think they'll win.",
      "The trains are very reliable.",
      "Will planes fly without pilots soon?",
      "We got stuck in a traffic jam.",
    ]),
  },
];
