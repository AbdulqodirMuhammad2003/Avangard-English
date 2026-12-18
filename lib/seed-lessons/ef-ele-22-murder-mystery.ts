/**
 * EF-ELE (English File Elementary), 22-dars — «A murder mystery».
 * Detektiv hikoya so'zlari (victim, suspect, inspector, motive …),
 * noto'g'ri fe'llar (spoke, sat, slept, saw, heard, read …).
 * Grammatika: Past Simple — to'g'ri va noto'g'ri fe'llar.
 * English File 4th ed. Elementary, 8A asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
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

export const EF_ELE_22_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🔪", "murder", "ˈmɜːdə|mooda", "ot", "Qotillik", "When somebody kills a person on purpose.", "There was a murder in the country house.", "Qishloqdagi uyda qotillik sodir bo'ldi."),
      w("🦹", "murderer", "ˈmɜːdərə|moodara", "ot", "Qotil", "A person who kills somebody.", "Who was the murderer?", "Qotil kim edi?"),
      w("⚰️", "victim", "ˈvɪktɪm|viktim", "ot", "Qurbon", "A person who is hurt or killed.", "The victim was Jeremy Travers.", "Qurbon Jeremi Trevers edi."),
      w("🕵️", "suspect", "ˈsʌspekt|saspekt", "ot", "Gumondor", "A person who perhaps did a crime.", "Who is the main suspect?", "Asosiy gumondor kim?"),
      w("👮", "inspector", "ɪnˈspektə|inspekta", "ot", "Inspektor (politsiya)", "A police officer who finds out about crimes.", "The inspector arrived at about nine.", "Inspektor soat to'qqizlarda yetib keldi."),
      w("🎯", "motive", "ˈməʊtɪv|moutiv", "ot", "Sabab, niyat", "A reason for doing something, e.g. a crime.", "Did she have a motive?", "Uning biror sababi bormidi?"),
      w("💀", "kill", "kɪl|kil", "fe'l", "O'ldirmoq", "Make a person or animal die.", "Did you love your husband? — No. But I didn't kill him.", "Eringizni sevarmidingiz? — Yo'q. Lekin uni o'ldirmadim."),
      w("☠️", "dead", "ded|ded", "sifat", "O'lik, jonsiz", "Not alive.", "She found him dead in his bed.", "U uni to'shagida jonsiz holda topdi."),
      w("😴", "asleep", "əˈsliːp|asliip", "sifat", "Uxlab yotgan", "Sleeping.", "Was your husband asleep?", "Eringiz uxlayotgan edimi?"),
      w("🏡", "country house", "ˌkʌntri ˈhaʊs|kantri haus", "ot", "Qishloqdagi katta uy", "A big old house in the country.", "He had dinner at his country house.", "U qishloqdagi uyida kechki ovqat qildi."),
      w("📚", "library", "ˈlaɪbrəri|laybrari", "ot", "Kutubxona (xona)", "A room or building with a lot of books.", "Come into the library with me, please.", "Men bilan kutubxonaga kiring, iltimos."),
      w("🗂️", "secretary", "ˈsekrətri|sekratri", "ot", "Kotiba", "A person who works in an office and helps a boss.", "Claudia was his secretary.", "Klaudiya uning kotibasi edi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🤝", "business partner", "ˈbɪznəs ˌpɑːtnə|biznas paatna", "ot", "Biznes sherik", "A person you have a business with.", "Gordon was his business partner.", "Gordon uning biznes sherigi edi."),
      w("🗣️", "spoke", "spəʊk|spouk", "fe'l", "Gapirdi (speak)", "The past of speak.", "He looked at them, but nobody spoke.", "U ularga qaradi, lekin hech kim gapirmadi."),
      w("🪑", "sat", "sæt|set", "fe'l", "O'tirdi (sit)", "The past of sit.", "They went into the library and sat down.", "Ular kutubxonaga kirib o'tirishdi."),
      w("🛏️", "slept", "slept|slept", "fe'l", "Uxladi (sleep)", "The past of sleep.", "We slept in different rooms.", "Biz alohida xonalarda uxlardik."),
      w("👁️", "saw", "sɔː|soo", "fe'l", "Ko'rdi (see)", "The past of see.", "I saw that his door was closed.", "Uning eshigi yopiqligini ko'rdim."),
      w("👂", "heard", "hɜːd|hood", "fe'l", "Eshitdi (hear)", "The past of hear.", "I heard somebody go into his room.", "Kimdir uning xonasiga kirganini eshitdim."),
      w("📖", "read", "red|red", "fe'l", "O'qidi (read — o'tgan zamon)", "The past of read — it sounds like red.", "Yesterday I read in bed for half an hour.", "Kecha to'shakda yarim soat kitob o'qidim."),
      w("🌅", "got up", "ˌɡɒt ˈʌp|got ap", "fe'l", "O'rnidan turdi (get up)", "The past of get up.", "I got up at about seven fifteen.", "Taxminan yettidan o'n besh o'tganda turdim."),
      w("😠", "hated", "ˈheɪtɪd|heytid", "fe'l", "Yomon ko'rardi (hate)", "The past of hate.", "No, Inspector. I hated him.", "Yo'q, inspektor. Men uni yomon ko'rardim."),
      w("🚪", "closed", "kləʊzd|klouzd", "fe'l", "Yopdi (close)", "The past of close.", "The door opened, and then it closed again.", "Eshik ochildi, keyin yana yopildi."),
      w("🃏", "play cards", "ˌpleɪ ˈkɑːdz|pley kaadz", "ibora", "Karta o'ynamoq", "Play a game with cards.", "After dinner they liked to play cards.", "Kechki ovqatdan keyin ular karta o'ynashni yoqtirardi."),
      w("🌳", "go for a walk", "ˌɡəʊ fər ə ˈwɔːk|gou far a wook", "ibora", "Sayrga chiqmoq", "Walk for pleasure.", "Did you go for a walk in the garden?", "Bog'da sayr qildingizmi?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🛁", "have a bath", "ˌhæv ə ˈbɑːθ|hev a baas", "ibora", "Vannada cho'milmoq", "Wash in a bath.", "I like to have a bath before bed.", "Uxlashdan oldin vannada cho'milishni yoqtiraman."),
      w("❤️", "in love with", "ɪn ˈlʌv wɪð|in lav wiz", "ibora", "...ni sevib qolgan", "Loving somebody romantically.", "Were you in love with Mr Travers?", "Siz janob Treversni sevib qolganmidingiz?"),
      w("🙏", "believe", "bɪˈliːv|biliiv", "fe'l", "Ishonmoq", "Think that something is true.", "I was stupid. I believe everything people say.", "Ahmoq edim. Odamlar aytgan hamma narsaga ishonaman."),
      w("✅", "truth", "truːθ|truus", "ot", "Haqiqat", "What is true.", "The truth, please!", "Haqiqatni ayting, iltimos!"),
      w("😡", "angry", "ˈæŋɡri|engri", "sifat", "Jahli chiqqan", "Feeling very annoyed.", "I was very angry with him.", "Undan juda jahlim chiqqan edi."),
      w("👰", "marry", "ˈmæri|meri", "fe'l", "Turmush qurmoq", "Become somebody's husband or wife.", "He said he wanted to marry me.", "U men bilan turmush qurmoqchi ekanini aytdi."),
      w("🥃", "a glass of", "ə ˈɡlɑːs əv|a glaas av", "ibora", "Bir stakan", "The amount in one glass.", "He had a glass of whisky.", "U bir stakan viski ichdi."),
      w("⌚", "watch", "wɒtʃ|woch", "ot", "Qo'l soati", "A small clock on your arm.", "I remember — I looked at my watch.", "Eslayman — soatimga qaradim."),
      w("👨", "moustache", "məˈstɑːʃ|mastaash", "ot", "Mo'ylov", "Hair above your mouth.", "He was a tall man with a big moustache.", "U katta mo'ylovli baland bo'yli odam edi."),
      w("🎂", "birthday", "ˈbɜːθdeɪ|boosdey", "ot", "Tug'ilgan kun", "The day you were born, every year.", "It was Jeremy's sixtieth birthday.", "Bu Jereminin oltmishinchi tug'ilgan kuni edi."),
    ],
  },
];

const CASE = `THE MISSING NECKLACE
On Saturday evening, Mrs Karimova had a party at her house for her fiftieth birthday. Six friends came. At 11 p.m. she went to her bedroom — and saw that her gold necklace wasn't there!
Inspector Saidov arrived the next morning. He spoke to everybody.
Laylo said, "I didn't go upstairs. I sat in the garden and talked to Botir all evening."
Botir said, "Yes, I was with Laylo. But I went to the kitchen for some water at about ten."
Dilnoza said, "I went upstairs at half past nine. I needed the bathroom. I didn't see anybody."
The inspector thought for a minute. Then he said, "The bathroom is downstairs, Dilnoza. Why did you go upstairs?"`;
const read = reading(CASE);
const tf = trueFalse(CASE);

export const EF_ELE_22_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Did you love your husband? — No. But I didn't kill him.", ["Did you love your husband? — No. But I didn't kill him.", "Do you love your husband? — No. But I didn't kill him.", "Did you love your husband? — Yes. And I didn't kill him.", "Did you kill your husband? — No. I loved him."]),
      listen("What time did you go to bed?", ["What time did you go to bed?", "What time do you go to bed?", "What time did you get up?", "When did you go to bed?"]),
      listen("I heard Jeremy's bedroom door.", ["I heard Jeremy's bedroom door.", "I heard Jeremy in his bedroom.", "I saw Jeremy's bedroom door.", "I closed Jeremy's bedroom door."]),
      listen("We slept in different rooms.", ["We slept in different rooms.", "We sleep in different rooms.", "We slept in the same room.", "We sat in different rooms."]),
      listen("Nobody spoke.", ["Nobody spoke.", "Nobody spoke to him.", "Nobody slept.", "Everybody spoke."]),
    ],
  },
  {
    title: "The Travers murder",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the story. Answer the questions.",
    questions: [
      hearing(track("8.1"))("Where were the four people when the inspector arrived?", ["In the living room", "In the library", "In the garden", "In the kitchen"]),
      hearing(track("8.1"))("When did Mr Travers die?", ["Between midnight and 7.00 a.m.", "Between 9.30 and midnight", "At about 7.15", "After breakfast"]),
      hearing(track("8.1"))("What did Amanda do after dinner?", ["She went for a walk in the garden.", "She went to bed.", "She played cards.", "She read in the library."]),
      hearing(track("8.1"))("What time did Amanda go to bed?", ["About quarter to twelve", "About half past nine", "About eleven", "About midnight"]),
      hearing(track("8.1"))("What did Amanda hear?", ["Jeremy's bedroom door opened and closed.", "Somebody in the garden.", "Nothing.", "Somebody shouting."]),
      hearing(track("8.1"))("What did she take to her husband in the morning?", ["A cup of tea", "Breakfast", "A newspaper", "A cup of coffee"]),
      hearing(track("8.1"))("Did Amanda love Jeremy?", ["No, she hated him.", "Yes, very much.", "She doesn't say.", "Yes, but he was difficult."]),
    ],
  },
  {
    title: "Irregular verbs",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the verbs from the story. Choose the past form.",
    questions: [
      gaps(track("8.2"), [
        ["be — ___", "was", "is", "been"],
        ["be — ___", "were", "was", "are"],
        ["come — ___", "came", "comed", "come"],
        ["say — ___", "said", "sayed", "saw"],
        ["speak — ___", "spoke", "speaked", "spoken"],
        ["sit — ___", "sat", "sitted", "set"],
        ["go — ___", "went", "goed", "gone"],
        ["sleep — ___", "slept", "sleeped", "slapped"],
        ["see — ___", "saw", "seed", "seen"],
        ["hear — ___", "heard", "heared", "hard"],
        ["think — ___", "thought", "thinked", "taught"],
        ["read — ___", "read", "readed", "red"],
        ["get up — ___", "got up", "getted up", "get up"],
        ["have — ___", "had", "haved", "has"],
        ["take — ___", "took", "taked", "taken"],
        ["find — ___", "found", "finded", "fined"],
      ]),
    ],
  },
  {
    title: "Barbara",
    skill: "Listening",
    kind: "audiotext",
    instructions: "The inspector questions Barbara. Listen and answer the questions.",
    questions: [
      hearing(track("8.4"))("What did Barbara do after dinner?", ["She played cards with Gordon.", "She went for a walk.", "She had a bath.", "She read in bed."]),
      hearing(track("8.4"))("What time did she go to bed?", ["About half past eleven", "About eleven", "About quarter to twelve", "About midnight"]),
      hearing(track("8.4"))("How does she know the time?", ["She looked at her watch.", "Gordon told her.", "She heard the clock.", "She doesn't know."]),
      hearing(track("8.4"))("Did she hear anything?", ["No, she didn't.", "Yes, a door.", "Yes, somebody talking.", "Yes, a car."]),
      hearing(track("8.4"))("What does she say about her father?", ["He was a wonderful man and a wonderful father.", "He was a difficult man.", "She hated him.", "She had a lot of problems with him."]),
    ],
  },
  {
    title: "Gordon",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Next the inspector questions Gordon. Listen and answer the questions.",
    questions: [
      hearing(track("8.5"))("What did Gordon do after Barbara went to bed?", ["He stayed in the living room and had a glass of whisky.", "He went for a walk.", "He went to bed.", "He played cards with Jeremy."]),
      hearing(track("8.5"))("What time did he go to bed?", ["He doesn't remember.", "About eleven", "About midnight", "About half past eleven"]),
      hearing(track("8.5"))("Did he hear anything?", ["No — he was very tired and slept very well.", "Yes, a door.", "Yes, Claudia.", "Yes, somebody in the garden."]),
      hearing(track("8.5"))("What was Gordon's motive, perhaps?", ["Now the business is his.", "He was in love with Amanda.", "He hated Barbara.", "He wanted the house."]),
    ],
  },
  {
    title: "Claudia",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Finally, the inspector questions Claudia. Listen and answer the questions.",
    questions: [
      hearing(track("8.6"))("What did Claudia do after dinner?", ["She had a bath and went to bed.", "She played cards.", "She went for a walk.", "She worked in the library."]),
      hearing(track("8.6"))("What time did she go to bed?", ["About 11 o'clock", "About 12 o'clock", "About half past eleven", "About ten"]),
      hearing(track("8.6"))("What did she hear at about 12 o'clock?", ["Somebody go into Jeremy's room", "A car", "Somebody in the garden", "Nothing"]),
      hearing(track("8.6"))("Did she see Amanda?", ["No, she didn't.", "Yes, she did.", "Yes, in the garden.", "Yes, in the library."]),
      hearing(track("8.6"))("Why was Claudia angry with Jeremy?", ["He didn't leave his wife and marry her.", "He didn't pay her.", "He was a bad boss.", "He sold the business."]),
    ],
  },
  {
    title: "Regular or irregular?",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen. Choose the past simple and the negative.",
    questions: [
      gaps(track("8.8"), [
        ["arrive — arrived — ___ arrive", "didn't", "don't", "wasn't"],
        ["close — ___ — didn't close", "closed", "close", "clost"],
        ["come — ___ — didn't come", "came", "comed", "come"],
        ["hate — ___ — didn't hate", "hated", "hate", "hat"],
        ["kill — ___ — didn't kill", "killed", "kill", "kilt"],
        ["sit — ___ — didn't sit", "sat", "sitted", "set"],
        ["sleep — ___ — didn't sleep", "slept", "sleeped", "slipped"],
        ["speak — ___ — didn't speak", "spoke", "speaked", "spoken"],
      ]),
    ],
  },
  {
    title: "Past simple",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("The inspector ___ at about 9.00.", ["arrived", "arrive", "arrives", "did arrive"]),
      say("They went into the library and ___ down.", ["sat", "sit", "sitted", "seat"]),
      say("___ you hear anything during the night?", ["Did", "Were", "Do", "Was"]),
      say("No, I ___ hear anything.", ["didn't", "wasn't", "don't", "not"]),
      say("What time did you ___ up?", ["get", "got", "gets", "getting"]),
      say("I ___ him in bed. He was dead.", ["found", "find", "finded", "founded"]),
      say("Where ___ you at midnight?", ["were", "did", "was", "do"]),
      say("She ___ in bed for half an hour.", ["read", "readed", "reads", "red"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Nobody *speaked.", "speak → spoke."),
      mistake("I didn't *saw anybody.", "didn't + base form: see."),
      mistake("*Did you angry with him?", "be: Were you angry?"),
      mistake("We *sleeped in different rooms.", "sleep → slept."),
      mistake("What time *you went to bed?", "What time did you go…?"),
      mistake("He *killed not his partner.", "He didn't kill…"),
    ],
  },
  {
    title: "The missing necklace",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Answer the questions.",
    questions: [
      read("Why did Mrs Karimova have a party?", ["It was her fiftieth birthday.", "It was New Year's Eve.", "It was her daughter's wedding.", "She had a new house."]),
      read("When did she see that her necklace wasn't there?", ["At 11 p.m.", "The next morning", "At half past nine", "At about ten"]),
      read("Who was with Laylo all evening?", ["Botir", "Dilnoza", "Mrs Karimova", "The inspector"]),
      read("Where is the bathroom?", ["Downstairs", "Upstairs", "In the garden", "Next to the bedroom"]),
      read("Who do you think took the necklace?", ["Dilnoza", "Laylo", "Botir", "Mrs Karimova"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the story again. Are the sentences true or false?",
    questions: [
      tf("Six friends came to the party.", true),
      tf("The inspector arrived on Saturday evening.", false, "He arrived the next morning."),
      tf("Laylo went upstairs.", false, "She didn't go upstairs."),
      tf("Botir went to the kitchen at about ten.", true),
      tf("Dilnoza said she didn't see anybody.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What did you do after dinner?",
      "Did you hear anything during the night?",
      "I didn't kill him.",
      "She found him dead in his bed.",
      "We slept in different rooms.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with the past forms.",
    questions: phrases([
      "Inspector Granger arrived.",
      "They went into the library and sat down.",
      "I heard the door. I thought it was Jeremy.",
      "I read in bed and then I went to sleep.",
      "Did you love him? — No. I hated him.",
    ]),
  },
];
