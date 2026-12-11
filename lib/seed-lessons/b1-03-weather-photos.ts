/**
 * B1, 3-dars — «Take a photo of it!». Bir xil shaklli ot va fe'llar (have a
 * look, take a photograph, make a promise …), ob-havo, yoqtirish/yoqtirmaslik
 * iboralari, and / but / so.
 * Navigate B1, 1.3–1.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_03_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("👀", "have a look", "ˌhæv ə ˈlʊk|hev a luk", "ibora", "Bir ko'rib chiqmoq", "Look at something for a short time.", "We'll have a look at it back at the hotel.", "Mehmonxonaga qaytgach, uni bir ko'rib chiqamiz."),
      w("📷", "take a photograph", "ˌteɪk ə ˈfəʊtəɡrɑːf|teyk a foutagraaf", "ibora", "Suratga olmoq", "Use a camera to make a picture.", "Can you take a photograph of us, please?", "Iltimos, bizni suratga olib bera olasizmi?"),
      w("🎬", "make a film", "ˌmeɪk ə ˈfɪlm|meyk a film", "ibora", "Film suratga olmoq", "Record moving pictures to tell a story.", "The students want to make a film about their town.", "O'quvchilar shahri haqida film suratga olmoqchi."),
      w("📱", "post", "pəʊst|poust", "fe'l", "Internetga joylamoq", "Put a photo or message on the internet.", "I'll post that on Facebook later.", "Buni keyinroq Facebook'ga joylayman."),
      w("⏺️", "record", "rɪˈkɔːd|rikood", "fe'l", "Yozib olmoq", "Save sound or pictures on a phone or computer.", "We can record the speech and watch it later.", "Nutqni yozib olib, keyin ko'rishimiz mumkin."),
      w("✍️", "write a blog", "ˌraɪt ə ˈblɒɡ|rayt a blog", "ibora", "Blog yozmoq", "Write about your life or ideas on a website.", "Would you like to write a blog about your daily life?", "Kundalik hayotingiz haqida blog yozishni xohlarmidingiz?"),
      w("💭", "have a dream", "ˌhæv ə ˈdriːm|hev a driim", "ibora", "Tush ko'rmoq", "See things in your mind when you sleep.", "Do you ever have a dream about flying?", "Hech uchayotganingizni tushingizda ko'rasizmi?"),
      w("🤞", "make a promise", "ˌmeɪk ə ˈprɒmɪs|meyk a promis", "ibora", "Va'da bermoq", "Say that you will certainly do something.", "When I make a promise, I never change my mind.", "Va'da bersam, hech qachon fikrimni o'zgartirmayman."),
      w("🔄", "change your mind", "ˌtʃeɪndʒ jə ˈmaɪnd|cheynj yo maynd", "ibora", "Fikringizni o'zgartirmoq", "Make a different decision.", "You can change your mind if you don't like it.", "Yoqmasa, fikringizni o'zgartirishingiz mumkin."),
      w("🎨", "exhibition", "ˌeksɪˈbɪʃn|eksibishn", "ot", "Ko'rgazma", "A public show of paintings or other things.", "There's a new photo exhibition at the museum.", "Muzeyda yangi foto ko'rgazma ochildi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🥵", "humid", "ˈhjuːmɪd|hyuumid", "sifat", "Dim, nam va issiq", "Warm and wet in an uncomfortable way.", "It's so hot and humid that I can't sleep.", "Shunchalik issiq va dimki, uxlay olmayapman."),
      w("🌤️", "mild", "maɪld|mayld", "sifat", "Mo''tadil, yumshoq (ob-havo)", "Not too cold.", "Yesterday was really cold, but today it's mild.", "Kecha juda sovuq edi, bugun esa yumshoq."),
      w("😊", "pleasant", "ˈpleznt|pleznt", "sifat", "Yoqimli", "Nice and enjoyable.", "The weather is very pleasant in spring.", "Bahorda ob-havo juda yoqimli."),
      w("💧", "damp", "dæmp|demp", "sifat", "Zax, nam", "A little wet, often cold.", "Wear your raincoat. It's another damp day today.", "Plashingizni kiying. Bugun yana nam kun."),
      w("🌦️", "showers", "ˈʃaʊəz|shauaz", "ot", "Qisqa yomg'irlar", "Short periods of rain.", "There are going to be some showers later.", "Keyinroq qisqa yomg'irlar yog'adi."),
      w("⛈️", "thunderstorm", "ˈθʌndəstɔːm|sandastoom", "ot", "Momaqaldiroqli bo'ron", "A storm with a loud noise and flashes of light.", "Did you hear the thunderstorm last night?", "Kecha tundagi momaqaldiroqni eshitdingizmi?"),
      w("⚡", "lightning", "ˈlaɪtnɪŋ|laytning", "ot", "Chaqmoq", "A flash of bright light in the sky.", "We saw lightning over the mountains.", "Tog'lar ustida chaqmoqni ko'rdik."),
      w("🥶", "below zero", "bɪˌləʊ ˈzɪərəʊ|bilou zirou", "ibora", "Noldan past", "Colder than 0°C.", "In January the temperature goes below zero.", "Yanvarda harorat noldan pastga tushadi."),
      w("🌨️", "snowfall", "ˈsnəʊfɔːl|snoufool", "ot", "Qor yog'ishi", "An amount of snow that falls.", "In late autumn we get our first snowfall.", "Kech kuzda birinchi qor yog'adi."),
      w("👥", "crowds", "kraʊdz|kraudz", "ot", "Olomon", "Large numbers of people together.", "Visit the museum early to avoid the crowds.", "Olomondan qochish uchun muzeyga erta boring."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("😕", "not keen on", "nɒt ˈkiːn ɒn|not kiin on", "ibora", "…ni unchalik yoqtirmaslik", "Not liking something very much.", "I'm not keen on swimming in cold water.", "Sovuq suvda suzishni unchalik yoqtirmayman."),
      w("🤩", "really into", "ˈrɪəli ˌɪntə|riali inta", "ibora", "…ga juda qiziqadigan", "Liking something very much.", "I'm really into watching ice hockey.", "Men xokkey ko'rishga juda qiziqaman."),
      w("🧐", "interested in", "ˈɪntrəstɪd ɪn|intrastid in", "ibora", "…ga qiziqadigan", "Wanting to know more or do something.", "Marek is interested in photography.", "Marek fotografiyaga qiziqadi."),
      w("🤷", "don't mind", "ˌdəʊnt ˈmaɪnd|dount maynd", "ibora", "Qarshi emasman, farqi yo'q", "Something is not a problem for you.", "I don't mind cold weather.", "Sovuq havoga qarshi emasman."),
      w("😤", "can't stand", "ˌkɑːnt ˈstænd|kaant stend", "ibora", "Toqat qilolmaslik", "Hate something.", "I can't stand large crowds.", "Katta olomonga toqat qilolmayman."),
      w("👍", "prefer", "prɪˈfɜː|prifoo", "fe'l", "Afzal ko'rmoq", "Like one thing more than another.", "I prefer spring weather to summer weather.", "Bahor havosini yoz havosidan afzal ko'raman."),
      w("🍂", "season", "ˈsiːzn|siizn", "ot", "Fasl", "Spring, summer, autumn or winter.", "Autumn is my favourite season.", "Kuz — mening sevimli faslim."),
      w("🎆", "firework display", "ˈfaɪəwɜːk dɪˌspleɪ|fayawook displey", "ibora", "Mushakbozlik", "A show of colourful lights in the sky.", "There's an amazing firework display on the beach.", "Sohilda ajoyib mushakbozlik bo'ladi."),
      w("🏪", "facilities", "fəˈsɪlətiz|fasilatiz", "ot", "Sharoitlar, qulayliklar", "Buildings and services such as shops and pools.", "The town has good facilities for tourists.", "Shaharda sayyohlar uchun yaxshi sharoitlar bor."),
      w("🌊", "calm", "kɑːm|kaam", "sifat", "Sokin, tinch", "Without big waves or strong wind.", "The sea is nice and calm in the morning.", "Ertalab dengiz yoqimli va sokin."),
    ],
  },
];

const BLOG = `PUT YOUR PHONE AWAY!
Last Saturday I went to a famous museum because I wanted to see one special painting. But I couldn't get near it! In front of me there were about thirty visitors, and nobody was looking at the painting — they were all taking photos of it. One man took a photograph, checked his screen for a second and walked away. «I'll look at it at home,» he told his wife.
In the evening I was at a concert. My favourite band was on stage, but I only saw a sea of phones. The woman next to me recorded the whole show. I'm sure the sound on her film is terrible!
I'm not against photos. But why do we pay for a ticket and then watch everything on a tiny screen? Sometimes I think we don't live our lives any more. We just record them.`;
const read = reading(BLOG);

const POST = `BEST TIME TO VISIT UZBEKISTAN?
Emma: Hi! My husband and I want to visit Samarkand and Bukhara. When is the best time to go?
Jasur: Hi Emma! The most popular months are April and May. The weather is sunny and pleasant, and everything is green. But a lot of tourists come at this time, so hotels are often full and prices are high. In July and August the temperature can reach 40°C, so I don't recommend the summer. I think the best time is October. It's mild and dry, there aren't too many people and the fruit at the markets is wonderful. The only problem is that the evenings can be cool, so bring a jacket. Enjoy your trip!`;
const tf = trueFalse(POST);

export const B1_03_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("I'm not keen on swimming.", ["I'm not keen on swimming.", "I'm really keen on swimming.", "I'm not keen on singing.", "I'm not clean from swimming."]),
      listen("I can't stand large crowds.", ["I can't stand large crowds.", "I can stand large crowds.", "I can't stand large clouds.", "I can't stand loud crowds."]),
      listen("I don't mind cold weather.", ["I don't mind cold weather.", "I don't like cold weather.", "I don't mind cold water.", "I didn't mind cold weather."]),
      listen("It's hot and humid today.", ["It's hot and humid today.", "It's not very humid today.", "It's hot and human today.", "It was hot and humid today."]),
      listen("We'll have a look at it later.", ["We'll have a look at it later.", "We have a look at it later.", "We'll have a lock on it later.", "We'll look after it later."]),
      listen("thunderstorm", ["thunderstorm", "thunder", "snowstorm", "understand"]),
      listen("showers", ["showers", "shows", "shops", "flowers"]),
      listen("mild", ["mild", "wild", "mind", "mile"]),
    ],
  },
  {
    title: "Put your phone away!",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the blog. Choose the correct answer.",
    questions: [
      read("What was the problem at the museum?", ["People were taking photos, not looking at the painting.", "The museum was closed.", "Photos were not allowed.", "The painting was very small."]),
      read("What did the man say to his wife?", ["He will look at the painting at home.", "He doesn't like the painting.", "He wants to buy the painting.", "He lost his phone."]),
      read("Where was the writer in the evening?", ["At a concert", "At the cinema", "At home", "At another museum"]),
      read("What does the writer think about the woman's film?", ["The sound is probably very bad.", "It's better than the concert.", "It will be famous.", "It's too short."]),
      read("What is the writer's main idea?", ["We record our lives and don't enjoy them.", "Tickets are too expensive.", "Phones take very good pictures.", "Museums should be free."]),
    ],
  },
  {
    title: "Verb + noun",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the nouns.",
    questions: pairs([
      ["have|a look", "take|a photograph", "make|a promise", "write|a blog"],
      ["have|a dream", "make|plans", "write|a text", "change|your mind"],
    ]),
  },
  {
    title: "Noun or verb?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Is the word in CAPITALS a noun or a verb?",
    questions: [
      say("Let's have a LOOK at your photos.", ["noun", "verb"]),
      say("They always FILM their holidays.", ["verb", "noun"]),
      say("I never RECORD concerts on my phone.", ["verb", "noun"]),
      say("It was a wonderful EXPERIENCE.", ["noun", "verb"]),
      say("Did you DREAM about the exam?", ["verb", "noun"]),
      say("She made a PROMISE to her son.", ["noun", "verb"]),
      say("Can you TEXT me your address?", ["verb", "noun"]),
      say("What are your PLANS for the summer?", ["noun", "verb"]),
    ],
  },
  {
    title: "Complete the questions",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct verb.",
    questions: [
      say("Do you smile when somebody ___ a photo of you?", ["takes", "does", "has", "writes"]),
      say("Do you ever ___ a promise and then forget it?", ["make", "do", "have", "take"]),
      say("When did you last ___ a look at your phone?", ["have", "make", "do", "write"]),
      say("Do you ___ plans before you go on holiday?", ["make", "do", "have got", "write down"]),
      say("Do you often ___ bad dreams?", ["have", "make", "do", "take"]),
      say("Would you like to ___ a blog about food?", ["write", "have", "take", "do"]),
    ],
  },
  {
    title: "Three seasons",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Faisal, Marek and Gina talking about their favourite season. Choose the correct answer.",
    questions: [
      hearing(track("1.7"))("What is Faisal's favourite season?", ["Winter", "Summer", "Autumn", "Spring"]),
      hearing(track("1.7"))("What does Faisal love cooking on the beach?", ["Fish", "Chicken", "Vegetables", "Pizza"]),
      hearing(track("1.7"))("Why is autumn good for Marek's hobby?", ["The leaves are a beautiful golden colour.", "The days are very hot.", "There are no tourists.", "The evenings are long."]),
      hearing(track("1.7"))("Which sport does Marek like watching?", ["Ice hockey", "Football", "Skiing", "Basketball"]),
      hearing(track("1.7"))("Why does Gina have long summer holidays?", ["She's a teacher.", "She's a student.", "She works at home.", "She doesn't work."]),
      hearing(track("1.7"))("Where does Gina watch the New Year fireworks from?", ["Her apartment", "The beach", "A hotel", "A boat"]),
    ],
  },
  {
    title: "Likes and dislikes",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear nine sentences. Choose the missing words.",
    questions: [
      gaps(track("1.8"), [
        ["I'm not keen on ___ in the sea in the summer.", "swimming", "fishing", "sailing"],
        ["My favourite winter activity is ___.", "fishing", "walking", "cooking"],
        ["I really love catching fish in the ___.", "sea", "river", "lake"],
        ["I'm really interested in ___.", "photography", "geography", "history"],
        ["I'm really into watching ___.", "ice hockey", "football", "films"],
        ["I don't mind ___ weather.", "cold", "hot", "wet"],
        ["I prefer ___ weather to summer weather.", "spring", "autumn", "winter"],
        ["I quite like watching ___.", "storms", "birds", "sports"],
        ["I can't stand large ___.", "crowds", "dogs", "cities"],
      ]),
    ],
  },
  {
    title: "What does it mean?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the expressions to their meanings.",
    questions: pairs([
      ["I can't stand it.|I hate it.", "I'm really into it.|I like it a lot.", "I don't mind it.|It isn't a problem for me.", "I'm not keen on it.|I don't like it very much."],
      ["humid|warm, wet and uncomfortable", "damp|cold and a bit wet", "mild|not too cold", "showers|short periods of rain"],
    ]),
  },
  {
    title: "Weather words",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write one word from the lesson. The first letter is given.",
    questions: written([
      ["It's warm, dry and sunny — a very p___ evening for a walk.", "pleasant|leasant"],
      ["I can't sleep in this hot, h___ weather.", "humid|umid"],
      ["There was a loud t___ last night and the dog was scared.", "thunderstorm|hunderstorm"],
      ["The winter was m___ this year — we didn't have any snow.", "mild|ild"],
      ["There was no wind and the sea was c___.", "calm|alm"],
      ["Summer is my favourite s___.", "season|eason"],
    ]),
  },
  {
    title: "-ing or not?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I can't stand ___ early.", ["getting up", "get up", "to getting up", "got up"]),
      say("He's really interested ___ old cars.", ["in", "on", "at", "for"]),
      say("She isn't keen ___ cooking.", ["on", "in", "of", "at"]),
      say("I prefer tea ___ coffee.", ["to", "than", "from", "that"]),
      say("We don't mind ___ for you.", ["waiting", "wait", "waits", "waited"]),
      say("They're really into ___ photos.", ["taking", "take", "to take", "took"]),
      say("My favourite activity ___ fishing.", ["is", "are", "does", "has"]),
      say("I quite like ___ in the rain.", ["walking", "walk", "walked", "to walking"]),
    ],
  },
  {
    title: "The best time to visit",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the posts on a travel forum. True or false?",
    questions: [
      tf("Emma is planning a holiday with her husband.", true),
      tf("Jasur says that spring is cheap.", false, "Prices are high in April and May."),
      tf("He thinks July is a good month to visit.", false, "It can reach 40°C."),
      tf("October is mild and dry.", true),
      tf("There are big crowds in October.", false, "There aren't too many people."),
      tf("Emma will need a jacket in the evenings.", true),
    ],
  },
  {
    title: "and, but or so?",
    skill: "Writing",
    kind: "choice",
    instructions: "Choose the correct linker.",
    questions: [
      say("It rains every day, ___ it's never heavy rain.", ["but", "so", "and"]),
      say("The restaurants are great ___ they're not expensive.", ["and", "but", "so"]),
      say("It's very hot in August, ___ people go to the mountains.", ["so", "but", "and"]),
      say("The museum is excellent ___ it's free to enter.", ["and", "so", "but"]),
      say("All the children are on holiday, ___ the beaches get crowded.", ["so", "but", "and"]),
      say("The old town is beautiful, ___ it can be dangerous at night.", ["but", "so", "and"]),
      say("I don't like crowds, ___ I usually travel in autumn.", ["so", "but", "and"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I'm not keen *in swimming.", "keen on."),
      mistake("Can you *make a photo of us?", "take a photo."),
      mistake("I can't stand *wait for buses.", "can't stand + -ing: waiting."),
      mistake("She always *does plans for the weekend.", "make plans."),
      mistake("I prefer winter *than summer.", "prefer A to B."),
      mistake("He's really interested *on photography.", "interested in."),
      mistake("Let's *do a look at the map.", "have a look."),
      mistake("It was very cold, *but I wore a warm coat.", "Result → so."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I prefer spring weather to summer weather.",
      "The most popular time to visit is October.",
      "I really love catching fish in the sea.",
      "She is not keen on cold weather.",
      "The only problem is the crowds.",
      "Would you like to write a blog?",
    ]),
  },
  {
    title: "Talking about the weather",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What's the weather like today?", ["It's mild, but a bit cloudy.", "I like sunny weather.", "Yes, it is.", "It's my favourite season."]),
      say("Do you like winter?", ["I don't mind it, but I prefer summer.", "I don't mind it than summer.", "It's winter now.", "Yes, I'm like it."]),
      say("What are you really into at the moment?", ["I'm really into photography.", "I'm really in the museum.", "I can't stand it.", "At eight o'clock."]),
      say("When is the best time to visit your country?", ["In May — it's warm and everything is green.", "For two weeks.", "By plane.", "It's the best country."]),
      say("Let's go to the concert on Saturday!", ["Sorry, I can't stand large crowds.", "Sorry, I don't mind crowds.", "Yes, I hate music.", "No, I'm keen on it."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'm not keen on swimming in the sea.",
      "I'm really into watching ice hockey.",
      "I don't mind cold weather.",
      "I prefer spring weather to summer weather.",
      "I can't stand large crowds.",
      "Let's have a look at your photos.",
      "The only problem is the weather.",
    ]),
  },
];
