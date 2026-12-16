/**
 * B1, 22-dars — «The amazing human brain». Miya haqidagi afsonalar,
 * ko'nikmalar (solve problems, tell jokes, take care of …), good at / terrible at.
 * Grammatika: can, be able to (hozirgi va kelasi zamon).
 * Navigate B1, 8.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_22_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🧠", "brain", "breɪn|breyn", "ot", "Miya", "The part of your body that thinks.", "The human brain can think creatively.", "Inson miyasi ijodiy fikrlay oladi."),
      w("🫀", "organ", "ˈɔːɡən|oogan", "ot", "Organ, a'zo", "A part inside the body, for example the heart.", "The brain is an amazing organ.", "Miya ajoyib organ."),
      w("🐉", "myth", "mɪθ|mis", "ot", "Afsona, noto'g'ri tushuncha", "A story many people believe, but it isn't true.", "It's a myth that we only use 10% of our brain.", "Miyamizning faqat 10 foizini ishlatamiz degani — afsona."),
      w("💭", "thought", "θɔːt|soot", "ot", "Fikr, o'y", "An idea in your mind.", "That's an interesting thought.", "Bu qiziq fikr."),
      w("🥹", "emotion", "ɪˈməʊʃn|imoushn", "ot", "His-tuyg'u", "A strong feeling, like love or anger.", "Fear is a very strong emotion.", "Qo'rquv juda kuchli his."),
      w("🌈", "imagination", "ɪˌmædʒɪˈneɪʃn|imajineyshn", "ot", "Tasavvur", "The ability to think of new ideas and pictures.", "She uses her imagination to come up with great ideas.", "U ajoyib g'oyalar topish uchun tasavvurini ishlatadi."),
      w("🎨", "creatively", "kriˈeɪtɪvli|krieytivli", "ravish", "Ijodiy", "Using new ideas.", "Will computers ever think creatively, like humans?", "Kompyuterlar qachondir odamlardek ijodiy fikrlay oladimi?"),
      w("🗣️", "bilingual", "ˌbaɪˈlɪŋɡwəl|baylingual", "sifat", "Ikki tilli", "Able to speak two languages very well.", "My cousins are bilingual — they speak Uzbek and Russian.", "Jiyanlarim ikki tilli — o'zbekcha va ruscha gapirishadi."),
      w("🧪", "experiment", "ɪkˈsperɪmənt|iksperimant", "ot", "Tajriba", "A scientific test.", "Scientists did an experiment with 200 people.", "Olimlar 200 kishi bilan tajriba o'tkazdi."),
      w("🔧", "repair", "rɪˈpeə|ripea", "fe'l", "Tuzatmoq, tiklamoq", "Make something work again.", "The brain is sometimes able to repair itself.", "Miya ba'zan o'zini o'zi tiklay oladi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("💬", "communication skills", "kəˌmjuːnɪˈkeɪʃn skɪlz|kamyuunikeyshn skilz", "ot", "Muloqot ko'nikmalari", "Being good at speaking and listening to people.", "I have very good communication skills.", "Muloqot ko'nikmalarim juda yaxshi."),
      w("🛠️", "practical skills", "ˈpræktɪkl skɪlz|prektikl skilz", "ot", "Amaliy ko'nikmalar", "Being good at making, fixing and doing things.", "Her practical skills are excellent.", "Uning amaliy ko'nikmalari a'lo."),
      w("🗺️", "map reading", "ˈmæp ˌriːdɪŋ|mep riiding", "ot", "Xaritani o'qish", "Understanding a map.", "I'll drive, but are you any good at map reading?", "Men haydayman, lekin sen xaritani yaxshi o'qiysanmi?"),
      w("🔤", "spelling", "ˈspelɪŋ|speling", "ot", "Imlo", "Writing words with the correct letters.", "He's not very good at spelling.", "U imloda unchalik yaxshi emas."),
      w("🤲", "take care of", "ˌteɪk ˈkeər əv|teyk kea ov", "ibora", "G'amxo'rlik qilmoq", "Look after someone.", "Nurses take care of sick people.", "Hamshiralar bemorlarga g'amxo'rlik qiladi."),
      w("🎤", "make a speech", "ˌmeɪk ə ˈspiːtʃ|meyk a spiich", "ibora", "Nutq so'zlamoq", "Speak in front of a group of people.", "I had to make a speech at my sister's wedding.", "Singlimning to'yida nutq so'zlashimga to'g'ri keldi."),
      w("📋", "follow instructions", "ˌfɒləʊ ɪnˈstrʌkʃnz|folou instrakshnz", "ibora", "Ko'rsatmalarga amal qilmoq", "Do what someone or something tells you.", "Follow instructions carefully when you take medicine.", "Dori ichganda ko'rsatmalarga diqqat bilan amal qiling."),
      w("🧩", "solve", "sɒlv|solv", "fe'l", "Hal qilmoq, yechmoq", "Find the answer to a problem.", "Can you solve this computer problem?", "Bu kompyuter muammosini hal qila olasanmi?"),
      w("😂", "tell jokes", "ˌtel ˈdʒəʊks|tel jouks", "ibora", "Hazil (latifa) aytmoq", "Say funny things to make people laugh.", "My uncle loves to tell jokes.", "Amakim latifa aytishni yaxshi ko'radi."),
      w("🎪", "organize", "ˈɔːɡənaɪz|ooganayz", "fe'l", "Tashkil qilmoq", "Plan and prepare an event.", "Who's going to organize the party?", "Bazmni kim tashkil qiladi?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("💪", "ability", "əˈbɪləti|abilati", "ot", "Qobiliyat", "Being able to do something.", "She has the ability to learn languages quickly.", "Uning tillarni tez o'rganish qobiliyati bor."),
      w("🌟", "brilliant at", "ˈbrɪliənt ət|briliant at", "ibora", "Juda zo'r (biror ishda)", "Very, very good at something.", "He's brilliant at chess.", "U shaxmatda juda zo'r."),
      w("🙃", "terrible at", "ˈterəbl ət|terabl at", "ibora", "Juda yomon (biror ishda)", "Very bad at something.", "I'm terrible at remembering people's names.", "Odamlarning ismini eslab qolishda juda yomonman."),
      w("🧷", "remember", "rɪˈmembə|rimemba", "fe'l", "Eslab qolmoq, eslamoq", "Keep something in your mind.", "I can't remember her phone number.", "Uning telefon raqamini eslay olmayapman."),
      w("📣", "explain", "ɪkˈspleɪn|ikspleyn", "fe'l", "Tushuntirmoq", "Make something easy to understand.", "Can you explain this rule, please?", "Bu qoidani tushuntirib bera olasizmi?"),
      w("🧐", "understand", "ˌʌndəˈstænd|andastend", "fe'l", "Tushunmoq", "Know the meaning of something.", "I don't understand how this machine works.", "Bu mashina qanday ishlashini tushunmayman."),
      w("🤖", "robot", "ˈrəʊbɒt|roubot", "ot", "Robot", "A machine that can do a person's work.", "One day a robot might cook your dinner.", "Bir kun kelib robot kechki ovqatingizni pishirishi mumkin."),
      w("📡", "scan", "skæn|sken", "fe'l", "Skanerlamoq", "Use a machine to look inside something.", "Computers will soon be able to scan our brains.", "Kompyuterlar tez orada miyamizni skanerlay oladi."),
      w("🤔", "doubt", "daʊt|daut", "fe'l", "Shubhalanmoq", "Think that something is probably not true.", "I doubt that machines will ever feel pain.", "Mashinalar qachondir og'riq his qilishiga shubham bor."),
      w("🗑️", "useless", "ˈjuːsləs|yuuslas", "sifat", "Foydasiz; hech narsaga yaramaydigan", "Not useful; very bad at something.", "This old map is useless — the roads have changed.", "Bu eski xarita foydasiz — yo'llar o'zgargan."),
    ],
  },
];

const MEMORY = `THE WOMAN WHO NEVER FORGETS A FACE
Most of us can remember around five thousand faces. Sevara, a 34-year-old police officer, can remember many more. She's a «super-recognizer»: only one or two people in a hundred have this ability.
«I'm terrible at names,» she laughs, «and I can't read a map. But if I see your face for two seconds, I'll be able to recognize you in ten years.»
At work Sevara watches videos from street cameras. Computers are able to check thousands of pictures in a minute, but they still make mistakes when the light is bad or somebody is wearing a hat. Sevara isn't as fast, but she's usually right. Last year she was the person who found a missing child at a busy station.
Will computers be able to do her job one day? «They might be able to find faces better than me,» she says. «But they won't be able to talk to a frightened child. People will always need people.»`;
const read = reading(MEMORY);

const tf = trueFalse(`JOB: OFFICE HERO
Are you good at solving problems? Our small company is looking for a person with practical skills. You must be able to fix simple things (doors, lights, printers) and explain things clearly on the phone. You don't have to be brilliant at maths, but you can't be terrible at spelling: you'll write emails every day. You won't be able to work from home, because we need you in the office. Can you start in March? Call us!`);

export const B1_22_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I can't remember her name.", ["I can't remember her name.", "I can remember her name.", "I can't remember his name.", "I won't remember her name."]),
      listen("She'll be able to help you.", ["She'll be able to help you.", "She's able to help you.", "She won't be able to help you.", "She might be able to help you."]),
      listen("He's brilliant at maths.", ["He's brilliant at maths.", "He's brilliant at maps.", "He isn't brilliant at maths.", "She's brilliant at maths."]),
      listen("We won't be able to come.", ["We won't be able to come.", "We will be able to come.", "We weren't able to come.", "We want to be able to come."]),
      listen("Can you solve this problem?", ["Can you solve this problem?", "Can't you solve this problem?", "Can you show this problem?", "Could you solve this problem?"]),
      listen("thought", ["thought", "taught", "though", "throat"]),
      listen("myth", ["myth", "mix", "miss", "month"]),
      listen("ability", ["ability", "able", "facility", "a billion"]),
    ],
  },
  {
    title: "Skills",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the parts of the phrases.",
    questions: pairs([
      ["take care of|children", "tell|jokes", "solve|a problem", "follow|instructions"],
      ["make|a speech", "organize|an event", "fix|a broken chair", "remember|people's names"],
    ]),
  },
  {
    title: "Which word?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("People say carrots help you see in the dark, but that's just a ___.", ["myth", "thought", "skill", "brain"]),
      say("She speaks Uzbek with her dad and English with her mum. She's ___.", ["bilingual", "creative", "practical", "useless"]),
      say("Children have a great ___. They make up wonderful stories.", ["imagination", "experiment", "organ", "spelling"]),
      say("He can fix anything. He has great ___ skills.", ["practical", "communication", "terrible", "spelling"]),
      say("The teacher ___ the rule three times, and now I understand it.", ["explained", "doubted", "scanned", "repaired"]),
      say("The heart is an ___ in your body.", ["organ", "emotion", "ability", "experiment"]),
    ],
  },
  {
    title: "Brain myths",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the radio programme about the brain. Choose the correct answer.",
    questions: [
      hearing(track("8.1"))("How much of our brain do we use?", ["All of it", "10%", "Half of it", "About 20%"]),
      hearing(track("8.1"))("What does Dr Fernandez say about boys' brains?", ["They're bigger at birth, but boys aren't more intelligent.", "They're smaller at birth.", "They make boys more intelligent.", "They're the same size as girls' brains."]),
      hearing(track("8.1"))("Does classical music help you to remember things?", ["No, that's not true.", "Yes, if it's by Mozart.", "Only when you're a baby.", "Yes, but only with CDs."]),
      hearing(track("8.1"))("What does he say about children with two languages?", ["They can speak both very well.", "They learn to speak later.", "They mix up the words.", "They should start with one."]),
      hearing(track("8.1"))("Can the brain repair itself?", ["Sometimes – it depends on the problem.", "Always", "Never", "Only in children"]),
      hearing(track("8.1"))("Who might the new technology help?", ["People with speech problems", "Musicians", "Teachers", "Drivers"]),
    ],
  },
  {
    title: "Computers and our thoughts",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the last part of the programme. Choose the missing words.",
    questions: [
      gaps(track("8.2"), [
        ["Computers will soon ___ scan our brains.", "be able to", "have to", "want to"],
        ["They ___ to understand the thoughts though.", "won't be able", "will be able", "aren't able"],
        ["People ___ to dictate letters just by thinking.", "will be able", "won't be able", "are able"],
        ["People with speech problems ___ to communicate just by thinking.", "might be able", "will be able", "won't be able"],
      ]),
    ],
  },
  {
    title: "Good at, terrible at",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear seven sentences, from very good to very bad. Choose the missing words.",
    questions: [
      gaps(track("8.3"), [
        ["He's brilliant at ___.", "solving computer problems", "telling jokes", "map reading"],
        ["I'm … good at ___.", "fixing things", "spelling", "making things"],
        ["She's good at ___.", "spelling", "speaking", "swimming"],
        ["She's quite good at ___.", "map reading", "map making", "reading books"],
        ["I'm OK at ___.", "following instructions", "giving instructions", "asking questions"],
        ["He isn't very good at ___.", "telling jokes", "telling lies", "selling things"],
        ["I'm … at ___.", "remembering people's names", "remembering dates", "forgetting people's names"],
      ]),
    ],
  },
  {
    title: "Grammar sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear the sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-8.1"), [
        ["The human brain ___ creatively.", "can think", "can't think", "is thinking"],
        ["Computers ___ to feel emotions.", "aren't able", "are able", "won't be able"],
        ["___ her name? No, I can't.", "Can you remember", "Do you remember", "Could you remember"],
        ["Is he able to ___ in an experiment?", "take part", "take place", "be part"],
        ["She ___ to remember our number.", "might not be able", "won't be able", "isn't able"],
        ["I ___ to pass this exam.", "won't be able", "will be able", "might be able"],
        ["We ___ to talk to robots in the future.", "will be able", "might be able", "won't be able"],
      ]),
    ],
  },
  {
    title: "The woman who never forgets a face",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What is a «super-recognizer»?", ["A person who remembers very many faces", "A computer program", "A street camera", "A person who remembers names"]),
      read("What is Sevara bad at?", ["Remembering names and reading maps", "Remembering faces", "Talking to children", "Her job"]),
      read("When do computers make mistakes?", ["When the light is bad", "When they work too fast", "At busy stations", "When there are many pictures"]),
      read("What did she do last year?", ["She found a lost child.", "She lost her job.", "She learned to use a computer.", "She worked at a station."]),
      read("What does she think about the future?", ["Computers won't be able to replace people completely.", "Computers will do all her work.", "Nobody will need police officers.", "Computers will never find faces."]),
    ],
  },
  {
    title: "A job advert",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the advert. True or false?",
    questions: [
      tf("The person must be able to fix printers.", true),
      tf("You have to be very good at maths.", false, "You don't have to be brilliant at maths."),
      tf("Spelling is important for this job.", true),
      tf("You will be able to work at home sometimes.", false, "You won't be able to work from home."),
      tf("The person will speak to people on the phone.", true),
    ],
  },
  {
    title: "can or be able to?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("It's too dark now, but we ___ read the map in the morning.", ["'ll be able to", "can to", "are able", "will can"]),
      say("She ___ swim when she was four, and she's still great!", ["could", "can", "will be able to", "is able to"]),
      say("I'd like to ___ play the piano.", ["be able to", "can", "able to", "could"]),
      say("They ___ speak three languages. They grew up in Switzerland.", ["can", "able to", "can to", "are able"]),
      say("I'm busy tonight, so I ___ come to your party. Sorry!", ["won't be able to", "won't can", "am not able", "don't can"]),
      say("He ___ able to help you. I'm not sure, so ask him.", ["might be", "might", "can be", "will"]),
      say("Will robots ever ___ love someone?", ["be able to", "can", "able to", "are able to"]),
      say("I'm useless at ___ things.", ["fixing", "fix", "to fix", "fixed"]),
    ],
  },
  {
    title: "Write be able to",
    skill: "Grammar",
    kind: "type",
    instructions: "Complete with the correct form of be able to (with will, won't or might if necessary).",
    questions: written([
      ["They can't fix the TV today, but they ___ fix it tomorrow. (definite)", "will be able to|'ll be able to"],
      ["I can't speak Polish now, but perhaps I ___ speak it next year. (possible)", "might be able to"],
      ["I've broken my arm, so I ___ play tennis next week. (definite, not)", "won't be able to|will not be able to"],
      ["I want to ___ understand films in English.", "be able to"],
      ["Birds ___ fly thousands of kilometres. (present)", "are able to|can"],
      ["Will people ___ live on the Moon one day?", "be able to"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("My brother can *to drive a bus.", "can + infinitive without to."),
      mistake("I'm not very good *in spelling.", "good at."),
      mistake("She's brilliant at *solve problems.", "at + -ing."),
      mistake("We will *can talk to robots one day.", "will be able to."),
      mistake("He *doesn't able to come today.", "isn't able to."),
      mistake("My dad *says jokes all the time.", "tell jokes."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "We will be able to talk to robots.",
      "I am terrible at remembering names.",
      "How good are you at telling jokes?",
      "She might not be able to come tomorrow.",
      "Computers are not able to feel emotions.",
      "I would like to be able to dance.",
    ]),
  },
  {
    title: "How good are you?",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("How good are you at cooking?", ["I'm OK. I can make plov!", "I'm cooking well yesterday.", "Yes, I'm good.", "I'm at the kitchen."]),
      say("Can you fix my computer?", ["I'm afraid not. I'm useless at that.", "Yes, I'm able it.", "I can to fix.", "No, I don't."]),
      say("Will you be able to come on Sunday?", ["I'm not sure. I might be able to.", "Yes, I can came.", "Sunday is able.", "No, I'm not can."]),
      say("How well can you speak Russian?", ["Quite well, but my spelling is terrible.", "Yes, I can.", "I speak it every day's.", "It's a language."]),
      say("Who's the best person to organize the party?", ["Nodira. She's brilliant at organizing things.", "The party is on Friday.", "Organizing is best.", "Because it's fun."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'm terrible at remembering names.",
      "She's brilliant at solving problems.",
      "We'll be able to talk to robots.",
      "I won't be able to come.",
      "How good are you at telling jokes?",
      "Computers aren't able to feel emotions.",
    ]),
  },
];
