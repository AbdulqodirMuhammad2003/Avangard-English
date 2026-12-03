/**
 * B2, 32-dars — «Positive news». Ijobiy va salbiy yangiliklar so'zlari,
 * uchta ijobiy yangilik (xunuk mevalar, yangi maymun turi, topilgan pul).
 * Grammatika: reporting verbs (admit, deny, refuse, remind, persuade …).
 * Navigate B2, 11.2 asosida: tinglash mashqlarida kitob treklari (yopiq
 * ombordan), lug'at misollari kitob matni va Wordlist'idan yoki unga yaqin;
 * mashq matnlari o'zimizniki. Mashqlar inglizcha.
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
  sentences,
  stress,
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:navigate-b2/audio/${n}.mp3`;

export const B2_32_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("⚔️", "conflict", "ˈkɒnflɪkt|konflikt", "ot", "Mojaro, nizo", "A serious disagreement or fighting.", "Most news items are about conflict and violence.", "Ko'p yangiliklar mojaro va zo'ravonlik haqida."),
      w("👊", "violence", "ˈvaɪələns|vayalans", "ot", "Zo'ravonlik", "Behaviour that hurts people.", "Why do newspapers report so much violence?", "Nega gazetalar shuncha zo'ravonlik haqida yozadi?"),
      w("📉", "economic crisis", "ˌiːkəˌnɒmɪk ˈkraɪsɪs|iikanomik kraysis", "ibora", "Iqtisodiy inqiroz", "A time when a country's economy is in serious trouble.", "Many stories are about the economic crisis.", "Ko'p maqolalar iqtisodiy inqiroz haqida."),
      w("😢", "suffering", "ˈsʌfərɪŋ|safaring", "ot", "Azob-uqubat", "Pain or unhappiness.", "Reading about other people's suffering can make you feel better about your own life.", "Boshqalarning azobi haqida o'qish o'z hayotingizni yaxshiroq his qilishga sabab bo'lishi mumkin."),
      w("😟", "depressing stories", "dɪˌpresɪŋ ˈstɔːriz|dipresing stooriz", "ibora", "Ruhni tushiradigan xabarlar", "News that makes you feel sad.", "Plenty of us are tired of reading depressing stories.", "Ko'pchilik ruhni tushiradigan xabarlarni o'qishdan charchagan."),
      w("🌟", "inspiring", "ɪnˈspaɪərɪŋ|inspayaring", "sifat", "Ilhomlantiruvchi", "Making you want to do something good.", "People want something more inspiring, encouraging and uplifting.", "Odamlar ko'proq ilhomlantiruvchi, rag'batlantiruvchi va ko'tarinki narsani xohlaydi."),
      w("👍", "encouraging", "ɪnˈkʌrɪdʒɪŋ|inkarijing", "sifat", "Umidlantiruvchi", "Giving you hope and confidence.", "The results of the new treatment are very encouraging.", "Yangi davolash natijalari juda umidlantiruvchi."),
      w("🎈", "uplifting", "ʌpˈlɪftɪŋ|apliftng", "sifat", "Ko'nglini ko'taruvchi", "Making you feel happier.", "Positive news sites report uplifting stories.", "Ijobiy yangiliklar saytlari ko'ngilni ko'taruvchi voqealarni yozadi."),
      w("🩺", "medical breakthroughs", "ˌmedɪkl ˈbreɪkθruːz|medikl breyksruuz", "ibora", "Tibbiyotdagi yirik kashfiyotlar", "Important new discoveries in medicine.", "These sites report on medical breakthroughs and peace agreements.", "Bu saytlar tibbiyotdagi kashfiyotlar va tinchlik kelishuvlari haqida yozadi."),
      w("🕊️", "peace agreements", "ˈpiːs əˌɡriːmənts|piis agriiments", "ibora", "Tinchlik kelishuvlari", "Official agreements to stop fighting.", "Peace agreements are good news for everyone.", "Tinchlik kelishuvlari hamma uchun yaxshi yangilik."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🌿", "environmental campaigns", "ɪnˌvaɪrənˌmentl kæmˈpeɪnz|invayranmentl kempeynz", "ibora", "Ekologik kampaniyalar", "Organized actions to protect nature.", "Positive news sites cover environmental campaigns.", "Ijobiy yangiliklar saytlari ekologik kampaniyalarni yoritadi."),
      w("💊", "cure for blindness", "ˌkjʊə fə ˈblaɪndnəs|kyua fa blayndnas", "ibora", "Ko'rlikka davo", "A treatment that makes blind people see.", "Scientists have found a new cure for blindness.", "Olimlar ko'rlikka yangi davo topishdi."),
      w("🔫", "armed robbery", "ˌɑːmd ˈrɒbəri|aamd robari", "ibora", "Qurolli talonchilik", "Stealing from a person or place using a gun.", "$50,000 was stolen in an armed robbery.", "Qurolli talonchilikda 50 000 dollar o'g'irlandi."),
      w("🏆", "victory", "ˈvɪktəri|viktari", "ot", "G'alaba", "Winning a game or a fight.", "Victory for Bayern Munich!", "«Bavariya» uchun g'alaba!"),
      w("🧗", "survival", "səˈvaɪvl|savayvl", "ot", "Omon qolish", "Continuing to live after something dangerous.", "The climber's survival of a 300-metre fall amazed doctors.", "Alpinistning 300 metrdan yiqilib omon qolishi shifokorlarni hayratda qoldirdi."),
      w("🤕", "wounded", "ˈwuːndɪd|wuundid", "sifat", "Yaralangan", "Injured, e.g. by a gun or knife.", "An innocent man was wounded in a police shooting.", "Politsiya otishmasida begunoh odam yaralandi."),
      w("🍓", "odd-shaped", "ˌɒd ˈʃeɪpt|od sheypt", "sifat", "G'alati shakldagi", "With an unusual shape.", "Many supermarket buyers refuse to buy odd-shaped fruit and vegetables.", "Ko'p supermarket xaridorlari g'alati shakldagi meva-sabzavotni olishdan bosh tortadi."),
      w("🐒", "species", "ˈspiːʃiːz|spiishiiz", "ot", "Tur (hayvon, o'simlik)", "A group of animals or plants of the same kind.", "A new species of monkey has been discovered in Myanmar.", "Myanmada maymunning yangi turi topildi."),
      w("🦍", "conservationists", "ˌkɒnsəˈveɪʃənɪsts|konsaveyshanists", "ot", "Tabiatni muhofaza qiluvchilar", "People who work to protect animals and nature.", "Conservationists have warned that the monkeys are endangered.", "Tabiatni muhofaza qiluvchilar bu maymunlar yo'qolish xavfida ekanini ogohlantirishdi."),
      w("⚠️", "endangered species", "ɪnˌdeɪndʒəd ˈspiːʃiːz|indeynjad spiishiiz", "ibora", "Yo'qolib ketish xavfidagi tur", "A kind of animal that may soon die out.", "These monkeys were already on the endangered species list.", "Bu maymunlar allaqachon yo'qolish xavfidagi turlar ro'yxatida edi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🙋", "admitted", "ədˈmɪtɪd|admitid", "fe'l", "Tan oldi", "Agreed that something is true, often unwillingly.", "Customers admitted that the ugly fruit tasted the same.", "Xaridorlar xunuk mevalarning ta'mi bir xil ekanini tan olishdi."),
      w("🙅", "denied", "dɪˈnaɪd|dinayd", "fe'l", "Inkor qildi", "Said that something is not true.", "The teens denied acting heroically.", "O'smirlar qahramonlik qilganlarini inkor etishdi."),
      w("🚫", "refuse to", "rɪˈfjuːz tə|rifyuuz ta", "fe'l", "…dan bosh tortmoq", "Say you will not do something.", "Many buyers refuse to buy odd-shaped vegetables.", "Ko'p xaridorlar g'alati shakldagi sabzavotni olishdan bosh tortadi."),
      w("🤝", "assured", "əˈʃʊəd|ashuad", "fe'l", "Ishontirdi", "Told someone something is definitely true.", "The local people assured the conservationists that the monkeys would be easy to locate.", "Mahalliy aholi maymunlarni topish oson bo'lishiga muhofazachilarni ishontirdi."),
      w("📣", "warned", "wɔːnd|woond", "fe'l", "Ogohlantirdi", "Told someone about a danger.", "Conservationists have warned that these monkeys are endangered.", "Muhofazachilar bu maymunlar xavf ostida ekanini ogohlantirishdi."),
      w("📞", "inform", "ɪnˈfɔːm|infoom", "fe'l", "Xabar bermoq", "Tell someone officially about something.", "The teenagers called the police to inform them that they had found the money.", "O'smirlar pul topganlari haqida xabar berish uchun politsiyaga qo'ng'iroq qilishdi."),
      w("👏", "praised", "preɪzd|preyzd", "fe'l", "Maqtadi", "Said that someone did something well.", "Police have praised the teenagers for being honest.", "Politsiya o'smirlarni halolligi uchun maqtadi."),
      w("⏰", "reminded", "rɪˈmaɪndɪd|rimayndid", "fe'l", "Eslatdi", "Helped someone remember something.", "She reminded me to email him.", "U menga unga email yozishni eslatdi."),
      w("🗣️", "persuaded", "pəˈsweɪdɪd|pasweydid", "fe'l", "Ko'ndirdi", "Made someone agree to do something.", "I persuaded my brother to come to the concert.", "Akamni konsertga kelishga ko'ndirdim."),
      w("☝️", "pointed out", "ˌpɔɪntɪd ˈaʊt|poyntid aut", "ibora", "Ta'kidladi", "Said something to make people notice it.", "The teenagers pointed out that the cash wasn't actually theirs.", "O'smirlar pul aslida ularniki emasligini ta'kidlashdi."),
    ],
  },
];

const ARTICLE = `AND NOW FOR SOME GOOD NEWS …
It's a sad fact, but bad news attracts more readers than good news. Look at any major news site and most items are about conflict, violence, the economic crisis or someone's unfortunate death.
Some argue that reading about other people's suffering makes you feel better about your own life. Others suggest people are simply used to a diet of bad news.
But plenty of us are tired of disturbing and depressing stories. To meet this demand for something more inspiring, encouraging and uplifting, a number of positive news sites have been launched. They report on medical breakthroughs, peace agreements and environmental campaigns, and take a solution-focused view of the challenges facing society.`;
const read = reading(ARTICLE);

export const B2_32_EXERCISES: SeedExercise[] = [
  {
    title: "And now for some good news",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What attracts more readers, according to the article?", ["Bad news", "Good news", "Sports news", "Celebrity news"]),
      read("What is one theory about why bad news sells?", ["Reading about others' suffering makes you feel better about your own life.", "Bad news is cheaper to write.", "Good news is boring for journalists.", "People only read headlines."]),
      read("Why have positive news sites been launched?", ["To meet the demand for more inspiring stories", "To sell more adverts", "To report on violence", "To replace newspapers"]),
      read("Which is NOT a positive news topic in the article?", ["The economic crisis", "Medical breakthroughs", "Peace agreements", "Environmental campaigns"]),
      read("What kind of view do positive news sites take?", ["Solution-focused", "Negative", "Political", "Funny"]),
    ],
  },
  {
    title: "Positive or negative?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Is it an adjective / topic for positive news or for negative news?",
    questions: pairs([
      ["inspiring|positive adjective", "uplifting|positive adjective", "disturbing|negative adjective", "depressing|negative adjective"],
      ["medical breakthroughs|positive topic", "peace agreements|positive topic", "violence|negative topic", "economic crisis|negative topic"],
      ["cure|positive", "victory|positive (for some)", "armed robbery|negative", "wounded|negative"],
    ]),
  },
  {
    title: "Three positive news stories",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to three true positive news stories. Answer the questions. Some questions have TWO correct answers.",
    questions: [
      hearing(track("11.1"))("Story 1: What has the French supermarket chain been selling?", ["«Ugly» fruit and vegetables at a discount", "Organic food", "Food from Africa", "Cheap bread"]),
      hearing(track("11.1"))("Story 1: What happened to the number of customers?", ["It rose by 24%.", "It fell by 24%.", "It stayed the same.", "It doubled."]),
      hearing(track("11.1"))("Story 2: Where was the new species of monkey discovered?", ["In the forests of Myanmar", "In Cambridge", "In Brazil", "In India"]),
      hearing(track("11.1"))("Story 2: Why can you hear the monkeys sneezing?", ["Rain gets up their turned-up noses.", "They are ill.", "They eat spicy food.", "They are cold."]),
      hearing(track("11.1"))("Story 3: How much money did the teenagers find?", ["$81,500", "$50,000", "$18,500", "$8,150"]),
      hearingTwo(track("11.1"))("Story 3: What else was in the bag? Choose TWO facts.", ["A passport belonging to the man", "The bag had been left on a train seat"], ["A mobile phone", "A train ticket to Oslo"]),
      hearing(track("11.1"))("Story 3: Did the teenagers receive a reward?", ["The police were unable to confirm it.", "Yes, $1,000.", "No, they refused it.", "Yes, a new phone."]),
    ],
  },
  {
    title: "Story details",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. The sentences are in the order you hear them. Choose the missing words.",
    questions: [
      gaps(track("11.1"), [
        ["Many supermarket buyers refuse to buy ___ fruit and vegetables from farmers.", "odd-shaped", "fresh", "foreign"],
        ["Customers were invited to blind-taste both the ugly and ___ fruit.", "standard", "expensive", "fresh"],
        ["They admitted that they tasted ___.", "exactly the same", "much better", "a bit worse"],
        ["The local people assured the conservationists that the monkeys would be ___ to locate.", "easy", "hard", "impossible"],
        ["These monkeys were already on the ___ species list.", "endangered", "protected", "dangerous"],
        ["The teenagers immediately called the police to ___ them that they had found the money.", "inform", "tell", "remind"],
        ["Police have praised the teenagers for being ___.", "honest", "brave", "quick"],
      ]),
    ],
  },
  {
    title: "Reporting verbs in the news",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear four sentences from the news stories. Choose the reporting verb.",
    questions: [
      gaps(track("11.2"), [
        ["The supermarket has ___ it will continue the campaign.", "announced", "claimed", "reported"],
        ["The supermarket ___ that the campaign was a success.", "claims", "announces", "denies"],
        ["The teenagers ___ that the cash wasn't actually theirs.", "pointed out", "reported", "claimed"],
        ["Hunters ___ seeing an unusual monkey in the area.", "reported", "pointed out", "announced"],
      ]),
    ],
  },
  {
    title: "What did they say?",
    skill: "Grammar",
    kind: "match",
    instructions: "Match each direct-speech phrase to the reporting verb.",
    questions: pairs([
      ["«We won't do it …»|refuse", "«It's true that …»|admit", "«You should be aware …»|warn", "«Would you like to …?»|invite"],
      ["«We didn't do that …»|deny", "«Well done for doing that …»|praise", "«You can be sure that …»|assure", "«We want to give you some information …»|inform"],
    ]),
  },
  {
    title: "Reporting verb patterns",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("She refused ___ that paper.", ["to read", "reading", "read", "that she read"]),
      say("He admitted ___ the money.", ["taking", "to take", "take", "him to take"]),
      say("She reminded me ___ him.", ["to email", "emailing", "email", "that email"]),
      say("They denied ___ heroically.", ["acting", "to act", "act", "them acting"]),
      say("The bank agreed ___ me a loan.", ["to give", "giving", "give", "me to give"]),
      say("He praised me ___ very responsibly.", ["for acting", "to act", "acting", "for act"]),
      say("I persuaded him ___ to the concert.", ["to come", "coming", "come", "that come"]),
      say("She assured me ___ the juice tasted delicious.", ["that", "to", "for", "of"]),
      say("He suggested ___ a film.", ["watching", "to watch", "watch", "us to watch"]),
      say("They blamed him ___ the accident.", ["for", "of", "to", "with"]),
    ],
  },
  {
    title: "Report it",
    skill: "Grammar",
    kind: "type",
    instructions: "Report the sentence with the verb given. Write only the missing words.",
    questions: written([
      ["«I never read that paper. It's full of rubbish.» → She refuses ___ that paper because it's full of rubbish.", "to read"],
      ["«Look, someone's left their bag on the seat.» → He pointed out that someone ___ their bag on the seat.", "had left|'d left"],
      ["«I promise this juice tastes delicious.» → She assured me that the juice ___ delicious.", "tasted|tastes"],
      ["«Yes, we will give you a loan.» → The bank agreed ___ me a loan.", "to give"],
      ["«You acted very responsibly. Well done.» → He praised me ___ very responsibly.", "for acting"],
      ["«Don't forget to email him.» → She reminded me ___ him.", "to email"],
      ["«I did not copy her essay.» → He denied ___ her essay.", "copying|having copied"],
    ]),
  },
  {
    title: "Which reporting verb?",
    skill: "Listening",
    kind: "audiotext",
    instructions: "You will hear six sentences. Which reporting verb would you use for each one?",
    questions: [
      hearing(track("11.4"))("Sentence 1: «Don't forget to email him.»", ["remind", "deny", "refuse", "invite"]),
      hearing(track("11.4"))("Sentence 2: «I did not copy her essay.»", ["deny", "remind", "admit", "invite"]),
      hearing(track("11.4"))("Sentence 3: «I'm not eating that.»", ["refuse", "admit", "assure", "invite"]),
      hearing(track("11.4"))("Sentence 4: «Yes, I'm sorry — I drove very carelessly.»", ["admit", "deny", "refuse", "invite"]),
      hearing(track("11.4"))("Sentence 5: «Don't worry, I won't be late.»", ["assure", "refuse", "deny", "remind"]),
      hearing(track("11.4"))("Sentence 6: «Would you like to come to the concert with me?»", ["invite", "persuade", "remind", "inform"]),
    ],
  },
  {
    title: "Stress in reporting verbs",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Listen to the verb. Tap the stressed syllable. The unstressed syllable is often weak: /ɪ/ or /ə/.",
    questions: stress([
      ["ad|mit", 1],
      ["an|nounce", 1],
      ["as|sure", 1],
      ["con|firm", 1],
      ["de|ny", 1],
      ["in|form", 1],
      ["in|vite", 1],
      ["per|suade", 1],
      ["re|fuse", 1],
      ["re|mind", 1],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("She refused *reading that paper.", "refuse + to: refused to read."),
      mistake("He admitted *to take the money.", "admit + -ing: admitted taking."),
      mistake("They denied *to act heroically.", "deny + -ing: denied acting."),
      mistake("She reminded *to me email him.", "remind + person + to: reminded me to email."),
      mistake("He suggested *us to watch a film.", "suggest + -ing: suggested watching."),
      mistake("Police praised them *to being honest.", "praise someone for + -ing."),
      mistake("I persuaded him *come to the concert.", "persuade + person + to: to come."),
      mistake("They blamed him *of the accident.", "blame someone for something."),
      mistake("Reading about others' *suffer can make you feel better.", "Noun: suffering."),
      mistake("These monkeys are an *endanger species.", "endangered species."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "She refused to read that paper.",
      "He admitted taking the money.",
      "They denied acting heroically.",
      "She reminded me to email him.",
      "The police praised the teenagers for being honest.",
      "The bank agreed to give me a loan.",
      "A new species of monkey has been discovered.",
      "Bad news attracts more readers than good news.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "She reminded me to email him.",
      "He denied copying her essay.",
      "She refused to eat it.",
      "He admitted driving carelessly.",
      "She assured me she wouldn't be late.",
      "He invited me to come to the concert.",
      "inspiring",
      "uplifting",
      "medical breakthroughs",
      "endangered species",
    ]),
  },
];
