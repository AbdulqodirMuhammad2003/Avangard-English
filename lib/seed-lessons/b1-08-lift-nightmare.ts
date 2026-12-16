/**
 * B1, 8-dars — «One man's lift nightmare». His-tuyg'ular (guilty, exhausted,
 * embarrassed …), kutilmagan vaziyatlar.
 * Grammatika: past simple va past continuous, when / while.
 * Navigate B1, 3.2 asosida: tinglash mashqlarida kitob treklari, lug'at
 * misollari kitob Wordlist'idan yoki unga yaqin; mashq matnlari o'zimizniki.
 */
import type { SeedExercise } from "../seed-exercises";
import { gaps, listen, mistake, pairs, phrases, reading, say, sentences, stress, w, written, type Rounds } from "./helpers";

const track = (n: string) => `media:navigate-b1/audio/${n}.mp3`;

export const B1_08_ROUNDS: Rounds = [
  {
    title: "1-bosqich",
    words: [
      w("😔", "guilty", "ˈɡɪlti|gilti", "sifat", "Aybdor (his qilish)", "Feeling bad because you did something wrong.", "He feels guilty about not going to the party.", "U bazmga bormagani uchun o'zini aybdor his qilyapti."),
      w("😄", "in a good mood", "ɪn ə ˌɡʊd ˈmuːd|in a gud muud", "ibora", "Kayfiyati yaxshi", "Feeling happy at this time.", "She's in a good mood because it's Friday.", "Juma bo'lgani uchun kayfiyati yaxshi."),
      w("😨", "scared", "skeəd|skead", "sifat", "Qo'rqqan", "Feeling that something bad can happen.", "I was scared when I saw the snake.", "Ilonni ko'rib qo'rqib ketdim."),
      w("😬", "nervous", "ˈnɜːvəs|noovas", "sifat", "Asabiylashgan, hayajonlangan", "Worried about something that is going to happen.", "I feel nervous about the exam.", "Imtihondan hayajonlanyapman."),
      w("😊", "pleased", "pliːzd|pliizd", "sifat", "Mamnun", "Happy about something.", "She's really pleased that the party was a success.", "Bazm zo'r o'tganidan u juda mamnun."),
      w("🥱", "exhausted", "ɪɡˈzɔːstɪd|igzoostid", "sifat", "Holdan toygan", "Very, very tired.", "I was exhausted after the long flight.", "Uzoq parvozdan keyin holdan toygan edim."),
      w("😳", "embarrassed", "ɪmˈbærəst|imberast", "sifat", "Xijolat bo'lgan", "Feeling shy and silly in front of other people.", "I forgot his name and felt so embarrassed.", "Ismini unutib qo'yib, juda xijolat bo'ldim."),
      w("😞", "disappointed", "ˌdɪsəˈpɔɪntɪd|disapoyntid", "sifat", "Hafsalasi pir bo'lgan", "Sad because something was not as good as you hoped.", "We were disappointed because the restaurant was closed.", "Restoran yopiq ekanidan hafsalamiz pir bo'ldi."),
      w("😌", "calm", "kɑːm|kaam", "sifat", "Xotirjam", "Relaxed, not worried.", "Try to stay calm and breathe slowly.", "Xotirjam bo'lishga harakat qiling va sekin nafas oling."),
      w("😕", "confused", "kənˈfjuːzd|kanfyuuzd", "sifat", "Chalkashib qolgan", "Not able to understand what is happening.", "I feel confused. I don't know what to do!", "Chalkashib qoldim. Nima qilishni bilmayapman!"),
    ],
  },
  {
    title: "2-bosqich",
    words: [
      w("🥺", "lonely", "ˈləʊnli|lounli", "sifat", "Yolg'izlikdan siqilgan", "Sad because you are alone.", "She felt lonely in the new city.", "Yangi shaharda u o'zini yolg'iz his qildi."),
      w("😠", "angry", "ˈæŋɡri|engri", "sifat", "Jahli chiqqan", "Feeling that something is wrong and you want to shout.", "I get angry when people drop rubbish in the street.", "Odamlar ko'chaga axlat tashlasa, jahlim chiqadi."),
      w("😟", "anxious", "ˈæŋkʃəs|enkshas", "sifat", "Xavotirda", "Worried and afraid.", "She was anxious because her son was late.", "O'g'li kechikkani uchun u xavotirda edi."),
      w("😩", "stressed", "strest|strest", "sifat", "Zo'riqqan, stressda", "Worried because you have too much to do.", "He's feeling stressed about the new project.", "U yangi loyiha sababli zo'riqyapti."),
      w("🤩", "excited", "ɪkˈsaɪtɪd|iksaytid", "sifat", "Hayajonlangan (xursand)", "Very happy about something that is going to happen.", "The children are excited about the trip tomorrow.", "Bolalar ertangi sayohatdan juda xursand."),
      w("😱", "frightened", "ˈfraɪtnd|fraytnd", "sifat", "Qo'rqib ketgan", "Afraid, scared.", "The building was empty and he was frightened.", "Bino bo'm-bo'sh edi va u qo'rqib ketdi."),
      w("🛗", "lift", "lɪft|lift", "ot", "Lift", "A machine that carries people up and down in a building.", "Take the lift to the 43rd floor.", "43-qavatga liftda chiqing."),
      w("🌃", "nightmare", "ˈnaɪtmeə|naytmea", "ot", "Dahshatli tush; dahshat", "A very bad dream or a terrible experience.", "The journey was a nightmare.", "Sayohat dahshat bo'ldi."),
      w("🚨", "alarm", "əˈlɑːm|alaam", "ot", "Signalizatsiya, xavf signali", "A loud noise that tells you about danger.", "The alarm rang, but nobody came.", "Signal chalindi, lekin hech kim kelmadi."),
      w("🔘", "button", "ˈbʌtn|batn", "ot", "Tugma", "A small thing you push to make a machine work.", "He pushed the button and waited.", "U tugmani bosdi va kutdi."),
    ],
  },
  {
    title: "3-bosqich",
    words: [
      w("🔒", "stuck", "stʌk|stak", "sifat", "Tiqilib qolgan, qamalib qolgan", "Not able to move or get out.", "He was stuck in a lift for 41 hours!", "U 41 soat liftda qamalib qoldi!"),
      w("👉", "push", "pʊʃ|push", "fe'l", "Bosmoq, itarmoq", "Use your hand to move something away from you.", "Push the red button if you need help.", "Yordam kerak bo'lsa, qizil tugmani bosing."),
      w("📦", "empty", "ˈempti|empti", "sifat", "Bo'sh", "With nothing or nobody inside.", "At night the office is empty.", "Kechasi ofis bo'sh bo'ladi."),
      w("🤯", "drive me crazy", "ˌdraɪv mi ˈkreɪzi|drayv mi kreyzi", "ibora", "Jinni qilmoq, jonga tegmoq", "Make me very angry or upset.", "Those noisy dogs drive me crazy.", "Anavi shovqinchi itlar jonimga tegdi."),
      w("👊", "hit", "hɪt|hit", "fe'l", "Urmoq", "Touch something hard and quickly with your hand.", "Don't hit the computer — it won't help!", "Kompyuterni urmang — foydasi yo'q!"),
      w("🗣️", "voice", "vɔɪs|voys", "ot", "Ovoz (odamniki)", "The sound you make when you speak.", "Suddenly a voice asked, «Who's there?»", "Birdan bir ovoz: «Kim bor?» deb so'radi."),
      w("🔊", "noise", "nɔɪz|noyz", "ot", "Shovqin", "A loud sound, often not nice.", "The noise of the traffic woke me up.", "Mashinalar shovqini meni uyg'otib yubordi."),
      w("↩️", "return", "rɪˈtɜːn|ritoon", "fe'l", "Qaytmoq", "Come or go back.", "When did you return from your holiday?", "Ta'tildan qachon qaytdingiz?"),
      w("🕵️", "find out", "ˌfaɪnd ˈaʊt|faynd aut", "fe'l", "Bilib olmoq", "Get information about something.", "I want to find out what happened.", "Nima bo'lganini bilmoqchiman."),
      w("⚡", "suddenly", "ˈsʌdənli|sadanli", "ravish", "To'satdan", "Quickly, when you are not expecting it.", "The lift suddenly stopped between two floors.", "Lift to'satdan ikki qavat orasida to'xtab qoldi."),
    ],
  },
];

