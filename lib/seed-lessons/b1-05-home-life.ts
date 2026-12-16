/**
 * B1, 5-dars — «Home life». Uydagi buyumlar (duvet, wardrobe, tap …), begona
 * uyda yoki uydan uzoqda yashash.
 * Grammatika: who, which, that, where bilan aniqlovchi ergash gaplar.
 * Navigate B1, 2.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_05_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🛁", "towel", "ˈtaʊəl|taual", "ot", "Sochiq", "You use it to dry your body.", "There's a clean towel for you in the bathroom.", "Hammomda siz uchun toza sochiq bor."),
      w("🛏️", "sheet", "ʃiːt|shiit", "ot", "Choyshab", "A large thin piece of cloth on a bed.", "Can you put a clean sheet on the bed?", "Karavotga toza choyshab solib qo'ya olasizmi?"),
      w("☁️", "duvet", "ˈduːveɪ|duuvey", "ot", "Yopinchiq ko'rpa", "A thick, warm cover for a bed.", "The blue duvet on her bed is lovely.", "Uning karavotidagi ko'k ko'rpa juda chiroyli."),
      w("🟫", "rug", "rʌɡ|rag", "ot", "Gilamcha", "A small piece of thick material that covers part of a floor.", "The cat is sleeping on the rug by the fire.", "Mushuk olov yonidagi gilamchada uxlayapti."),
      w("🏠", "carpet", "ˈkɑːpɪt|kaapit", "ot", "Gilam (butun polga)", "Thick material that covers the whole floor.", "I spilt some coffee on the carpet.", "Gilamga qahva to'kib yubordim."),
      w("🪞", "mirror", "ˈmɪrə|mira", "ot", "Ko'zgu, oyna", "You look at yourself in it.", "Did you see the mirror on the bedroom wall?", "Yotoqxona devoridagi ko'zguni ko'rdingizmi?"),
      w("🕯️", "candle", "ˈkændl|kendl", "ot", "Sham", "You light it to give light.", "She lit a candle because there was no electricity.", "Chiroq yo'qligi uchun u sham yoqdi."),
      w("🧽", "cloth", "klɒθ|klos", "ot", "Latta", "A piece of material that you clean things with.", "Please clean the kitchen with this cloth.", "Iltimos, oshxonani mana bu latta bilan tozalang."),
      w("🧹", "dustpan and brush", "ˌdʌstpæn ən ˈbrʌʃ|dastpen an brash", "ot", "Xokandoz va cho'tka", "Two things you use to clean small pieces off the floor.", "He's cleaning the floor with a dustpan and brush.", "U polni xokandoz va cho'tka bilan tozalayapti."),
      w("🍳", "pan", "pæn|pen", "ot", "Tova, qozoncha", "A metal container you use to cook food.", "Use this pan to cook the pasta in.", "Makaronni shu qozonchada pishiring."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🔥", "cooker", "ˈkʊkə|kuka", "ot", "Plita", "A large kitchen machine for cooking food.", "We need a new cooker because this one is broken.", "Bizga yangi plita kerak, chunki bunisi buzilgan."),
      w("📡", "microwave oven", "ˌmaɪkrəweɪv ˈʌvn|maykraweyv avn", "ot", "Mikroto'lqinli pech", "A machine that heats food very quickly.", "There's only a microwave oven in the kitchen.", "Oshxonada faqat mikroto'lqinli pech bor."),
      w("🍽️", "dishwasher", "ˈdɪʃwɒʃə|dishwosha", "ot", "Idish yuvish mashinasi", "A machine that washes plates and cups.", "Put your dirty plate in the dishwasher, please.", "Iflos likopchangizni idish yuvish mashinasiga soling."),
      w("🧺", "washing machine", "ˈwɒʃɪŋ məˌʃiːn|woshing mashiin", "ot", "Kir yuvish mashinasi", "A machine that washes clothes.", "The washing machine is making a strange noise.", "Kir yuvish mashinasidan g'alati ovoz chiqyapti."),
      w("🧊", "fridge", "frɪdʒ|frij", "ot", "Muzlatkich", "A machine that keeps food cold.", "There's some juice in the fridge.", "Muzlatkichda sharbat bor."),
      w("🚰", "tap", "tæp|tep", "ot", "Jo'mrak", "You turn it to get water.", "Turn off the tap when you brush your teeth.", "Tish yuvayotganda jo'mrakni yoping."),
      w("🚿", "wash basin", "ˈwɒʃ ˌbeɪsn|wosh beysn", "ot", "Qo'l yuvgich", "You wash your hands and face in it.", "The wash basin in the bathroom is very small.", "Hammomdagi qo'l yuvgich juda kichkina."),
      w("🛰️", "satellite TV", "ˌsætəlaɪt tiː ˈviː|setalayt tii vii", "ot", "Sun'iy yo'ldosh televideniyesi", "Television with a lot of channels from space.", "They've got satellite TV, so they can watch all the matches.", "Ularda sun'iy yo'ldosh TV bor, hamma o'yinlarni ko'rishadi."),
      w("🗄️", "chest of drawers", "ˌtʃest əv ˈdrɔːz|chest av drooz", "ot", "Tortmali javon", "A piece of furniture with drawers for clothes.", "My socks are in the chest of drawers.", "Paypoqlarim tortmali javonda."),
      w("👗", "wardrobe", "ˈwɔːdrəʊb|woodroub", "ot", "Kiyim shkafi", "A tall cupboard where you hang clothes.", "Hang your coat in the wardrobe.", "Paltongizni kiyim shkafiga iling."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("📦", "possessions", "pəˈzeʃnz|pazeshnz", "ot", "Mol-mulk, buyumlar", "The things that you own.", "He keeps all his possessions in two bags.", "U hamma buyumlarini ikkita sumkada saqlaydi."),
      w("🔁", "house swap", "ˈhaʊs swɒp|haus swop", "ot", "Vaqtincha uy almashish", "Two families stay in each other's houses for a holiday.", "They are doing a house swap with a family in the USA.", "Ular AQShdagi bir oila bilan vaqtincha uy almashishgan."),
      w("🔑", "house-sit", "ˈhaʊs sɪt|haus sit", "fe'l", "Birovning uyiga qarab turmoq", "Stay in somebody's home and look after it.", "Can you house-sit for us while we're away?", "Biz yo'g'imizda uyimizga qarab tura olasizmi?"),
      w("🎓", "student accommodation", "ˈstjuːdnt əˌkɒməˈdeɪʃn|styuudnt akomadeyshn", "ot", "Talabalar turar joyi", "Rooms or flats for students.", "Petra is staying in student accommodation this term.", "Petra bu semestrda talabalar turar joyida yashayapti."),
      w("🏢", "tower block", "ˈtaʊə blɒk|taua blok", "ot", "Baland ko'p qavatli uy", "A very tall building with flats or offices.", "She lives on the 15th floor of a tower block.", "U ko'p qavatli uyning 15-qavatida yashaydi."),
      w("📐", "architect", "ˈɑːkɪtekt|aakitekt", "ot", "Me'mor, arxitektor", "A person who designs buildings.", "The architect who designed our house is from Bukhara.", "Uyimizni loyihalagan me'mor buxorolik."),
      w("💥", "destroy", "dɪˈstrɔɪ|distroy", "fe'l", "Vayron qilmoq, buzib tashlamoq", "Break something completely.", "They want to destroy the old houses and build offices.", "Ular eski uylarni buzib, ofis qurishmoqchi."),
      w("🎬", "take place", "ˌteɪk ˈpleɪs|teyk pleys", "ibora", "Sodir bo'lmoq", "Happen.", "Big changes often take place slowly.", "Katta o'zgarishlar ko'pincha sekin sodir bo'ladi."),
      w("🥺", "miss", "mɪs|mis", "fe'l", "Sog'inmoq", "Feel sad because somebody or something is not with you.", "I miss my own bed when I'm travelling.", "Sayohatda o'z karavotimni sog'inaman."),
      w("🤨", "strange", "streɪndʒ|streynj", "sifat", "G'alati", "Unusual or surprising.", "It's strange that there are no mirrors in the house.", "Uyda birorta ko'zgu yo'qligi g'alati."),
    ],
  },
];

const TEXT = `THE FAMILY WHO LIVE WITH 50 THINGS
The Karlssons are a family who live in a small flat in Sweden. Two years ago they had a house which was full of things that they never used. «We had a room where we kept boxes,» says Anna, «and we couldn't remember what was in them!»
Then Anna read a book that changed her life. It was about a man who owns only fifty things. The family decided to try it. They sold their big wardrobe, the satellite TV and even the dishwasher. They gave the clothes which they didn't wear to a charity shop.
Their friends thought it was strange, but the Karlssons are happy. «Cleaning takes ten minutes now,» says Anna. Her son Leo isn't so sure. «The thing that I miss most is the TV,» he says. «Luckily, I've got a friend who lives downstairs — and his is huge!»`;
const read = reading(TEXT);

export const B1_05_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I couldn't work the taps.", ["I couldn't work the taps.", "I could work the taps.", "I couldn't wash the tops.", "I can't work the taps."]),
      listen("It's something that doesn't move.", ["It's something that doesn't move.", "It's someone that doesn't move.", "It's something that does move.", "It's something that didn't move."]),
      listen("The woman who took the photos is my aunt.", ["The woman who took the photos is my aunt.", "The woman who took the photos is my friend.", "The women who took the photos are my aunts.", "The woman who takes the photos is my aunt."]),
      listen("There's nowhere to put my clothes.", ["There's nowhere to put my clothes.", "There's somewhere to put my clothes.", "There's nowhere to buy my clothes.", "There's no way to put on my clothes."]),
      listen("duvet", ["duvet", "do it", "towel", "devote"]),
      listen("wardrobe", ["wardrobe", "world", "water", "warm robe"]),
      listen("cloth", ["cloth", "clothes", "close", "cloud"]),
      listen("rug", ["rug", "rag", "bug", "rob"]),
    ],
  },
  {
    title: "What is it for?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the objects to their descriptions.",
    questions: pairs([
      ["duvet|something that keeps you warm in bed", "candle|something that you light when it gets dark", "wardrobe|a place where you hang clothes", "tap|something that gives you water"],
      ["dishwasher|a machine that washes plates", "fridge|a place where you keep food cold", "towel|something that you dry yourself with", "cloth|something that you clean with"],
      ["architect|a person who designs buildings", "pan|something that you cook in", "mirror|a thing that shows your face", "tower block|a tall building where people live"],
    ]),
  },
  {
    title: "Odd one out",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Which word is different?",
    questions: [
      say("Three of these are made of soft material. Which is different?", ["candle", "towel", "sheet", "duvet"]),
      say("Three of these can be on the floor. Which is different?", ["mirror", "rug", "carpet", "dustpan"]),
      say("Three of these make food hot. Which is different?", ["dishwasher", "cooker", "microwave oven", "pan"]),
      say("Three of these use water. Which is different?", ["satellite TV", "wash basin", "tap", "washing machine"]),
      say("You keep clothes in two of these. Which is different?", ["pan", "chest of drawers", "wardrobe"]),
    ],
  },
  {
    title: "Away from home",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three speakers staying away from home. Choose the correct answer.",
    questions: [
      hearing(track("2.6"))("Where is Speaker 1 staying?", ["In a huge house in the USA", "In a small flat in Egypt", "In student accommodation", "In a hotel"]),
      hearing(track("2.6"))("Why is Speaker 1 disappointed with the kitchen?", ["There's only a microwave oven.", "There's no fridge.", "It's too small.", "It's dirty."]),
      hearing(track("2.6"))("What is Speaker 2 doing?", ["Looking after a friend's flat", "Doing a house swap", "Buying a flat", "Visiting family"]),
      hearing(track("2.6"))("Why doesn't Speaker 2 like the white rugs?", ["Because of worry about spilling something", "Because they're old", "Because they're too expensive", "Because they smell bad"]),
      hearing(track("2.6"))("What surprises Speaker 2 about the bedroom?", ["There's nowhere to put clothes.", "There isn't a bed.", "There are too many mirrors.", "The window is broken."]),
      hearing(track("2.6"))("What does Speaker 3 miss?", ["The sofa and satellite TV", "The bookshelves", "The wash basin", "A desk"]),
      hearing(track("2.6"))("When is Speaker 3 going home?", ["At Christmas", "Next week", "In the summer", "In a couple of months"]),
    ],
  },
  {
    title: "Guess the thing",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear three sentences about one thing in the street. Choose the missing words.",
    questions: [
      gaps(track("2.4"), [
        ["It's something that you ___ in the street.", "see", "eat", "buy"],
        ["It's something that doesn't ___.", "move", "speak", "stop"],
        ["It's something that birds ___ on.", "sit", "live", "sleep"],
      ]),
    ],
  },
  {
    title: "who, which or where?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("She's the woman ___ lives next door.", ["who", "which", "where"]),
      say("This is the café ___ we first met.", ["where", "which", "who"]),
      say("I need a wardrobe ___ has big doors.", ["which", "who", "where"]),
      say("The people ___ bought our house are lovely.", ["who", "which", "where"]),
      say("That's the shop ___ I bought my rug.", ["where", "which", "who"]),
      say("Have you got a machine ___ makes coffee?", ["which", "where", "who"]),
      say("This is the house ___ my grandfather built.", ["which", "where", "who"], "A place as the object: he built the house → which/that."),
      say("Is there a room ___ I can work quietly?", ["where", "which", "who"]),
    ],
  },
  {
    title: "Can we use that?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Can we change the word in CAPITALS to 'that'?",
    questions: [
      say("The man WHO fixed the tap was very friendly.", ["Yes", "No"]),
      say("The town WHERE I grew up is very quiet.", ["No", "Yes"]),
      say("The candles WHICH you gave me smell wonderful.", ["Yes", "No"]),
      say("Photos WHICH show people's homes are interesting.", ["Yes", "No"]),
      say("The hotel WHERE we stayed was near the beach.", ["No", "Yes"]),
    ],
  },
  {
    title: "The family who live with 50 things",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("What was the problem with the Karlssons' old house?", ["It was full of things they didn't use.", "It was too small.", "It was too far from the city.", "It had no bathroom."]),
      read("What gave Anna the idea?", ["A book about a man with fifty things", "A TV programme", "A friend who lives downstairs", "A charity shop"]),
      read("What did they do with the clothes they didn't wear?", ["They gave them to a charity shop.", "They sold them.", "They put them in boxes.", "They gave them to Leo's friend."]),
      read("What is better now, according to Anna?", ["Cleaning is very quick.", "The flat is bigger.", "Her friends visit more often.", "They eat better food."]),
      read("What does Leo miss most?", ["The TV", "The dishwasher", "His wardrobe", "His old friends"]),
    ],
  },
  {
    title: "Complete the sentence",
    skill: "Grammar",
    kind: "type",
    instructions: "Write who, which, that or where.",
    questions: written([
      ["Mr Reynolds is the architect ___ designed our home.", "who|that"],
      ["This is the new rug ___ we bought last week.", "which|that"],
      ["Tashkent is the city ___ my parents met.", "where"],
      ["I don't like houses ___ have small windows.", "which|that"],
      ["That's the park ___ people go jogging.", "where"],
      ["Do you know the boy ___ lives opposite us?", "who|that"],
      ["The object ___ is most special to me is my ring.", "which|that"],
    ]),
  },
  {
    title: "Two sentences into one",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the sentence which means the same.",
    questions: [
      say("This is the room. We study here.", ["This is the room where we study.", "This is the room which we study.", "This is the room where we study it."]),
      say("I met a man. He collects candles.", ["I met a man who collects candles.", "I met a man which collects candles.", "I met a man who he collects candles."]),
      say("The towels are white. I bought them.", ["The towels that I bought are white.", "The towels that I bought them are white.", "The towels are white that I bought."]),
      say("That's the flat. My sister wants to buy it.", ["That's the flat which my sister wants to buy.", "That's the flat where my sister wants to buy.", "That's the flat which my sister wants to buy it."]),
      say("The woman is a doctor. She lives upstairs.", ["The woman who lives upstairs is a doctor.", "The woman is a doctor who lives upstairs she.", "The woman lives upstairs who is a doctor."]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("The man *which lives here is a photographer.", "People → who / that."),
      mistake("This is the man who I met *him at the wedding.", "who I met — no extra pronoun."),
      mistake("That's the school *which I studied for ten years.", "I studied there → where."),
      mistake("It's the house *where we bought last year.", "We bought it → which / that."),
      mistake("The people who *lives upstairs are very noisy.", "people live."),
      mistake("I like flats *who have big kitchens.", "Things → which / that."),
      mistake("The photos that she *take are amazing.", "she takes."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "The blog that he writes is really interesting.",
      "The room that I sleep in is big.",
      "It is something that you find in a bathroom.",
      "She is the friend who lives near my school.",
      "This is the place where my parents met.",
      "I hate not having my own washing machine.",
    ]),
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Which syllable is stressed?",
    questions: stress([
      ["ward|robe", 0],
      ["du|vet", 0],
      ["po|sse|ssions", 1],
      ["ar|chi|tect", 0],
      ["de|stroy", 1],
      ["mi|rror", 0],
      ["car|pet", 0],
    ]),
  },
  {
    title: "Staying at a friend's house",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What's a duvet?", ["It's something that you put on a bed.", "It's someone who sleeps a lot.", "It's a place where you cook.", "It's on the bed now."]),
      say("What do you miss most when you're away?", ["My own bed and my mum's cooking.", "I miss the bus at eight.", "I'm away next week.", "I don't go away."]),
      say("How's your friend's flat?", ["It's lovely, but there's nowhere to put my clothes.", "He's fine, thanks.", "It's where he lives.", "Yes, it's a flat."]),
      say("What's 'The Picture Palace'?", ["It's the cinema where I often go.", "It's the cinema which I often go.", "It's at seven o'clock.", "It's a good film."]),
      say("Who's Dilnoza?", ["She's the girl who sits next to me in class.", "She's the girl which sits next to me.", "She's very well.", "It's her bag."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. 'That' is short and weak.",
    questions: phrases([
      "It's something that you see in the street.",
      "It's something that doesn't move.",
      "It's something that birds sit on.",
      "The people who live at number 23 are very kind.",
      "This is the shop where I bought my laptop.",
      "I can't wait to go home.",
    ]),
  },
];
