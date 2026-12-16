/**
 * B1, 25-dars — «Greetings around the world». Tana a'zolari va harakatlar
 * (shake hands, nod, hug, forehead, elbow …), salomlashish odatlari.
 * Grammatika: if + present simple, will / won't / might.
 * Navigate B1, 9.1 asosida: tinglash mashqlarida kitob treki, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_25_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("👋", "greet", "ɡriːt|griit", "fe'l", "Salomlashmoq", "Say hello to someone.", "What do you do when you greet a friend?", "Do'stingiz bilan qanday salomlashasiz?"),
      w("🙏", "greeting", "ˈɡriːtɪŋ|griiting", "ot", "Salomlashish", "Something you say or do when you meet someone.", "A smile is a good greeting in every country.", "Tabassum har bir mamlakatda yaxshi salomlashish."),
      w("🤝", "shake hands", "ˌʃeɪk ˈhændz|sheyk hendz", "ibora", "Qo'l berib ko'rishmoq", "Hold someone's hand and move it up and down.", "They shake hands for a very long time.", "Ular juda uzoq qo'l berib ko'rishadi."),
      w("🫱", "handshake", "ˈhændʃeɪk|hendsheyk", "ot", "Qo'l siqish", "Shaking someone's hand.", "He welcomed me with a smile and a handshake.", "U meni tabassum va qo'l siqish bilan kutib oldi."),
      w("🤗", "hug", "hʌɡ|hag", "fe'l", "Quchoqlamoq", "Put your arms around someone.", "They hug each other when they meet.", "Ular uchrashganda bir-birini quchoqlaydi."),
      w("🙂", "nod", "nɒd|nod", "fe'l", "Bosh irg'amoq", "Move your head up and down.", "If you agree, just nod.", "Rozi bo'lsangiz, shunchaki bosh irg'ang."),
      w("😊", "smile", "smaɪl|smayl", "fe'l", "Jilmaymoq", "Make a happy face.", "I always smile at someone when I first meet them.", "Kim bilandir ilk bor uchrashganimda doim jilmayaman."),
      w("👏", "clap", "klæp|klep", "fe'l", "Qarsak chalmoq", "Hit your hands together to make a noise.", "They clap their hands three times before saying hello.", "Ular salomlashishdan oldin uch marta qarsak chaladi."),
      w("💋", "kiss", "kɪs|kis", "fe'l", "O'pmoq", "Touch someone with your lips.", "In some countries people kiss three times.", "Ba'zi mamlakatlarda odamlar uch marta o'pishadi."),
      w("👆", "touch", "tʌtʃ|tach", "fe'l", "Tegmoq", "Put your hand on something.", "Please don't touch the paintings.", "Iltimos, rasmlarga tegmang."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧑", "forehead", "ˈfɔːhed|foohed", "ot", "Peshona", "The part of your face above your eyes.", "She put her hand on his forehead. It was hot.", "U qo'lini uning peshonasiga qo'ydi. Issiq edi."),
      w("😚", "cheek", "tʃiːk|chiik", "ot", "Yuz (yonoq)", "The side of your face.", "She kissed her grandmother on the cheek.", "U buvisining yuzidan o'pdi."),
      w("🧔", "chin", "tʃɪn|chin", "ot", "Iyak", "The part of your face under your mouth.", "He always touches his chin when he's thinking.", "O'ylaganda doim iyagini ushlaydi."),
      w("👄", "lip", "lɪp|lip", "ot", "Lab", "One of the two soft parts of your mouth.", "He fell over and cut his lip.", "U yiqilib, labini yorib oldi."),
      w("👅", "tongue", "tʌŋ|tang", "ot", "Til (og'izdagi)", "The part inside your mouth that you use to taste.", "The doctor asked to see my tongue.", "Shifokor tilimni ko'rsatishimni so'radi."),
      w("🤷", "shoulder", "ˈʃəʊldə|shoulda", "ot", "Yelka", "The top part of your arm, next to your neck.", "He touched me on the shoulder to get my attention.", "E'tiborimni tortish uchun yelkamga qo'lini tekkizdi."),
      w("💪", "elbow", "ˈelbəʊ|elbou", "ot", "Tirsak", "The middle part of your arm, where it bends.", "Take your elbow off the table!", "Tirsagingni stoldan ol!"),
      w("👍", "thumb", "θʌm|sam", "ot", "Bosh barmoq", "The short, thick finger.", "Press the button with your thumb.", "Tugmani bosh barmog'ingiz bilan bosing."),
      w("✊", "fist", "fɪst|fist", "ot", "Musht", "Your hand when it's closed.", "Some people bump fists — one fist touches the other fist.", "Ba'zilar musht urishtiradi — bir musht boshqasiga tegadi."),
      w("🫁", "chest", "tʃest|chest", "ot", "Ko'krak", "The front part of your body under your neck.", "He put his hand on his chest and said «Salom».", "U qo'lini ko'ksiga qo'yib: «Salom», dedi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🕊️", "peace", "piːs|piis", "ot", "Tinchlik", "When there is no war or fighting.", "A handshake was once a sign of peace.", "Qo'l siqish bir paytlar tinchlik belgisi bo'lgan."),
      w("🗡️", "weapon", "ˈwepən|wepan", "ot", "Qurol", "Something you use to fight, e.g. a knife.", "He opened his hand to show he had no weapon.", "Quroli yo'qligini ko'rsatish uchun kaftini ochdi."),
      w("🤵", "impression", "ɪmˈpreʃn|impreshn", "ot", "Taassurot", "The feeling you have about someone.", "If you're late, you'll give a bad impression.", "Kechiksangiz, yomon taassurot qoldirasiz."),
      w("🦠", "germ", "dʒɜːm|joom", "ot", "Mikrob", "A very small living thing that can make you ill.", "You can't see a germ with your eyes.", "Mikrobni ko'z bilan ko'rib bo'lmaydi."),
      w("😤", "rude", "ruːd|ruud", "sifat", "Qo'pol", "Not polite.", "It's rude to look at your phone during dinner.", "Ovqat paytida telefonga qarash qo'pollik."),
      w("🎉", "congratulate", "kənˈɡrætʃuleɪt|kangrechuleyt", "fe'l", "Tabriklamoq", "Tell someone you're happy about their success.", "Everyone came to congratulate the winner.", "Hamma g'olibni tabriklashga keldi."),
      w("🎓", "ceremony", "ˈserəməni|seramani", "ot", "Marosim", "An important formal event.", "The graduation ceremony starts at 9 a.m.", "Bitiruv marosimi soat 9 da boshlanadi."),
      w("🫡", "respect", "rɪˈspekt|rispekt", "fe'l", "Hurmat qilmoq", "Have a high opinion of someone.", "Children should respect older people.", "Bolalar kattalarni hurmat qilishi kerak."),
      w("👖", "informal", "ɪnˈfɔːml|infooml", "sifat", "Norasmiy", "Relaxed; for friends and family.", "«Hi» is an informal greeting.", "«Hi» — norasmiy salomlashish."),
      w("🌬️", "gentle", "ˈdʒentl|jentl", "sifat", "Yumshoq, mayin", "Soft; not strong.", "Some cultures prefer a gentle handshake.", "Ba'zi madaniyatlarda yengil qo'l siqish ma'qul."),
    ],
  },
];

const GREET = `HELLO FROM TASHKENT
My name's Emma and I teach English in Uzbekistan. Before I came, I read three books about greetings. They didn't help much!
On my first day I put out my hand to every teacher. Some shook it, but an older man just smiled, put his right hand on his chest and nodded. I was worried. Was he angry with me? My friend Dilfuza laughed. «If a man here doesn't shake your hand, it doesn't mean he's rude,» she said. «He's showing respect.»
Women were different. They hugged me and kissed me on the cheek, sometimes three or four times! And nobody just says «hello». If you meet a neighbour, they'll ask about your health, your work, your parents and your children. If you answer only «fine», they might think you're unfriendly.
Now I love it. Next month I'm going home to Manchester. If I greet my neighbours like this, they'll think I've gone crazy!`;
const read = reading(GREET);

const tf = trueFalse(`TIPS FOR A JOB INTERVIEW
• If you arrive late, you'll give a bad impression. Get there ten minutes early.
• Smile and shake hands. If your handshake is too weak, they might think you're shy. But don't break anyone's fingers!
• If you don't understand a question, ask. They won't mind.
• Don't put your elbows on the table and don't touch your face all the time.
• If you don't get the job, don't worry. You'll do better next time!`);

const advice = hearing("Are you going to Japan on business? Here's some advice. First, people often bow instead of shaking hands. If you bow too, they will be pleased. Second, when someone gives you a business card, take it with two hands and read it. If you put it in your pocket immediately, you might seem rude. And finally, take off your shoes if you visit someone's home. Don't worry too much. If you make a small mistake but you're polite, nobody will be angry.");

export const B1_25_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("If it rains, we'll stay at home.", ["If it rains, we'll stay at home.", "If it rains, we stayed at home.", "It rained, so we stayed at home.", "If it rains, we won't stay at home."]),
      listen("She might come if you ask her.", ["She might come if you ask her.", "She'll come if you ask her.", "She might come if I ask her.", "She might not come if you ask her."]),
      listen("They shook hands.", ["They shook hands.", "They shake hands.", "They should shake hands.", "They took hands."]),
      listen("He nodded and smiled.", ["He nodded and smiled.", "He nods and smiles.", "He needed a smile.", "He noticed and smiled."]),
      listen("You won't be late if you go now.", ["You won't be late if you go now.", "You'll be late if you go now.", "You won't be late if we go now.", "You want to be late if you go now."]),
      listen("tongue", ["tongue", "thumb", "tank", "tan"]),
      listen("cheek", ["cheek", "chick", "chin", "check"]),
      listen("weapon", ["weapon", "weather", "woman", "weekend"]),
    ],
  },
  {
    title: "Parts of the body",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the meanings.",
    questions: pairs([
      ["forehead|above your eyes", "chin|under your mouth", "elbow|in the middle of your arm", "shoulder|between your neck and arm"],
      ["thumb|a short, thick finger", "tongue|you taste with it", "fist|a closed hand", "chest|your heart is inside it"],
    ]),
  },
  {
    title: "What are they doing?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct verb.",
    questions: [
      say("At the end of a concert, people ___ their hands.", ["clap", "nod", "hug", "kiss"]),
      say("When I want to say «yes» without words, I ___.", ["nod", "clap", "press", "shake"]),
      say("My sister was crying, so I ___ her.", ["hugged", "nodded", "clapped", "greeted"]),
      say("In business, people usually ___ hands when they meet.", ["shake", "touch on", "clap", "press on"]),
      say("We all went to ___ them on their new baby.", ["congratulate", "respect", "greet", "press"]),
      say("Please ___ for the photo!", ["smile", "nod", "bump", "touch"]),
    ],
  },
  {
    title: "A business trip to Japan",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the advice. Choose the correct answer.",
    questions: [
      advice("How do people in Japan often greet each other?", ["They bow.", "They hug.", "They kiss.", "They clap."]),
      advice("What should you do with a business card?", ["Take it with two hands and read it", "Put it in your pocket at once", "Give it back", "Write on it"]),
      advice("What might happen if you don't read the card?", ["You might seem rude.", "You'll lose your job.", "People will laugh.", "You won't get another one."]),
      advice("When should you take off your shoes?", ["In someone's home", "In the office", "In a restaurant", "In the street"]),
      advice("What does the speaker say about small mistakes?", ["They aren't a problem if you're polite.", "You mustn't make any.", "People will be angry.", "They're very funny."]),
    ],
  },
  {
    title: "If …",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear four sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-9.1"), [
        ["If Pablo comes here, he ___ his family.", "will bring", "might bring", "won't bring"],
        ["If you ___ Lin, she won't be happy.", "don't visit", "visit", "didn't visit"],
        ["If I meet the Director, I ___ discuss my pay.", "might", "will", "won't"],
        ["If I don't stay for dinner, ___ upset?", "will they be", "are they", "were they"],
      ]),
    ],
  },
  {
    title: "Hello from Tashkent",
    skill: "Reading",
    kind: "reading",
    instructions: "Read Emma's blog. Choose the correct answer.",
    questions: [
      read("Why was Emma worried on her first day?", ["A man didn't shake her hand.", "Nobody smiled at her.", "She forgot her books.", "A woman kissed her."]),
      read("What did the man's greeting mean?", ["He respected her.", "He was angry.", "He was ill.", "He didn't see her."]),
      read("How did the women greet her?", ["With hugs and kisses", "With a nod", "With a handshake", "They didn't greet her."]),
      read("What will neighbours do if you meet them?", ["They'll ask a lot of questions.", "They'll say only hello.", "They'll invite you home.", "They'll walk away."]),
      read("What does Emma think about her neighbours in Manchester?", ["They aren't used to long greetings.", "They're crazy.", "They're very friendly.", "They always hug."]),
    ],
  },
  {
    title: "Interview tips",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the tips. True or false?",
    questions: [
      tf("You should arrive exactly on time.", false, "Get there ten minutes early."),
      tf("A very weak handshake might give the wrong idea.", true),
      tf("You mustn't ask questions in an interview.", false, "If you don't understand, ask."),
      tf("It isn't a good idea to touch your face a lot.", true),
      tf("The writer thinks one bad interview is a disaster.", false, "You'll do better next time."),
    ],
  },
  {
    title: "Choose the form",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("If you ___ at people, they'll like you.", ["smile", "will smile", "smiled", "smiling"]),
      say("If we don't hurry, we ___ the bus.", ["'ll miss", "miss", "missed", "'ll to miss"]),
      say("She won't come if you ___ her.", ["don't invite", "won't invite", "not invite", "didn't to invite"]),
      say("I'm not sure, but if it's sunny, we ___ to the lake.", ["might go", "went", "won't go", "go to"]),
      say("What ___ if I don't pass the exam?", ["will happen", "happens will", "happened", "is happen"]),
      say("If he ___ the answer, he'll tell us.", ["knows", "will know", "know", "knew"]),
      say("You'll give a good impression if you ___ on time.", ["are", "will be", "were", "be"]),
      say("If you touch that plate, you ___ your hand. It's really hot!", ["'ll burn", "burned", "burn will", "won't burn"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the correct form: present simple or will / won't.",
    questions: written([
      ["If I ___ (have) time, I'll call you tonight.", "have"],
      ["If you keep your hands clean, you ___ (not / get) ill.", "won't get|will not get"],
      ["People ___ (think) you're unfriendly if you don't say hello.", "will think|'ll think"],
      ["If she ___ (not / study), she won't pass.", "doesn't study|does not study"],
      ["If you ___ (get) a cold, it won't be the end of the world.", "get"],
      ["My mum ___ (be) really happy if I call her today.", "will be|'ll be"],
    ]),
  },
  {
    title: "Match the halves",
    skill: "Grammar",
    kind: "match",
    instructions: "Match the two halves of the sentences.",
    questions: pairs([
      ["If you eat too much,|you'll feel ill.", "If it snows tonight,|the roads will be dangerous.", "If I save enough money,|I'll buy a new laptop.", "If you don't eat breakfast,|you'll be hungry by ten."],
      ["If we take a taxi,|we'll get there faster.", "If you're rude to people,|they won't help you.", "If the shop is closed,|we'll order online.", "If she gets the job,|she'll move to Samarkand."],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("If it *will rain, we'll take a taxi.", "if + present: rains."),
      mistake("If you don't hurry, you *missed the train.", "You'll miss the train."),
      mistake("She'll be angry if he *forget her birthday.", "he forgets."),
      mistake("If I see him, I'll *to tell him.", "will + tell."),
      mistake("They always *clap hands when they meet a new customer: «Nice to meet you!»", "shake hands."),
      mistake("She kissed her aunt *in the cheek.", "on the cheek."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "People will like you if you smile.",
      "What will happen if we are late?",
      "We might be late if the traffic is bad.",
      "He put his hand on his chest.",
      "You will not make friends if you never talk.",
      "They shake hands for a very long time.",
    ]),
  },
  {
    title: "What will you do?",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What will you do if it rains on Sunday?", ["I'll stay at home and watch a film.", "It rained on Sunday.", "I stay at home yesterday.", "If it rains."]),
      say("How do people greet each other in your country?", ["They usually shake hands or put a hand on their chest.", "They greet yes.", "Hello, how are you?", "They're greeting since 1990."]),
      say("Do I have to take a present?", ["No, but if you take some flowers, they'll be happy.", "Yes, you took it.", "If you present.", "No, it's a past."]),
      say("What if I forget his name?", ["Just ask him again. He won't mind.", "His name is forget.", "You forgot it yesterday.", "If you forget."]),
      say("Will she be angry if I don't come?", ["She might be a bit sad.", "Yes, she was.", "No, she doesn't come.", "She's angry of me."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "If you smile, people will like you.",
      "We might be late if the traffic is bad.",
      "She won't be happy if you don't visit her.",
      "They shake hands when they meet.",
      "What will happen if we're late?",
      "He nodded and smiled at me.",
    ]),
  },
];
