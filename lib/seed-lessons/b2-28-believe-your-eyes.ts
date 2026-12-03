/**
 * B2, 28-dars — «Can you believe your eyes?». Ko'z aldovlari (illusions),
 * ko'rish va qarash fe'llari (gaze, glance, glare, stare, spot, observe …).
 * Grammatika: order of adjectives.
 * Navigate B2, 10.1 asosida: tinglash mashqlarida kitob treklari (yopiq
 * ombordan), lug'at misollari kitob matni va Wordlist'idan yoki unga yaqin;
 * mashq matnlari o'zimizniki. Mashqlar inglizcha.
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
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:navigate-b2/audio/${n}.mp3`;

export const B2_28_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🐆", "spot", "spɒt|spot", "fe'l", "Ko'zi tushib qolmoq, payqamoq", "Notice something suddenly.", "Can you spot the predator waiting to pounce on you?", "Sizga hujum qilishni kutayotgan yirtqichni payqay olasizmi?"),
      w("👀", "stare", "steə|stea", "fe'l", "Tikilib qaramoq", "Look at something for a long time, often in surprise.", "Stare at the white dot for about 30 seconds.", "Oq nuqtaga taxminan 30 soniya tikilib qarang."),
      w("👁️", "glance", "ɡlɑːns|glaans", "fe'l", "Ko'z tashlamoq", "Look quickly at someone or something.", "Don't even glance away from the dot.", "Nuqtadan hatto ko'z uzib qaramang."),
      w("😍", "gaze", "ɡeɪz|geyz", "fe'l", "Zavq bilan uzoq qaramoq", "Look for a long time, often with pleasure.", "I love to sit and gaze at the sea.", "O'tirib dengizga termulib qarashni yaxshi ko'raman."),
      w("😠", "glare", "ɡleə|glea", "fe'l", "Jahl bilan qaramoq", "Look at someone in an angry way.", "Don't glare at me like that — it wasn't my fault!", "Menga bunday jahl bilan qarama — bu mening aybim emas!"),
      w("🔬", "observe", "əbˈzɜːv|abzoov", "fe'l", "Kuzatmoq", "Watch carefully to learn something.", "The head teacher came to observe the lesson.", "Direktor darsni kuzatish uchun keldi."),
      w("👓", "visible", "ˈvɪzəbl|vizabl", "sifat", "Ko'rinadigan", "Able to be seen or noticed.", "In the black and white photo, the panther is hardly visible.", "Oq-qora suratda qoplon deyarli ko'rinmaydi."),
      w("🔎", "distinguish", "dɪˈstɪŋɡwɪʃ|distinggwish", "fe'l", "Farqlamoq", "Recognize the difference between two things.", "People who are colour-blind often can't distinguish red from green.", "Rang ajratolmaydiganlar ko'pincha qizilni yashildan farqlay olmaydi."),
      w("🪞", "reflect", "rɪˈflekt|riflekt", "fe'l", "Aks ettirmoq (nur)", "Send back light.", "You only see the surfaces according to how much light they reflect.", "Siz yuzalarni faqat qancha nur aks ettirishiga qarab ko'rasiz."),
      w("🎭", "reveal", "rɪˈviːl|riviil", "fe'l", "Ochib bermoq", "Make something known that was unknown before.", "Colour can reveal the panther in the photo.", "Rang suratdagi qoplonni ochib berishi mumkin."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🌈", "vision", "ˈvɪʒn|vijn", "ot", "Ko'rish qobiliyati", "The ability to see.", "Colour vision might explain why people are more fearful in the dark.", "Rangli ko'rish odamlar qorong'ida nega ko'proq qo'rqishini tushuntirishi mumkin."),
      w("🎯", "focus on", "ˈfəʊkəs ɒn|foukas on", "fe'l", "…ga diqqatni qaratmoq", "Give your attention to, or look carefully at, something.", "When we focus on the green and red for a while, the brain learns.", "Biroz vaqt yashil va qizilga diqqat qaratsak, miya o'rganadi."),
      w("🌀", "illusion", "ɪˈluːʒn|iluujn", "ot", "Aldov, illyuziya", "Something that seems real but isn't.", "The brain actually creates an illusion.", "Miya aslida illyuziya yaratadi."),
      w("🧠", "interpret", "ɪnˈtɜːprɪt|intooprit", "fe'l", "Talqin qilmoq, tushuntirib bermoq", "Decide what something means.", "We need the brain to interpret these patterns.", "Bu naqshlarni talqin qilish uchun bizga miya kerak."),
      w("🪞", "mirror image", "ˌmɪrər ˈɪmɪdʒ|mirar imij", "ibora", "Ko'zgudagi aks (teskari)", "A copy where left and right are reversed.", "The two desert scenes are the same, but one is a mirror image.", "Ikkala cho'l manzarasi bir xil, lekin biri ko'zgudagi aksi."),
      w("🐾", "pounce", "paʊns|pauns", "fe'l", "Hamla qilmoq, sakrab tashlanmoq", "Jump suddenly on something to catch it.", "The panther was waiting to pounce on its prey.", "Qoplon o'ljasiga tashlanishni kutayotgan edi."),
      w("🔍", "neuroscientists", "ˈnjʊərəʊˌsaɪəntɪsts|nyurousayantists", "ot", "Neyroolimlar", "Scientists who study the brain.", "Neuroscientists are carrying out research into illusions.", "Neyroolimlar illyuziyalar ustida tadqiqot olib bormoqda."),
      w("🏛️", "philosophers", "fəˈlɒsəfəz|filosafaz", "ot", "Faylasuflar", "People who think about the meaning of life and the world.", "The ancient philosophers held that the world is an illusion.", "Qadimgi faylasuflar dunyo bir illyuziya deb hisoblashgan."),
      w("🎨", "colour-blind", "ˈkʌlə blaɪnd|kala blaynd", "sifat", "Rang ajrata olmaydigan", "Unable to see the difference between some colours.", "My uncle is colour-blind, so he can't tell red from green.", "Amakim rang ajrata olmaydi, shuning uchun qizilni yashildan farqlay olmaydi."),
      w("🪢", "patterns", "ˈpætnz|petnz", "ot", "Naqshlar, qoliplar", "Repeated designs or ways in which things happen.", "What we see is just patterns of light.", "Biz ko'radigan narsa faqat yorug'lik naqshlaridir."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🚣", "rubber boat", "ˌrʌbə ˈbəʊt|raba bout", "ibora", "Rezina qayiq", "A boat made of rubber filled with air.", "Two people are sitting in a small yellow and orange rubber boat.", "Ikki kishi kichik sariq va to'q sariq rezina qayiqda o'tirishibdi."),
      w("🐊", "grey crocodile", "ˌɡreɪ ˈkrɒkədaɪl|grey krokadayl", "ibora", "Kulrang timsoh", "A large grey reptile with big teeth.", "An enormous grey crocodile is waiting at the bottom.", "Pastda ulkan kulrang timsoh kutib turibdi."),
      w("⚠️", "threatening", "ˈθretnɪŋ|Sretning", "sifat", "Tahdidli", "Seeming likely to hurt you.", "Its eyes are bright orange and very threatening.", "Uning ko'zlari yorqin to'q sariq va juda tahdidli."),
      w("🧱", "concrete", "ˈkɒŋkriːt|konkriit", "sifat", "Beton(dan qilingan)", "Made of a hard grey building material.", "A man is sitting with his back against a low concrete wall.", "Bir kishi orqasini past beton devorga suyab o'tiribdi."),
      w("👢", "leather", "ˈleðə|leza", "sifat", "Charm(dan qilingan)", "Made of animal skin.", "Batman is wearing his usual long black leather boots.", "Betmen odatdagi uzun qora charm etiklarini kiygan."),
      w("🌊", "swept along", "ˌswept əˈlɒŋ|swept along", "ibora", "Oqim bilan olib ketilgan", "Carried quickly by moving water.", "The boat is being swept along a wild river.", "Qayiqni yovvoyi daryo oqimi olib ketmoqda."),
      w("🔥", "burning building", "ˌbɜːnɪŋ ˈbɪldɪŋ|booning bilding", "ibora", "Yonayotgan bino", "A building that is on fire.", "He's on a tiny ledge at the top of a tall burning building.", "U baland yonayotgan bino tepasidagi kichkina tokchada turibdi."),
      w("🫖", "copper", "ˈkɒpə|kopa", "sifat", "Mis(dan qilingan)", "Made of a reddish-brown metal.", "She has a beautiful round copper bowl.", "Unda chiroyli dumaloq mis kosa bor."),
      w("🏖️", "lovely bright sunny day", "ˌlʌvli ˌbraɪt ˈsʌni deɪ|lavli brayt sani dey", "ibora", "Yoqimli yorqin quyoshli kun", "Opinion → quality → weather (order of adjectives).", "It was a lovely bright sunny day when we arrived at the beach.", "Sohilga kelganimizda yoqimli yorqin quyoshli kun edi."),
      w("📺", "black-and-white", "ˌblæk ənd ˈwaɪt|blek and wayt", "sifat", "Oq-qora", "Showing only black, white and grey.", "I've just thrown out my mother's old black-and-white TV.", "Onamning eski oq-qora televizorini endigina tashlab yubordim."),
    ],
  },
];

const ARTICLE = `In the black and white photo, the panther is hardly visible, but as soon as we add colour, it's easy to distinguish it from the background. In black and white you only see surfaces according to how much light they reflect. Colour lets you see the quality of light as well as the quantity, and reveals the panther.
But what we see is just patterns of light. We need the brain to interpret them, and sometimes the brain creates an illusion by trying to make sense of information from the eyes.
Neuroscientists such as Beau Lotto use illusions in their research. When we focus on the green and red squares, the brain learns about greenness on the left and redness on the right, and then applies it to the desert scenes. So the world we think we see is not the world as it is.`;
const read = reading(ARTICLE);

export const B2_28_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("It was a lovely bright sunny day.", ["It was a lovely bright sunny day.", "It was a bright lovely sunny day.", "It was a lovely sunny bright day.", "It was a lovely bright summer day."]),
      listen("She was wearing shiny black leather high heels.", ["She was wearing shiny black leather high heels.", "She was wearing black shiny leather high heels.", "She was wearing shiny leather black high heels.", "She was wearing shiny black leather boots."]),
      listen("He bought an exquisite 18th-century silver teapot.", ["He bought an exquisite 18th-century silver teapot.", "He bought an 18th-century exquisite silver teapot.", "He bought an exquisite silver 18th-century teapot.", "He bought an exquisite 19th-century silver teapot."]),
      listen("She was young, charming and fearless.", ["She was young, charming and fearless.", "She was young and charming and fearless.", "She was charming, young and fearless.", "She was young, charming and careless."]),
      listen("Can you spot the predator?", ["Can you spot the predator?", "Can you stop the predator?", "Can you spot the creature?", "Could you spot the predator?"]),
      listen("Don't even glance away.", ["Don't even glance away.", "Don't even glare away.", "Don't ever glance away.", "Don't even look away."]),
      listen("The panther is hardly visible.", ["The panther is hardly visible.", "The panther is hardly invisible.", "The panther is easily visible.", "The panther was hardly visible."]),
      listen("distinguish", ["distinguish", "extinguish", "distinguished", "distinct"]),
      listen("illusion", ["illusion", "allusion", "illustration", "delusion"]),
      listen("observe", ["observe", "deserve", "preserve", "absorb"]),
    ],
  },
  {
    title: "Looking and seeing",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to their meanings.",
    questions: pairs([
      ["gaze|look for a long time with pleasure", "glare|look in an angry way", "stare|look for a long time, often in surprise", "glance|look quickly"],
      ["observe|look carefully to learn something", "spot|notice something suddenly", "distinguish|recognize the difference", "reveal|make something known"],
    ]),
  },
  {
    title: "Choose the best word",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the best option.",
    questions: [
      say("The head teacher ___ the lesson.", ["observed", "gazed at", "glared at", "glanced"]),
      say("People who are colour-blind often can't ___ red from green.", ["distinguish", "focus", "reflect", "reveal"]),
      say("I didn't want him to catch me looking, so I just ___ at his name badge.", ["glanced", "stared", "gazed", "observed"]),
      say("Turning the light on ___ how dirty the kitchen was.", ["revealed", "reflected", "distinguished", "observed"]),
      say("I've ___ quite a few people wearing ties.", ["spotted", "glared at", "gazed", "reflected"]),
      say("There has been a ___ improvement in your work.", ["visible", "vision", "visual", "vision of"]),
      say("He was so angry he just ___ at me and said nothing.", ["glared", "gazed", "glanced", "spotted"]),
      say("We lay on the grass and ___ at the stars.", ["gazed", "glared", "spotted", "observed"]),
    ],
  },
  {
    title: "How illusions work",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("Why is the panther hard to see in the black and white photo?", ["You only see how much light surfaces reflect.", "It is hiding behind a tree.", "The photo is too dark.", "Panthers are black."]),
      read("What does colour let you see?", ["The quality of light as well as the quantity", "Only the quantity of light", "Only the panther's eyes", "The shape of the trees"]),
      read("What do we need the brain to do?", ["Interpret the patterns of light", "Make colours brighter", "Close our eyes", "Remember the panther"]),
      read("Who is Beau Lotto?", ["A neuroscientist who uses illusions in research", "A photographer", "An ancient philosopher", "A painter"]),
      read("What does the desert illusion show?", ["The brain uses past experience to interpret the world.", "Deserts are green and red.", "Our eyes are always right.", "Colour is not important."]),
    ],
  },
  {
    title: "Order of adjectives",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct order.",
    questions: [
      say("We had ___ weather for the whole week.", ["lovely sunny", "sunny lovely", "lovely and sunny lovely", "sunny and lovely and"]),
      say("Mine are the ___ boots by the door.", ["black leather", "leather black", "black and leather", "leather and black"]),
      say("My in-laws live in a ___ village.", ["lovely little", "little lovely", "little and lovely", "lovely and little"]),
      say("I've just sold a ___ plate.", ["19th-century silver", "silver 19th-century", "silver and 19th-century", "19th-century and silver"]),
      say("The guy with ___ hair is Jim.", ["short dark", "dark short", "short and dark short", "dark and short dark"]),
      say("The one wearing the ___ shirt is Luke.", ["red and white football", "football red and white", "red football and white", "football and red white"]),
      say("We watched a/an ___ film last night.", ["old black-and-white French", "black-and-white French old", "French old black-and-white", "French black-and-white old"]),
      say("She has a ___ bowl.", ["beautiful round copper", "copper round beautiful", "round beautiful copper", "beautiful copper round"]),
    ],
  },
  {
    title: "Street art descriptions",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to two descriptions of 3D street paintings. Choose the adjectives in the order you hear them.",
    questions: [
      gaps(track("10.1"), [
        ["… what looks like a small ___ and orange rubber boat …", "yellow", "red", "green"],
        ["… right into the mouth of an ___ grey crocodile …", "enormous", "angry", "old"],
        ["… its eyes are bright orange and very ___.", "threatening", "frightening", "dangerous"],
        ["… with his back against a low ___ wall.", "concrete", "brick", "stone"],
        ["Batman is wearing his usual long black ___ boots …", "leather", "rubber", "plastic"],
        ["… Robin is in a red and ___ costume …", "green", "yellow", "blue"],
      ]),
    ],
  },
  {
    title: "Grammar sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear five sentences. Listen and choose the missing adjectives.",
    questions: [
      gaps(track("gr-10.1"), [
        ["It was a ___ day when we arrived at the beach.", "lovely bright sunny", "bright lovely sunny", "sunny bright lovely"],
        ["The model was wearing ___ high heels.", "shiny black leather", "black shiny leather", "leather shiny black"],
        ["He bought an ___ teapot at the auction.", "exquisite 18th-century silver", "18th-century exquisite silver", "silver exquisite 18th-century"],
        ["I've just thrown out my mother's ___ TV.", "old black-and-white", "black-and-white old", "old black white"],
        ["She was young, charming ___ fearless.", "and", "but", "or"],
      ]),
    ],
  },
  {
    title: "Put the adjectives in order",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the adjectives in the correct order.",
    questions: written([
      ["a/an (yellow / rubber / small) boat → a ___ boat", "small yellow rubber"],
      ["a/an (enormous / grey) crocodile → an ___ crocodile", "enormous grey"],
      ["his back against a (concrete / low) wall → a ___ wall", "low concrete"],
      ["his usual (leather / long / black) boots → his usual ___ boots", "long black leather"],
      ["a/an (French / brilliant / old) film → a ___ film", "brilliant old French"],
      ["a (car / big) factory → a ___ factory", "big car"],
    ]),
  },
  {
    title: "Which preposition?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct preposition — or none.",
    questions: [
      say("She stared ___ the strange painting for ages.", ["at", "on", "to", "–"]),
      say("He glanced ___ his watch and left.", ["at", "on", "in", "–"]),
      say("Can you spot ___ the difference between the photos?", ["–", "at", "on", "to"]),
      say("We gazed ___ the beautiful sunset.", ["at", "to", "on", "–"]),
      say("The scientists observed ___ the animals for months.", ["–", "at", "on", "to"]),
      say("Focus ___ the green and red squares.", ["on", "at", "to", "in"]),
    ],
  },
  {
    title: "Adjectives in a description",
    skill: "Grammar",
    kind: "match",
    instructions: "Match each adjective to its type.",
    questions: pairs([
      ["beautiful|opinion", "enormous|size", "old|age", "round|shape"],
      ["grey|colour", "French|origin", "football (shirt)|purpose", "leather|material"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She bought a *leather beautiful bag.", "Opinion before material: a beautiful leather bag."),
      mistake("They live in a *old beautiful cottage.", "Opinion before age: a beautiful old cottage."),
      mistake("She was wearing a red *green dress.", "Always use «and» between two colours: red and green."),
      mistake("He was tall, dark *handsome.", "Put «and» before the last adjective after a verb: tall, dark and handsome."),
      mistake("We watched a *French old film.", "Age before origin: an old French film."),
      mistake("I *glared at the stars for hours — they were so beautiful.", "With pleasure → gazed."),
      mistake("The panther is hardly *vision in the dark.", "Adjective: visible."),
      mistake("Can you *distinguished red from green?", "Can you distinguish …?"),
      mistake("The light was *reflecting how dirty the room was.", "Make known → revealed."),
      mistake("Stare *on the white dot for 30 seconds.", "stare at."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "It was a lovely bright sunny day.",
      "She bought a beautiful round copper bowl.",
      "We watched a brilliant old French film.",
      "He was tall, dark and handsome.",
      "Can you spot the predator?",
      "Stare at the white dot for thirty seconds.",
      "People who are colour-blind can't distinguish red from green.",
      "The brain creates an illusion.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "It was a lovely bright sunny day.",
      "She was wearing shiny black leather high heels.",
      "He bought an exquisite eighteenth-century silver teapot.",
      "She was young, charming and fearless.",
      "Can you spot the predator?",
      "The panther is hardly visible.",
      "distinguish",
      "illusion",
      "neuroscientist",
      "threatening",
    ]),
  },
];
