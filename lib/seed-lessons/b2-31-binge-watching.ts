/**
 * B2, 31-dars — «Extreme streaming». Binge-watching, ko'rsatuv turlari,
 * televizor ko'rish odatlari.
 * Grammatika: reported speech (ko'chirma gap, reported questions).
 * Navigate B2, 11.1 asosida: grammatika tinglash mashqida kitob treki
 * (yopiq ombordan), lug'at misollari kitob matni va Wordlist'idan yoki
 * unga yaqin; mashq matnlari o'zimizniki. Mashqlar inglizcha.
 */
import type { SeedExercise } from "../seed-exercises";
import {
  gaps,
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

export const B2_31_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("📺", "binge-watching", "ˈbɪndʒ ˌwɒtʃɪŋ|binj woching", "ot", "Ketma-ket ko'p seriyani ko'rish", "Watching several episodes of a show at a time.", "Binge-watching — watching several episodes of a show at a time — is on the rise.", "Bir vaqtda ko'p seriyani ko'rish ommalashib bormoqda."),
      w("🔨", "home improvement programme", "ˌhəʊm ɪmˈpruːvmənt ˌprəʊɡræm|houm impruuvment prougrem", "ibora", "Uy ta'mirlash ko'rsatuvi", "A TV show about repairing and decorating houses.", "A home improvement programme gives you DIY tips.", "Uy ta'mirlash ko'rsatuvi qo'lda qilish bo'yicha maslahatlar beradi."),
      w("👨‍🍳", "celebrity chef", "səˌlebrəti ˈʃef|salebrati shef", "ibora", "Mashhur oshpaz", "A famous cook who appears on TV.", "My favourite cookery programme has a celebrity chef.", "Sevimli pazandachilik ko'rsatuvimda mashhur oshpaz bor."),
      w("😄", "sitcom", "ˈsɪtkɒm|sitkom", "ot", "Sitkom (kulgili serial)", "A funny TV series about everyday life.", "A good sitcom has amusing dialogue.", "Yaxshi sitkomda kulgili dialoglar bo'ladi."),
      w("📰", "current affairs programme", "ˌkʌrənt əˈfeəz ˌprəʊɡræm|karant afeaz prougrem", "ibora", "Dolzarb voqealar ko'rsatuvi", "A TV show about important news and politics.", "A current affairs programme gives in-depth news analysis.", "Dolzarb voqealar ko'rsatuvi yangiliklarni chuqur tahlil qiladi."),
      w("🎭", "gripping plot", "ˌɡrɪpɪŋ ˈplɒt|griping plot", "ibora", "Maroqli syujet", "A very exciting story.", "The best drama series have a gripping plot.", "Eng yaxshi seriallarning syujeti maroqli bo'ladi."),
      w("⚽", "match highlights", "ˌmætʃ ˈhaɪlaɪts|mech haylayts", "ibora", "O'yinning eng qiziq lahzalari", "The most exciting parts of a game shown again.", "I don't watch the whole game — just the match highlights.", "O'yinni to'liq ko'rmayman — faqat eng qiziq lahzalarini."),
      w("🔧", "DIY tips", "ˌdiː aɪ ˈwaɪ tɪps|dii ay way tips", "ibora", "O'zing qil maslahatlari", "Advice on repairing and decorating things yourself.", "I learned some great DIY tips from that programme.", "O'sha ko'rsatuvdan ajoyib maslahatlar o'rgandim."),
      w("📋", "recent survey", "ˌriːsnt ˈsɜːveɪ|riisnt soovey", "ibora", "Yaqindagi so'rovnoma", "A set of questions asked of many people not long ago.", "According to a recent survey, 91% said they frequently binge-watched.", "Yaqindagi so'rovnomaga ko'ra, 91% tez-tez ketma-ket ko'rishini aytdi."),
      w("⏩", "back-to-back", "ˌbæk tə ˈbæk|bek ta bek", "ravish", "Ketma-ket, uzluksiz", "One after another, without a break.", "We watched three movies back-to-back on Saturday afternoon.", "Shanba kuni tushdan keyin uchta filmni ketma-ket ko'rdik."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧩", "complex", "ˈkɒmpleks|kompleks", "sifat", "Murakkab", "Having many parts; difficult to understand.", "I like dramas with complex characters, not two-dimensional ones.", "Ikki o'lchamli emas, murakkab qahramonli seriallarni yoqtiraman."),
      w("🔄", "transformed", "trænsˈfɔːmd|trensfoomd", "fe'l", "Tubdan o'zgartirdi", "Changed something completely.", "The internet has transformed our way of viewing TV.", "Internet televizor ko'rish usulimizni tubdan o'zgartirdi."),
      w("✅", "enables", "ɪˈneɪblz|ineyblz", "fe'l", "Imkon beradi", "Makes it possible for someone to do something.", "Most DVRs have a feature which enables you to skip the adverts.", "Ko'p DVRlarda reklamalarni o'tkazib yuborish imkonini beruvchi funksiya bor."),
      w("📢", "commercial breaks", "kəˌmɜːʃl ˈbreɪks|kamooshl breyks", "ibora", "Reklama tanaffuslari", "Short pauses in a TV programme for adverts.", "We can watch without the annoying distraction of commercial breaks.", "Reklama tanaffuslari chalg'itmasdan ko'rishimiz mumkin."),
      w("📊", "indicate", "ˈɪndɪkeɪt|indikeyt", "fe'l", "Ko'rsatmoq (ma'lumot)", "Show that something is true.", "The figures indicate that fewer people watch live TV than before.", "Raqamlar jonli efirni ko'ruvchilar avvalgidan kamligini ko'rsatadi."),
      w("🗣️", "respondents", "rɪˈspɒndənts|rispondants", "ot", "So'rovda qatnashganlar", "People who answer questions in a survey.", "Respondents said they felt social pressure to be up to date.", "So'rovda qatnashganlar yangiliklardan orqada qolmaslik bosimini his qilishlarini aytishdi."),
      w("🛋️", "couch potato", "ˈkaʊtʃ pəˌteɪtəʊ|kauch pateytou", "ibora", "Kun bo'yi divanda televizor ko'radigan dangasa", "A lazy person who watches a lot of TV.", "The couch potato has woken up.", "Divandagi dangasa uyg'ondi."),
      w("📼", "streaming", "ˈstriːmɪŋ|striiming", "ot", "Internet orqali ko'rish (striming)", "Watching films and TV online without downloading.", "New technologies such as streaming have transformed our viewing habits.", "Striming kabi yangi texnologiyalar ko'rish odatlarimizni o'zgartirdi."),
      w("💳", "subscription", "səbˈskrɪpʃn|sabskripshn", "ot", "Obuna", "Money you pay regularly to use a service.", "A monthly subscription costs just a fraction of a DVD box set.", "Oylik obuna DVD to'plamining arzimas qismiga teng."),
      w("📉", "culturally inferior", "ˌkʌltʃərəli ɪnˈfɪəriə|kalcharali infiaria", "ibora", "Madaniy jihatdan pastroq", "Seen as less valuable as art or culture.", "In the past, TV dramas were seen as culturally inferior to the novel.", "Ilgari teleseriallar romandan madaniy jihatdan pastroq deb hisoblangan."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("💬", "told me", "ˈtəʊld mi|tould mi", "ibora", "Menga aytdi", "Reported speech: tell + person.", "He told me he'd arrived at 6.00 p.m.", "U menga soat 18:00 da kelganini aytdi."),
      w("🗨️", "said that", "ˈsed ðæt|sed zet", "ibora", "…deb aytdi", "Reported speech: say (no person after it).", "She said that she rarely had time to watch TV.", "U televizor ko'rishga kamdan-kam vaqti borligini aytdi."),
      w("❓", "asked me if", "ˈɑːskt mi ɪf|aaskt mi if", "ibora", "Mendan …mi deb so'radi", "Reported yes/no question.", "He asked me if I'd always lived in Edinburgh.", "U mendan doim Edinburgda yashaganmisan deb so'radi."),
      w("🤔", "wanted to know", "ˌwɒntɪd tə ˈnəʊ|wontid ta nou", "ibora", "Bilmoqchi edi", "Used to report a question.", "She wanted to know when I'd learnt to drive.", "U qachon haydashni o'rganganimni bilmoqchi edi."),
      w("💭", "was wondering", "wəz ˈwʌndərɪŋ|waz wandaring", "ibora", "…deb qiziqardi", "Used to report a question politely.", "Paula was wondering why you left the party so early.", "Paula nega ziyofatdan erta ketganingizga qiziqardi."),
      w("⚖️", "whether", "ˈweðə|weza", "bog'lovchi", "…mi yo'qmi", "If (used in reported yes/no questions).", "Respondents were asked whether they thought binge-viewing was a negative thing.", "Respondentlardan binge-viewing salbiymi deb so'rashdi."),
      w("📅", "the day before", "ðə ˌdeɪ bɪˈfɔː|za dey bifoo", "ibora", "Oldingi kuni", "Reported form of «yesterday».", "He said he'd spoken to Alex the day before.", "U oldingi kuni Aleks bilan gaplashganini aytdi."),
      w("📆", "the following day", "ðə ˌfɒləʊɪŋ ˈdeɪ|za folouing dey", "ibora", "Ertasi kuni", "Reported form of «tomorrow».", "She said she would bring it the following day.", "U buni ertasi kuni olib kelishini aytdi."),
      w("🎬", "dramas", "ˈdrɑːməz|draamaz", "ot", "Drama seriallari", "TV programmes with a serious story.", "Dramas were the most binge-watched shows.", "Eng ko'p ketma-ket ko'rilgan ko'rsatuvlar drama seriallari bo'ldi."),
      w("🕵️", "episode", "ˈepɪsəʊd|episoud", "ot", "Qism, seriya", "One part of a TV series.", "Have you ever gone to bed late because you had to watch just one more episode?", "Yana bitta seriya ko'raman deb kech yotganmisiz?"),
    ],
  },
];

