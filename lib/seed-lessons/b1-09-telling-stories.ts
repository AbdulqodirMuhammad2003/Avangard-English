/**
 * B1, 9-dars — «Strangers and stories». Harakat tarzi ravishlari (politely,
 * angrily …), liftdagi odob, hikoya aytish va unga javob berish, vaqt ketma-
 * ketligi (at first, in the end …), undoshdan oldingi -t va -d.
 * Navigate B1, 3.3–3.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_09_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🙏", "politely", "pəˈlaɪtli|palaytli", "ravish", "Xushmuomalalik bilan", "In a polite way.", "She smiled politely and said hello.", "U xushmuomalalik bilan jilmayib, salom berdi."),
      w("😡", "angrily", "ˈæŋɡrəli|engrali", "ravish", "Jahl bilan", "In an angry way.", "He looked at me angrily.", "U menga jahl bilan qaradi."),
      w("🌸", "nicely", "ˈnaɪsli|naysli", "ravish", "Yaxshilikcha, muloyim", "In a kind or pleasant way.", "I asked them nicely to turn the music down.", "Ulardan musiqani pasaytirishni muloyim so'radim."),
      w("🐇", "quickly", "ˈkwɪkli|kwikli", "ravish", "Tez", "Fast.", "He quickly moved to another seat.", "U tezda boshqa o'rindiqqa o'tdi."),
      w("👌", "easily", "ˈiːzəli|iizali", "ravish", "Osonlikcha", "Without difficulty.", "I can easily start a conversation with a stranger.", "Men notanish odam bilan osongina gap boshlay olaman."),
      w("👔", "smartly", "ˈsmɑːtli|smaatli", "ravish", "Ozoda va chiroyli (kiyinmoq)", "In clean, tidy, quite formal clothes.", "In my job I need to dress smartly.", "Ishimda ozoda va chiroyli kiyinishim kerak."),
      w("🗨️", "fluently", "ˈfluːəntli|fluuantli", "ravish", "Ravon", "Speaking a language easily and well.", "I would like to speak two languages fluently.", "Ikki tilda ravon gapirishni xohlardim."),
      w("📢", "loudly", "ˈlaʊdli|laudli", "ravish", "Baland ovozda", "With a lot of noise.", "I hate it when people speak loudly on their phones.", "Odamlar telefonda baland gaplashsa, yoqtirmayman."),
      w("🤫", "quietly", "ˈkwaɪətli|kwayatli", "ravish", "Sekin, past ovozda", "With very little noise.", "At the cinema people speak very quietly.", "Kinoteatrda odamlar juda sekin gapiradi."),
      w("🧐", "carefully", "ˈkeəfəli|keafali", "ravish", "Ehtiyotkorlik bilan", "With a lot of attention.", "Please drive carefully — the road is wet.", "Iltimos, ehtiyot bo'lib haydang — yo'l ho'l."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🕴️", "stranger", "ˈstreɪndʒə|streynja", "ot", "Notanish odam", "A person you don't know.", "Do you talk when you sit next to a stranger on a bus?", "Avtobusda notanish odam yonida o'tirsangiz, gaplashasizmi?"),
      w("👁️", "eye contact", "ˈaɪ ˌkɒntækt|ay kontekt", "ot", "Ko'z to'qnashuvi, ko'zga qarash", "Looking at somebody's eyes at the same time.", "She's very shy and never makes eye contact.", "U juda uyatchan, hech qachon ko'zga qaramaydi."),
      w("🙈", "avoid", "əˈvɔɪd|avoyd", "fe'l", "Chetlab o'tmoq, qochmoq", "Try not to do or meet something.", "I try to avoid people who are in a bad mood.", "Kayfiyati yomon odamlardan qochishga harakat qilaman."),
      w("🎧", "headphones", "ˈhedfəʊnz|hedfounz", "ot", "Quloqchin", "You wear them on your ears to listen to music.", "Put your headphones on to listen to your music.", "Musiqa tinglash uchun quloqchiningizni taqing."),
      w("😒", "bother", "ˈbɒðə|boza", "fe'l", "Bezovta qilmoq", "Make somebody feel annoyed or worried.", "It doesn't bother me if they listen to loud music.", "Ular baland musiqa tinglasa, meni bezovta qilmaydi."),
      w("🎭", "behaviour", "bɪˈheɪvjə|biheyvya", "ot", "Xulq-atvor", "The way somebody acts.", "You can see some interesting behaviour in lifts.", "Liftlarda qiziq xulq-atvorni ko'rish mumkin."),
      w("🔉", "turn it down", "ˌtɜːn ɪt ˈdaʊn|toon it daun", "ibora", "Ovozini pasaytirmoq", "Make something less loud.", "The music is too loud. Can you turn it down?", "Musiqa juda baland. Pasaytira olasizmi?"),
      w("🔄", "turn around", "ˌtɜːn əˈraʊnd|toon araund", "fe'l", "O'girilmoq", "Move so that you look the other way.", "People turn around when they enter a lift.", "Odamlar liftga kirganda o'girilib olishadi."),
      w("📐", "corner", "ˈkɔːnə|koona", "ot", "Burchak", "The place where two walls or sides meet.", "He was standing in the corner of the room.", "U xonaning burchagida turgan edi."),
      w("🧍", "act normally", "ˌækt ˈnɔːməli|ekt noomali", "ibora", "O'zini odatdagidek tutmoq", "Behave in the usual way.", "Just act normally and nobody will notice.", "O'zingizni odatdagidek tuting, hech kim sezmaydi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌱", "at first", "ət ˈfɜːst|at foost", "ibora", "Avvaliga", "In the beginning.", "At first I was scared, but then I loved it.", "Avvaliga qo'rqdim, lekin keyin yoqib qoldi."),
      w("🏁", "in the end", "ɪn ði ˈend|in zi end", "ibora", "Oxiri, oxir-oqibat", "Finally, after a period of time.", "It was all OK in the end.", "Oxiri hammasi yaxshi bo'ldi."),
      w("⏳", "a short time later", "ə ˌʃɔːt taɪm ˈleɪtə|a shoot taym leyta", "ibora", "Biroz vaqtdan so'ng", "After a short period of time.", "A rescue team arrived a short time later.", "Biroz vaqtdan so'ng qutqaruvchilar yetib keldi."),
      w("↪️", "anyway", "ˈeniweɪ|eniwey", "ravish", "Xullas, har holda", "We use it to go back to the story.", "So, anyway, I was feeling a bit thirsty.", "Xullas, men biroz chanqagan edim."),
      w("😂", "you're joking", "jɔː ˈdʒəʊkɪŋ|yoo jouking", "ibora", "Hazillashyapsan-ku!", "We say it when we are very surprised.", "You're joking! Did that really happen?", "Hazillashyapsan-ku! Rostdan shunday bo'ldimi?"),
      w("🚑", "accident", "ˈæksɪdənt|eksidant", "ot", "Baxtsiz hodisa, avariya", "Something bad that happens by chance.", "She had an accident on the last day of the holiday.", "Ta'tilning oxirgi kunida u baxtsiz hodisaga uchradi."),
      w("🦵", "broke her leg", "ˌbrəʊk hə ˈleɡ|brouk ha leg", "ibora", "Oyog'ini sindirib oldi", "Hurt her leg so that a bone was in two pieces.", "Martina fell and broke her leg.", "Martina yiqilib, oyog'ini sindirib oldi."),
      w("🌳", "crash into", "ˈkræʃ ˌɪntuː|kresh intuu", "ibora", "… ga urilib ketmoq", "Hit something hard while you are moving.", "Be careful! Don't crash into that tree!", "Ehtiyot bo'l! Anavi daraxtga urilib ketma!"),
      w("⛑️", "rescue team", "ˈreskjuː tiːm|reskyuu tiim", "ot", "Qutqaruv guruhi", "A group of people who help in an emergency.", "The rescue team took her to hospital.", "Qutqaruv guruhi uni kasalxonaga olib bordi."),
      w("🏂", "snowboarding", "ˈsnəʊbɔːdɪŋ|snoubooding", "ot", "Snoubordda uchish", "The sport of moving over snow on a board.", "A group of us went snowboarding in Switzerland.", "Bir guruh bo'lib Shveysariyaga snoubordda uchishga bordik."),
    ],
  },
];

const EMAIL = `Hi Malika,
Thanks for your email. You asked about my birthday — well, it was a disaster! I was planning a big party in our garden. To begin with, everything went well. The sun was shining, people were chatting happily and my brother was cooking kebabs.
Then, suddenly, our neighbour's dog jumped over the wall. It ran straight towards the table, grabbed the biggest kebab and crashed into my birthday cake! Everybody was shouting and my little cousin was crying loudly. A few minutes later it started to rain heavily, so we all ran into the house.
At first I was really disappointed, but after a while we began to laugh. My uncle played the guitar and we sang for hours. In the end, it was the best birthday of my life! And the neighbours came the next day with a new cake. They apologized very politely.
Write soon!
Love, Sevara`;
const read = reading(EMAIL);

export const B1_09_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. The final -t and -d are often very quiet. Choose what you hear.",
    questions: [
      listen("I don't look at strangers.", ["I don't look at strangers.", "I look at strangers.", "I won't look at strangers.", "I don't like strangers."]),
      listen("It isn't coming.", ["It isn't coming.", "It is coming.", "It wasn't coming.", "He isn't coming."]),
      listen("She speaks English fluently.", ["She speaks English fluently.", "She speaks English frequently.", "He speaks English fluently.", "She spoke English fluently."]),
      listen("Can you turn it down?", ["Can you turn it down?", "Can you turn around?", "Can't you turn it on?", "Can you turn it off?"]),
      listen("It was all OK in the end.", ["It was all OK in the end.", "It wasn't OK in the end.", "It was all OK at the weekend.", "It's all OK in the end."]),
      listen("quietly", ["quietly", "quickly", "quite", "quality"]),
      listen("avoid", ["avoid", "annoyed", "voice", "afford"]),
      listen("stranger", ["stranger", "strange", "stronger", "danger"]),
    ],
  },
  {
    title: "Make adverbs",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the adverb.",
    questions: written([
      ["He is a quick typist. → He types ___.", "quickly"],
      ["She is a good cook. → She cooks ___.", "well"],
      ["They are careful drivers. → They drive ___.", "carefully"],
      ["I'm a slow eater. → I eat ___.", "slowly"],
      ["She is a fast runner. → She runs ___.", "fast"],
      ["He was angry. → He shouted ___.", "angrily"],
      ["The test was easy. → I passed it ___.", "easily"],
      ["They were very polite. → They answered ___.", "politely"],
    ]),
  },
  {
    title: "Adjective or adverb?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("Please speak ___. The baby is sleeping.", ["quietly", "quiet"]),
      say("He's a very ___ driver.", ["careful", "carefully"]),
      say("She plays the piano really ___.", ["well", "good"]),
      say("My grandfather walks very ___.", ["slowly", "slow"]),
      say("They looked ___ in their new suits.", ["smart", "smartly"], "After look (= seem) we use an adjective."),
      say("He drives too ___.", ["fast", "fastly"]),
      say("You need to dress ___ for the interview.", ["smartly", "smart"]),
      say("It was an ___ question.", ["easy", "easily"]),
    ],
  },
  {
    title: "Final -t and -d",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear twelve phrases. Choose the word you hear.",
    questions: [
      gaps(track("3.10"), [
        ["___ me", "behind", "beside", "before"],
        ["___ floor", "first", "fourth", "fifth"],
        ["___ stop", "next", "last", "best"],
        ["___ look", "don't", "didn't", "can't"],
        ["___ lift", "fastest", "latest", "nearest"],
        ["___ people", "old", "cold", "told"],
        ["___ time", "second", "last", "first"],
        ["___ back", "stand", "send", "sit"],
        ["___ morning", "cold", "good", "hot"],
        ["___ Cup", "World", "Gold", "Word"],
        ["I ___ this", "found", "find", "need"],
        ["___ going up", "lift", "left", "list"],
      ]),
    ],
  },
  {
    title: "Where do people stand?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a psychologist talking about lifts. Choose the correct answer.",
    questions: [
      hearing(track("3.12"))("How do we act when we are alone in a lift?", ["Normally", "Strangely", "Nervously", "Angrily"]),
      hearing(track("3.12"))("Where do two people stand?", ["In opposite corners", "Next to each other", "In the middle", "Near the door"]),
      hearing(track("3.12"))("What shape do three people make?", ["A triangle", "A square", "A line", "A circle"]),
      hearing(track("3.12"))("Where does a fifth person usually stand?", ["In the middle", "In a corner", "Outside the lift", "By the buttons"]),
    ],
  },
  {
    title: "Lift behaviour",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the second part of the programme. Choose the missing words.",
    questions: [
      gaps(track("3.13"), [
        ["Some people say hello ___ or smile.", "politely", "quietly", "nicely"],
        ["Everybody ___ as soon as they enter the lift.", "turns around", "sits down", "looks up"],
        ["Some people look at the door, the floor or at the ___ buttons.", "lift", "red", "alarm"],
        ["Others look at their phones, their ___ or their ring.", "hands", "bags", "shoes"],
        ["But they never make ___ with the other people.", "eye contact", "friends", "jokes"],
        ["They stop their conversation or start speaking ___.", "quietly", "loudly", "quickly"],
        ["In small spaces we feel ___.", "anxious", "excited", "lonely"],
      ]),
    ],
  },
  {
    title: "Ryu and Marta",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to two stories. Choose the correct answer.",
    questions: [
      hearing(track("3.14"))("Where was Ryu when the funny thing happened?", ["On a train", "On a plane", "In a café", "At work"]),
      hearing(track("3.14"))("What was the young woman wearing?", ["A white blouse and a skirt", "A jacket and trousers", "A purple dress", "A dark coat"]),
      hearing(track("3.14"))("What happened to the juice?", ["It landed on the woman's clothes.", "Ryu drank all of it.", "The woman drank it.", "It fell on the floor."]),
      hearing(track("3.14"))("What did the woman say?", ["Nothing", "Sorry", "Thank you", "She shouted at Ryu."]),
      hearing(track("3.14"))("What was the weather like in the second story?", ["Clear and sunny", "Rainy", "Foggy", "Snowy"]),
      hearing(track("3.14"))("Why did the plane take off again?", ["Another plane was on the runway.", "The pilot was ill.", "There was a storm.", "The wheels were broken."]),
    ],
  },
  {
    title: "Story phrases",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear nine sentences. Choose the missing words.",
    questions: [
      gaps(track("3.15"), [
        ["A funny thing ___ this morning.", "happened", "started", "arrived"],
        ["So, ___, I was feeling a bit thirsty …", "anyway", "suddenly", "finally"],
        ["Oh ___!", "no", "yes", "dear"],
        ["I was so ___!", "embarrassed", "exhausted", "excited"],
        ["I had a bad ___ last year, when I was …", "experience", "dream", "accident"],
        ["You're ___!", "joking", "talking", "late"],
        ["I was ___ scared!", "really", "very", "quite"],
        ["So then ___ happened?", "what", "who", "how"],
        ["So it was all OK ___.", "in the end", "at the end", "at last"],
      ]),
    ],
  },
  {
    title: "A birthday disaster",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the email. Choose the correct answer.",
    questions: [
      read("What was the weather like at the beginning of the party?", ["Sunny", "Rainy", "Windy", "Cold"]),
      read("What did the dog do?", ["It took a kebab and hit the cake.", "It bit Sevara's cousin.", "It ran into the house.", "It broke the guitar."]),
      read("Why did everyone go inside?", ["It started to rain.", "They were tired.", "The dog was dangerous.", "Dinner was ready."]),
      read("How did Sevara feel in the end?", ["It was her best birthday.", "She was still disappointed.", "She was angry with her uncle.", "She was lonely."]),
      read("What did the neighbours do?", ["They said sorry and brought a cake.", "They sold the dog.", "They complained about the noise.", "They sang songs."]),
    ],
  },
  {
    title: "Time sequencers",
    skill: "Writing",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("The accident happened ___ she was snowboarding.", ["when", "after", "then"]),
      say("The ambulance arrived. ___ they took him to hospital.", ["Then", "When", "While"]),
      say("We waited for two hours, but ___ we went home.", ["in the end", "after", "at first"]),
      say("Her leg really hurt, but a few days ___ it felt better.", ["later", "then", "after that time"]),
      say("___ I hated the city, but after a year I loved it.", ["At first", "When", "Finally"]),
      say("I was walking home when ___ a car stopped next to me.", ["suddenly", "later", "at last"]),
      say("We looked for the cat all day. ___ we found it under the bed!", ["At last", "At first", "While"]),
    ],
  },
  {
    title: "Which phrase?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the phrases to their use.",
    questions: pairs([
      ["A funny thing happened.|starting a story", "So, anyway, …|going back to the story", "It was all OK in the end.|ending a story", "You're joking!|showing surprise"],
      ["make|eye contact", "have|an accident", "break|your leg", "turn down|the music"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She speaks English very *good.", "adverb: well."),
      mistake("He closed the door *quiet and left.", "quietly."),
      mistake("They were driving too *fastly on the wet road.", "fast doesn't change."),
      mistake("He looked at me *angryly.", "angry → angrily."),
      mistake("*In first I was nervous, but then I relaxed.", "At first."),
      mistake("A funny thing *was happened this morning.", "A funny thing happened."),
      mistake("We waited a long time, but *on the end he came.", "in the end."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I asked them nicely to turn it down.",
      "She can start a conversation very easily.",
      "He opened the box carefully.",
      "A funny thing happened this morning.",
      "I had a bad experience last year.",
      "Do you speak two languages fluently?",
    ]),
  },
  {
    title: "Respond to the story",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("A funny thing happened at work yesterday.", ["Really? What happened?", "Yes, I work.", "I'm fine, thanks.", "Goodbye!"]),
      say("The juice went all over her white shirt!", ["Oh no! What did she say?", "Congratulations!", "I like juice.", "It's my shirt."]),
      say("Then the plane took off again over the sea.", ["You're joking! So then what happened?", "That's boring.", "The sea is blue.", "I take off my coat."]),
      say("So, it was all OK in the end.", ["Phew! I'm glad.", "Oh no, that's terrible!", "At the end of the road.", "What's OK?"]),
      say("Excuse me, could you turn your music down, please?", ["Oh, sorry. Of course.", "Turn left here.", "I turned it yesterday.", "You're joking with music."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "A funny thing happened this morning.",
      "I was so embarrassed!",
      "You're joking!",
      "So then what happened?",
      "It was all OK in the end.",
      "He asked me politely to move.",
    ]),
  },
];
