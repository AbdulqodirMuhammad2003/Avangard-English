/**
 * EF-ELE (English File Elementary), 25-dars — «#mydinnerlastnight».
 * Ovqat va ichimliklar (bread, cheese, salmon, peas …), «ea» harflari talaffuzi.
 * Grammatika: sanaladigan / sanalmaydigan otlar, a / an, some / any.
 * English File 4th ed. Elementary, 9A asosida: tinglash mashqlarida kitob
 * treklari (yopiq ombordan), mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  hearing,
  listen,
  mistake,
  pairs,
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

export const EF_ELE_25_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🍞", "bread", "bred|bred", "ot", "Non", "Food made from flour, often eaten with every meal.", "We always have bread with dinner.", "Kechki ovqatda doim non yeymiz."),
      w("🧀", "cheese", "tʃiːz|chiiz", "ot", "Pishloq", "Yellow or white food made from milk.", "I'd like some cheese on my pizza.", "Pitsamga biroz pishloq istayman."),
      w("🥚", "egg", "eɡ|eg", "ot", "Tuxum", "Food from a chicken, with a shell.", "You need an egg to make an omelette.", "Omlet qilish uchun tuxum kerak."),
      w("🥛", "milk", "mɪlk|milk", "ot", "Sut", "A white drink from cows.", "Do you take milk in your coffee?", "Qahvangizga sut qo'shasizmi?"),
      w("🍬", "sugar", "ˈʃʊɡə|shuga", "ot", "Shakar", "Sweet white food you add to tea or coffee.", "No sugar, thanks.", "Shakar kerak emas, rahmat."),
      w("🥩", "meat", "miːt|miit", "ot", "Go'sht", "Food from animals.", "Vegetarians don't eat meat.", "Vegetarianlar go'sht yemaydi."),
      w("🍗", "chicken", "ˈtʃɪkɪn|chikin", "ot", "Tovuq go'shti", "Meat from a chicken.", "I had chicken and rice for lunch.", "Tushlikka tovuq va guruch yedim."),
      w("🥓", "bacon", "ˈbeɪkən|beykan", "ot", "Bekon", "Thin pieces of meat from a pig, often for breakfast.", "Some people have bacon and eggs for breakfast.", "Ba'zi odamlar nonushtaga bekon va tuxum yeydi."),
      w("🐟", "salmon", "ˈsæmən|seman", "ot", "Losos (baliq)", "A big pink fish (the l is silent).", "He has some smoked salmon for lunch.", "U tushlikka biroz dudlangan losos yeydi."),
      w("🥑", "avocado", "ˌævəˈkɑːdəʊ|evakaadou", "ot", "Avokado", "A green fruit with a big stone, often in salads.", "Nathan eats an avocado every day.", "Neytan har kuni bitta avokado yeydi."),
      w("🍚", "rice", "raɪs|rays", "ot", "Guruch", "Small white grains you cook — we use it in plov.", "You need rice, carrots and meat for plov.", "Palov uchun guruch, sabzi va go'sht kerak."),
      w("🍝", "pasta", "ˈpæstə|pesta", "ot", "Makaron", "Italian food made from flour and water.", "Pizza and pasta are Italian food.", "Pitsa va makaron — italyan taomlari."),
      w("🥣", "cereal", "ˈsɪəriəl|siarial", "ot", "Yorma (nonushta uchun)", "Food made from grains, eaten with milk for breakfast.", "I usually have cereal for breakfast.", "Odatda nonushtaga yorma yeyman."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🍎", "apple", "ˈæpl|epl", "ot", "Olma", "A round red or green fruit.", "An apple a day keeps the doctor away.", "Kuniga bitta olma — shifokordan uzoq."),
      w("🍌", "banana", "bəˈnɑːnə|banaana", "ot", "Banan", "A long yellow fruit.", "I have a banana every morning.", "Har tong bitta banan yeyman."),
      w("🍊", "orange", "ˈɒrɪndʒ|orinj", "ot", "Apelsin", "A round orange fruit.", "I'd like an orange juice, please.", "Bitta apelsin sharbati, iltimos."),
      w("🍍", "pineapple", "ˈpaɪnæpl|paynepl", "ot", "Ananas", "A big tropical fruit, yellow inside.", "Get a pineapple if they have them.", "Bo'lsa, bitta ananas ol."),
      w("🥔", "potato", "pəˈteɪtəʊ|pateytou", "ot", "Kartoshka", "A vegetable you can make chips from.", "Do we need a big potato for the soup?", "Shoʻrva uchun katta kartoshka kerakmi?"),
      w("🧅", "onion", "ˈʌnjən|anyan", "ot", "Piyoz", "A vegetable that can make you cry when you cut it.", "Plov needs a lot of onion.", "Palovga ko'p piyoz kerak."),
      w("🍅", "tomato", "təˈmɑːtəʊ|tamaatou", "ot", "Pomidor", "A soft red vegetable, often in salads.", "There's one tomato in the fridge.", "Muzlatgichda bitta pomidor bor."),
      w("🥕", "carrot", "ˈkærət|kerat", "ot", "Sabzi", "A long orange vegetable.", "Can you cut this carrot, please?", "Bu sabzini to'g'rab bera olasanmi?"),
      w("🥬", "lettuce", "ˈletɪs|letis", "ot", "Salat bargi", "A green vegetable for salads.", "I want to make a salad. Get a lettuce.", "Salat qilmoqchiman. Bitta salat bargi ol."),
      w("🫛", "peas", "piːz|piiz", "ot", "No'xat (ko'k)", "Small round green vegetables.", "My son doesn't like peas.", "O'g'lim ko'k no'xatni yoqtirmaydi."),
      w("🍦", "ice cream", "ˌaɪs ˈkriːm|ays kriim", "ot", "Muzqaymoq", "Something cold, sweet and delicious.", "Can I have chocolate ice cream?", "Shokoladli muzqaymoq olsam bo'ladimi?"),
      w("🍫", "chocolate", "ˈtʃɒklət|choklat", "ot", "Shokolad", "A sweet brown food.", "A lot of people are addicted to chocolate.", "Ko'p odamlar shokoladga ruju qo'ygan."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🥪", "sandwich", "ˈsænwɪtʃ|senwich", "ot", "Sendvich", "Two pieces of bread with food between them.", "I had a sandwich for lunch.", "Tushlikka sendvich yedim."),
      w("🥩", "steak", "steɪk|steyk", "ot", "Steyk", "A thick piece of meat.", "He ordered a steak and chips.", "U steyk va kartoshka fri buyurtma qildi."),
      w("🍰", "dessert", "dɪˈzɜːt|dizoot", "ot", "Desert, shirinlik", "Sweet food at the end of a meal.", "What would you like for dessert?", "Desertga nima istaysiz?"),
      w("🍿", "snack", "snæk|snek", "ot", "Yengil tamaddi", "A small amount of food between meals.", "Fruit is a healthy snack.", "Meva — foydali yengil tamaddi."),
      w("🥗", "healthy", "ˈhelθi|helsi", "sifat", "Sog'lom, foydali", "Good for your body.", "Is his diet healthy?", "Uning ovqatlanishi foydalimi?"),
      w("⚖️", "diet", "ˈdaɪət|dayat", "ot", "Ovqatlanish tartibi, parhez", "The food you usually eat.", "I eat the same food every day — it's my diet.", "Har kuni bir xil ovqat yeyman — bu mening parhezim."),
      w("🥡", "takeaway", "ˈteɪkəweɪ|teykawey", "ot", "Olib ketiladigan ovqat", "Food you buy in a restaurant and eat at home.", "We didn't cook — we ordered a takeaway.", "Ovqat pishirmadik — olib ketiladigan ovqat buyurtma qildik."),
      w("🫗", "mineral water", "ˈmɪnərəl ˌwɔːtə|minaral woota", "ot", "Mineral suv", "Water you buy in a bottle.", "A bottle of mineral water, please.", "Bir shisha mineral suv, iltimos."),
      w("🍵", "a cup of", "ə ˈkʌp əv|a kap av", "ibora", "Bir piyola", "The amount in one cup.", "Nathan has a cup of black coffee for breakfast.", "Neytan nonushtaga bir piyola qora qahva ichadi."),
      w("🍞", "a piece of", "ə ˈpiːs əv|a piis av", "ibora", "Bir bo'lak", "One part of something.", "Can I have a piece of bread?", "Bir bo'lak non olsam bo'ladimi?"),
      w("🛒", "do the shopping", "ˌduː ðə ˈʃɒpɪŋ|duu za shoping", "ibora", "Xarid qilmoq (oziq-ovqat)", "Buy food for the house.", "Can you do the shopping on your way home?", "Uyga qaytayotib xarid qilib kela olasanmi?"),
    ],
  },
];

const BLOG = `MY GRANDMOTHER'S KITCHEN
Every Sunday my family has lunch at my grandmother's house. She always cooks plov, and it's the best plov in the world!
Last Sunday I helped her. First we went to the bazaar. We bought some meat, some carrots, some onions and some rice. We didn't buy any oil — Grandma had some at home. We also bought some bread and a big melon for dessert.
At home Grandma cut the meat and the onions, and I cut the carrots — there were a lot of carrots! We cooked everything in a big kazan for two hours. There wasn't any salad, but nobody cared. After lunch we had some green tea and a piece of melon. It was a perfect Sunday.`;
const read = reading(BLOG);
const tf = trueFalse(BLOG);

export const EF_ELE_25_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("What did you have for dinner? — A pizza and some salad.", ["What did you have for dinner? — A pizza and some salad.", "What do you have for dinner? — A pizza and some salad.", "What did you have for lunch? — A pizza and some salad.", "What did you have for dinner? — Some pasta and a salad."]),
      listen("We need some coffee — we don't have any.", ["We need some coffee — we don't have any.", "We need some coffee — we have some.", "We don't need any coffee.", "We need some milk — we don't have any."]),
      listen("Is there any milk in the fridge?", ["Is there any milk in the fridge?", "Is there a milk in the fridge?", "Are there any eggs in the fridge?", "Is there any milk in the kitchen?"]),
      listen("I'd like an apple and some grapes.", ["I'd like an apple and some grapes.", "I like apples and grapes.", "I'd like an orange and some grapes.", "I'd like some apples and a grape."]),
      listen("He has a cup of black coffee.", ["He has a cup of black coffee.", "He has a cup of coffee with milk.", "He has a glass of black coffee.", "He had a cup of black coffee."]),
    ],
  },
  {
    title: "The shopping list",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to a couple talking about what food they need to buy. Answer the questions.",
    questions: [
      hearing(track("9.3"))("What do they need first?", ["Some coffee", "Some milk", "Some tea", "Some bread"]),
      hearing(track("9.3"))("What kinds of juice can he buy?", ["Orange juice and maybe apple juice", "Only apple juice", "Pineapple juice", "Tomato juice"]),
      hearing(track("9.3"))("How many oranges?", ["Four or five", "Two or three", "One", "Ten"]),
      hearing(track("9.3"))("What does she want to make?", ["A vegetable curry", "A chicken curry", "A soup", "A pizza"]),
      hearing(track("9.3"))("Why don't they need tomatoes?", ["They've got some in the fridge.", "She doesn't like them.", "They're expensive.", "The shop doesn't have any."]),
      hearing(track("9.3"))("Why does she want a lettuce?", ["She wants to make a salad.", "For the curry.", "For a sandwich.", "For the children."]),
    ],
  },
  {
    title: "#mydinnerlastnight",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to four people talking about photos of their dinner. Answer the questions.",
    questions: [
      hearing(track("9.4"))("1 What did the first person cook with lettuce?", ["Butter and an onion", "Cheese and bread", "Eggs and tomatoes", "Rice and chicken"]),
      hearing(track("9.4"))("2 Where did the second person's salads come from?", ["A local pizzeria", "A supermarket", "Their mother", "A restaurant in Piccadilly"]),
      hearing(track("9.4"))("2 What was their favourite salad?", ["A chicken salad", "A cheese salad", "A tomato salad", "A fish salad"]),
      hearing(track("9.4"))("3 What's shakshuka?", ["Eggs in a tomato sauce", "Chicken with rice", "A kind of bread", "A dessert"]),
      hearing(track("9.4"))("4 What was the special occasion?", ["Thanksgiving", "Christmas", "A birthday", "New Year's Eve"]),
      hearing(track("9.4"))("4 Who cooked the dinner?", ["Mom", "The writer", "A restaurant", "Dad"]),
    ],
  },
  {
    title: "Countable or uncountable?",
    skill: "Grammar",
    kind: "match",
    instructions: "Match the sentences to a, an, some or any.",
    questions: pairs([
      ["We don't have ___ milk.|any", "I'd like ___ egg.|an", "There's ___ bread on the table.|some", "I had ___ sandwich.|a"],
      ["Is there ___ juice?|any", "Cut ___ onion.|an", "Buy ___ rice.|some", "Take ___ banana.|a"],
    ]),
  },
  {
    title: "a / an, some / any",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Nathan has ___ cup of coffee for breakfast.", ["a", "an", "some", "any"]),
      say("He has ___ smoked salmon and ___ avocado for lunch.", ["some … an", "a … an", "some … some", "any … a"]),
      say("He has ___ cheese and ___ vegetables for dinner.", ["some … some", "a … some", "any … a", "some … a"]),
      say("We don't have ___ milk.", ["any", "some", "a", "an"]),
      say("Are there ___ tomatoes in the fridge?", ["any", "some", "a", "an"]),
      say("I'd like ___ orange, please.", ["an", "a", "some", "any"]),
      say("There's ___ bread on the table.", ["some", "a", "any", "an"]),
      say("Can I have ___ water, please?", ["some", "a", "an", "any"]),
    ],
  },
  {
    title: "Write a, an, some or any",
    skill: "Grammar",
    kind: "type",
    instructions: "Write a, an, some or any.",
    questions: written([
      ["I had ___ egg for breakfast.", "an"],
      ["Get ___ potatoes, please.", "some"],
      ["We don't need ___ sugar.", "any"],
      ["She ate ___ sandwich.", "a"],
      ["Is there ___ juice?", "any"],
      ["I want to buy ___ rice.", "some"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I'd like *a bread, please.", "bread is uncountable → some bread."),
      mistake("We don't have *some eggs.", "Negative → any."),
      mistake("I had *a apple.", "Vowel sound → an apple."),
      mistake("Can I have *an rice?", "rice is uncountable → some rice."),
      mistake("There are some *milks in the fridge.", "milk is uncountable → some milk."),
      mistake("Are there *some onions?", "Question → any."),
    ],
  },
  {
    title: "The letters ea",
    skill: "Pronunciation",
    kind: "choice",
    instructions: "How is ea pronounced? Choose the word with a different sound.",
    questions: [
      say("Which word has a different ea sound?", ["bread", "eat", "meat", "tea"]),
      say("Which word has a different ea sound?", ["steak", "peas", "ice cream", "eat"]),
      say("Which word has a different ea sound?", ["tea", "bread", "healthy", "breakfast"]),
      say("Which word has the same ea sound as egg?", ["healthy", "meat", "steak", "peas"]),
      say("Which word has the same ea sound as train?", ["steak", "tea", "bread", "meat"]),
    ],
  },
  {
    title: "Food words",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("A kind of food that vegetarians don't eat:", ["meat", "rice", "cheese", "bread"]),
      say("A vegetable you can make chips from:", ["potato", "onion", "carrot", "lettuce"]),
      say("Something you use to make an omelette:", ["eggs", "sugar", "bread", "pasta"]),
      say("A snack made with two pieces of bread:", ["sandwich", "cereal", "dessert", "steak"]),
      say("Something cold, sweet and delicious:", ["ice cream", "onion", "salmon", "bacon"]),
    ],
  },
  {
    title: "My grandmother's kitchen",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the blog. Answer the questions.",
    questions: [
      read("What does Grandma always cook on Sundays?", ["Plov", "Soup", "Pasta", "Chicken"]),
      read("Why didn't they buy any oil?", ["Grandma had some at home.", "It was expensive.", "The bazaar didn't have any.", "They forgot."]),
      read("What did they have for dessert?", ["Melon", "Ice cream", "Chocolate", "Cake"]),
      read("What did the writer cut?", ["The carrots", "The meat", "The onions", "The melon"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the blog again. Are the sentences true or false?",
    questions: [
      tf("They bought some meat at the bazaar.", true),
      tf("They bought some oil.", false, "They didn't buy any oil."),
      tf("They cooked the plov for two hours.", true),
      tf("There was some salad.", false, "There wasn't any salad."),
      tf("After lunch they had some green tea.", true),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What did you have for dinner?",
      "We don't have any milk.",
      "I'd like an apple and some grapes.",
      "Is there any cheese in the fridge?",
      "Can you do the shopping today?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself. Be careful with ea.",
    questions: phrases([
      "I eat meat, peas and ice cream.",
      "Healthy bread for breakfast.",
      "A steak and a cup of tea, please.",
      "What did you have for dinner? — A pizza and some salad.",
      "We need some coffee — we don't have any.",
    ]),
  },
];
