/**
 * B1, 6-dars — «City life and directions». «on» bilan iboralar (on time, on the
 * way …), shahar hayoti, yo'l so'rash va ko'rsatish, SMS qisqartmalari,
 * tushirib qoldirilgan so'zlar.
 * Navigate B1, 2.3–2.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_06_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("⏰", "on time", "ɒn ˈtaɪm|on taym", "ibora", "O'z vaqtida", "Not late.", "Nobody's ever on time for anything.", "Hech kim hech narsaga o'z vaqtida kelmaydi."),
      w("🚶‍♀️", "on the way", "ɒn ðə ˈweɪ|on za wey", "ibora", "Yo'lda (ketayotib)", "While you are going somewhere.", "I was on the way to the city centre.", "Men shahar markaziga ketayotgan edim."),
      w("💼", "on business", "ɒn ˈbɪznəs|on biznas", "ibora", "Ish yuzasidan", "For work, not for fun.", "Many people come here on business.", "Bu yerga ko'pchilik ish yuzasidan keladi."),
      w("🏖️", "on holiday", "ɒn ˈhɒlədeɪ|on holadey", "ibora", "Ta'tilda", "Having a break from work, often in another place.", "We're going on holiday to the mountains.", "Biz ta'tilga toqqa ketyapmiz."),
      w("🌐", "on the internet", "ɒn ði ˈɪntənet|on zi intanet", "ibora", "Internetda", "Online.", "You can look it up on the internet.", "Buni internetdan qarab olsangiz bo'ladi."),
      w("🚌", "on public transport", "ɒn ˌpʌblɪk ˈtrænspɔːt|on pablik trenspoot", "ibora", "Jamoat transportida", "By bus, train, tram, etc.", "Can you get to work on public transport?", "Ishga jamoat transportida bora olasizmi?"),
      w("📺", "on TV", "ɒn ˌtiː ˈviː|on tii vii", "ibora", "Televizorda", "Shown on television.", "Do you prefer watching films on TV or at the cinema?", "Filmni televizorda ko'rishni yoqtirasizmi yoki kinoteatrdami?"),
      w("⬅️", "on the left", "ɒn ðə ˈleft|on za left", "ibora", "Chap tomonda", "At the left side.", "You'll see the shopping centre on the left.", "Chap tomonda savdo markazini ko'rasiz."),
      w("🌀", "get lost", "ˌɡet ˈlɒst|get lost", "ibora", "Adashib qolmoq", "Not know where you are.", "I always get lost in this city because it's like a maze.", "Bu shaharda doim adashib qolaman, u labirintga o'xshaydi."),
      w("🚗", "traffic jam", "ˈtræfɪk dʒæm|trefik jem", "ot", "Tirbandlik", "A long line of cars that can't move.", "We sat in a traffic jam for an hour.", "Biz bir soat tirbandlikda turdik."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🏃", "fast lane", "ˈfɑːst leɪn|faast leyn", "ot", "Tezyurar yo'lak", "A part of a road for people or cars that go quickly.", "People in the fast lane can't stop to take photos.", "Tezyurar yo'lakdagilar suratga olish uchun to'xtay olmaydi."),
      w("💸", "fine", "faɪn|fayn", "fe'l", "Jarima solmoq", "Make someone pay money because they broke a rule.", "Police officers fine people who break the rules.", "Politsiya qoidani buzganlarga jarima soladi."),
      w("🚧", "block", "blɒk|blok", "fe'l", "To'sib qo'ymoq", "Stop somebody from moving past.", "Please don't block the door.", "Iltimos, eshikni to'smang."),
      w("💡", "solution", "səˈluːʃn|saluushn", "ot", "Yechim", "An answer to a problem.", "One solution to the problem is a new metro line.", "Muammoning bir yechimi — yangi metro yo'li."),
      w("🛍️", "shopper", "ˈʃɒpə|shopa", "ot", "Xaridor", "A person who is buying things in shops.", "Every shopper gets a free bag today.", "Bugun har bir xaridorga bepul sumka beriladi."),
      w("📹", "CCTV camera", "ˌsiː siː tiː ˈviː ˌkæmərə|sii sii tii vii kemara", "ot", "Kuzatuv kamerasi", "A camera that watches a public place.", "There's a CCTV camera above the entrance.", "Kirish eshigi tepasida kuzatuv kamerasi bor."),
      w("😠", "rude", "ruːd|ruud", "sifat", "Qo'pol, odobsiz", "Not polite.", "The waiter was rude, so we left.", "Ofitsiant qo'pol edi, shuning uchun ketdik."),
      w("🏃‍♂️", "speed", "spiːd|spiid", "ot", "Tezlik", "How fast something moves.", "The train travels at a speed of 200 kilometres an hour.", "Poyezd soatiga 200 kilometr tezlikda yuradi."),
      w("🏙️", "skyscraper", "ˈskaɪskreɪpə|skayskreypa", "ot", "Osmono'par bino", "A very tall city building.", "The new skyscraper has 60 floors.", "Yangi osmono'par bino 60 qavatli."),
      w("🏗️", "building site", "ˈbɪldɪŋ saɪt|bilding sayt", "ot", "Qurilish maydoni", "A place where people are building something.", "Our street is like a building site at the moment.", "Ko'chamiz hozir qurilish maydoniga o'xshaydi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🗺️", "how to get to", "ˌhaʊ tə ˈɡet tə|hau ta get ta", "ibora", "…ga qanday borish", "Which way to go to a place.", "Could you tell me how to get to the museum?", "Muzeyga qanday borishni aytib yubora olasizmi?"),
      w("⬆️", "go straight along", "ɡəʊ ˌstreɪt əˈlɒŋ|gou streyt along", "ibora", "… bo'ylab to'g'ri yurmoq", "Walk or drive without turning.", "You go straight along this road for five minutes.", "Shu yo'l bo'ylab besh daqiqa to'g'ri yurasiz."),
      w("↩️", "turn left", "ˌtɜːn ˈleft|toon left", "ibora", "Chapga burilmoq", "Change direction to the left.", "At the traffic lights, turn left.", "Svetoforda chapga buriling."),
      w("↪️", "take the second right", "ˌteɪk ðə ˌsekənd ˈraɪt|teyk za sekand rayt", "ibora", "Ikkinchi ko'chadan o'ngga burilmoq", "Turn into the second street on the right.", "Go past the bank and take the second right.", "Bankdan o'tib, ikkinchi ko'chadan o'ngga buriling."),
      w("✖️", "crossroads", "ˈkrɒsrəʊdz|krosroudz", "ot", "Chorraha", "A place where two roads cross.", "Keep walking until you reach a crossroads.", "Chorrahaga yetguncha yuravering."),
      w("🏦", "go past", "ˌɡəʊ ˈpɑːst|gou paast", "ibora", "Yonidan o'tib ketmoq", "Pass a place and continue.", "You go past the station and it's on the right.", "Vokzal yonidan o'tasiz, u o'ng tomonda."),
      w("➡️", "keep going", "ˌkiːp ˈɡəʊɪŋ|kiip gouing", "ibora", "Yo'lda davom etmoq", "Continue moving; don't stop.", "Just keep going until you see a park.", "Parkni ko'rguningizcha yuravering."),
      w("🚸", "cross", "krɒs|kros", "fe'l", "Kesib o'tmoq", "Go from one side to the other.", "Be careful when you cross the road.", "Yo'lni kesib o'tayotganda ehtiyot bo'ling."),
      w("👀", "you can't miss it", "ju ˌkɑːnt ˈmɪs ɪt|yu kaant mis it", "ibora", "Ko'rmay qolmaysiz", "It's very easy to see or find.", "It's a big red building — you can't miss it.", "Katta qizil bino — ko'rmay qolmaysiz."),
      w("⚡", "as soon as possible", "əz ˌsuːn əz ˈpɒsəbl|az suun az posabl", "ibora", "Iloji boricha tezroq", "Very soon; in texts: asap.", "Please call me as soon as possible.", "Iltimos, iloji boricha tezroq qo'ng'iroq qiling."),
    ],
  },
];

const TEXT = `A LANE FOR PHONE LOVERS
Do you read messages while you walk? Then this idea is for you. In 2014, the Chinese city of Chongqing opened a special lane for people who use their phones on the street. It was about 30 metres long. On one side of the line there was a sign that said «No mobile phones». On the other side you could use your phone, but «at your own risk»!
Did it work? Not really. Most pedestrians didn't look at the signs because they were looking at their screens! Others stopped to take photos of the lane and blocked the way. The people behind the idea said it was a joke with a serious message: walking and texting can be dangerous.`;
const tf = trueFalse(TEXT);

export const B1_06_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("Keep going until you reach the crossroads.", ["Keep going until you reach the crossroads.", "Keep going until you cross the road.", "Keep going when you reach the crossroads.", "Stop going when you reach the crossroads."]),
      listen("Is this the right way to the library?", ["Is this the right way to the library?", "Is this the right day for the library?", "Is there a library on the right?", "Is that the right way to the library?"]),
      listen("You can't miss it.", ["You can't miss it.", "You can miss it.", "You can't mix it.", "You didn't miss it."]),
      listen("Take the second left.", ["Take the second left.", "Take the second right.", "Take the seventh left.", "Take a second lift."]),
      listen("I was on the way home.", ["I was on the way home.", "I was away from home.", "I was on my own at home.", "I'm on the way home."]),
      listen("solution", ["solution", "pollution", "station", "situation"]),
      listen("rude", ["rude", "road", "read", "food"]),
      listen("cross", ["cross", "across", "class", "cost"]),
    ],
  },
  {
    title: "Phrases with on",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct phrase.",
    questions: [
      say("Don't be late! The train always leaves ___.", ["on time", "on the way", "on business"]),
      say("My boss is in Dubai ___. She's meeting three companies.", ["on business", "on holiday", "on TV"]),
      say("I'll buy some bread ___ home.", ["on the way", "on time", "on the left"]),
      say("There's a good film ___ tonight. Let's stay in!", ["on TV", "on the way", "on public transport"]),
      say("In the UK, people drive ___.", ["on the left", "on time", "on the internet"]),
      say("I don't have a car, so I go everywhere ___.", ["on public transport", "on business", "on the left"]),
      say("We're ___ this week — we're swimming every day!", ["on holiday", "on business", "on time"]),
      say("She found a cheap flat ___.", ["on the internet", "on the way to", "on time"]),
    ],
  },
  {
    title: "Mike and Emma",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Mike and Emma talking about city life. Choose the correct answer.",
    questions: [
      hearing(track("2.7"))("How long has Mike been in the city?", ["A few weeks", "A few years", "Six months", "All his life"]),
      hearing(track("2.7"))("Where does Mike come from?", ["A small town", "Another big city", "Another country", "The city centre"]),
      hearing(track("2.7"))("What happened at Mike's business meeting?", ["Three people were late.", "Nobody came.", "He was late.", "He got lost."]),
      hearing(track("2.7"))("What happened to Emma yesterday?", ["Her tram stopped for half an hour.", "She missed a meeting.", "She lost her smartphone.", "She got lost."]),
      hearing(track("2.7"))("What does Mike think the city is like?", ["A maze", "A museum", "A market", "A garden"]),
      hearing(track("2.7"))("How does Emma feel about the city?", ["She feels excited and loves it.", "She wants to leave.", "She thinks it's boring.", "She's afraid of it."]),
    ],
  },
  {
    title: "Way to the museum",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to a tourist in Bangkok. Choose the missing words.",
    questions: [
      gaps(track("2.8"), [
        ["Please could you tell me ___ the Jim Thompson House?", "how to get to", "the way to", "where is"],
        ["You go ___ this road.", "straight along", "back down", "across"],
        ["You'll see the MBK shopping centre ___.", "on the left", "on the right", "opposite"],
        ["Go past that and ___ you reach a crossroads.", "keep going until", "stop when", "turn before"],
        ["At the crossroads, ___ down Rama 1 Road.", "turn left", "turn right", "go straight"],
        ["Then take the ___.", "second right", "first right", "second left"],
        ["It's the building with ___ outside.", "flags", "trees", "flowers"],
        ["It takes about ___ minutes.", "ten", "two", "twenty"],
      ]),
    ],
  },
  {
    title: "Where is the library?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a tourist and a guide. Choose the correct answer.",
    questions: [
      hearing(track("2.9"))("Where is the tourist now?", ["On the terrace", "In the garden", "In the library", "At reception"]),
      hearing(track("2.9"))("Which room does the tourist need to go through?", ["The drawing room", "The bedroom", "The dining room", "The kitchen"]),
      hearing(track("2.9"))("What does the tourist need to cross?", ["The garden", "The road", "The canal", "The bridge"]),
      hearing(track("2.9"))("Where is the library?", ["Next to reception", "Behind the terrace", "On the first floor", "Opposite the drawing room"]),
    ],
  },
  {
    title: "A lane for phone lovers",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text. True or false?",
    questions: [
      tf("The lane was for people who use phones while they walk.", true),
      tf("The lane was several kilometres long.", false, "It was about 30 metres long."),
      tf("You could use your phone on both sides of the line.", false, "One side was for people without phones."),
      tf("Most people followed the signs.", false, "They were looking at their screens."),
      tf("Some people blocked the way because they were taking photos.", true),
      tf("The idea was a joke, but it had a serious message.", true),
    ],
  },
  {
    title: "Which words are missing?",
    skill: "Reading",
    kind: "choice",
    instructions: "What is missing at (…)? Choose the missing word or words.",
    questions: [
      say("She lives in Brussels and (…) works for a bank.", ["she", "she is", "her"]),
      say("He's working at home and (…) writing a report.", ["he's", "he", "his"]),
      say("They block my way and (…) don't move.", ["they", "they are", "them"]),
      say("A: What's the capital of Canada? B: (…) Don't know.", ["I", "I'm", "Do"]),
      say("(…) Ever been to London?", ["Have you", "Are you", "You"]),
      say("We were in a traffic jam and (…) didn't move for an hour.", ["we", "we were", "it"]),
      say("They're going to write a blog and (…) post it online.", ["they're going to", "they", "they're"]),
    ],
  },
  {
    title: "Directions",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the two halves.",
    questions: pairs([
      ["take|the first right", "turn|left", "keep|going", "cross|the road"],
      ["Go through|the drawing room.", "It takes|about ten minutes.", "It's on|the top floor.", "You can't|miss it."],
    ]),
  },
  {
    title: "Text messages",
    skill: "Writing",
    kind: "match",
    instructions: "Match the short forms to the full words.",
    questions: pairs([
      ["pls|please", "CU|see you", "thnx|thanks", "sry|sorry"],
      ["RU|are you", "GR8|great", "asap|as soon as possible", "U|you"],
    ]),
  },
  {
    title: "Write it in full",
    skill: "Writing",
    kind: "type",
    instructions: "Write the short form in CAPITALS as full words.",
    questions: written([
      ["Where RU? We're at the café. → Where ___? We're at the café.", "are you"],
      ["PLS bring my umbrella. → ___ bring my umbrella.", "please"],
      ["SRY I'm late! → ___ I'm late!", "sorry"],
      ["CU soon! → ___ soon!", "see you"],
      ["That's GR8 news! → That's ___ news!", "great"],
      ["Call me ASAP. → Call me ___.", "as soon as possible"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She's in Paris *for business this week.", "on business."),
      mistake("I saw it *in the internet.", "on the internet."),
      mistake("Keep *go until you see a bank.", "keep going."),
      mistake("Excuse me, is this the right way *for the station?", "the way to."),
      mistake("You'll see the hotel *in the left.", "on the left."),
      mistake("It *needs about ten minutes on foot.", "It takes about ten minutes."),
      mistake("Could you tell me how *get to the museum?", "how to get to."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Could you tell me how to get to the station?",
      "You will see the shopping centre on the left.",
      "Keep going until you reach a crossroads.",
      "Is this the right way to the library?",
      "It is five minutes' walk from here.",
      "Can you show me on the map?",
    ]),
  },
  {
    title: "Asking the way",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Excuse me, I'm looking for the post office.", ["Go straight along this road. It's on the right.", "Yes, I'm looking.", "It's a post office.", "I look for it every day."]),
      say("Is it far?", ["No, it takes about five minutes.", "No, it's on business.", "Yes, it's near.", "It's the second right."]),
      say("So it's left at the crossroads? Is that right?", ["Yes, that's right.", "No, it isn't left-handed.", "Yes, turn right.", "It's on time."]),
      say("Which floor is the office on?", ["It's on the second floor.", "It's the floor.", "Two floors.", "Take the second left."]),
      say("RU home yet?", ["No, I'm on my way now. CU soon!", "Yes, I like my home.", "Thnx, I'm fine.", "No, it's 5 p.m."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Excuse me, is this the right way to the library?",
      "Please could you tell me how to get to the museum?",
      "Keep going until you reach the crossroads.",
      "You'll see the shopping centre on the left.",
      "You can't miss it.",
      "So it's left at the crossroads? Is that right?",
    ]),
  },
];
