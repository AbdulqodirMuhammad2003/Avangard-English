/**
 * B2, 33-dars — «Listicles, news stories and going viral». BuzzFeed va
 * listikllar, murakkab gaplarni tushunish, sifat yasovchi qo'shimchalar
 * (-al, -able, -ive, -ant), yangilikni qayta aytib berish, «Going viral»
 * videosi so'zlari.
 * Navigate B2, 11.3 + 11.4 + 11.5 asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), lug'at misollari kitob matni va Wordlist'idan
 * yoki unga yaqin; mashq matnlari o'zimizniki. Mashqlar inglizcha.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
  hearing,
  hearingTwo,
  mistake,
  pairs,
  phrases,
  reading,
  say,
  w,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:navigate-b2/audio/${n}.mp3`;

export const B2_33_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("📋", "listicle", "ˈlɪstɪkl|listikl", "ot", "Listikl (ro'yxat ko'rinishidagi maqola)", "An article written in the form of a list.", "A listicle is a combination of the words «list» and «article».", "Listikl — «ro'yxat» va «maqola» so'zlarining birikmasi."),
      w("🚀", "extraordinary rise", "ɪkˌstrɔːdnri ˈraɪz|ikstroodnri rayz", "ibora", "G'ayrioddiy yuksalish", "A very fast and surprising increase in success.", "The media industry watched the extraordinary rise of BuzzFeed.", "Media sohasi BuzzFeedning g'ayrioddiy yuksalishini kuzatdi."),
      w("👥", "unique users", "juˌniːk ˈjuːzəz|yuniik yuuzaz", "ibora", "Noyob foydalanuvchilar", "Different people who visit a website.", "The site was attracting 130 million unique users worldwide.", "Sayt butun dunyodan 130 million noyob foydalanuvchini jalb qilardi."),
      w("📱", "scannable content", "ˌskænəbl ˈkɒntent|skenabl kontent", "ibora", "Tez ko'z yugurtiriladigan matn", "Text you can read very quickly.", "Readers want scannable content they can read on their phone.", "O'quvchilar telefonda tez o'qiladigan matnni xohlaydi."),
      w("🍿", "news snacking", "ˈnjuːz ˌsnækɪŋ|nyuuz sneking", "ibora", "Yangiliklarni parchalab o'qish", "Checking news often, in short bursts.", "News reading has been replaced by news snacking.", "Yangilik o'qish o'rnini parchalab o'qish egalladi."),
      w("🦠", "go viral", "ˌɡəʊ ˈvaɪrəl|gou vayral", "ibora", "Tez tarqalib ketmoq (internetda)", "Be shared very quickly by many people online.", "Listicles are specifically designed to go viral.", "Listikllar tez tarqalib ketishi uchun maxsus yaratiladi."),
      w("🎯", "commercial sense", "kəˌmɜːʃl ˈsens|kamooshl sens", "ibora", "Tijoriy foyda (ma'nosi)", "A good way to make money.", "Listicles make commercial sense for news companies.", "Listikllar yangilik kompaniyalari uchun tijoriy jihatdan foydali."),
      w("🤳", "addictive", "əˈdɪktɪv|adiktiv", "sifat", "Qaram qiladigan", "Difficult to stop doing.", "I suppose I do find reading the news quite addictive.", "Yangilik o'qish menga ancha qaram qiladigan tuyuladi."),
      w("⚖️", "objective", "əbˈdʒektɪv|abjektiv", "sifat", "Xolis", "Considering only facts, not personal opinion.", "I don't feel the news online is very objective.", "Internetdagi yangiliklar unchalik xolis emas deb hisoblayman."),
      w("✔️", "reliable", "rɪˈlaɪəbl|rilayabl", "sifat", "Ishonchli", "That you can trust.", "Serious newspapers give reliable news.", "Jiddiy gazetalar ishonchli yangilik beradi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📚", "informative", "ɪnˈfɔːmətɪv|infoomativ", "sifat", "Foydali ma'lumot beruvchi", "Giving useful knowledge.", "Informal sites can be entertaining and also quite informative.", "Norasmiy saytlar qiziqarli va ancha foydali ma'lumot berishi mumkin."),
      w("📌", "relevant", "ˈreləvənt|relavant", "sifat", "Tegishli, dolzarb", "Important and useful for a situation.", "I'm interested in local news that's relevant to my life.", "Hayotimga tegishli mahalliy yangiliklarga qiziqaman."),
      w("📰", "unmanageable", "ʌnˈmænɪdʒəbl|anmenijabl", "sifat", "Boshqarib bo'lmaydigan, noqulay", "Too big or difficult to deal with.", "Broadsheets are unmanageable on a train.", "Katta gazetalarni poyezdda ushlab o'tirish noqulay."),
      w("🧠", "mental", "ˈmentl|mentl", "sifat", "Aqliy", "Of the mind.", "I need something that doesn't require too much mental effort.", "Ko'p aqliy kuch talab qilmaydigan narsa kerak."),
      w("💯", "actual", "ˈæktʃuəl|ekchual", "sifat", "Haqiqiy", "Real.", "What, you mean an actual paper newspaper?", "Haqiqiy qog'oz gazetanimi demoqchisiz?"),
      w("🦠", "viral", "ˈvaɪrəl|vayral", "sifat", "Tez tarqaladigan", "Spreading quickly online (from «virus»).", "The video was viral within an hour.", "Video bir soat ichida tez tarqalib ketdi."),
      w("🍺", "drinkable", "ˈdrɪŋkəbl|drinkabl", "sifat", "Ichsa bo'ladigan", "Safe or pleasant to drink.", "The tap water here is perfectly drinkable.", "Bu yerdagi musluk suvi bemalol ichsa bo'ladigan."),
      w("👑", "dominant source", "ˌdɒmɪnənt ˈsɔːs|dominant soos", "ibora", "Asosiy manba", "The most important or common source.", "Social media is now the dominant source of news for young people.", "Ijtimoiy tarmoqlar hozir yoshlar uchun asosiy yangilik manbai."),
      w("🔎", "selective", "sɪˈlektɪv|silektiv", "sifat", "Tanlab oladigan", "Choosing carefully.", "I'm very selective about the news sites I read.", "Qaysi yangilik saytlarini o'qishda juda tanlab yondashaman."),
      w("🎲", "accidental", "ˌæksɪˈdentl|eksidentl", "sifat", "Tasodifiy", "Happening by chance.", "The discovery was completely accidental.", "Kashfiyot butunlay tasodifiy edi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🗞️", "or so they say", "ɔː ˈsəʊ ðeɪ seɪ|oo sou zey sey", "ibora", "Shunday deyishadi", "A way to show you heard it from others.", "He's the richest man in the town, or so they say.", "U shaharning eng boy odami, shunday deyishadi."),
      w("📖", "according to the article", "əˌkɔːdɪŋ tə ði ˈɑːtɪkl|akooding ta zi aatikl", "ibora", "Maqolaga ko'ra", "As the article says.", "According to the article, she claims she was born in 1887.", "Maqolaga ko'ra, u 1887-yilda tug'ilganini da'vo qiladi."),
      w("🤷", "supposedly", "səˈpəʊzɪdli|sapouzidli", "ravish", "Go'yoki", "As people say, though it may not be true.", "It took him six days, supposedly.", "Go'yoki bu unga olti kun vaqt olgan."),
      w("🔢", "something like", "ˈsʌmθɪŋ laɪk|samsing layk", "ibora", "Taxminan, …ga yaqin", "About (vague language).", "She's got something like seventy-three great-grandchildren.", "Uning yetmish uchtaga yaqin chevarasi bor."),
      w("❓", "something or other", "ˌsʌmθɪŋ ɔːr ˈʌðə|samsing oor aza", "ibora", "Allanima (eslay olmaganda)", "Used when you can't remember a word or name.", "His name's Lloyd something or other.", "Uning ismi Lloyd allanima."),
      w("📍", "in the region of", "ɪn ðə ˈriːdʒən əv|in za riijan av", "ibora", "Taxminan, …atrofida", "Approximately.", "He has raised something in the region of £5 million for charity.", "U xayriya uchun taxminan 5 million funt yig'gan."),
      w("📰", "tabloid", "ˈtæblɔɪd|tebloyd", "ot", "Tabloid (sariq gazeta)", "A newspaper with short articles and lots of pictures.", "The story about the ghost ship appeared in a tabloid.", "Arvoh kema haqidagi xabar tabloidda chiqdi."),
      w("📈", "circulation", "ˌsɜːkjəˈleɪʃn|sookyuleyshn", "ot", "Tiraj (gazeta)", "The number of copies of a newspaper sold.", "The Sun has a circulation of over two million.", "«The Sun» gazetasining tiraji ikki milliondan ortiq."),
      w("🎈", "exaggerated", "ɪɡˈzædʒəreɪtɪd|igzejareytid", "sifat", "Bo'rttirilgan", "Made to seem bigger or worse than it really is.", "Many tabloid stories are exaggerated.", "Ko'p tabloid xabarlari bo'rttirilgan."),
      w("🏛️", "ornate", "ɔːˈneɪt|ooneyt", "sifat", "Bezakli", "With a lot of decoration.", "The old newspaper building has an ornate clock.", "Eski gazeta binosida bezakli soat bor."),
    ],
  },
];

const BUZZFEED = `In 2013, the media industry watched the extraordinary rise of the news and entertainment site BuzzFeed, which, just a year after its global launch, was attracting 130 million unique users worldwide. The secret of its success? Listicles — a combination of «list» and «article». Loved by some for their entertainment value and simplicity but criticized by others for lowering the quality of journalism, the listicle now appears on many news websites, including some of the more high-quality ones.`;
const buzz = reading(BUZZFEED);

export const B2_33_EXERCISES: SeedExercise[] = [
  {
    title: "How BuzzFeed changed the news",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer. Find the subject, verb and object in long sentences.",
    questions: [
      buzz("What is the evidence of BuzzFeed's popularity?", ["130 million unique users a year after its global launch", "It won many prizes", "It is the oldest news site", "It sells newspapers"]),
      buzz("What is a listicle?", ["News or entertainment presented as a list", "A short video", "A type of newspaper", "A social media site"]),
      buzz("Why are some people critical of listicles?", ["They lower the quality of journalism.", "They are too long.", "They are expensive.", "They have no pictures."]),
      buzz("In «the media industry watched the extraordinary rise of BuzzFeed», what is the subject?", ["the media industry", "the extraordinary rise", "BuzzFeed", "watched"]),
      buzz("In the last sentence, what is the main verb?", ["appears", "loved", "criticized", "lowering"]),
    ],
  },
  {
    title: "Why listicles are here to stay",
    skill: "Reading",
    kind: "match",
    instructions: "Match each reason to its explanation.",
    questions: pairs([
      ["Order from chaos|someone else selects and organizes information", "News snacking|people check news in short, sharp bursts", "Clear signposts|you know how many points you'll get", "Shareable content|lists are designed to go viral"],
    ]),
  },
  {
    title: "Adjective suffixes",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct adjective.",
    questions: [
      say("The discovery was completely ___. (accident)", ["accidental", "accidentable", "accidentive", "accidentant"]),
      say("The video became ___ in a few hours. (virus)", ["viral", "virable", "virusive", "virant"]),
      say("Is the tap water ___? (drink)", ["drinkable", "drinkal", "drinkive", "drinkant"]),
      say("I'm very ___ about what I read. (select)", ["selective", "selectable", "selectal", "selectant"]),
      say("Social media is the ___ source of news for young people. (dominate)", ["dominant", "dominable", "dominative", "dominal"]),
      say("This app is very ___ — it gives you lots of useful facts. (inform)", ["informative", "informable", "informal", "informant"]),
      say("Serious newspapers give ___ news. (rely)", ["reliable", "relial", "relive", "reliant"]),
      say("It's hard to stop — it's really ___. (addict)", ["addictive", "addictable", "addictal", "addictant"]),
    ],
  },
  {
    title: "Getting the news",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Luke and Rosie being interviewed about how they get their news. Answer the questions.",
    questions: [
      hearing(track("11.5"))("How often does Luke look at online news sites?", ["Ten or fifteen times a day — or more", "Once a day", "Once a week", "Never"]),
      hearing(track("11.5"))("Why does Rosie rarely read news online?", ["She has no smartphone and a computer-based job.", "She hates the news.", "She has no internet.", "She only reads books."]),
      hearing(track("11.5"))("How does Rosie get her news in the morning?", ["She watches the news on TV.", "She reads it on her phone.", "She listens to the radio.", "She buys a newspaper."]),
      hearing(track("11.5"))("Why doesn't Luke read printed newspapers?", ["They're too expensive and the big ones are unmanageable.", "They're boring.", "He can't read small print.", "They aren't objective."]),
      hearingTwo(track("11.5"))("What kind of news does Rosie like? Choose TWO.", ["Local and regional news", "Celebrity photos and gossip"], ["Sport results", "International politics"]),
      hearing(track("11.5"))("Why does Rosie read celebrity gossip?", ["She has a stressful job and needs something light-hearted.", "She works for a magazine.", "Her friends make her.", "It's objective."]),
    ],
  },
  {
    title: "Adjectives from the interview",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the adjectives to their meanings in this context.",
    questions: pairs([
      ["addictive|difficult to stop doing", "objective|considering only facts", "actual|real", "unmanageable|too big or difficult to deal with"],
      ["reliable|that you can trust", "informative|giving useful knowledge", "mental|of the mind", "relevant|important and useful"],
    ]),
  },
  {
    title: "Two news stories",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to two people each telling a news story to a friend. Answer the questions.",
    questions: [
      hearing(track("11.6"))("Story 1: How old is the Mexican woman?", ["127", "117", "107", "72"]),
      hearing(track("11.6"))("Story 1: Why isn't she in the Guinness Book of Records?", ["She lost her birth certificate.", "She refused to be in it.", "She's too young.", "Nobody asked her."]),
      hearing(track("11.6"))("Story 2: What did the man wear to run the marathon?", ["An old-fashioned diving suit", "A superhero costume", "A dinosaur costume", "A business suit"]),
      hearing(track("11.6"))("Story 2: How heavy was the suit?", ["Around 59 kilos", "Around 5 kilos", "Around 95 kilos", "Around 15 kilos"]),
      hearing(track("11.6"))("Story 2: How long did the marathon take him?", ["Six days", "Six hours", "Sixteen hours", "Two days"]),
      hearing(track("11.6"))("Story 2: How much has he raised for charity?", ["In the region of £5 million", "About £5,000", "£50,000", "£500 million"]),
    ],
  },
  {
    title: "Retelling a story",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. The sentences are in the order you hear them. Choose the missing words.",
    questions: [
      gaps(track("11.6"), [
        ["She's the oldest person who has ever lived, ___.", "apparently", "supposedly", "actually"],
        ["___ to the article, she claims she was born in 1887.", "According", "Apparently", "Thanks"],
        ["She's got something ___ seventy-three great-grandchildren.", "like", "about", "around"],
        ["The sad ___ is that several members of her family have already died.", "thing", "fact", "news"],
        ["This suit was incredibly heavy, ___ fifty-nine kilos or something.", "around", "about", "like"],
        ["It took him six days, ___.", "supposedly", "apparently", "really"],
        ["His name's Lloyd something or ___.", "other", "another", "else"],
        ["___ amazing about him is that he was diagnosed with leukaemia.", "What's", "The thing", "That's"],
      ]),
    ],
  },
  {
    title: "Retelling phrases",
    skill: "Speaking",
    kind: "match",
    instructions: "What does each phrase do?",
    questions: pairs([
      ["Apparently, …|quoting other sources", "According to the article, …|quoting other sources", "…, supposedly.|quoting other sources", "… or so they say.|quoting other sources"],
      ["The sad thing about it is …|giving your own view", "What's amazing about it is …|giving your own view", "Something like fifty people|being vague", "Ivan something or other|being vague"],
    ]),
  },
  {
    title: "Definitions",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear six definitions of news words. Choose the word for each one.",
    questions: [
      gaps(track("11.7"), [
        ["A situation of serious disagreement or fighting → ___", "conflict", "crisis", "victory"],
        ["To be badly affected by disease, pain or sadness → ___", "suffer", "survive", "wound"],
        ["Carrying a weapon, for example a gun → ___", "armed", "wounded", "violent"],
        ["Something that makes you feel anxious, upset or shocked → ___", "disturbing", "uplifting", "encouraging"],
        ["Something that gives you hope → ___", "encouraging", "depressing", "disturbing"],
        ["An important development that may lead to an achievement → ___", "breakthrough", "campaign", "agreement"],
      ]),
    ],
  },
  {
    title: "Video words: going viral",
    skill: "Vocabulary",
    kind: "match",
    instructions: "These words are from the video «Going viral». Match them to their definitions.",
    questions: pairs([
      ["tabloid|a newspaper with short articles and lots of images", "ornate|with a lot of decoration", "circulation|the number of copies of a newspaper sold", "exaggerated|made to seem bigger than it really is"],
    ]),
  },
  {
    title: "Which suffix?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match each word to its adjective.",
    questions: pairs([
      ["accident|accidental", "virus|viral", "drink|drinkable", "select|selective"],
      ["dominate|dominant", "rely|reliable", "inform|informative", "addict|addictive"],
    ]),
  },
  {
    title: "Going viral: true or false?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "The video «Going viral» is about Fleet Street and a ghost ship story. Choose the best option.",
    questions: [
      say("Fleet Street ___ the centre of the British news industry.", ["used to be", "is still", "has never been"]),
      say("In 2013, a news story broke about a ship with ___ on board.", ["rats", "ghosts", "tourists"]),
      say("A newspaper with short articles and lots of images is a ___.", ["tabloid", "broadsheet", "magazine"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Vocabulary",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("The discovery was completely *accidentive.", "accidental."),
      mistake("Is this water *drinkal?", "drinkable."),
      mistake("Serious newspapers are more *reliant than gossip sites.", "reliable (that you can trust)."),
      mistake("The video went *virus within an hour.", "go viral."),
      mistake("I don't think online news is very *object.", "objective."),
      mistake("It took him six days, *suppose.", "supposedly."),
      mistake("*According the article, she was born in 1887.", "According to the article."),
      mistake("His name's Lloyd something or *another.", "something or other."),
      mistake("She's got something *as seventy grandchildren.", "something like."),
      mistake("That tabloid story was totally *exaggerating.", "exaggerated."),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Apparently, she's the oldest person who has ever lived.",
      "According to the article, she was born in 1887.",
      "It took him six days, supposedly.",
      "His name's Lloyd something or other.",
      "What's amazing about him is that he raised five million pounds.",
      "The sad thing is that several of them have died.",
      "listicle",
      "objective",
      "reliable",
      "circulation",
    ]),
  },
];
