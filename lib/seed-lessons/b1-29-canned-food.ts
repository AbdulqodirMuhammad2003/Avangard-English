/**
 * B1, 29-dars — «Canned dreams». Idishlar va qadoqlar (a tin of, a jar of,
 * a carton of …), konserva tarixi, oziq-ovqat qayerda ishlab chiqariladi.
 * Grammatika: majhul nisbat — present va past simple passive.
 * Navigate B1, 10.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_29_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🥫", "can", "kæn|ken", "ot", "Metall banka (ichimlik)", "A metal container for drinks or food.", "Could I have a can of lemonade, please?", "Bitta banka limonad bera olasizmi?"),
      w("🍅", "tin", "tɪn|tin", "ot", "Konserva bankasi", "A closed metal container for food.", "I'm going to use a tin of tomatoes.", "Bir banka pomidor konservasini ishlataman."),
      w("🫙", "jar", "dʒɑː|jaa", "ot", "Shisha banka", "A glass container with a lid.", "Could you buy a jar of olives?", "Bir banka zaytun sotib ola olasanmi?"),
      w("🧃", "carton", "ˈkɑːtn|kaatn", "ot", "Karton quti (sut, sharbat)", "A cardboard container for milk or juice.", "There's a carton of apple juice in the fridge.", "Muzlatgichda bir quti olma sharbati bor."),
      w("🛍️", "packet", "ˈpækɪt|pekit", "ot", "Paket, pachka", "A small paper or plastic container.", "There's a packet of frozen peas in the freezer.", "Muzxonada bir paket muzlatilgan no'xat bor."),
      w("🍫", "box of chocolates", "ˌbɒks əv ˈtʃɒkləts|boks av choklats", "ot", "Bir quti shokolad", "Chocolates in a cardboard container.", "We bought them a box of chocolates.", "Ularga bir quti shokolad oldik."),
      w("🦷", "tube", "tjuːb|tyuub", "ot", "Tyubik", "A soft, long container that you press.", "Did you pack a tube of toothpaste?", "Bir tyubik tish pastasi oldingmi?"),
      w("🪥", "toothpaste", "ˈtuːθpeɪst|tuuspeyst", "ot", "Tish pastasi", "You use it to clean your teeth.", "We've run out of toothpaste.", "Tish pastamiz tugab qoldi."),
      w("💧", "sparkling water", "ˈspɑːklɪŋ ˌwɔːtə|spaakling woota", "ot", "Gazli suv", "Water with bubbles in it.", "Please can I have some sparkling water?", "Menga gazli suv bera olasizmi?"),
      w("🫒", "olive", "ˈɒlɪv|oliv", "ot", "Zaytun", "A small green or black fruit; we make oil from it.", "Olive oil is made in Italy and Spain.", "Zaytun yog'i Italiya va Ispaniyada ishlab chiqariladi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧊", "frozen", "ˈfrəʊzn|frouzn", "sifat", "Muzlatilgan", "Kept at a very low temperature.", "Frozen vegetables are cheap and healthy.", "Muzlatilgan sabzavotlar arzon va foydali."),
      w("🥗", "fresh", "freʃ|fresh", "sifat", "Yangi, barra", "Not old, frozen or in a tin.", "I buy fresh bread every morning.", "Har kuni ertalab yangi non olaman."),
      w("📦", "container", "kənˈteɪnə|kanteyna", "ot", "Idish", "Something you keep things in.", "This container is made from cardboard.", "Bu idish kartondan qilingan."),
      w("📰", "cardboard", "ˈkɑːdbɔːd|kaadbood", "ot", "Karton", "Thick, strong paper.", "We put all our old cardboard in this bin.", "Hamma eski kartonni shu qutiga tashlaymiz."),
      w("🔩", "metal", "ˈmetl|metl", "ot", "Metall", "A hard material like iron or gold.", "Cans are made of metal.", "Bankalar metalldan qilinadi."),
      w("🫗", "glass", "ɡlɑːs|glaas", "ot", "Shisha", "The hard, clear material in windows.", "Put glass in the green bin.", "Shishani yashil qutiga tashlang."),
      w("♻️", "plastic", "ˈplæstɪk|plestik", "ot", "Plastik", "A light material used for bottles and bags.", "Too much plastic ends up in the sea.", "Juda ko'p plastik dengizga tushadi."),
      w("🏭", "factory", "ˈfæktri|fektri", "ot", "Zavod, fabrika", "A building where things are made.", "The ingredients are taken to a factory.", "Masalliqlar zavodga olib boriladi."),
      w("⚙️", "produce", "prəˈdjuːs|pradyuus", "fe'l", "Ishlab chiqarmoq", "Make or grow something.", "Farmers here produce a lot of cotton.", "Bu yerda fermerlar ko'p paxta yetishtiradi."),
      w("💡", "invent", "ɪnˈvent|invent", "fe'l", "Ixtiro qilmoq", "Make something for the first time.", "Who was the first person to invent a telephone?", "Telefonni birinchi bo'lib kim ixtiro qilgan?"),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🕰️", "preserve", "prɪˈzɜːv|prizoov", "fe'l", "(Buzilishdan) saqlamoq", "Keep food in good condition for a long time.", "Salt helps to preserve meat.", "Tuz go'shtni saqlashga yordam beradi."),
      w("🪖", "soldier", "ˈsəʊldʒə|soulja", "ot", "Askar", "A person in an army.", "Every soldier got two cans of meat.", "Har bir askar ikki banka go'sht oldi."),
      w("🏆", "prize", "praɪz|prayz", "ot", "Mukofot", "What you win in a competition.", "The winner got a prize of 12,000 francs.", "G'olib 12 000 frank mukofot oldi."),
      w("🔓", "tin opener", "ˈtɪn ˌəʊpnə|tin oupna", "ot", "Konserva ochqich", "A tool for opening tins.", "I can't find the tin opener!", "Konserva ochqichni topolmayapman!"),
      w("🌾", "grow", "ɡrəʊ|grou", "fe'l", "Yetishtirmoq; o'smoq", "Put plants in the ground and look after them.", "We grow tomatoes in our garden.", "Bog'imizda pomidor yetishtiramiz."),
      w("🚚", "deliver", "dɪˈlɪvə|diliva", "fe'l", "Yetkazib bermoq", "Take something to a customer.", "Can you deliver the food before eight?", "Ovqatni sakkizgacha yetkazib bera olasizmi?"),
      w("🚛", "transport", "trænˈspɔːt|trenspoot", "fe'l", "Tashimoq", "Take things from one place to another.", "They transport the fruit in big lorries.", "Ular mevalarni katta yuk mashinalarida tashiydi."),
      w("🏷️", "label", "ˈleɪbl|leybl", "ot", "Yorliq", "A piece of paper on a product with information.", "Read the label before you buy it.", "Sotib olishdan oldin yorliqni o'qing."),
      w("🌽", "wheat", "wiːt|wiit", "ot", "Bug'doy", "The plant we use to make flour.", "The wheat comes from Kazakhstan.", "Bug'doy Qozog'istondan keladi."),
      w("🍝", "be made from", "bi ˈmeɪd frəm|bi meyd from", "ibora", "…dan tayyorlanmoq", "Used to say what something was before.", "Paper can be made from old clothes.", "Qog'oz eski kiyimlardan tayyorlanishi mumkin."),
    ],
  },
];

const TEA = `THE LIFE OF A TEA BAG
Millions of tea bags are used every day, but almost nobody knows that they were invented by accident.
In 1908 Thomas Sullivan, a tea seller in New York, wanted to save money. Tea was usually sent to customers in metal tins, but these were expensive. So he put small amounts of tea into little silk bags and posted them. The customers didn't understand. They thought the bag was part of the idea, so they put it straight into hot water!
Today things are different. Most tea is grown in China, India, Kenya and Sri Lanka. The leaves are picked by hand, usually early in the morning. They are dried, cut into tiny pieces and transported to factories all over the world. There, 2,000 paper bags are filled every minute by one machine.
In Uzbekistan, of course, tea bags aren't loved by everyone. «My grandfather says that real tea is made in a teapot,» laughs Madina, who owns a tea house in Fergana. «If I served him a tea bag, he wouldn't speak to me for a week!»`;
const read = reading(TEA);

const tf = trueFalse(`GUIDE TO THE SAMARKAND BREAD MUSEUM
This museum was opened in 2011 in an old bakery. More than 100 kinds of bread are shown here. Some of them are over sixty years old!
Samarkand bread is baked in a clay oven called a tandir. It is made from flour, water, salt and milk. It isn't cut with a knife: it's broken by hand.
Visitors are given a piece of warm bread at the end of the tour. Photos are allowed. Tours are given in Uzbek, Russian and English.`);

export const B1_29_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("It was made in China.", ["It was made in China.", "It is made in China.", "They were made in China.", "It wasn't made in China."]),
      listen("The bread is baked here.", ["The bread is baked here.", "The bread was baked here.", "The bread isn't baked here.", "They bake bread here."]),
      listen("When was it invented?", ["When was it invented?", "When is it invented?", "Where was it invented?", "Who invented it?"]),
      listen("They aren't sold in shops.", ["They aren't sold in shops.", "They are sold in shops.", "They weren't sold in shops.", "They aren't selling shops."]),
      listen("a jar of honey", ["a jar of honey", "a tin of honey", "a jug of honey", "a jar of money"]),
      listen("carton", ["carton", "cartoon", "curtain", "cotton"]),
      listen("produce", ["produce", "product", "prove", "process"]),
      listen("label", ["label", "table", "able", "level"]),
    ],
  },
  {
    title: "What's it in?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the containers to the things.",
    questions: pairs([
      ["a tube of|toothpaste", "a jar of|honey", "a carton of|milk", "a packet of|crisps"],
      ["a can of|cola", "a tin of|fish", "a bottle of|sparkling water", "a box of|chocolates"],
    ]),
  },
  {
    title: "Choose the word",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("Bottles can be made of glass or ___.", ["plastic", "wheat", "label", "paper"]),
      say("I need a tin ___ for these beans.", ["opener", "label", "prize", "jar"]),
      say("The food is made in a big ___ outside the city.", ["factory", "container", "carton", "soldier"]),
      say("Check the ___ to see how much sugar is in it.", ["label", "tube", "metal", "prize"]),
      say("We ___ apples and grapes in our garden.", ["grow", "invent", "deliver", "open"]),
      say("The shop will ___ the pizza to your home.", ["deliver", "produce", "preserve", "invent"]),
    ],
  },
  {
    title: "The story of cans",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a talk about keeping food fresh. Choose the correct answer.",
    questions: [
      hearing(track("10.4"))("What were the first food containers made from?", ["Animal skins and leaves", "Glass", "Wood and iron", "Paper"]),
      hearing(track("10.4"))("Who invented cans?", ["A French chef", "A soldier", "Napoleon", "A British doctor"]),
      hearing(track("10.4"))("Why were cans invented?", ["To keep food safe for soldiers", "To sell more food", "To save money", "To help farmers"]),
      hearing(track("10.4"))("What was the biggest problem with the first cans?", ["It was very hard to open them.", "The food tasted bad.", "They were too small.", "They were too cheap."]),
      hearing(track("10.4"))("When was the safe tin opener invented?", ["1925", "1810", "1800", "1952"]),
      hearing(track("10.4"))("How many cans are produced in the UK every year?", ["More than 18 billion", "About 18 million", "More than 80 billion", "3 billion"]),
    ],
  },
  {
    title: "Missing words",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("10.4"), [
        ["Water ___ in coconut shells and dried vegetable skins.", "was kept", "is kept", "was carried"],
        ["Metal containers – or cans – ___ in 1810.", "were invented", "are invented", "were opened"],
        ["That award was won ___ Appert.", "by", "from", "for"],
        ["Those first cans ___ iron, so they were incredibly heavy.", "were made of", "were filled with", "are made of"],
        ["At the beginning of the 1800s, cans were made ___.", "by hand", "by machine", "in factories"],
        ["Over 18 billion cans ___ every year in the UK alone.", "are produced", "were produced", "are opened"],
      ]),
    ],
  },
  {
    title: "Four passive sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear four sentences. Choose the missing words.",
    questions: [
      gaps(track("gr-10.2"), [
        ["The best pasta ___ in Italy.", "is produced", "was produced", "is prepared"],
        ["The vegetables ___ enough.", "aren't cooked", "are cooked", "weren't cooked"],
        ["The restaurant ___ an excellent review.", "was given", "is given", "gave"],
        ["The cars ___ in this country.", "weren't made", "aren't made", "were made"],
      ]),
    ],
  },
  {
    title: "The life of a tea bag",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("Why did Thomas Sullivan use small bags?", ["Tins cost too much.", "Customers asked for them.", "Tea tasted better.", "Tins were too heavy."]),
      read("What was the customers' mistake?", ["They put the bags into hot water.", "They threw the bags away.", "They opened the tins.", "They didn't pay."]),
      read("How are tea leaves picked?", ["By hand", "By machine", "At night", "By customers"]),
      read("What happens in the factories?", ["The bags are filled by a machine.", "The leaves are grown.", "The tea is picked.", "The bags are opened."]),
      read("What does Madina's grandfather think?", ["Tea must be made in a teapot.", "Tea bags are a good idea.", "Tea is bad for you.", "Silk bags are better."]),
    ],
  },
  {
    title: "A bread museum",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the guide. True or false?",
    questions: [
      tf("The museum is in a place where bread was baked.", true),
      tf("All the bread in the museum is fresh.", false, "Some of it is over sixty years old."),
      tf("Samarkand bread is cut with a special knife.", false, "It's broken by hand."),
      tf("Visitors can eat some bread after the tour.", true),
      tf("You can't take photos in the museum.", false, "Photos are allowed."),
    ],
  },
  {
    title: "Active or passive?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Rice ___ in hot, wet countries.", ["is grown", "grows by", "is growing by", "are grown"]),
      say("The first cans ___ by soldiers.", ["were used", "was used", "used", "are using"]),
      say("This cheese ___ from sheep's milk.", ["is made", "makes", "made", "is making"]),
      say("The pyramids ___ thousands of years ago.", ["were built", "built", "are built", "was built"]),
      say("My mother ___ plov every Thursday.", ["cooks", "is cooked", "was cooked", "cooked by"]),
      say("The letter was written ___ my grandfather.", ["by", "from", "with", "of"]),
      say("Breakfast ___ from 7 to 10.", ["is served", "serves", "are served", "is serve"]),
      say("Where ___ these phones made?", ["are", "is", "do", "did"]),
    ],
  },
  {
    title: "Write the passive",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the present or past passive.",
    questions: written([
      ["The wheat for this pasta ___ (grow) in Kazakhstan. (present)", "is grown|'s grown"],
      ["Coffee ___ (not / produce) in Uzbekistan. (present)", "isn't produced|is not produced"],
      ["The telephone ___ (invent) in 1876.", "was invented"],
      ["These bottles ___ (make) of glass. (present)", "are made"],
      ["The tomatoes ___ (deliver) yesterday morning.", "were delivered"],
      ["The bill ___ (pay) by my boss last night.", "was paid"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("This bread was *bake this morning.", "was + past participle: baked."),
      mistake("The cans *was made in a factory in France.", "The cans were."),
      mistake("The film was made *from a Finnish director.", "by + the person."),
      mistake("English is *spoke in many countries.", "Past participle: spoken."),
      mistake("How *does this sauce made?", "How is this sauce made?"),
      mistake("I bought a *tube of milk and two eggs.", "a carton / bottle of milk."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Bananas are not grown in Europe.",
      "When was the first car made?",
      "The soup was served with fresh bread.",
      "Cans were invented by a French chef.",
      "Where are these shoes made?",
      "Dinner is usually served at seven.",
    ]),
  },
  {
    title: "In the kitchen",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What do we need from the shop?", ["A carton of milk and a jar of honey.", "A tube of eggs.", "The shop is closed by.", "We need shopping."]),
      say("Where's this chocolate made?", ["In Belgium, I think.", "By bus.", "It makes in Belgium.", "It's made yesterday."]),
      say("Who was this building designed by?", ["By a young architect from Tashkent.", "It designed last year.", "In 1970.", "From glass."]),
      say("Is the bread fresh?", ["Yes, it was baked this morning.", "Yes, it bakes.", "No, it's bread.", "It's by the baker."]),
      say("Which bin is this bottle for?", ["The green one. It's made of glass.", "It's drunk.", "The bottle is bin.", "Put it in the fridge."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Where was it made?",
      "The first cans were used by soldiers.",
      "The best pasta is produced in Italy.",
      "Can I have a bottle of sparkling water?",
      "It's made from fresh tomatoes.",
      "It wasn't invented until 1925.",
    ]),
  },
];