const TEXT = `STUCK ABOVE THE SNOW
Last January, Kamola and her brother Aziz were enjoying a day in the mountains. At four o'clock they were going up in the ski lift for the last time when it suddenly stopped. They were hanging ten metres above the snow.
At first they weren't worried. They took some funny photos and laughed. But after half an hour it was getting dark and the wind was blowing hard. «I was so frightened that I was crying,» says Kamola. «Aziz was calm. He was telling me silly jokes and I was getting angry with him!»
Aziz had a phone, but it wasn't working because it was too cold. They shouted, but nobody was listening. Finally, at six o'clock, a man who was cleaning the café heard them and called for help. Half an hour later they were drinking hot tea. «We were exhausted,» says Aziz, «but we were in a very good mood!»`;
const read = reading(TEXT);

export const B1_08_EXERCISES: SeedExercise[] = [
  {
    title: "What do you hear?",
    skill: "Listening",
    kind: "listen",
    instructions: "Listen to the sentence. Choose what you hear.",
    questions: [
      listen("He wasn't wearing a watch.", ["He wasn't wearing a watch.", "He was wearing a watch.", "He isn't wearing a watch.", "He wasn't washing a watch."]),
      listen("Nobody was answering.", ["Nobody was answering.", "Nobody answered.", "Nobody is answering.", "Somebody was answering."]),
      listen("She was feeling guilty.", ["She was feeling guilty.", "She was feeling silly.", "She is feeling guilty.", "She wasn't feeling guilty."]),
      listen("What were you doing?", ["What were you doing?", "What are you doing?", "Where were you going?", "What did you do?"]),
      listen("They were stuck in a lift.", ["They were stuck in a lift.", "They were stuck on the left.", "They weren't stuck in a lift.", "They're stuck in a lift."]),
      listen("exhausted", ["exhausted", "excited", "existed", "expected"]),
      listen("calm", ["calm", "come", "cam", "care"]),
      listen("anxious", ["anxious", "angry", "actress", "ancient"]),
    ],
  },
  {
    title: "Positive or negative?",
    skill: "Vocabulary",
    kind: "choice",
    instructions: "Is it a positive or a negative feeling?",
    questions: [
      say("pleased", ["positive", "negative"]),
      say("lonely", ["negative", "positive"]),
      say("calm", ["positive", "negative"]),
      say("embarrassed", ["negative", "positive"]),
      say("in a good mood", ["positive", "negative"]),
      say("anxious", ["negative", "positive"]),
      say("excited", ["positive", "negative"]),
      say("guilty", ["negative", "positive"]),
    ],
  },
  {
    title: "Why do they feel like this?",
    skill: "Vocabulary",
    kind: "match",
    instructions: "Match the feelings to the situations.",
    questions: pairs([
      ["exhausted|I worked for fourteen hours.", "lonely|I don't know anyone in this town.", "guilty|I forgot my mum's birthday.", "disappointed|We lost the match."],
      ["confused|I don't understand this map.", "nervous|My interview is in five minutes.", "embarrassed|I fell over in front of my class.", "pleased|I passed my driving test."],
    ]),
  },
  {
    title: "How is the person feeling?",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear eight people. Choose how each person feels.",
    questions: [
      gaps(track("3.7"), [
        ["The person in the car is feeling ___.", "stressed", "lonely", "pleased"],
        ["The person near the cows is feeling ___.", "scared", "guilty", "calm"],
        ["The person outside the restaurant is feeling ___.", "disappointed", "excited", "lonely"],
        ["The person in a foreign country is feeling ___.", "lonely", "embarrassed", "angry"],
        ["The person whose phone is ringing is feeling ___.", "embarrassed", "exhausted", "lonely"],
        ["The person who is going on holiday is feeling ___.", "excited", "anxious", "confused"],
        ["The person who forgot a birthday is feeling ___.", "guilty", "pleased", "scared"],
        ["The person with an interview is feeling ___.", "nervous", "calm", "disappointed"],
      ]),
    ],
  },
  {
    title: "Five questions",
    skill: "Listening",
    kind: "listengap",
    instructions: "You will hear five questions. Choose the missing words.",
    questions: [
      gaps(track("3.8"), [
        ["___ when you went out this morning?", "Was it raining", "Did it rain", "Is it raining"],
        ["What ___ doing when you came to class today?", "were the other students", "was the other student", "are the other students"],
        ["What was happening when you ___ yesterday?", "got home", "left home", "got up"],
        ["What were you doing ___?", "this time last week", "at this time yesterday", "last weekend"],
        ["Where were you working or studying ___?", "five years ago", "four years ago", "last year"],
      ]),
    ],
  },
  {
    title: "Stuck above the snow",
    skill: "Reading",
    kind: "reading",
    instructions: "Read the story. Choose the correct answer.",
    questions: [
      read("What were Kamola and Aziz doing when the ski lift stopped?", ["They were going up.", "They were going down.", "They were waiting for the lift.", "They were drinking tea."]),
      read("How did they feel at first?", ["They weren't worried.", "They were very frightened.", "They were angry.", "They were exhausted."]),
      read("Why was Kamola angry with her brother?", ["He was telling silly jokes.", "He was crying.", "He lost his phone.", "He was taking photos."]),
      read("Why couldn't Aziz phone for help?", ["His phone was too cold to work.", "He left his phone at home.", "Nobody answered.", "He didn't know the number."]),
      read("Who helped them in the end?", ["A man who was cleaning the café", "A skier", "Their parents", "A police officer"]),
    ],
  },
  {
    title: "Simple or continuous?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the correct form.",
    questions: [
      say("I ___ a shower when the phone rang.", ["was having", "had", "were having"]),
      say("While we were driving home, we ___ an accident.", ["saw", "were seeing", "see"]),
      say("He sat down, ___ his computer and started work.", ["turned on", "was turning on", "turns on"]),
      say("At 10.45 last night she ___ a film.", ["was watching", "watched", "were watching"]),
      say("They ___ on the beach when it started to rain.", ["were lying", "was lying", "lay"]),
      say("I ___ the button several times, but nothing happened.", ["pushed", "was pushing", "were pushing"]),
      say("She wasn't listening while the teacher ___.", ["was talking", "talks", "were talking"]),
      say("He ___ what to do, so he called his father.", ["didn't know", "wasn't knowing", "doesn't know"], "know is a state verb."),
    ],
  },
  {
    title: "Write the verb",
    skill: "Grammar",
    kind: "type",
    instructions: "Write the verb in the past simple or past continuous.",
    questions: written([
      ["At 3 p.m. she ___ (pack) her bags.", "was packing"],
      ["While I was sitting on the train, I ___ (lose) my ticket.", "lost"],
      ["We ___ (drive) home when the sun came up.", "were driving"],
      ["It was 11 p.m. and nobody ___ (work) in the building.", "was working"],
      ["He was cold because he ___ (not / wear) a jacket.", "wasn't wearing|was not wearing"],
      ["I got into the car, ___ (shut) the door and started the engine.", "shut"],
      ["They ___ (not / listen) when the teacher asked a question.", "weren't listening|were not listening"],
      ["When she heard the voice, she ___ (jump) to her feet.", "jumped"],
    ]),
  },
  {
    title: "when or while?",
    skill: "Grammar",
    kind: "choice",
    instructions: "Choose the best option.",
    questions: [
      say("I was cooking ___ the alarm rang.", ["when", "while"]),
      say("___ she was climbing the tower, she felt ill.", ["While", "Then"]),
      say("He broke his arm ___ he was skiing.", ["while", "then"]),
      say("We were having dinner when ___.", ["the lights went out", "the lights were going out", "the lights go out"]),
      say("While Paul ___ the train, he dropped his ticket.", ["was getting off", "got off", "gets off"]),
    ],
  },
  {
    title: "Find the mistake",
    skill: "Grammar",
    kind: "mistake",
    instructions: "Each sentence has one wrong word. Tap it.",
    questions: [
      mistake("They *was waiting for the lift.", "they were."),
      mistake("I was *walk home when I met Ali.", "was walking."),
      mistake("What *did you doing at eight o'clock?", "What were you doing?"),
      mistake("She was *sleep when I arrived.", "was sleeping."),
      mistake("He *wasn't hear the alarm.", "didn't hear."),
      mistake("I'm so *boring today — there's nothing to do!", "I'm bored."),
      mistake("We were *exciting about the trip.", "we were excited."),
    ],
  },
  {
    title: "Make a sentence",
    skill: "Word order",
    kind: "order",
    instructions: "Tap the words in the correct order.",
    questions: sentences([
      "What were you doing this time last week?",
      "He was working late when the lift stopped.",
      "She was not wearing a coat.",
      "Was it raining when you went out?",
      "The noise was driving him crazy.",
      "I get nervous when people drive fast.",
    ]),
  },
  {
    title: "Word stress",
    skill: "Pronunciation",
    kind: "stress",
    instructions: "Which syllable is stressed?",
    questions: stress([
      ["em|ba|rrassed", 1],
      ["ex|haus|ted", 1],
      ["di|sa|ppoin|ted", 2],
      ["an|xious", 0],
      ["con|fused", 1],
      ["ner|vous", 0],
      ["ex|ci|ted", 1],
    ]),
  },
  {
    title: "A true story or a lie?",
    skill: "Speaking",
    kind: "dialog",
    instructions: "Choose the best answer.",
    questions: [
      say("I saw a bear last summer!", ["Really? What were you doing?", "Really? What do you do?", "Yes, I'm seeing it.", "I see bears."]),
      say("What was the bear doing?", ["It was eating fruit.", "It eats fruit.", "It did a bear.", "It's a brown bear."]),
      say("How did you feel?", ["I was really scared!", "I feel with my hands.", "I'm feeling well, thanks.", "I felt it."]),
      say("Why are you in such a good mood?", ["I got the job!", "I failed my exam.", "I'm in the lift.", "My mood is at home."]),
      say("What were you doing at ten last night?", ["I was reading in bed.", "I read every night.", "I'm reading a book.", "At ten o'clock."]),
    ],
  },
  {
    title: "Say it",
    skill: "Pronunciation",
    kind: "speak",
    instructions: "Listen, then tap the microphone and say it yourself.",
    questions: phrases([
      "I feel exhausted most days.",
      "I was so embarrassed!",
      "He was stuck in a lift for hours.",
      "Was it raining when you went out this morning?",
      "What were you doing this time last week?",
      "I get angry when people drop rubbish.",
    ]),
  },
];
