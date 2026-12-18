/**
 * EF-ELE (English File Elementary), 21-dars — «Happy New Year?» +
 * Practical English 4 «Asking the way».
 * Noto'g'ri fe'llar (went, had, got, bought …), go / have / get iboralari,
 * yo'l so'rash va ko'rsatish (turn left, go straight on, traffic lights …).
 * Grammatika: Past Simple — noto'g'ri fe'llar.
 * English File 4th ed. Elementary, 7C va PE4 asosida: tinglash mashqlarida
 * kitob treklari (yopiq ombordan), Practical English videolari — YouTube
 * havolalari. Mashq matnlari o'zimizniki.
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
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const EF_ELE_21_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🚶", "went", "went|went", "fe'l", "Bordi (go)", "The past of go.", "What did you do? — We went to a party.", "Nima qildinglar? — Bazmga bordik."),
      w("🍽️", "had", "hæd|hed", "fe'l", "Ega edi; yedi (have)", "The past of have.", "I had a fantastic New Year's Eve.", "Yangi yil kechasini ajoyib o'tkazdim."),
      w("🚕", "got", "ɡɒt|got", "fe'l", "Yetib keldi; oldi (get)", "The past of get.", "We got there at about eleven.", "U yerga soat o'n birlarda yetib keldik."),
      w("🛍️", "bought", "bɔːt|boot", "fe'l", "Sotib oldi (buy)", "The past of buy.", "I bought a new watch the next day.", "Ertasi kuni yangi soat sotib oldim."),
      w("🏃", "came", "keɪm|keym", "fe'l", "Keldi (come)", "The past of come.", "Just before midnight people came out again.", "Yarim tundan sal oldin odamlar yana chiqishdi."),
      w("🥤", "drank", "dræŋk|drenk", "fe'l", "Ichdi (drink)", "The past of drink.", "We drank tea and talked.", "Choy ichib, gaplashdik."),
      w("🔍", "found", "faʊnd|faund", "fe'l", "Topdi (find)", "The past of find.", "I found my phone in the car.", "Telefonimni mashinadan topdim."),
      w("🧠", "knew", "njuː|nyuu", "fe'l", "Bilardi (know)", "The past of know.", "I knew exactly what music to play.", "Qanday musiqa qo'yishni aniq bilardim."),
      w("💬", "said", "sed|sed", "fe'l", "Aytdi (say)", "The past of say.", "A man said there was a problem.", "Bir kishi muammo borligini aytdi."),
      w("🛗", "took", "tʊk|tuk", "fe'l", "Oldi; mindi (take)", "The past of take.", "I took the lift down to the car park.", "Liftda avtoturargohga tushdim."),
      w("🤔", "thought", "θɔːt|soot", "fe'l", "O'yladi (think)", "The past of think.", "I thought it was midnight.", "Yarim tun bo'ldi deb o'yladim."),
      w("👗", "wore", "wɔː|woo", "fe'l", "Kiydi (wear)", "The past of wear.", "She wore a beautiful white dress.", "U chiroyli oq ko'ylak kiydi."),
      w("🙅", "couldn't", "ˈkʊdnt|kudnt", "fe'l", "Qila olmadi (can't)", "The past of can't.", "The lift stopped and I couldn't get out.", "Lift to'xtab qoldi va chiqa olmadim."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🥳", "have a good time", "ˌhæv ə ˌɡʊd ˈtaɪm|hev a gud taym", "ibora", "Yaxshi vaqt o'tkazmoq", "Enjoy yourself.", "Did you have a good time?", "Yaxshi vaqt o'tkazdingmi?"),
      w("🏠", "get home", "ˌɡet ˈhəʊm|get houm", "ibora", "Uyga yetib bormoq", "Arrive at your house.", "What time did you get home?", "Uyga soat nechada yetib bording?"),
      w("🚕", "get a taxi", "ˌɡet ə ˈtæksi|get a teksi", "ibora", "Taksiga o'tirmoq", "Take a taxi.", "We decided to get a taxi back to the hotel.", "Mehmonxonaga taksida qaytishga qaror qildik."),
      w("🌃", "go out", "ˌɡəʊ ˈaʊt|gou aut", "ibora", "Ko'chaga chiqmoq, sayrga chiqmoq", "Leave your house to have fun.", "Do you go out on New Year's Eve?", "Yangi yil kechasi ko'chaga chiqasanmi?"),
      w("🎆", "fireworks", "ˈfaɪəwɜːks|fayawooks", "ot", "Mushakbozlik", "Colourful lights that explode in the sky.", "We watched the amazing fireworks.", "Ajoyib mushakbozlikni tomosha qildik."),
      w("🕛", "midnight", "ˈmɪdnaɪt|midnayt", "ot", "Yarim tun", "Twelve o'clock at night.", "Where were you at midnight?", "Yarim tunda qayerda eding?"),
      w("🔢", "countdown", "ˈkaʊntdaʊn|kauntdaun", "ot", "Teskari sanoq", "Counting backwards: ten, nine, eight…", "Then the countdown started — ten, nine, eight…", "Keyin teskari sanoq boshlandi — o'n, to'qqiz, sakkiz…"),
      w("✨", "memorable", "ˈmemərəbl|memarabl", "sifat", "Unutilmas", "Special, so you remember it.", "It was a memorable New Year's Eve.", "Bu unutilmas Yangi yil kechasi edi."),
      w("🛗", "lift", "lɪft|lift", "ot", "Lift", "A machine that takes people up and down in a building.", "I was the only person in the lift.", "Liftda yolg'iz o'zim edim."),
      w("😵", "stupid", "ˈstjuːpɪd|styuupid", "sifat", "Ahmoqona", "Not clever.", "I felt really stupid.", "O'zimni juda ahmoqdek his qildim."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("⬅️", "turn left", "ˌtɜːn ˈleft|toon left", "ibora", "Chapga burilmoq", "Go to the left.", "Turn left at the traffic lights.", "Svetoforda chapga buriling."),
      w("➡️", "turn right", "ˌtɜːn ˈraɪt|toon rayt", "ibora", "O'ngga burilmoq", "Go to the right.", "Turn right at the end of the street.", "Ko'cha oxirida o'ngga buriling."),
      w("⬆️", "go straight on", "ˌɡəʊ ˌstreɪt ˈɒn|gou streyt on", "ibora", "To'g'riga yurmoq", "Don't turn — continue in the same direction.", "Go straight on for about 200 metres.", "Taxminan 200 metr to'g'riga yuring."),
      w("🚦", "traffic lights", "ˈtræfɪk laɪts|trefik layts", "ot", "Svetofor", "Red, yellow and green lights for cars.", "Stop at the traffic lights.", "Svetoforda to'xtang."),
      w("⛪", "go past", "ˌɡəʊ ˈpɑːst|gou paast", "ibora", "Yonidan o'tib ketmoq", "Walk by a place without stopping.", "Go past the church.", "Cherkov yonidan o'tib keting."),
      w("🔚", "at the end of the street", "ət ði ˌend əv ðə ˈstriːt|at zi end av za striit", "ibora", "Ko'cha oxirida", "Where the street finishes.", "The museum is at the end of the street.", "Muzey ko'cha oxirida."),
      w("📐", "on the corner", "ɒn ðə ˈkɔːnə|on za koona", "ibora", "Burchakda", "Where two streets meet.", "The café is on the corner.", "Kafe burchakda."),
      w("↔️", "opposite", "ˈɒpəzɪt|opazit", "predlog", "Qarshisida", "On the other side of the street.", "The bank is opposite the station.", "Bank vokzal qarshisida."),
      w("🌉", "bridge", "brɪdʒ|brij", "ot", "Ko'prik", "It goes over a river.", "The Millennium Bridge is only for people.", "Mingyillik ko'prigi faqat piyodalar uchun."),
      w("🙋", "Excuse me", "ɪkˈskjuːz miː|ikskyuuz mii", "ibora", "Kechirasiz (murojaat)", "Say this to start talking to a stranger.", "Excuse me, is the Tate Modern near here?", "Kechirasiz, Teyt Modern shu yaqindami?"),
      w("👀", "You can't miss it", "juː ˌkɑːnt ˈmɪs ɪt|yuu kaant mis it", "ibora", "Adashmaysiz (darrov ko'rasiz)", "It's very easy to find.", "It's a very big building — you can't miss it.", "Juda katta bino — darrov ko'rasiz."),
      w("🔁", "Can you say that again", "kən juː ˌseɪ ðæt əˈɡen|kan yuu sey zet agen", "ibora", "Qaytarib ayta olasizmi?", "Ask somebody to repeat.", "Sorry, can you say that again, please?", "Kechirasiz, qaytarib ayta olasizmi?"),
    ],
  },
];

const STORY = `MY WORST NEW YEAR'S EVE
Last year my wife and I went to my parents' house for New Year's Eve. We got there at about 9 p.m. My mother made plov, and we had dinner together. At about half past eleven, my brother said, "Let's go to the city centre and watch the fireworks!"
So we got a taxi. But the streets were full of cars, and the taxi couldn't move. At midnight we were still in the taxi! We didn't see the fireworks — we only heard them. The driver laughed and said, "Happy New Year!" We got home at 2 a.m. We were tired, but in the end we had a good time — it was a memorable night!`;
const read = reading(STORY);
const tf = trueFalse(STORY);

export const EF_ELE_21_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("What did you do? — We went to a party.", ["What did you do? — We went to a party.", "What do you do? — We go to a party.", "What did you do? — We had a party.", "Where did you go? — We went to a party."]),
      listen("Did you have a good time?", ["Did you have a good time?", "Do you have a good time?", "Did you have a good night?", "Did you have time?"]),
      listen("Turn left at the traffic lights.", ["Turn left at the traffic lights.", "Turn right at the traffic lights.", "Turn left at the end of the street.", "Go straight on at the traffic lights."]),
      listen("What time did you get home?", ["What time did you get home?", "What time did you go home?", "What time do you get home?", "When did you get home?"]),
      listen("Sorry, can you say that again, please?", ["Sorry, can you say that again, please?", "Sorry, can you say it again, please?", "Sorry, can you speak again, please?", "Sorry, can you help me, please?"]),
    ],
  },
  {
    title: "Irregular verbs",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the verbs. Choose the past form.",
    questions: [
      gaps(track("7.14"), [
        ["buy — ___", "bought", "buyed", "brought"],
        ["can — ___", "could", "canned", "can't"],
        ["come — ___", "came", "comed", "come"],
        ["drink — ___", "drank", "drunk", "drinked"],
        ["feel — ___", "felt", "feeled", "fell"],
        ["find — ___", "found", "finded", "fined"],
        ["get — ___", "got", "getted", "gave"],
        ["go — ___", "went", "goed", "gone"],
        ["have — ___", "had", "haved", "has"],
        ["know — ___", "knew", "knowed", "new"],
        ["put on — ___", "put on", "putted on", "puts on"],
        ["say — ___", "said", "sayed", "saw"],
        ["take — ___", "took", "taked", "taken"],
        ["think — ___", "thought", "thinked", "taught"],
        ["wear — ___", "wore", "weared", "were"],
      ]),
    ],
  },
  {
    title: "Denisa's New Year's Eve",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Denisa talk about a memorable New Year's Eve. Answer the questions.",
    questions: [
      hearing(track("7.17"))("Where was Denisa?", ["In Rio", "In Slovakia", "In Iceland", "In London"]),
      hearing(track("7.17"))("Who was she with?", ["Her boyfriend Marcelo", "Her parents", "Some friends from work", "Her sister"]),
      hearing(track("7.17"))("Why do people wear white clothes on New Year's Eve in Brazil?", ["White is a symbol of peace.", "It's very hot.", "It's the colour of the sea.", "It's a symbol of money."]),
      hearing(track("7.17"))("Who bought her white dress?", ["Marcelo's mother", "Marcelo", "Denisa", "Her friend"]),
      hearing(track("7.17"))("How did they go to Copacabana?", ["By bus", "By taxi", "By car", "On foot"]),
      hearing(track("7.17"))("What did they dance at the show?", ["Samba", "Tango", "Salsa", "Pop"]),
      hearing(track("7.17"))("What did they do after the fireworks?", ["They went to a different beach and had a swim.", "They went to another party.", "They went home.", "They had dinner."]),
    ],
  },
  {
    title: "A memorable New Year's Eve",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the questions. Choose the missing word.",
    questions: [
      gaps(track("7.18"), [
        ["What year ___ it?", "was", "were", "did"],
        ["Where ___ you?", "were", "was", "did"],
        ["Who ___ you with?", "were", "did", "was"],
        ["Where ___ you have dinner?", "did", "were", "was"],
        ["What did you ___?", "wear", "wore", "wearing"],
        ["What did you do ___ midnight?", "before", "after", "at"],
        ["What did you do ___ midnight?", "at", "before", "after"],
        ["What did you do ___ midnight?", "after", "at", "before"],
        ["How ___ the weather?", "was", "were", "did"],
        ["What time did you ___ to bed?", "go", "went", "get"],
        ["Did you ___ a good time?", "have", "had", "get"],
      ]),
    ],
  },
  {
    title: "Past simple: irregular verbs",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I ___ to a hotel with some friends.", ["went", "goed", "go", "gone"]),
      say("We ___ there at about eleven.", ["got", "getted", "get", "gotted"]),
      say("She ___ a lovely dress.", ["wore", "weared", "wear", "worn"]),
      say("I didn't ___ my phone.", ["have", "had", "has", "having"]),
      say("What ___ you do after midnight?", ["did", "were", "do", "was"]),
      say("Did you find your keys? — Yes, I ___.", ["did", "found", "do", "was"]),
      say("He ___ a new watch the next day.", ["bought", "buyed", "brought", "buy"]),
      say("I ___ it was midnight, but it wasn't.", ["thought", "thinked", "taught", "think"]),
    ],
  },
  {
    title: "went, had or got?",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write went, had or got.",
    questions: written([
      ["We ___ to a really expensive restaurant.", "went"],
      ["It ___ a bar on the top floor.", "had"],
      ["We ___ a taxi back to the hotel.", "got"],
      ["I ___ a fantastic time.", "had"],
      ["They ___ home at 2 a.m.", "got"],
      ["She ___ out with her friends.", "went"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("We *goed to a party.", "go → went."),
      mistake("Did you *had a good time?", "Did + base form: have."),
      mistake("I didn't *went out last night.", "didn't + go."),
      mistake("She *buyed a new dress.", "buy → bought."),
      mistake("What *you did at midnight?", "What did you do…?"),
      mistake("They *knowed the answer.", "know → knew."),
    ],
  },
  {
    title: "Directions",
    skill: "Vocabulary",
    kind: "audiotext",
    instructions: "Watch the video with direction words. Answer the questions.",
    questions: [
      hearing(yt("RWuZhGYT3Pg"))("Which phrase is NOT in the video?", ["take the bus", "turn left", "go straight on", "at the traffic lights"]),
      hearing(yt("RWuZhGYT3Pg"))("Which word is NOT in the video?", ["a station", "a bridge", "opposite", "on the corner"]),
    ],
  },
  {
    title: "A free morning",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch Rob and Jenny. Answer the questions.",
    questions: [
      hearing(yt("IFfOF-xwz0Y"))("What do Rob and Jenny want to do on their free morning?", ["Rent bikes", "Go shopping", "Go to the office", "Take a bus tour"]),
      hearing(yt("IFfOF-xwz0Y"))("Who phones?", ["Daniel", "Eddie", "Karen", "Jenny's mother"]),
      hearing(yt("IFfOF-xwz0Y"))("Who has an interview at the Tate Modern?", ["Rob — with an artist", "Jenny — with an artist", "Rob — with an architect", "Daniel — with a director"]),
      hearing(yt("IFfOF-xwz0Y"))("Where do Rob and Jenny decide to meet?", ["Outside the Tate Modern", "At the hotel", "At the office", "On the bridge"]),
      hearing(yt("IFfOF-xwz0Y"))("What time do they decide to meet?", ["At twelve o'clock", "At ten o'clock", "At half past twelve", "At one o'clock"]),
    ],
  },
  {
    title: "Asking the way",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch Jenny asking the way. Answer the questions.",
    questions: [
      hearing(yt("7EYOpQrIQVQ"))("What does the first person say?", ["Sorry, I don't live here.", "Go straight on.", "It's opposite the station.", "Take a taxi."]),
      hearing(yt("7EYOpQrIQVQ"))("What does the second person know?", ["It's near here, but not exactly where.", "Exactly where it is.", "Nothing at all.", "The bus number."]),
      hearing(yt("7EYOpQrIQVQ"))("Where does Jenny have to turn left?", ["At the traffic lights", "At the church", "At the end of the street", "At the bridge"]),
      hearing(yt("7EYOpQrIQVQ"))("What does Jenny go past?", ["The church", "The station", "The bank", "The museum"]),
      hearing(yt("7EYOpQrIQVQ"))("What does Jenny ask?", ["Sorry, can you say that again, please?", "Is it far?", "How much is it?", "Can I walk there?"]),
    ],
  },
  {
    title: "On the South Bank",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Watch Rob and Jenny on the South Bank. Answer the questions.",
    questions: [
      hearing(yt("4CBE1V70qbA"))("What's special about the Millennium Bridge?", ["It's only for people.", "It's only for cars.", "It's very old.", "It's the longest bridge in London."]),
      hearing(yt("4CBE1V70qbA"))("Who did Rob interview last year?", ["The architect of the bridge", "A theatre director", "An artist", "A Shakespeare actor"]),
      hearing(yt("4CBE1V70qbA"))("Why isn't Jenny very interested in Shakespeare?", ["She studied too much Shakespeare in college.", "She doesn't like the theatre.", "She doesn't understand it.", "She never studied it."]),
      hearing(yt("4CBE1V70qbA"))("What does Daniel invite Jenny to?", ["Lunch", "Dinner", "A concert", "A meeting"]),
      hearing(yt("4CBE1V70qbA"))("What was the Tate Modern before?", ["A power station", "A theatre", "A hotel", "A bridge"]),
    ],
  },
  {
    title: "My worst New Year's Eve",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Answer the questions.",
    questions: [
      read("Where did they have dinner?", ["At the writer's parents' house", "In a restaurant", "In the city centre", "In a hotel"]),
      read("Whose idea was it to watch the fireworks?", ["The writer's brother", "The writer's wife", "The writer's mother", "The taxi driver"]),
      read("Why couldn't the taxi move?", ["The streets were full of cars.", "It was very cold.", "The driver was tired.", "There was snow."]),
      read("What time did they get home?", ["At 2 a.m.", "At midnight", "At 9 p.m.", "At half past eleven"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the story again. Are the sentences true or false?",
    questions: [
      tf("They got to the house at about 9 p.m.", true),
      tf("They went to the city centre by bus.", false, "They got a taxi."),
      tf("They saw the fireworks.", false, "They didn't see them — they only heard them."),
      tf("The driver said 'Happy New Year!'", true),
      tf("In the end they had a good time.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What did you do on New Year's Eve?",
      "We went to a party.",
      "Did you have a good time?",
      "Turn left at the traffic lights.",
      "Go past the church and go straight on.",
    ]),
  },
  {
    title: "Say it",
    skill: "Speaking",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Copy the rhythm.",
    questions: phrases([
      "Excuse me, is the Tate Modern near here?",
      "Go straight on and turn left at the traffic lights.",
      "Sorry, can you say that again, please?",
      "Where were you at midnight?",
      "What time did you go to bed?",
    ]),
  },
];
