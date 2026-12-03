/**
 * B2, 35-dars — «If I could turn back time …». Eng katta afsuslar, hayot
 * voqealari va tanlovlari (settle down, turn down, stand up to …).
 * Grammatika: wish va if only.
 * Navigate B2, 12.2 asosida: tinglash mashqlarida kitob treklari (yopiq
 * ombordan), lug'at misollari kitob matni va Wordlist'idan yoki unga yaqin;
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
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:navigate-b2/audio/${n}.mp3`;

export const B2_35_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("😔", "memorable regret", "ˌmemərəbl rɪˈɡret|memarabl rigret", "ibora", "Esda qolarli afsus", "A regret you remember clearly.", "Adults were asked to describe a memorable regret.", "Kattalardan esda qolarli bir afsusni tasvirlab berish so'raldi."),
      w("💪", "lack the courage", "ˌlæk ðə ˈkʌrɪdʒ|lek za karij", "ibora", "Jur'ati yetmaslik", "Not be brave enough to do something.", "Many people lack the courage to ask someone on a date.", "Ko'pchilikning kimnidir uchrashuvga taklif qilishga jur'ati yetmaydi."),
      w("💐", "ask someone on a date", "ˌɑːsk ˌsʌmwʌn ɒn ə ˈdeɪt|aask samwan on a deyt", "ibora", "Kimnidir uchrashuvga taklif qilmoq", "Invite someone to a romantic meeting.", "It's hard to ask someone on a date.", "Kimnidir uchrashuvga taklif qilish qiyin."),
      w("🤝", "made up", "ˌmeɪd ˈʌp|meyd ap", "ibora", "Yarashdi", "Became friends again after an argument.", "My brother and I had a row, but we made up the next day.", "Akam bilan janjallashdik, lekin ertasi kuni yarashdik."),
      w("🏠", "settling down", "ˌsetlɪŋ ˈdaʊn|setling daun", "ibora", "Oila qurib o'rnashish", "Starting a quieter life in one place.", "Some people regret settling down with a partner too soon.", "Ba'zilar juft bilan juda erta oila qurganidan afsuslanadi."),
      w("📉", "missing out on", "ˌmɪsɪŋ ˈaʊt ɒn|mising aut on", "ibora", "…ni qo'ldan boy berish", "Not getting something good because you didn't act.", "I regret missing out on an investment opportunity.", "Investitsiya imkoniyatini boy berganimdan afsusdaman."),
      w("😈", "mean", "miːn|miin", "sifat", "Shafqatsiz, yomon (munosabatda)", "Unkind.", "I regret having been mean to my sister as a child.", "Bolaligimda singlimga yomon munosabatda bo'lganimdan afsusdaman."),
      w("🛤️", "career path", "kəˈrɪə pɑːθ|karia paaS", "ibora", "Kasb yo'li", "The jobs you do as you develop in your work.", "Choosing the wrong career path is a common regret.", "Noto'g'ri kasb yo'lini tanlash — keng tarqalgan afsus."),
      w("⏳", "quality time", "ˈkwɒləti taɪm|kwolati taym", "ibora", "Sifatli vaqt (oila bilan)", "Time spent giving full attention to someone.", "Many parents regret not giving quality time to their children.", "Ko'p ota-onalar bolalariga sifatli vaqt ajratmaganidan afsuslanadi."),
      w("🏘️", "property", "ˈprɒpəti|propati", "ot", "Ko'chmas mulk", "A building or land that someone owns.", "He regrets buying a property which has decreased in value.", "U qiymati tushib ketgan ko'chmas mulk sotib olganidan afsuslanadi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🚬", "taking up smoking", "ˌteɪkɪŋ ʌp ˈsməʊkɪŋ|teyking ap smouking", "ibora", "Chekishni boshlash", "Starting the habit of smoking.", "I really regret taking up smoking at university.", "Universitetda chekishni boshlaganimdan juda afsusdaman."),
      w("🙅", "turning down", "ˌtɜːnɪŋ ˈdaʊn|tooning daun", "ibora", "Rad etish", "Saying no to an offer.", "She regrets turning down a job offer in London.", "U Londondagi ish taklifini rad etganidan afsuslanadi."),
      w("💷", "pension", "ˈpenʃn|penshn", "ot", "Nafaqa (pensiya)", "Money you get regularly after you stop working.", "Not paying into a private pension early enough is a big regret.", "Shaxsiy pensiya rejasiga vaqtida pul to'lamaslik — katta afsus."),
      w("🛡️", "standing up to", "ˌstændɪŋ ˈʌp tə|stending ap ta", "ibora", "…ga qarshi turish", "Defending yourself against someone more powerful.", "My biggest regret is not standing up to a colleague who bullied me.", "Eng katta afsusim — meni xo'rlagan hamkasbimga qarshi turmaganim."),
      w("😠", "bully", "ˈbʊli|buli", "fe'l", "Xo'rlamoq, zo'ravonlik qilmoq", "Frighten or hurt a weaker person.", "A colleague used to bully me in my last job.", "Oldingi ishimda bir hamkasbim meni xo'rlardi."),
      w("💔", "romance", "rəʊˈmæns|roumens", "ot", "Ishqiy munosabat", "A loving relationship.", "The most frequent regrets involve romance.", "Eng ko'p uchraydigan afsuslar ishqiy munosabatlarga oid."),
      w("🧠", "fixate on", "ˈfɪkseɪt ɒn|fikseyt on", "fe'l", "…ga qadalib qolmoq (fikran)", "Think about one thing all the time.", "Regret can harm mental health when we fixate on a missed opportunity.", "O'tkazib yuborilgan imkoniyatga qadalib qolsak, afsus ruhiy salomatlikka zarar qiladi."),
      w("➡️", "move on", "ˌmuːv ˈɒn|muuv on", "ibora", "O'tmishni ortda qoldirmoq", "Stop thinking about something bad and continue your life.", "Regret can help us to move on and make better decisions.", "Afsus bizga o'tmishni ortda qoldirib, yaxshiroq qaror qabul qilishga yordam beradi."),
      w("🕰️", "turn back time", "ˌtɜːn bæk ˈtaɪm|toon bek taym", "ibora", "Vaqtni orqaga qaytarmoq", "Go back to the past (impossible).", "If only I could turn back time!", "Qani endi vaqtni orqaga qaytara olsam!"),
      w("🏡", "deposit", "dɪˈpɒzɪt|dipozit", "ot", "Boshlang'ich to'lov (uy uchun)", "The first part of the price you pay for a home.", "My dad even offered to give me some money for the deposit.", "Otam hatto boshlang'ich to'lov uchun pul berishni taklif qildi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🌊", "I wish we lived", "aɪ ˌwɪʃ wi ˈlɪvd|ay wish wi livd", "ibora", "Qani endi … yashasak", "Wish + past: an impossible present.", "I wish we lived by the sea.", "Qani endi dengiz bo'yida yashasak."),
      w("🚗", "I wish I hadn't", "aɪ ˌwɪʃ aɪ ˈhædnt|ay wish ay hednt", "ibora", "Qani endi … qilmagan bo'lsam", "Wish + past perfect: a regret about the past.", "I wish I hadn't sold my car.", "Qani endi mashinamni sotmagan bo'lsam."),
      w("🤫", "I wish she would", "aɪ ˌwɪʃ ʃi ˈwʊd|ay wish shi wud", "ibora", "Qani endi u …sa (asabiylashib)", "Wish + would: you want someone to change.", "I wish she would stop shouting.", "Qani endi u baqirishni to'xtatsa."),
      w("🙏", "if only", "ɪf ˈəʊnli|if ounli", "ibora", "Qani endi (kuchliroq)", "A stronger way to say «I wish».", "If only I'd listened to my dad.", "Qani endi otamning gapiga kirgan bo'lsam."),
      w("😬", "opened my big mouth", "ˌəʊpənd maɪ ˌbɪɡ ˈmaʊθ|oupand may big mauS", "ibora", "Og'zimni ochib qo'ydim (keraksiz gap aytdim)", "Said something you shouldn't have said.", "If only I hadn't opened my big mouth!", "Qani endi keraksiz gapni aytmaganimda!"),
      w("🎵", "LPs", "ˌel ˈpiːz|el piiz", "ot", "Vinil plastinkalar", "Long-playing vinyl records.", "I regret getting rid of all my LPs.", "Barcha plastinkalarimdan qutulganimdan afsusdaman."),
      w("🗑️", "get rid of", "ˌɡet ˈrɪd əv|get rid av", "ibora", "…dan qutulmoq", "Throw away or sell something you don't want.", "My wife wanted me to get rid of all my records.", "Xotinim barcha plastinkalarimdan qutulishimni xohladi."),
      w("💥", "splitting up", "ˌsplɪtɪŋ ˈʌp|spliting ap", "ibora", "Ajrashish (juftlik)", "Ending a romantic relationship.", "My friend told me she was splitting up with her boyfriend.", "Dugonam yigiti bilan ajrashayotganini aytdi."),
      w("😶", "awkward", "ˈɔːkwəd|ookwad", "sifat", "Noqulay", "Embarrassing and uncomfortable.", "Now things are really awkward between us.", "Endi oramiz juda noqulay."),
      w("😤", "couldn't be bothered", "ˌkʊdnt bi ˈbɒðəd|kudnt bi bozad", "ibora", "Erindi, xohlamadi", "Didn't want to make the effort.", "I just couldn't be bothered to save up.", "Shunchaki pul yig'ishga erindim."),
    ],
  },
];

const ARTICLE = `OUR GREATEST REGRETS OF ALL
By middle age, most people can name a list of regrets: the job they ignored, the relationship that failed, the investment they did or didn't make.
But the most frequent regrets involve romance, according to a study of 370 American adults aged 19 to 103. Nearly one in five described a missed romantic opportunity. The second most common regret involved family (16%), then education (13%), work (12%), money (10%), parenting (9%) and health (6%).
Women were far more likely to have romantic regrets: 44%, compared with 19% of men.
Regrets about missed opportunities — things we wish we had done but didn't — last much longer than regrets about things we did. And although regret is painful, it can help us move on and make better decisions in the future.`;
const read = reading(ARTICLE);

export const B2_35_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("If only I'd listened to my dad.", ["If only I'd listened to my dad.", "If only I listened to my dad.", "I wish I listened to my dad.", "If only I'd listened to my mum."]),
      listen("Oh, if only I hadn't opened my big mouth!", ["Oh, if only I hadn't opened my big mouth!", "Oh, if only I didn't open my big mouth!", "Oh, I wish I hadn't opened my big mouth!", "Oh, if only I hadn't opened my mouth!"]),
      listen("I wish I could be a bit less honest sometimes.", ["I wish I could be a bit less honest sometimes.", "I wish I was a bit less honest sometimes.", "I wish I could be a bit more honest sometimes.", "I wish I can be a bit less honest sometimes."]),
      listen("I wish you'd sell those records.", ["I wish you'd sell those records.", "I wish you sold those records.", "I wish you'd sold those records.", "I wish you'd keep those records."]),
      listen("I just wish I'd had the courage to challenge her.", ["I just wish I'd had the courage to challenge her.", "I just wish I had the courage to challenge her.", "I just wish I'd have the courage to challenge her.", "I just wish I'd had the courage to change her."]),
      listen("If only I could turn back time!", ["If only I could turn back time!", "If only I can turn back time!", "I wish I could turn back time!", "If only I could turn back the clock!"]),
      listen("I wish we lived by the sea.", ["I wish we lived by the sea.", "I wish we live by the sea.", "I wish we'd lived by the sea.", "I wish we lived by the sun."]),
      listen("regret", ["regret", "regrets", "regretted", "forget"]),
      listen("courage", ["courage", "carriage", "cottage", "college"]),
      listen("pension", ["pension", "tension", "passion", "mention"]),
    ],
  },
  {
    title: "Our greatest regrets of all",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What are the most frequent regrets about?", ["Romance", "Money", "Health", "Work"]),
      read("What was the second most common regret?", ["Family issues", "Education", "Work", "Health"]),
      read("Who were more likely to have romantic regrets?", ["Women", "Men", "Young people", "Old people"]),
      read("Which regrets last longer?", ["Things we didn't do", "Things we did", "Regrets about money", "Regrets about health"]),
      read("How can regret be positive?", ["It can help us move on and make better decisions.", "It makes us rich.", "It never lasts long.", "It stops us making friends."]),
    ],
  },
  {
    title: "Top regrets",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match each regret to its category.",
    questions: pairs([
      ["not asking someone on a date|romance", "not making up after a family row|family", "choosing the wrong career path|work", "missing out on an investment|money"],
      ["not giving quality time to your children|parenting", "taking up smoking|health", "not taking studies seriously|education", "not paying into a pension early|money"],
    ]),
  },
  {
    title: "Life events and choices",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the phrases to their meanings.",
    questions: pairs([
      ["settle down|have a quieter life in one place", "turn down|reject", "stand up to|defend yourself against", "make up|become friends again"],
      ["mean|unkind", "date|romantic meeting", "row|disagreement", "property|building or land you own"],
    ]),
  },
  {
    title: "Four regrets",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Greg, Jade, Bill and Michelle talking about their regrets. Answer the questions.",
    questions: [
      hearing(track("12.5"))("Who wishes they had followed someone's advice?", ["Greg", "Jade", "Bill", "Michelle"]),
      hearing(track("12.5"))("Who wishes they had said less?", ["Jade", "Greg", "Bill", "Michelle"]),
      hearing(track("12.5"))("Who wishes they had ignored someone's request?", ["Bill", "Greg", "Jade", "Michelle"]),
      hearing(track("12.5"))("Who wishes they had said more?", ["Michelle", "Greg", "Jade", "Bill"]),
      hearing(track("12.5"))("What did Greg's dad advise him to do?", ["Buy a flat while they weren't too expensive", "Save for a car", "Go to university", "Move abroad"]),
      hearing(track("12.5"))("What has Bill decided to do now?", ["Start his record collection again", "Sell his records", "Stop listening to music", "Buy a new phone"]),
    ],
  },
  {
    title: "Complete the regrets",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear five sentences. Choose the missing words.",
    questions: [
      gaps(track("12.6"), [
        ["If only I ___ to my dad.", "'d listened", "listened", "'ll listen"],
        ["Oh, if only I ___ my big mouth!", "hadn't opened", "didn't open", "haven't opened"],
        ["I wish I ___ a bit less honest sometimes …", "could be", "was being", "will be"],
        ["I wish you ___ those records.", "'d sell", "sold", "'d sold"],
        ["I just wish I ___ the courage to challenge her at the time.", "'d had", "had", "'d have"],
      ]),
    ],
  },
  {
    title: "wish and if only",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("I wish we ___ by the sea. (we live in the city)", ["lived", "live", "had lived", "would live"]),
      say("I wish I ___ my car. (I sold it last year)", ["hadn't sold", "didn't sell", "wouldn't sell", "don't sell"]),
      say("I wish she ___ shouting. It's so annoying!", ["would stop", "stopped yesterday", "had stopped", "stops"]),
      say("If only I ___ turn back time!", ["could", "can", "will", "would have"]),
      say("I wish I ___ more patient.", ["was", "am", "would be", "had"]),
      say("I wish I ___ harder at school.", ["had worked", "worked", "would work", "work"]),
      say("I wish people ___ parking on the pavement.", ["would stop", "stopped yesterday", "had stopped", "stop"]),
      say("If only I ___ so much about what people think of me.", ["didn't worry", "don't worry", "won't worry", "hadn't worried tomorrow"]),
      say("I wish you ___ my name correctly for once!", ["would spell", "spelled yesterday", "had spell", "spell"]),
      say("I wish I ___ more siblings.", ["had", "have", "would have", "will have"]),
    ],
  },
  {
    title: "Rewrite with I wish / If only",
    skill: "Grammar",
    kind: "type",
    instructions: "Complete the sentence with the correct form.",
    questions: written([
      ["I didn't work hard enough at school. → I wish I ___ harder at school.", "had worked|'d worked"],
      ["I regret not having more siblings. → I wish I ___ more siblings.", "had|had had"],
      ["I'd like to live in the city centre. → I wish I ___ in the city centre.", "lived"],
      ["It irritates me when people park on the pavement. → I wish people ___ parking on the pavement.", "would stop|'d stop"],
      ["I'd like to be more patient. → I wish I ___ more patient.", "was|were"],
      ["I worry too much about what people think of me. → If only I ___ so much.", "didn't worry"],
    ]),
  },
  {
    title: "Past or present?",
    skill: "Grammar",
    kind: "choice",
    instructions: "What does the sentence describe?",
    questions: [
      say("I wish I'd listened to my dad.", ["a regret about the past", "a wish for the present", "a desire for someone to change"]),
      say("I wish I could be a bit less honest sometimes.", ["a wish for the present", "a regret about the past", "a desire for someone to change"]),
      say("I wish you'd sell those records.", ["a desire for someone to change", "a regret about the past", "a wish for the present"]),
      say("If only I hadn't opened my big mouth!", ["a regret about the past", "a wish for the present", "a desire for someone to change"]),
      say("I wish we lived by the sea.", ["a wish for the present", "a regret about the past", "a desire for someone to change"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I wish we *live by the sea.", "wish + past: lived."),
      mistake("I wish I *didn't sell my car last year.", "Past regret → hadn't sold."),
      mistake("If only I *have listened to my dad.", "had listened."),
      mistake("I wish I *would be taller.", "About yourself → I wish I was/were taller."),
      mistake("I wish she *stops shouting.", "Annoyance → would stop."),
      mistake("If only I *can turn back time!", "could."),
      mistake("I regret *turn down that job.", "regret + -ing: turning down."),
      mistake("I should have stood up *for the bully.", "stand up to."),
      mistake("They had a row but they never made *off.", "made up."),
      mistake("I couldn't be *bother to save money.", "couldn't be bothered."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "I wish we lived by the sea.",
      "I wish I hadn't sold my car.",
      "I wish she would stop shouting.",
      "If only I could turn back time.",
      "If only I'd listened to my dad.",
      "I regret not standing up to her.",
      "She turned down a job offer in London.",
      "Regret can help us to move on.",
    ]),
  },
  {
    title: "Talk about regrets",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Do you have any regrets?", ["I wish I'd learned English earlier.", "I wish I learn English earlier.", "I wish I would learned English.", "I wish I have learned English."]),
      say("What annoys you about your neighbours?", ["I wish they'd turn their music down.", "I wish they turned their music down yesterday.", "I wish they had turn their music down.", "I wish they turn their music down."]),
      say("Where would you like to live?", ["I wish I lived by the sea.", "I wish I live by the sea.", "I wish I'd live by the sea.", "I wish I'm living by the sea."]),
      say("Why are you so tired?", ["If only I hadn't stayed up so late!", "If only I didn't stay up so late yesterday!", "If only I don't stay up late!", "If only I wouldn't stayed up."]),
      say("Why didn't you take the job?", ["I turned it down — and now I regret it.", "I turned it up — and now I regret it.", "I turned it on — I regret.", "I turned off it — regret."]),
      say("Did you make up with your sister?", ["Yes, we're friends again now.", "Yes, we're enemies now.", "No, we made up yesterday.", "Yes, we never made up."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "If only I'd listened to my dad.",
      "Oh, if only I hadn't opened my big mouth!",
      "I wish I could be a bit less honest sometimes.",
      "I wish you'd sell those records.",
      "I just wish I'd had the courage to challenge her.",
      "If only I could turn back time!",
      "I wish we lived by the sea.",
      "regret",
      "courage",
      "pension",
    ]),
  },
];
