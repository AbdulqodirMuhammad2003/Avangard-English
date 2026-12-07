/**
 * B1, 1-dars — «Do you live in the past, present or future?». Kundalik
 * hayot iboralari (do housework, have a lie-in, make a to-do list …) va
 * vaqt turlari (past / present / future people).
 * Grammatika: savol shakllari (do / does / did, be, oxiridagi predlog).
 * Navigate B1, 1.1 asosida: tinglash mashqlarida kitob treklari (yopiq
 * ombordan), lug'at misollari kitob Wordlist'idan yoki unga yaqin; mashq
 * matnlari o'zimizniki. Mashqlar inglizcha.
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
  trueFalse,
  w,
  written,
  type Rounds,
} from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_01_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🏃", "do some exercise", "ˌduː sʌm ˈeksəsaɪz|duu sam eksasayz", "ibora", "Biroz jismoniy mashq qilmoq", "Move your body to stay fit.", "You should do some exercise every day.", "Har kuni biroz jismoniy mashq qilishingiz kerak."),
      w("🧹", "do the housework", "ˌduː ðə ˈhaʊswɜːk|duu za hauswook", "ibora", "Uy ishlarini qilmoq", "Clean and tidy your home.", "I'm going to do the housework after lunch.", "Tushlikdan keyin uy ishlarini qilaman."),
      w("🛒", "do the shopping", "ˌduː ðə ˈʃɒpɪŋ|duu za shoping", "ibora", "Oziq-ovqat xarid qilmoq", "Buy the food you need for the week.", "I usually do the shopping on Saturday.", "Odatda shanba kuni oziq-ovqat xarid qilaman."),
      w("📝", "make a to-do list", "ˌmeɪk ə təˈduː lɪst|meyk a taduu list", "ibora", "Qilinadigan ishlar ro'yxatini tuzmoq", "Write down the things you need to do.", "I always make a to-do list in the morning.", "Ertalab doim qilinadigan ishlar ro'yxatini tuzaman."),
      w("🗓️", "make future plans", "ˌmeɪk ˌfjuːtʃə ˈplænz|meyk fyuucha plenz", "ibora", "Kelajak rejalarini tuzmoq", "Decide what you want to do later in life.", "Future types often make future plans.", "Kelajakka yo'naltirilgan odamlar ko'pincha kelajak rejalarini tuzadi."),
      w("👵", "spend time with relatives", "ˌspend ˈtaɪm wɪð ˈrelətɪvz|spend taym wiz relativz", "ibora", "Qarindoshlar bilan vaqt o'tkazmoq", "Be together with members of your family.", "I like to spend time with relatives at the weekend.", "Dam olish kunlari qarindoshlar bilan vaqt o'tkazishni yoqtiraman."),
      w("🏠", "stay in", "ˌsteɪ ˈɪn|stey in", "ibora", "Uyda qolmoq", "Not go out; stay at home.", "I'm tired, so I'm going to stay in for the evening.", "Charchadim, shuning uchun kechqurun uyda qolaman."),
      w("😴", "have a lie-in", "ˌhæv ə ˈlaɪ ɪn|hev a lay in", "ibora", "Ertalab uzoq uxlamoq", "Stay in bed later than usual in the morning.", "Are you going to have a lie-in on Sunday?", "Yakshanba kuni ertalab uzoq uxlaysanmi?"),
      w("🌙", "have an early night", "ˌhæv ən ˌɜːli ˈnaɪt|hev an ooli nayt", "ibora", "Erta uxlamoq", "Go to bed earlier than usual.", "I'm going to have an early night.", "Bugun erta uxlayman."),
      w("🍽️", "have a family meal", "ˌhæv ə ˌfæməli ˈmiːl|hev a femali miil", "ibora", "Oila bilan birga ovqatlanmoq", "Eat together with your family.", "We have a family meal every Friday.", "Har juma oila bilan birga ovqatlanamiz."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🛏️", "go to bed late", "ˌɡəʊ tə ˌbed ˈleɪt|gou ta bed leyt", "ibora", "Kech yotmoq", "Go to sleep late at night.", "I try not to go to bed late during the week.", "Hafta davomida kech yotmaslikka harakat qilaman."),
      w("🚌", "go on a trip", "ˌɡəʊ ɒn ə ˈtrɪp|gou on a trip", "ibora", "Sayohatga chiqmoq", "Travel somewhere for a short time.", "We usually go on a trip in the summer.", "Odatda yozda sayohatga chiqamiz."),
      w("🛍️", "go shopping", "ˌɡəʊ ˈʃɒpɪŋ|gou shoping", "ibora", "Do'konlarni aylanmoq", "Go to shops to buy things like clothes.", "She likes to go shopping with her friends.", "U dugonalari bilan do'konlarni aylanishni yoqtiradi."),
      w("💬", "chat with friends online", "ˌtʃæt wɪð ˌfrendz ɒnˈlaɪn|chet wiz frendz onlayn", "ibora", "Do'stlar bilan internetda yozishmoq", "Talk to friends on the internet.", "I like to chat with friends online.", "Do'stlar bilan internetda yozishishni yoqtiraman."),
      w("🥗", "eat healthy food", "ˌiːt ˌhelθi ˈfuːd|iit helsi fuud", "ibora", "Foydali ovqat yemoq", "Eat food that is good for your body.", "Future types eat healthy food and exercise regularly.", "Kelajakka yo'naltirilganlar foydali ovqat yeydi va muntazam mashq qiladi."),
      w("🎉", "have fun", "ˌhæv ˈfʌn|hev fan", "ibora", "Maza qilmoq, xursand vaqt o'tkazmoq", "Enjoy yourself.", "I like to have fun with my friends.", "Do'stlarim bilan maza qilishni yoqtiraman."),
      w("😀", "have a good time", "ˌhæv ə ˌɡʊd ˈtaɪm|hev a gud taym", "ibora", "Yaxshi vaqt o'tkazmoq", "Enjoy an event or activity.", "I hope you have a good time at the party.", "Ziyofatda yaxshi vaqt o'tkazasiz degan umiddaman."),
      w("😓", "busy", "ˈbɪzi|bizi", "sifat", "Band", "Having a lot of things to do.", "My life is too busy. I need more time.", "Hayotim juda band. Ko'proq vaqt kerak."),
      w("⚖️", "balance", "ˈbæləns|belans", "ot", "Muvozanat", "A state where things are equal.", "You should try to have an equal balance of all three.", "Uchalasi o'rtasida teng muvozanat bo'lishiga harakat qilish kerak."),
      w("💪", "lifestyle", "ˈlaɪfstaɪl|layfstayl", "ot", "Turmush tarzi", "The way you live: food, sport, habits.", "Present types don't have a healthy lifestyle.", "Bugun bilan yashovchilarning turmush tarzi sog'lom emas."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🕰️", "the good old days", "ðə ˌɡʊd ˌəʊld ˈdeɪz|za gud ould deyz", "ibora", "Eski yaxshi kunlar", "A time in the past that seems better than now.", "Past types sometimes miss the good old days.", "O'tmishga yo'naltirilganlar ba'zan eski yaxshi kunlarni sog'inadi."),
      w("😟", "worry about", "ˈwʌri əˌbaʊt|wari abaut", "fe'l", "…dan xavotirlanmoq", "Think about problems and feel nervous.", "Do you worry about the future?", "Kelajakdan xavotirlanasizmi?"),
      w("🙅", "avoid", "əˈvɔɪd|avoyd", "fe'l", "…dan qochmoq", "Try not to do something.", "Present types avoid doing difficult or boring things.", "Bugun bilan yashovchilar qiyin yoki zerikarli ishlardan qochadi."),
      w("💰", "save", "seɪv|seyv", "fe'l", "Pul yig'moq, tejamoq", "Keep money to use later.", "Future people save money and plan for a better future.", "Kelajakka yo'naltirilganlar pul yig'adi va yaxshiroq kelajakni rejalashtiradi."),
      w("🏆", "successful", "səkˈsesfl|saksesfl", "sifat", "Muvaffaqiyatli", "Getting good results in work or study.", "Future people are usually more successful in work and study.", "Kelajakka yo'naltirilganlar odatda ish va o'qishda muvaffaqiyatliroq."),
      w("🧠", "psychologist", "saɪˈkɒlədʒɪst|saykolajist", "ot", "Psixolog", "A person who studies how people think and act.", "The psychologist describes three types of people.", "Psixolog odamlarning uch turini tasvirlaydi."),
      w("📋", "questionnaire", "ˌkwestʃəˈneə|kweschanea", "ot", "So'rovnoma", "A list of questions to find out what people think.", "Work with a partner and do the questionnaire together.", "Sherigingiz bilan so'rovnomani birga to'ldiring."),
      w("🎂", "family events", "ˌfæməli ɪˈvents|femali ivents", "ibora", "Oilaviy tadbirlar", "Parties and meetings for the family.", "Do you enjoy family events, like birthday parties?", "Tug'ilgan kun kabi oilaviy tadbirlarni yoqtirasizmi?"),
      w("⏰", "appointment", "əˈpɔɪntmənt|apoyntmant", "ot", "Uchrashuv (belgilangan vaqt)", "A time you arrange to meet someone, e.g. a doctor.", "I have a dentist appointment at four o'clock.", "Soat to'rtda tish shifokori qabulim bor."),
      w("📸", "look at old photos", "ˌlʊk ət ˌəʊld ˈfəʊtəʊz|luk at ould foutouz", "ibora", "Eski suratlarni ko'rmoq", "Look at pictures from the past.", "How often do you look at old photos or videos?", "Eski surat yoki videolarni qanchalik tez-tez ko'rasiz?"),
    ],
  },
];

const ARTICLE = `WHAT TIME TYPE ARE YOU?
A psychologist says there are three types of people: past, present and future people.
Past people love remembering the old days. They spend a lot of time with their family, but they often worry about changes and don't like trying new things.
Present people want to feel good now. They like doing fun things with fun people, but they don't usually have a healthy lifestyle, and they avoid difficult or boring jobs.
Future people work hard, save money and plan for a better future. They eat well, exercise and are usually successful at work and school. The problem? They don't enjoy their free time because they are always thinking about the next thing.
Most of us are mainly one type, but we are all sometimes the other types too. The best idea is to have a balance of all three.`;
const read = reading(ARTICLE);
const tf = trueFalse(ARTICLE);

export const B1_01_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("Who do you live with?", ["Who do you live with?", "Who did you live with?", "Who are you live with?", "Who do you leave with?"]),
      listen("How often are you late for appointments?", ["How often are you late for appointments?", "How often do you late for appointments?", "How often were you late for appointments?", "How often are you late for apartments?"]),
      listen("What time did you go to bed last night?", ["What time did you go to bed last night?", "What time do you go to bed last night?", "What time did you go to bed last week?", "What time did you went to bed last night?"]),
      listen("Are you tired today?", ["Are you tired today?", "Do you tired today?", "Were you tired today?", "Are you tired to say?"]),
      listen("I'm going to have an early night.", ["I'm going to have an early night.", "I'm going to have an early flight.", "I'm going to have a late night.", "I'm going to have an early nap."]),
      listen("Are you going to have a lie-in on Sunday?", ["Are you going to have a lie-in on Sunday?", "Are you going to have a lie-in on Monday?", "Are you going to have a line on Sunday?", "Did you have a lie-in on Sunday?"]),
      listen("housework", ["housework", "homework", "housewife", "household"]),
      listen("relatives", ["relatives", "relations", "relaxes", "related"]),
      listen("questionnaire", ["questionnaire", "question", "millionaire", "questioner"]),
    ],
  },
  {
    title: "Verbs and nouns",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the verbs to the nouns.",
    questions: pairs([
      ["spend|time with relatives", "stay|in for the evening", "make|a to-do list", "chat|with friends online"],
      ["do|the housework", "eat|healthy food", "go|on a trip", "have|a lie-in"],
      ["do|some exercise", "make|future plans", "have|an early night", "go|to bed late"],
    ]),
  },
  {
    title: "do, make, have or go?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct verb.",
    questions: [
      say("I usually ___ the shopping on Saturday morning.", ["do", "make", "have", "go"]),
      say("Let's ___ a family meal on Sunday.", ["have", "do", "make", "go"]),
      say("I always ___ a to-do list before work.", ["make", "do", "have", "go"]),
      say("We often ___ on a trip in the summer.", ["go", "do", "have", "make"]),
      say("You look tired. Why don't you ___ an early night?", ["have", "do", "go", "make"]),
      say("She ___ some work at the weekend.", ["does", "makes", "has", "goes"]),
      say("Did you ___ a good time at the party?", ["have", "make", "do", "go"]),
      say("My sister ___ shopping every Saturday.", ["goes", "does", "makes", "has"]),
      say("I need to ___ my homework tonight.", ["do", "make", "have", "go"]),
      say("They ___ future plans together.", ["make", "do", "go", "have"]),
    ],
  },
  {
    title: "Daily life phrases",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to the verbs and phrases. Answer the questions.",
    questions: [
      hearing(track("1.1"))("Which verb goes with «a to-do list»?", ["make", "do", "have", "go"]),
      hearing(track("1.1"))("Which verb goes with «time with relatives»?", ["spend", "do", "have", "stay"]),
      hearing(track("1.1"))("Which verb goes with «in for the evening»?", ["stay", "go", "have", "spend"]),
      hearing(track("1.1"))("Which verb goes with «a lie-in»?", ["have", "make", "do", "go"]),
      hearing(track("1.1"))("Which verb goes with «with friends online»?", ["chat", "go", "eat", "spend"]),
      hearing(track("1.1"))("Which verb goes with «healthy food»?", ["eat", "have", "make", "do"]),
    ],
  },
  {
    title: "What time type are you?",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the text. Choose the correct answer.",
    questions: [
      read("How many types of people does the psychologist describe?", ["Three", "Two", "Four", "Five"]),
      read("What do past people enjoy?", ["Remembering the old days", "Trying new things", "Saving money", "Doing exercise"]),
      read("What is a problem for present people?", ["They don't have a healthy lifestyle.", "They worry about changes.", "They work too hard.", "They don't have fun."]),
      read("Why don't future people enjoy their free time?", ["They are always thinking about the next thing.", "They don't have any money.", "They spend all their time with family.", "They avoid boring things."]),
      read("What is the best idea, according to the text?", ["To have a balance of all three types", "To be a future type", "To be a present type", "To forget the past"]),
    ],
  },
  {
    title: "True or false?",
    skill: "Reading",
    kind: "truefalse",
    instructions: "Read the text again. Are the sentences true or false?",
    questions: [
      tf("Past people spend a lot of time with their family.", true),
      tf("Past people love trying new things.", false, "They don't like trying new things."),
      tf("Present people like doing fun things.", true),
      tf("Future people are usually successful at work and school.", true),
      tf("Future people relax a lot in their free time.", false, "They don't enjoy their free time."),
      tf("Everybody is only one type all the time.", false, "We are all sometimes the other types too."),
    ],
  },
  {
    title: "Questions in order",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear eight questions. Choose the missing words.",
    questions: [
      gaps(track("1.3"), [
        ["Who do you live ___?", "with", "for", "to"],
        ["What kind of music do you listen ___?", "to", "at", "for"],
        ["How often ___ you late for appointments?", "are", "do", "did"],
        ["Do you enjoy ___ to museums?", "going", "go", "to go"],
        ["What time ___ you go to bed last night?", "did", "do", "were"],
        ["___ you tired today?", "Are", "Do", "Did"],
        ["How much time do you ___ on Facebook?", "spend", "spent", "make"],
        ["When did you last ___ fun?", "have", "had", "make"],
      ]),
    ],
  },
  {
    title: "Question words",
    skill: "Grammar",
    kind: "match",
    instructions: "Match the question beginnings to the answers.",
    questions: pairs([
      ["How much is it?|$30", "How often do you swim?|every day", "How many brothers have you got?|two", "What time does it start?|seven o'clock"],
      ["What kind of films do you like?|comedies", "Who do you live with?|my parents", "Where are you from?|Spain", "Why are you late?|I missed the bus"],
    ]),
  },
  {
    title: "Auxiliary or be?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct word.",
    questions: [
      say("___ you enjoy family events?", ["Do", "Are", "Does", "Is"]),
      say("When ___ you last see your grandparents?", ["did", "were", "do", "are"]),
      say("___ you interested in your parents' stories?", ["Are", "Do", "Does", "Did"]),
      say("Who ___ your favourite relative?", ["is", "does", "do", "did"]),
      say("How often ___ your brother play football?", ["does", "do", "is", "are"]),
      say("Where ___ you go for your holiday last year?", ["did", "were", "do", "was"]),
      say("___ he at home yesterday evening?", ["Was", "Did", "Does", "Is"]),
      say("What kind of music ___ your sister like?", ["does", "is", "do", "are"]),
      say("Why ___ our friends late?", ["are", "do", "does", "did"]),
      say("___ your husband buy you presents?", ["Does", "Is", "Do", "Are"]),
    ],
  },
  {
    title: "Write the question",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the question. Use the word in brackets.",
    questions: written([
      ["Anna gets up early. (When?) → ___ Anna get up?", "When does"],
      ["You saved a lot of money. (How much?) → ___ money did you save?", "How much"],
      ["They are worried about Tom. (Why?) → Why ___ worried about Tom?", "are they"],
      ["Your sister plays tennis with her friend. (Who … with?) → Who does your sister play tennis ___?", "with"],
      ["He was busy last weekend. → ___ busy last weekend?", "Was he"],
      ["You both like painting. → ___ you both like painting?", "Do"],
      ["She listens to jazz. (What kind of music?) → What kind of music does she listen ___?", "to"],
    ]),
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("Where *you do live?", "Auxiliary before the subject: Where do you live?"),
      mistake("Does your brother *likes football?", "No -s after does: Does he like …?"),
      mistake("*Do you are hungry?", "With be we don't use do: Are you hungry?"),
      mistake("What time *you did go to bed?", "did before the subject: What time did you go …?"),
      mistake("What music do you listen *at?", "listen to: What music do you listen to?"),
      mistake("How often *does you go to the gym?", "you → do: How often do you go …?"),
      mistake("Why *does our friends late?", "With be: Why are our friends late?"),
      mistake("Did you *enjoyed the concert?", "After did use the base form: enjoy."),
    ],
  },
  {
    title: "Make a question",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Who do you live with?",
      "What kind of music do you listen to?",
      "How often are you late for appointments?",
      "Do you enjoy going to museums?",
      "What time did you go to bed last night?",
      "How much time do you spend on Facebook?",
      "When did you last have fun?",
      "Are you interested in your parents' stories?",
    ]),
  },
  {
    title: "Past, present or future type?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Which time type does each person describe?",
    questions: [
      say("I make a to-do list every morning and save money every month.", ["future type", "past type", "present type"]),
      say("I love looking at old photos and I miss the good old days.", ["past type", "present type", "future type"]),
      say("I go to bed late and have fun with my friends every night.", ["present type", "past type", "future type"]),
      say("I spend a lot of time with relatives and I don't like changes.", ["past type", "future type", "present type"]),
      say("I eat healthy food and do some exercise every day.", ["future type", "present type", "past type"]),
      say("I avoid boring things — I just want to feel good now.", ["present type", "future type", "past type"]),
    ],
  },
  {
    title: "Your weekend",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("What are you doing this weekend?", ["I'm going to have a lie-in and then go shopping.", "I'm going to have a lie-in and then do shopping.", "I'm going to make a lie-in.", "I'm going to do an early night."]),
      say("Do you enjoy family events?", ["Yes, I love them.", "Yes, I'm love them.", "Yes, I do love.", "Yes, they enjoy."]),
      say("How often do you do exercise?", ["About three times a week.", "Since three weeks.", "Yes, I do.", "At the gym."]),
      say("Who do you spend most time with?", ["My friends from school.", "At the weekend.", "Very often.", "Because I like them."]),
      say("Why are you so tired?", ["I went to bed late last night.", "I go to bed late last night.", "I had an early night.", "I'm a future type."]),
      say("What kind of music do you listen to?", ["Mostly rock and pop.", "On my phone.", "Every evening.", "Yes, I listen."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "Who do you live with?",
      "What kind of music do you listen to?",
      "How often are you late for appointments?",
      "When did you last have fun?",
      "I'm going to have an early night.",
      "I always make a to-do list.",
      "I like to spend time with relatives.",
      "Are you going to have a lie-in on Sunday?",
    ]),
  },
];
