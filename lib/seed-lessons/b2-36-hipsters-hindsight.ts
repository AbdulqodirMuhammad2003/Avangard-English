/**
 * B2, 36-dars — «Hipsters and hindsight». Noaniq so'zlashuv (kind of, and
 * stuff like that …), qo'shma sifatlar (second-hand, eco-friendly …), hayotiy
 * tanlovlar haqida fikr yuritish (in retrospect, a blessing in disguise …),
 * biografiya yozish va «Dynasty – the Churchills» videosi.
 * Navigate B2, 12.3 + 12.4 + 12.5 asosida: tinglash mashqlarida kitob treklari
 * (yopiq ombordan), lug'at misollari kitob matni va audioskriptlaridan;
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
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:navigate-b2/audio/${n}.mp3`;
/** Unit video (Navigate B2 «Report») — used as clip and in the video tasks. */
const VIDEO = "media:navigate-b2/video/report-12.mp4";

export const B2_36_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🧔", "hipster", "ˈhɪpstə|hipsta", "ot", "Hipster (moda subkulturasi vakili)", "A young person who follows alternative, often retro, fashion and culture.", "How would I recognize a hipster if I bumped into one in the street?", "Ko'chada hipsterga duch kelsam, uni qanday tanib olaman?"),
      w("🌊", "mainstream", "ˈmeɪnstriːm|meynstriim", "sifat", "Ommaviy, asosiy oqimdagi", "Accepted and liked by most people.", "Hipsters are very critical of mainstream music.", "Hipsterlar ommaviy musiqani qattiq tanqid qiladi."),
      w("✨", "trendy", "ˈtrendi|trendi", "sifat", "Zamonaviy, urfdagi", "Very fashionable.", "The area is full of trendy hipster cafés and galleries.", "Bu hudud zamonaviy hipster kafelari va galereyalariga to'la."),
      w("📼", "dated", "ˈdeɪtɪd|deytid", "sifat", "Eskirgan (modadan qolgan)", "Old-fashioned; no longer fashionable.", "That jacket looks a bit dated now.", "Bu kurtka endi biroz eskirgan ko'rinadi."),
      w("✊", "rebels against", "rɪˈbelz əˌɡenst|ribelz agenst", "ibora", "…ga qarshi isyon qiladi", "Fights or refuses to follow the rules of a group.", "Every era has a social group that rebels against society in some way.", "Har bir davrda jamiyatga qandaydir tarzda qarshi chiqadigan guruh bo'ladi."),
      w("👥", "subculture", "ˈsʌbkʌltʃə|sabkalcha", "ot", "Subkultura", "A group with its own beliefs and style inside a larger culture.", "The latest subculture to hit the international scene is the hipster.", "Xalqaro sahnaga chiqqan eng so'nggi subkultura — hipster."),
      w("🎸", "obscure", "əbˈskjʊə|abskyua", "sifat", "Kam tanilgan, noma'lum", "Not known by many people.", "They like bands as long as they're obscure and nobody else has heard of them.", "Ular guruhlarni yoqtiradi — faqat noma'lum bo'lsa va boshqa hech kim eshitmagan bo'lsa."),
      w("🚲", "the in-thing", "ði ˈɪn θɪŋ|zi in Sing", "ibora", "Eng urfdagi narsa", "The most fashionable thing at the moment.", "Fixed-wheel bikes are the in-thing in urban cultures all over the world.", "Bir uzatmali velosipedlar butun dunyo shaharlarida eng urfdagi narsa."),
      w("📚", "and stuff like that", "ənd ˈstʌf laɪk ðæt|end staf layk zet", "ibora", "va shunga o'xshash narsalar", "Vague language: there are more examples.", "Hipsters reject mainstream culture: music, clothes, books and stuff like that.", "Hipsterlar ommaviy madaniyatni rad etadi: musiqa, kiyim, kitoblar va shunga o'xshash narsalar."),
      w("🥚", "or whatever", "ɔːr wɒtˈevə|oor wotevar", "ibora", "yoki boshqa narsa", "Vague language at the end of a list.", "Some hipsters are vegan so they don't eat eggs or milk or whatever.", "Ba'zi hipsterlar vegan, shuning uchun tuxum, sut yoki boshqa narsalarni yemaydi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧥", "second-hand", "ˌsekənd ˈhænd|sekand hend", "sifat", "Ishlatilgan (ikkinchi qo'l)", "Owned by someone else before.", "Hipsters like to buy second-hand things.", "Hipsterlar ishlatilgan narsalarni sotib olishni yoqtiradi."),
      w("🌱", "eco-friendly", "ˌiːkəʊ ˈfrendli|iikou frendli", "sifat", "Ekologik toza", "Not harmful to the environment.", "They're very green, so they buy eco-friendly products, like shampoo.", "Ular tabiatni asraydi, shuning uchun shampun kabi ekologik toza mahsulotlar oladi."),
      w("🍓", "home-made", "ˌhəʊm ˈmeɪd|houm meyd", "sifat", "Uyda tayyorlangan", "Made at home, not bought in a shop.", "Hipsters are keen on making home-made jam.", "Hipsterlar uyda murabbo tayyorlashni yaxshi ko'radi."),
      w("📻", "low-tech", "ˌləʊ ˈtek|lou tek", "sifat", "Oddiy texnologiyali", "Using simple, old technology.", "They love low-tech objects like record players and typewriters.", "Ular plastinka pleyeri va yozuv mashinkasi kabi oddiy texnologiyali buyumlarni yaxshi ko'radi."),
      w("🎧", "little-known", "ˌlɪtl ˈnəʊn|litl noun", "sifat", "Kam tanilgan", "Not famous.", "Hipsters have a taste for little-known bands and artists.", "Hipsterlar kam tanilgan guruh va san'atkorlarni xush ko'radi."),
      w("🏚️", "run-down", "ˌrʌn ˈdaʊn|ran daun", "sifat", "Qarovsiz, xarob", "In bad condition because nobody has looked after it.", "Hipster districts were historically poor and run-down.", "Hipster tumanlari tarixan kambag'al va qarovsiz bo'lgan."),
      w("👓", "thick-rimmed", "ˌθɪk ˈrɪmd|Sik rimd", "sifat", "Qalin gardishli", "With a thick frame (about glasses).", "Your stereotypical hipster wears large thick-rimmed glasses.", "Odatiy hipster katta, qalin gardishli ko'zoynak taqadi."),
      w("👖", "tight-fitting", "ˌtaɪt ˈfɪtɪŋ|tayt fiting", "sifat", "Tanaga yopishib turadigan (tor)", "Fitting the body closely.", "A typical hipster wears tight-fitting jeans.", "Odatiy hipster tor jinsi shim kiyadi."),
      w("🪒", "clean-shaven", "ˌkliːn ˈʃeɪvn|kliin sheyvn", "sifat", "Soqoli olingan", "Without a beard or moustache.", "You rarely see a clean-shaven male hipster.", "Soqoli olingan erkak hipsterni kamdan-kam ko'rasiz."),
      w("🌸", "floral-patterned", "ˌflɔːrəl ˈpætənd|flooral petand", "sifat", "Gulli naqshli", "With a pattern of flowers.", "Female hipsters wear floral-patterned dresses or cardigans.", "Hipster qizlar gulli naqshli ko'ylak yoki kardigan kiyadi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🔙", "in retrospect", "ɪn ˈretrəspekt|in retraspekt", "ibora", "Ortga qarab, endi o'ylasam", "Thinking about the past now.", "In retrospect, losing my job was a blessing in disguise.", "Endi o'ylasam, ishdan ayrilganim yashirin baraka ekan."),
      w("🔭", "with hindsight", "wɪð ˈhaɪndsaɪt|wiz hayndsayt", "ibora", "Keyin bilib (o'tganidan so'ng)", "Understanding a situation only after it has happened.", "With hindsight, I should never have started smoking.", "Endi bilaman: chekishni umuman boshlamasligim kerak edi."),
      w("🎁", "a blessing in disguise", "ə ˌblesɪŋ ɪn dɪsˈɡaɪz|a blesing in disgayz", "ibora", "Yashirin baraka (yomon ko'ringan, lekin foydali)", "Something that seems bad at first but turns out to be good.", "Losing my job was a blessing in disguise.", "Ishdan ayrilganim yashirin baraka bo'lib chiqdi."),
      w("🤦", "kick myself", "ˌkɪk maɪˈself|kik mayself", "ibora", "O'zimni urib (so'kib) qo'yish", "Be very annoyed with yourself for a mistake.", "When I think of all the money I wasted, I could really kick myself.", "Sovurgan pullarimni o'ylasam, o'zimni so'kkim keladi."),
      w("✅", "what's done is done", "ˌwɒts ˈdʌn ɪz ˈdʌn|wots dan iz dan", "ibora", "Bo'lar ish bo'ldi", "You can't change the past, so accept it.", "Never mind — what's done is done.", "Mayli — bo'lar ish bo'ldi."),
      w("🥛", "crying over spilt milk", "ˌkraɪɪŋ əʊvə ˌspɪlt ˈmɪlk|krayng ouva spilt milk", "ibora", "To'kilgan sutga yig'lash (befoyda afsus)", "Being upset about something that can't be changed.", "There's no point in crying over spilt milk.", "To'kilgan sutga yig'lashdan foyda yo'q."),
      w("🏠", "a household name", "ə ˌhaʊshəʊld ˈneɪm|a haushould neym", "ibora", "Hammaga tanish ism", "A very famous name.", "In 1948, he became a household name.", "1948-yilda uning ismini hamma bilib oldi."),
      w("🏆", "unprecedented", "ʌnˈpresɪdentɪd|anpresidentid", "sifat", "Misli ko'rilmagan", "Never done or seen before.", "He won an unprecedented thirty-eight 10,000-metre races in a row.", "U misli ko'rilmagan tarzda ketma-ket o'ttiz sakkizta 10 000 metrlik poygada g'olib bo'ldi."),
      w("🧭", "pioneer", "ˌpaɪəˈnɪə|payania", "ot", "Kashfiyotchi, yo'l ochuvchi", "A person who is the first to develop an idea.", "He was a pioneer of interval training.", "U intervalli mashg'ulotlarning asoschisi edi."),
      w("❓", "unheard of", "ʌnˈhɜːd ɒv|anhood ov", "ibora", "Eshitilmagan, noma'lum", "Not known or done before.", "This method was unheard of at the time.", "Bu usul o'sha paytda eshitilmagan edi."),
    ],
  },
];

