/**
 * EF-ELE (English File Elementary), 12-dars — «Blue Zones».
 * Oylar, takrorlanish ravishlari (always, usually, hardly ever …) va iboralari
 * (once a week, twice a month …), sog'lom turmush tarzi.
 * Grammatika: ravishlarning gapdagi o'rni, How often…?
 * English File 4th ed. Elementary, 4C asosida: tinglash mashqlarida kitob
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

export const EF_ELE_12_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("❄️", "January", "ˈdʒænjuəri|jenyuari", "ot", "Yanvar", "The first month of the year.", "My birthday is in January.", "Tug'ilgan kunim yanvarda."),
      w("💘", "February", "ˈfebruəri|februari", "ot", "Fevral", "The second month of the year.", "February is a short month.", "Fevral qisqa oy."),
      w("🌱", "March", "mɑːtʃ|maach", "ot", "Mart", "The third month of the year.", "We celebrate Navruz in March.", "Navro'zni martda nishonlaymiz."),
      w("🌷", "April", "ˈeɪprəl|eypral", "ot", "Aprel", "The fourth month of the year.", "It often rains in April.", "Aprelda tez-tez yomg'ir yog'adi."),
      w("🌸", "May", "meɪ|mey", "ot", "May", "The fifth month of the year.", "The weather is beautiful in May.", "Mayda ob-havo go'zal."),
      w("☀️", "June", "dʒuːn|juun", "ot", "Iyun", "The sixth month of the year.", "School finishes in June.", "Maktab iyunda tugaydi."),
      w("🏖️", "July", "dʒuˈlaɪ|julay", "ot", "Iyul", "The seventh month of the year.", "It's very hot in July.", "Iyulda juda issiq."),
      w("🍉", "August", "ˈɔːɡəst|oogast", "ot", "Avgust", "The eighth month of the year.", "We go on holiday in August.", "Avgustda ta'tilga chiqamiz."),
      w("🏫", "September", "sepˈtembə|september", "ot", "Sentyabr", "The ninth month of the year.", "School starts in September.", "Maktab sentyabrda boshlanadi."),
      w("🍂", "October", "ɒkˈtəʊbə|oktouba", "ot", "Oktyabr", "The tenth month of the year.", "The leaves are yellow in October.", "Oktyabrda barglar sariq bo'ladi."),
      w("🌧️", "November", "nəʊˈvembə|nouvemba", "ot", "Noyabr", "The eleventh month of the year.", "November is cold and grey.", "Noyabr sovuq va xira."),
      w("🎄", "December", "dɪˈsembə|disemba", "ot", "Dekabr", "The twelfth month of the year.", "Kate comes home in December.", "Keyt dekabrda uyga keladi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("💯", "always", "ˈɔːlweɪz|oolweyz", "ravish", "Doim, har doim", "Every time (100%).", "I always have breakfast.", "Men doim nonushta qilaman."),
      w("🔁", "usually", "ˈjuːʒuəli|yuujuali", "ravish", "Odatda", "Most of the time.", "I don't usually sleep for eight hours.", "Odatda sakkiz soat uxlamayman."),
      w("👍", "often", "ˈɒfn|ofn", "ravish", "Tez-tez, ko'pincha", "Many times.", "He's often in a hurry.", "U ko'pincha shoshib yuradi."),
      w("🤷", "sometimes", "ˈsʌmtaɪmz|samtaymz", "ravish", "Ba'zan", "Not always, but some of the time.", "I sometimes go to the gym.", "Ba'zan sport zaliga boraman."),
      w("🤏", "hardly ever", "ˌhɑːdli ˈevə|haadli eva", "ravish", "Deyarli hech qachon", "Almost never.", "He hardly ever has breakfast.", "U deyarli hech qachon nonushta qilmaydi."),
      w("🚫", "never", "ˈnevə|neva", "ravish", "Hech qachon", "Not at any time (0%).", "I never do sport.", "Men hech qachon sport bilan shug'ullanmayman."),
      w("❓", "How often", "ˌhaʊ ˈɒfn|hau ofn", "so'roq so'z", "Qanchalik tez-tez?", "A question about how many times.", "How often do you eat fish?", "Qanchalik tez-tez baliq yeysan?"),
      w("1️⃣", "once", "wʌns|wans", "ravish", "Bir marta", "One time.", "I go to the cinema once a month.", "Oyiga bir marta kinoga boraman."),
      w("2️⃣", "twice", "twaɪs|tways", "ravish", "Ikki marta", "Two times.", "She goes to the hairdresser twice a week.", "U haftasiga ikki marta sartaroshga boradi."),
      w("3️⃣", "three times a year", "ˌθriː taɪmz ə ˈjɪə|srii taymz a yia", "ibora", "Yiliga uch marta", "Three times in twelve months.", "I go to the dentist three times a year.", "Yiliga uch marta tish shifokoriga boraman."),
      w("📆", "every week", "ˌevri ˈwiːk|evri wiik", "ibora", "Har hafta", "On all weeks.", "We play football every week.", "Har hafta futbol o'ynaymiz."),
      w("⬇️", "at least", "ət ˈliːst|at liist", "ibora", "Kamida", "Not less than.", "They eat fast food at least once a day.", "Ular kuniga kamida bir marta fast-fud yeydi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🥗", "healthy", "ˈhelθi|helsi", "sifat", "Sog'lom, foydali", "Good for your body.", "I usually have a healthy lunch.", "Odatda foydali tushlik qilaman."),
      w("🍟", "unhealthy", "ʌnˈhelθi|anhelsi", "sifat", "Zararli, nosog'lom", "Bad for your body.", "Many teenagers have an unhealthy lifestyle.", "Ko'p o'smirlarning turmush tarzi nosog'lom."),
      w("🏃", "lifestyle", "ˈlaɪfstaɪl|layfstayl", "ot", "Turmush tarzi", "The way you live.", "Do you have a healthy lifestyle?", "Turmush tarzing sog'lommi?"),
      w("🏃‍♂️", "in a hurry", "ɪn ə ˈhʌri|in a hari", "ibora", "Shoshib, shoshilib", "Doing things quickly because there isn't much time.", "I'm always in a hurry in the morning.", "Ertalab doim shoshilaman."),
      w("🧑‍🎓", "teenager", "ˈtiːneɪdʒə|tiineyja", "ot", "O'smir", "A person from 13 to 19 years old.", "My son is a teenager.", "O'g'lim o'smir."),
      w("🍔", "fast food", "ˌfɑːst ˈfuːd|faast fuud", "ot", "Fast-fud, tez tayyor ovqat", "Food like burgers and chips.", "I hardly ever eat fast food.", "Deyarli hech qachon fast-fud yemayman."),
      w("📱", "screen", "skriːn|skriin", "ot", "Ekran", "The flat part of a phone, computer or TV.", "Don't look at a screen before bed.", "Uxlashdan oldin ekranga qarama."),
      w("🥤", "sugary drink", "ˌʃʊɡəri ˈdrɪŋk|shugari drink", "ot", "Shakarli ichimlik", "A drink with a lot of sugar, like cola.", "I never have a sugary drink.", "Men hech qachon shakarli ichimlik ichmayman."),
      w("🍎", "fruit", "fruːt|fruut", "ot", "Meva", "Apples, bananas, oranges, etc.", "Eat fruit and green vegetables.", "Meva va ko'k sabzavotlar yeng."),
      w("👵", "long life", "ˌlɒŋ ˈlaɪf|long layf", "ibora", "Uzoq umr", "A life of many years.", "Do you want to have a long life?", "Uzoq umr ko'rishni xohlaysanmi?"),
      w("🤫", "secret", "ˈsiːkrət|siikrat", "ot", "Sir", "Something that other people don't know.", "What is the secret of a long life?", "Uzoq umrning siri nima?"),
      w("🤝", "have in common", "ˌhæv ɪn ˈkɒmən|hev in koman", "ibora", "Umumiy jihati bo'lmoq", "Be the same in some way.", "What do these places have in common?", "Bu joylarning umumiy jihati nima?"),
    ],
  },
];

const ZUHRA = `GRANDMA ZUHRA, 98
Zuhra lives in a small village in the mountains near Samarkand. She's 98, but she's very active. What's her secret?
"I always get up early, at about six o'clock," she says. "I never stay in bed late." She has a big garden and she works in it every day. She usually eats vegetables, fruit and bread from the village, and she has meat only once or twice a week. She hardly ever eats sugar, and she never drinks sugary drinks — only green tea, three or four times a day.
Zuhra is never in a hurry. In the evening she often sits outside with her neighbours and they talk. Once a month all her family come to her house — her children, grandchildren and great-grandchildren. "That's my favourite day," she says.`;
const read = reading(ZUHRA);
const tf = trueFalse(ZUHRA);

export const EF_ELE_12_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("How often do you eat fish?", ["How often do you eat fish?", "How often do you eat meat?", "How much fish do you eat?", "How often do you eat fruit?"]),
      listen("Hardly ever. Maybe once a month.", ["Hardly ever. Maybe once a month.", "Hardly ever. Maybe once a week.", "Never. Maybe once a month.", "Hardly ever. Maybe twice a month."]),
      listen("I'm not usually at home on Saturday night.", ["I'm not usually at home on Saturday night.", "I'm usually at home on Saturday night.", "I'm not usually at home on Sunday night.", "I don't usually go home on Saturday night."]),
      listen("My birthday is in September.", ["My birthday is in September.", "My birthday is in December.", "My birthday is on September.", "My birthday is in November."]),
      listen("She goes to the hairdresser twice a week.", ["She goes to the hairdresser twice a week.", "She goes to the hairdresser twice a month.", "She goes to the hairdresser once a week.", "She goes to the hairdresser three times a week."]),
    ],
  },
  {
    title: "The months",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the months of the year. Choose the month you hear.",
    questions: [
      gaps(track("4.16"), [
        ["1 ___", "January", "June", "July"],
        ["2 ___", "February", "November", "December"],
        ["3 ___", "March", "May", "April"],
        ["4 ___", "April", "August", "March"],
        ["5 ___", "May", "March", "June"],
        ["6 ___", "June", "July", "January"],
        ["7 ___", "July", "June", "January"],
        ["8 ___", "August", "April", "October"],
        ["9 ___", "September", "December", "November"],
        ["10 ___", "October", "August", "November"],
        ["11 ___", "November", "September", "December"],
        ["12 ___", "December", "November", "September"],
      ]),
    ],
  },
  {
    title: "Word stress: months",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Listen to the month. Tap the stressed syllable.",
    questions: stress([
      ["Jan|u|ar|y", 0],
      ["Feb|ru|ar|y", 0],
      ["Ap|ril", 0],
      ["Ju|ly", 1, "Ju-LY: July is stressed on the second syllable."],
      ["Au|gust", 0],
      ["Sep|tem|ber", 1],
      ["Oc|to|ber", 1],
      ["No|vem|ber", 1],
      ["De|cem|ber", 1],
    ]),
  },
  {
    title: "The letter h",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the sentences about Harry. Choose the missing word.",
    questions: [
      gaps(track("4.22"), [
        ["Harry's a ___.", "hairdresser", "teacher", "waiter"],
        ["He ___ ever has breakfast.", "hardly", "always", "never"],
        ["He's often in a ___.", "hurry", "car", "café"],
        ["He usually has half an ___ for lunch.", "hour", "apple", "hamburger"],
        ["He often has a ___ for dinner.", "hamburger", "sandwich", "pizza"],
        ["Harry isn't very ___.", "healthy", "happy", "hungry"],
      ]),
    ],
  },
  {
    title: "Where does the adverb go?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct sentence.",
    questions: [
      say("always", ["I always have breakfast.", "I have always breakfast.", "Always I have breakfast.", "I have breakfast always."]),
      say("often", ["He's often in a hurry.", "He often is in a hurry.", "Often he's in a hurry.", "He's in a hurry often."]),
      say("never", ["We never eat fast food.", "We eat never fast food.", "We don't never eat fast food.", "Never we eat fast food."]),
      say("usually", ["I don't usually sleep for eight hours.", "I usually don't sleep for eight hours.", "I don't sleep usually for eight hours.", "Usually I sleep not for eight hours."]),
      say("hardly ever", ["She's hardly ever late.", "She hardly ever is late.", "She's late hardly ever.", "Hardly ever she's late."]),
      say("every day", ["I eat fruit every day.", "I every day eat fruit.", "I eat every day fruit.", "Every day I fruit eat."]),
      say("sometimes", ["They sometimes go out on Friday.", "They go sometimes out on Friday.", "They go out on sometimes Friday.", "They are sometimes go out on Friday."]),
    ],
  },
  {
    title: "How often?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the expressions with the same meaning.",
    questions: pairs([
      ["once a week|one time every week", "twice a month|two times every month", "every day|on all days", "hardly ever|almost never"],
      ["always|100% of the time", "never|0% of the time", "three times a year|in March, July and November", "at least once a day|one time a day or more"],
    ]),
  },
  {
    title: "Months and dates",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the month.",
    questions: written([
      ["The month after March: ___", "April"],
      ["The month before September: ___", "August"],
      ["The first month of the year: ___", "January"],
      ["The last month of the year: ___", "December"],
      ["The month after June: ___", "July"],
      ["The month between September and November: ___", "October"],
    ]),
  },
  {
    title: "Grandma Zuhra",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Answer the questions.",
    questions: [
      read("How old is Zuhra?", ["98", "89", "100", "68"]),
      read("What time does she get up?", ["At about six o'clock", "Late", "At about eight o'clock", "At five o'clock"]),
      read("How often does she work in her garden?", ["Every day", "Once a week", "Twice a week", "Hardly ever"]),
      read("How often does she eat meat?", ["Once or twice a week", "Every day", "Never", "Three or four times a day"]),
      read("What does she drink?", ["Green tea", "Sugary drinks", "Coffee", "Cola"]),
      read("How often does all her family come to her house?", ["Once a month", "Every week", "Once a year", "Every day"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Zuhra lives in Samarkand city.", false, "She lives in a small village in the mountains near Samarkand."),
      tf("She never stays in bed late.", true),
      tf("She often eats sugar.", false, "She hardly ever eats sugar."),
      tf("She's often in a hurry.", false, "Zuhra is never in a hurry."),
      tf("She often talks with her neighbours in the evening.", true),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I have *always breakfast at seven.", "The adverb goes before the main verb: I always have breakfast."),
      mistake("He *often is late.", "With be, the adverb goes after it: He's often late."),
      mistake("We don't *never eat meat.", "never is already negative: We never eat meat."),
      mistake("How *much do you go to the gym?", "Frequency → How often…?"),
      mistake("I go to the cinema *one a month.", "once a month (one time)."),
      mistake("My birthday is *on May.", "Months: in May."),
      mistake("I see my grandparents *two a week.", "twice a week."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "How often do you eat fish?",
      "He hardly ever has breakfast.",
      "I'm never late for work.",
      "We go to the cinema once a month.",
      "She doesn't usually eat fast food.",
      "They're often very stressed.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with h.",
    questions: phrases([
      "How often do you eat fish?",
      "Hardly ever. Maybe once a month.",
      "He hardly ever has breakfast.",
      "He's often in a hurry.",
      "Harry isn't very healthy.",
      "My birthday is in July.",
    ]),
  },
];
