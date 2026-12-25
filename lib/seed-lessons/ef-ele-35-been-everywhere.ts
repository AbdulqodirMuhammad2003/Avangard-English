/**
 * EF-ELE (English File Elementary), 35-dars — «He's been everywhere!».
 * Noto'g'ri fe'llar (been, done, eaten, spoken, sung, lost, met, won),
 * xorijiy restoran turlari, unli tovushlar.
 * Grammatika: present perfect yoki past simple?
 * English File 4th ed. Elementary, 12B asosida: tinglash mashqlarida kitob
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

export const EF_ELE_35_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🌍", "been", "biːn|biin", "fe'l", "Bo'lgan, borgan (be — was/were — been)", "Past participle of be (and go = visit).", "Have you been to the new Thai restaurant? — Yes, I have. I went there last week.", "Yangi tay restoraniga borganmisan? — Ha. O'tgan hafta borgandim."),
      w("✅", "done", "dʌn|dan", "fe'l", "Qilgan (do — did — done)", "Past participle of do.", "Have you done any sport recently?", "Yaqinda biror sport bilan shug'ullandingmi?"),
      w("🍣", "eaten", "ˈiːtn|iitn", "fe'l", "Yegan (eat — ate — eaten)", "Past participle of eat.", "Have you ever eaten Japanese food?", "Hech yapon taomini yeganmisan?"),
      w("🗣️", "spoken", "ˈspəʊkən|spoukan", "fe'l", "Gaplashgan (speak — spoke — spoken)", "Past participle of speak.", "Have you ever spoken to a famous person?", "Hech mashhur odam bilan gaplashganmisan?"),
      w("🎤", "sung", "sʌŋ|sang", "fe'l", "Kuylagan (sing — sang — sung)", "Past participle of sing.", "Have you ever sung something in public?", "Hech odamlar oldida biror narsa kuylaganmisan?"),
      w("😟", "lost", "lɒst|lost", "fe'l", "Yo'qotgan (lose — lost — lost)", "Past participle of lose.", "Have you ever lost your phone?", "Hech telefoningni yo'qotganmisan?"),
      w("🤝", "met", "met|met", "fe'l", "Tanishgan, uchrashgan (meet — met — met)", "Past participle of meet.", "I've met a lot of interesting people.", "Ko'p qiziqarli odamlar bilan tanishganman."),
      w("🏆", "won", "wʌn|wan", "fe'l", "Yutgan (win — won — won)", "Past participle of win.", "Have you ever won a cup or a medal?", "Hech kubok yoki medal yutganmisan?"),
      w("📦", "got", "ɡɒt|got", "fe'l", "Olgan (get — got — got)", "Past participle of get (British English).", "I've got up really late today.", "Bugun juda kech turdim."),
      w("🍽️", "had", "hæd|hed", "fe'l", "Yegan, bo'lgan (have — had — had)", "Past participle of have.", "Have you ever had very long hair?", "Hech juda uzun sochli bo'lganmisan?"),
      w("🕐", "recently", "ˈriːsntli|riisntli", "ravish", "Yaqinda", "A short time ago.", "Have you been to the cinema recently?", "Yaqinda kinoga bordingmi?"),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🥢", "Chinese", "ˌtʃaɪˈniːz|chayniiz", "sifat", "Xitoy (taomi, restorani)", "From China.", "What about Chinese then?", "Unda xitoy restorani-chi?"),
      w("🍛", "Indian", "ˈɪndiən|indian", "sifat", "Hind", "From India.", "How about that Indian restaurant near the station?", "Vokzal yonidagi anavi hind restorani qalay?"),
      w("🍜", "Thai", "taɪ|tay", "sifat", "Tay", "From Thailand.", "There's a new Thai place. It opened really recently.", "Yangi tay restorani bor. Yaqinda ochilgan."),
      w("🌮", "Mexican", "ˈmeksɪkən|meksikan", "sifat", "Meksika", "From Mexico.", "Have you been to the Mexican restaurant?", "Meksika restoraniga borganmisan?"),
      w("🥗", "Greek", "ɡriːk|griik", "sifat", "Yunon", "From Greece.", "The Acropolis? That Greek place?", "«Akropol»mi? Anavi yunon restorani?"),
      w("🍕", "Italian", "ɪˈtæliən|italian", "sifat", "Italyan", "From Italy.", "Italian food is popular all over the world.", "Italyan taomlari butun dunyoda mashhur."),
      w("🥙", "Turkish", "ˈtɜːkɪʃ|tookish", "sifat", "Turk", "From Turkey.", "There's a good Turkish café in our street.", "Ko'chamizda yaxshi turk kafesi bor."),
      w("🍱", "Japanese", "ˌdʒæpəˈniːz|jepaniiz", "sifat", "Yapon", "From Japan.", "I've never tried Japanese food.", "Hech qachon yapon taomini tatib ko'rmaganman."),
      w("🥘", "Spanish", "ˈspænɪʃ|spenish", "sifat", "Ispan", "From Spain.", "Paella is a Spanish dish.", "Paelya — ispan taomi."),
      w("🥐", "French", "frentʃ|french", "sifat", "Fransuz", "From France.", "We had lunch in a French café.", "Fransuz kafesida tushlik qildik."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("😤", "annoying", "əˈnɔɪɪŋ|anoying", "sifat", "Asabga tegadigan, zerikarli", "Making you a little angry.", "He's so annoying!", "U juda asabga tegadi!"),
      w("🤦", "ridiculous", "rɪˈdɪkjələs|ridikyulas", "sifat", "Bema'ni, kulgili", "Very silly.", "Oh, this is ridiculous!", "Voy, bu bema'nilik!"),
      w("🆕", "somewhere new", "ˌsʌmweə ˈnjuː|samwea nyuu", "ibora", "Yangi bir joy", "A place you haven't been to before.", "Let's try somewhere new.", "Yangi bir joyni sinab ko'raylik."),
      w("🔒", "close", "kləʊz|klouz", "fe'l", "Yopilmoq", "Stop working as a business.", "The restaurant is going to close next month.", "Restoran kelasi oy yopiladi."),
      w("🎉", "the end of term", "ði ˌend əv ˈtɜːm|zi end av toom", "ibora", "Semestr oxiri", "The last days before the school holidays.", "We can celebrate that it's nearly the end of term.", "Semestr tugashiga oz qolganini nishonlashimiz mumkin."),
      w("🏃", "go out for dinner", "ˌɡəʊ ˌaʊt fə ˈdɪnə|gou aut fa dina", "ibora", "Kechki ovqatga tashqariga chiqmoq", "Have dinner in a restaurant.", "Let's go out for dinner next Saturday.", "Kelasi shanba kechki ovqatga chiqaylik."),
      w("👨‍🍳", "cook dinner", "ˌkʊk ˈdɪnə|kuk dina", "ibora", "Kechki ovqat pishirmoq", "Make the evening meal.", "OK, Joe, here's the answer. You cook dinner for us!", "Mayli, Jo, mana javob. Sen bizga kechki ovqat pishirasan!"),
      w("📱", "miss", "mɪs|mis", "fe'l", "O'tkazib yubormoq", "Not see, do or go to something.", "Did you miss anything important?", "Biror muhim narsani o'tkazib yubordingmi?"),
      w("🥇", "medal", "ˈmedl|medl", "ot", "Medal", "A small round piece of metal you get for winning.", "She won a gold medal.", "U oltin medal yutdi."),
      w("🎤", "in public", "ɪn ˈpʌblɪk|in pablik", "ibora", "Odamlar oldida", "Where a lot of people can see you.", "I'm too shy to sing in public.", "Odamlar oldida kuylashga juda uyalaman."),
    ],
  },
];

const CHAT = `Dilshod: Have you ever been to Khiva?
Sevara: Yes, I have. I went there two years ago with my class.
Dilshod: Did you like it?
Sevara: I loved it! We walked round the old city and we climbed a minaret. Have you been there?
Dilshod: No, I haven't. But I've been to Bukhara twice. I went there last summer with my family.
Sevara: What did you do there?
Dilshod: We visited the Ark and we ate plov in a chaikhana. I've never eaten such good plov!
Sevara: Have you ever been abroad?
Dilshod: No, I haven't — not yet. But I'm going to go to Turkey next year.`;
const read = reading(CHAT);
const tf = trueFalse(CHAT);

export const EF_ELE_35_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Have you been to the new Thai restaurant? — Yes, I have. I went there last week.", ["Have you been to the new Thai restaurant? — Yes, I have. I went there last week.", "Did you go to the new Thai restaurant? — Yes, I did. I went there last week.", "Have you been to the new Thai restaurant? — No, I haven't. I'm going next week.", "Have you been to the new Indian restaurant? — Yes, I have. I went there last week."]),
      listen("When did you go there?", ["When did you go there?", "When have you been there?", "Where did you go?", "When do you go there?"]),
      listen("Have you ever lost your phone?", ["Have you ever lost your phone?", "Did you lose your phone?", "Have you ever lost your bag?", "Have you ever left your phone?"]),
      listen("I've never spoken to a famous person.", ["I've never spoken to a famous person.", "I've spoken to a famous person.", "I never spoke to a famous person.", "I've never seen a famous person."]),
      listen("He's so annoying!", ["He's so annoying!", "He's so amazing!", "She's so annoying!", "He's so boring!"]),
    ],
  },
  {
    title: "Where shall we go for dinner?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to four people trying to decide where to go for dinner. Answer the questions.",
    questions: [
      hearing(track("12.7"))("Why do they want to go out for dinner?", ["To celebrate that it's nearly the end of term", "It's Joe's birthday.", "They're hungry.", "A new restaurant opened."]),
      hearing(track("12.7"))("What does Joe say about Curry Up?", ["He's been there. It wasn't very good.", "He's never been there.", "It's fantastic.", "It's closed."]),
      hearing(track("12.7"))("When did Joe go to The Great Wall?", ["Last week", "Last month", "On Wednesday", "Yesterday"]),
      hearing(track("12.7"))("When did Joe go to Thai-Chi?", ["On Wednesday", "Last week", "Last month", "He hasn't been there."]),
      hearing(track("12.7"))("Who did Joe go to Mexican Wave with?", ["People from work", "His family", "Alison", "His girlfriend"]),
      hearing(track("12.7"))("Why can't they go to The Acropolis?", ["It closed a few months ago.", "Joe has been there.", "It's too expensive.", "It's full."]),
      hearing(track("12.7"))("What's the answer in the end?", ["Joe cooks dinner for them.", "They go to The Great Wall.", "They stay at home and order a takeaway.", "They go to Curry Up."]),
    ],
  },
  {
    title: "Infinitive and past participle",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the infinitives to the past participles.",
    questions: pairs([
      ["be|been", "do|done", "eat|eaten", "speak|spoken"],
      ["sing|sung", "lose|lost", "meet|met", "win|won"],
    ]),
  },
  {
    title: "Present perfect or past simple?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Have you been to Mexican Wave? — Yes, I have. I ___ there last month.", ["went", "have been", "go", "have gone"]),
      say("___ you ever been to Samarkand?", ["Have", "Did", "Were", "Do"]),
      say("When ___ you go there?", ["did", "have", "were", "do"]),
      say("I ___ my phone yesterday.", ["lost", "have lost", "lose", "losed"]),
      say("I ___ never eaten Japanese food.", ["'ve", "did", "was", "'m"]),
      say("She ___ a medal last year.", ["won", "has won", "wins", "winned"]),
      say("Have you seen the film? — Yes, I ___ it on Saturday.", ["saw", "have seen", "see", "seen"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the present perfect or past simple.",
    questions: written([
      ["I've ___ to Bukhara twice. (be)", "been"],
      ["We ___ Bukhara last summer. (visit)", "visited"],
      ["Have you ever ___ in public? (sing)", "sung"],
      ["What ___ you do at the weekend?", "did"],
      ["She has never ___ to a famous person. (speak)", "spoken"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I've *went to London last year.", "Specific past time → I went to London last year."),
      mistake("*Did you ever eaten sushi?", "Have you ever eaten…?"),
      mistake("When *have you met your wife?", "When → past simple: When did you meet…?"),
      mistake("I've never *spoke to a famous person.", "Past participle → spoken."),
      mistake("She *has won a medal in 2020.", "Specific time (in 2020) → She won."),
    ],
  },
  {
    title: "Vowel sounds",
    skill: "Pronunciation",
    kind: "choice",
    instructions: "Choose the past participle with the same vowel sound.",
    questions: [
      say("done — /ʌ/ up", ["sung", "lost", "seen", "met"]),
      say("lost — /ɒ/ clock", ["got", "won", "read", "left"]),
      say("seen — /iː/ tree", ["eaten", "met", "given", "done"]),
      say("spoken — /əʊ/ phone", ["told", "bought", "lost", "done"]),
      say("bought — /ɔː/ horse", ["fallen", "got", "spoken", "won"]),
    ],
  },
  {
    title: "Have you been to Khiva?",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the conversation. Answer the questions.",
    questions: [
      read("When did Sevara go to Khiva?", ["Two years ago", "Last summer", "Last week", "She hasn't been there."]),
      read("How many times has Dilshod been to Bukhara?", ["Twice", "Once", "Never", "Three times"]),
      read("What did Dilshod eat in a chaikhana?", ["Plov", "Shashlik", "Somsa", "Bread"]),
      read("Where is Dilshod going to go next year?", ["Turkey", "Khiva", "Bukhara", "Samarkand"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the conversation again. Are the sentences true or false?",
    questions: [
      tf("Dilshod has been to Khiva.", false, "No, he hasn't."),
      tf("Sevara climbed a minaret in Khiva.", true),
      tf("Dilshod went to Bukhara with his family.", true),
      tf("Dilshod has been abroad.", false, "Not yet."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Have you been to the cinema recently?",
      "What did you see?",
      "I went there last week.",
      "Have you ever won a medal?",
      "Let's try somewhere new.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Have you been to the new Thai restaurant?",
      "Yes, I have. I went there last week.",
      "Have you ever sung something in public?",
      "When did you go there? Did you like it?",
      "He's so annoying!",
    ]),
  },
];
