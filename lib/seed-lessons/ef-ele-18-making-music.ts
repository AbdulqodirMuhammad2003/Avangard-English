/**
 * EF-ELE (English File Elementary), 18-dars — «Making music».
 * Musiqa asboblari va musiqachilar (violin → violinist …), musiqa turlari,
 * fikr bildirish (He's great. They're awful.), /j/ tovushi.
 * Grammatika: takrorlash — be yoki do?
 * English File 4th ed. Elementary, 6C asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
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

export const EF_ELE_18_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🪗", "accordion", "əˈkɔːdiən|akoodian", "ot", "Akkordeon", "An instrument with keys that you push and pull.", "My grandfather plays the accordion at weddings.", "Bobom to'ylarda akkordeon chaladi."),
      w("🎸", "bass", "beɪs|beys", "ot", "Bas-gitara", "A guitar with four strings and a low sound.", "He plays the bass in a rock band.", "U rok guruhida bas-gitara chaladi."),
      w("🥁", "drums", "drʌmz|dramz", "ot", "Barabanlar", "An instrument you hit with sticks.", "My son plays the drums — very loudly!", "O'g'lim baraban chaladi — juda baland!"),
      w("🎸", "guitar", "ɡɪˈtɑː|gitaa", "ot", "Gitara", "An instrument with six strings.", "Can you play the guitar?", "Gitara chala olasanmi?"),
      w("🎹", "keyboard", "ˈkiːbɔːd|kiibood", "ot", "Sintezator", "An electric piano.", "She plays the keyboard in a band.", "U guruhda sintezator chaladi."),
      w("🎹", "piano", "piˈænəʊ|pienou", "ot", "Pianino, fortepiano", "A big instrument with black and white keys.", "I'm learning to play the piano.", "Pianino chalishni o'rganyapman."),
      w("🎷", "saxophone", "ˈsæksəfəʊn|seksafoun", "ot", "Saksofon", "A metal instrument you blow, popular in jazz.", "Jazz musicians often play the saxophone.", "Jazz musiqachilari ko'pincha saksofon chalishadi."),
      w("🎺", "trumpet", "ˈtrʌmpɪt|trampit", "ot", "Truba, karnay", "A small metal instrument you blow.", "The trumpet is very loud.", "Truba juda baland ovoz chiqaradi."),
      w("🎻", "violin", "ˌvaɪəˈlɪn|vayalin", "ot", "Skripka", "A small wooden instrument you play with a bow.", "My sister plays the violin.", "Singlim skripka chaladi."),
      w("👨‍🎤", "musician", "mjuˈzɪʃn|myuzishn", "ot", "Musiqachi", "A person who plays music.", "Charlotte is a musician in London.", "Sharlotta Londondagi musiqachi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🎹", "pianist", "ˈpiːənɪst|piianist", "ot", "Pianinochi", "A person who plays the piano.", "Who's your favourite pianist?", "Sevimli pianinochingiz kim?"),
      w("🎻", "violinist", "ˌvaɪəˈlɪnɪst|vayalinist", "ot", "Skripkachi", "A person who plays the violin.", "She's a violinist in an orchestra.", "U orkestrda skripkachi."),
      w("🎸", "guitarist", "ɡɪˈtɑːrɪst|gitaarist", "ot", "Gitarachi", "A person who plays the guitar.", "The guitarist in this band is fantastic.", "Bu guruhdagi gitarachi ajoyib."),
      w("🥁", "drummer", "ˈdrʌmə|drama", "ot", "Barabanchi", "A person who plays the drums.", "Our drummer is only sixteen.", "Barabanchimiz atigi o'n olti yoshda."),
      w("🎷", "saxophonist", "sækˈsɒfənɪst|seksofanist", "ot", "Saksofonchi", "A person who plays the saxophone.", "He's a famous jazz saxophonist.", "U mashhur jazz saksofonchisi."),
      w("🎼", "classical music", "ˌklæsɪkl ˈmjuːzɪk|klesikl myuuzik", "ot", "Klassik musiqa", "Music by Mozart, Beethoven, etc.", "I like classical music, and I love jazz.", "Klassik musiqani yoqtiraman, jazzni esa juda yaxshi ko'raman."),
      w("🎺", "jazz", "dʒæz|jez", "ot", "Jazz", "Music from the USA with saxophones, trumpets, etc.", "My father listens to jazz in the car.", "Dadam mashinada jazz tinglaydi."),
      w("🎤", "pop", "pɒp|pop", "ot", "Pop musiqa", "Modern music that a lot of young people like.", "Pop is the most popular music on the radio.", "Pop — radiodagi eng mashhur musiqa."),
      w("🪕", "folk", "fəʊk|fouk", "ot", "Xalq musiqasi", "Traditional music from a country.", "Buskers usually play pop or folk songs.", "Ko'cha musiqachilari odatda pop yoki xalq qo'shiqlarini ijro etadi."),
      w("🧢", "hip hop", "ˈhɪp hɒp|hip hop", "ot", "Hip-hop", "Music with a strong beat and words you speak fast.", "I don't like hip hop.", "Men hip-hopni yoqtirmayman."),
      w("🎶", "What kind of music", "ˌwɒt ˈkaɪnd əv ˈmjuːzɪk|wot kaynd av myuuzik", "ibora", "Qanday musiqa", "Ask about the type of music somebody likes.", "What kind of music do you like?", "Qanday musiqani yoqtirasan?"),
      w("👥", "band", "bænd|bend", "ot", "Musiqa guruhi", "A group of musicians.", "Do you play in a band?", "Guruhda chalasanmi?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🎙️", "busker", "ˈbʌskə|baska", "ot", "Ko'cha musiqachisi", "A person who plays music in the street for money.", "There's a busker outside the station.", "Bekat oldida ko'cha musiqachisi bor."),
      w("🎟️", "gig", "ɡɪɡ|gig", "ot", "Kichik konsert", "A small concert, often in a club or bar.", "We have a gig on Saturday night.", "Shanba oqshomi kichik konsertimiz bor."),
      w("📝", "lyrics", "ˈlɪrɪks|liriks", "ot", "Qo'shiq so'zlari", "The words of a song.", "I often look for song lyrics on the internet.", "Ko'pincha qo'shiq so'zlarini internetdan qidiraman."),
      w("⬇️", "download", "ˌdaʊnˈləʊd|daunloud", "fe'l", "Yuklab olmoq", "Copy music, films, etc. from the internet.", "Do you download music or listen online?", "Musiqani yuklab olasanmi yoki internetda tinglaysanmi?"),
      w("👍", "great", "ɡreɪt|greyt", "sifat", "Zo'r", "Very good.", "I like him. He's great.", "U menga yoqadi. U zo'r."),
      w("🤩", "fantastic", "fænˈtæstɪk|fentestik", "sifat", "Ajoyib", "Very, very good.", "I really like her. She's fantastic.", "U menga juda yoqadi. U ajoyib."),
      w("😖", "terrible", "ˈterəbl|terabl", "sifat", "Dahshatli", "Very bad.", "I don't like it. It's terrible.", "Menga yoqmaydi. Dahshatli."),
      w("🤔", "What do you think of", "ˌwɒt də juː ˈθɪŋk əv|wot da yuu sink av", "ibora", "...haqida qanday fikrdasan?", "Ask for somebody's opinion.", "What do you think of this song?", "Bu qo'shiq haqida qanday fikrdasan?"),
      w("🌼", "beautiful", "ˈbjuːtɪfl|byuutifl", "sifat", "Go'zal", "Very nice to look at or listen to.", "She has a beautiful voice.", "Uning ovozi go'zal."),
      w("🎵", "tune", "tjuːn|tyuun", "ot", "Kuy", "The music of a song.", "I know the tune, but I don't know the words.", "Kuyini bilaman, lekin so'zlarini bilmayman."),
      w("🧘", "yoga", "ˈjəʊɡə|youga", "ot", "Yoga", "Exercise for the body and mind.", "I listen to music when I do yoga.", "Yoga qilganimda musiqa tinglayman."),
      w("🟡", "yellow", "ˈjeləʊ|yelou", "sifat", "Sariq", "The colour of a lemon.", "The young musician has a yellow guitar.", "Yosh musiqachining sariq gitarasi bor."),
    ],
  },
];

const BAND = `THE SILK ROAD FOUR
The Silk Road Four are a young band from Samarkand. Their music is a mix of folk and jazz. Farrukh is the guitarist, and his sister Zarina is a violinist. Bobur plays the drums, and Kamila is the pianist — she also writes the lyrics.
"We don't play in big concert halls," says Zarina. "We usually play gigs in cafés, and in summer we sometimes play in the street, like buskers. We love it!"
They don't sell CDs. People download their music or listen to it online. Next month they're playing their first concert in Tashkent. Are you going?`;
const read = reading(BAND);
const tf = trueFalse(BAND);

export const EF_ELE_18_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("What kind of music do you like? — I like classical music, and I love jazz.", ["What kind of music do you like? — I like classical music, and I love jazz.", "What kind of music do you like? — I like classical music, but I hate jazz.", "What kind of music are you listening to? — Classical music and jazz.", "What music do you like? — I like jazz, and I love classical music."]),
      listen("Does he play the piano?", ["Does he play the piano?", "Is he playing the piano?", "Does she play the piano?", "Does he play the guitar?"]),
      listen("She isn't listening to you.", ["She isn't listening to you.", "She doesn't listen to you.", "She isn't listening to me.", "He isn't listening to you."]),
      listen("Where is Adele from?", ["Where is Adele from?", "Where does Adele live?", "Where was Adele from?", "Who is Adele?"]),
      listen("What do you think of them? — They're awful.", ["What do you think of them? — They're awful.", "What do you think of him? — He's awful.", "What do you think of them? — They're great.", "What do you think about it? — It's awful."]),
    ],
  },
  {
    title: "Instruments",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the instruments. Choose the missing word.",
    questions: [
      gaps(track("6.16"), [
        ["1 ___", "accordion", "keyboard", "trumpet"],
        ["2 ___", "bass", "drums", "piano"],
        ["3 ___", "violin", "guitar", "saxophone"],
        ["4 ___", "guitar", "bass", "violin"],
        ["5 ___", "piano", "keyboard", "accordion"],
        ["6 ___", "drums", "trumpet", "bass"],
        ["7 ___", "keyboard", "piano", "accordion"],
        ["8 ___", "trumpet", "saxophone", "violin"],
        ["9 ___", "saxophone", "trumpet", "guitar"],
      ]),
    ],
  },
  {
    title: "Musicians",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the instruments to the musicians.",
    questions: pairs([
      ["piano|pianist", "violin|violinist", "guitar|guitarist", "drums|drummer"],
      ["saxophone|saxophonist", "keyboard|keyboard player", "bass|bass player", "music|musician"],
    ]),
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Listen. Which syllable is stressed? Be careful — the stress sometimes moves!",
    questions: stress([
      ["pi|a|no", 1],
      ["pi|a|nist", 0, "piano → PIanist: the stress moves."],
      ["sa|xo|phone", 0],
      ["sa|xo|pho|nist", 1, "SAxophone → saXOphonist: the stress moves."],
      ["vi|o|lin", 2],
      ["vi|o|li|nist", 2],
      ["gui|tar", 1],
      ["mu|si|cian", 1],
    ]),
  },
  {
    title: "Giving opinions",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the opinions. Choose the missing word.",
    questions: [
      gaps(track("6.24"), [
        ["I like him. He's ___.", "great", "fantastic", "awful"],
        ["I ___ like her. She's fantastic.", "really", "don't", "very"],
        ["I don't like them. They're ___.", "awful", "terrible", "great"],
        ["I don't like it. It's ___.", "terrible", "awful", "fantastic"],
      ]),
    ],
  },
  {
    title: "be or do?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("What kind of music ___ you listen to?", ["do", "are", "does", "is"]),
      say("I ___ like hip hop.", ["don't", "'m not", "isn't", "doesn't"]),
      say("She ___ listening to you.", ["isn't", "doesn't", "don't", "aren't"]),
      say("___ you play in a band?", ["Do", "Are", "Does", "Is"]),
      say("Where ___ Adele from?", ["is", "does", "do", "are"]),
      say("___ your brother a musician?", ["Is", "Does", "Do", "Are"]),
      say("What ___ she doing now?", ["is", "does", "do", "are"]),
      say("He ___ play the guitar very well.", ["doesn't", "isn't", "don't", "aren't"]),
    ],
  },
  {
    title: "Make the question",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the missing word to make a question.",
    questions: written([
      ["She's British. → ___ she British?", "Is"],
      ["He plays the piano. → ___ he play the piano?", "Does"],
      ["They're listening to jazz. → ___ they listening to jazz?", "Are"],
      ["You like folk music. → ___ you like folk music?", "Do"],
      ["It's a good song. → ___ it a good song?", "Is"],
      ["Charlotte sings in the street. → ___ Charlotte sing in the street?", "Does"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("*Are you like jazz?", "like is a verb → Do you like jazz?"),
      mistake("I *'m not like pop music.", "I don't like…"),
      mistake("*Does she a pianist?", "be + noun → Is she a pianist?"),
      mistake("He *doesn't playing now.", "Present continuous → He isn't playing."),
      mistake("Where *does your parents live?", "your parents → do."),
      mistake("They *don't happy.", "be + adjective → They aren't happy."),
    ],
  },
  {
    title: "The Silk Road Four",
    skill: "Reading",
    kind: "reading",
    instructions: "Read about the band. Answer the questions.",
    questions: [
      read("What kind of music do they play?", ["Folk and jazz", "Pop and hip hop", "Classical music", "Rock"]),
      read("Who writes the lyrics?", ["Kamila", "Zarina", "Farrukh", "Bobur"]),
      read("What does Bobur play?", ["The drums", "The piano", "The violin", "The guitar"]),
      read("Where do they usually play?", ["In cafés", "In big concert halls", "On TV", "At weddings"]),
      read("Where is their first concert next month?", ["In Tashkent", "In Samarkand", "In London", "In a café"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Farrukh and Zarina are brother and sister.", true),
      tf("Zarina plays the piano.", false, "She's a violinist."),
      tf("In summer they sometimes play in the street.", true),
      tf("You can buy their CDs.", false, "They don't sell CDs."),
      tf("They often play in Tashkent.", false, "Next month is their first concert in Tashkent."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What kind of music do you like?",
      "Do you play a musical instrument?",
      "Is your brother a guitarist?",
      "What do you think of this song?",
      "I really like her. She's fantastic.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with /j/ and /juː/.",
    questions: phrases([
      "What kind of music do you like?",
      "I like him. He's great.",
      "I don't like them. They're awful.",
      "A young student with a yellow guitar.",
      "Beautiful music, new tune!",
    ]),
  },
];
