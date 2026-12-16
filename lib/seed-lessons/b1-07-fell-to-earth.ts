/**
 * B1, 7-dars — «The man who fell to Earth». Harakat fe'llari va predloglari
 * (drop, land, towards, out of …), Felix Baumgartner sakrashi haqidagi dastur.
 * Grammatika: past simple, qachon bo'lganini aytish (ago, last, in, on, when).
 * Navigate B1, 3.1 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_07_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("📱", "drop", "drɒp|drop", "fe'l", "Tushirib yubormoq", "Let something fall by accident.", "If you drop your phone into water, dry it quickly.", "Telefoningizni suvga tushirib yuborsangiz, tezda quriting."),
      w("🛬", "land", "lænd|lend", "fe'l", "Qo'nmoq", "Come down to the ground from the air.", "The plane will land in ten minutes.", "Samolyot o'n daqiqada qo'nadi."),
      w("🛫", "take off", "ˌteɪk ˈɒf|teyk of", "fe'l", "Uchib ketmoq, havoga ko'tarilmoq", "Leave the ground and start flying.", "Come and watch the plane take off.", "Keling, samolyot uchishini tomosha qiling."),
      w("🤸", "jump", "dʒʌmp|jamp", "fe'l", "Sakramoq", "Push yourself off the ground with your legs.", "The children jump up and down when they're happy.", "Bolalar xursand bo'lsa, sakrashadi."),
      w("🤿", "dive", "daɪv|dayv", "fe'l", "Sho'ng'imoq", "Go into water with your head and arms first.", "Watch him dive into the swimming pool.", "Uning basseynga sho'ng'ishini tomosha qiling."),
      w("🍂", "fall", "fɔːl|fool", "fe'l", "Yiqilmoq, tushib ketmoq", "Go down quickly to the ground.", "Watch out! That tree is going to fall.", "Ehtiyot bo'ling! Anavi daraxt yiqilay deyapti."),
      w("🏋️", "lift", "lɪft|lift", "fe'l", "Ko'tarmoq", "Move something up.", "Can you help me lift the new TV out of its box?", "Yangi televizorni qutisidan ko'tarib olishga yordam berasizmi?"),
      w("🌅", "rise", "raɪz|rayz", "fe'l", "Ko'tarilmoq, chiqmoq", "Go up.", "Warm air will always rise.", "Iliq havo doim yuqoriga ko'tariladi."),
      w("🧗", "climb", "klaɪm|klaym", "fe'l", "Tirmashib chiqmoq", "Go up using your hands and feet.", "I'll climb in through that open window.", "Men anavi ochiq derazadan tirmashib kiraman."),
      w("🪂", "parachute", "ˈpærəʃuːt|perashuut", "ot", "Parashyut", "A large piece of cloth that helps you fall slowly from a plane.", "His parachute opened and he came down slowly.", "Uning parashyuti ochildi va u sekin tushdi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("➡️", "towards", "təˈwɔːdz|tawoodz", "predlog", "… tomonga", "In the direction of.", "Look! Martha is walking towards us.", "Qarang! Marta biz tomonga kelyapti."),
      w("📤", "out of", "ˈaʊt əv|aut av", "predlog", "… ichidan tashqariga", "From inside to outside.", "He moved slowly out of the capsule.", "U kapsuladan sekin chiqdi."),
      w("📥", "into", "ˈɪntuː|intuu", "predlog", "… ichiga", "From outside to inside.", "They ran into the garden.", "Ular bog'ga yugurib kirishdi."),
      w("🚪", "through", "θruː|sruu", "predlog", "… orqali, ichidan", "From one side to the other side of something.", "She walked through the open door.", "U ochiq eshikdan o'tdi."),
      w("🌉", "over", "ˈəʊvə|ouva", "predlog", "… ustidan", "Above and across something.", "The horse jumped over the wall.", "Ot devor ustidan sakrab o'tdi."),
      w("🛤️", "along", "əˈlɒŋ|along", "predlog", "… bo'ylab", "From one end to the other of a road or river.", "We walked along the river for an hour.", "Biz daryo bo'ylab bir soat yurdik."),
      w("⏩", "forwards", "ˈfɔːwədz|foowadz", "ravish", "Oldinga", "Towards the front.", "She was running too fast and fell forwards.", "U juda tez yugurayotib, oldinga yiqildi."),
      w("⏪", "backwards", "ˈbækwədz|bekwadz", "ravish", "Orqaga", "Towards the back.", "Scuba divers usually dive backwards out of a boat.", "G'avvoslar qayiqdan odatda orqasi bilan sho'ng'iydi."),
      w("🔄", "round and round", "ˌraʊnd ən ˈraʊnd|raund an raund", "ibora", "Aylanib-aylanib", "Turning in circles many times.", "He suddenly began to turn round and round.", "U birdan aylanib-aylanib keta boshladi."),
      w("↕️", "up and down", "ˌʌp ən ˈdaʊn|ap an daun", "ibora", "Yuqoriga-pastga", "First up, then down, many times.", "Everybody shouted and jumped up and down.", "Hamma baqirib, sakray boshladi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🎈", "balloon", "bəˈluːn|baluun", "ot", "Havo shari", "A large bag full of gas that flies in the air.", "A large balloon took him up into space.", "Katta havo shari uni kosmosga olib chiqdi."),
      w("🚀", "capsule", "ˈkæpsjuːl|kepsyuul", "ot", "Kapsula", "The small closed part of a spacecraft where people sit.", "There was only one seat in the capsule.", "Kapsulada faqat bitta o'rindiq bor edi."),
      w("🪂", "skydiving", "ˈskaɪdaɪvɪŋ|skaydayving", "ot", "Parashyutdan sakrash sporti", "The sport of jumping from a plane with a parachute.", "He began skydiving when he was 16.", "U 16 yoshida parashyutdan sakrashni boshlagan."),
      w("🏆", "achievement", "əˈtʃiːvmənt|achiivmant", "ot", "Yutuq", "Something good and difficult that you have done.", "Finishing the marathon was a great achievement.", "Marafonni tugatish katta yutuq edi."),
      w("🌍", "world record", "ˌwɜːld ˈrekɔːd|woold rekood", "ot", "Jahon rekordi", "The best result in the world.", "She ran very fast and broke the world record.", "U juda tez yugurib, jahon rekordini yangiladi."),
      w("📏", "height", "haɪt|hayt", "ot", "Balandlik", "How high something is.", "He jumped from a height of 38 kilometres.", "U 38 kilometr balandlikdan sakradi."),
      w("👶", "grow up", "ˌɡrəʊ ˈʌp|grou ap", "fe'l", "Ulg'aymoq, voyaga yetmoq", "Change from a child to an adult.", "Where did you grow up?", "Siz qayerda ulg'aygansiz?"),
      w("🙂", "safely", "ˈseɪfli|seyfli", "ravish", "Xavfsiz, eson-omon", "Without danger or problems.", "He landed safely in the desert.", "U cho'lga eson-omon qo'ndi."),
      w("📅", "the other day", "ði ˈʌðə deɪ|zi aza dey", "ibora", "Yaqinda, shu kunlarda", "A few days ago.", "I saw your brother the other day.", "Yaqinda akangizni ko'rdim."),
      w("🗓️", "the year before last", "ðə ˌjɪə bɪˌfɔː ˈlɑːst|za yia bifoo laast", "ibora", "Bultur emas, undan oldingi yil", "Two years ago.", "We moved to this flat the year before last.", "Bu kvartiraga ikki yil oldin ko'chib kelganmiz."),
    ],
  },
];

const TEXT = `HIGHER THAN FELIX
Felix Baumgartner's jump in 2012 was amazing, but his record for the highest jump didn't last very long. In October 2014 a computer scientist called Alan Eustace jumped from an even greater height — more than 41 kilometres above the Earth. He was 57 years old.
Eustace worked for a big internet company, but he loved planes and parachutes. He prepared for his jump in secret with a small team. He didn't use a capsule. Instead, he hung under a huge balloon in a special suit. It took him about two hours to go up.
Then he fell for several minutes, opened his parachute and landed safely in New Mexico. There were no TV cameras and no crowds. Many people only read about it in the newspaper the next day!`;
const read = reading(TEXT);

export const B1_07_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("He didn't think about the view.", ["He didn't think about the view.", "He didn't drink by the pool.", "He doesn't think about the view.", "He did think about the view."]),
      listen("She landed safely.", ["She landed safely.", "She lands safely.", "She lifted it safely.", "She planned it safely."]),
      listen("They needed a new balloon.", ["They needed a new balloon.", "They need a new balloon.", "They needed two balloons.", "They heated a new balloon."]),
      listen("Did you fall down the stairs?", ["Did you fall down the stairs?", "Do you fall down the stairs?", "Did you walk down the stairs?", "Did he fall down the stairs?"]),
      listen("I saw him the other day.", ["I saw him the other day.", "I saw him the whole day.", "I see him every day.", "I saw his other day."]),
      listen("towards", ["towards", "forwards", "to work", "two words"]),
      listen("height", ["height", "hate", "eight", "hide"]),
      listen("climbed", ["climbed", "climb", "claimed", "cleaned"]),
    ],
  },
  {
    title: "Up or down?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Does the verb mean going up or going down?",
    questions: [
      say("rise", ["going up", "going down"]),
      say("land", ["going down", "going up"]),
      say("take off", ["going up", "going down"]),
      say("fall", ["going down", "going up"]),
      say("climb", ["going up", "going down"]),
      say("drop", ["going down", "going up"]),
      say("lift", ["going up", "going down"]),
      say("dive", ["going down", "going up"]),
    ],
  },
  {
    title: "Opposites and pairs",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the two halves.",
    questions: pairs([
      ["into|out of", "forwards|backwards", "take off|land", "up|down"],
      ["break|a world record", "walk along|the river", "climb through|the window", "jump over|the wall"],
      ["begin|began", "fly|flew", "wear|wore", "grow|grew"],
    ]),
  },
  {
    title: "The space jump",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a radio programme about Felix Baumgartner. Choose the correct answer.",
    questions: [
      hearing(track("3.1"))("Why did Baumgartner make history?", ["He was the first person to fall faster than sound.", "He was the first person in space.", "He flew around the Earth.", "He built the biggest balloon."]),
      hearing(track("3.1"))("What height did he jump from?", ["38 kilometres", "8 kilometres", "28 kilometres", "380 kilometres"]),
      hearing(track("3.1"))("What did he do on the way up?", ["He sent a tweet.", "He slept.", "He phoned his mother.", "He had lunch."]),
      hearing(track("3.1"))("What was he thinking before the jump?", ["He wanted to get home alive.", "The view was beautiful.", "He wanted to break the record.", "The Earth was very small."]),
      hearing(track("3.1"))("What went wrong after he jumped?", ["He started to turn round and round.", "His parachute didn't open.", "His phone broke.", "He fell too slowly."]),
      hearing(track("3.1"))("What did he do after he landed?", ["He fell on his knees because he was so happy.", "He called a doctor.", "He sent another tweet.", "He jumped up and down."]),
    ],
  },
  {
    title: "Three sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear three sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-3.1"), [
        ["The plane ___ half an hour late, but landed on time.", "took off", "takes off", "turned off"],
        ["I ___ very well last night.", "didn't sleep", "don't sleep", "slept"],
        ["___ the stairs?", "Did you fall down", "Do you fall down", "Did you run down"],
      ]),
    ],
  },
  {
    title: "Higher than Felix",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("What did Alan Eustace do in 2014?", ["He broke Baumgartner's height record.", "He jumped with Baumgartner.", "He built a plane.", "He started a company."]),
      read("What was his job?", ["He was a computer scientist.", "He was a pilot.", "He was a TV reporter.", "He was a doctor."]),
      read("How was his jump different from Baumgartner's?", ["He didn't travel in a capsule.", "He didn't use a balloon.", "He didn't wear a suit.", "He didn't have a parachute."]),
      read("How long did it take him to go up?", ["About two hours", "Several minutes", "Half an hour", "A whole day"]),
      read("Why didn't many people know about the jump that day?", ["He prepared for it in secret.", "It happened at night.", "He landed in another country.", "The newspapers didn't believe him."]),
    ],
  },
  {
    title: "Through, over or into?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("The dog ran ___ me and jumped on me!", ["towards", "over", "out of", "along"]),
      say("The train went ___ a long, dark tunnel.", ["through", "over", "towards", "backwards"]),
      say("She took the keys ___ her bag.", ["out of", "into", "along", "over"]),
      say("We cycled ___ the canal for ten kilometres.", ["along", "into", "through", "out of"]),
      say("He dived ___ the pool.", ["into", "out of", "along", "over"]),
      say("The ball flew ___ the wall into the next garden.", ["over", "along", "into", "forwards"]),
      say("Don't walk ___! You can't see where you're going.", ["backwards", "forwards", "towards", "over"]),
    ],
  },
  {
    title: "Past simple",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the past simple.",
    questions: written([
      ["He ___ (grow) up in a small village.", "grew"],
      ["They ___ (plan) the trip for six months.", "planned"],
      ["She ___ (not / enjoy) the flight.", "didn't enjoy|did not enjoy"],
      ["I ___ (copy) the address into my phone.", "copied"],
      ["It ___ (take) us three hours to get home.", "took"],
      ["We ___ (be) very tired after the journey.", "were"],
      ["He ___ (wear) a special suit for the jump.", "wore"],
      ["They ___ (marry) the year after.", "married"],
      ["She ___ (set) a new world record in 2019.", "set"],
    ]),
  },
  {
    title: "Questions and negatives",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("___ any problems during the jump?", ["Did he have", "Had he", "Did he had", "Was he have"]),
      say("We ___ the museum because it was closed.", ["didn't visit", "didn't visited", "weren't visit", "don't visited"]),
      say("Where ___ last weekend?", ["did you go", "did you went", "you went", "were you go"]),
      say("The passengers ___ from Uzbekistan.", ["weren't", "didn't be", "wasn't", "don't were"]),
      say("When ___ an amazing view?", ["did you last see", "did you last saw", "you last saw", "last did you see"]),
      say("Who ___ the window?", ["broke", "did break", "did broke", "break"]),
    ],
  },
  {
    title: "When did it happen?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct word or phrase.",
    questions: [
      say("They got married ___ 2014.", ["in", "on", "at", "ago"]),
      say("She called me ___ Tuesday.", ["on", "in", "at", "the"]),
      say("I finished school three years ___.", ["ago", "before", "last", "past"]),
      say("We met them ___ night.", ["last", "the last", "yesterday", "in"]),
      say("He learnt to swim ___ he was five.", ["when", "in", "ago", "last"]),
      say("I saw her ___ day before yesterday.", ["the", "on", "in", "a"]),
      say("The accident happened ___ 21st April.", ["on", "in", "at", "last"]),
    ],
  },
  {
    title: "One more syllable",
    skill: "Pronunciation",
    kind: "choice",
    instructions: "Does -ed add an extra syllable /ɪd/?",
    questions: [
      say("start → started", ["Yes, /ɪd/", "No"]),
      say("work → worked", ["No", "Yes, /ɪd/"]),
      say("decide → decided", ["Yes, /ɪd/", "No"]),
      say("move → moved", ["No", "Yes, /ɪd/"]),
      say("need → needed", ["Yes, /ɪd/", "No"]),
      say("watch → watched", ["No", "Yes, /ɪd/"]),
      say("land → landed", ["Yes, /ɪd/", "No"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Did you *saw the plane take off?", "Did you see."),
      mistake("She *falled off her bike yesterday.", "fall → fell."),
      mistake("He didn't *slept the night before the jump.", "didn't sleep."),
      mistake("We *was very pleased with the result.", "we were."),
      mistake("They *fly to Istanbul two weeks ago.", "two weeks ago → flew."),
      mistake("I was born *on 2008.", "in + year."),
      mistake("He *stoped the car and got out.", "stop → stopped (double p)."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "When did you last go on a journey?",
      "He moved slowly out of the capsule.",
      "She began skydiving when she was sixteen.",
      "The plane landed half an hour ago.",
      "They did not sleep well last night.",
      "Why did he jump from a balloon?",
    ]),
  },
  {
    title: "Talk about the past",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("When did you last go to a wedding?", ["The month before last. My cousin got married.", "I go to weddings.", "Yes, I did.", "Next Saturday."]),
      say("Where did you grow up?", ["In a small town near Bukhara.", "When I was young.", "I grow up fast.", "For ten years."]),
      say("How was your flight?", ["It took off late, but it was fine.", "It takes off at ten.", "It's a big plane.", "I fly on Monday."]),
      say("Did you enjoy the skydiving?", ["Yes! I was scared at first, but I loved it.", "Yes, I enjoy.", "No, I don't.", "I did skydiving it."]),
      say("What did you do the other day?", ["I climbed a mountain with my friends.", "I climb mountains.", "It's Tuesday.", "I'm climbing now."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "She decided to jump.",
      "The plane landed on time.",
      "They needed some help.",
      "He watched the balloon for an hour.",
      "I didn't sleep very well last night.",
      "When did you last send a text?",
    ]),
  },
];