const BIOGRAPHY = `EMIL ZÁTOPEK: AN OLYMPIC LEGEND
Emil Zátopek (1922–2000) was a Czech long-distance runner and one of the greatest athletes of all time. He is best known for his three gold medals at the 1952 Helsinki Olympics: the 5,000 metres, the 10,000 metres and the marathon — all in just over a week. People called him «The Czech Locomotive».
He was born and brought up in the small Czech town of Kopřivnice. At the age of sixteen he left school to work in a factory. His life took an unexpected turn when the factory sports coach chose him to take part in a race. He said he was too unfit to run, but he came second out of 100 — and that started his interest in running.
In 1948 he became a household name. He won an unprecedented thirty-eight 10,000-metre races in a row and set eighteen world records.
Zátopek was renowned for his hard training. He was a pioneer of «interval training»: short, intense runs, sometimes 400 metres eighty times in a row. This method was unheard of at the time, but later it became standard in many sports.
He was also famous for his cheerful, sociable personality. Other athletes respected him because he learned several languages to talk to them.
He married Dana Ingrova, who, by coincidence, was born on the same day and in the same year as him. She was a great athlete too and won a gold medal in the javelin in 1952.
When Zátopek died in 2000, sports stars travelled from all over the world to attend his funeral.`;
const read = reading(BIOGRAPHY);

