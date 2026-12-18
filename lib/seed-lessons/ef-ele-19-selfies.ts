/**
 * EF-ELE (English File Elementary), 19-dars — «Selfies».
 * So'z yasash: kasblar (write → writer, art → artist, politics → politician),
 * tarjimai hol so'zlari (born, famous, successful …), gap urg'usi.
 * Grammatika: be fe'lining o'tgan zamoni — was / were.
 * English File 4th ed. Elementary, 7A asosida: tinglash mashqlarida kitob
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
  stress,
  trueFalse,
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:englishfile-ele/audio/${n}.mp3`;

export const EF_ELE_19_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("✍️", "writer", "ˈraɪtə|rayta", "ot", "Yozuvchi", "A person who writes books.", "Abdulla Qodiriy was a famous writer.", "Abdulla Qodiriy mashhur yozuvchi edi."),
      w("🎭", "actor", "ˈæktə|ekta", "ot", "Aktyor", "A person who acts in films or plays.", "He was a theatre actor for 15 years.", "U 15 yil teatr aktyori bo'lgan."),
      w("🎤", "singer", "ˈsɪŋə|singa", "ot", "Qo'shiqchi", "A person who sings.", "Adele is a British singer.", "Adel — britaniyalik qo'shiqchi."),
      w("🖌️", "painter", "ˈpeɪntə|peynta", "ot", "Rassom", "A person who paints pictures.", "Who was he? — He was a famous painter.", "U kim edi? — U mashhur rassom edi."),
      w("🎼", "composer", "kəmˈpəʊzə|kampouza", "ot", "Bastakor", "A person who writes music.", "Mozart was an Austrian composer.", "Motsart avstriyalik bastakor edi."),
      w("💃", "dancer", "ˈdɑːnsə|daansa", "ot", "Raqqosa, raqqos", "A person who dances.", "My aunt was a dancer.", "Xolam raqqosa bo'lgan."),
      w("🎬", "director", "dəˈrektə|darekta", "ot", "Rejissyor", "A person who makes films.", "Who's your favourite film director?", "Sevimli kinorejissyoringiz kim?"),
      w("💡", "inventor", "ɪnˈventə|inventa", "ot", "Ixtirochi", "A person who makes something new for the first time.", "Edison was an American inventor.", "Edison amerikalik ixtirochi edi."),
      w("🎨", "artist", "ˈɑːtɪst|aatist", "ot", "San'atkor, rassom", "A person who makes art.", "Frida Kahlo was a Mexican artist.", "Frida Kalo meksikalik rassom edi."),
      w("📚", "novelist", "ˈnɒvəlɪst|novalist", "ot", "Romannavis", "A person who writes novels.", "Kurt Vonnegut was an American novelist.", "Kurt Vonnegut amerikalik romannavis edi."),
      w("🏛️", "politician", "ˌpɒləˈtɪʃn|polatishn", "ot", "Siyosatchi", "A person who works in politics.", "Churchill was a British politician.", "Cherchill britaniyalik siyosatchi edi."),
      w("🔬", "scientist", "ˈsaɪəntɪst|sayantist", "ot", "Olim", "A person who works in science.", "Who was Charles Darwin? — He was a British scientist.", "Charlz Darvin kim edi? — U britaniyalik olim edi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🖼️", "self-portrait", "ˌself ˈpɔːtreɪt|self pootreyt", "ot", "Avtoportret", "A picture that an artist paints of himself or herself.", "This self-portrait is from 1888.", "Bu avtoportret 1888-yildan."),
      w("🤳", "selfie", "ˈselfi|selfi", "ot", "Selfi", "A photo you take of yourself with your phone.", "Do you ever take a selfie?", "Hech selfi tushasanmi?"),
      w("👶", "was born", "wəz ˈbɔːn|waz boon", "ibora", "Tug'ilgan", "Started life.", "He was born in the Netherlands in 1853.", "U 1853-yilda Niderlandiyada tug'ilgan."),
      w("⭐", "famous", "ˈfeɪməs|feymas", "sifat", "Mashhur", "Known by a lot of people.", "His paintings weren't famous during his life.", "Uning rasmlari hayotligida mashhur emasdi."),
      w("🏆", "successful", "səkˈsesfl|saksesfl", "sifat", "Muvaffaqiyatli", "Doing very well.", "He was very successful in the 1980s.", "U 1980-yillarda juda muvaffaqiyatli edi."),
      w("📈", "best-seller", "ˌbest ˈselə|best sela", "ot", "Eng ko'p sotilgan kitob", "A book that a lot of people buy.", "Her first book was a best-seller.", "Uning birinchi kitobi eng ko'p sotilganlardan bo'ldi."),
      w("📖", "novel", "ˈnɒvl|novl", "ot", "Roman", "A long book about people and events that aren't real.", "His first novel wasn't a success.", "Uning birinchi romani muvaffaqiyat qozonmadi."),
      w("💿", "album", "ˈælbəm|elbam", "ot", "Albom", "A collection of songs on a CD or online.", "Her first album was an immediate success.", "Uning birinchi albomi darhol muvaffaqiyat qozondi."),
      w("🪖", "soldier", "ˈsəʊldʒə|soulja", "ot", "Askar", "A person in an army.", "He was a soldier during World War II.", "U Ikkinchi jahon urushida askar bo'lgan."),
      w("🧑‍🤝‍🧑", "classmate", "ˈklɑːsmeɪt|klaasmeyt", "ot", "Sinfdosh", "A person in the same class as you.", "She was a classmate of two famous singers.", "U ikki mashhur qo'shiqchining sinfdoshi edi."),
      w("🎒", "teenager", "ˈtiːneɪdʒə|tiineyja", "ot", "O'smir", "A person between 13 and 19.", "When I was a teenager, I was a big fan of rap.", "O'smirligimda repning katta muxlisi edim."),
      w("🙌", "fan", "fæn|fen", "ot", "Muxlis", "A person who likes a singer, team, etc. very much.", "She was a big fan of Eminem.", "U Eminemning katta muxlisi edi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("💑", "married", "ˈmærid|merid", "sifat", "Uylangan, turmush qurgan", "With a husband or wife.", "He wasn't married.", "U uylanmagan edi."),
      w("💸", "expensive", "ɪkˈspensɪv|ikspensiv", "sifat", "Qimmat", "Costing a lot of money.", "Was it expensive? — No, it wasn't.", "Qimmatmidi? — Yo'q, qimmat emasdi."),
      w("🎟️", "concert", "ˈkɒnsət|konsat", "ot", "Konsert", "An event where people play music.", "Were they at the concert? — Yes, they were.", "Ular konsertda edimi? — Ha, edi."),
      w("📅", "yesterday", "ˈjestədeɪ|yestadey", "ravish", "Kecha", "The day before today.", "Where were you yesterday?", "Kecha qayerda eding?"),
      w("🌙", "last night", "ˌlɑːst ˈnaɪt|laast nayt", "ibora", "Kecha kechqurun", "The evening or night before today.", "I was at home last night.", "Kecha kechqurun uyda edim."),
      w("⏪", "ago", "əˈɡəʊ|agou", "ravish", "Oldin", "Before now.", "I was in Samarkand two years ago.", "Ikki yil oldin Samarqandda edim."),
      w("🧒", "child", "tʃaɪld|chayld", "ot", "Bola", "A young boy or girl.", "When she was a child, she was very shy.", "Bolaligida u juda uyatchan edi."),
      w("😊", "happy", "ˈhæpi|hepi", "sifat", "Baxtli", "Feeling good.", "They weren't very happy.", "Ular unchalik baxtli emasdi."),
      w("🤝", "good friends", "ˌɡʊd ˈfrendz|gud frendz", "ibora", "Yaqin do'stlar", "People who like each other a lot.", "They were good friends.", "Ular yaqin do'st edilar."),
      w("🏫", "student", "ˈstjuːdnt|styuudnt", "ot", "Talaba", "A person who studies at a school or university.", "He was an art student in New York.", "U Nyu-Yorkda san'at talabasi edi."),
    ],
  },
];

const BIO = `ZAHIR, THE SINGING TEACHER
Zahir Karimov is a famous Uzbek singer. He was born in Fergana in 1985. His father was a driver and his mother was a music teacher.
When he was a child, he wasn't interested in music — he was a big fan of football. But when he was 15, he was in a school concert, and the audience were very excited. "It was the best day of my life," he says.
He was a student at the State Conservatory in Tashkent, and then he was a teacher for six years. His first album, "Home", in 2014, was very successful. Today he sings all over the world, but he isn't only a singer — he still teaches children every Saturday.`;
const read = reading(BIO);
const tf = trueFalse(BIO);

export const EF_ELE_19_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("Who was he? — He was a famous painter.", ["Who was he? — He was a famous painter.", "Who is he? — He's a famous painter.", "Who was he? — He was a famous writer.", "Who were they? — They were famous painters."]),
      listen("Where were you born?", ["Where were you born?", "Where was you born?", "Where are you from?", "When were you born?"]),
      listen("Was it expensive? — No, it wasn't.", ["Was it expensive? — No, it wasn't.", "Is it expensive? — No, it isn't.", "Was it expensive? — Yes, it was.", "Were they expensive? — No, they weren't."]),
      listen("They weren't very happy.", ["They weren't very happy.", "They were very happy.", "They aren't very happy.", "We weren't very happy."]),
      listen("I was at home last night.", ["I was at home last night.", "I'm at home tonight.", "I wasn't at home last night.", "I was at work last night."]),
    ],
  },
  {
    title: "A famous self-portrait",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to an audio guide about a famous painter. Answer the questions.",
    questions: [
      hearing(track("7.1"))("Who was the painter?", ["Vincent van Gogh", "Paul Gauguin", "Pablo Picasso", "Claude Monet"]),
      hearing(track("7.1"))("Where was he born?", ["In the Netherlands", "In Belgium", "In France", "In Germany"]),
      hearing(track("7.1"))("What were his parents like?", ["They weren't poor.", "They were very poor.", "They were painters.", "They were teachers."]),
      hearing(track("7.1"))("What was his job before he was a painter?", ["A teacher", "A doctor", "A lawyer", "A soldier"]),
      hearing(track("7.1"))("How old was he in this self-portrait?", ["35", "37", "25", "53"]),
      hearing(track("7.1"))("Who was the self-portrait for?", ["The painter Paul Gauguin", "His mother", "His uncle", "The painter Monet"]),
      hearing(track("7.1"))("How old was he when he died?", ["37", "27", "47", "35"]),
      hearing(track("7.1"))("Were his paintings popular during his life?", ["No, they weren't.", "Yes, very popular.", "Yes, and he was rich.", "Only in France."]),
    ],
  },
  {
    title: "Sentence stress",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen. Choose the missing word.",
    questions: [
      gaps(track("7.3"), [
        ["He was a ___.", "painter", "writer", "teacher"],
        ["I was born in ___.", "Italy", "Spain", "India"],
        ["They were good ___.", "friends", "students", "painters"],
        ["He ___ married.", "wasn't", "was", "weren't"],
        ["They ___ very happy.", "weren't", "wasn't", "were"],
        ["Where ___ you born?", "were", "was", "are"],
        ["Where was the ___?", "hotel", "concert", "party"],
        ["Was it ___? No, it wasn't.", "expensive", "cheap", "good"],
        ["Were they at the ___? Yes, they were.", "concert", "hotel", "party"],
      ]),
    ],
  },
  {
    title: "was or were?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("He ___ born in 1853.", ["was", "were", "is", "did"]),
      say("His parents ___ poor.", ["weren't", "wasn't", "didn't", "aren't"]),
      say("Where ___ you yesterday?", ["were", "was", "did", "are"]),
      say("___ she a good student? — Yes, she was.", ["Was", "Were", "Did", "Is"]),
      say("I ___ at home last night. I was at the cinema.", ["wasn't", "weren't", "didn't", "not was"]),
      say("We ___ in Samarkand two years ago.", ["were", "was", "are", "did"]),
      say("Were they at the party? — No, they ___.", ["weren't", "wasn't", "didn't", "aren't"]),
      say("Who ___ Charles Darwin?", ["was", "were", "is", "did"]),
    ],
  },
  {
    title: "Past simple of be",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the sentences in the past. Use was, were, wasn't or weren't.",
    questions: written([
      ["I'm at home. → I ___ at home.", "was"],
      ["They're in Paris. → They ___ in Paris.", "were"],
      ["She isn't married. → She ___ married.", "wasn't"],
      ["We aren't tired. → We ___ tired.", "weren't"],
      ["Is it cold? → ___ it cold?", "Was"],
      ["Are you happy? → ___ you happy?", "Were"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("They *was very good friends.", "they → were."),
      mistake("I *were at work yesterday.", "I → was."),
      mistake("Where *was you born?", "you → were."),
      mistake("She *didn't married.", "be: She wasn't married."),
      mistake("*Did it expensive?", "be: Was it expensive?"),
      mistake("He *born in 1985.", "He was born…"),
    ],
  },
  {
    title: "Jobs",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the jobs.",
    questions: pairs([
      ["write|writer", "act|actor", "invent|inventor", "direct|director"],
      ["art|artist", "novel|novelist", "politics|politician", "science|scientist"],
    ]),
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Listen. Which syllable is stressed?",
    questions: stress([
      ["com|po|ser", 1],
      ["di|rec|tor", 1],
      ["in|ven|tor", 1],
      ["ar|tist", 0],
      ["no|ve|list", 0],
      ["po|li|ti|cian", 2],
      ["sci|en|tist", 0],
      ["pain|ter", 0],
    ]),
  },
  {
    title: "Make the job word",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the word for the job.",
    questions: written([
      ["sing → ___", "singer"],
      ["paint → ___", "painter"],
      ["compose → ___", "composer"],
      ["dance → ___", "dancer"],
      ["science → ___", "scientist"],
    ]),
  },
  {
    title: "Zahir, the singing teacher",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the biography. Answer the questions.",
    questions: [
      read("Where was Zahir born?", ["In Fergana", "In Tashkent", "In Samarkand", "In Bukhara"]),
      read("What was his mother's job?", ["She was a music teacher.", "She was a driver.", "She was a singer.", "She was a doctor."]),
      read("What was he a fan of when he was a child?", ["Football", "Music", "Films", "Painting"]),
      read("How old was he at the school concert?", ["15", "14", "16", "6"]),
      read("What does he do every Saturday?", ["He teaches children.", "He plays football.", "He sings at a concert.", "He visits his parents."]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("His father was a music teacher.", false, "His father was a driver."),
      tf("He wasn't interested in music when he was a child.", true),
      tf("He was a student in Tashkent.", true),
      tf("He was a teacher for ten years.", false, "He was a teacher for six years."),
      tf("His first album was very successful.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Where were you born?",
      "He was a famous painter.",
      "They weren't very happy.",
      "Was it expensive?",
      "I was at home last night.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Copy the rhythm.",
    questions: phrases([
      "He was a painter. I was born in Italy.",
      "He wasn't married. They weren't very happy.",
      "Where were you born?",
      "Was it expensive? — No, it wasn't.",
      "Were they at the concert? — Yes, they were.",
    ]),
  },
];
