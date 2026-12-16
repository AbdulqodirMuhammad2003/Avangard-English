/**
 * B1, 21-dars — «The coldest city and a warm hotel». -ed / -ing sifatlar
 * (bored / boring), matnda takrorlamaslik (paraphrase), mehmonxonaga
 * joylashish, qisqa xabar yozish.
 * Navigate B1, 7.3–7.5 asosida: tinglash mashqlarida kitob treki, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; matnlar o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, hearing, listen, mistake, pairs, phrases, reading, say, sentences, stress, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_21_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("🤩", "exciting", "ɪkˈsaɪtɪŋ|iksayting", "sifat", "Hayajonli, qiziqarli", "Making you feel very happy and interested.", "It was a really exciting film.", "Bu juda hayajonli film edi."),
      w("😲", "surprised", "səˈpraɪzd|saprayzd", "sifat", "Hayron bo'lgan", "Feeling that you didn't expect something.", "I was surprised when she told us the news.", "U yangilikni aytganda hayron qoldim."),
      w("😯", "surprising", "səˈpraɪzɪŋ|saprayzing", "sifat", "Hayratlanarli", "That you didn't expect.", "It wasn't surprising that we lost the match.", "O'yinda yutqazganimiz ajablanarli emas."),
      w("😟", "worrying", "ˈwʌriɪŋ|wariing", "sifat", "Tashvishli", "Making you feel worried.", "The increase in prices is very worrying.", "Narxlarning oshishi juda tashvishli."),
      w("😠", "annoyed", "əˈnɔɪd|anoyd", "sifat", "Jahli chiqqan", "A little angry.", "Martha's annoyed because you didn't invite her.", "Taklif qilmaganingga Martaning jahli chiqqan."),
      w("🦟", "annoying", "əˈnɔɪɪŋ|anoying", "sifat", "Asabga tegadigan", "Making you a little angry.", "That noise is so annoying. I can't concentrate.", "Bu shovqin asabga tegyapti. Diqqatimni jamlay olmayapman."),
      w("🧐", "fascinating", "ˈfæsɪneɪtɪŋ|fesineyting", "sifat", "Maftunkor, juda qiziq", "Very, very interesting.", "I watched a fascinating programme last night.", "Kecha kechqurun juda qiziq dastur ko'rdim."),
      w("😳", "embarrassed", "ɪmˈbærəst|imberast", "sifat", "Xijolat bo'lgan", "Feeling shy because of something you did.", "I was so embarrassed when I forgot her name!", "Ismini unutganimda juda xijolat bo'ldim!"),
      w("🙈", "embarrassing", "ɪmˈbærəsɪŋ|imberasing", "sifat", "Xijolatli", "Making you feel embarrassed.", "That was the most embarrassing moment of my life.", "Bu hayotimdagi eng xijolatli lahza edi."),
      w("😱", "frightening", "ˈfraɪtnɪŋ|fraytning", "sifat", "Qo'rqinchli", "Making you feel afraid.", "Walking alone in the dark was frightening.", "Qorong'ida yolg'iz yurish qo'rqinchli edi."),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("😕", "confusing", "kənˈfjuːzɪŋ|kanfyuuzing", "sifat", "Chalkash", "Difficult to understand.", "Her directions to the town were a bit confusing.", "Uning yo'l ko'rsatishi sal chalkash edi."),
      w("😌", "relaxing", "rɪˈlæksɪŋ|rileksing", "sifat", "Huzurbaxsh, dam oldiradigan", "Helping you to rest.", "It was relaxing to lie next to the pool.", "Basseyn bo'yida yotish huzurbaxsh edi."),
      w("🥱", "boring", "ˈbɔːrɪŋ|booring", "sifat", "Zerikarli", "Not interesting.", "The lecture was so boring that I fell asleep.", "Ma'ruza shunchalik zerikarli ediki, uxlab qoldim."),
      w("😔", "disappointed", "ˌdɪsəˈpɔɪntɪd|disapoyntid", "sifat", "Hafsalasi pir bo'lgan", "Sad because something wasn't as good as you hoped.", "He was disappointed with his exam result.", "U imtihon natijasidan hafsalasi pir bo'ldi."),
      w("😫", "tiring", "ˈtaɪərɪŋ|tayaring", "sifat", "Charchatadigan", "Making you feel tired.", "The train journey was long and tiring.", "Poyezddagi yo'l uzoq va charchatadigan edi."),
      w("🏔️", "remote", "rɪˈməʊt|rimout", "sifat", "Olis, chekka", "Far from other places.", "They live in a remote village in the mountains.", "Ular tog'dagi olis qishloqda yashaydi."),
      w("🌡️", "temperature", "ˈtemprətʃə|tempracha", "ot", "Harorat", "How hot or cold something is.", "The temperature often goes down to minus ten.", "Harorat ko'pincha minus o'ngacha tushadi."),
      w("🥶", "freeze", "friːz|friiz", "fe'l", "Muzlamoq", "Become ice; become very cold.", "Wear gloves or your fingers will freeze!", "Qo'lqop kiy, bo'lmasa barmoqlaring muzlaydi!"),
      w("🧑‍🌾", "local people", "ˌləʊkl ˈpiːpl|loukl piipl", "ot", "Mahalliy aholi", "The people who live in a place.", "The local people say it isn't very cold today.", "Mahalliy odamlar bugun unchalik sovuq emas deyishadi."),
      w("🚪", "go indoors", "ˌɡəʊ ɪnˈdɔːz|gou indooz", "ibora", "Ichkariga kirmoq", "Go into a building.", "It started to rain, so we had to go indoors.", "Yomg'ir yog'a boshladi, ichkariga kirishga to'g'ri keldi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🏨", "check in", "ˌtʃek ˈɪn|chek in", "fe'l", "(Mehmonxonaga) ro'yxatdan o'tib joylashmoq", "Give your name when you arrive at a hotel.", "I'd like to check in, please.", "Joylashmoqchiman, iltimos."),
      w("🕙", "checkout", "ˈtʃekaʊt|chekaut", "ot", "Xonani topshirish vaqti", "The time when you must leave a hotel room.", "What time is checkout?", "Xonani soat nechada topshirish kerak?"),
      w("📖", "reservation", "ˌrezəˈveɪʃn|rezaveyshn", "ot", "Bron, band qilish", "An arrangement to keep a room or table for you.", "Do you have a reservation?", "Bron qilganmisiz?"),
      w("📝", "registration form", "ˌredʒɪˈstreɪʃn fɔːm|rejistreyshn foom", "ot", "Ro'yxatdan o'tish varaqasi", "A paper where you write your details.", "Could you fill in the registration form, please?", "Ro'yxatdan o'tish varaqasini to'ldira olasizmi?"),
      w("📶", "available", "əˈveɪləbl|aveylabl", "sifat", "Mavjud, bor", "That you can use or get.", "Is Wi-Fi available in the room?", "Xonada Wi-Fi bormi?"),
      w("💵", "charge", "tʃɑːdʒ|chaaj", "ot", "To'lov", "Money you must pay for a service.", "Is there a charge for parking?", "Mashina turargohi pullikmi?"),
      w("🧳", "luggage", "ˈlʌɡɪdʒ|lagij", "ot", "Yuk, bagaj", "Your bags and suitcases.", "Is there somewhere we can leave our luggage?", "Yukimizni qoldiradigan joy bormi?"),
      w("🛁", "en suite bathroom", "ˌɒn swiːt ˈbɑːθruːm|on swiit baasruum", "ot", "Xona ichidagi hammom", "A bathroom that is joined to a bedroom.", "All rooms have an en suite bathroom.", "Barcha xonalarda alohida hammom bor."),
      w("❄️", "air conditioning", "ˈeə kənˌdɪʃnɪŋ|ea kandishning", "ot", "Konditsioner", "A system that keeps a room cool.", "It's 40 degrees, so we need air conditioning.", "Havo 40 daraja, bizga konditsioner kerak."),
      w("🙋", "receptionist", "rɪˈsepʃənɪst|risepshanist", "ot", "Qabulxona xodimi", "A person who welcomes guests in a hotel.", "The receptionist gave us our key.", "Qabulxona xodimi kalitimizni berdi."),
    ],
  },
];

const HOT = `LIFE AT FIFTY DEGREES
Think your summer is hot? Try Kuwait City in July. In the Gulf capital, the temperature often reaches fifty degrees. Our reporter, Ellen Moss, spent a week there.
«The first surprising thing is the silence. At noon the streets are empty. The locals know that it's dangerous to be outside, so they stay indoors, where there's air conditioning everywhere: in homes, shops, even at bus stops!
On my second day I decided to walk to a museum. It was only fifteen minutes away. After five minutes my phone stopped working because it was too hot. After ten, I felt terrible: my head hurt and I was confused. A taxi driver stopped. "Madam, nobody walks in July!" he laughed. It was a bit embarrassing, but I was very pleased to see him.
After sunset the city wakes up. Families go to the seafront, children play football and the cafés are full until two in the morning. It's an exciting place to be — if you don't mind sleeping all day!»`;
const read = reading(HOT);

export const B1_21_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("The film was really boring.", ["The film was really boring.", "I was really bored.", "The film is really boring.", "The film was never boring."]),
      listen("I'm so annoyed with him.", ["I'm so annoyed with him.", "He's so annoying.", "I'm so annoying him.", "I was annoyed with him."]),
      listen("Is there a charge for it?", ["Is there a charge for it?", "Is there a chair for it?", "Is there a change for it?", "Is there a charger for it?"]),
      listen("What time is checkout?", ["What time is checkout?", "What time is check-in?", "What time did you check out?", "What's the time? Check it out."]),
      listen("It's a remote village.", ["It's a remote village.", "It's a remote valley.", "It's the most remote village.", "It's a red boat village."]),
      listen("embarrassed", ["embarrassed", "embarrassing", "embraced", "impressed"]),
      listen("luggage", ["luggage", "language", "village", "lunch"]),
      listen("available", ["available", "valuable", "reliable", "variable"]),
    ],
  },
  {
    title: "-ed or -ing?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Choose the correct adjective.",
    questions: [
      say("I feel ___ when I visit new places.", ["excited", "exciting"]),
      say("The lesson was so ___ that two students fell asleep.", ["boring", "bored"]),
      say("She was ___ to hear her uncle's stories.", ["fascinated", "fascinating"]),
      say("It's very ___ when people interrupt me.", ["annoying", "annoyed"]),
      say("We had a very ___ day at work. I need a rest.", ["tiring", "tired"]),
      say("He was ___ because he only got 65% in the exam.", ["disappointed", "disappointing"]),
      say("The instructions were ___. I didn't understand anything.", ["confusing", "confused"]),
      say("I'm ___ about my son. He hasn't called for three days.", ["worried", "worrying"]),
    ],
  },
  {
    title: "Write the adjective",
    skill: "Vocabulary",
    kind: "type",
    instructions: "Write the adjective with -ed or -ing.",
    questions: written([
      ["I was so ___ (embarrass) when I fell off my chair! I went red.", "embarrassed"],
      ["It was a very ___ (excite) race. We jumped up and down!", "exciting"],
      ["You were lost and it was dark. Were you ___ (frighten)?", "frightened"],
      ["A hot bath is very ___ (relax) after work.", "relaxing"],
      ["I was ___ (amaze) when my dog came home after six months.", "amazed"],
      ["The students get ___ (bore) if every lesson is the same.", "bored"],
      ["Their defeat was ___ (surprise). They're usually the best team.", "surprising"],
    ]),
  },
  {
    title: "Life at fifty degrees",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the article. Choose the correct answer.",
    questions: [
      read("What does «the Gulf capital» mean in the text?", ["Kuwait City", "The sea", "The museum", "A hotel"]),
      read("Who are «the locals»?", ["People who live in Kuwait City", "Tourists", "Taxi drivers", "Reporters"]),
      read("Why are the streets empty at noon?", ["It's too hot to be outside.", "People are at work.", "It's a holiday.", "The shops are closed."]),
      read("What happened after five minutes of walking?", ["Her phone stopped working.", "She fell.", "She found the museum.", "She lost her bag."]),
      read("How did Ellen feel when the taxi stopped?", ["Pleased, but a little embarrassed", "Frightened", "Annoyed", "Bored"]),
      read("When is the city busy?", ["At night", "In the morning", "At midday", "Only at weekends"]),
    ],
  },
  {
    title: "Same meaning",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the words to the phrases with a similar meaning.",
    questions: pairs([
      ["Tokyo|the Japanese capital", "the Sahara|the desert", "the Amazon|this great river", "a journey|a trip"],
      ["local people|people who live there", "terrible|very bad", "remote|far from other places", "children|kids"],
    ]),
  },
  {
    title: "Two receptions",
    skill: "Listening",
    kind: "audiotext",
    instructions: "Listen to Lars at a hotel and Carmen at a hostel. Choose the correct answer.",
    questions: [
      hearing(track("7.6"))("How long is Lars staying?", ["Three nights", "Two nights", "One night", "Six nights"]),
      hearing(track("7.6"))("How much does Wi-Fi cost at Lars's hotel?", ["Nothing", "Two euros a day", "It's only for some guests.", "It isn't available."]),
      hearing(track("7.6"))("Where will Lars find the code?", ["On the desk in his room", "At reception", "In the restaurant", "On his key"]),
      hearing(track("7.6"))("When can Lars have breakfast?", ["Between 7 and 10", "Between 6 and 10", "Between 7 and 11", "Until 12"]),
      hearing(track("7.6"))("Why can't Carmen check in now?", ["Her room isn't ready.", "She doesn't have a booking.", "The hostel is full.", "She has lost her passport."]),
      hearing(track("7.6"))("What time is checkout at the hostel?", ["10 a.m.", "2 p.m.", "11 a.m.", "12 noon"]),
    ],
  },
  {
    title: "At reception",
    skill: "Listening",
    kind: "listengap",
    instructions: "Listen again. Choose the missing words.",
    questions: [
      gaps(track("7.6"), [
        ["Hi, I'd like to ___, please.", "check in", "check out", "book a room"],
        ["Could you fill in the ___, please?", "registration form", "reservation form", "questionnaire"],
        ["Is Wi-Fi ___ in the room?", "available", "free", "possible"],
        ["And is there a ___ for it?", "charge", "code", "password"],
        ["Sorry, what was the ___ again?", "name", "number", "date"],
        ["Is there somewhere we can leave our ___?", "luggage", "car", "bikes"],
        ["I'll get ___ to help you with that.", "someone", "something", "anyone"],
        ["Can I just ask you, what time is ___?", "checkout", "breakfast", "check-in"],
      ]),
    ],
  },
  {
    title: "Guest or receptionist?",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("Do you have a reservation?", ["Yes, the name's Karimov.", "Yes, it's a charge.", "No, I'm a receptionist.", "Yes, I reserve."]),
      say("Is breakfast included?", ["Yes, it's from 7 to 10 on the ground floor.", "Yes, I'm hungry.", "No, it's checkout.", "It's available in the code."]),
      say("Is there a charge for the gym?", ["No, it's free for all our guests.", "Yes, the gym is big.", "It's on the second floor.", "No, I don't exercise."]),
      say("I'm afraid your room isn't ready yet.", ["OK. Can we leave our luggage here?", "Great, I'll sleep now.", "Yes, it's ready.", "I'm afraid of rooms."]),
      say("What time is checkout?", ["You have to leave the room by eleven.", "You can check in at two.", "It's 11 degrees.", "Check it, please."]),
    ],
  },
  {
    title: "Short messages",
    skill: "Writing",
    kind: "choice",
    instructions: "Choose the best short message.",
    questions: [
      say("«I am on the train. I will be 20 minutes late.»", ["On train. Will be 20 mins late.", "I'm train 20 late.", "The train is the 20 minutes.", "Am will late on."]),
      say("«Could you call me back after six, please?»", ["Call back after 6.", "Could after six?", "I call you after.", "Me back please you."]),
      say("«The coffee machine is out of order. You can use the machine on the second floor.»", ["Coffee machine out of order. Use one on 2nd floor.", "Coffee is second order.", "The out of order is a machine.", "You can machine floor."]),
      say("«I am at the supermarket. Do you want me to get you anything?»", ["At supermarket. Want anything?", "Supermarket is anything.", "I'm want you supermarket.", "Do get me?"]),
      say("What do we usually leave out in short notes?", ["Pronouns, articles and forms of be", "The most important nouns", "Times and places", "All the verbs"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("I'm very *exciting about my holiday.", "A feeling: excited."),
      mistake("The journey was long and *tired.", "The thing: tiring."),
      mistake("Could you fill *on this form, please?", "fill in."),
      mistake("Is Wi-Fi *availably in the room?", "available (adjective)."),
      mistake("Where can we leave our *luggages?", "luggage is uncountable."),
      mistake("She was *surprising when she saw us.", "A feeling: surprised."),
      mistake("I'd like to check *on, please. My name's Lars.", "check in."),
    ],
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Tap the stressed syllable.",
    questions: stress([
      ["em|ba|rrassed", 1],
      ["dis|a|ppoint|ed", 2],
      ["fas|ci|na|ting", 0],
      ["a|nnoy|ing", 1],
      ["re|ser|va|tion", 2],
      ["a|vai|la|ble", 1],
      ["re|lax|ing", 1],
    ]),
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "Could you fill in the registration form please?",
      "Is there a charge for the parking?",
      "I was surprised to hear the news.",
      "It was the most embarrassing day of my life.",
      "Is there somewhere we can leave our luggage?",
      "The coldest city on Earth is very remote.",
    ]),
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I'd like to check in, please.",
      "Is Wi-Fi available in the room?",
      "Is there a charge for it?",
      "What time is checkout?",
      "I was really disappointed.",
      "What an embarrassing moment!",
    ]),
  },
];
