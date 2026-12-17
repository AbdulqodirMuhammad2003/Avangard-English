/**
 * B1 darslarining «Qoida» bo'limi: lug'atdan keyin, mashqlardan oldin
 * ko'rsatiladigan grammatika tushuntirishi — B1 da inglizcha (Navigate B1
 * Grammar focus / Grammar reference asosida, misollar o'zimizniki yoki
 * kitobga yaqin) va shu qoida bo'yicha 10 ta test. Matn belgilari: «## » —
 * sarlavha, «• » — ro'yxat, «→ » — misol, «**…**» — qalin. Testlarda to'g'ri
 * javob birinchi yoziladi (seed paytida aralashtiriladi).
 */
import { q, rule, type LessonRule } from "./types";

export const B1_RULES: Record<string, LessonRule> = {
  "B1-01": rule(
    "Question forms",
    `## 1. Questions with do, does and did
• In most questions we put the **auxiliary (do / does / did) before the subject**, then the main verb.
→ **Do** you enjoy family events? — Yes, I do.
→ **Does** your sister play tennis? — No, she doesn't.
→ **Did** you enjoy the concert? — Yes, I did.
• A **question word** goes at the start: **When did** you last see your relatives? · **Who do** you spend time with?
• We can use expressions instead of one question word: **How often**, **What time**, **What kind of** (+ noun), **How much**, **How many**.
→ **What kind of** music do you like? · **How often** do you go to the gym?
• With he / she / it, the **-s** goes on **does**, not on the main verb: Does my hair **look** nice? (NOT Does my hair looks nice?)
• After **did**, use the base form: Did you **go** out? (NOT Did you went out?)

## 2. Questions with be
• With **be (am / is / are / was / were)** we just **change the order** of the subject and the verb. We **don't** use do / does / did.
→ You are hungry. → **Are you** hungry? (NOT Do you are hungry?)
→ **Was he** at home? · Who **is your** favourite relative? · Why **are our friends** late?

## 3. Prepositions at the end
• Prepositions like **to, with, from, about** usually go at the **end** of the question.
→ Who do you live **with**? · What music do you listen **to**? · Where are you **from**?`,
    [
      q("___ you enjoy family events?", ["Do", "Are", "Does", "Did you"]),
      q("___ your brother play football?", ["Does", "Do", "Is", "Are"]),
      q("When ___ you last see your grandparents?", ["did", "were", "are", "was"]),
      q("___ you interested in old photos?", ["Are", "Do", "Does", "Did"]),
      q("Who ___ your favourite relative?", ["is", "does", "do", "are"]),
      q("Does she ___ jazz?", ["like", "likes", "liked", "liking"]),
      q("Did you ___ the film?", ["enjoy", "enjoyed", "enjoys", "enjoying"]),
      q("What music do you listen ___?", ["to", "at", "for", "with"]),
      q("Which question is correct?", ["Who do you live with?", "With who you live?", "Who you live with?", "Who do you live?"]),
      q("___ kind of films do you like?", ["What", "How", "Which of", "Who"]),
    ]
  ),
  "B1-02": rule(
    "Present simple and adverbs of frequency",
    `We use the **present simple** for habits and facts. **Adverbs of frequency** and **frequency expressions** say **how often** we do things.

## 1. From 100% to 0%
• **always** → **nearly always / usually / often / most days** → **sometimes / occasionally / every now and then** → **rarely / hardly ever** → **never**
• Exact frequency: **once / twice / three times + a day / a week / a month**
→ She does aerobics **twice a week**.

## 2. Where do we put the adverb?
• **Before** the main verb: He **nearly always listens** to rock music.
• **After be**: He**'s never** late. · I**'m always** tired on Fridays.
• In negatives, **after don't / doesn't**: We **don't usually** go abroad.
• In questions, **after the subject**: Do **you always** work in the morning? · Are **you often** late?

## 3. Where do we put longer expressions?
• **most days, every now and then, once a week** go at the **end** or at the **beginning** of the sentence.
→ I cook a nice meal **every now and then**. (NOT I cook every now and then a nice meal.)
→ **Most days** he goes running.

## 4. Be careful
• **never** and **hardly ever** already have a negative meaning, so we use a **positive verb**.
→ I **am never** late. (NOT I'm not never late.)
• With he / she / it add **-s**: She rarely **goes** for a walk.`,
    [
      q("He ___ to rock music.", ["nearly always listens", "listens nearly always", "is nearly always listens", "nearly always listen"]),
      q("She ___ late for work.", ["is never", "never is", "isn't never", "never does"]),
      q("We ___ go abroad on holiday.", ["don't usually", "usually not", "aren't usually", "doesn't usually"]),
      q("Do ___ in the morning?", ["you always work", "always you work", "you work always", "always work you"]),
      q("Which sentence is correct?", ["I cook fish every now and then.", "I cook every now and then fish.", "I every now and then cook fish.", "I cook now fish every and then."]),
      q("My doctor is angry because I ___ do exercise.", ["hardly ever", "nearly always", "often", "usually"]),
      q("She goes to the gym on Mondays and Thursdays. She goes ___.", ["twice a week", "once a week", "twice a month", "every day"]),
      q("Paul ___ swims in the sea — he loves it.", ["often", "never", "rarely", "hardly ever"]),
      q("My brother ___ chess most days.", ["plays", "play", "is play", "playing"]),
      q("How ___ do you go swimming?", ["often", "usually", "many", "much"]),
    ]
  ),
  "B1-03": rule(
    "Likes and dislikes; noun or verb?; and, but, so",
    `## 1. Talking about likes and dislikes
• 😍 I **really love** … · I'm **really into** … · I'm **really interested in** …
• 🙂 I **quite like** … · I **don't mind** … (= it isn't a problem)
• 🙁 I'm **not keen on** … · 😡 I **can't stand** … (= I hate)
• After these phrases we use a **noun** or a **verb + -ing**.
→ I'm not keen on **swimming** in cold water. · I can't stand large **crowds**.
• **prefer A to B**: I prefer spring **to** summer. (NOT than summer)

## 2. Nouns and verbs with the same form
• Some words can be a noun **and** a verb: look, film, record, photograph, dream, plan, promise, text, post.
→ We **looked** at the map. (verb) = We **had a look** at the map. (noun)
• When the word is a noun, learn the verb that goes with it:
→ **have** a look / a dream / an experience
→ **take** a photograph
→ **make** a film / a plan / a promise
→ **write** a blog / a text / a post

## 3. Linking ideas: and, but, so
• **and** adds information: The weather is good **and** there aren't many people.
• **but** shows a contrast: The beach is beautiful, **but** it's crowded.
• **so** shows a result: It's very hot, **so** people stay at home.
• In informal writing we often start a sentence with And, But or So.`,
    [
      q("I'm not keen ___ horror films.", ["on", "in", "at", "of"]),
      q("I can't stand ___ in long queues.", ["waiting", "wait", "to waiting", "waited"]),
      q("She's really interested ___ photography.", ["in", "on", "for", "about"]),
      q("I prefer trains ___ buses.", ["to", "than", "from", "that"]),
      q("«I don't mind rain» means: ___", ["rain isn't a problem for me", "I hate rain", "I love rain", "I don't know about rain"]),
      q("Can I ___ a look at your new phone?", ["have", "do", "make", "write"]),
      q("He always ___ promises but he forgets them.", ["makes", "does", "has", "writes"]),
      q("In which sentence is «film» a verb?", ["Please don't film me.", "It's a great film.", "Let's watch a film.", "Who made this film?"]),
      q("It was raining, ___ we stayed at home.", ["so", "but", "and then but", "or"]),
      q("The hotel is cheap, ___ the rooms are very small.", ["but", "so", "because", "or"]),
    ]
  ),
  "B1-04": rule(
    "Present simple and present continuous",
    `## 1. Present simple
• For **routines** and things that are **always true**.
→ I **leave** my house at 8 a.m. · She **doesn't like** fish. · **Do** you **give** money to street performers?
• Time words: **always, usually, every Sunday, occasionally, never**

## 2. Present continuous: am / is / are + -ing
• For things happening **now** or **around now**, and for things that are **changing**.
→ We**'re sitting** in a café **right now**.
→ **Are** you **working** today? · She **isn't enjoying** the film.
→ More and more people **are reading** online **these days**.
• Time words: **now, right now, at the moment, today, this week, these days**

## 3. Compare
→ He **works** in a bank. (his job) · He**'s working** at home **today**. (only now)
→ What **do** you **do**? (= What's your job?) · What **are** you **doing**? (= now)

## 4. State verbs
• Some verbs describe a **state**, not an action. We **don't usually** use them in the continuous.
• Feelings: **like, love, hate** · Wishes: **want, need, prefer**
• Thoughts: **know, understand, believe, remember, forget, agree**
• Others: **be, cost, belong, own, seem, mean**
→ I **understand** now. (NOT I'm understanding now)`,
    [
      q("Look! That man ___ a huge picture on the pavement.", ["is drawing", "draws", "draw", "drawing"]),
      q("The shops ___ at nine every morning.", ["open", "are opening", "opens", "is opening"]),
      q("I ___ this song. It's great!", ["love", "'m loving it", "am love", "loves"]),
      q("What ___ at the moment?", ["are you doing", "do you do", "you are doing", "you do"]),
      q("She usually ___ to work by bus.", ["goes", "is going", "go", "going"]),
      q("___ what this word means?", ["Do you know", "Are you knowing", "You know do", "Does you know"]),
      q("We can't go out now — it ___.", ["is raining", "rains", "rain", "raining"]),
      q("Which time expression goes with the present continuous?", ["right now", "every Sunday", "never", "usually"]),
      q("My uncle ___ in a factory. He started there in 2010.", ["works", "is work", "work", "working"]),
      q("My city ___ very fast these days.", ["is changing", "change", "are changing", "changing"]),
    ]
  ),
  "B1-05": rule(
    "Identifying relative clauses: who, which, that, where",
    `## 1. What are they for?
• A relative clause tells us **which** person, thing or place we are talking about.
→ The woman **who took the photos** is my aunt. (Which woman?)

## 2. Which word?
• People: **who** or **that**
→ The people **who / that** live at number 23 are very kind.
• Things: **which** or **that**
→ The blog **which / that** he writes is really interesting.
• Places: **where** (= in that place)
→ This is the café **where** we met.
• We can't use **that** in place of **where**.

## 3. Be careful with places
• Use **which / that** when the place is the subject or object of the verb.
→ This is the house **which** we **bought**. (we bought the house — NOT where we bought)
→ This is the house **where** we **live**. (we live **there**)

## 4. No extra pronoun
→ This is the man **who I met** at the wedding. (NOT who I met him)
→ She's the girl **who sits** next to me. (NOT who she sits)

## 5. Word order
• Put the clause **immediately after** the noun.
→ The room **that I sleep in** is big. (NOT The room is big that I sleep in)`,
    [
      q("That's the teacher ___ helped me.", ["who", "which", "where", "she"]),
      q("This is the village ___ I was born.", ["where", "which", "that", "who"]),
      q("I want a fridge ___ isn't too big.", ["which", "who", "where", "it"]),
      q("Which sentence is correct?", ["This is the book that I bought.", "This is the book that I bought it.", "This is the book who I bought.", "This is the book where I bought."]),
      q("The hotel ___ we chose was very cheap.", ["that", "where", "who", "it"]),
      q("In which sentence can we use 'that'?", ["The man ___ called you is here.", "The town ___ I live is small.", "The room ___ we eat is cold.", "The shop ___ she works is busy."]),
      q("The people who ___ next door have three dogs.", ["live", "lives", "they live", "living"]),
      q("Is there a place ___ I can charge my phone?", ["where", "which", "who", "what"]),
      q("Which sentence is correct?", ["The film that we saw was great.", "The film was great that we saw.", "The film that we saw it was great.", "The film where we saw was great."]),
      q("An architect is a person ___ designs buildings.", ["who", "which", "where", "he"]),
    ]
  ),
  "B1-06": rule(
    "Phrases with on, missing words, giving directions",
    `## 1. Phrases with on
• Learn these as **complete phrases**:
→ **on time** (not late) · **on the way** · **on business** · **on holiday**
→ **on the internet** · **on TV** · **on public transport** · **on the left / right**

## 2. Sentences with missing words
• We often leave out words so that we don't repeat them.
• Pronoun: She lives in Brussels and **(she)** works for a bank.
• Pronoun + auxiliary: He's working at home and **(he's)** writing a report.
• In informal questions and answers: **(Have you)** ever been there? · **(I)** don't know.

## 3. Asking for directions
→ **Could you tell me how to get to** the station?
→ **Excuse me, is this the right way to** the library? · **Is it far?**

## 4. Giving directions
→ **Go straight along** this road. · **Go past** the bank. · **Cross** the garden.
→ **Keep going until** you reach a crossroads. (keep + **-ing**)
→ **Turn left.** · **Take the second right.**
→ **It takes** about ten minutes. · **You can't miss it.**

## 5. Text messages (informal only)
• **pls** = please · **CU** = see you · **RU** = are you · **thnx** = thanks
• **GR8** = great · **sry** = sorry · **asap** = as soon as possible`,
    [
      q("I'm in Berlin ___ — I have four meetings today.", ["on business", "in business", "for business", "at business"]),
      q("The bus was late, so I wasn't ___.", ["on time", "on the way", "on the left", "on TV"]),
      q("Could you tell me ___ to the airport?", ["how to get", "how get", "to get how", "how getting"]),
      q("Keep ___ until you see a park.", ["going", "go", "to go", "goes"]),
      q("___ the second right.", ["Take", "Make", "Do", "Have"]),
      q("It ___ about ten minutes.", ["takes", "makes", "needs to", "does"]),
      q("He's sitting in a café and (…) reading. What is missing?", ["he's", "he", "him", "he does"]),
      q("Is this the right way ___ the station?", ["to", "for", "at", "on"]),
      q("What does 'asap' mean?", ["as soon as possible", "as slow as possible", "at seven a.m., please", "are you soon at the park"]),
      q("I read about it ___ the internet.", ["on", "in", "at", "by"]),
    ]
  ),
  "B1-07": rule(
    "Past simple",
    `## 1. When do we use it?
• For **finished actions in the past**. We often use it to tell stories.
→ His journey **started** at 3.16 p.m. · She **left** the house early.

## 2. Regular verbs
• Most verbs: **+ -ed** → enter**ed**, land**ed**
• Ends in -e: **+ -d** → decide**d**
• Consonant + y: **-ied** → copy – cop**ied**, marry – marr**ied**
• Vowel + y: **+ -ed** → enjoy**ed**
• Short vowel + consonant: double the last letter → pla**nn**ed, sto**pp**ed

## 3. Irregular verbs
→ go – **went** · take – **took** · fall – **fell** · fly – **flew** · begin – **began**
→ grow – **grew** · wear – **wore** · get – **got** · set – **set**
• The form is the **same for all persons**: she **wore** (NOT she wores). Only **be** changes: was / were.

## 4. Negatives and questions: did + infinitive
→ He **didn't sleep** well. (NOT didn't slept)
→ **Did** you **enjoy** it? (NOT Did you enjoyed)
• With **be** we don't use did: They **weren't** late. · **Was** it cold?

## 5. Saying when
• **in** March / 2014 · **on** Tuesday / 21st April · **last** night / week
• two years **ago** · **the** other day · **the** day before yesterday · **when** I was young

## 6. Pronunciation
• After **/t/** and **/d/**, -ed is an extra syllable /ɪd/: start**ed**, need**ed**, land**ed**`,
    [
      q("The plane ___ off an hour late.", ["took", "taked", "take", "taken"]),
      q("She ___ the exam because she was ill.", ["didn't take", "didn't took", "wasn't take", "doesn't took"]),
      q("___ you see the fireworks?", ["Did", "Were", "Was", "Have been"]),
      q("What is the past simple of 'copy'?", ["copied", "copyed", "copid", "coppied"]),
      q("They ___ their holiday very carefully.", ["planned", "planed", "plan", "plans"]),
      q("We met six months ___.", ["ago", "before", "last", "past"]),
      q("He was born ___ 20th April.", ["on", "in", "at", "the"]),
      q("My grandparents ___ very happy.", ["were", "was", "did", "been"]),
      q("In which word is -ed an extra syllable?", ["decided", "watched", "moved", "looked"]),
      q("How long ___ to get there?", ["did it take", "did it took", "it took", "was it take"]),
    ]
  ),
  "B1-08": rule(
    "Past simple and past continuous",
    `## 1. Past continuous: was / were + -ing
→ I **was walking** in the mountains. · He **wasn't sleeping** at 1 p.m.
→ **Were** you **doing** something nice? – Yes, I **was**. / No, I **wasn't**.
• For actions which were **not finished** at a past time.
→ At 10.45 he **was working**. (he started before and continued after)

## 2. Past simple
• For **finished** actions, one after another:
→ He **sat** down, **turned** on his computer and **started** to work.
• For **repeated** past actions:
→ He **hit** the walls several times.

## 3. Together
• **Past continuous** = the longer action. **Past simple** = the shorter action that happened in the middle.
→ **While** he **was returning** to his office, the lift suddenly **stopped**.
→ I **was having** a shower **when** the phone **rang**.

## 4. State verbs
• We don't use state verbs (**be, know, want, like …**) in the past continuous.
→ He **didn't know** what to do. (NOT wasn't knowing)

## 5. Feelings: -ed
• I'm **excited / embarrassed / exhausted**. (how I feel)
• We feel something **about** a thing: nervous **about** the exam, guilty **about** the party`,
    [
      q("I ___ TV when you called.", ["was watching", "watched", "were watching", "am watching"]),
      q("While she was running, she ___ over.", ["fell", "was falling", "falls", "fall"]),
      q("What ___ at nine o'clock last night?", ["were you doing", "did you doing", "you were doing", "was you doing"]),
      q("They ___ when I came in.", ["weren't working", "wasn't working", "didn't working", "not working"]),
      q("He opened the door, ___ in and sat down.", ["came", "was coming", "comes", "coming"]),
      q("I ___ the answer, so I said nothing.", ["didn't know", "wasn't knowing", "don't knew", "wasn't know"]),
      q("___ it raining when you left?", ["Was", "Did", "Were", "Is"]),
      q("She called me three times, but I ___.", ["didn't answer", "wasn't answer", "didn't answered", "don't answered"]),
      q("The lift stopped ___ we were going up.", ["while", "then", "after that", "during"]),
      q("I'm very nervous ___ my interview.", ["about", "for", "with", "at"]),
    ]
  ),
  "B1-09": rule(
    "Adverbs of manner and telling a story",
    `## 1. Adverbs of manner: how?
• They describe **verbs**. They tell us **how** we do something.
→ She smiled **politely**. · He drives **carefully**.
• Most: adjective **+ -ly** → quick – quick**ly**, loud – loud**ly**
• Ends in -y: **-ily** → angry – angr**ily**, easy – eas**ily**
• Irregular: good – **well** · fast – **fast** · hard – **hard**

## 2. Adjective or adverb?
→ He's a **careful** driver. (adjective + noun)
→ He drives **carefully**. (verb + adverb)

## 3. Position
• After the object, or after the verb if there is no object.
→ I asked **them nicely**. · I **smile politely**. (NOT I asked nicely them)

## 4. Telling a story
• Start: **A funny thing happened** this morning. · **I had a bad experience** when …
• Go back to the story: **So, anyway, …**
• End: **It was all OK in the end.** · I was so embarrassed!
• Respond: **Oh no! · You're joking! · So then what happened?**

## 5. Time sequencers
• How things change: **At first** … **but after** a while … · **To begin with** … **but then** …
• Unexpected: **suddenly** · Order: **then, next, half an hour later**
• Ending: **in the end, finally, at last**

## 6. Pronunciation
• Before a consonant, final **-t** and **-d** are often silent: lif(t) going up, secon(d) floor`,
    [
      q("She sings very ___.", ["well", "good", "goodly", "nice"]),
      q("What is the adverb from 'angry'?", ["angrily", "angryly", "angerly", "angry"]),
      q("He's a ___ worker.", ["careful", "carefully", "carefuly", "well"]),
      q("My brother runs really ___.", ["fast", "fastly", "quick", "faster than"]),
      q("Which sentence is correct?", ["She opened the letter slowly.", "She opened slowly the letter.", "She slow opened the letter.", "She opened the letter slow."]),
      q("___ I didn't like the job, but after a month I loved it.", ["At first", "In the end", "At last", "Suddenly"]),
      q("We had a lot of problems, but ___ everything was fine.", ["in the end", "at first", "to begin with", "on the end"]),
      q("Which phrase shows surprise?", ["You're joking!", "So, anyway, …", "In the end.", "To begin with."]),
      q("The rescue team arrived half an hour ___.", ["later", "then", "next", "after"]),
      q("Please talk ___ in the library.", ["quietly", "quiet", "loud", "quite"]),
    ]
  ),
  "B1-10": rule(
    "Verbs with -ing and to",
    `## 1. Two verbs together
• After some verbs the second verb is **-ing**. After others it is **to + infinitive**.

## 2. Verb + -ing
• Likes and dislikes: **like, love, hate, enjoy, can't stand**
→ I **enjoy swimming** in the morning. · He **can't stand being** late.
• Also: **imagine, keep, go, stop**
→ I **keep losing** my keys. · They **go jogging** every evening.

## 3. Verb + to + infinitive
• Plans and decisions: **hope, plan, want, would like, agree, decide**
→ She **hopes to start** her own business. · They **decided to move** flat.
• Also: **learn, need**
→ He **learned to swim** when he was twenty.

## 4. Be careful
• **like** + -ing, but **would like** + to:
→ I **like cooking**. (in general) · I**'d like to cook** dinner tonight.
• The second verb **never changes**: She decided to **take** the exam. (NOT to takes)

## 5. Talking about age
→ in your **early** twenties (21–23) · **mid**-twenties (24–26) · **late** twenties (27–29)
→ in your **sixties** · a **teenager** · **middle-aged** · **elderly**`,
    [
      q("I'd like ___ my own business.", ["to start", "starting", "start", "to starting"]),
      q("She enjoys ___ to music.", ["listening", "to listen", "listen", "listens"]),
      q("They decided ___ a bigger flat.", ["to buy", "buying", "buy", "bought"]),
      q("He keeps ___ me late at night.", ["calling", "to call", "call", "calls"]),
      q("Which verb is followed by -ing?", ["can't stand", "hope", "decide", "plan"]),
      q("Which verb is followed by to + infinitive?", ["agree", "enjoy", "imagine", "stop"]),
      q("She needs ___ her exams.", ["to pass", "passing", "pass", "passes"]),
      q("A person who is 28 is in their ___ twenties.", ["late", "early", "mid", "middle"]),
      q("Penny decided to ___ the job.", ["take", "takes", "taking", "took"]),
      q("Do you want to ___ a new hobby?", ["take up", "taking up", "take off", "took up"]),
    ]
  ),
  "B1-11": rule(
    "Future plans: going to and present continuous",
    `## 1. be going to + infinitive
→ I**'m going to change** a few things. · She **isn't going to cook** today.
→ **Are** you **going to finish** your food?
• For **plans and intentions**, often with no fixed time or place.
→ I**'m going to get** a new computer.

## 2. Present continuous: am / is / are + -ing
→ We**'re having** dinner at 8 p.m. · **Is** he **staying** here for two weeks?
• For plans with a **fixed time or place**, often with other people.
→ I**'m meeting** a friend for lunch **at one o'clock**.

## 3. Which one?
• Both are often possible and very similar.
→ I**'m going to see** / I**'m seeing** my sister tonight.
• In your diary (time, place, tickets) → **present continuous**
• Only in your head → **going to**

## 4. With the verb go
• We usually say **I'm going to the gym** (NOT I'm going to go to the gym).

## 5. Be careful
• Don't use the present simple for personal plans: I**'m meeting** Ali tomorrow. (NOT I meet Ali tomorrow)
• Pronunciation: in fast speech **going to** sounds like one word, "gonna".`,
    [
      q("I ___ a friend at 10 a.m. tomorrow.", ["'m meeting", "meet", "going to meet", "met"]),
      q("She's going to ___ a new phone.", ["buy", "buying", "buys", "to buy"]),
      q("___ you going to watch the match?", ["Are", "Do", "Is", "Will"]),
      q("We ___ going to have a party this year.", ["aren't", "don't", "isn't", "not"]),
      q("What time ___ tonight?", ["are they arriving", "they are arriving", "do they arriving", "are they arrive"]),
      q("Which sentence is a fixed arrangement?", ["I'm seeing the doctor at 3.15.", "I'm going to learn French one day.", "I'm going to be famous.", "I'm going to read more."]),
      q("He ___ to Samarkand tomorrow. He has a ticket.", ["is going", "goes to go", "go", "going"]),
      q("I'm not going to ___ my emails at weekends.", ["check", "checking", "checks", "to check"]),
      q("Make sure you log ___ when you finish.", ["out", "off from", "up", "away"]),
      q("My cousins ___ with us next week.", ["are staying", "is staying", "stays", "staying"]),
    ]
  ),
  "B1-12": rule(
    "Uses of get, invitations and arrangements",
    `## 1. Meanings of get
• get + noun: **receive** (get a present) · **buy** (get some bread) · **obtain** (get a job) · **catch** (get the bus)
• get + adjective / past participle: **become** → get **cold**, get **angry**, get **married**
• **arrive**: get **home**, get **there**, get **to** work
→ What time do you **get home**? (NOT get to home)
• We don't often use **get** in very formal writing.

## 2. Inviting
• Check first: **Are you free …? · Are you doing anything …?**
• **Would you like to + infinitive** → Would you like **to meet** for lunch?
• **Do you fancy + -ing** (informal) → Do you fancy **going** out?

## 3. Answering
• Yes: **Sounds great! · I'd love to. · That'd be lovely.**
• No (sorry + reason): **I'm afraid I can't make it because** I'm working.

## 4. Suggesting a time or place
→ **Shall we meet** at eight? · **Could we meet** on Sunday **instead**?
→ **How about + -ing / noun** → How about **meeting** on Friday? · How about **Friday**?

## 5. Emails
• Start: **Dear Seyit** (formal) · **Hi Max** (informal) · How are things?
• End: **I look forward to hearing from you. · Best wishes** (formal) · **See you soon · Cheers** (informal)`,
    [
      q("Do you fancy ___ a coffee?", ["having", "to have", "have", "had"]),
      q("Would you like ___ with us?", ["to come", "coming", "come", "came"]),
      q("It's getting cold. Here 'get' means …", ["become", "receive", "buy", "arrive"]),
      q("What time do you usually ___?", ["get home", "get to home", "get at home", "get in the home"]),
      q("I'm afraid I can't ___ it tomorrow.", ["make", "do", "have", "get to"]),
      q("How about ___ on Tuesday instead?", ["meeting", "meet", "to meet", "met"]),
      q("Shall we ___ at the station?", ["meet", "to meet", "meeting", "met"]),
      q("I look forward to ___ from you.", ["hearing", "hear", "heard", "hears"]),
      q("Which is the most formal ending?", ["Best wishes", "Cheers", "See you!", "Bye for now"]),
      q("Which phrase accepts an invitation?", ["That'd be lovely.", "I'm afraid I can't.", "Are you free?", "How about Monday instead?"]),
    ]
  ),
  "B1-13": rule(
    "Articles: a/an, the, no article",
    `## 1. a / an
• With singular countable nouns, when we talk about something **for the first time**, or say what something is.
→ I bought **a** tablet. · She's **an** engineer.
• **an** before a vowel **sound**: **an** old box, **an** hour, **an** honest man
• **a** before a consonant sound: **a** euro, **a** university, **a** useful app

## 2. the
We use **the** when the listener knows which one we mean:
• we talked about it before → I bought a tablet. **The** tablet was cheap.
• there is only one → **the** moon, **the** sun, **the** year 1912
• it is clear → Could you open **the** window, please?

## 3. No article
• Plural and uncountable nouns **in general**:
→ **Museums** are interesting. (NOT The museums)
→ I love old **furniture**. · **Life** is beautiful.

## 4. Describing present situations
→ **There's a** camera on the table. (NOT A camera is on the table.)

## 5. Describing objects
→ It's **made of** leather. · It **looks like** an eye. · It **reminds me of** my childhood.`,
    [
      q("We stayed there for ___ hour.", ["an", "a", "the", "–"]),
      q("I saw a film last night. ___ film was terrible.", ["The", "A", "An", "–"]),
      q("___ tigers are dangerous animals.", ["–", "The", "A", "An"]),
      q("She's ___ doctor.", ["a", "the", "an", "–"]),
      q("The Earth goes around ___ sun.", ["the", "a", "an", "–"]),
      q("He studies at ___ university in London.", ["a", "an", "–", "some"]),
      q("The bag is made ___ leather.", ["of", "in", "by", "at"]),
      q("___ money can't buy happiness.", ["–", "A", "The", "An"]),
      q("This picture reminds me ___ my village.", ["of", "about", "to", "for"]),
      q("Which sentence is correct?", ["There's a cat in the garden.", "Cat is in garden.", "There's cat in garden.", "There's a cat in a garden of us."]),
    ]
  ),
  "B1-14": rule(
    "Quantifiers: some, any, much, many, a few, a little, enough",
    `## 1. some and any (countable and uncountable)
• **some** in positive sentences: I need **some** money.
• **any** in negatives and questions: I haven't got **any** time. · Have you got **any** coins?
• **some** in offers and requests: Would you like **some** tea? · Could I have **some** water?

## 2. Large quantity
• **a lot of / lots of** + both: a lot of **coins**, lots of **money**
• **many** + countable, **much** + uncountable — usually in negatives and questions:
→ How **many** people? · We haven't got **much** time.

## 3. Small quantity
• **a few** + countable: **a few** receipts
• **a little** + uncountable: **a little** money

## 4. too much / too many / enough
• **too many** + countable, **too much** + uncountable = more than we want (negative)
→ There are **too many** shops. · I spent **too much** money.
• **enough** = all that is necessary. It goes **before the noun**:
→ I haven't got **enough time**. (NOT time enough)

## 5. Money verbs
→ **lend** money **to** somebody · **borrow** money **from** somebody
→ **spend** money **on** something · **pay for** something`,
    [
      q("We haven't got ___ milk.", ["any", "some", "many", "a few"]),
      q("There are ___ banks in the town — only three.", ["a few", "a little", "much", "any"]),
      q("I've got ___ money, so I can buy a coffee.", ["a little", "a few", "many", "any"]),
      q("There are too ___ cars in the city.", ["many", "much", "a lot", "enough"]),
      q("How ___ time do we have?", ["much", "many", "few", "lot"]),
      q("Which is correct?", ["I haven't got enough time.", "I haven't got time enough.", "I haven't enough got time.", "I haven't got the enough time."]),
      q("Would you like ___ cake?", ["some", "many", "a few", "much of"]),
      q("Can you ___ me some money until Monday?", ["lend", "borrow", "owe", "spend"]),
      q("He spends a lot of money ___ clothes.", ["on", "for", "to", "in"]),
      q("She drank too ___ coffee and couldn't sleep.", ["much", "many", "few", "enough"]),
    ]
  ),
  "B1-15": rule(
    "Linkers of reason and result, suffixes, explaining words",
    `## 1. Giving the reason: because, as, since
→ I sold it **because** I never used it.
→ He didn't buy the sofa, **as** his room was too small.
→ **Since** it was raining, we stayed at home.

## 2. Giving the result: so, therefore, as a result, for this reason
→ The flat was full of stuff, **so** we sold some things.
→ I stopped shopping. **As a result,** I saved a lot of money.
→ My room is tiny. **Therefore,** I can't buy a big bed.
• **Therefore**, **As a result** and **For this reason** usually start a new sentence and have a comma after them.

## 3. Suffixes
• Nouns: **-ment** (equipment) · **-ion** (decision) · **-er** (buyer)
• Adjectives: **-ful** (stressful) · **-able** (comfortable) · **-al** (digital)

## 4. When you don't know a word
→ I've forgotten the word. **What's it called?**
→ **It looks like** a phone. · It's long and thin, **like** a stick.
→ **You use it to** cut things. · **It's a thing which** you put into the wall.

## 5. Commas
• Don't join two sentences with only a comma.
→ I received the watch, **but** it's the wrong colour. (NOT I received the watch, it's the wrong colour.)`,
    [
      q("I went to bed early ___ I was tired.", ["because", "so", "therefore", "as a result"]),
      q("The bag was too small, ___ I returned it.", ["so", "since", "because", "as"]),
      q("The shop was closed. ___, we went home.", ["Therefore", "Because", "Since", "As"]),
      q("The noun from 'decide' is …", ["decision", "decidement", "decider", "decidion"]),
      q("The adjective from 'stress' is …", ["stressful", "stressable", "stressment", "stressal"]),
      q("It looks ___ a small computer.", ["like", "as", "how", "to"]),
      q("You use it ___ bread.", ["to cut", "for cut", "cutting", "to cutting"]),
      q("I've forgotten the word. What's it ___?", ["called", "call", "calling", "name"]),
      q("We want to get rid ___ the old sofa.", ["of", "off", "from", "with"]),
      q("Which is correct?", ["I ordered a purse, but it's broken.", "I ordered a purse, it's broken.", "I ordered a purse it's, broken.", "I ordered, a purse it's broken."]),
    ]
  ),
  "B1-16": rule(
    "Making comparisons",
    `## 1. Comparative + than — two people or things
• short adjectives: **-er** → quiet → **quieter than**
• one vowel + one consonant: **hotter**, **bigger**
• ending in -y: **-ier** → tidy → **tidier**
• longer adjectives: **more / less** → **more creative than**, **less confident than**

## 2. Superlative — one in a whole group
• **the -est / the -iest** → **the quietest**, **the laziest**
• **the most / the least** + long adjective → **the most patient** person, **the least sociable** student

## 3. Irregular
→ good – **better** – **the best** · bad – **worse** – **the worst** · far – **further** – **the furthest**

## 4. as … as
• **(just) as … as** = equal: Alan is **just as creative as** David.
• **not as … as** = not equal: I'm **not as tall as** my sister. (She's taller.)

## 5. Be careful
• After **than** and **as** use an object pronoun: They're younger than **us**. (NOT than we)
• Don't use **more** and **-er** together: **happier** (NOT more happier)
• **as** and **than** are weak: we say them very quickly, with /ə/.`,
    [
      q("She's ___ than her sister.", ["shyer", "more shyer", "the shyest", "as shy"]),
      q("He's the ___ person in the office.", ["most hard-working", "more hard-working", "hard-workingest", "as hard-working"]),
      q("I'm not as old ___ you.", ["as", "than", "like", "so"]),
      q("The comparative of 'bad' is …", ["worse", "badder", "worst", "more bad"]),
      q("My flat is ___ than yours.", ["bigger", "biger", "more big", "biggest"]),
      q("'A isn't as rich as B' means …", ["B is richer than A.", "A is richer than B.", "They're equal.", "A is the richest."]),
      q("They are older than ___.", ["us", "we", "our", "ourselves are"]),
      q("This exercise is ___ difficult than the first one.", ["less", "least", "as", "the less"]),
      q("She's just ___ clever as her brother.", ["as", "than", "more", "so more"]),
      q("It's ___ hotel in the city.", ["the best", "the better", "best", "the goodest"]),
    ]
  ),
  "B1-17": rule(
    "Present perfect simple and past simple",
    `## 1. Form of the present perfect
• **have / has + past participle**
→ I **have travelled** around the world. · He **hasn't met** our cousins.
→ **Have** you **talked** to my brother? – Yes, I **have**.

## 2. Use
• **Present perfect**: something in the past when we **don't say the exact time** (experiences)
→ He **has found** his mother. · I **have been** to India.
• **Past simple**: something at a **specific time** in the past
→ Saroo **lost** his mother **when he was five**. · I **went** there **in 2019**.

## 3. ever and never
• **ever** (questions) = at some time in your life: **Have** you **ever been** to India?
• **never** = at no time up to now: I**'ve never been** there.
• Don't use **not** and **never** together. (NOT I haven't never been)

## 4. In a conversation
• Start with the present perfect, then give details in the past simple:
→ **Have** you ever **missed** your stop? – Yes, I **have**. I **fell** asleep last week.
• Questions with **When …?** → past simple: **When did** you **go**?

## 5. Irregular past participles
→ be – **been** · go – **gone / been** · write – **written** · see – **seen** · take – **taken** · find – **found** · lose – **lost** · make – **made** · buy – **bought**`,
    [
      q("I ___ my friend yesterday.", ["saw", "have seen", "seen", "have saw"]),
      q("Have you ever ___ a book in English?", ["read", "readed", "reading", "reads"]),
      q("She ___ never been to the sea.", ["has", "have", "is", "did"]),
      q("The past participle of 'write' is …", ["written", "wrote", "writed", "writen"]),
      q("When ___ to Samarkand?", ["did you go", "have you gone", "have you been", "you went"]),
      q("Which is correct?", ["I've never met him.", "I haven't never met him.", "I've never meet him.", "I never have meet him."]),
      q("They ___ married in 2015.", ["got", "have got", "have get", "gotten have"]),
      q("He has ___ his keys. He can't open the door.", ["lost", "lose", "losed", "losing"]),
      q("A: Have you ever been to Italy? B: Yes, I ___ there in May.", ["went", "have been", "have gone", "go"]),
      q("Your sister's daughter is your ___.", ["niece", "nephew", "cousin", "aunt"]),
    ]
  ),
  "B1-18": rule(
    "just, already, yet; negative prefixes; responding to news",
    `## 1. Present perfect with just, already and yet
• **just** = a very short time ago. Before the main verb:
→ I**'ve just got** here.
• **already** = before now, or earlier than expected. Before the main verb:
→ Winter **has already arrived**!
• **yet** = up to now. In **negatives and questions**, at the **end**:
→ I **haven't finished yet**. · **Have** you **seen** them **yet**?

## 2. Prefixes: un-, dis-, im-
• They give the opposite meaning:
→ happy – **un**happy · fair – **un**fair · honest – **dis**honest · organized – **dis**organized · polite – **im**polite · patient – **im**patient
• There's no rule, so learn them with the word.
• **a bit** makes a negative adjective more polite: He's **a bit** disorganized.

## 3. Manners
→ **It's rude to** interrupt. · **It's polite to** take a gift. · **It's OK to** eat with your fingers.

## 4. Giving and responding to news
• Give: **Guess what! · Have you heard the news? · I've got some good news.**
• Good: **That's fantastic! · How wonderful! · Congratulations!**
• Bad: **Oh no! · How awful! · What a shame! · Never mind.**
• **How + adjective**, **What a + noun**: How **terrible**! · What a **pity**!`,
    [
      q("I've ___ seen that film. Let's watch something else.", ["already", "yet", "ever", "since"]),
      q("Have you done the shopping ___?", ["yet", "just", "already yet", "never"]),
      q("Where do we put 'yet'?", ["At the end of the sentence", "Before the main verb", "At the beginning", "After 'have'"]),
      q("She has ___ arrived — one minute ago.", ["just", "yet", "never", "ever"]),
      q("The opposite of 'honest' is …", ["dishonest", "unhonest", "imhonest", "inhonest"]),
      q("The opposite of 'possible' is …", ["impossible", "unpossible", "dispossible", "nopossible"]),
      q("___ a shame! I'm sorry you can't come.", ["What", "How", "That's", "Such"]),
      q("___ wonderful! What are their names?", ["How", "What", "What a", "That"]),
      q("My friend is ill. I say: ___", ["Get well soon!", "Well done!", "Congratulations!", "Guess what!"]),
      q("It's rude ___ when someone is speaking.", ["to interrupt", "interrupt", "interrupting to", "for interrupt"]),
    ]
  ),
  "B1-21": rule(
    "-ed and -ing adjectives, checking into a hotel, short messages",
    `## 1. -ed adjectives: how a person feels
→ I'm **bored**. · She was **surprised**. · We were **disappointed**.

## 2. -ing adjectives: the person or thing that causes the feeling
→ The film was **boring**. · It's **surprising** news. · What an **annoying** noise!
• Compare: I'm **tired** because the journey was **tiring**. (NOT I feel tiring)

## 3. Paraphrasing
• Writers use different words for the same thing, so they don't repeat:
→ I love **Paris**, but **the French capital** is expensive.

## 4. Checking into a hotel
• Guest: **I'd like to check in, please. · Is Wi-Fi available? · Is there a charge for it? · What time is checkout?**
• Receptionist: **Do you have a reservation? · Could you fill in the registration form, please?**

## 5. Short notes and messages
• Leave out pronouns, articles and **be**: I am on the train. → **On train.**
• Use direct forms: Could you call back? → **Call back after 6.**
• Use short forms: minutes → **mins**, Tuesday → **Tues**`,
    [
      q("I was ___ by his behaviour.", ["surprised", "surprising", "surprise", "surprises"]),
      q("The news is very ___.", ["worrying", "worried", "worry", "worries"]),
      q("She's ___ in history.", ["interested", "interesting", "interest", "interests"]),
      q("I feel ___. Let's go to bed.", ["tired", "tiring", "tire", "tires"]),
      q("It was an ___ match. Nobody sat down!", ["exciting", "excited", "excite", "excitedly"]),
      q("Could you fill ___ this form?", ["in", "on", "up in", "at"]),
      q("'Is there a charge?' means …", ["Do I have to pay?", "Is there electricity?", "Can I change it?", "Is it far?"]),
      q("You arrive at a hotel. You …", ["check in", "check out", "check up", "check off"]),
      q("Which is a good short message?", ["On bus. Home at 6.", "I am being on the bus now.", "Bus the is home.", "The bus am I six."]),
      q("How much ___ have you got?", ["luggage", "luggages", "bags", "suitcases"]),
    ]
  ),
  "B1-19": rule(
    "Prediction: will and might",
    `## 1. will / won't + infinitive (without to)
• For predictions: things we think, guess or know about the future.
→ People **will use** public transport more. · Driving **won't be** dangerous one day.
→ **Will** planes **fly** without pilots soon?

## 2. might / might not + infinitive (without to)
• When we are **not sure**.
→ Public transport **might be** more crowded soon. · I **might not need** my car.

## 3. probably and definitely
• after **will**, but before **won't**:
→ He**'ll probably pass** his test. · They **probably won't** come.
→ I**'ll definitely** be there. (100% sure)

## 4. I think … / I don't think …
→ **I think** he**'ll come**. · **I don't think** they**'ll win**.

## 5. Be careful
• **will** and **might** never change: she **might** come (NOT mights).
• No **to**: It will **be** late. (NOT will to be)
• We don't usually ask questions with **might**: **Do you think** it **might** rain?`,
    [
      q("I think people ___ electric cars in the future.", ["will drive", "will to drive", "drives", "will driving"]),
      q("We're not sure. We ___ go by bus.", ["might", "will definitely", "won't", "are"]),
      q("She ___ be late. (= almost certain)", ["'ll probably", "might not", "is probably", "won't"]),
      q("They ___ come to the party. They're abroad.", ["probably won't", "won't to", "might to", "will"]),
      q("I don't think it ___ expensive.", ["will be", "being", "will being", "might to be"]),
      q("Which is correct?", ["He might be tired.", "He mights be tired.", "He might to be tired.", "He might is tired."]),
      q("___ the train be on time?", ["Will", "Does", "Is", "Has"]),
      q("The price of a journey is the ___.", ["fare", "fair", "fuel", "track"]),
      q("It's cheaper if you book ___ advance.", ["in", "on", "at", "for"]),
      q("'I might go' means …", ["Perhaps I'll go.", "I'll definitely go.", "I won't go.", "I have to go."]),
    ]
  ),
  "B1-20": rule(
    "something, anyone, everybody, nowhere, etc.",
    `## 1. The words
• **People**: somebody / someone · everybody / everyone · nobody / no one · anybody / anyone
• **Things**: something · everything · nothing · anything
• **Places**: somewhere · everywhere · nowhere · anywhere
• **-body** and **-one** mean the same.

## 2. some- and every-: positive sentences
→ I need **something** to eat. · **Everyone** leaves their shoes outside.

## 3. any-: negatives and questions
→ I **haven't** seen **anything** like this. · **Has anybody** called?

## 4. no-: negative meaning, positive verb
→ **Nobody is** serving food. (NOT Nobody isn't)
→ I **didn't** see **anybody**. = I **saw nobody**. (NOT I didn't see nobody)

## 5. Singular verb
→ **Everybody hates** waiting. · **Nothing is** free.

## 6. Adding information
• + adjective: something **new**, somewhere **hot**
• + to + infinitive: somewhere **to stay**, nothing **to do**
• + who / that: someone **who can help**`,
    [
      q("There isn't ___ in the room.", ["anybody", "nobody", "somebody", "everybody"]),
      q("___ knows the answer. It's a mystery.", ["Nobody", "Anybody", "Everybody", "Somebody"]),
      q("I'm hungry. I need ___ to eat.", ["something", "anything", "nothing", "somewhere"]),
      q("Everyone ___ here now.", ["is", "are", "be", "were"]),
      q("Let's go ___ warm this winter.", ["somewhere", "something", "someone", "anything"]),
      q("Which is correct?", ["I didn't buy anything.", "I didn't buy nothing.", "I didn't bought anything.", "I not buy anything."]),
      q("I've looked ___, but I can't find my phone.", ["everywhere", "anywhere", "nowhere", "everything"]),
      q("Do you know ___ who speaks Chinese?", ["anyone", "anything", "nowhere", "everything"]),
      q("Which phrase is correct?", ["something interesting", "interesting something", "something of interesting", "a something interesting"]),
      q("You have to apply ___ a visa.", ["for", "to", "at", "about"]),
    ]
  ),
  "B1-22": rule(
    "Ability: can and be able to",
    `## 1. Present: can or be able to + infinitive
→ The brain **can think** creatively. = The brain **is able to think** creatively.
→ Computers **can't feel** emotions. = Computers **aren't able to feel** emotions.
• **can** is more common. After **can** there is no **to**.

## 2. Future: will / won't / might + be able to
• We don't use **can** for predictions about ability.
→ We **will be able to talk** to robots. (NOT will can)
→ I **won't be able to pass** this exam.
→ She **might not be able to** remember. (not sure)

## 3. After another verb: be able to
→ I'd like **to be able to** speak Japanese. (NOT to can)

## 4. good at / terrible at + noun or -ing
• from best to worst: **brilliant at** → **very good at** → **good at** → **quite good at** → **OK at** → **not very good at** → **terrible / useless at**
→ He's **brilliant at** maths. · I'm **terrible at remembering** names.`,
    [
      q("In the future, we ___ talk to robots.", ["will be able to", "will can", "can to", "will able to"]),
      q("She ___ speak four languages.", ["can", "can to", "able to", "is able"]),
      q("I'd like to ___ play the guitar.", ["be able to", "can", "able", "be able"]),
      q("Computers ___ able to feel love.", ["aren't", "don't", "can't", "won't"]),
      q("He's very good ___ maths.", ["at", "in", "on", "for"]),
      q("I'm terrible at ___ names.", ["remembering", "remember", "to remember", "remembered"]),
      q("I ___ be able to come. I'm not sure.", ["might", "can", "am", "do"]),
      q("'I won't be able to help' means …", ["I can't help in the future.", "I don't want to help.", "I helped before.", "I must help."]),
      q("Which is the best?", ["She's brilliant at chess.", "She's OK at chess.", "She's quite good at chess.", "She's useless at chess."]),
      q("It isn't true. It's a ___.", ["myth", "thought", "skill", "brain"]),
    ]
  ),
  "B1-23": rule(
    "Rules: must, have to, can",
    `## 1. It's necessary: must / have to + infinitive
→ Teachers **must** be qualified. · I **have to** study tonight. · She **has to** work on Saturday.
• **have to** is more common for rules from other people; **must** is often for written rules or the speaker's own feelings.
• Questions: **Do** you **have to** get up early? (more common than Must you …?)

## 2. It's NOT necessary: don't have to
→ He **doesn't have to** fill in a form. (He can, but it isn't necessary.)

## 3. It's OK / allowed: can
→ You **can** leave your books here. · **Can** we go home now?

## 4. It's NOT allowed: can't / mustn't
→ You **can't** enter this room. · You **mustn't** tell anyone.

## 5. Be careful: mustn't ≠ don't have to
→ You **mustn't** pay. = Don't pay!
→ You **don't have to** pay. = It's free, or it's your choice.

## 6. No "to" after must and can
→ You must **go**. (NOT must to go)`,
    [
      q("Tomorrow is a holiday. We ___ go to school.", ["don't have to", "mustn't", "can't", "must"]),
      q("You ___ smoke in the hospital.", ["mustn't", "don't have to", "must", "have to"]),
      q("My sister ___ wear a uniform at work.", ["has to", "have to", "must to", "can to"]),
      q("___ I use your phone, please?", ["Can", "Must", "Do", "Have"]),
      q("___ you have to work late?", ["Do", "Must", "Are", "Have"]),
      q("All students must ___ on time.", ["arrive", "to arrive", "arriving", "arrives"]),
      q("'You don't have to come' means …", ["It isn't necessary.", "It isn't allowed.", "It's a rule.", "It's impossible."]),
      q("You can't park here. = You ___ park here.", ["mustn't", "don't have to", "have to", "can"]),
      q("She's got a ___ in economics from Tashkent University.", ["degree", "grade", "uniform", "rule"]),
      q("Parents don't pay for a ___ school.", ["state", "private", "strict", "practical"]),
    ]
  ),
  "B1-24": rule(
    "make and do, asking for clarification, completing a form",
    `## 1. do: actions, housework, study
• do **exercise**, do **sport**, do **homework**, do **a course**, do **an exam**, do **the washing-up**, do **the ironing**, do **a job**, do **nothing**, do something **well / badly**

## 2. make: there is a result or product
• make **a cake**, make **a list**, make **a noise**, make **a mistake**, make **a decision**, make **friends**, make **money**, make **a phone call**, make **an appointment**

## 3. When you don't hear or understand
• Repeat: **Sorry, what was that? · Could you repeat that, please? · Pardon?**
• Louder: **Please could you speak up?**
• Explain: **What do you mean by …? · Please could you explain …?**
• Problem: **You're breaking up. · It's a really bad connection. · I'm a bit lost.**

## 4. Completing a form
• **surname** = family name · **first name** = given name · **D.O.B.** = date of birth
• **occupation** = job · **N/A** = not applicable (it isn't about you)
• **next of kin** = the family member to call in an emergency
• Check: Is the information correct, complete and in the right place? Is the spelling right?`,
    [
      q("I need to ___ a decision.", ["make", "do", "take up", "have"]),
      q("Have you ___ your homework?", ["done", "made", "did", "make"]),
      q("She ___ friends very easily.", ["makes", "does", "has", "gets"]),
      q("Who ___ the ironing in your family?", ["does", "makes", "is", "goes"]),
      q("I've ___ a terrible mistake!", ["made", "done", "did", "make"]),
      q("The other person is too quiet. You say:", ["Please could you speak up?", "You're breaking up.", "Never mind.", "I'm a bit lost."]),
      q("What do you mean ___ «soon»?", ["by", "with", "for", "at"]),
      q("Your 'surname' is your …", ["family name", "first name", "job", "address"]),
      q("'Never mind' means …", ["It isn't important.", "I'm angry.", "Think about it.", "I never say that."]),
      q("On a form, 'N/A' means …", ["not applicable", "no answer, please", "new address", "name and age"]),
    ]
  ),
  "B1-25": rule(
    "if + present simple, will / won't / might",
    `## 1. Form
• **If + present simple**, **will / won't / might + infinitive**
→ **If** Pablo **comes** here, he**'ll bring** his family.
→ **If** you **don't visit** Lin, she **won't be** happy.

## 2. Use
• A possible action in the future and its result.
→ If it **rains**, we**'ll stay** at home.
• Advice: If you **smile**, people **will like** you.

## 3. might: when we aren't sure about the result
→ If I meet the Director, I **might discuss** my pay.

## 4. Order and comma
• If-clause first → comma: **If I have time, I'll call you.**
• If-clause second → no comma: **I'll call you if I have time.**

## 5. Questions
→ **Will** they be upset if I don't stay? · **What will happen** if we're late?

## 6. Be careful: no will after if
→ If it **rains** … (NOT If it will rain …)`,
    [
      q("If you ___ late, they'll start without you.", ["are", "will be", "were", "be"]),
      q("If I see Anna, I ___ her the news.", ["'ll tell", "tell will", "told", "telling"]),
      q("She ___ be happy if you forget her birthday.", ["won't", "isn't", "doesn't", "didn't"]),
      q("We'll miss the train if we ___ hurry.", ["don't", "won't", "aren't", "not"]),
      q("If it's cold, I ___ go out. I'm not sure.", ["might not", "didn't", "not", "am not"]),
      q("What will you do if you ___ the exam?", ["don't pass", "won't pass", "not pass", "didn't passed"]),
      q("Which is correct?", ["If he comes, we'll eat.", "If he will come, we'll eat.", "If he comes, we'll to eat.", "If he come, we'll eat."]),
      q("People ___ hands when they meet in business.", ["shake", "clap", "nod", "bump"]),
      q("The part of your face above your eyes is your ___.", ["forehead", "chin", "cheek", "elbow"]),
      q("Not polite = ___", ["rude", "gentle", "informal", "shy"]),
    ]
  ),
  "B1-26": rule(
    "Present tenses in future time clauses: when, if, as soon as, before, after",
    `## 1. Present after time words
• After **when, if, as soon as, before, after** we use a **present** tense to talk about the future.
→ I'll call you **when I get** home. (NOT when I will get)
→ You'll need to book **before you come**.

## 2. will in the other part
→ **As soon as** the sun **comes** up, we**'ll start** our walk.
→ We**'ll be** exhausted **when** the course **finishes**.

## 3. when or if?
• **when** = I'm sure it will happen: **When** I get home, I'll have dinner.
• **if** = it's possible, but I'm not sure: **If** it rains, we'll stay here.

## 4. as soon as = immediately after
→ I'll tell you **as soon as** I know.

## 5. before and after
• **after** + the first action: **After** I take the photo, I'll put it online.
• **before** + the second action: **Before** I cook, I'll go for a swim.

## 6. Comma
• Time clause first → comma. Time clause second → no comma.`,
    [
      q("I'll text you when I ___.", ["arrive", "will arrive", "arrived", "arriving"]),
      q("As soon as the film ends, we ___ home.", ["'ll go", "go will", "went", "going"]),
      q("We'll have lunch after the lesson ___.", ["finishes", "will finish", "finish", "finished"]),
      q("___ it rains tomorrow, we'll stay at home. (not sure)", ["If", "When", "After", "Before"]),
      q("Brush your teeth ___ you go to bed.", ["before", "after", "as soon", "if"]),
      q("'As soon as' means …", ["immediately after", "a long time before", "perhaps", "at the same time every day"]),
      q("Which is correct?", ["I'll call you before I leave.", "I'll call you before I'll leave.", "I call you before I will leave.", "I'll call you before I left."]),
      q("Crisps and burgers are ___ food.", ["junk", "natural", "gentle", "active"]),
      q("You should ___ up before you run.", ["warm", "hot", "get warmly", "heat"]),
      q("I'm ___! I've worked for 14 hours.", ["exhausted", "active", "fit", "natural"]),
    ]
  ),
  "B1-27": rule(
    "Verb + preposition, giving advice, a formal letter",
    `## 1. Verb + preposition: learn them together
• depend **on** · belong **to** · happen **to** · believe **in** · succeed **in** · consist **of** · dream **of** · think **of** · work **for** · worry **about**
→ She **depends on** social media for her job.

## 2. Preposition + -ing
→ She worried **about spending** too much time online. · I dream **of visiting** Japan.

## 3. Sequencing words
• **Firstly** → **Secondly / Next / Then / After that** → **Finally**

## 4. Asking for help and giving advice
• **Have you got anything for** insect bites? · **Could you give me something for** a headache?
• You **should / shouldn't** rest. · **I don't think you should** go to work. · You **could try** this cream. · **It's a good idea to** sleep more.
• Very strong advice: You **must / mustn't** …

## 5. A formal letter
• **Dear Sir/Madam** → **Yours faithfully** (you don't know the name)
• **Dear Mrs Holt** → **Yours sincerely** (you know the name)
• **I am writing to apply for / request …** · **Please find enclosed …** · **I look forward to hearing from you.**`,
    [
      q("It depends ___ the weather.", ["on", "of", "from", "in"]),
      q("This bike belongs ___ my sister.", ["to", "for", "of", "at"]),
      q("The course consists ___ ten lessons.", ["of", "in", "from", "on"]),
      q("He's worried about ___ his job.", ["losing", "lose", "to lose", "lost"]),
      q("You ___ see a doctor. (advice)", ["should", "should to", "are", "can to"]),
      q("Have you got anything ___ a headache?", ["for", "to", "of", "on"]),
      q("Dear Sir/Madam … Yours ___,", ["faithfully", "sincerely", "friendly", "lovely"]),
      q("I look forward to ___ from you.", ["hearing", "hear", "heard", "to hear"]),
      q("The doctor gave me a ___ for some tablets.", ["prescription", "certificate", "charity", "covering letter"]),
      q("'Take it easy' means …", ["relax and rest", "work harder", "carry it carefully", "it's not difficult"]),
    ]
  ),
  "B1-28": rule(
    "Uses of the -ing form, describing food",
    `## 1. -ing as the subject
• A verb + **-ing** can be like a noun.
→ **Making** an omelette is easy. · **Eating** a lot of sweet food is bad for you.
• The verb after it is singular: Cooking **is** fun.

## 2. -ing after some verbs
• **like, love, hate, enjoy, can't stand, don't mind, avoid, consider, prefer, stop, start, keep, give up, practise, imagine**
→ I **avoid shopping** in supermarkets. · He **gave up eating** sugar.

## 3. -ing after a preposition
• after adjectives: I'm **interested in trying** new food. · She's **good at baking**.
• how: You can stay healthy **by eating** vegetables.
• reason: **Thank you for making** dinner.
• without: He left **without paying**.

## 4. Describing a dish
→ It's **a kind of** stew. · It's **made with** lamb. · It's **served with** bread.
→ It **tastes** sweet / sour / bitter / spicy. · It tastes **like** honey.`,
    [
      q("___ breakfast is important.", ["Eating", "Eat", "Ate", "Eaten"]),
      q("I'm interested ___ learning to cook.", ["in", "on", "at", "for"]),
      q("She avoids ___ meat.", ["eating", "eat", "to eat", "eats"]),
      q("Thank you for ___ me.", ["helping", "help", "to help", "helped"]),
      q("He's good at ___ fish.", ["cooking", "cook", "to cook", "cooks"]),
      q("Which is correct?", ["Cooking for many people is hard.", "Cook for many people is hard.", "Cooking for many people are hard.", "To cooking for many people is hard."]),
      q("It's a kind ___ soup.", ["of", "from", "with", "in"]),
      q("Lemons are ___.", ["sour", "savoury", "bitter", "spicy"]),
      q("Vegetables that aren't cooked are ___.", ["raw", "boiled", "baked", "fried"]),
      q("You can make it sweet by ___ honey.", ["adding", "add", "to add", "added"]),
    ]
  ),
  "B1-29": rule(
    "The passive: present and past simple",
    `## 1. Form: be + past participle
• Present: **is / are + made** → The best pasta **is produced** in Italy. · They **aren't cooked** enough.
• Past: **was / were + made** → The can **was invented** in 1810. · The cars **weren't made** here.
• Questions: **Where are** these shoes **made**? · **When was** it **invented**?

## 2. Active or passive?
• Active: we focus on the person who does it. → A French chef **invented** the can.
• Passive: we focus on the thing. → The can **was invented** by a French chef.

## 3. When do we use the passive?
• We don't know who did it, or it isn't important.
→ Over 18 billion cans **are produced** every year.

## 4. by + person
→ The first cans were used **by** soldiers.

## 5. Other prepositions
→ made **in** China · made **of** glass · made **from** milk · made **with** honey · served **with** bread

## 6. Containers
• a **can** of cola · a **tin** of fish · a **jar** of honey · a **carton** of milk · a **packet** of crisps · a **tube** of toothpaste · a **box** of chocolates`,
    [
      q("Tea ___ in China.", ["is grown", "grows by", "is grow", "are grown"]),
      q("These cars ___ in Japan last year.", ["were made", "was made", "are make", "made"]),
      q("The phone was invented ___ Bell.", ["by", "from", "with", "of"]),
      q("When ___ the house built?", ["was", "did", "were", "has"]),
      q("The food ___ served cold.", ["isn't", "doesn't", "aren't", "don't"]),
      q("Which is passive?", ["Dinner is served at 7.", "They serve dinner at 7.", "We are serving dinner.", "She serves dinner."]),
      q("English is ___ here.", ["spoken", "spoke", "speak", "speaking"]),
      q("a ___ of toothpaste", ["tube", "jar", "carton", "can"]),
      q("a ___ of honey", ["jar", "tube", "packet", "carton"]),
      q("The bottle is made ___ glass.", ["of", "by", "in", "at"]),
    ]
  ),
  "B1-30": rule(
    "Reference words, problems in a restaurant, apostrophes",
    `## 1. Reference words
• **this, that, these, those** refer back to a word or a whole idea.
→ One third of our food is wasted. **This** is shocking.
• **the one / the ones** refer back to a noun.
→ I don't want the green apple. I want **the** red **one**.
• **so** + auxiliary + subject refers back to a verb.
→ The red apples look fresh. **So do** the green ones.

## 2. Words with two meanings
• **left**: not right / still there · **mark**: a spot / a score · **charge**: ask for money / put electricity in · **pretty**: beautiful / quite · **funny**: makes you laugh / strange

## 3. Problems in a restaurant
• Explain: **There seems to be a mistake.** · **You've charged us for** two coffees. · **I'm afraid** I can't eat this.
• Ask: **Could you (possibly)** bring me a cloth? · **Would you mind waiting?** (+ -ing) · **I'd like to** order something else.
• Apologize: **I do apologize.** · **I'm terribly sorry.**
• Answer: **Don't worry about it.** · **It's not your fault.**

## 4. Apostrophes
• Short forms: **it's** = it is / it has · **weren't** · **won't**
• One person: the **waiter's** shirt. More than one: my **parents'** restaurant.
• No apostrophe in a plural: The **starters** were good.`,
    [
      q("These shoes are old. I need some new ___.", ["ones", "one", "this", "so"]),
      q("My sister loves pizza and ___ I.", ["so do", "so am", "so", "do so"]),
      q("Would you mind ___ the door?", ["opening", "open", "to open", "opened"]),
      q("There ___ to be a problem.", ["seems", "seem", "is seem", "seeming"]),
      q("___ I can't eat this. It's too salty.", ["I'm afraid", "I'm scary", "I afraid", "I'm mind"]),
      q("This is my ___ restaurant. (two parents)", ["parents'", "parent's", "parents", "parents's"]),
      q("___ a great place for lunch.", ["It's", "Its", "Its'", "It"]),
      q("There's some soup ___. Would you like it?", ["left", "right", "mark", "past"]),
      q("They ___ us too much for the coffee.", ["charged", "spilt", "wasted", "served for"]),
      q("'It's not your ___.' 'Thank you.'", ["fault", "bill", "mark", "apology"]),
    ]
  ),
  "B1-31": rule(
    "If + past tense + would",
    `## 1. Unlikely or imagined situations
• **If + past tense, … would / wouldn't + infinitive**
→ If people **didn't drive**, the air **would be** cleaner.
→ If I **had** more money, I**'d travel** the world.
• The verb is in the past, but we are talking about **now or the future**.

## 2. The if-clause can come first or second
• If it comes first, use a comma.
→ **If** she created more jobs, she would be popular. · She would be popular **if** she created more jobs.

## 3. was / were
• After **if** we can use **was** or **were** with I, he, she, it.
→ If the situation **was / were** better, we'd have a holiday.
• Advice: **If I were you, I'd** see a doctor.

## 4. Questions
→ **What would you do if** you lost your job? · **Would** we **save** money if we used solar power?

## 5. Compare
• Real: If it **rains**, we**'ll stay** at home. (It's possible.)
• Imagined: If I **had** wings, I**'d fly** to you. (It isn't real.)`,
    [
      q("If I ___ rich, I'd help poor people.", ["were", "am", "would be", "will be"]),
      q("If we had a car, we ___ to the mountains.", ["would go", "will go", "went", "go"]),
      q("What ___ you do if you saw a thief?", ["would", "did", "do", "are"]),
      q("She'd be healthier if she ___ more.", ["slept", "sleeps", "would sleep", "will sleep"]),
      q("If I ___ you, I'd say sorry.", ["were", "would be", "am", "be"]),
      q("'If I had wings, …' is …", ["imagined", "real", "in the past", "certain"]),
      q("I ___ live there if you paid me!", ["wouldn't", "didn't", "don't", "won't"]),
      q("There's high ___, so it's hard to find a job.", ["unemployment", "hunger", "crime", "farming"]),
      q("We can't ___ a new car. It's too expensive.", ["afford", "solve", "benefit", "improve"]),
      q("Which is correct?", ["If I knew, I'd tell you.", "If I would know, I'd tell you.", "If I knew, I'll tell you.", "If I know, I'd tell you."]),
    ]
  ),
  "B1-32": rule(
    "Used to",
    `## 1. Past habits and situations that are not true now
• **used to + infinitive**
→ People **used to go** to the cinema to watch the news. (They don't now.)
→ This café **used to be** a school.

## 2. Negative and questions: use to (without -d)
• **didn't use to** → We **didn't use to have** a TV.
• **Did … use to …?** → **Did** you **use to read** newspapers?

## 3. We don't use «used to» …
• for something that happened once → In 2009 a plane **landed** in the river. (not «used to land»)
• with a number of times or a period → I **was** on TV five times. · He **worked** there for ten years.

## 4. Present habits: usually
→ I **usually** get my news online these days. (not «used to»)

## 5. News
• **news** is singular → The news **is** good. · **This** news **was** shocking.`,
    [
      q("I ___ play tennis when I was young.", ["used to", "use to", "usually", "am used to"]),
      q("She didn't ___ like fish.", ["use to", "used to", "uses to", "using to"]),
      q("___ they use to live here?", ["Did", "Do", "Were", "Are"]),
      q("He used to ___ a taxi.", ["drive", "drove", "driving", "drives"]),
      q("I ___ my leg in 2019.", ["broke", "used to break", "use to break", "usually broke"]),
      q("Today I ___ read the news on my phone.", ["usually", "used to", "use to", "did use to"]),
      q("The news ___ bad today.", ["is", "are", "were", "be"]),
      q("Water covered the streets. It was a ___.", ["flood", "strike", "robbery", "volcano"]),
      q("There are no trains because of the ___.", ["strike", "article", "flock", "election"]),
      q("Which is correct?", ["We didn't use to have a car.", "We didn't used to have a car.", "We not used to have a car.", "We don't used to have a car."]),
    ]
  ),
  "B1-33": rule(
    "Phrasal verbs, giving opinions, writing a slide",
    `## 1. Phrasal verbs = verb + particle
• **set up** (start a business) · **take up** (start a hobby) · **give up** (stop) · **find out** (discover) · **carry on** (continue) · **grow up** (become an adult) · **put on** (start wearing) · **put down** (place)

## 2. Where does the object go?
• No object: All children **grow up**.
• A noun can go in two places: He **set up** a museum. = He **set** a museum **up**.
• A pronoun goes in the middle: He **set it up**. (not «set up it»)

## 3. Opinions
• **I think … / I don't think …** · **In my opinion / view, …** · **Personally, …** · **I don't have strong views on this.**

## 4. Agreeing and disagreeing politely
• Yes: **I agree.** · **That's right.** · **That's a good point.**
• No: **I'm afraid I disagree.** · **I'm sorry, but I don't really agree.** · **I take your point, but …** · **True, but what about …?** · **I'm not sure about that.**

## 5. Writing a presentation slide
• only key points, short phrases · full forms (**do not**, not «don't») · no «I think»
→ **Do not send personal data by email.**`,
    [
      q("I'd like to take ___ swimming.", ["up", "on", "out", "down"]),
      q("This box is heavy. Let's put ___.", ["it down", "down it", "it up down", "down"]),
      q("She ___ with you.", ["agrees", "is agree", "is agreeing to", "agree"]),
      q("___ my opinion, it's too expensive.", ["In", "On", "For", "At"]),
      q("Which is the most polite?", ["I'm afraid I disagree.", "No!", "You're wrong.", "That's silly."]),
      q("They set ___ the company in 2010.", ["up", "on", "out", "off it"]),
      q("'Carry on' means …", ["continue", "stop", "lift", "begin"]),
      q("I take your ___, but I'm not sure.", ["point", "opinion", "view", "idea of"]),
      q("Best line for a slide:", ["Do not share passwords.", "I think you shouldn't share passwords.", "Passwords, you know, are secret.", "You don't want to share it, do you?"]),
      q("Where did you ___ up?", ["grow", "carry", "find", "become"]),
    ]
  ),
  "B1-34": rule(
    "Present perfect with for and since",
    `## 1. A situation that started in the past and continues now
• **have / has + past participle**
→ I**'ve worked** here for five years. (I still work here.)
→ She**'s been** my boss since 2019. (not «she is my boss since»)

## 2. for + length of time
• **for** three months · **for** two years · **for** a long time · **for** ages

## 3. since + the beginning
• **since** 2011 · **since** Monday · **since** 8 a.m. · **since** I was a child
• After **since** we often use the past simple: I've had this desk **since I started** here.

## 4. Questions
→ **How long have** you **worked** here? · **How long has** he **known** her?

## 5. Present perfect or past simple?
• still true → I**'ve lived** here for ten years.
• finished → I **lived** in Paris for two years. Now I live in Rome.

## 6. Talking about jobs
→ I'm **an** accountant. · I work **as a** nurse. · I work **in** sales. · I work **for** a construction company.`,
    [
      q("I've been here ___ two hours.", ["for", "since", "from", "in"]),
      q("She's worked here ___ 2016.", ["since", "for", "in", "from"]),
      q("How long ___ you known him?", ["have", "do", "did", "are"]),
      q("I ___ this phone since May.", ["have had", "have", "had", "am having"]),
      q("We've been friends since we ___ at school.", ["were", "are", "have been", "be"]),
      q("He works ___ a nurse.", ["as", "like", "in", "for"]),
      q("She works ___ sales.", ["in", "as", "a", "on"]),
      q("A judge works in a ___.", ["court", "laboratory", "building site", "factory"]),
      q("I haven't seen you for ___!", ["ages", "last year", "Monday", "2010"]),
      q("Which is correct?", ["I've lived here for ten years.", "I live here since ten years.", "I've lived here since ten years.", "I'm living here for 2010."]),
    ]
  ),
  "B1-35": rule(
    "Uses of the infinitive with to",
    `## 1. to + infinitive for a reason (why?)
→ I'm here **to see** the manager. · He called me **to arrange** a meeting.
• Not «for see»: I went to the shop **to buy** bread.

## 2. After adjectives
→ It's **nice to meet** you. · It was **difficult to answer** the questions. · I'm **happy to help**.
• Pattern: **It's + adjective + to …** → It's important **to make** eye contact.

## 3. After some verbs
• **want, need, hope, plan, decide, learn, agree, would like, manage, forget, remember, try**
→ Only a few people **managed to pass** the test. · **Don't forget to write** to Mr Sanders.
→ **Remember to wear** a tie. · **Try to smile** when you speak.

## 4. Negative: not + to
→ **Try not to move.** (not «try to not move») · It's nice **not to work** at the weekend.

## 5. Job responsibilities
• **recruit / train** staff · **deal with / answer** enquiries · **write** reports · **attend** meetings · **advise / entertain** clients · **manage** a team · **give** presentations`,
    [
      q("I'm calling ___ about the job.", ["to ask", "for ask", "asking for", "ask"]),
      q("It's easy ___ this mistake.", ["to make", "make", "making to", "for make"]),
      q("Did you manage ___ him?", ["to find", "find", "finding", "for finding"]),
      q("Try ___ shout.", ["not to", "to not", "don't", "not"]),
      q("Remember ___ your passport!", ["to take", "take", "taking to", "for take"]),
      q("Which is correct?", ["She went out to buy milk.", "She went out for buy milk.", "She went out buy milk.", "She went out for to buy milk."]),
      q("I ___ five meetings a week.", ["attend", "attend to", "deal", "advise"]),
      q("Who ___ customer complaints?", ["deals with", "deals", "attends", "recruits for"]),
      q("We need to ___ new staff.", ["recruit", "entertain", "attend", "advise about"]),
      q("It's nice ___ at the weekend.", ["not to work", "to not work", "not working to", "don't work"]),
    ]
  ),
  "B1-36": rule(
    "Linkers for surprising information, phrases with in, job interviews",
    `## 1. Linkers for surprising information
• **although / even though + clause** → **Although** he was late, he got the job. (no «but» after it)
• **despite + noun / -ing** → **Despite being** late, he got the job. · **despite** the rain
• **However,** at the start of a new sentence → He was late. **However**, he got the job.
• **Instead,** = not that, but this → His parents wanted him to be an engineer. **Instead**, he became an actor.

## 2. Phrases with in
• jobs: **in** IT, **in** sales · clothes: **in** a suit, **in** jeans · time/place: **in** five years' time, **in** the middle
• fixed: **in charge of** · **in a hurry** · **in trouble** · **in a mess** · **in detail** · **in common** · **in front of**

## 3. Answering questions in an interview
• I've got a degree **in** … · I've worked **as** a … for … years. · I'm currently working **for** …
• I'd really like to **get into** … · I'm good **at** + -ing · I find it hard **to** …

## 4. A CV: formal words
• was the boss of → **managed** · went to → **attended** · helped → **assisted** · brilliant → **fluent** · a few words → **basic** · ask me → **available on request**`,
    [
      q("___ it was late, they carried on working.", ["Although", "Despite", "However", "Instead"]),
      q("___ the rain, we played football.", ["Despite", "Although", "Even though", "However"]),
      q("I studied hard. ___, I failed the exam.", ["However", "Although", "Despite", "Even"]),
      q("He didn't phone. ___, he sent a text.", ["Instead", "Although", "Despite", "Even though"]),
      q("She's ___ charge of the office.", ["in", "on", "at", "for"]),
      q("I can't stop. I'm in a ___.", ["hurry", "mess", "detail", "common"]),
      q("I've worked ___ a nurse for five years.", ["as", "like", "for", "in"]),
      q("I'm good ___ talking to people.", ["at", "in", "for", "with"]),
      q("Formal word for «went to» (a conference):", ["attended", "visited to", "was at", "goed"]),
      q("Which is correct?", ["Although I was tired, I finished.", "Although I was tired, but I finished.", "Despite I was tired, I finished.", "However I was tired, I finished."]),
    ]
  ),
};
