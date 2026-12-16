/**
 * B1, 17-dars — «A long way home». Oila a'zolari (only child, twins, stepmother,
 * mother-in-law …) va hayotiy tajribalar.
 * Grammatika: present perfect simple va past simple, ever / never.
 * Navigate B1, 6.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_17_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("👪", "relative", "ˈrelətɪv|relativ", "ot", "Qarindosh", "A person in your family.", "My eldest relative is my grandmother.", "Eng keksa qarindoshim — buvim."),
      w("👫", "couple", "ˈkʌpl|kapl", "ot", "Juftlik, er-xotin", "Two people who are married or in a relationship.", "Nicole and Paul make a lovely couple.", "Nikol va Pol ajoyib juftlik."),
      w("🧒", "only child", "ˌəʊnli ˈtʃaɪld|ounli chayld", "ibora", "Yakka farzand", "A person with no brothers or sisters.", "I'm an only child, so the house was always quiet.", "Men yakka farzandman, shuning uchun uy doim tinch edi."),
      w("👯", "twins", "twɪnz|twinz", "ot", "Egizaklar", "Two children born on the same day to the same mother.", "My sister has had twins. A boy and a girl!", "Opam egizak tug'di. O'g'il va qiz!"),
      w("👩‍👧", "single parent", "ˌsɪŋɡl ˈpeərənt|singl pearant", "ibora", "Farzandini yolg'iz o'stirayotgan ota yoki ona", "A mother or father who looks after children alone.", "It isn't easy to be a single parent.", "Farzandni yolg'iz o'stirish oson emas."),
      w("👦", "nephew", "ˈnefjuː|nefyuu", "ot", "Jiyan (o'g'il)", "The son of your brother or sister.", "My nephew is five years old.", "Jiyanim besh yoshda."),
      w("👧", "niece", "niːs|niis", "ot", "Jiyan (qiz)", "The daughter of your brother or sister.", "I'm going to take my niece to the zoo.", "Jiyanimni hayvonot bog'iga olib bormoqchiman."),
      w("🧑‍🤝‍🧑", "cousin", "ˈkʌzn|kazn", "ot", "Amakivachcha, xolavachcha", "The child of your aunt or uncle.", "My cousin and I are the same age.", "Xolavachcham bilan tengdoshmiz."),
      w("👵", "great-grandmother", "ˌɡreɪt ˈɡrænmʌðə|greyt grenmaza", "ot", "Katta buvi", "The mother of your grandmother or grandfather.", "My great-grandmother lived to be 101.", "Katta buvim 101 yoshgacha yashagan."),
      w("🤵", "mother-in-law", "ˈmʌðər ɪn lɔː|mazarinloo", "ot", "Qaynona", "The mother of your husband or wife.", "My mother-in-law makes wonderful bread.", "Qaynonam ajoyib non yopadi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧔", "father-in-law", "ˈfɑːðər ɪn lɔː|faazarinloo", "ot", "Qaynota", "The father of your husband or wife.", "My father-in-law enjoys gardening.", "Qaynotam bog'dorchilikni yoqtiradi."),
      w("👩", "stepmother", "ˈstepmʌðə|stepmaza", "ot", "O'gay ona", "A woman who is married to your father but isn't your mother.", "My father married my stepmother when I was 12.", "Men 12 yoshligimda otam o'gay onamga uylangan."),
      w("👬", "half-brother", "ˈhɑːf brʌðə|haaf braza", "ot", "Otasi yoki onasi bir aka-uka", "A brother who has the same mother or the same father as you.", "I have a half-brother who lives in Spain.", "Ispaniyada yashaydigan otasi bir akam bor."),
      w("🤱", "adopt", "əˈdɒpt|adopt", "fe'l", "Farzandlikka olmoq", "Legally take a child into your family.", "They have decided to adopt a child.", "Ular bola asrab olishga qaror qilishdi."),
      w("💔", "get divorced", "ˌɡet dɪˈvɔːst|get divoost", "ibora", "Ajrashmoq", "Legally end your marriage.", "They got married young, but they didn't get divorced.", "Ular yosh turmush qurishgan, lekin ajrashishmagan."),
      w("↔️", "separate", "ˈsepəreɪt|separeyt", "fe'l", "Ajralmoq, ajratmoq", "Stop living together; or move apart.", "My grandparents decided to separate in 1990.", "Buvim va bobom 1990-yilda ajralishga qaror qilgan."),
      w("🧬", "related", "rɪˈleɪtɪd|rileytid", "sifat", "Qarindosh bo'lgan", "In the same family.", "Did you know that Pascal and Isabelle are related?", "Paskal va Izabel qarindosh ekanini bilarmidingiz?"),
      w("🌳", "family tree", "ˌfæməli ˈtriː|femali trii", "ot", "Shajara", "A drawing that shows all the people in a family.", "Last year my dad made our family tree.", "O'tgan yili dadam shajaramizni tuzdi."),
      w("👶", "grow up", "ˌɡrəʊ ˈʌp|grou ap", "fe'l", "Ulg'aymoq", "Change from a child into an adult.", "Where did you grow up?", "Qayerda ulg'aygansiz?"),
      w("🧡", "be close to", "ˌbi ˈkləʊs tə|bi klous ta", "ibora", "Yaqin bo'lmoq (insonga)", "Have a good and loving relationship.", "I want to be close to my children.", "Farzandlarimga yaqin bo'lishni istayman."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌊", "waterfall", "ˈwɔːtəfɔːl|wootafool", "ot", "Sharshara", "A place where a river falls from a high place.", "He recognized the waterfall near his village.", "U qishlog'i yaqinidagi sharsharani tanidi."),
      w("🛰️", "satellite image", "ˈsætəlaɪt ˌɪmɪdʒ|setalayt imij", "ot", "Sun'iy yo'ldoshdan olingan rasm", "A picture of the Earth from space.", "You can see your house on a satellite image.", "Uyingizni sun'iy yo'ldosh rasmida ko'rishingiz mumkin."),
      w("🏘️", "village", "ˈvɪlɪdʒ|vilij", "ot", "Qishloq", "A small place in the country where people live.", "He was born in a small village in India.", "U Hindistondagi kichik qishloqda tug'ilgan."),
      w("😴", "fall asleep", "ˌfɔːl əˈsliːp|fool asliip", "ibora", "Uxlab qolmoq", "Start to sleep.", "Did you fall asleep on the train?", "Poyezdda uxlab qoldingmi?"),
      w("🚏", "miss your stop", "ˌmɪs jɔː ˈstɒp|mis yoo stop", "ibora", "Bekatidan o'tib ketmoq", "Not get off the bus or train at the right place.", "Don't read on the bus or you'll miss your stop.", "Avtobusda o'qima, bekatingdan o'tib ketasan."),
      w("🌙", "overnight", "ˌəʊvəˈnaɪt|ouvanayt", "sifat", "Tungi, tuni bilan", "During the whole night.", "We took an overnight train to Bukhara.", "Buxoroga tungi poyezdda ketdik."),
      w("🤯", "incredible", "ɪnˈkredəbl|inkredabl", "sifat", "Aql bovar qilmaydigan", "Difficult to believe; amazing.", "What an incredible story!", "Qanday aql bovar qilmas voqea!"),
      w("🏡", "neighbour", "ˈneɪbə|neyba", "ot", "Qo'shni", "A person who lives near you.", "A neighbour helped him to find his mother.", "Qo'shnisi unga onasini topishga yordam berdi."),
      w("👀", "recognize", "ˈrekəɡnaɪz|rekagnayz", "fe'l", "Tanimoq", "Know somebody or something because you have seen them before.", "I didn't recognize you with short hair!", "Sochingiz kaltaligida sizni tanimadim!"),
      w("🧳", "experience", "ɪkˈspɪəriəns|ikspiarians", "ot", "Tajriba, boshdan kechirgan narsa", "Something that has happened to you.", "Travelling alone was an amazing experience.", "Yolg'iz sayohat qilish ajoyib tajriba bo'ldi."),
    ],
  },
];

const PHOTO = `FOUND AFTER FORTY YEARS
Madina Tosheva has lived in six different cities, but she has never forgotten her best friend, Olga. They grew up in the same street in Samarkand. In 1984 Olga's family moved to Canada, and the two girls lost contact.
«I've tried to find her many times,» says Madina. «I've written letters, and I've searched for her name on social media. But she got married and changed her surname.»
Then last spring, Madina's niece had an idea. She posted an old photo of the two girls on a website for people from Samarkand. Three days later a woman in Toronto recognized the photo. It was Olga's daughter!
In August the two friends met at Tashkent airport. «I recognized her smile immediately,» says Madina. «We talked all night.» Olga has already invited Madina to Canada. «I've never been on a plane,» Madina laughs, «but for Olga, I'll try it!»`;
const read = reading(PHOTO);

export const B1_17_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I've never been to India.", ["I've never been to India.", "I've ever been to India.", "I never go to India.", "I've just been to India."]),
      listen("Have you ever missed your stop?", ["Have you ever missed your stop?", "Did you ever miss your stop?", "Have you never missed your stop?", "Have you ever missed your shop?"]),
      listen("She's lost her keys.", ["She's lost her keys.", "She lost her keys.", "She's losing her keys.", "She's lost our keys."]),
      listen("He grew up in a small village.", ["He grew up in a small village.", "He's grown up in a small village.", "He grew up in a small valley.", "He grows up in a small village."]),
      listen("My nephew is an only child.", ["My nephew is an only child.", "My niece is an only child.", "My nephew is a lonely child.", "My nephew is only a child."]),
      listen("cousin", ["cousin", "cushion", "cooking", "couple"]),
      listen("niece", ["niece", "nice", "nephew", "knees"]),
      listen("adopt", ["adopt", "adapt", "adult", "adopted"]),
    ],
  },
  {
    title: "Who is it?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the family words to the meanings.",
    questions: pairs([
      ["nephew|your sister's son", "cousin|your aunt's child", "great-grandmother|your grandmother's mother", "mother-in-law|your wife's mother"],
      ["twins|two children born on the same day", "couple|two people in a relationship", "only child|no brothers or sisters", "relatives|all the people in your family"],
    ]),
  },
  {
    title: "Family quiz",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the answers to a family quiz. Choose the missing words.",
    questions: [
      gaps(track("6.5"), [
        ["Two married people are a ___.", "couple", "pair", "twin"],
        ["A child with no brothers or sisters is an ___ child.", "only", "alone", "single"],
        ["A parent who looks after the children alone is a ___ parent.", "single", "lonely", "one"],
        ["Another word for the people in your family is ___.", "relatives", "parents", "couples"],
        ["If you take a child into your family, you ___ the child.", "adopt", "have", "get"],
        ["Before you get married, you get ___.", "engaged", "divorced", "separated"],
        ["A woman who is married to your father but isn't your mother is your ___.", "stepmother", "mother-in-law", "aunt"],
      ]),
    ],
  },
  {
    title: "Which word?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word or phrase.",
    questions: [
      say("My parents ___ divorced when I was ten.", ["got", "did", "made", "went"]),
      say("I was so tired that I ___ asleep in front of the TV.", ["fell", "got", "went", "felt"]),
      say("My husband's father is my ___.", ["father-in-law", "stepfather", "grandfather", "half-brother"]),
      say("I grew ___ in a small town near the sea.", ["up", "on", "out", "off"]),
      say("She's very close ___ her grandmother.", ["to", "with", "from", "of"]),
      say("Are you two ___? You look so similar!", ["related", "relative", "relation", "relating"]),
    ],
  },
  {
    title: "A long way home",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to two friends talking about a true story. Choose the correct answer.",
    questions: [
      hearing(track("6.6"))("How old was Saroo when he got lost?", ["Five", "Four", "Fourteen", "Twenty-five"]),
      hearing(track("6.6"))("What happened on the train?", ["He fell asleep.", "He met an Australian couple.", "He had a fight with his brother.", "He lost his ticket."]),
      hearing(track("6.6"))("Why couldn't anybody take him home?", ["He didn't know the name of his village.", "He didn't want to go.", "There were no trains.", "His mother was dead."]),
      hearing(track("6.6"))("Where did his new family live?", ["In Tasmania", "In Kolkata", "In Khandwa", "In Sydney"]),
      hearing(track("6.6"))("What did he recognize on Google Earth?", ["A waterfall", "His school", "A station", "His mother's house"]),
      hearing(track("6.6"))("What has he done since then?", ["He's written a book.", "He's bought a house in India.", "He's adopted a child.", "He's opened a school."]),
    ],
  },
  {
    title: "Two tenses",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear these sentences in order. Choose the missing words.",
    questions: [
      gaps(track("gr-6.2"), [
        ["I ___ around the world.", "have travelled", "travelled", "am travelling"],
        ["He ___ our cousins.", "hasn't met", "didn't meet", "has met"],
        ["___ to my brother?", "Have you talked", "Did you talk", "Are you talking"],
        ["I ___ around Asia five years ago.", "travelled", "have travelled", "travel"],
        ["He ___ our cousins in 2011.", "didn't meet", "hasn't met", "met"],
        ["___ to my brother? – Yes, I did.", "Did you talk", "Have you talked", "Do you talk"],
      ]),
    ],
  },
  {
    title: "Found after forty years",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("Why did the girls lose contact?", ["Olga's family moved abroad.", "They had an argument.", "Madina got married.", "Olga forgot Madina."]),
      read("Why was it hard to find Olga on social media?", ["She had a new surname.", "She didn't have a computer.", "She changed her first name.", "She lived in Samarkand."]),
      read("Who recognized the old photo?", ["Olga's daughter", "Olga", "Madina's niece", "A neighbour"]),
      read("Where did the friends meet again?", ["At an airport", "In Toronto", "In Samarkand", "On a plane"]),
      read("What has Madina never done?", ["Travelled by plane", "Lived in another city", "Written a letter", "Used social media"]),
    ],
  },
  {
    title: "Perfect or past?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct form.",
    questions: [
      say("I ___ to Japan twice in my life.", ["have been", "went", "was", "have went"]),
      say("We ___ to Japan in 2019.", ["went", "have been", "have gone", "go"]),
      say("___ a horse?", ["Have you ever ridden", "Did you ever rode", "Have you ever rode", "Do you ever ridden"]),
      say("She ___ her wallet yesterday.", ["lost", "has lost", "loses", "has lose"]),
      say("I've ___ eaten sushi. What's it like?", ["never", "ever", "not never", "yet"]),
      say("When ___ your best friend?", ["did you meet", "have you met", "have you meet", "you met"]),
      say("He ___ three books, and they're all great.", ["has written", "has wrote", "have written", "is written"]),
      say("A: Have you ever seen a waterfall? B: Yes, I ___ one last summer.", ["saw", "have seen", "seen", "see"]),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the present perfect or past simple.",
    questions: written([
      ["An old school friend ___ (contact) me last year.", "contacted"],
      ["Have you ever ___ (take) an overnight train?", "taken"],
      ["We ___ (never / buy) a computer.", "have never bought|'ve never bought"],
      ["I ___ (leave) my phone in a café two days ago.", "left"],
      ["She ___ (know) the answer, but she didn't say it.", "knew"],
      ["He has ___ (find) his mother.", "found"],
      ["My dad has ___ (make) our family tree.", "made"],
      ["They ___ (get) home two hours late last night.", "got"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I *haven't never been to Turkey.", "not + never — no: I have never been."),
      mistake("She has *wrote a letter to her aunt.", "Past participle: written."),
      mistake("Have you ever *saw a satellite image of your house?", "Past participle: seen."),
      mistake("*Did you ever been to India?", "Have you ever been …?"),
      mistake("He *have found his old friends.", "He has found."),
      mistake("We have *went to Samarkand many times.", "have been / have gone."),
      mistake("My grandmother *borned in 1940 in a small village.", "was born."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Have you ever been to India?",
      "I have never travelled on an overnight train.",
      "He has always been happy with his new family.",
      "She lost her passport two years ago.",
      "When did you meet your best friend?",
      "My sister has had twins.",
    ]),
  },
  {
    title: "Have you ever …?",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Have you ever fallen asleep on a bus?", ["Yes, I have. I missed my stop!", "Yes, I did fall.", "No, I don't.", "I sleep at ten."]),
      say("Have you got a big family?", ["Yes, I've got eleven cousins!", "Yes, it's a family tree.", "No, I'm tall.", "I have got relative."]),
      say("Have you ever found an old friend online?", ["No, I haven't, but my sister has.", "No, I never.", "Yes, I find.", "I'm online now."]),
      say("I've been to London.", ["Really? When did you go?", "Really? When have you gone?", "Did you went?", "Who is London?"]),
      say("He found his mother after 25 years.", ["What an incredible story!", "How long is it?", "I'm 25 too.", "He's lost."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Have you ever been to India?",
      "I've never travelled on an overnight train.",
      "I'm an only child.",
      "He has found his mother.",
      "I lost my wallet last year.",
      "What an incredible story!",
    ]),
  },
];
