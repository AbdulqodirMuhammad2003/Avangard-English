/**
 * EF-ELE (English File Elementary), 7-dars — «Britain: the good and the bad».
 * Kundalik fe'l birikmalari (cook dinner, watch TV, wear glasses …),
 * Britaniya haqida fikrlar, because.
 * Grammatika: Present Simple (+) va (-), he / she / it da -s, don't / doesn't.
 * English File 4th ed. Elementary, 3A asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
  hearing,
  listen,
  mistake,
  phrases,
  reading,
  say,
  sentences,
  trueFalse,
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:englishfile-ele/audio/${n}.mp3`;

export const EF_ELE_07_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🍳", "cook dinner", "ˌkʊk ˈdɪnə|kuk dina", "ibora", "Kechki ovqat tayyorlamoq", "Make the evening meal.", "I cook dinner for my family every day.", "Har kuni oilam uchun kechki ovqat tayyorlayman."),
      w("🧹", "do housework", "ˌduː ˈhaʊswɜːk|duu hauswook", "ibora", "Uy ishlarini qilmoq", "Clean and tidy the house.", "I don't like to do housework.", "Uy ishlarini qilishni yoqtirmayman."),
      w("📝", "do homework", "ˌduː ˈhəʊmwɜːk|duu houmwook", "ibora", "Uy vazifasini bajarmoq", "Do the work your teacher gives you for home.", "I do homework every evening.", "Har oqshom uy vazifasini bajaraman."),
      w("🏃", "do exercise", "ˌduː ˈeksəsaɪz|duu eksasayz", "ibora", "Jismoniy mashq qilmoq", "Do sport or move your body.", "I don't do exercise at the weekend.", "Dam olish kunlari jismoniy mashq qilmayman."),
      w("💧", "drink mineral water", "ˌdrɪŋk ˈmɪnərəl ˌwɔːtə|drink mineral woota", "ibora", "Mineral suv ichmoq", "Drink water from a bottle.", "I drink mineral water with my lunch.", "Tushlikda mineral suv ichaman."),
      w("🚗", "drive a car", "ˌdraɪv ə ˈkɑː|drayv a kaa", "ibora", "Mashina haydamoq", "Make a car move.", "My sister doesn't drive a car.", "Opam mashina haydamaydi."),
      w("🥦", "eat vegetables", "ˌiːt ˈvedʒtəblz|iit vejtablz", "ibora", "Sabzavot yemoq", "Have food like carrots and tomatoes.", "Children don't like to eat vegetables.", "Bolalar sabzavot yeyishni yoqtirmaydi."),
      w("🎬", "go to the cinema", "ˌɡəʊ tə ðə ˈsɪnəmə|gou ta za sinama", "ibora", "Kinoga bormoq", "Go and see a film.", "We go to the cinema on Saturdays.", "Shanba kunlari kinoga boramiz."),
      w("🌷", "have a garden", "ˌhæv ə ˈɡɑːdn|hev a gaadn", "ibora", "Bog'i bo'lmoq", "Own a green place with flowers near your house.", "I have a garden with flowers and vegetables.", "Mening gullar va sabzavotlar o'sadigan bog'im bor."),
      w("🐶", "like animals", "ˌlaɪk ˈænɪmlz|layk enimlz", "ibora", "Hayvonlarni yoqtirmoq", "Be happy with cats, dogs, etc.", "My children like animals.", "Bolalarim hayvonlarni yoqtiradi."),
      w("🎵", "listen to music", "ˌlɪsn tə ˈmjuːzɪk|lisn ta myuuzik", "ibora", "Musiqa tinglamoq", "Hear songs.", "I listen to music in the car.", "Mashinada musiqa tinglayman."),
      w("🏢", "live in a flat", "ˌlɪv ɪn ə ˈflæt|liv in a flet", "ibora", "Kvartirada yashamoq", "Have a home in a big building.", "I live in a flat. She lives in a house.", "Men kvartirada yashayman. U esa uyda yashaydi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("📱", "need a new phone", "ˌniːd ə ˌnjuː ˈfəʊn|niid a nyuu foun", "ibora", "Yangi telefon kerak bo'lmoq", "Must get another phone.", "My phone is very old. I need a new phone.", "Telefonim juda eski. Menga yangi telefon kerak."),
      w("🎸", "play the guitar", "ˌpleɪ ðə ɡɪˈtɑː|pley za gitaa", "ibora", "Gitara chalmoq", "Make music with a guitar.", "I play the guitar in a band.", "Men guruhda gitara chalaman."),
      w("🎾", "play tennis", "ˌpleɪ ˈtenɪs|pley tenis", "ibora", "Tennis o'ynamoq", "Do the sport with a racket and a ball.", "I play tennis. I don't wear glasses.", "Men tennis o'ynayman. Ko'zoynak taqmayman."),
      w("📖", "read a book", "ˌriːd ə ˈbʊk|riid a buk", "ibora", "Kitob o'qimoq", "Look at and understand the words in a book.", "I read a book in bed every night.", "Har kecha yotib kitob o'qiyman."),
      w("🙏", "say sorry", "ˌseɪ ˈsɒri|sey sori", "ibora", "Kechirim so'ramoq", "Tell someone you feel bad about something.", "Please say sorry to your sister.", "Iltimos, singlingdan kechirim so'ra."),
      w("🇩🇪", "speak German", "ˌspiːk ˈdʒɜːmən|spiik jooman", "ibora", "Nemischa gapirmoq", "Use the German language.", "My parents speak German at home.", "Ota-onam uyda nemischa gapiradi."),
      w("📜", "study history", "ˌstʌdi ˈhɪstri|stadi histri", "ibora", "Tarix o'qimoq", "Learn about the past at school or university.", "I study history at university.", "Universitetda tarix o'qiyman."),
      w("☂️", "take an umbrella", "ˌteɪk ən ʌmˈbrelə|teyk an ambrela", "ibora", "Soyabon olmoq", "Carry an umbrella with you.", "In Britain I always take an umbrella.", "Britaniyada doim soyabon olaman."),
      w("☕", "want a coffee", "ˌwɒnt ə ˈkɒfi|wont a kofi", "ibora", "Qahva xohlamoq", "Would like to have a coffee.", "I'm tired. I want a coffee.", "Charchadim. Qahva ichgim keldi."),
      w("📺", "watch TV", "ˌwɒtʃ tiː ˈviː|woch tii vii", "ibora", "Televizor ko'rmoq", "Look at programmes on television.", "I watch TV in the evening.", "Kechqurun televizor ko'raman."),
      w("👓", "wear glasses", "ˌweə ˈɡlɑːsɪz|wea glaasiz", "ibora", "Ko'zoynak taqmoq", "Have glasses on your face.", "Eva doesn't wear glasses.", "Eva ko'zoynak taqmaydi."),
      w("🏢", "work in an office", "ˌwɜːk ɪn ən ˈɒfɪs|wook in an ofis", "ibora", "Ofisda ishlamoq", "Have a job at a desk in a company.", "My parents work in an office.", "Ota-onam ofisda ishlaydi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌦️", "weather", "ˈweðə|weza", "ot", "Ob-havo", "How hot, cold, rainy or sunny it is.", "I don't like the weather. It rains a lot.", "Ob-havo yoqmaydi. Ko'p yomg'ir yog'adi."),
      w("🌧️", "rain", "reɪn|reyn", "fe'l", "Yomg'ir yog'moq", "Water falls from the sky.", "It rains, but it doesn't rain every day.", "Yomg'ir yog'adi, lekin har kuni emas."),
      w("🕊️", "freedom", "ˈfriːdəm|friidam", "ot", "Erkinlik", "Being able to do what you want.", "In the UK women have a lot of freedom.", "Buyuk Britaniyada ayollar juda erkin."),
      w("🍺", "pub", "pʌb|pab", "ot", "Pab (ingliz qahvaxonasi)", "A British place to drink and eat.", "Everybody says British food is awful, but I love it, especially in a pub.", "Hamma Britaniya taomini yomon deydi, lekin men uni yaxshi ko'raman, ayniqsa pabda."),
      w("🌍", "foreigner", "ˈfɒrənə|forana", "ot", "Chet ellik", "A person from a different country.", "I'm a foreigner here, but I love Britain.", "Men bu yerda chet ellikman, lekin Britaniyani yaxshi ko'raman."),
      w("😃", "friendly", "ˈfrendli|frendli", "sifat", "Do'stona, samimiy", "Kind and nice to other people.", "The British are friendly.", "Britaniyaliklar samimiy."),
      w("👥", "everybody", "ˈevribɒdi|evribodi", "olmosh", "Hamma (odamlar)", "All people.", "Everybody says that British food is awful.", "Hamma Britaniya taomi yomon deydi."),
      w("📦", "everything", "ˈevriθɪŋ|evrising", "olmosh", "Hamma narsa", "All things.", "Here I do everything.", "Bu yerda hamma narsani o'zim qilaman."),
      w("⭐", "favourite", "ˈfeɪvərɪt|feyvarit", "sifat", "Eng sevimli", "The one you like best.", "My favourite thing about Britain is the Scotch eggs.", "Britaniyadagi eng sevimli narsam — shotlandcha tuxum."),
      w("💬", "because", "bɪˈkɒz|bikoz", "bog'lovchi", "Chunki", "A word to give a reason; answers Why?", "I don't like the weather because it rains a lot.", "Ob-havo yoqmaydi, chunki ko'p yomg'ir yog'adi."),
      w("🔄", "change", "tʃeɪndʒ|cheynj", "fe'l", "O'zgarmoq", "Become different.", "In Britain the weather can change in a minute.", "Britaniyada ob-havo bir daqiqada o'zgarishi mumkin."),
      w("⏹️", "finish", "ˈfɪnɪʃ|finish", "fe'l", "Tugatmoq, tugamoq", "Come to the end.", "I finish work at six o'clock.", "Ishni soat oltida tugataman."),
    ],
  },
];

const FOREIGNERS = `WHAT FOREIGNERS WHO LIVE IN BRITAIN THINK
Erdal (Turkey) has a café in Cardiff: "In Turkey people work very hard. British people don't work like that. They only want to finish and go home."
Khalal (Iraq) lives in Newcastle: "I don't like the weather. It changes all the time. And I don't like the food — potatoes, potatoes, potatoes!"
Camille (France) lives in Liverpool: "British people are friendly. People in the street call me 'love' and 'darling'. It makes me happy."
Shurooq (Oman) lives in Manchester: "Women here have a lot of freedom. In my country my brother does everything for me. Here I do everything. And I like the weather — I love days when it rains!"
Michelle (Canada) lives in London: "My favourite thing is Scotch eggs. Everybody says British food is awful, but I love it, especially in pubs."
Lian (China) lives in Manchester: "I love the culture, the art and the history. The only things I don't like are the weather and the food. I really don't like fish and chips."`;
const read = reading(FOREIGNERS);
const tf = trueFalse(FOREIGNERS);

export const EF_ELE_07_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("It rains a lot here.", ["It rains a lot here.", "It rain a lot here.", "It rains a lot there.", "It's raining a lot here."]),
      listen("It doesn't rain every day.", ["It doesn't rain every day.", "It don't rain every day.", "It doesn't rains every day.", "It didn't rain every day."]),
      listen("She speaks Arabic.", ["She speaks Arabic.", "She speak Arabic.", "He speaks Arabic.", "She speaks Arabian."]),
      listen("He watches American programmes.", ["He watches American programmes.", "He watch American programmes.", "We watch American programmes.", "He watches American problems."]),
      listen("I don't have communication problems.", ["I don't have communication problems.", "I have communication problems.", "I doesn't have communication problems.", "I don't have conversation problems."]),
      listen("My boyfriend cooks fantastic curries.", ["My boyfriend cooks fantastic curries.", "My boyfriend cook fantastic curries.", "My boyfriend cooks fantastic carrots.", "My brother cooks fantastic curries."]),
      listen("The bar closes at eleven.", ["The bar closes at eleven.", "The bar close at eleven.", "The bar closes at seven.", "The bars close at eleven."]),
    ],
  },
  {
    title: "Verb phrases",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the verb phrases. Choose the missing verb.",
    questions: [
      gaps(track("3.2"), [
        ["___ a coffee", "want", "drink", "have"],
        ["___ in an office", "work", "live", "study"],
        ["___ a garden", "have", "do", "like"],
        ["___ history", "study", "speak", "read"],
        ["___ German", "speak", "say", "study"],
        ["___ in a flat", "live", "work", "go"],
        ["___ a book", "read", "say", "watch"],
        ["___ animals", "like", "have", "eat"],
        ["___ to the cinema", "go", "listen", "drive"],
        ["___ TV", "watch", "look", "see"],
        ["___ to music", "listen", "go", "hear"],
        ["___ tennis", "play", "do", "go"],
        ["___ an umbrella", "take", "wear", "need"],
        ["___ housework", "do", "make", "work"],
        ["___ the guitar", "play", "listen", "do"],
        ["___ sorry", "say", "speak", "tell"],
        ["___ mineral water", "drink", "eat", "want"],
        ["___ vegetables", "eat", "cook", "drink"],
        ["___ dinner", "cook", "eat", "make"],
        ["___ exercise", "do", "play", "make"],
        ["___ glasses", "wear", "take", "have"],
        ["___ a new phone", "need", "want", "take"],
        ["___ a car", "drive", "go", "play"],
        ["___ homework", "do", "make", "study"],
      ]),
    ],
  },
  {
    title: "What the British like about Britain",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Carola is a journalist. Listen to what she likes about Britain. Answer the questions.",
    questions: [
      hearing(track("3.4"))("What does Carola say about people from all over the world in the UK?", ["They live together happily.", "They don't speak English.", "They live in London.", "They don't like the food."]),
      hearing(track("3.4"))("Why does Carola like the English language?", ["English is international.", "It's very easy.", "It's beautiful.", "Her boyfriend speaks it."]),
      hearing(track("3.4"))("What does she have in her small garden?", ["Flowers and vegetables", "Trees and animals", "A table and chairs", "Flowers and a cat"]),
      hearing(track("3.4"))("When does she listen to the radio?", ["In the morning", "In the evening", "At night", "At work"]),
      hearing(track("3.4"))("What does she say about the weather?", ["It's cold, but not very cold. It rains, but not every day.", "It's very cold and it rains every day.", "It's always hot.", "It changes all the time."]),
      hearing(track("3.4"))("Who cooks fantastic curries?", ["Her boyfriend", "Her mother", "Carola", "Her friend"]),
    ],
  },
  {
    title: "Sounds and sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to the sentences. Choose the missing verb.",
    questions: [
      gaps(track("3.6"), [
        ["She ___ Arabic.", "speaks", "speak", "speaking"],
        ["He ___ a lot of coffee.", "drinks", "drink", "drinking"],
        ["She ___ every day.", "cooks", "cook", "cooking"],
        ["It ___ a lot.", "rains", "rain", "raining"],
        ["He ___ a cat.", "has", "have", "haves"],
        ["She ___ exercise.", "does", "do", "dos"],
        ["He ___ out on Friday night.", "goes", "go", "gos"],
        ["He ___ American programmes.", "watches", "watch", "watchs"],
        ["The film ___ in a minute.", "finishes", "finish", "finishs"],
        ["The bar ___ at eleven.", "closes", "close", "closs"],
      ]),
    ],
  },
  {
    title: "Foreigners in Britain",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct name.",
    questions: [
      read("Who likes the weather?", ["Shurooq", "Khalal", "Lian", "Erdal"]),
      read("Who has a café?", ["Erdal", "Camille", "Michelle", "Lian"]),
      read("Who loves British food?", ["Michelle", "Lian", "Khalal", "Camille"]),
      read("Who thinks British people are friendly?", ["Camille", "Erdal", "Khalal", "Michelle"]),
      read("Who doesn't think British people work hard?", ["Erdal", "Shurooq", "Michelle", "Camille"]),
      read("Who doesn't like fish and chips?", ["Lian", "Michelle", "Camille", "Shurooq"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Khalal doesn't like the food.", true),
      tf("Shurooq's brother does everything for her in Britain.", false, "In her country her brother does everything. In Britain she does everything."),
      tf("Michelle loves Scotch eggs.", true),
      tf("Lian likes the weather in Britain.", false, "The weather and the food are the only things she doesn't like."),
      tf("People in the street call Camille 'love'.", true),
    ],
  },
  {
    title: "he / she / it + -s",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct form.",
    questions: [
      say("I live in a flat. My brother ___ in a house.", ["lives", "live", "living", "is live"]),
      say("We ___ English at school.", ["study", "studies", "studys", "are study"]),
      say("My sister ___ history at university.", ["studies", "studys", "study", "studyes"]),
      say("He ___ the guitar very well.", ["plays", "play", "plaies", "is play"]),
      say("She ___ exercise every morning.", ["does", "do", "dos", "doing"]),
      say("My father ___ a garden.", ["has", "have", "haves", "is have"]),
      say("They ___ mineral water.", ["drink", "drinks", "drinking", "are drink"]),
      say("It ___ a lot in Manchester.", ["rains", "rain", "is rain", "raining"]),
      say("The film ___ at ten.", ["finishes", "finishs", "finish", "is finish"]),
    ],
  },
  {
    title: "don't or doesn't?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose don't or doesn't.",
    questions: [
      say("I ___ wear glasses.", ["don't", "doesn't"]),
      say("Eva ___ wear glasses.", ["doesn't", "don't"]),
      say("It ___ rain every day.", ["doesn't", "don't"]),
      say("We ___ like the weather.", ["don't", "doesn't"]),
      say("British people ___ work like that.", ["don't", "doesn't"]),
      say("My boyfriend ___ do housework.", ["doesn't", "don't"]),
      say("You ___ have communication problems.", ["don't", "doesn't"]),
      say("Lian ___ like fish and chips.", ["doesn't", "don't"]),
    ],
  },
  {
    title: "Make it negative",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the negative.",
    questions: written([
      ["I have a car. → I ___ a car.", "don't have"],
      ["She speaks German. → She ___ German.", "doesn't speak"],
      ["It rains a lot. → It ___ a lot.", "doesn't rain"],
      ["They watch TV. → They ___ TV.", "don't watch"],
      ["He goes out on Friday. → He ___ out on Friday.", "doesn't go"],
      ["My mother cooks dinner. → My mother ___ dinner.", "doesn't cook"],
      ["We live in a flat. → We ___ in a flat.", "don't live"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She *speak Arabic.", "he / she / it + -s: She speaks Arabic."),
      mistake("He doesn't *likes animals.", "After doesn't use the base form: like."),
      mistake("It *don't rain every day.", "it → doesn't."),
      mistake("My sister *studys history.", "Consonant + y → -ies: studies."),
      mistake("He *haves a cat.", "have → has with he / she / it."),
      mistake("I *doesn't wear glasses.", "I → don't."),
      mistake("She *gos out on Friday.", "go → goes."),
      mistake("We *are live in Manchester.", "Present simple — no be: We live in Manchester."),
    ],
  },
  {
    title: "Why? Because…",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the best reason.",
    questions: [
      say("I don't like the weather because ___.", ["it rains a lot", "it's very good", "I like sun", "it's friendly"]),
      say("Camille likes Britain because ___.", ["people are friendly", "the food is awful", "it rains a lot", "she has a café"]),
      say("Khalal doesn't like the food because ___.", ["it's potatoes, potatoes, potatoes", "it's fantastic", "he loves curries", "it's cheap"]),
      say("I always take an umbrella because ___.", ["it rains a lot", "it's hot", "I like the sun", "I'm hungry"]),
      say("She speaks German because ___.", ["her mother is from Berlin", "she lives in Spain", "she likes animals", "she drives a car"]),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "It rains, but it doesn't rain every day.",
      "My boyfriend cooks fantastic curries.",
      "I listen to the radio in the morning.",
      "She doesn't wear glasses.",
      "I don't like the weather because it rains a lot.",
      "Everybody says British food is awful.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with -s and -es.",
    questions: phrases([
      "She speaks Arabic.",
      "He has a cat.",
      "He watches American programmes.",
      "The bar closes at eleven.",
      "I play tennis. I don't wear glasses.",
      "My favourite thing about my country is the food.",
      "It rains a lot here.",
    ]),
  },
];
