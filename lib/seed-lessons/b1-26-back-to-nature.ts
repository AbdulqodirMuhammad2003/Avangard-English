/**
 * B1, 26-dars — «Going back to nature». Sog'liq va fitnes: parhez, kasallik,
 * stress, mashqlar (diet, disease, junk food, weight-lifting …), MovNat kursi.
 * Grammatika: when, if, as soon as, before, after + present (kelasi zamon ma'nosida).
 * Navigate B1, 9.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_26_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("❤️", "health", "helθ|hels", "ot", "Sog'liq", "How well your body is.", "It's important to look after your health.", "Sog'lig'ingizga qarash muhim."),
      w("🏃", "fitness", "ˈfɪtnəs|fitnas", "ot", "Jismoniy tayyorgarlik", "Being strong and healthy.", "I'm trying to improve my fitness by cycling to work.", "Ishga velosipedda borib, jismoniy tayyorgarligimni yaxshilayapman."),
      w("🥗", "diet", "ˈdaɪət|dayat", "ot", "Ovqatlanish, parhez", "The food you usually eat.", "Her diet isn't very good — she never eats fruit.", "Uning ovqatlanishi yaxshi emas — umuman meva yemaydi."),
      w("🍟", "junk food", "ˈdʒʌŋk fuːd|jank fuud", "ot", "Foydasiz ovqat (fastfud)", "Food that isn't healthy, like crisps and burgers.", "Don't eat any junk food before the race.", "Poygadan oldin fastfud yemang."),
      w("🥕", "natural", "ˈnætʃrəl|nechral", "sifat", "Tabiiy", "From nature; not made by people.", "Eat natural food like vegetables and fruit.", "Sabzavot va meva kabi tabiiy ovqat yeng."),
      w("🤒", "illness", "ˈɪlnəs|ilnas", "ot", "Kasallik, betoblik", "When you aren't well.", "Last winter she had a long illness.", "O'tgan qish u uzoq kasal bo'ldi."),
      w("🧬", "disease", "dɪˈziːz|diziiz", "ot", "Kasallik (xastalik)", "A serious health problem with a name.", "Diabetes is a very common disease.", "Diabet juda keng tarqalgan kasallik."),
      w("🦠", "virus", "ˈvaɪrəs|vayras", "ot", "Virus", "A very small thing that causes illnesses like flu.", "She's got a virus, so she's staying in bed.", "U virus yuqtirgan, shuning uchun yotibdi."),
      w("😩", "stress", "stres|stres", "ot", "Stress, asabiylik", "The worried feeling when you have too many problems.", "Walking helps me to reduce stress.", "Piyoda yurish stressni kamaytirishga yordam beradi."),
      w("😞", "depressed", "dɪˈprest|diprest", "sifat", "Tushkun", "Very sad for a long time.", "Lack of sunshine can make you depressed.", "Quyosh yetishmasligi sizni tushkun qilishi mumkin."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("⚡", "active", "ˈæktɪv|ektiv", "sifat", "Faol", "Always doing things and moving.", "My grandfather is 80, but he's very active.", "Bobom 80 yoshda, lekin juda faol."),
      w("🏋️", "weight-lifting", "ˈweɪt lɪftɪŋ|weyt lifting", "ot", "Og'ir atletika", "The sport of lifting heavy things.", "Weight-lifting makes your muscles stronger.", "Og'ir atletika mushaklarni kuchaytiradi."),
      w("🚴", "cycling", "ˈsaɪklɪŋ|saykling", "ot", "Velosiped haydash", "Riding a bike.", "Cycling is a good form of exercise.", "Velosiped haydash yaxshi mashq."),
      w("🧎", "crawl", "krɔːl|krool", "fe'l", "Emaklamoq", "Move on your hands and knees.", "Babies learn to crawl before they walk.", "Chaqaloqlar yurishdan oldin emaklashni o'rganadi."),
      w("⚖️", "balance", "ˈbæləns|belans", "ot", "Muvozanat", "Being able to stand without falling.", "Yoga is good for your balance.", "Yoga muvozanat uchun foydali."),
      w("💪", "muscle", "ˈmʌsl|masl", "ot", "Mushak", "A part of your body that makes it move.", "I've hurt a muscle in my leg.", "Oyog'imdagi mushakni lat yedirdim."),
      w("🤕", "hurt", "hɜːt|hoot", "fe'l", "Og'ritmoq; og'rimoq", "Cause pain; feel pain.", "Be careful or you'll hurt your back.", "Ehtiyot bo'l, belingni og'ritib qo'yasan."),
      w("🧑‍🏫", "instructor", "ɪnˈstrʌktə|instrakta", "ot", "Instruktor, murabbiy", "A person who teaches a skill or sport.", "The instructor will check your fitness level.", "Instruktor jismoniy tayyorgarligingizni tekshiradi."),
      w("🔥", "warm up", "ˌwɔːm ˈʌp|woom ap", "fe'l", "Razminka qilmoq", "Do easy exercises before sport.", "Always warm up before you run.", "Yugurishdan oldin doim razminka qiling."),
      w("🥵", "exhausted", "ɪɡˈzɔːstɪd|igzoostid", "sifat", "Holdan toygan", "Very, very tired.", "When the course finishes, we'll be exhausted.", "Kurs tugaganda holdan toygan bo'lamiz."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("📈", "trend", "trend|trend", "ot", "Trend, yangi oqim", "Something new that is becoming popular.", "Cold showers are a new trend.", "Sovuq dush — yangi trend."),
      w("🏡", "lifestyle", "ˈlaɪfstaɪl|layfstayl", "ot", "Turmush tarzi", "The way you live.", "She has a very active lifestyle.", "U juda faol hayot tarziga ega."),
      w("🌳", "in the open air", "ɪn ði ˌəʊpən ˈeə|in zi oupan ea", "ibora", "Ochiq havoda", "Outside.", "I love eating in the open air.", "Ochiq havoda ovqatlanishni yaxshi ko'raman."),
      w("💨", "as soon as", "əz ˈsuːn əz|az suun az", "ibora", "… bilanoq", "Immediately after.", "I'll call you as soon as I know.", "Bilishim bilanoq sizga qo'ng'iroq qilaman."),
      w("📉", "reduce", "rɪˈdjuːs|ridyuus", "fe'l", "Kamaytirmoq", "Make something less.", "You should reduce the sugar in your tea.", "Choyingizdagi shakarni kamaytirishingiz kerak."),
      w("📈", "improve", "ɪmˈpruːv|impruuv", "fe'l", "Yaxshilamoq", "Make or become better.", "Swimming will improve your fitness.", "Suzish jismoniy holatingizni yaxshilaydi."),
      w("🪑", "reserve", "rɪˈzɜːv|rizoov", "fe'l", "Band qilmoq", "Ask someone to keep a place for you.", "You'll need to reserve a place before you come.", "Kelishdan oldin joy band qilishingiz kerak bo'ladi."),
      w("🚫", "cancel", "ˈkænsl|kensl", "fe'l", "Bekor qilmoq", "Say that an event won't happen.", "They won't cancel the course if it rains.", "Yomg'ir yog'sa, kursni bekor qilishmaydi."),
      w("🧠", "mental health", "ˌmentl ˈhelθ|mentl hels", "ot", "Ruhiy salomatlik", "The health of your mind.", "Exercise is good for your mental health.", "Mashq ruhiy salomatlik uchun foydali."),
      w("😴", "get enough sleep", "ˌɡet ɪˌnʌf ˈsliːp|get inaf sliip", "ibora", "To'yib uxlamoq", "Sleep as much as you need.", "You'll feel better if you get enough sleep.", "To'yib uxlasangiz, o'zingizni yaxshi his qilasiz."),
    ],
  },
];

const BOOT = `NO PHONES, NO SUGAR, NO CHAIRS
Next Saturday I'm going to spend a week in the forest with eleven strangers. It's a «back to nature» camp near Chimgan, and to be honest, I'm a bit worried.
As soon as we arrive, we'll give our phones to the organizers. I won't see mine again until the last day! We'll get up when the sun comes up, at about five, and before we have breakfast, we'll swim in the river. In May the water is about ten degrees.
There won't be any junk food, coffee or sugar. We'll eat fish, eggs, nuts and vegetables, and we'll cook them on an open fire. There are no chairs either. The organizers say that if you sit on the ground, your back and legs will get stronger.
Why am I doing this? I work in an office ten hours a day. I'm always tired and my doctor says I have too much stress. She thinks I'll sleep better after I spend some time in the open air. I hope she's right. When I get home, I'll write and tell you everything — after I have a huge pizza!`;
const read = reading(BOOT);

const tf = trueFalse(`RIVERSIDE RUNNING CLUB
We meet every Tuesday at 6 a.m. in the park. You don't have to be fit: when you join, our trainer will help you to choose a group (slow, medium or fast). We warm up together before we start. If it rains, we'll run. If it's colder than minus ten, we'll meet in the gym. The first three runs are free. After that, you'll pay 50,000 so'm a month. Bring water!`);

export const B1_26_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I'll call you when I get home.", ["I'll call you when I get home.", "I called you when I got home.", "I'll call you when I go home.", "I call you when I get home."]),
      listen("Wash your hands before you eat.", ["Wash your hands before you eat.", "Wash your hands after you eat.", "Watch your hands before you eat.", "Wash your hair before you eat."]),
      listen("As soon as it stops, we'll go.", ["As soon as it stops, we'll go.", "As soon as it starts, we'll go.", "As soon as it stopped, we went.", "It'll stop soon, so we'll go."]),
      listen("My legs will hurt tomorrow.", ["My legs will hurt tomorrow.", "My leg hurt yesterday.", "My legs won't hurt tomorrow.", "My legs hurt all morning."]),
      listen("She's got a healthy diet.", ["She's got a healthy diet.", "She hasn't got a healthy diet.", "She's got an unhealthy diet.", "She got a healthy dinner."]),
      listen("illness", ["illness", "wellness", "kindness", "fitness"]),
      listen("balance", ["balance", "ballet", "violence", "silence"]),
      listen("exhausted", ["exhausted", "excited", "exhausting", "existed"]),
    ],
  },
  {
    title: "Health words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the examples or meanings.",
    questions: pairs([
      ["junk food|crisps and burgers", "disease|diabetes or cancer", "gentle exercise|walking slowly", "diet|the food you usually eat"],
      ["exhausted|very, very tired", "depressed|very sad for a long time", "instructor|a person who teaches a sport", "warm up|do easy exercises first"],
    ]),
  },
  {
    title: "Choose the word",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("After 12 hours at work, I was completely ___.", ["exhausted", "active", "natural", "healthy"]),
      say("I have too much ___ at work. I can't sleep.", ["stress", "diet", "balance", "fitness"]),
      say("The concert was ___ because the singer was ill.", ["cancelled", "reduced", "improved", "reserved"]),
      say("Doctors say we should ___ the salt in our food.", ["reduce", "improve", "reserve", "crawl"]),
      say("Talking to friends is good for your ___ health.", ["mental", "natural", "gentle", "open"]),
      say("The restaurant is popular, so let's ___ a table.", ["reserve", "reduce", "warm up", "cancel"]),
    ],
  },
  {
    title: "The same sound?",
    skill: "Pronunciation",
    kind: "choice",
    instructions: "Look at the letters ea. Choose the word with the same sound.",
    questions: [
      say("eat /iː/", ["meat", "bread", "health", "weather"]),
      say("bread /e/", ["instead", "easy", "disease", "meat"]),
      say("health /e/", ["weather", "eat", "easy", "disease"]),
      say("easy /iː/", ["disease", "already", "bread", "instead"]),
      say("already /e/", ["bread", "meat", "eat", "easy"]),
    ],
  },
  {
    title: "Calling about a course",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a woman asking about a MovNat course. Choose the correct answer.",
    questions: [
      hearing(track("9.4"))("When is the course?", ["In November", "In September", "In January", "In the summer"]),
      hearing(track("9.4"))("Why is the woman worried about fitness?", ["She isn't very fit at the moment.", "She has a bad back.", "She's never been to a gym.", "She's just been ill."]),
      hearing(track("9.4"))("What will the instructor do first?", ["Check your fitness and make two groups", "Take everyone to the gym", "Give a long talk", "Teach you to climb"]),
      hearing(track("9.4"))("What happens if the weather is bad?", ["The course continues outside.", "The course is cancelled.", "Everyone goes indoors.", "You get your money back."]),
      hearing(track("9.4"))("Why should you reserve a place?", ["There aren't many places left.", "It's cheaper.", "You need a medical check.", "The course is new."]),
      hearing(track("9.4"))("Why doesn't the woman book now?", ["She has to check the dates.", "It's too expensive.", "She wants to ask a friend.", "She doesn't like the weather."]),
    ],
  },
  {
    title: "Missing words",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("9.4"), [
        ["I'm quite ___ at the moment.", "unfit", "fit", "ill"],
        ["Do I need to go to the gym ___ the course?", "before I begin", "after I begin", "when I finish"],
        ["___, the instructor will check your fitness level.", "When you arrive", "Before you arrive", "If you arrive"],
        ["What will happen if it ___?", "rains or snows", "is too hot", "gets dark"],
        ["You'll definitely need to ___ a place before you come.", "reserve", "cancel", "find"],
        ["I'll get back to you ___ I know.", "as soon as", "before", "if"],
      ]),
    ],
  },
  {
    title: "Three sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear three sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-9.2"), [
        ["___ the sun comes up, we'll start our walk.", "As soon as", "Before", "After"],
        ["Before I ___, I'll go for a swim.", "cook", "eat", "will cook"],
        ["When the animals see us, ___ scared?", "will they be", "are they", "won't they be"],
      ]),
    ],
  },
  {
    title: "No phones, no sugar, no chairs",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the blog. Choose the correct answer.",
    questions: [
      read("When will the writer get the phone back?", ["At the end of the week", "Every evening", "After breakfast", "As soon as they arrive"]),
      read("What will they do before breakfast?", ["Swim in cold water", "Cook fish", "Go for a run", "Make a fire"]),
      read("Why aren't there any chairs?", ["Sitting on the ground makes you stronger.", "They're too expensive.", "Someone forgot them.", "They can't carry them."]),
      read("Why is the writer going to the camp?", ["To have less stress and sleep better", "To lose weight", "To make new friends", "To learn to cook"]),
      read("What will the writer do after the camp?", ["Eat a pizza", "Go back to the forest", "See the doctor", "Buy a new phone"]),
    ],
  },
  {
    title: "A running club",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the information. True or false?",
    questions: [
      tf("The club is only for people who are already fit.", false, "You don't have to be fit."),
      tf("They do easy exercises before they run.", true),
      tf("If it rains, they won't run.", false, "If it rains, they'll run."),
      tf("If it's very cold, they'll be indoors.", true),
      tf("You must pay for the first run.", false, "The first three runs are free."),
    ],
  },
  {
    title: "Time words",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I'll turn off the lights ___ I leave the office.", ["before", "after", "as soon", "if not"]),
      say("I'm so hungry! I'll eat ___ I get home.", ["as soon as", "before", "if", "soon as"]),
      say("___ I win the lottery, I'll buy a big house.", ["If", "When", "As soon as", "After"]),
      say("We'll start when everybody ___ here.", ["is", "will be", "are", "be"]),
      say("After she ___ university, she'll look for a job.", ["finishes", "will finish", "finish", "finished"]),
      say("I ___ you as soon as the bus arrives.", ["'ll text", "text", "texted", "'m texted"]),
      say("What ___ you do when you get home tonight?", ["will", "do", "did", "are"]),
      say("Wash the fruit before you ___ it.", ["eat", "will eat", "ate", "eating"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the correct form: present simple or will.",
    questions: written([
      ["I promise you ___ (enjoy) it when you get there.", "will enjoy|'ll enjoy"],
      ["Let's book this course before I ___ (change) my mind.", "change"],
      ["If we don't warm up, our muscles ___ (hurt) later.", "will hurt|'ll hurt"],
      ["As soon as he ___ (leave) work, he'll go to the gym.", "leaves"],
      ["She ___ (feel) better after she has a rest.", "will feel|'ll feel"],
      ["I'll make tea when the film ___ (finish).", "finishes"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I'll phone you when I *will arrive.", "when + present: arrive."),
      mistake("As *soon I know, I'll tell you.", "as soon as."),
      mistake("We'll eat after she *come home.", "she comes."),
      mistake("You must warm *on before you run.", "warm up."),
      mistake("She's had a long *ill, but she's better now.", "illness (noun)."),
      mistake("Before we *started, the instructor will check our fitness.", "Before we start."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I will call you as soon as I know.",
      "We will have lunch when the rain stops.",
      "You should warm up before you start.",
      "She will feel better after she sleeps.",
      "Do you have a healthy lifestyle?",
      "They will not cancel the course if it rains.",
    ]),
  },
  {
    title: "Getting fit",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What do you do to keep fit?", ["I cycle to work and eat a healthy diet.", "I fit it.", "I'm keep fit.", "It fits me."]),
      say("When will you start the course?", ["As soon as I finish my exams.", "When I will finish.", "I started if.", "Before yesterday."]),
      say("I'm always tired these days.", ["You'll feel better if you get enough sleep.", "You felt tired tomorrow.", "Tired is healthy.", "I'm not your doctor yesterday."]),
      say("Do I need to book?", ["Yes, you should reserve a place before you come.", "Yes, it's a good book.", "No, read it.", "I booked when I will come."]),
      say("What will happen if it snows?", ["We'll run anyway!", "It snowed last year.", "Snow is cold.", "It happens if."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'll get back to you as soon as I know.",
      "When you arrive, we'll check your fitness.",
      "I'll look at the map before we go.",
      "You'll feel better if you sleep more.",
      "I'm trying to improve my diet.",
      "We'll be exhausted when we finish.",
    ]),
  },
];
