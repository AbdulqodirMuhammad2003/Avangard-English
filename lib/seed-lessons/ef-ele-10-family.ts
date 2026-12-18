/**
 * EF-ELE (English File Elementary), 10-dars — «Family photos».
 * Oila a'zolari (grandmother, uncle, niece, sister-in-law …), Whose…?
 * Grammatika: egalik 's (Jake's sister, my parents' house), Whose…?
 * English File 4th ed. Elementary, 4A asosida: tinglash mashqlarida kitob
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

export const EF_ELE_10_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("👴", "grandfather", "ˈɡrænfɑːðə|grenfaaza", "ot", "Bobo", "Your mother's or father's father.", "My grandfather is 80.", "Bobom 80 yoshda."),
      w("👵", "grandmother", "ˈɡrænmʌðə|grenmaza", "ot", "Buvi", "Your mother's or father's mother.", "My mother's mother is my grandmother.", "Onamning onasi — mening buvim."),
      w("🧓", "grandparents", "ˈɡrænpeərənts|grenpearants", "ot", "Bobo va buvi", "Your grandfather and grandmother.", "My grandparents live in a village.", "Bobom va buvim qishloqda yashaydi."),
      w("👨", "father", "ˈfɑːðə|faaza", "ot", "Ota", "Your male parent.", "My father is a doctor.", "Otam shifokor."),
      w("👩", "mother", "ˈmʌðə|maza", "ot", "Ona", "Your female parent.", "Who's that? — My mother.", "Bu kim? — Onam."),
      w("👪", "parents", "ˈpeərənts|pearants", "ot", "Ota-ona", "Your mother and father.", "I live with my parents.", "Ota-onam bilan yashayman."),
      w("🤵", "husband", "ˈhʌzbənd|hazband", "ot", "Er", "The man a woman is married to.", "Jess's husband is a police officer.", "Jessning eri politsiyachi."),
      w("👰", "wife", "waɪf|wayf", "ot", "Xotin", "The woman a man is married to.", "Tim's wife is a teacher.", "Timning xotini o'qituvchi."),
      w("👦", "son", "sʌn|san", "ot", "O'g'il", "Your male child.", "My brother and his son live in London.", "Akam va uning o'g'li Londonda yashaydi."),
      w("👧", "daughter", "ˈdɔːtə|doota", "ot", "Qiz (farzand)", "Your female child.", "She's Meryl Streep's daughter.", "U Meril Stripning qizi."),
      w("🧒", "children", "ˈtʃɪldrən|childran", "ot", "Bolalar, farzandlar", "Sons and daughters.", "He's married with three children.", "U uylangan, uchta farzandi bor."),
      w("👱‍♂️", "brother", "ˈbrʌðə|braza", "ot", "Aka, uka", "A boy or man with the same parents as you.", "I'm not famous, but my brother is.", "Men mashhur emasman, lekin akam mashhur."),
      w("👱‍♀️", "sister", "ˈsɪstə|sista", "ot", "Opa, singil", "A girl or woman with the same parents as you.", "She's Jake Gyllenhaal's sister.", "U Jeyk Gillenholning opasi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🧔", "uncle", "ˈʌŋkl|ankl", "ot", "Amaki, tog'a", "Your father's or mother's brother.", "My father's brother is my uncle.", "Otamning akasi — mening amakim."),
      w("👩‍🦰", "aunt", "ɑːnt|aant", "ot", "Amma, xola", "Your father's or mother's sister.", "My aunt lives in Bukhara.", "Xolam Buxoroda yashaydi."),
      w("🧑‍🤝‍🧑", "cousin", "ˈkʌzn|kazn", "ot", "Amakivachcha, xolavachcha", "The child of your aunt or uncle.", "My aunt's child is my cousin.", "Xolamning farzandi — mening xolavachcham."),
      w("👦", "nephew", "ˈnefjuː|nefyuu", "ot", "Jiyan (o'g'il)", "The son of your brother or sister.", "My sister's son is my nephew.", "Opamning o'g'li — mening jiyanim."),
      w("👧", "niece", "niːs|niis", "ot", "Jiyan (qiz)", "The daughter of your brother or sister.", "She's my niece — my brother's daughter.", "U mening jiyanim — akamning qizi."),
      w("💑", "boyfriend", "ˈbɔɪfrend|boyfrend", "ot", "Yigit (sevgan yigit)", "A man you love but are not married to.", "That's my boyfriend, Mark.", "Bu mening yigitim, Mark."),
      w("💁‍♀️", "girlfriend", "ˈɡɜːlfrend|goolfrend", "ot", "Qiz (sevgan qiz)", "A woman you love but are not married to.", "My brother's girlfriend is from Spain.", "Akamning qizi (sevgilisi) Ispaniyadan."),
      w("🤝", "partner", "ˈpɑːtnə|paatna", "ot", "Hayot sherigi", "The person you live with but are not married to.", "Tom and his partner live in a flat.", "Tom va uning sherigi kvartirada yashaydi."),
      w("👩‍👦", "sister-in-law", "ˈsɪstər ɪn lɔː|sistar in loo", "ot", "Kelinoyi, qaynsingil, ovsin", "Your brother's wife, or your husband's or wife's sister.", "This is my sister-in-law, Miriam.", "Bu kelinoyim, Miriam."),
      w("👨‍👦", "brother-in-law", "ˈbrʌðər ɪn lɔː|brazar in loo", "ot", "Pochcha, qaynog'a", "Your sister's husband, or your husband's or wife's brother.", "My brother-in-law is a lawyer.", "Pochcham huquqshunos."),
      w("👵", "mother-in-law", "ˈmʌðər ɪn lɔː|mazar in loo", "ot", "Qaynona", "The mother of your husband or wife.", "My mother-in-law cooks fantastic plov.", "Qaynonam ajoyib palov pishiradi."),
      w("👴", "father-in-law", "ˈfɑːðər ɪn lɔː|faazar in loo", "ot", "Qaynota", "The father of your husband or wife.", "My father-in-law is retired.", "Qaynotam nafaqada."),
      w("☝️", "only child", "ˌəʊnli ˈtʃaɪld|ounli chayld", "ibora", "Yolg'iz farzand", "A person with no brothers or sisters.", "I'm an only child. I don't have brothers or sisters.", "Men yolg'iz farzandman. Aka-ukam, opa-singlim yo'q."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("💍", "married", "ˈmærid|merid", "sifat", "Turmush qurgan, uylangan", "With a husband or wife.", "Miriam is married to my brother Tim.", "Miriam akam Timga turmushga chiqqan."),
      w("⭐", "famous", "ˈfeɪməs|feymas", "sifat", "Mashhur", "Known by a lot of people.", "It isn't easy to have a famous brother.", "Mashhur akaga ega bo'lish oson emas."),
      w("⬆️", "older", "ˈəʊldə|oulda", "sifat", "Katta (yoshi)", "Born before another person.", "My older sister is 35.", "Opam 35 yoshda."),
      w("👀", "look like", "ˈlʊk laɪk|luk layk", "ibora", "O'xshamoq", "Be similar to another person.", "Do you look like your mother?", "Onangga o'xshaysanmi?"),
      w("❓", "Whose", "huːz|huuz", "so'roq so'z", "Kimning?", "A question word: which person has it?", "Whose bag is it? — It's Anna's.", "Bu kimning sumkasi? — Annaning."),
      w("💍", "ring", "rɪŋ|ring", "ot", "Uzuk", "A piece of jewellery for your finger.", "Whose ring is it?", "Bu kimning uzugi?"),
      w("⌚", "watch", "wɒtʃ|woch", "ot", "Qo'l soat", "A small clock you wear on your arm.", "It's my father's watch.", "Bu otamning soati."),
      w("🎀", "bow tie", "ˌbəʊ ˈtaɪ|bou tay", "ot", "Kapalak galstuk", "A short tie for special parties.", "It's Morgan Freeman's bow tie.", "Bu Morgan Frimanning kapalak galstugi."),
      w("💔", "ex-wife", "ˌeks ˈwaɪf|eks wayf", "ot", "Sobiq xotin", "A woman who was your wife before.", "His ex-wife is also very famous.", "Uning sobiq xotini ham juda mashhur."),
      w("👶", "grandchildren", "ˈɡræntʃɪldrən|grenchildran", "ot", "Nevaralar", "The children of your son or daughter.", "My grandparents have ten grandchildren.", "Bobom va buvimning o'nta nevarasi bor."),
      w("🎉", "wedding", "ˈwedɪŋ|weding", "ot", "To'y (nikoh to'yi)", "The day when two people get married.", "When's the wedding?", "To'y qachon?"),
      w("📱", "Who's that", "ˌhuːz ˈðæt|huuz zet", "ibora", "Bu kim?", "Ask about a person in a photo.", "Who's that? — That's Yolanda. She's my sister.", "Bu kim? — Bu Yolanda. U mening opam."),
    ],
  },
];

const FAMOUS = `MY SISTER IS A STAR
Lola is 28. She's an accountant and she lives in Leeds with her partner, Sam. She has a normal life — but her older sister, Kate, is a famous singer.
"People often ask me questions about Kate," says Lola. "What's her boyfriend's name? Where does she live? Is she nice? I always say: she's my sister, and she's very nice!"
Kate's life is very different. She travels all over the world and she doesn't have a lot of free time. "But every December Kate comes home to our parents' house," says Lola. "My mother cooks, my father plays the guitar, and Kate sings with my nephew and niece. For one week she isn't a star — she's just Kate."`;
const read = reading(FAMOUS);
const tf = trueFalse(FAMOUS);

export const EF_ELE_10_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen. Choose what you hear.",
    questions: [
      listen("She's my niece.", ["She's my niece.", "She's my nice.", "She's my nephew.", "She's my aunt."]),
      listen("Whose bag is it?", ["Whose bag is it?", "Who's bag is it?", "Whose bags are they?", "Who has a bag?"]),
      listen("It's my brother's car.", ["It's my brother's car.", "It's my brothers' car.", "It's my brother car.", "It's my mother's car."]),
      listen("My cousin lives in London.", ["My cousin lives in London.", "My cousins live in London.", "My uncle lives in London.", "My cousin leaves London."]),
      listen("This is my sister-in-law.", ["This is my sister-in-law.", "This is my sister and Lola.", "This is my mother-in-law.", "This is my sister."]),
      listen("He's married with three children.", ["He's married with three children.", "He's married with two children.", "He's married with three daughters.", "He married three children."]),
    ],
  },
  {
    title: "Famous families",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen. Who are these people in the famous families?",
    questions: [
      hearing(track("4.1"))("He's Carey Mulligan's ___.", ["husband", "brother", "son", "father"]),
      hearing(track("4.1"))("She's Meryl Streep's ___.", ["daughter", "sister", "wife", "niece"]),
      hearing(track("4.1"))("She's Jake Gyllenhaal's ___.", ["sister", "wife", "daughter", "cousin"]),
      hearing(track("4.1"))("He's Mary-Kate Olsen's ___.", ["husband", "brother", "father", "son"]),
    ],
  },
  {
    title: "Grace's photos",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Grace shows her friend Anna photos on her phone. Listen and answer the questions.",
    questions: [
      hearing(track("4.6"))("Who's Mark?", ["Grace's boyfriend", "Grace's brother", "Grace's husband", "Grace's cousin"]),
      hearing(track("4.6"))("How old is Mark?", ["26", "36", "16", "35"]),
      hearing(track("4.6"))("What does Mark do?", ["He's a medical student.", "He's a doctor.", "He's a lawyer.", "He's a teacher."]),
      hearing(track("4.6"))("Who's Celia?", ["Grace's sister", "Grace's sister-in-law", "Grace's mother", "Grace's niece"]),
      hearing(track("4.6"))("Where do Celia and her children live?", ["In Chile", "In London", "In Spain", "In Mexico"]),
      hearing(track("4.6"))("Who's Miriam?", ["Grace's sister-in-law — her brother Tim's wife", "Grace's sister", "Grace's aunt", "Tim's sister"]),
      hearing(track("4.6"))("What do Tim and Miriam do?", ["Tim's a lawyer and Miriam's a teacher.", "Tim's a teacher and Miriam's a lawyer.", "They're both doctors.", "Tim's a student and Miriam's a nurse."]),
      hearing(track("4.6"))("What does Grace say about a wedding?", ["No, thanks! I'm too young!", "It's in June.", "It's next year.", "Yes, soon!"]),
    ],
  },
  {
    title: "Who's who in the family?",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the family word.",
    questions: written([
      ["your mother's mother → my ___", "grandmother"],
      ["your father's brother → my ___", "uncle"],
      ["your brother's daughter → my ___", "niece"],
      ["your aunt's child → my ___", "cousin"],
      ["your wife's brother → my ___", "brother-in-law"],
      ["your niece's brother → my ___", "nephew"],
      ["your husband's mother → my ___", "mother-in-law"],
    ]),
  },
  {
    title: "Man and woman",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the male and female words.",
    questions: pairs([
      ["father|mother", "son|daughter", "uncle|aunt", "nephew|niece"],
      ["husband|wife", "brother|sister", "grandfather|grandmother", "boyfriend|girlfriend"],
    ]),
  },
  {
    title: "Possessive 's",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct option.",
    questions: [
      say("This is ___ car.", ["my father's", "my fathers", "my father", "of my father"]),
      say("___ name is Mark.", ["Grace's boyfriend's", "Grace boyfriend's", "Grace's boyfriend", "The boyfriend of Grace"]),
      say("This is my ___ house. (my mother + my father)", ["parents'", "parent's", "parents", "parents's"]),
      say("Is that ___ bag?", ["Anna's", "Annas", "Anna", "Annas'"]),
      say("They're my ___ toys. (I have two children.)", ["children's", "childrens'", "childrens", "children"]),
      say("___ ring is it? — It's Kate's.", ["Whose", "Who's", "Who", "Which's"]),
      say("___ that? — My sister.", ["Who's", "Whose", "Who", "Who are"]),
    ],
  },
  {
    title: "'s = is or possessive?",
    skill: "Grammar",
    kind: "choice",
    instructions: "What is 's in the sentence: is or possessive?",
    questions: [
      say("Tim's a lawyer.", ["is", "possessive"]),
      say("Tim's wife is a teacher.", ["possessive", "is"]),
      say("My sister's very nice.", ["is", "possessive"]),
      say("My sister's name is Celia.", ["possessive", "is"]),
      say("Who's that?", ["is", "possessive"]),
      say("It's Morgan Freeman's bow tie.", ["possessive", "is"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("This is the car of *my father.", "Use 's for people: my father's car."),
      mistake("*Who's bag is this?", "Whose = of which person: Whose bag is this?"),
      mistake("My *brother wife is a doctor.", "Add 's: my brother's wife."),
      mistake("Whose watch is it? — It's *Marks.", "It's Mark's (apostrophe + s)."),
      mistake("My parents *lives in Chile.", "parents = they → live."),
      mistake("She's my niece — my brother's *son.", "A niece is a daughter: my brother's daughter."),
    ],
  },
  {
    title: "My sister is a star",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Answer the questions.",
    questions: [
      read("What does Lola do?", ["She's an accountant.", "She's a singer.", "She's a teacher.", "She's a journalist."]),
      read("Who is Sam?", ["Lola's partner", "Lola's brother", "Kate's boyfriend", "Lola's nephew"]),
      read("Who is Kate?", ["Lola's older sister", "Lola's younger sister", "Lola's cousin", "Lola's mother"]),
      read("When does Kate come home?", ["Every December", "Every summer", "Every weekend", "Never"]),
      read("Who plays the guitar?", ["Lola's father", "Kate", "Lola", "Lola's nephew"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Lola has a normal life.", true),
      tf("People ask Lola questions about Kate.", true),
      tf("Kate has a lot of free time.", false, "She doesn't have a lot of free time."),
      tf("Kate comes home to her parents' house.", true),
      tf("Kate sings with her children.", false, "She sings with her nephew and niece (Lola's children)."),
    ],
  },
  {
    title: "The letter o",
    skill: "Pronunciation",
    kind: "choice",
    instructions: "Which word has the same o sound as the first word?",
    questions: [
      say("mother /ʌ/", ["money", "doctor", "phone", "two"]),
      say("son /ʌ/", ["one", "no", "job", "who"]),
      say("phone /əʊ/", ["home", "come", "strong", "do"]),
      say("clock /ɒ/", ["job", "go", "mother", "who"]),
      say("do /uː/", ["who", "don't", "London", "model"]),
      say("cousin /ʌ/", ["London", "Scotland", "go", "strong"]),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "She's my niece, my brother's daughter.",
      "Whose bag is it?",
      "This is my parents' house.",
      "Who's that? It's my boyfriend.",
      "My sister-in-law is a teacher.",
      "Do you look like your mother?",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Who's that? — My mother.",
      "She's very young!",
      "My brother and his son live in London.",
      "Whose watch is it? — It's my father's.",
      "I'm an only child.",
      "She's my niece, my brother's daughter.",
    ]),
  },
];
