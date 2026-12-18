/**
 * EF-ELE (English File Elementary), 24-dars — «Room 333».
 * Joy va harakat predloglari (behind, between, across, through …),
 * arvoh hikoyasi so'zlari (ghost, haunted, frightened …), o'qilmaydigan harflar.
 * Grammatika: there was / there were.
 * English File 4th ed. Elementary, 8C asosida: tinglash mashqlarida kitob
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

export const EF_ELE_24_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("📦", "in", "ɪn|in", "predlog", "Ichida", "Inside something.", "The keys are in my bag.", "Kalitlar sumkamda."),
      w("📕", "on", "ɒn|on", "predlog", "Ustida", "Touching the top of something.", "Your phone is on the table.", "Telefoning stol ustida."),
      w("🐈", "under", "ˈʌndə|anda", "predlog", "Ostida", "Below something.", "The cat is under the bed.", "Mushuk karavot ostida."),
      w("🚗", "in front of", "ɪn ˈfrʌnt əv|in frant av", "predlog", "Oldida", "Before something, facing it.", "There's a car in front of the hotel.", "Mehmonxona oldida mashina bor."),
      w("🌳", "behind", "bɪˈhaɪnd|bihaynd", "predlog", "Orqasida", "At the back of something.", "There's a garden behind the house.", "Uyning orqasida bog' bor."),
      w("↔️", "between", "bɪˈtwiːn|bitwiin", "predlog", "Orasida", "In the middle of two things.", "The hotel is between Hyde Park and Regent's Park.", "Mehmonxona Hayd-park va Rijent-park orasida."),
      w("🏛️", "opposite", "ˈɒpəzɪt|opazit", "predlog", "Qarshisida", "On the other side, facing something.", "The Langham is opposite the BBC.", "Lengem BBC qarshisida joylashgan."),
      w("👫", "next to", "ˈnekst tə|nekst ta", "predlog", "Yonida", "Very near, at the side.", "Sit next to me.", "Yonimga o'tir."),
      w("⬆️", "above", "əˈbʌv|abav", "predlog", "Tepasida, yuqorisida", "Higher than something.", "There were noises from the room above us.", "Ustimizdagi xonadan shovqinlar keldi."),
      w("⬇️", "below", "bɪˈləʊ|bilou", "predlog", "Pastida", "Lower than something.", "The kitchen is below the bedroom.", "Oshxona yotoqxona pastida."),
      w("📍", "near", "nɪə|nia", "predlog", "Yaqinida", "Not far from.", "Is there a bank near here?", "Shu yaqin atrofda bank bormi?"),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🌉", "across", "əˈkrɒs|akros", "predlog", "Orqali (bir tomondan ikkinchisiga)", "From one side to the other side.", "We walked across the bridge.", "Ko'prik orqali o'tdik."),
      w("🛤️", "along", "əˈlɒŋ|along", "predlog", "Bo'ylab", "From one end towards the other end.", "Walk along the river.", "Daryo bo'ylab yuring."),
      w("🚪", "through", "θruː|sruu", "predlog", "Orqali, ichidan", "In one side and out the other side.", "The ghost walks through the door.", "Arvoh eshik orqali o'tib ketadi."),
      w("🏠", "into", "ˈɪntuː|intuu", "predlog", "Ichiga", "Moving to the inside of a place.", "She ran into the room.", "U xonaga yugurib kirdi."),
      w("🏃", "out of", "ˈaʊt əv|aut av", "predlog", "Ichidan tashqariga", "Moving from the inside to the outside.", "He jumped out of the window.", "U derazadan sakrab chiqdi."),
      w("🧗", "up", "ʌp|ap", "predlog", "Yuqoriga", "Towards a higher place.", "Go up the stairs to the third floor.", "Zinapoyadan uchinchi qavatga chiqing."),
      w("🛝", "down", "daʊn|daun", "predlog", "Pastga", "Towards a lower place.", "I took the lift down to the car park.", "Liftda avtoturargohga tushdim."),
      w("🐎", "over", "ˈəʊvə|ouva", "predlog", "Ustidan oshib", "From one side to the other, higher than something.", "The horse jumped over the wall.", "Ot devordan oshib sakradi."),
      w("➰", "round", "raʊnd|raund", "predlog", "Atrofida", "In a circle.", "We walked round the castle.", "Qal'a atrofida aylandik."),
      w("➡️", "towards", "təˈwɔːdz|tawoodz", "predlog", "Tomon", "In the direction of.", "A man in Victorian clothes floated towards him.", "Viktoriya davri kiyimidagi odam unga tomon suzib keldi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("👻", "ghost", "ɡəʊst|goust", "ot", "Arvoh", "The spirit of a dead person.", "Do you believe in ghosts? Did you ever see a ghost?", "Arvohlarga ishonasanmi? Hech arvoh ko'rganmisan?"),
      w("🏚️", "haunted", "ˈhɔːntɪd|hoontid", "sifat", "Arvohli", "With ghosts in it.", "The hotel is haunted.", "Mehmonxonada arvohlar bor."),
      w("😨", "frightened", "ˈfraɪtnd|fraytnd", "sifat", "Qo'rqqan", "Afraid.", "To tell the truth, we were a little bit frightened.", "Rostini aytsam, biroz qo'rqib ketdik."),
      w("🧳", "guest", "ɡest|gest", "ot", "Mehmon", "A person who stays at a hotel or visits a house.", "The guest in room 332 woke up.", "332-xonadagi mehmon uyg'onib ketdi."),
      w("⏰", "wake up", "ˌweɪk ˈʌp|weyk ap", "fe'l", "Uyg'onmoq", "Stop sleeping.", "I usually wake up at seven.", "Odatda yettida uyg'onaman."),
      w("😴", "go back to sleep", "ˌɡəʊ ˌbæk tə ˈsliːp|gou bek ta sliip", "ibora", "Qayta uxlab qolmoq", "Start sleeping again.", "The noises stopped, so I tried to go back to sleep.", "Shovqin to'xtadi, shuning uchun qayta uxlashga urindim."),
      w("🛎️", "check out", "ˌtʃek ˈaʊt|chek aut", "ibora", "Mehmonxonadan chiqib ketmoq", "Pay and leave a hotel.", "We decided to check out of the hotel the same morning.", "Shu kuni ertalab mehmonxonadan chiqib ketishga qaror qildik."),
      w("🚰", "turn on", "ˌtɜːn ˈɒn|toon on", "ibora", "Yoqmoq, ochmoq", "Start a light, a tap, a TV, etc.", "Can you turn on the light, please?", "Chiroqni yoqib bera olasizmi?"),
      w("🔌", "turn off", "ˌtɜːn ˈɒf|toon of", "ibora", "O'chirmoq, yopmoq", "Stop a light, a tap, a TV, etc.", "Please turn off the TV.", "Iltimos, televizorni o'chir."),
      w("🚿", "tap", "tæp|tep", "ot", "Jo'mrak", "You turn it to get water.", "Suddenly the tap in the bathroom turned on.", "To'satdan vannaxonadagi jo'mrak ochilib ketdi."),
      w("🏨", "reception", "rɪˈsepʃn|risepshn", "ot", "Qabulxona (mehmonxonada)", "The desk at the front of a hotel.", "We went to reception and complained.", "Qabulxonaga borib, shikoyat qildik."),
      w("🤫", "island", "ˈaɪlənd|ayland", "ot", "Orol", "Land with water all round it (the s is silent).", "They live on a small island.", "Ular kichik orolda yashaydi."),
      w("⏳", "hour", "ˈaʊə|aua", "ot", "Soat (vaqt birligi)", "Sixty minutes (the h is silent).", "We waited for an hour.", "Bir soat kutdik."),
    ],
  },
];

const STORY = `THE OLD HOUSE ON THE HILL
When I was twelve, my family stayed in an old house in the mountains for a week. It was very big. There were eight bedrooms, and there was a long dark corridor between them. There wasn't any electricity, so in the evenings we used candles.
On the third night I woke up at about two o'clock. There was a strange noise above my room — like somebody walking. I took a candle and went up the stairs. There was a small door at the end of the corridor. I opened it and looked into the room. There weren't any people — but there was a very old cat sitting on a chair! It jumped off the chair, ran past me and went down the stairs. I went back to bed, but I couldn't go back to sleep.`;
const read = reading(STORY);
const tf = trueFalse(STORY);

export const EF_ELE_24_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Were there any ghosts? — No, but there was a strange noise.", ["Were there any ghosts? — No, but there was a strange noise.", "Are there any ghosts? — No, but there's a strange noise.", "Were there any ghosts? — Yes, and there was a strange noise.", "Was there a ghost? — No, but there was a strange noise."]),
      listen("Was there a TV? — No, there wasn't.", ["Was there a TV? — No, there wasn't.", "Is there a TV? — No, there isn't.", "Was there a TV? — Yes, there was.", "Were there any TVs? — No, there weren't."]),
      listen("The ghost walks through the door.", ["The ghost walks through the door.", "The ghost walks to the door.", "The guest walks through the door.", "The ghost walks past the door."]),
      listen("The hotel is opposite the BBC.", ["The hotel is opposite the BBC.", "The hotel is next to the BBC.", "The hotel is behind the BBC.", "The hotel is near the BBC."]),
      listen("We went back to sleep.", ["We went back to sleep.", "We went back to bed.", "We woke up.", "We couldn't sleep."]),
    ],
  },
  {
    title: "Two guests at The Langham",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to two guests at a haunted hotel in London. Answer the questions.",
    questions: [
      hearing(track("8.19"))("1 How many nights did the first guest stay?", ["Two", "One", "Three", "Five"]),
      hearing(track("8.19"))("1 What time did they wake up on the first night?", ["About 5.30", "About 3.00", "About midnight", "About 7.00"]),
      hearing(track("8.19"))("1 What was the noise like?", ["Somebody scratching the door with their fingers", "People moving a bed", "Somebody singing", "A dog barking"]),
      hearing(track("8.19"))("1 What was their room number?", ["332", "333", "323", "233"]),
      hearing(track("8.19"))("2 When did the second guest stay at the hotel?", ["In November last year", "Last summer", "In December", "Two years ago"]),
      hearing(track("8.19"))("2 Where did the noises come from?", ["The room above them", "The room next to them", "Outside the door", "The bathroom"]),
      hearing(track("8.19"))("2 What did the man at Reception say?", ["Nobody was in the room above.", "The room above was very noisy.", "They had a party upstairs.", "The guests above complained too."]),
      hearing(track("8.19"))("2 What did she do the same morning?", ["She checked out of the hotel.", "She changed rooms.", "She went back to sleep.", "She wrote to a newspaper."]),
    ],
  },
  {
    title: "there was / there were",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen and choose the missing word.",
    questions: [
      gaps(track("8.20"), [
        ["There ___ a strange noise outside our door.", "was", "were", "wasn't"],
        ["There ___ any more strange noises.", "weren't", "wasn't", "were"],
        ["We knew that people said there ___ ghosts.", "were", "was", "weren't"],
        ["There ___ anybody in that room last night.", "wasn't", "weren't", "was"],
      ]),
    ],
  },
  {
    title: "Silent letters",
    skill: "Pronunciation",
    kind: "match",
    instructions: "Match the words to their silent letter.",
    questions: pairs([
      ["could|l", "half|l", "island|s", "know|k"],
      ["listen|t", "hour|h", "write|w", "guest|u"],
    ]),
  },
  {
    title: "Prepositions of place",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct preposition.",
    questions: [
      say("The hotel is ___ Hyde Park and Regent's Park.", ["between", "opposite", "next", "across"]),
      say("The cat is sleeping ___ the bed.", ["under", "through", "along", "across"]),
      say("There were noises from the room ___ us.", ["above", "under", "into", "along"]),
      say("The car is ___ the house — you can see it from the window.", ["in front of", "behind", "into", "out of"]),
      say("Is there a café ___ here?", ["near", "next", "between", "towards"]),
    ],
  },
  {
    title: "Prepositions of movement",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the sentences to the prepositions.",
    questions: pairs([
      ["Walk ___ the bridge to the other side.|across", "The ghost walks ___ the door.|through", "He jumped ___ the window.|out of", "Walk ___ the river to the park.|along"],
      ["Go ___ the stairs to the top floor.|up", "The horse jumped ___ the wall.|over", "We walked ___ the castle in a circle.|round", "She ran ___ the room and closed the door.|into"],
    ]),
  },
  {
    title: "Past of there is / there are",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ a TV in the room? — No, there wasn't.", ["Was there", "Were there", "Is there", "Did there"]),
      say("There ___ two beds in our room.", ["were", "was", "are", "did"]),
      say("There ___ any people in the street.", ["weren't", "wasn't", "didn't", "aren't"]),
      say("___ any ghosts? — No, there weren't.", ["Were there", "Was there", "Did there", "Are there"]),
      say("There ___ a strange noise last night.", ["was", "were", "is", "had"]),
      say("There ___ anybody in the room.", ["wasn't", "weren't", "didn't", "not was"]),
    ],
  },
  {
    title: "Write was or were",
    skill: "Grammar",
    kind: "type",
    instructions: "Write was, wasn't, were or weren't.",
    questions: written([
      ["There ___ a lot of people at the party. (+)", "were"],
      ["There ___ a dishwasher in the kitchen. (−)", "wasn't"],
      ["___ there a garden? — Yes, there was.", "Was"],
      ["There ___ any shops near the hotel. (−)", "weren't"],
      ["There ___ a big mirror in the bathroom. (+)", "was"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("There *was three ghosts in the castle.", "Plural → were."),
      mistake("*Was there any people in the room?", "Plural → Were there any…?"),
      mistake("There *weren't a TV.", "Singular → wasn't."),
      mistake("*Did there a strange noise?", "Was there…?"),
      mistake("The ghost walked *across the door.", "Through a door."),
      mistake("The bank is *opposite of the station.", "opposite the station (no of)."),
    ],
  },
  {
    title: "The old house on the hill",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Answer the questions.",
    questions: [
      read("How many bedrooms were there?", ["Eight", "Twelve", "Three", "Two"]),
      read("Why did they use candles?", ["There wasn't any electricity.", "They liked candles.", "The lights were broken.", "It was a party."]),
      read("Where was the strange noise?", ["Above the writer's room", "Under the bed", "Outside the house", "In the kitchen"]),
      read("What was in the small room?", ["An old cat", "A ghost", "A man", "Nothing"]),
      read("Where did the cat go?", ["Down the stairs", "Out of the window", "Under the bed", "Into the garden"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the story again. Are the sentences true or false?",
    questions: [
      tf("The house was in the mountains.", true),
      tf("There was a long corridor between the bedrooms.", true),
      tf("The writer woke up on the first night.", false, "On the third night."),
      tf("There were some people in the small room.", false, "There weren't any people."),
      tf("The writer went back to sleep quickly.", false, "The writer couldn't go back to sleep."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Were there any ghosts?",
      "There was a strange noise outside our door.",
      "There wasn't anybody in that room.",
      "The ghost walks through the door.",
      "We checked out of the hotel the same morning.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Don't say the silent letters!",
    questions: phrases([
      "I know you could write it in half an hour.",
      "Listen! There's a guest on the island.",
      "Was there a TV? — No, there wasn't.",
      "Were there any ghosts? — No, but there was a strange noise.",
      "The hotel is between two parks.",
    ]),
  },
];