export const B2_36_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("I couldn't have wished for a better course.", ["I couldn't have wished for a better course.", "I couldn't have wished a better course.", "I could have wished for a better course.", "I couldn't wish for a better course."]),
      listen("In retrospect, losing my job was a blessing in disguise.", ["In retrospect, losing my job was a blessing in disguise.", "With retrospect, losing my job was a blessing in disguise.", "In retrospect, losing my job was a blessing of disguise.", "In retrospect, leaving my job was a blessing in disguise."]),
      listen("When I think of all the money I wasted, I could really kick myself.", ["When I think of all the money I wasted, I could really kick myself.", "When I think of all the money I wasted, I could really hit myself.", "When I think of all the money I spent, I could really kick myself.", "When I think of the money I wasted, I would really kick myself."]),
      listen("What's done is done.", ["What's done is done.", "That's done is done.", "What's gone is gone.", "What done is done."]),
      listen("He writes a blog about hipster fashion, music and stuff like that.", ["He writes a blog about hipster fashion, music and stuff like that.", "He writes a blog about hipster fashion, music and things like that.", "He writes a blog about hipster fashion, music and so on.", "He wrote a blog about hipster fashion, music and stuff like that."]),
      listen("second-hand", ["second-hand", "secondhand shop", "second hand-made", "second-rate"]),
      listen("eco-friendly", ["eco-friendly", "echo-friendly", "eco-family", "user-friendly"]),
      listen("thick-rimmed", ["thick-rimmed", "thin-rimmed", "thick-skinned", "tick-rimmed"]),
      listen("unprecedented", ["unprecedented", "unpresented", "unprepared", "unexpected"]),
      listen("hindsight", ["hindsight", "insight", "highlight", "eyesight"]),
    ],
  },
  {
    title: "What is a hipster?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the first part of a radio programme about modern-day hipsters. Choose the correct answer.",
    questions: [
      hearing(track("12.7"))("Which group rebelled against society in the 70s?", ["punks", "hippies", "goths", "hipsters"]),
      hearing(track("12.7"))("What is Carla Nielsen's job?", ["a future trendspotter at a marketing agency", "a fashion designer", "a radio presenter", "a university lecturer"]),
      hearing(track("12.7"))("How old are hipsters, usually?", ["in their 20s and 30s", "in their teens or twenties", "in their 40s", "any age"]),
      hearing(track("12.7"))("What do hipsters reject?", ["mainstream culture", "education", "technology", "big cities"]),
      hearing(track("12.7"))("Which is true about hipsters' jobs?", ["Some are students, others are professionals.", "They are mostly students.", "Most of them don't work.", "They all work in media."]),
      hearing(track("12.7"))("Where do many of them work?", ["in creative fields like media or publishing", "in banks", "in factories", "in hospitals"]),
    ],
  },
  {
    title: "Vague language in the programme",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear three extracts from the programme. Choose the missing words.",
    questions: [
      gaps(track("12.8"), [
        ["… they're ___ anti anything that's popular.", "kind of", "sort", "kinds"],
        ["That includes art, music, clothes and ___.", "so on", "so forth", "such"],
        ["Many of them work in creative fields like media or publishing … that ___ thing.", "sort of", "kind", "type"],
      ]),
    ],
  },
  {
    title: "Fast speech: vague phrases",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear five sentences. The vague phrases are said very quickly. Choose the missing words.",
    questions: [
      gaps(track("12.10"), [
        ["His beard is a ___ orange colour.", "sort of", "kind", "type"],
        ["Her look is ___ hard to describe.", "kind of", "sort", "kinds"],
        ["The bike basket's useful for carrying laptops, shopping bags ___.", "or whatever", "and whatever", "or so on"],
        ["He writes a blog about hipster fashion, music and ___.", "stuff like that", "stuffs like that", "stuff like this"],
        ["He wears formal clothes like ties, waistcoats ___.", "and so on", "and on", "or so"],
      ]),
    ],
  },
  {
    title: "Complete the sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear six sentences. Choose the vague phrase at the end.",
    questions: [
      gaps(track("12.11"), [
        ["Hipsters reject mainstream culture: music, clothes, books and ___.", "stuff like that", "so on", "whatever"],
        ["Some hipsters are vegan so they don't eat eggs or milk ___.", "or whatever", "and so on", "and stuff"],
        ["It's a shop that sells old books and posters ___.", "and so on", "or whatever", "like that"],
        ["He's into 1930s music, like jazz, blues and that ___ thing.", "kind of", "sort", "type"],
        ["She likes the ___ clothes you'd buy from a vintage clothes shop.", "sort of", "kind", "type"],
        ["The area is full of hipster barber shops, cafés and ___ like that.", "places", "stuff", "things"],
      ]),
    ],
  },
  {
    title: "Hipster life",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the rest of the radio programme. Choose the correct answer.",
    questions: [
      hearing(track("12.12"))("Where do hipsters often buy their clothes?", ["from vintage or second-hand clothes shops", "from expensive designer shops", "online only", "from supermarkets"]),
      hearing(track("12.12"))("Why do hipsters dislike being called hipsters?", ["They want to be seen as individuals.", "They think the word is old-fashioned.", "They prefer to be called punks.", "They don't like labels on clothes."]),
      hearing(track("12.12"))("Why are hipsters unpopular?", ["They think their tastes are superior to others.", "They are very noisy.", "They don't work.", "They hate music."]),
      hearing(track("12.12"))("What do we learn about the hipster diet?", ["A lot of them are vegetarians or vegans.", "They only eat fast food.", "They eat a lot of meat.", "They never cook."]),
      hearing(track("12.12"))("What is special about the bikes that hipsters ride?", ["They have just one gear.", "They are electric.", "They are very expensive.", "They have three wheels."]),
      hearing(track("12.12"))("What is the most stereotypical hipster hobby?", ["retro-photography", "knitting", "baking cakes", "woodwork"]),
      hearing(track("12.12"))("Which topic is NOT mentioned in the programme?", ["hipster drinks", "hipster transport", "hipster neighbourhoods", "taste in music"]),
    ],
  },
  {
    title: "Compound adjectives: opposites",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match each compound adjective to its opposite.",
    questions: pairs([
      ["floral-patterned|plain", "thick-rimmed|thin-rimmed", "little-known|famous", "tight-fitting|baggy"],
      ["home-made|shop-bought", "second-hand|brand new", "low-tech|high-tech", "clean-shaven|bearded"],
    ]),
  },
  {
    title: "How hipster are you?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Complete the questionnaire with a compound adjective.",
    questions: [
      say("Do you ever buy ___ or vintage clothes?", ["second-hand", "clean-shaven", "low-tech", "run-down"]),
      say("Are you into ___ equipment, like record players and retro cameras?", ["low-tech", "home-made", "floral-patterned", "clean-shaven"]),
      say("Do you listen to obscure, ___ bands?", ["little-known", "tight-fitting", "eco-friendly", "fixed-wheel"]),
      say("Do you wear ___ glasses?", ["thick-rimmed", "tight-fitting", "home-made", "run-down"]),
      say("Do you ride a ___ bicycle?", ["fixed-wheel", "clean-shaven", "floral-patterned", "little-known"]),
      say("Do you prefer beards or moustaches to the ___ look?", ["clean-shaven", "second-hand", "low-tech", "eco-friendly"]),
      say("Do you prefer ___ food and home-grown vegetables to shop-bought ones?", ["home-made", "run-down", "thick-rimmed", "little-known"]),
      say("Would you choose to live in a ___ area to be near cool restaurants and cafés?", ["run-down", "clean-shaven", "tight-fitting", "home-made"]),
      say("Do you buy ___ cosmetic products, like shampoo?", ["eco-friendly", "thick-rimmed", "fixed-wheel", "turned-up"]),
      say("Does your wardrobe contain ___ jeans?", ["tight-fitting", "eco-friendly", "little-known", "low-tech"]),
    ],
  },
  {
    title: "Four life changes",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to four people talking about a significant change in their life. Choose the correct answer.",
    questions: [
      hearing(track("12.13"))("Speaker 1: what did they change?", ["from languages to psychology", "from psychology to languages", "from French to German", "from university to a job"]),
      hearing(track("12.13"))("Speaker 1: why did they change?", ["They found languages too difficult at university level.", "Their grades at school were bad.", "Their parents told them to.", "The tutors asked them to leave."]),
      hearing(track("12.13"))("Speaker 2: what did they do?", ["worked as a teacher in Istanbul for two years", "opened an accountancy firm in Turkey", "studied Turkish in London", "moved to London from Istanbul"]),
      hearing(track("12.13"))("Speaker 2: who tried to stop them?", ["their parents", "their wife", "their boss", "their tutors"]),
      hearing(track("12.13"))("Speaker 3: why did they go freelance?", ["They were made redundant from their job in advertising.", "They hated their boss.", "They wanted to travel.", "They won some money."]),
      hearing(track("12.13"))("Speaker 4: why was their motivation to stop smoking stronger this time?", ["Their wife was pregnant with their first child.", "A doctor told them to stop.", "Cigarettes became too expensive.", "They started running."]),
    ],
  },
  {
    title: "Reflecting on life events",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear eight sentences. Choose the correct option.",
    questions: [
      gaps(track("12.14"), [
        ["I couldn't have ___ a better course.", "wished for", "desired", "wished"],
        ["I'm very ___ to the tutors for allowing me to switch.", "grateful", "appreciate", "thankful with"],
        ["So ___ goodness I didn't listen to my parents.", "thank", "thanks", "thanked"],
        ["In retrospect, losing my job was a blessing ___ disguise.", "in", "of", "with"],
        ["When I think of all the money I wasted, I could really ___ myself.", "kick", "hit", "kill"],
        ["___ hindsight I should never have started.", "With", "On", "In"],
        ["___ done is done.", "What's", "That's", "It's"],
        ["… there's no point in crying ___ spilt milk …", "over", "about", "for"],
      ]),
    ],
  },
  {
    title: "Looking back",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Do you regret leaving your job in the bank?", ["Not at all. In retrospect, it was a good call.", "Not at all. In retrospect, it was a good calling.", "Not at all. On retrospect, it was a good call.", "Not at all. With retrospect, it good call."]),
      say("You lost your job? That's terrible!", ["Actually, it was a blessing in disguise — I started my own business.", "Actually, it was a blessing of disguise — I started my own business.", "Actually, it was a disguise in blessing.", "Actually, it blessed in disguise."]),
      say("How do you feel about your course now?", ["I couldn't have wished for a better course.", "I couldn't have wished a better course.", "I could have wished for a better course, it was great.", "I couldn't wish for better course yesterday."]),
      say("You spent all your savings on that car?", ["I know. I kick myself about it now.", "I know. I kick me about it now.", "I know. I kicked myself about it tomorrow.", "I know. I'm kicking about myself."]),
      say("You should have taken that job offer.", ["Never mind — what's done is done.", "Never mind — that's done is done.", "Never mind — what done is done.", "Never mind — what's done was do."]),
      say("I'm still so upset that I failed the exam.", ["There's no point in crying over spilt milk.", "There's no point to cry over spilt milk.", "There's no need in crying about spilt milk.", "There's no point crying for spilt milk."]),
      say("Who helped you most at university?", ["I'll be forever grateful to my tutor for supporting me.", "I'll be forever grateful for my tutor to supporting me.", "I'll be forever appreciate to my tutor.", "I'll be forever grateful with my tutor for support me."]),
    ],
  },
  {
    title: "Emil Zátopek: an Olympic legend",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the biography. Choose the correct answer.",
    questions: [
      read("What was his main achievement?", ["three gold medals at the 1952 Helsinki Olympics", "one gold medal in the marathon", "winning a race at sixteen", "becoming a factory sports coach"]),
      read("What was his training style?", ["interval training: short, intense runs repeated many times", "very long, slow runs", "training only before the Olympics", "running only marathons"]),
      read("Why was he popular with other athletes?", ["He learned languages to communicate with them.", "He let them win races.", "He paid for their training.", "He was their coach."]),
      read("What did he have in common with his wife?", ["They were born on the same day in the same year.", "They both ran the marathon.", "They were from the same factory.", "They both set eighteen world records."]),
      read("How did he start running?", ["A factory sports coach chose him for a race.", "His school sent him to a club.", "He saw the Olympics on TV.", "His wife encouraged him."]),
      read("What happened when he died?", ["Sports stars came from all over the world to his funeral.", "Nobody remembered him.", "He was given a gold medal.", "A race was named after him."]),
    ],
  },
  {
    title: "Biography prepositions",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct preposition.",
    questions: [
      say("He was one of the greatest athletes ___ all time.", ["of", "in", "for", "at"]),
      say("He is best known ___ winning three gold medals.", ["for", "as", "by", "with"]),
      say("He was born and brought ___ in a small Czech town.", ["up", "in", "out", "on"]),
      say("___ the age of sixteen he left school.", ["At", "In", "On", "By"]),
      say("He was chosen to take part ___ a race.", ["in", "on", "at", "of"]),
      say("Zátopek was renowned ___ his hard training routines.", ["for", "of", "about", "with"]),
      say("He got married ___ Dana Ingrova.", ["to", "with", "for", "by"]),
      say("___ coincidence, she was born on the same day as him.", ["By", "With", "In", "On"]),
    ],
  },
  {
    title: "Biography words",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words and phrases to their meanings.",
    questions: pairs([
      ["unprecedented|never done before", "pioneer|first to develop an idea", "funeral|ceremony when someone dies", "a household name|a very famous name"],
      ["unheard of|not known", "renowned for|famous for", "brought up|raised as a child", "took an unexpected turn|changed suddenly"],
    ]),
  },
  {
    title: "Family, politics or war?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "These words are from the video «Dynasty – the Churchills». Choose the right group.",
    questions: [
      say("ancestor", ["Family", "Politics", "War"]),
      say("descendant", ["Family", "Politics", "War"]),
      say("paternal grandfather", ["Family", "Politics", "War"]),
      say("House of Commons", ["Politics", "Family", "War"]),
      say("Chancellor", ["Politics", "Family", "War"]),
      say("orator", ["Politics", "Family", "War"]),
      say("battle", ["War", "Family", "Politics"]),
      say("general", ["War", "Family", "Politics"]),
      say("soldier", ["War", "Family", "Politics"]),
    ],
  },
  {
    title: "Dynasty – the Churchills",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the video «Dynasty – the Churchills» (you can also watch it in «Inglizcha tomosha» after the exercises). Choose the option that completes the sentence.",
    questions: [
      hearing(VIDEO)("Blenheim Palace was built for John Churchill as a reward for ___.", ["winning the Battle of Blenheim", "becoming prime minister", "writing a book", "marrying a princess"]),
      hearing(VIDEO)("Winston's father, Randolph Churchill, held a number of political positions, including Leader of ___.", ["the House of Commons", "the House of Lords", "the army", "the Nobel committee"]),
      hearing(VIDEO)("Winston's mother, Jennie, came from ___.", ["America", "France", "Scotland", "Australia"]),
      hearing(VIDEO)("Winston Churchill was prime minister during ___.", ["the Second World War", "the First World War", "the 1960s", "the Victorian era"]),
      hearing(VIDEO)("Winston Churchill is particularly famous for making ___.", ["speeches", "films", "paintings", "laws about schools"]),
      hearing(VIDEO)("Winston Churchill won a Nobel Prize for ___.", ["Literature", "Peace", "Medicine", "Physics"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Hipsters wear *tight-fitted jeans.", "tight-fitting (present participle)."),
      mistake("They love *low-technical objects like typewriters.", "low-tech."),
      mistake("The band is *well-known.", "After a verb: well known (no hyphen)."),
      mistake("He buys *second-handed clothes.", "second-hand."),
      mistake("His beard is a *sorts of orange colour.", "a sort of orange colour."),
      mistake("Losing my job was a blessing *of disguise.", "a blessing in disguise."),
      mistake("*On hindsight, I should never have started.", "With hindsight."),
      mistake("There's no point in crying *about spilt milk.", "crying over spilt milk."),
      mistake("I'm very *appreciate to my tutors.", "grateful to."),
      mistake("He is best known *of his three gold medals.", "best known for."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Hipsters reject mainstream culture.",
      "You rarely see a clean-shaven hipster.",
      "They love low-tech objects like record players.",
      "In retrospect, it was a blessing in disguise.",
      "I couldn't have wished for a better course.",
      "With hindsight, I should never have started.",
      "He was born and brought up in a small town.",
      "He became a household name in 1948.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "It's kind of reddish.",
      "The shop sells vintage clothes, records and that kind of thing.",
      "In retrospect, losing my job was a blessing in disguise.",
      "What's done is done.",
      "There's no point in crying over spilt milk.",
      "I couldn't have wished for a better course.",
      "second-hand",
      "eco-friendly",
      "unprecedented",
      "hindsight",
    ]),
  },
];
