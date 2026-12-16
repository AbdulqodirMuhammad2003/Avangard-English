/**
 * B1, 30-dars — «Food waste and restaurants». Matndagi ishora so'zlar (this,
 * these, the one, so), ko'p ma'noli so'zlar (left, mark, charge, past …),
 * restorandagi muammolar, restoranga sharh yozish va apostrof.
 * Navigate B1, 10.3–10.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, trueFalse, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_30_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🗑️", "waste", "weɪst|weyst", "fe'l", "Isrof qilmoq", "Use more than you need or throw away useful things.", "We waste too much food.", "Biz juda ko'p ovqatni isrof qilamiz."),
      w("🚮", "throw away", "ˌθrəʊ əˈweɪ|srou awey", "fe'l", "Tashlab yubormoq", "Put something in the bin.", "Don't throw away old bread!", "Eski nonni tashlab yubormang!"),
      w("💸", "wasteful", "ˈweɪstfl|weystfl", "sifat", "Isrofgar", "Using more than is necessary.", "In the past, people were not as wasteful as they are today.", "O'tmishda odamlar hozirgidek isrofgar emas edi."),
      w("🛒", "consumer", "kənˈsjuːmə|kansyuuma", "ot", "Iste'molchi", "A person who buys or uses things.", "Every consumer wants low prices.", "Har bir iste'molchi arzon narx istaydi."),
      w("😱", "shocking", "ˈʃɒkɪŋ|shoking", "sifat", "Dahshatli, hayratlanarli", "Very surprising in a bad way.", "One third of food is wasted. It's shocking!", "Ovqatning uchdan biri isrof bo'ladi. Bu dahshat!"),
      w("🔢", "figure", "ˈfɪɡə|figa", "ot", "Raqam; gavda", "A number; the shape of a person.", "That figure can't be right: it's too high.", "Bu raqam to'g'ri bo'lishi mumkin emas: juda katta."),
      w("⬅️", "left", "left|left", "sifat", "Qolgan; chap", "Still there; the opposite of right.", "There are only two apples left.", "Faqat ikkita olma qoldi."),
      w("✔️", "mark", "mɑːk|maak", "ot", "Dog'; baho", "A spot on something; a score in a test.", "What mark did you get in the test?", "Testdan necha baho olding?"),
      w("🙂", "pretty", "ˈprɪti|priti", "ravish", "Ancha, birmuncha", "Quite; also «nice to look at».", "This restaurant is pretty expensive.", "Bu restoran ancha qimmat."),
      w("🤨", "funny", "ˈfʌni|fani", "sifat", "G'alati; kulgili", "Strange; also «making you laugh».", "This fish smells funny.", "Bu baliqdan g'alati hid kelyapti."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("💳", "charge", "tʃɑːdʒ|chaaj", "fe'l", "Haq olmoq; quvvatlamoq", "Ask someone to pay; put electricity in a battery.", "How much do they charge for delivery?", "Yetkazib berish uchun qancha olishadi?"),
      w("🧾", "bill", "bɪl|bil", "ot", "Hisob (restoranda)", "A paper that shows how much you must pay.", "Could we have the bill, please?", "Hisobni keltirsangiz."),
      w("❌", "mistake", "mɪˈsteɪk|misteyk", "ot", "Xato", "Something that is wrong.", "There seems to be a mistake in the bill.", "Hisobda xato borga o'xshaydi."),
      w("💦", "spill", "spɪl|spil", "fe'l", "To'kib yubormoq", "Let a liquid fall by accident.", "Be careful! Don't spill your coffee.", "Ehtiyot bo'l! Qahvangni to'kib yuborma."),
      w("🧽", "cloth", "klɒθ|klos", "ot", "Latta", "Something you use to clean a table.", "Could you possibly bring me a cloth?", "Menga latta olib kela olasizmi?"),
      w("🙇", "apologize", "əˈpɒlədʒaɪz|apolajayz", "fe'l", "Uzr so'ramoq", "Say that you're sorry.", "I do apologize. I'll get you a clean glass.", "Uzr so'rayman. Toza stakan olib kelaman."),
      w("👉", "fault", "fɔːlt|foolt", "ot", "Ayb", "If it's your fault, you made the problem.", "Don't worry. It's not your fault.", "Xavotir olmang. Bu sizning aybingiz emas."),
      w("😕", "I'm afraid", "ˌaɪm əˈfreɪd|aym afreyd", "ibora", "Afsuski (muloyim)", "A polite way to give bad news.", "I'm afraid I can't eat this fish.", "Afsuski, bu baliqni yeya olmayman."),
      w("🏧", "cash machine", "ˈkæʃ məˌʃiːn|kesh mashiin", "ot", "Bankomat", "A machine that gives you money.", "Is there a cash machine near here?", "Shu yaqinda bankomat bormi?"),
      w("🥡", "doggy bag", "ˈdɒɡi bæɡ|dogi beg", "ot", "Ortgan ovqat uchun paket", "A bag for the food you can't finish in a restaurant.", "Ask the waiter for a doggy bag.", "Ofitsiantdan qolgan ovqat uchun paket so'rang."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("📍", "location", "ləʊˈkeɪʃn|loukeyshn", "ot", "Joylashuv", "The place where something is.", "The location is perfect: right in the centre.", "Joylashuvi zo'r: markazning o'zida."),
      w("🕯️", "atmosphere", "ˈætməsfɪə|etmasfia", "ot", "Muhit, kayfiyat", "The feeling in a place.", "The atmosphere was warm and friendly.", "Muhit iliq va do'stona edi."),
      w("🛎️", "service", "ˈsɜːvɪs|soovis", "ot", "Xizmat ko'rsatish", "How the staff help customers.", "The food was good, but the service was slow.", "Ovqat yaxshi edi, lekin xizmat sust edi."),
      w("💰", "good value", "ˌɡʊd ˈvæljuː|gud velyuu", "ibora", "Narxiga arziydigan", "Worth the money that you pay.", "The set lunch is really good value.", "Kompleks tushlik narxiga juda arziydi."),
      w("🥄", "portion", "ˈpɔːʃn|pooshn", "ot", "Porsiya", "The amount of food for one person.", "I'd like a small portion, please.", "Menga kichik porsiya bering."),
      w("😞", "disappointing", "ˌdɪsəˈpɔɪntɪŋ|disapoynting", "sifat", "Hafsalani pir qiladigan", "Not as good as you hoped.", "The dessert was very disappointing.", "Desert hafsalamizni pir qildi."),
      w("🎉", "lively", "ˈlaɪvli|layvli", "sifat", "Gavjum, jonli", "Full of people and energy.", "It's a lively café with live music.", "Bu jonli musiqali gavjum kafe."),
      w("😠", "rude", "ruːd|ruud", "sifat", "Qo'pol", "Not polite.", "The waiter was rude to us.", "Ofitsiant bizga qo'pollik qildi."),
      w("🏷️", "reasonable", "ˈriːznəbl|riiznabl", "sifat", "Arzon, maqbul (narx)", "Not too expensive.", "The prices are pretty reasonable.", "Narxlar ancha maqbul."),
      w("🍲", "main course", "ˌmeɪn ˈkɔːs|meyn koos", "ot", "Asosiy taom", "The biggest part of a meal.", "I had lamb for my main course.", "Asosiy taomga qo'y go'shti yedim."),
    ],
  },
];

const REVIEWS = `TERRACE CAFÉ – REVIEWS

Malika ★★★★★
My sister's friends told us about this place and we weren't disappointed. The location isn't great, because it's a long way from the metro, but the views are wonderful. The waiters were friendly and the portions were huge. I couldn't finish mine, so I asked for a doggy bag. The prices are reasonable too. I'll definitely be back.

Rustam ★★
Everyone loves this café, so maybe we went on a bad night. It was very noisy and we waited an hour for our main course. When it came, mine was cold. The waiter apologized and brought me another one, but by then my friends had finished theirs! There was also a mistake in the bill: they charged us for three desserts and we only ordered two. The food itself is tasty, but the service needs to improve.`;
const read = reading(REVIEWS);

const WASTE = `LEFTOVER BREAD
In many Uzbek homes, bread is never thrown away. This is not just because of the price: it's a sign of respect. Old bread is often dried, and the dry pieces are put in hot soup. These become soft again in a minute. Some families give old bread to farmers, and so do a few bakeries in Tashkent.
Supermarkets have a bigger problem. At nine in the evening there may be two hundred loaves left. One shop has found a clever answer. After eight o'clock, it sells the day's bread at half price. The shop started doing this last year, and now almost nothing goes in the bin.`;
const ref = reading(WASTE);
const tf = trueFalse(WASTE);

export const B1_30_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("It's not your fault.", ["It's not your fault.", "It's not your food.", "Is it your fault?", "It was your fault."]),
      listen("Would you mind waiting?", ["Would you mind waiting?", "Would you like waiting?", "Do you mind waiting?", "Would you mind the waiter?"]),
      listen("There seems to be a mistake.", ["There seems to be a mistake.", "There was a mistake.", "There seemed to be a mistake.", "These seem to be mistakes."]),
      listen("You've charged us for two coffees.", ["You've charged us for two coffees.", "You charge us for two coffees.", "You've changed two coffees.", "You've charged us for tea and coffee."]),
      listen("I'm terribly sorry.", ["I'm terribly sorry.", "It's a terrible story.", "I'm very sorry.", "I was terribly sorry."]),
      listen("The waiters were friendly.", ["The waiters were friendly.", "The waiter was friendly.", "The waiters weren't friendly.", "The waiters are friendly."]),
      listen("waste", ["waste", "west", "taste", "wait"]),
      listen("bill", ["bill", "bell", "pill", "ball"]),
    ],
  },
  {
    title: "At the restaurant",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the descriptions.",
    questions: pairs([
      ["location|It's in the city centre.", "atmosphere|It's quiet and relaxed.", "service|The staff are very helpful.", "good value|You get a lot for your money."],
      ["apologize|say sorry", "spill|drop a liquid", "charge|ask for money", "throw away|put in the bin"],
    ]),
  },
  {
    title: "Which meaning?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "What does the word in «…» mean here?",
    questions: [
      say("There's no milk «left».", ["still there", "not right", "went away", "forgotten"]),
      say("It's «pretty» cold today.", ["quite", "beautiful", "not", "nice"]),
      say("My phone is dead. I need to «charge» it.", ["put electricity in it", "ask for money", "buy it", "repair it"]),
      say("This soup tastes «funny».", ["strange", "making you laugh", "delicious", "hot"]),
      say("She got the best «mark» in the class.", ["score", "spot", "seat", "pen"]),
      say("It's a long «way» from here to the beach.", ["distance", "method", "street", "time"]),
      say("The water was so «clear» that we could see the fish.", ["easy to see through", "obvious", "cold", "clean your room"]),
      say("Is the museum «free» on Sundays?", ["without paying", "not busy", "closed", "open"]),
    ],
  },
  {
    title: "Why do we waste food?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the radio report. Choose the correct answer.",
    questions: [
      hearing(track("10.5"))("How much of the world's food is thrown away?", ["One third", "A half", "A quarter", "Two thirds"]),
      hearing(track("10.5"))("Where does half of the UK's wasted food come from?", ["People's homes", "Restaurants", "Supermarkets", "Farms"]),
      hearing(track("10.5"))("Why do people leave food at the back of the fridge?", ["They buy too much and have no time to cook.", "They don't like it.", "The fridge is too big.", "They are on a diet."]),
      hearing(track("10.5"))("What is «the sad thing»?", ["People throw away food that is safe.", "Food is very expensive.", "Food makes many people ill.", "People don't like cooking."]),
      hearing(track("10.5"))("Which food is wasted a lot?", ["Salad and fresh vegetables", "Meat and fish", "Rice and pasta", "Cheese and eggs"]),
    ],
  },
  {
    title: "Five problems",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to five conversations in a restaurant. Choose the correct answer.",
    questions: [
      hearing(track("10.6"))("What has the first customer done?", ["Spilt some juice", "Broken a glass", "Lost a bag", "Ordered the wrong drink"]),
      hearing(track("10.6"))("What's wrong with the bill in conversation 2?", ["There's one coffee too many.", "It isn't their bill.", "The coffee is too expensive.", "There's no coffee on it."]),
      hearing(track("10.6"))("What's the problem with the glass?", ["It's dirty.", "It's broken.", "It's too small.", "It's empty."]),
      hearing(track("10.6"))("Why can't the fourth customer pay?", ["The restaurant only takes cash.", "The card is at home.", "The bill is wrong.", "The cash machine is broken."]),
      hearing(track("10.6"))("What does the last customer want?", ["A different dish", "Another fish", "The money back", "To see the chef"]),
    ],
  },
  {
    title: "Useful phrases",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("10.6"), [
        ["___ bring me a cloth?", "Could you possibly", "Would you mind", "Can you please"],
        ["Oh no, don't worry. It's not ___.", "your fault", "a problem", "important"],
        ["There ___ a mistake in the bill.", "seems to be", "must be", "is always"],
        ["You've ___ two coffees and we only ordered one.", "charged us for", "brought us", "asked us for"],
        ["I ___. I'll get you a clean one.", "do apologize", "am so sorry", "must apologize"],
        ["Would you mind ___ while I go and get some money out?", "waiting", "to wait", "staying"],
        ["___ I can't eat this fish.", "I'm afraid", "I'm sorry", "I'm sure"],
        ["I'd like to ___, please.", "order something else", "see the menu", "have another one"],
      ]),
    ],
  },
  {
    title: "Two favourite snacks",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen to two people talking about a snack. Choose the missing words.",
    questions: [
      gaps(track("10.8"), [
        ["They're ___ in the oven and they look like little balls.", "baked", "boiled", "heated"],
        ["They're delicious when they're ___.", "warm", "cold", "fresh"],
        ["We often eat them for ___ in Spain.", "breakfast", "lunch", "dinner"],
        ["They're ___ in oil and then they're covered in sugar.", "fried", "cooked", "dried"],
      ]),
    ],
  },
  {
    title: "What does it refer to?",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. What do the words refer to?",
    questions: [
      ref("«This is not just because of the price.» What is «this»?", ["Bread is never thrown away.", "Bread is cheap.", "Uzbek homes are big.", "Soup is hot."]),
      ref("«These become soft again.» What are «these»?", ["The dry pieces of bread", "The soups", "The families", "The farmers"]),
      ref("«… and so do a few bakeries.» What do they do?", ["Give old bread to farmers", "Dry old bread", "Make soup", "Throw bread away"]),
      ref("«The shop started doing this last year.» What is «this»?", ["Selling bread at half price in the evening", "Baking two hundred loaves", "Closing at nine", "Putting bread in the bin"]),
    ],
  },
  {
    title: "Leftover bread",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the article again. True or false?",
    questions: [
      tf("Uzbek families keep old bread only to save money.", false, "It's also a sign of respect."),
      tf("Dry bread is eaten with soup.", true),
      tf("Bread is cheaper in one shop in the evening.", true),
      tf("That shop still throws away a lot of bread.", false, "Almost nothing goes in the bin."),
    ],
  },
  {
    title: "Two reviews",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the reviews. Choose the correct answer.",
    questions: [
      read("What doesn't Malika like about the café?", ["It's far from the metro.", "The portions are small.", "The waiters are rude.", "It's expensive."]),
      read("Why did Malika ask for a doggy bag?", ["She had too much food.", "She has a dog.", "The food was bad.", "She was in a hurry."]),
      read("What was wrong with Rustam's first main course?", ["It wasn't hot.", "It was too spicy.", "It was too small.", "It was the wrong dish."]),
      read("What was the mistake in Rustam's bill?", ["They paid for an extra dessert.", "The total was too low.", "There were no desserts on it.", "It was another table's bill."]),
      read("What do Malika and Rustam agree about?", ["Neither says the food tastes bad.", "The service is slow.", "The café is too noisy.", "The café is in the centre."]),
    ],
  },
  {
    title: "Apostrophes",
    skill: "Writing",
    kind: "choice",
    instructions: "Which sentence is correct?",
    questions: [
      say("Choose the correct sentence.", ["The waiter's shirt was dirty.", "The waiters shirt was dirty.", "The waiter shirt's was dirty.", "The waiters' shirt's was dirty."]),
      say("Choose the correct sentence.", ["The starters weren't good.", "The starter's weren't good.", "The starters werent good.", "The starters' weren't good."]),
      say("My parents own a restaurant. It's …", ["my parents' restaurant", "my parent's restaurant", "my parents restaurant", "my parents's restaurant"]),
      say("Choose the correct sentence.", ["It's a great place.", "Its a great place.", "Its' a great place.", "It a great place."]),
      say("Choose the correct sentence.", ["You won't wait long.", "You wont wait long.", "You willn't wait long.", "You wo'nt wait long."]),
    ],
  },
  {
    title: "Write one word",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the missing word.",
    questions: written([
      ["I don't want the green apples. I want the red ___. (= apples)", "ones"],
      ["She likes spicy food and ___ do I.", "so"],
      ["Would you mind ___ (close) the window?", "closing"],
      ["There ___ (seem) to be a problem with our order.", "seems"],
      ["I'm ___ we don't have any tables. (= sorry, but …)", "afraid"],
      ["Don't worry ___ it. That's fine.", "about"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Would you mind *to wait a minute?", "would you mind + -ing: waiting."),
      mistake("I'd like *order something else, please.", "I'd like to order."),
      mistake("The *waiter's were very friendly.", "Plural: waiters, no apostrophe."),
      mistake("This cake is small. I'd like a bigger *ones.", "Singular: one."),
      mistake("*Its a lovely place for dinner.", "It's = it is."),
      mistake("There seems *be a mistake in the bill.", "seems to be."),
    ],
  },
  {
    title: "Solve the problem",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Excuse me, my soup is cold.", ["I do apologize. I'll bring you another one.", "It's your fault.", "Don't worry about it.", "I'd like to order soup."]),
      say("I'm so sorry, I've broken a glass.", ["Don't worry. It happens all the time.", "I'm afraid I broke it.", "There seems to be a glass.", "Yes, you do."]),
      say("I'm afraid we only accept cash.", ["Oh. Is there a cash machine near here?", "Great, here's my card.", "It's not your fault.", "Could I have another glass?"]),
      say("Would you mind waiting ten minutes for a table?", ["Not at all.", "Yes, I waited.", "I'm terribly sorry.", "Ten minutes ago."]),
      say("There seems to be a mistake in the bill.", ["Oh, I'm terribly sorry. Let me check it.", "You're welcome.", "Yes, I'd like one.", "It tastes funny."]),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Could you possibly bring me a cloth?",
      "There seems to be a mistake in the bill.",
      "Would you mind waiting a few minutes?",
      "I would like to order something else.",
      "We only ordered one coffee.",
      "The service was slow but the food was good.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Could we have the bill, please?",
      "There seems to be a mistake.",
      "Would you mind waiting?",
      "I do apologize.",
      "Don't worry about it.",
      "It's not your fault.",
    ]),
  },
];
