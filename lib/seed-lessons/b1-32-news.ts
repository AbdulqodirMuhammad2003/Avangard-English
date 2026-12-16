/**
 * B1, 32-dars — «Breaking news». Yangiliklar va ofatlar (flood, hurricane,
 * robbery, strike, journalist, report …), ommaviy axborot vositalari tarixi.
 * Grammatika: used to / didn't use to / Did you use to …?
 * Navigate B1, 11.2 asosida: tinglash mashqlarida kitob treklari (11.13,
 * GR11.2), lug'at misollari kitob Wordlist'idan yoki unga yaqin; qolgan
 * matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_32_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("📰", "article", "ˈɑːtɪkl|aatikl", "ot", "Maqola", "A piece of writing in a newspaper or magazine.", "I read an interesting article about space.", "Koinot haqida qiziq maqola o'qidim."),
      w("🎤", "journalist", "ˈdʒɜːnəlɪst|joonalist", "ot", "Jurnalist", "A person who writes or reports the news.", "The journalist asked the president a question.", "Jurnalist prezidentga savol berdi."),
      w("📣", "report", "rɪˈpɔːt|ripoot", "fe'l", "Xabar bermoq", "Tell people about something that happened.", "Now anybody can report news.", "Endi har kim yangilik haqida xabar bera oladi."),
      w("🌐", "spread", "spred|spred", "fe'l", "Tarqalmoq", "Reach more and more people or places.", "Bad news can spread very fast.", "Yomon xabar juda tez tarqalishi mumkin."),
      w("🏁", "reach", "riːtʃ|riich", "fe'l", "Yetib bormoq", "Arrive at a place or person.", "The letter took two weeks to reach London.", "Xat Londonga ikki haftada yetib bordi."),
      w("🆕", "up to date", "ˌʌp tə ˈdeɪt|ap ta deyt", "sifat", "Eng so'nggi, yangilangan", "With the newest information.", "This website is always up to date.", "Bu sayt doim yangilanib turadi."),
      w("📅", "weekly", "ˈwiːkli|wiikli", "ravish", "Har hafta", "Once every week.", "The magazine comes out weekly.", "Jurnal har hafta chiqadi."),
      w("💡", "invention", "ɪnˈvenʃn|invenshn", "ot", "Ixtiro", "Something new that somebody has made.", "The printing press was a very important invention.", "Bosma stanok juda muhim ixtiro edi."),
      w("📡", "telegraph", "ˈtelɪɡrɑːf|teligraaf", "ot", "Telegraf", "An old way of sending messages by wire.", "Before the telegraph, news travelled by ship.", "Telegrafgacha xabarlar kemada tashilgan."),
      w("🗺️", "continent", "ˈkɒntɪnənt|kontinant", "ot", "Qit'a", "One of the big areas of land, e.g. Asia.", "Asia is the biggest continent.", "Osiyo — eng katta qit'a."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🌋", "natural disaster", "ˌnætʃrəl dɪˈzɑːstə|nechral dizaasta", "ot", "Tabiiy ofat", "Something very bad caused by nature.", "It was the worst natural disaster in history.", "Bu tarixdagi eng dahshatli tabiiy ofat edi."),
      w("🌊", "flood", "flʌd|flad", "ot", "Suv toshqini", "When water covers a dry area.", "The road is closed because of a flood.", "Suv toshqini tufayli yo'l yopiq."),
      w("🔥", "forest fire", "ˈfɒrɪst ˌfaɪə|forist faya", "ot", "O'rmon yong'ini", "When trees in a forest burn.", "There's a large forest fire near Sydney.", "Sidney yaqinida katta o'rmon yong'ini bor."),
      w("🌀", "hurricane", "ˈhʌrɪkən|harikan", "ot", "Dovul", "A very strong storm.", "The hurricane destroyed hundreds of houses.", "Dovul yuzlab uylarni vayron qildi."),
      w("🌋", "volcano", "vɒlˈkeɪnəʊ|volkeynou", "ot", "Vulqon", "A mountain that can throw out fire and rock.", "There's a volcano on the island.", "Orolda vulqon bor."),
      w("💥", "erupt", "ɪˈrʌpt|irapt", "fe'l", "Otilmoq (vulqon)", "When a volcano throws out fire.", "Nobody knows when it will erupt again.", "U qachon yana otilishini hech kim bilmaydi."),
      w("🚗", "crash", "kræʃ|kresh", "ot", "Avariya, halokat", "An accident when a vehicle hits something.", "Luckily, nobody was hurt in the crash.", "Xayriyat, avariyada hech kim jabrlanmadi."),
      w("🦹", "robbery", "ˈrɒbəri|robari", "ot", "O'g'rilik, talonchilik", "Stealing from a bank, a shop or a person.", "Police are looking for two men after the robbery.", "Politsiya o'g'rilikdan keyin ikki kishini qidirmoqda."),
      w("🗳️", "election", "ɪˈlekʃn|ilekshn", "ot", "Saylov", "When people choose a leader.", "The next election is in October.", "Keyingi saylov oktabrda."),
      w("✊", "strike", "straɪk|strayk", "ot", "Ish tashlash", "When people stop working to get better pay.", "There are no trains today because of the strike.", "Ish tashlash tufayli bugun poyezd yo'q."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("⏳", "used to", "ˈjuːst tə|yuust tu", "ibora", "Ilgari … edi", "For past habits that are not true now.", "We used to live in a village.", "Biz ilgari qishloqda yashardik."),
      w("👪", "ordinary", "ˈɔːdnri|oodnri", "sifat", "Oddiy", "Normal; not special.", "Books were too expensive for ordinary people.", "Kitoblar oddiy odamlar uchun juda qimmat edi."),
      w("💪", "powerful", "ˈpaʊəfl|pauafl", "sifat", "Kuchli, qudratli", "Very strong.", "A powerful storm is coming.", "Kuchli bo'ron kelyapti."),
      w("🏗️", "man-made", "ˌmæn ˈmeɪd|men meyd", "sifat", "Inson yaratgan, sun'iy", "Made by people, not by nature.", "Charvak is a man-made lake.", "Chorvoq — sun'iy ko'l."),
      w("🖨️", "print", "prɪnt|print", "fe'l", "Chop etmoq", "Put words on paper with a machine.", "They print 10,000 papers an hour.", "Ular soatiga 10 000 ta gazeta chop etadi."),
      w("🐦", "flock", "flɒk|flok", "ot", "Gala, poda", "A group of birds or sheep.", "A flock of birds flew over the house.", "Uy ustidan bir gala qush uchib o'tdi."),
      w("📲", "post", "pəʊst|poust", "fe'l", "(Internetga) joylamoq", "Put something on a website.", "People post photos every minute.", "Odamlar har daqiqa rasm joylaydi."),
      w("🤝", "trust", "trʌst|trast", "fe'l", "Ishonmoq", "Believe that someone is honest.", "I don't trust everything I read online.", "Internetda o'qiganlarimning hammasiga ishonmayman."),
      w("📺", "programme", "ˈprəʊɡræm|prougrem", "ot", "Dastur, ko'rsatuv", "A show on TV or radio.", "What's your favourite TV programme?", "Eng sevgan ko'rsatuving qaysi?"),
      w("🏙️", "region", "ˈriːdʒən|riijan", "ot", "Hudud, viloyat", "A large area of a country.", "The flood affected the whole region.", "Toshqin butun hududga ta'sir qildi."),
    ],
  },
];

const RADIO = `THE VOICE OF THE SQUARE
My grandfather, Ergash, is 86 and he still remembers how his village used to get the news.
«We didn't use to have a radio at home. Nobody did,» he says. «There was one loudspeaker on a tall post in the village square. Every evening at seven, people used to bring their tea and sit under it. Children used to sit in front, old men behind. Nobody talked for half an hour!»
One evening in April 1961 the programme suddenly stopped. Then a voice said that a man was flying around the Earth. «We all looked up at the sky,» laughs my grandfather. «We thought we could see him!»
In 1968 his father bought the first television in the street. At weekends thirty neighbours used to come and watch it through the window. «My mother used to make bread for all of them. She wasn't very happy about that television.»
Now he has a smartphone and he reads the news before breakfast. Does he miss the old days? «The news is faster now,» he says. «But I used to know what my neighbours thought about it. Now everybody reads alone.»`;
const read = reading(RADIO);
const tf = trueFalse(RADIO);

const LIFE = "I used to be a newspaper journalist. I used to work at night and sleep in the day, and I never used to see my children. Then in 2015 I left my job and opened a small bookshop. I don't earn as much money as I used to, but I have breakfast with my family every morning. Did I use to love my old job? Yes, I did. But I wouldn't go back.";

export const B1_32_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I used to play the piano.", ["I used to play the piano.", "I use the piano to play.", "I usually play the piano.", "I used the piano today."]),
      listen("We didn't use to have a car.", ["We didn't use to have a car.", "We didn't use the car.", "We used to have a car.", "We don't usually have a car."]),
      listen("Did you use to live here?", ["Did you use to live here?", "Do you usually live here?", "Did you used the lift here?", "Did she use to live here?"]),
      listen("The news spread quickly.", ["The news spread quickly.", "The news is red quickly.", "The news spreads quickly.", "The nurse read quickly."]),
      listen("It's always up to date.", ["It's always up to date.", "It's always a good date.", "It's always up today.", "It was always up to date."]),
      listen("flood", ["flood", "food", "flock", "blood"]),
      listen("strike", ["strike", "strict", "street", "stick"]),
      listen("robbery", ["robbery", "robber", "rubbish", "library"]),
    ],
  },
  {
    title: "In the news",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the news.",
    questions: pairs([
      ["flood|The river has covered the town.", "robbery|Two men stole $50,000 from a bank.", "strike|Bus drivers stopped work today.", "election|People will choose a new president."],
      ["crash|A lorry hit a wall on the motorway.", "forest fire|Thousands of trees are burning.", "hurricane|Winds of 200 km/h hit the coast.", "volcano|The mountain erupted last night."],
    ]),
  },
  {
    title: "Choose the word",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("A ___'s job is to find and report news.", ["journalist", "volcano", "flock", "neighbour"]),
      say("News used to ___ very slowly.", ["spread", "print", "erupt", "trust"]),
      say("Did you read that ___ about sleep in the magazine?", ["article", "crash", "strike", "region"]),
      say("How long does it take to ___ the top?", ["reach", "report", "post", "spread"]),
      say("A flood is a natural ___.", ["disaster", "invention", "programme", "election"]),
      say("My map isn't ___. This road is new.", ["up to date", "man-made", "weekly", "ordinary"]),
    ],
  },
  {
    title: "A difficult year",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the news report. Choose the correct answer.",
    questions: [
      hearing(track("11.13"))("What disaster is the report about?", ["A forest fire", "A hurricane", "A volcano", "A plane crash"]),
      hearing(track("11.13"))("What happened in the region last June?", ["There were floods.", "There was an election.", "A factory opened.", "There was a strike."]),
      hearing(track("11.13"))("Who are 40% of the people without work?", ["People under 30", "Women", "Farmers", "People over 60"]),
      hearing(track("11.13"))("What has the company decided?", ["It won't build a factory there.", "It will create 2,000 jobs.", "It will move to the north.", "It will help after the fire."]),
      hearing(track("11.13"))("What did many young people do after the news?", ["They wrote online.", "They left the region.", "They went on strike.", "They phoned the company."]),
    ],
  },
  {
    title: "Missing words",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("11.13"), [
        ["It is the second natural disaster to ___ the region after last June's floods.", "affect", "reach", "destroy"],
        ["The area also has very high ___.", "unemployment", "mountains", "prices"],
        ["A multinational company has decided not to ___ a new factory here.", "build", "buy", "close"],
        ["People had hoped this would ___ jobs in the region.", "create", "save", "bring"],
        ["Many young people wrote ___ on social media.", "angrily", "sadly", "happily"],
      ]),
    ],
  },
  {
    title: "A new life",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the speaker. Choose the correct answer.",
    questions: [
      hearing(LIFE)("What did the speaker use to be?", ["A journalist", "A shop owner", "A teacher", "A baker"]),
      hearing(LIFE)("When did the speaker use to sleep?", ["In the day", "At night", "After breakfast", "Never"]),
      hearing(LIFE)("What does the speaker do now?", ["Runs a bookshop", "Writes books", "Works at night", "Looks for a job"]),
      hearing(LIFE)("What is better now?", ["There's more time with the family.", "The money is better.", "The work is easier to find.", "The shop is bigger."]),
    ],
  },
  {
    title: "The voice of the square",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Choose the correct answer.",
    questions: [
      read("How did the village use to get the news?", ["From a loudspeaker in the square", "From a radio in every home", "From the newspaper", "From the neighbours' TV"]),
      read("Why did people look at the sky in 1961?", ["They had heard about a man in space.", "A plane was flying over.", "There was a storm.", "The loudspeaker fell."]),
      read("Why wasn't Ergash's mother happy about the TV?", ["She had to make bread for many visitors.", "It was too expensive.", "It was too loud.", "She preferred the radio."]),
      read("How does Ergash get his news now?", ["On his phone", "On television", "From a newspaper", "In the square"]),
      read("What does he miss?", ["Talking about the news with other people", "The old television", "His mother's tea", "The slow news"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the story again. True or false?",
    questions: [
      tf("Most homes in the village used to have a radio.", false, "Nobody had a radio at home."),
      tf("People used to listen quietly.", true),
      tf("Ergash's family had the first TV in their street.", true),
      tf("The neighbours used to watch TV every day.", false, "At weekends."),
      tf("Ergash thinks that news was faster in the past.", false, "The news is faster now."),
    ],
  },
  {
    title: "Two sentences with used to",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen. Choose the missing words.",
    questions: [
      gaps(track("gr-11.2"), [
        ["People ___ telegrams.", "used to send", "use to send", "usually send"],
        ["We ___ have a TV.", "didn't use to", "didn't used to", "don't usually"],
      ]),
    ],
  },
  {
    title: "Used to",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("My dad ___ smoke, but he stopped ten years ago.", ["used to", "use to", "is used", "usually"]),
      say("Mobile phones didn't ___ cameras.", ["use to have", "used to have", "use have", "used have"]),
      say("___ you use to walk to school?", ["Did", "Do", "Were", "Have"]),
      say("In 2009 a plane ___ in the Hudson River.", ["landed", "used to land", "use to land", "was used to land"]),
      say("I ___ get my news online these days.", ["usually", "used to", "use to", "didn't use to"]),
      say("She used to ___ long hair.", ["have", "had", "having", "has"]),
      say("I ___ my first phone in 2012.", ["bought", "used to buy", "use to buy", "was buying to"]),
      say("What did you use to ___ at school?", ["wear", "wore", "wearing", "wears"]),
    ],
  },
  {
    title: "Write it",
    skill: "Grammar",
    kind: "type",
    instructions: "Complete with the correct form of used to and the verb.",
    questions: written([
      ["I ___ (live) in Termez, but now I live in Tashkent.", "used to live"],
      ["We ___ (not / have) the internet at home.", "didn't use to have|did not use to have"],
      ["Did your mother ___ (tell) you stories?", "use to tell"],
      ["This café ___ (be) a cinema.", "used to be"],
      ["I ___ (not / like) olives, but now I love them.", "didn't use to like|did not use to like"],
      ["What did people ___ (do) before television?", "use to do"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I *use to play football when I was ten.", "Positive: used to."),
      mistake("We didn't *used to watch TV in the morning.", "didn't use to."),
      mistake("She used to *worked in a bank.", "used to + infinitive: work."),
      mistake("*Do you use to have a bike as a child?", "Did you use to …?"),
      mistake("The news *were shocking.", "news is singular: was."),
      mistake("I read an interesting *journalist in the newspaper.", "an article."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "People used to go to the cinema for news.",
      "We did not use to have a television.",
      "Did you use to read newspapers?",
      "The news spread around the world in minutes.",
      "This building used to be a school.",
      "Where did your family use to live?",
    ]),
  },
  {
    title: "Then and now",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Did you use to have a pet?", ["Yes, I used to have a cat.", "Yes, I use to.", "No, I usually don't.", "I have used a pet."]),
      say("How do you get your news?", ["I usually read it online.", "I used to read it online now.", "The news is good.", "I got it yesterday."]),
      say("Have you heard about the flood?", ["Yes, it's terrible. Was anybody hurt?", "Yes, it's a nice flood.", "I used to flood.", "No, I haven't a flood."]),
      say("What did you use to do at weekends?", ["We used to visit my grandparents.", "I'm visiting my grandparents.", "I visit them tomorrow.", "Weekends are short."]),
      say("Why are there no buses today?", ["The drivers are on strike.", "The buses are up to date.", "There's an article.", "They used to be buses."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I used to live in a village.",
      "We didn't use to have a TV.",
      "Did you use to read newspapers?",
      "Have you heard the news?",
      "The news spread very quickly.",
      "This café used to be a school.",
    ]),
  },
];