const ARTICLE = `BINGE-WATCHING: HOW THE HUNGRY HABIT IS TRANSFORMING TV
Binge-watching — watching several episodes of a show at a time — is on the rise. In a recent survey of over 15,000 people, 91% said they frequently binge-watched and 40% said they had binge-watched a show the previous week.
When asked why, respondents said they felt social pressure to be up to date with the story. Some said watching episodes back-to-back made it easier to follow complex storylines. Dramas were the most binge-watched shows.
Streaming has transformed our viewing habits, enabling us to watch what we want, when we want, without commercial breaks. And attitudes have changed: a year ago two-thirds of people thought binge-watching was a bad thing; now only one-third do. As one researcher says, the couch potato has woken up.`;
const read = reading(ARTICLE);

export const B2_31_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("He told me he'd arrived at 6 p.m.", ["He told me he'd arrived at 6 p.m.", "He told me he arrived at 6 p.m.", "He said me he'd arrived at 6 p.m.", "He told me he'd arrive at 6 p.m."]),
      listen("He asked me if I'd always lived in Edinburgh.", ["He asked me if I'd always lived in Edinburgh.", "He asked me had I always lived in Edinburgh.", "He asked me if I've always lived in Edinburgh.", "He asked if I'd always lived in Edinburgh."]),
      listen("She wanted to know when I'd learnt to drive.", ["She wanted to know when I'd learnt to drive.", "She wanted to know when had I learnt to drive.", "She wanted to know when I learn to drive.", "She wanted to know why I'd learnt to drive."]),
      listen("She said she rarely had time to watch TV.", ["She said she rarely had time to watch TV.", "She said she really had time to watch TV.", "She told she rarely had time to watch TV.", "She said she rarely has time to watch TV."]),
      listen("We watched three movies back-to-back.", ["We watched three movies back-to-back.", "We watched three movies one by one.", "We watched three movies back and back.", "We watch three movies back-to-back."]),
      listen("The couch potato has woken up.", ["The couch potato has woken up.", "The couch potato has wakened up.", "The couch potato is waking up.", "The couch potato has gone up."]),
      listen("Most DVRs enable you to skip the commercial breaks.", ["Most DVRs enable you to skip the commercial breaks.", "Most DVRs enable you to skip the commercials.", "Most DVRs allow you to skip the commercial breaks.", "Most DVRs enable you skipping the commercial breaks."]),
      listen("respondents", ["respondents", "respondent", "responses", "residents"]),
      listen("subscription", ["subscription", "description", "prescription", "subscribe"]),
      listen("transformed", ["transformed", "transferred", "informed", "transform"]),
    ],
  },
  {
    title: "Programme types",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match each programme type to something you might see or hear on it.",
    questions: pairs([
      ["home improvement programme|DIY tips", "cookery programme|a celebrity chef", "sitcom|amusing dialogue", "current affairs programme|in-depth news analysis"],
      ["drama series|a gripping plot", "sports programme|match highlights", "reality show|ordinary people in real situations", "documentary|facts about real life"],
    ]),
  },
  {
    title: "Binge-watching",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What is binge-watching?", ["Watching several episodes of a show at a time", "Watching TV while eating", "Watching only news", "Watching TV with friends"]),
      read("What percentage said they frequently binge-watched?", ["91%", "40%", "15%", "66%"]),
      read("Why do some people binge-watch?", ["They feel social pressure to be up to date with the story.", "TV is cheaper than books.", "They have nothing else to do.", "Their friends make them."]),
      read("Which shows were binge-watched most?", ["Dramas", "News programmes", "Sitcoms", "Sport"]),
      read("What has streaming enabled us to do?", ["Watch what we want, when we want, without commercial breaks", "Watch only live TV", "Pay less for cinema", "Read books online"]),
      read("How have attitudes changed?", ["Fewer people think binge-watching is a bad thing.", "More people think it is bad.", "Nobody binge-watches now.", "Attitudes haven't changed."]),
    ],
  },
  {
    title: "Words from the article",
    skill: "Vocabulary",
    kind: "fill",
    instructions: "Complete each sentence with a word from the article: transformed, complex, back-to-back, indicate, survey, enables, commercial breaks.",
    questions: written([
      ["The internet has ___ our way of viewing TV.", "transformed"],
      ["I like dramas with ___ characters, not two-dimensional ones.", "complex"],
      ["We watched three movies ___ on Saturday afternoon.", "back-to-back|back to back"],
      ["The figures ___ that fewer people watch live TV than before.", "indicate"],
      ["The company did a ___ to find out what customers wanted.", "survey"],
      ["Most DVRs have a feature which ___ you to skip the adverts.", "enables"],
      ["I hate ___ — they always come at the most exciting moment.", "commercial breaks"],
    ]),
  },
  {
    title: "Direct to reported",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct reported sentence.",
    questions: [
      say("«The programme's just finished.» He said …", ["the programme had just finished.", "the programme has just finished yesterday.", "that the programme just finish.", "the programme had just finish."]),
      say("«I'll watch it later.» He says …", ["he'll watch it later.", "he would watched it later.", "he'd watched it later.", "he watch it later."]),
      say("«I arrived at 6 p.m.» He told me …", ["he'd arrived at 6 p.m.", "he arrives at 6 p.m.", "I'd arrived at 6 p.m.", "he'd arrive at 6 p.m. tomorrow."]),
      say("«I spoke to Alex yesterday.» He said he'd spoken to Alex …", ["the day before.", "yesterday before.", "the next day.", "tomorrow."]),
      say("«I'll call you tomorrow.» She said she'd call me …", ["the next day.", "yesterday.", "the day before.", "tomorrow before."]),
      say("«We've been shopping.» He said they …", ["'d been shopping.", "have been shopping yesterday.", "'d be shopping.", "were been shopping."]),
      say("«I can help you.» She said she …", ["could help me.", "can helped me.", "could helped me.", "has helped me."]),
      say("«I don't like action films.» (still true) She said she …", ["doesn't like action films.", "didn't liked action films.", "hasn't like action films.", "wasn't like action films."]),
    ],
  },
  {
    title: "say or tell?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct verb.",
    questions: [
      say("He ___ me he never watched TV.", ["told", "said", "asked", "spoke"]),
      say("He ___ he never watched TV.", ["said", "told", "told to", "said me"]),
      say("She ___ us she'd be there at 6.30.", ["told", "said", "said to", "spoke"]),
      say("They ___ that the film was brilliant.", ["said", "told", "told to", "asked"]),
      say("Can you ___ me what time it is?", ["tell", "say", "say to", "speak"]),
      say("What did she ___ to you?", ["say", "tell", "told", "speak"]),
    ],
  },
  {
    title: "Reported questions",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct reported question.",
    questions: [
      say("«Have you always lived in Edinburgh?» He asked me …", ["if I'd always lived in Edinburgh.", "had I always lived in Edinburgh.", "if had I always lived in Edinburgh?", "that I'd always lived in Edinburgh."]),
      say("«When did you learn to drive?» She wanted to know …", ["when I'd learnt to drive.", "when did I learn to drive.", "when had I learnt to drive?", "if when I learnt to drive."]),
      say("«What time does the film start?» Eva asked me …", ["what time the film started.", "what time does the film start.", "what time did the film start.", "if what time the film started."]),
      say("«Why haven't you replied?» I asked Oliver …", ["why he hadn't replied.", "why hadn't he replied.", "why he didn't replied.", "if why he hadn't replied."]),
      say("«Can I come with you?» Michelle asked us …", ["if she could come with us.", "could she come with us.", "if could she come with us.", "that she could come with us."]),
      say("«Do you binge-watch?» The survey asked people …", ["whether they binge-watched.", "do they binge-watch.", "whether did they binge-watch.", "that they binge-watched."]),
    ],
  },
  {
    title: "Grammar sentences",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear three pairs of sentences: a direct sentence, then the reported one. Choose the missing words.",
    questions: [
      gaps(track("gr-11.1"), [
        ["«I arrived at 6.00 p.m.» He told me ___ at 6.00 p.m.", "he'd arrived", "he arrived", "I'd arrived"],
        ["«Have you always lived in Edinburgh?» He asked me if ___ in Edinburgh.", "I'd always lived", "had I always lived", "I always live"],
        ["«When did you learn to drive?» She wanted to know when ___ to drive.", "I'd learnt", "did I learn", "I learn"],
      ]),
    ],
  },
  {
    title: "Report the conversation",
    skill: "Grammar",
    kind: "type",
    instructions: "Report what was said. Write only the missing words.",
    questions: written([
      ["Elena: «You look tired.» → Elena told Lucas he ___ tired.", "looked"],
      ["Elena: «Are you OK?» → She asked him if he ___ OK.", "was"],
      ["Lucas: «I didn't get much sleep last night.» → He said he ___ much sleep the night before.", "hadn't got|had not got|hadn't gotten"],
      ["Elena: «Did you go out?» → She asked him if he ___ out.", "had gone|'d gone"],
      ["Lucas: «I was watching Sherlock.» → He said he ___ Sherlock.", "had been watching|'d been watching"],
      ["Lucas: «I'll bring it in for you tomorrow.» → He said he ___ it in for her the next day.", "would bring|'d bring"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("He *said me he never watched TV.", "say + no person: He told me … / He said …"),
      mistake("She asked me where *was I going.", "Reported question: where I was going."),
      mistake("He asked me *that I liked sitcoms.", "Yes/no question: if / whether."),
      mistake("She wanted to know what time *did the film start.", "what time the film started."),
      mistake("He told us he'd be there *tomorrow — and that was last week.", "Reported later → the next day."),
      mistake("Sarah says that she *was going to be late. (she says it now)", "Present reporting verb → no change: she's going to be late."),
      mistake("I asked him *do he binge-watch.", "if he binge-watched."),
      mistake("We watched three episodes *back-on-back.", "back-to-back."),
      mistake("I hate the *commerce breaks in films.", "commercial breaks."),
      mistake("My brother is a real couch *tomato.", "couch potato."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "He told me he'd arrived at six.",
      "She asked me if I'd always lived there.",
      "She wanted to know when I'd learnt to drive.",
      "They said that they binge-watched every weekend.",
      "We watched three episodes back-to-back.",
      "Streaming has transformed our viewing habits.",
      "I like dramas with complex characters.",
      "The couch potato has woken up.",
    ]),
  },
  {
    title: "Talk about TV",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What did Kenji say about binge-watching?", ["He said he had once stayed up all night watching a drama.", "He said me he once stayed up all night.", "He told that he stayed up all night.", "He said he has once stay up all night."]),
      say("What did she ask you?", ["She asked me what I usually watched.", "She asked me what did I usually watch.", "She asked what do I watch.", "She said me what I watched."]),
      say("Do you watch live TV?", ["Hardly ever — I stream everything now.", "Hardly ever — I'm streaming everything yesterday.", "Hardly ever — I streamed everything tomorrow.", "Hardly — I stream everything ago."]),
      say("What kind of programmes do you like?", ["Drama series with a gripping plot.", "Drama series with a gripped plot.", "Dramas series with gripping plots ago.", "Drama serial with grip plot."]),
      say("Why do you binge-watch?", ["It's easier to follow complex storylines.", "It's easier to follow complexity storylines.", "It's easy following complex story line.", "It's easier follow complex storylines."]),
      say("Did he tell you about the party?", ["Yes, he told me it would be on Saturday.", "Yes, he said me it would be on Saturday.", "Yes, he told it will be Saturday.", "Yes, he say me it's Saturday."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "He told me he'd arrived at six.",
      "He asked me if I'd always lived in Edinburgh.",
      "She wanted to know when I'd learnt to drive.",
      "We watched three episodes back-to-back.",
      "The couch potato has woken up.",
      "Streaming has transformed our viewing habits.",
      "binge-watching",
      "respondents",
      "subscription",
      "commercial breaks",
    ]),
  },
];
