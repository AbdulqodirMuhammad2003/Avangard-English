/**
 * B1, 33-dars — «Underwater art and opinions». Frazali fe'llar (set up,
 * take up, give up, find out, carry on …), fikr bildirish, rozi bo'lish va
 * muloyim e'tiroz, taqdimot slaydi yozish va internet xavfsizligi.
 * Navigate B1, 11.3–11.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_33_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🏗️", "set up", "ˌset ˈʌp|set ap", "fe'l", "Ochmoq, tashkil qilmoq", "Start a business or an organization.", "They want to set up a business this year.", "Ular bu yil biznes ochmoqchi."),
      w("🎾", "take up", "ˌteɪk ˈʌp|teyk ap", "fe'l", "(Mashg'ulotni) boshlamoq", "Start a new hobby or sport.", "I'd like to take up swimming.", "Suzish bilan shug'ullanishni boshlamoqchiman."),
      w("🏳️", "give up", "ˌɡɪv ˈʌp|giv ap", "fe'l", "Tashlamoq, taslim bo'lmoq", "Stop doing or trying something.", "Don't give up! You can do it.", "Taslim bo'lma! Uddalaysan."),
      w("🔎", "find out", "ˌfaɪnd ˈaʊt|faynd aut", "fe'l", "Bilib olmoq, aniqlamoq", "Get information about something.", "You need to find out the answer yourself.", "Javobni o'zingiz aniqlashingiz kerak."),
      w("🧒", "grow up", "ˌɡrəʊ ˈʌp|grou ap", "fe'l", "Ulg'aymoq", "Become an adult.", "I want to be a pilot when I grow up.", "Katta bo'lsam uchuvchi bo'lmoqchiman."),
      w("▶️", "carry on", "ˌkæri ˈɒn|keri on", "fe'l", "Davom ettirmoq", "Continue.", "Carry on! I'm listening.", "Davom et! Eshityapman."),
      w("🧥", "put on", "ˌpʊt ˈɒn|put on", "fe'l", "Kiymoq", "Cover your body with clothes, make-up, etc.", "Put on your coat. It's cold.", "Paltongni kiy. Havo sovuq."),
      w("⬇️", "put down", "ˌpʊt ˈdaʊn|put daun", "fe'l", "Qo'ymoq (pastga)", "Place something on a table, the floor, etc.", "Put down your pens, please.", "Ruchkalarni qo'ying, iltimos."),
      w("🤿", "diving", "ˈdaɪvɪŋ|dayving", "ot", "Suv ostiga sho'ng'ish", "Swimming under the water with special equipment.", "We went diving in the Red Sea.", "Biz Qizil dengizda sho'ng'idik."),
      w("🪸", "coral reef", "ˈkɒrəl riːf|koral riif", "ot", "Marjon rifi", "A place in the sea where corals and many fish live.", "Thousands of fish live on this coral reef.", "Bu marjon rifida minglab baliq yashaydi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🗿", "sculptor", "ˈskʌlptə|skalpta", "ot", "Haykaltarosh", "An artist who makes things from stone, wood, etc.", "He's been a sculptor for a long time.", "U ko'pdan beri haykaltarosh."),
      w("🗽", "statue", "ˈstætʃuː|stechuu", "ot", "Haykal", "A model of a person made of stone or metal.", "There's a statue in the middle of the square.", "Maydon o'rtasida haykal bor."),
      w("🌊", "underwater", "ˌʌndəˈwɔːtə|andawoota", "sifat", "Suv ostidagi", "Below the surface of the water.", "It's an underwater museum.", "Bu suv ostidagi muzey."),
      w("🙈", "privacy", "ˈprɪvəsi|privasi", "ot", "Shaxsiy hayot daxlsizligi", "Being alone and not watched by others.", "There isn't much privacy in a hospital.", "Kasalxonada xoli qolish qiyin."),
      w("💭", "opinion", "əˈpɪnjən|apinyan", "ot", "Fikr", "What you think about something.", "In my opinion, the film was too long.", "Menimcha, film juda uzun edi."),
      w("👍", "agree", "əˈɡriː|agrii", "fe'l", "Rozi bo'lmoq", "Have the same idea as someone.", "I agree with you.", "Fikringizga qo'shilaman."),
      w("👎", "disagree", "ˌdɪsəˈɡriː|disagrii", "fe'l", "Rozi bo'lmaslik", "Have a different idea from someone.", "I'm afraid I disagree.", "Afsuski, men rozi emasman."),
      w("🎯", "take your point", "ˌteɪk jə ˈpɔɪnt|teyk ya poynt", "ibora", "Fikringizni tushunmoq", "Understand someone's idea (before you disagree).", "I take your point, but it's too expensive.", "Fikringizni tushundim, lekin bu juda qimmat."),
      w("🙋", "personally", "ˈpɜːsənəli|poosanali", "ravish", "Shaxsan (menimcha)", "Used to give your own opinion.", "Personally, I don't like big parties.", "Shaxsan men katta bazmlarni yoqtirmayman."),
      w("😳", "embarrassed", "ɪmˈbærəst|imberast", "sifat", "Uyalgan, xijolat", "Shy or uncomfortable because of something you did.", "I was so embarrassed that my face went red.", "Shunday uyaldimki, yuzim qizarib ketdi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🔒", "secure", "sɪˈkjʊə|sikyua", "sifat", "Xavfsiz, himoyalangan", "Safe; hard to enter or steal.", "Public Wi-Fi is not always secure.", "Ommaviy Wi-Fi doim ham xavfsiz emas."),
      w("📎", "attachment", "əˈtætʃmənt|atechmant", "ot", "Ilova qilingan fayl", "A file that you send with an email.", "Don't open an attachment from a stranger.", "Notanish odamdan kelgan ilovani ochmang."),
      w("🔑", "password", "ˈpɑːswɜːd|paaswood", "ot", "Parol", "Secret letters and numbers to open an account.", "Never share your password with anyone.", "Parolingizni hech kimga aytmang."),
      w("🦝", "steal", "stiːl|stiil", "fe'l", "O'g'irlamoq", "Take something that isn't yours.", "Someone might steal your laptop.", "Birov noutbukingizni o'g'irlashi mumkin."),
      w("📽️", "presentation", "ˌpreznˈteɪʃn|prezanteyshn", "ot", "Taqdimot", "A talk about a subject, often with slides.", "I have to give a presentation tomorrow.", "Ertaga taqdimot qilishim kerak."),
      w("🖼️", "slide", "slaɪd|slayd", "ot", "Slayd", "One page of a presentation.", "Use one idea on each slide.", "Har bir slaydda bitta fikr bering."),
      w("🗝️", "key point", "ˌkiː ˈpɔɪnt|kii poynt", "ot", "Asosiy fikr", "The most important idea.", "Write only one key point on each line.", "Har qatorga faqat bitta asosiy fikr yozing."),
      w("💾", "data", "ˈdeɪtə|deyta", "ot", "Ma'lumotlar", "Facts or information, often on a computer.", "Don't send personal data by email.", "Shaxsiy ma'lumotlarni email orqali yubormang."),
      w("📹", "camera", "ˈkæmərə|kemra", "ot", "Kamera", "A machine that takes photos or videos.", "There's a camera on every corner.", "Har burchakda kamera bor."),
      w("🛡️", "protect", "prəˈtekt|pratekt", "fe'l", "Himoya qilmoq", "Keep someone or something safe.", "We need to protect the oceans.", "Biz okeanlarni himoya qilishimiz kerak."),
    ],
  },
];

const MURAL = `THE WALLS THAT TALK
Nodira Rashidova took up painting at the age of fifty-two. Before that, she was a bus driver in Nukus.
«I used to drive past the same grey walls every day,» she says. «One morning I thought: I can carry on looking at them, or I can put some colour on them!» She found out who owned the first wall, asked for permission, and painted a huge blue fish on it.
Not everybody liked it. «Some neighbours said a fish in the desert was silly. I took their point, but the Aral Sea used to be full of fish. I want children to grow up knowing that.»
There were other problems. The first winter destroyed the paint, and someone stole her ladder. But Nodira didn't give up. Last year she set up a small art school, and now twenty teenagers help her. They've painted thirty-one walls, and tourists come to take photos of them.
«My husband says I never put my brush down,» she laughs. «In his opinion, our own kitchen walls are still waiting!»`;
const read = reading(MURAL);

const tf = trueFalse(`STAYING SAFE ON SOCIAL MEDIA
• Do not accept messages from strangers.
• Use a different password for every site.
• Never post holiday photos before you are back home: thieves read social media too.
• Only open links if you trust the sender.
• Ask friends before posting their photos.
• Feeling angry? Wait one hour before writing a comment.`);

export const B1_33_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I'm not sure about that.", ["I'm not sure about that.", "I'm sure about that.", "I'm not sure it's a bat.", "I wasn't sure about that."]),
      listen("That's a good point.", ["That's a good point.", "That's a good pint.", "What a good point.", "That's the good point."]),
      listen("He never gives up.", ["He never gives up.", "He never gets up.", "He never gave up.", "He'll never give up."]),
      listen("Did you find out?", ["Did you find out?", "Did you find it?", "Do you find out?", "Did you go out?"]),
      listen("I want to take up tennis.", ["I want to take up tennis.", "I want to take a tennis ball.", "I won't take up tennis.", "I want to pick up tennis."]),
      listen("opinion", ["opinion", "option", "onion", "open it"]),
      listen("privacy", ["privacy", "private", "pharmacy", "primary"]),
      listen("statue", ["statue", "status", "station", "stature"]),
    ],
  },
  {
    title: "Phrasal verbs",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the phrasal verbs to the meanings.",
    questions: pairs([
      ["set up|start a business", "take up|start a hobby", "give up|stop trying", "find out|discover"],
      ["carry on|continue", "grow up|become an adult", "put on|start wearing", "put down|place on a table"],
    ]),
  },
  {
    title: "Which phrasal verb?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct words.",
    questions: [
      say("My uncle ___ a small company last year.", ["set up", "took up", "gave up", "put on"]),
      say("She ___ golf when she retired.", ["took up", "set up", "grew up", "found out"]),
      say("It's cold. ___ a jumper.", ["Put on", "Put down", "Take up", "Carry on"]),
      say("How did you ___ my address?", ["find out", "grow up", "give up", "set up"]),
      say("I ___ in a small village near Khiva.", ["grew up", "gave up", "set up", "put down"]),
      say("The baby's asleep. You can ___ now.", ["put her down", "put down her", "put on her", "carry on her"]),
      say("This bag is heavy. Can I ___?", ["put it down", "put down it", "put it on up", "down put it"]),
    ],
  },
  {
    title: "Two phrases",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear two short phrases. Choose the missing words.",
    questions: [
      gaps(track("11.3"), [
        ["Why ___ there?", "did you go", "do you go", "did he go"],
        ["___ always loved …", "I've", "I", "He's"],
      ]),
    ],
  },
  {
    title: "An unusual place",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the first part of the interview. Choose the correct answer.",
    questions: [
      hearing(track("11.7"))("What place is Steve talking about?", ["An underwater sculpture park", "A beach hotel", "An island museum", "A diving school"]),
      hearing(track("11.7"))("How can you see it?", ["Only by diving", "By boat", "From a plane", "Through a window"]),
      hearing(track("11.7"))("Where is it?", ["In the Caribbean Sea", "In the Red Sea", "Near Australia", "In the Black Sea"]),
      hearing(track("11.7"))("How do the statues help nature?", ["They help coral reefs to grow.", "They keep sharks away.", "They clean the water.", "They stop the waves."]),
    ],
  },
  {
    title: "The statues",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the second part. Choose the correct answer.",
    questions: [
      hearing(track("11.8"))("How many statues are there in «Grace Reef»?", ["Sixteen", "Sixty", "Twenty-six", "Ten"]),
      hearing(track("11.8"))("Why can you see a different number of statues each day?", ["The sand moves.", "Divers move them.", "Fish hide them.", "The artist changes them."]),
      hearing(track("11.8"))("How many children are in the circle?", ["26", "15", "16", "6"]),
      hearing(track("11.8"))("How long did it take to make the circle?", ["About six months", "About a week", "Two years", "Fifteen days"]),
      hearing(track("11.8"))("How did he put the circle in the sea?", ["One statue at a time", "All in one piece", "With a big ship", "With twenty-six divers"]),
    ],
  },
  {
    title: "Is privacy dead?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to people on the street. Choose the correct answer.",
    questions: [
      hearing(track("11.9"))("What does Hannah think about cameras?", ["She doesn't mind them much.", "She hates them.", "She has never seen one.", "She wants to remove them."]),
      hearing(track("11.9"))("What happened to Pilar after a concert?", ["Someone put a video of her online.", "Someone stole her phone.", "She lost her friends.", "She met a famous singer."]),
      hearing(track("11.9"))("What does Lena say?", ["She isn't sure.", "Privacy is dead.", "She never goes online.", "She strongly disagrees."]),
      hearing(track("11.9"))("What did the guests do at the party in New York?", ["They posted photos during the meal.", "They ate nothing.", "They left early.", "They broke a camera."]),
    ],
  },
  {
    title: "Polite opinions",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("11.9"), [
        ["No, I'm ___ I disagree.", "afraid", "sorry", "sure"],
        ["Well, ___, yeah.", "maybe", "perhaps", "right"],
        ["Yeah, that's a good ___.", "point", "idea", "question"],
        ["___, I don't like that, so yeah, I agree.", "Personally", "Actually", "Honestly"],
        ["Oh, I'm not ___ about that.", "sure", "happy", "worried"],
        ["I ___ your point, but we don't share everything.", "take", "see", "get"],
        ["I don't have strong ___ on this really.", "views", "ideas", "opinions"],
      ]),
    ],
  },
  {
    title: "The walls that talk",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What did Nodira do before she started painting?", ["She drove a bus.", "She taught art.", "She sold fish.", "She was a photographer."]),
      read("What did she do before she painted the first wall?", ["She asked the owner.", "She set up a school.", "She bought the wall.", "She asked her husband."]),
      read("Why did she paint a fish?", ["There used to be many fish in the Aral Sea.", "She likes eating fish.", "The neighbours asked for it.", "It was easy to paint."]),
      read("Which problem did she have?", ["Bad weather damaged her work.", "Nobody wanted to help.", "Tourists were rude.", "The paint was too expensive."]),
      read("What does her husband joke about?", ["She hasn't painted their kitchen.", "She has no time to cook.", "She spends too much money.", "She can't paint well."]),
    ],
  },
  {
    title: "A good slide",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the presentation slide. True or false?",
    questions: [
      tf("You should have more than one password.", true),
      tf("It's a good idea to post photos while you're on holiday.", false, "Wait until you are back home."),
      tf("You shouldn't open a link from someone you don't trust.", true),
      tf("You can post photos of friends without asking.", false, "Ask friends before posting."),
      tf("The slide says you should answer quickly when you're angry.", false, "Wait one hour."),
    ],
  },
  {
    title: "Writing for a slide",
    skill: "Writing",
    kind: "choice",
    instructions: "Choose the best line for a presentation slide.",
    questions: [
      say("I think you shouldn't tell people in your office your password.", ["Do not share passwords.", "You shouldn't really tell your password, I think.", "Passwords are a problem, aren't they?", "I don't think sharing is a good idea because it's bad."]),
      say("It's not a good idea to leave your work laptop in your car because someone might steal it.", ["Never leave laptops in cars.", "I wouldn't leave my laptop in the car, you know.", "Laptop car steal.", "Someone stole my laptop once and it was terrible."]),
      say("Don't send your PIN number or your bank account number in an email.", ["Do not email bank details.", "Don't send your PIN, your account number and other numbers.", "I never email my PIN.", "Emails can't have numbers in them."]),
      say("Good slides have …", ["a few short key points", "long sentences", "lots of jokes and stories", "no title"]),
    ],
  },
  {
    title: "Write one word",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the missing word.",
    questions: written([
      ["Don't stop. Carry ___!", "on"],
      ["In my ___, dogs are better than cats.", "opinion|view"],
      ["I'm sorry, ___ I don't really agree.", "but"],
      ["He gave ___ smoking last year.", "up"],
      ["They set ___ a charity for children.", "up"],
      ["Can you find ___ what time the train leaves?", "out"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I *am agree with you.", "agree is a verb: I agree."),
      mistake("She took *on yoga last summer.", "start a hobby = take up."),
      mistake("I'm afraid I *not agree.", "I don't agree / I disagree."),
      mistake("My brother wants to set *on his own business.", "set up."),
      mistake("*For my opinion, it's a bad idea.", "In my opinion."),
      mistake("He never gives up *try.", "give up + -ing: trying."),
    ],
  },
  {
    title: "Agree or disagree",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("I think children spend too much time online. (You agree.)", ["Yeah, that's a good point.", "I'm afraid I disagree.", "I'm not sure about that.", "I don't have strong views."]),
      say("Only old people worry about privacy. (You politely disagree.)", ["I'm sorry, but I don't really agree.", "You're wrong!", "That's right.", "No. Stupid idea."]),
      say("Do you think there are too many cameras in the city?", ["I don't have strong views on this, really.", "Yes, I have a camera.", "Cameras take photos.", "I'm agree."]),
      say("Books are better than films.", ["True, but what about documentaries?", "Yes, I'm book.", "I read it.", "Films are in the cinema."]),
      say("Everyone should be on social media for work.", ["I take your point, but some people don't need it.", "I take your phone.", "It works.", "You should do it up."]),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I am sorry but I do not really agree.",
      "He set up a museum under the sea.",
      "I take your point but I am not sure.",
      "She took up diving when she was a child.",
      "Can you put it down carefully?",
      "Personally I do not like big cities.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'm afraid I disagree.",
      "That's a good point.",
      "I take your point, but I'm not sure.",
      "In my opinion, it's a great idea.",
      "Never give up!",
      "I'd like to set up my own business.",
    ]),
  },
];
