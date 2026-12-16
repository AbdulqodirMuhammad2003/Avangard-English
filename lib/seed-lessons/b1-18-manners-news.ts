/**
 * B1, 18-dars — «Good manners and good news». Odob-axloq, un-/dis-/im- old
 * qo'shimchalari, present perfect bilan just / already / yet, yangilik aytish
 * va unga javob berish.
 * Navigate B1, 6.3–6.5 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_18_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🍽️", "bad manners", "ˌbæd ˈmænəz|bed menaz", "ibora", "Odobsizlik", "Behaviour that isn't polite.", "It's bad manners to talk when another person is speaking.", "Birov gapirayotganda gapirish odobsizlik."),
      w("😤", "rude", "ruːd|ruud", "sifat", "Qo'pol, odobsiz", "Not polite.", "It's rude to read texts at the dinner table.", "Dasturxon ustida SMS o'qish odobsizlik."),
      w("🎩", "polite", "pəˈlaɪt|palayt", "sifat", "Odobli, xushmuomala", "Behaving well towards other people.", "In my country it's polite to take off your shoes.", "Mamlakatimizda oyoq kiyimni yechish odobdan."),
      w("🙄", "impolite", "ˌɪmpəˈlaɪt|impalayt", "sifat", "Odobsiz", "Not polite.", "I think it's a bit impolite to say that.", "Menimcha, buni aytish sal odobsizlik."),
      w("✋", "interrupt", "ˌɪntəˈrʌpt|intarapt", "fe'l", "Gapini bo'lmoq", "Start speaking when somebody else is speaking.", "Please don't interrupt me.", "Iltimos, gapimni bo'lmang."),
      w("🤧", "blow your nose", "ˌbləʊ jɔː ˈnəʊz|blou yoo nouz", "ibora", "Burun qoqmoq", "Clear your nose into a tissue.", "Use a tissue to blow your nose.", "Burun qoqish uchun salfetkadan foydalaning."),
      w("😷", "mask", "mɑːsk|maask", "ot", "Niqob", "Something that covers your mouth and nose.", "People wear a mask when they have a cold.", "Odamlar shamollaganda niqob taqishadi."),
      w("🙏", "respect", "rɪˈspekt|rispekt", "ot", "Hurmat", "Polite behaviour towards somebody important to you.", "It's a way of showing respect to others.", "Bu boshqalarga hurmat ko'rsatish usuli."),
      w("🚪", "hold the door open", "ˌhəʊld ðə dɔːr ˈəʊpən|hould za door oupan", "ibora", "Eshikni ushlab turmoq", "Stop a door closing so somebody can go through.", "It's polite to hold the door open for someone.", "Birovga eshikni ushlab turish odobdan."),
      w("🔊", "noisy", "ˈnɔɪzi|noyzi", "sifat", "Shovqinli", "Making a lot of noise.", "Noodle restaurants in Hong Kong are very noisy.", "Gonkongdagi lag'monxonalar juda shovqinli."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("😒", "unfriendly", "ʌnˈfrendli|anfrendli", "sifat", "Do'stona emas, sovuq", "Not kind or friendly.", "I think she's a bit unfriendly.", "Menimcha, u sal sovuqroq."),
      w("⚖️", "unfair", "ˌʌnˈfeə|anfea", "sifat", "Adolatsiz", "Not treating people equally.", "It's unfair that only Ali got a prize.", "Faqat Ali sovrin olgani adolatsizlik."),
      w("🍀", "unlucky", "ʌnˈlʌki|anlaki", "sifat", "Omadsiz", "Having bad luck.", "We've been so unlucky with the weather.", "Ob-havodan omadimiz chopmadi."),
      w("🚫", "unnecessary", "ʌnˈnesəsəri|anesasari", "sifat", "Keraksiz", "Not needed.", "That's a bit unnecessary.", "Bu sal ortiqcha."),
      w("🤢", "unpleasant", "ʌnˈpleznt|anpleznt", "sifat", "Yoqimsiz", "Not nice.", "I find the smell of cigarettes unpleasant.", "Sigaret hidi menga yoqimsiz."),
      w("🍟", "unhealthy", "ʌnˈhelθi|anhelsi", "sifat", "Zararli, nosog'lom", "Bad for your health.", "I enjoy chips, but I know they're unhealthy.", "Qovurilgan kartoshkani yaxshi ko'raman, lekin zararliligini bilaman."),
      w("🤥", "dishonest", "dɪsˈɒnɪst|disonist", "sifat", "Noinsof, vijdonsiz", "Not honest.", "It was dishonest of him to say that.", "Buni aytib, u insofsizlik qildi."),
      w("🗂️", "disorganized", "dɪsˈɔːɡənaɪzd|disooganayzd", "sifat", "Tartibsiz, uyushmagan", "Not good at planning; not in order.", "His manager is a bit disorganized.", "Uning rahbari sal tartibsiz."),
      w("⏰", "impatient", "ɪmˈpeɪʃnt|impeyshnt", "sifat", "Sabrsiz", "Not able to wait.", "She's a bit impatient. She doesn't like waiting.", "U sal sabrsiz. Kutishni yoqtirmaydi."),
      w("⛔", "impossible", "ɪmˈpɒsəbl|imposabl", "sifat", "Imkonsiz", "Not possible.", "It was impossible to sleep because it was so hot.", "Juda issiq bo'lgani uchun uxlashning iloji yo'q edi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("📰", "Have you heard the news", "hæv ju ˌhɜːd ðə ˈnjuːz|hev yu hood za nyuuz", "ibora", "Yangilikdan xabaring bormi", "You say it before you tell somebody news.", "Have you heard the news? They're getting married!", "Yangilikdan xabaring bormi? Ular turmush qurishyapti!"),
      w("❓", "Guess what", "ˌɡes ˈwɒt|ges wot", "ibora", "Bilasanmi nima bo'ldi", "You say it before surprising news.", "Guess what! I've got the job!", "Bilasanmi nima bo'ldi! Ishga kirdim!"),
      w("🎉", "Congratulations", "kənˌɡrætʃuˈleɪʃnz|kangrechuleyshnz", "ibora", "Tabriklayman", "You say it when somebody has good news.", "Congratulations! I'm really happy for you.", "Tabriklayman! Sen uchun juda xursandman."),
      w("😔", "What a shame", "ˌwɒt ə ˈʃeɪm|wot a sheym", "ibora", "Attang", "You say it when you hear sad news.", "You can't come? What a shame!", "Kela olmaysanmi? Attang!"),
      w("🤷", "Never mind", "ˌnevə ˈmaɪnd|neva maynd", "ibora", "Hechqisi yo'q", "You say it to make somebody feel better.", "Never mind. You can try again soon.", "Hechqisi yo'q. Tez orada yana urinib ko'rasan."),
      w("🤕", "Get well soon", "ˌɡet wel ˈsuːn|get wel suun", "ibora", "Tezroq sog'ayib keting", "You say it to somebody who is ill.", "I heard about your leg. Get well soon!", "Oyog'ing haqida eshitdim. Tezroq sog'ayib ket!"),
      w("🤞", "fingers crossed", "ˌfɪŋɡəz ˈkrɒst|fingaz krost", "ibora", "Omad tilayman", "You say it when you hope for good luck.", "My interview is today — fingers crossed!", "Bugun suhbatim bor — omad tilab turing!"),
      w("⚡", "just", "dʒʌst|jast", "ravish", "Hozirgina", "A very short time ago.", "I've just arrived at the airport.", "Hozirgina aeroportga yetib keldim."),
      w("✅", "already", "ɔːlˈredi|oolredi", "ravish", "Allaqachon", "Before now, or earlier than you expected.", "I've already done my homework.", "Uy vazifamni allaqachon qilib bo'ldim."),
      w("🕓", "yet", "jet|yet", "ravish", "Hali; (savolda) allaqachon …mi", "Up to now; used in negatives and questions.", "Have you seen them yet?", "Ularni ko'rib ulgurdingmi?"),
    ],
  },
];

const FORUM = `MANNERS AROUND THE WORLD
«I've lived in three countries, and I've made mistakes in all of them!» says travel writer Sam Doyle.
In Japan, Sam blew his nose on a train. «Everybody looked at me. Nobody said anything, because that's impolite too.» In Uzbekistan, a family invited him for dinner, and he arrived with nothing. «The table was full of food, and I had empty hands! Now I always take something small, like fruit or sweets.»
His funniest mistake happened in India. He finished everything on his plate because at home that's polite. But every time he finished, his host gave him more. «I thought it was impossible to stop! In the end I left a little rice, and she smiled.»
Sam has just written a small book about his experiences. His best advice is simple: watch what other people do, and when you aren't sure, ask. «Nobody is angry when you ask. They're angry when you don't care.»`;
const read = reading(FORUM);

export const B1_18_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Small words are often very short. Choose what you hear.",
    questions: [
      listen("He's clever but lazy.", ["He's clever but lazy.", "He's clever and lazy.", "He's clever, not lazy.", "She's clever but lazy."]),
      listen("She was ill, so she stayed at home.", ["She was ill, so she stayed at home.", "She was ill, and she stayed at home.", "She's ill, so she's staying at home.", "She was ill because she stayed at home."]),
      listen("I've just finished.", ["I've just finished.", "I just finish.", "I've already finished.", "I've first finished."]),
      listen("Have you eaten yet?", ["Have you eaten yet?", "Haven't you eaten yet?", "Have you eaten it?", "Have you ever eaten?"]),
      listen("It's a bit unfair.", ["It's a bit unfair.", "It's a bit of hair.", "It's a big fair.", "It's a bit and fair."]),
      listen("impatient", ["impatient", "a patient", "unpleasant", "impolite"]),
      listen("rude", ["rude", "road", "root", "rule"]),
      listen("shame", ["shame", "same", "share", "name"]),
    ],
  },
  {
    title: "Linkers in fast speech",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear eight sentences. Choose the missing words.",
    questions: [
      gaps(track("6.9"), [
        ["It's nice ___.", "but expensive", "and expensive", "but it's expensive"],
        ["I was upset ___.", "because he forgot my birthday", "so he forgot my birthday", "because he forgot my present"],
        ["He's rich ___.", "but unhappy", "and unhappy", "and happy"],
        ["There were no buses, ___.", "so we took a taxi", "so we walked home", "because we took a taxi"],
        ["Let's meet next week. ___.", "Tuesday, for example", "Thursday, for example", "On Tuesday"],
        ["The weather was awful, ___.", "so we stayed in", "so we went home", "but we went out"],
        ["I can't run ___.", "because of my bad foot", "because of my back", "and I've got a bad foot"],
        ["Have you got any ID? ___?", "A passport, for example", "Your passport", "A photo, for example"],
      ]),
    ],
  },
  {
    title: "Manners in three countries",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Karina, Stefano and Mike. Choose the correct answer.",
    questions: [
      hearing(track("6.11"))("Why does Karina often go to Japan?", ["On business", "To study", "To see her family", "On holiday"]),
      hearing(track("6.11"))("Why do ill people in Japan wear a mask?", ["So that other people don't catch their cold", "Because the air is dirty", "Because doctors tell them to", "Because it's the fashion"]),
      hearing(track("6.11"))("What do Stefano's Italian friends do when they're excited?", ["They all speak at the same time.", "They stop talking.", "They go out.", "They speak English."]),
      hearing(track("6.11"))("What does Stefano try not to do with English friends?", ["Interrupt", "Speak quietly", "Laugh", "Eat noisily"]),
      hearing(track("6.11"))("What does a loud noise when eating noodles mean in Hong Kong?", ["You're enjoying the food.", "You're very hungry.", "You want more.", "You don't like the food."]),
      hearing(track("6.11"))("What does Mike say about the UK?", ["Eating noisily is bad manners there.", "Restaurants are noisier there.", "People eat more noodles there.", "Nobody cares how you eat."]),
    ],
  },
  {
    title: "un-, dis- or im-?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the adjectives to their opposites.",
    questions: pairs([
      ["polite|impolite", "honest|dishonest", "lucky|unlucky", "healthy|unhealthy"],
      ["patient|impatient", "organized|disorganized", "fair|unfair", "possible|impossible"],
    ]),
  },
  {
    title: "Write the opposite",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the opposite of the word in brackets with un-, dis- or im-.",
    questions: written([
      ["He never smiles or says hello. He's a bit ___ (friendly).", "unfriendly"],
      ["It's ___ (possible) to park here on Saturdays.", "impossible"],
      ["I can't find anything on my desk. I'm so ___ (organized)!", "disorganized"],
      ["That's a very ___ (usual) name. I've never heard it before.", "unusual"],
      ["She told the police a lie. That was ___ (honest).", "dishonest"],
      ["Don't be so ___ (patient). The bus is coming in two minutes.", "impatient"],
      ["The milk was old and the smell was ___ (pleasant).", "unpleasant"],
    ]),
  },
  {
    title: "Manners around the world",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What did Sam do wrong in Japan?", ["He blew his nose in public.", "He talked loudly.", "He ate on a train.", "He interrupted somebody."]),
      read("What was his mistake in Uzbekistan?", ["He didn't bring a gift.", "He arrived late.", "He didn't eat anything.", "He ate too much fruit."]),
      read("Why did his host in India give him more food?", ["His plate was empty.", "He asked for it.", "He looked ill.", "She wanted to be funny."]),
      read("What has Sam just done?", ["Written a book", "Moved to India", "Opened a restaurant", "Learned Japanese"]),
      read("What is his advice?", ["Watch people and ask questions.", "Stay quiet.", "Always finish your food.", "Read a lot of books."]),
    ],
  },
  {
    title: "just, already, yet",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("Don't wash the plates. I've ___ done it.", ["already", "yet", "ever", "never"]),
      say("Have you finished your homework ___?", ["yet", "just", "already yet", "never"]),
      say("She's ___ left — you can still see her car!", ["just", "yet", "ever", "not"]),
      say("They haven't announced the winner ___.", ["yet", "already", "just", "ever"]),
      say("It's only October, and winter has ___ arrived!", ["already", "yet", "never", "ever"]),
      say("Which sentence is correct?", ["I've already seen that film.", "I've seen yet that film.", "I already have saw that film.", "Already I've see that film."]),
      say("No cake for me, thanks. I've ___ had lunch.", ["just", "yet", "ever", "never"]),
    ],
  },
  {
    title: "Good news, bad news",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to five conversations. Choose the correct answer.",
    questions: [
      hearing(track("6.14"))("1 What has Pati had?", ["Twins", "A baby girl", "A driving test", "An accident"]),
      hearing(track("6.14"))("2 How many times has he taken the driving test?", ["Four", "Three", "Two", "One"]),
      hearing(track("6.14"))("3 Why is he going to be late?", ["A tree has fallen on the track.", "He missed the train.", "There's a fire.", "He lost his ticket."]),
      hearing(track("6.14"))("3 What is he going to miss?", ["A concert", "A football match", "A meeting", "A party"]),
      hearing(track("6.14"))("4 What has the speaker just won?", ["A prize for ice hockey", "A music competition", "Some money", "A holiday"]),
      hearing(track("6.14"))("5 What has happened in Australia?", ["There have been forest fires.", "There's been a storm.", "There's been a train crash.", "Hundreds of people have died."]),
    ],
  },
  {
    title: "Responding to news",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best response.",
    questions: [
      say("Guess what! We've decided to get married!", ["That's fantastic! When's the wedding?", "Never mind.", "What a pity!", "Get well soon!"]),
      say("Someone's stolen my new laptop.", ["Oh no! That's awful!", "How wonderful!", "Congratulations!", "Best of luck!"]),
      say("I've broken my shoulder.", ["Oh dear. Get well soon!", "You lucky thing!", "Well done!", "I'm really happy for you."]),
      say("I've got an interview this afternoon.", ["Fingers crossed!", "What a shame!", "Never mind!", "How terrible!"]),
      say("I've just failed my exam.", ["Never mind. You can try again.", "Congratulations!", "That's great news!", "How amazing!"]),
      say("I can't come to your party. I'm working.", ["What a shame!", "You lucky thing!", "Well done!", "Guess what?"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I haven't finished my lunch *already.", "Negative: yet."),
      mistake("She has just *buy a motorbike.", "bought."),
      mistake("*Did you started your new job yet?", "Have you started …?"),
      mistake("It's *dispolite to interrupt people.", "impolite."),
      mistake("*How a shame! I am so sorry.", "What a + noun: What a shame!"),
      mistake("I've got *a good news for you.", "news is uncountable: some good news."),
      mistake("It's rude *interrupt when someone is speaking.", "It's rude to interrupt."),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Tap the stressed syllable.",
    questions: stress([
      ["im|po|lite", 2],
      ["un|friend|ly", 1],
      ["im|po|ssi|ble", 1],
      ["dis|ho|nest", 1],
      ["in|te|rrupt", 2],
      ["im|pa|tient", 1],
      ["con|gra|tu|la|tions", 3],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "My brother has just got engaged.",
      "Have you started your new job yet?",
      "They have not announced the winner yet.",
      "The police have already arrested a man.",
      "It is rude to interrupt people.",
      "I have got some good news.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Guess what! I've just got a new job!",
      "Have you heard the news?",
      "That's fantastic! Congratulations!",
      "Oh no! What a shame!",
      "I haven't finished yet.",
      "He was a bit impolite.",
    ]),
  },
];
