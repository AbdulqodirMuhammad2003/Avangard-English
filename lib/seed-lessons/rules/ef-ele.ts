/**
 * EF-ELE (English File Elementary) darslarining «Qoida» bo'limi: lug'atdan
 * keyin, mashqlardan oldin ko'rsatiladigan sodda grammatika tushuntirishi
 * (A2 darajasi — o'zbek tilida, Navigate A2 kabi; English File Grammar Bank
 * asosida, misollar o'zimizniki yoki kitobga yaqin) va shu qoida bo'yicha
 * 10 ta test. Matn belgilari: «## » — sarlavha, «• » — ro'yxat, «→ » —
 * misol, «**…**» — qalin. Testlarda to'g'ri javob birinchi yoziladi.
 */
import { q, rule, type LessonRule } from "./types";

export const EF_ELE_RULES: Record<string, LessonRule> = {
  "EF-ELE-01": rule(
    "to be (+) va kishilik olmoshlari",
    `**to be** — «bo'lmoq» fe'li. O'zbek tilida ko'pincha aytilmaydi («Men talabaman»), ingliz tilida esa **doim** bo'ladi: I **am** a student.

## Shakllari
• **I am** → **I'm** — I'm Carla.
• **he / she / it is** → **he's, she's, it's** — She's Sally. · It's a salsa class.
• **you / we / they are** → **you're, we're, they're** — You're my partner. · They're teachers.
• Qisqartma (**'m, 's, 're**) — og'zaki nutqda va do'stga yozganda ishlatiladi. Apostrof (**'**) — tushib qolgan harf: 'm = am.

## Kishilik olmoshlari
• **I** — men · **you** — sen / siz / sizlar · **he** — u (erkak) · **she** — u (ayol) · **it** — u (narsa, joy) · **we** — biz · **they** — ular (odamlar va narsalar)
• **you** — birlik ham, ko'plik ham: You're my partner. · You're partners.
• **I** doim **bosh harf** bilan yoziladi: He's Ben and **I**'m Sally.

## Diqqat!
• Fe'l oldidan olmosh **tushirib qoldirilmaydi**:
→ **It's** a school. (Is a school — xato)
→ **They're** teachers. (Are teachers — xato)
• Hafta kunlari ham bosh harf bilan: **Monday**, **Friday**.`,
    [
      q("I ___ a student.", ["am", "is", "are", "be"]),
      q("She ___ my teacher.", ["is", "am", "are", "be"]),
      q("We ___ in the salsa class.", ["are", "is", "am", "be"]),
      q("They are teachers. = ___ teachers.", ["They're", "Their", "There", "They"]),
      q("He is Matt. = ___ Matt.", ["He's", "His", "Hes", "He"]),
      q("This is Ben. ___'s my partner.", ["He", "She", "It", "They"]),
      q("Look at the hotel. ___'s very big.", ["It", "He", "She", "They"]),
      q("Which sentence is correct?", ["It's a school.", "Is a school.", "It a school.", "It're a school."]),
      q("Which sentence is correct?", ["He's Ben and I'm Sally.", "He's Ben and i'm Sally.", "He Ben and I Sally.", "He's Ben and I's Sally."]),
      q("Sally and Ben ___ partners.", ["are", "is", "am", "be"]),
    ]
  ),
  "EF-ELE-02": rule(
    "to be: inkor (-) va so'roq (?)",
    `## Inkor gap (-)
• **to be** dan keyin **not** qo'yiladi: I'm **not** Italian.
• I **am not** → I'**m not** · he / she / it **is not** → **isn't** · you / we / they **are not** → **aren't**
• Ikkinchi qisqa shakl ham bor: You'**re not** Italian. · She'**s not** Spanish.
• «amn't» shakli **yo'q**: I'm not tired.
→ She **isn't** from London. · They **aren't** Spanish.

## So'roq gap (?)
• **am / is / are** egadan (**I, you, he …**) **oldinga** chiqadi:
→ You are Brazilian. → **Are you** Brazilian?
→ **Is she** Russian? · **Am I** on TV?
• So'roq so'zi bilan: **Where are you** from? (Where you are from? — xato)

## Qisqa javoblar
• Yes, I **am**. / No, I'**m not**.
• Yes, he / she / it **is**. / No, he / she / it **isn't**.
• Yes, we / you / they **are**. / No, we / you / they **aren't**.
• «Ha» javobida qisqartma ishlatilmaydi: Yes, I **am**. (Yes, I'm — xato)

## Mamlakat va millat
• Mamlakat, millat va tillar **bosh harf** bilan: Spain → **Spanish**, Japan → **Japanese**.
• **from** + mamlakat: I'm **from Japan**. · millat: I'm **Japanese**.`,
    [
      q("I ___ Italian. I'm Spanish.", ["'m not", "amn't", "isn't", "aren't"]),
      q("She ___ from London.", ["isn't", "aren't", "not", "amn't"]),
      q("They ___ German. They're Swiss.", ["aren't", "isn't", "not", "'m not"]),
      q("___ you from Brazil?", ["Are", "Is", "Am", "Do"]),
      q("___ he Polish?", ["Is", "Are", "Am", "Does"]),
      q("Where ___ you from?", ["are", "is", "am", "do"]),
      q("Are you Turkish? — Yes, ___.", ["I am", "I'm", "I'm not", "I is"]),
      q("Is it near Sydney? — No, ___.", ["it isn't", "it's not near", "it aren't", "isn't"]),
      q("Which question is correct?", ["Are they from Japan?", "They are from Japan?", "Is they from Japan?", "Are from Japan they?"]),
      q("Kenji is from Japan. He's ___.", ["Japanese", "Japan", "Japanish", "japanese"]),
    ]
  ),
  "EF-ELE-03": rule(
    "Egalik sifatlari: my, your, his, her …",
    `Egalik sifatlari **kimniki** ekanini bildiradi va **otdan oldin** keladi: **my** book — mening kitobim.

## Olmosh → egalik sifati
• I → **my** — I'm Italian. **My** family are from Rome.
• you → **your** — You're in Class 1. This is **your** classroom.
• he → **his** (erkak) — He's the director. **His** name is Michael.
• she → **her** (ayol) — She's our teacher. **Her** name is Tina.
• it → **its** (narsa, joy) — It's a language school. **Its** name is English House.
• we → **our** — **Our** students are from Europe and Asia.
• they → **their** — They're French. **Their** names are Luc and Marie.

## Diqqat!
• O'zbek tilida «uning» bitta, ingliz tilida esa ikkita: erkak — **his**, ayol — **her**.
• Egalik sifati ko'plikda **o'zgarmaydi**: **our** students (ours students — xato).
• **it's** = it is (It's a school.) · **its** = uning (narsaning): **Its** name is English House.
• **they're** = they are · **their** = ularning · **there** = u yerda — talaffuzi bir xil, ma'nosi har xil!
• Savolda: Where are **you** from? (olmosh) · What's **your** name? (egalik)`,
    [
      q("He's my brother. ___ name is Tom.", ["His", "Her", "He's", "Its"]),
      q("She's from Spain. ___ surname is Vazquez.", ["Her", "His", "She's", "Its"]),
      q("We're students. ___ teacher is Mark.", ["Our", "We", "Their", "Ours"]),
      q("They're Japanese. ___ names are Kenji and Yuki.", ["Their", "They're", "There", "Them"]),
      q("It's a hotel. ___ name is The Ritz.", ["Its", "It's", "His", "Their"]),
      q("What's ___ email address?", ["your", "you", "you're", "yours"]),
      q("I'm Ben. ___ name's Ben.", ["My", "Me", "I", "Mine"]),
      q("Where are ___ from?", ["you", "your", "you're", "yours"]),
      q("Which is correct?", ["our students", "ours students", "ours student", "we students"]),
      q("Which is correct?", ["Its flag is red and yellow.", "It's flag is red and yellow.", "Its' flag is red and yellow.", "It flag is red and yellow."]),
    ]
  ),
  "EF-ELE-04": rule(
    "Birlik va ko'plik otlar, a / an",
    `## a yoki an?
• **a / an** — «bitta», faqat **birlik** otdan oldin: It's **a** book. · It's **an** umbrella.
• Unli **tovush** (a, e, i, o, u) bilan boshlansa — **an**: **an** identity card, **an** old book.
• u / eu «yu» deb o'qilsa — **a**: **a** university, **a** euro.
• Ko'plikda **a / an yo'q**: They're books. (They're a books — xato)

## Ko'plik yasash
• Ko'pchilik otlarga **-s**: a book → book**s**, a key → key**s**
• **ch, sh, s, x** bilan tugasa — **-es**: watch → watch**es**, box → box**es**, class → class**es**
• Undosh + **y** → **-ies**: diary → diar**ies**, country → countr**ies** (lekin key → keys: e + y)
• Ikki so'zli otda faqat **ikkinchisi** ko'plik: credit card → credit card**s**

## Noto'g'ri ko'plik
• a man → **men** · a woman → **women** · a child → **children** · a person → **people**

## Doim ko'plikdagi otlar
• **glasses, sunglasses, headphones, scissors** — a / an olmaydi: **They're** glasses. (a glasses — xato)

## Savol: What is it? / What are they?
→ What **is it**? — **It's a** watch. · What **are they**? — **They're** keys.
• **the** — qaysi narsa ekanini bilganimizda: Look at **the** board.`,
    [
      q("It's ___ umbrella.", ["an", "a", "the", "—"]),
      q("She's at ___ university.", ["a", "an", "—", "two"]),
      q("a watch → two ___", ["watches", "watchs", "watch", "watchies"]),
      q("a diary → two ___", ["diaries", "diarys", "diary", "diaryes"]),
      q("a key → two ___", ["keys", "kies", "keyes", "key"]),
      q("a child → two ___", ["children", "childs", "childrens", "child"]),
      q("a person → two ___", ["people", "persons", "peoples", "person"]),
      q("What are they? — ___ glasses.", ["They're", "It's a", "They're a", "It's"]),
      q("a credit card → two ___", ["credit cards", "credits cards", "credits card", "credit card"]),
      q("Which is correct?", ["They're books.", "They're a books.", "They're book.", "It's books."]),
    ]
  ),
  "EF-ELE-05": rule(
    "Sifatlar va very / really / quite",
    `## 1. Sifat otdan OLDIN keladi
→ It's a **beautiful** picture. (a picture beautiful — xato)
→ Can I have a **hot dog**? · The **White** House
• Sifat unli tovush bilan boshlansa — **an**: It's **an old** book. (a old book — xato)

## 2. Sifat ko'plikda O'ZGARMAYDI
→ They're **blue** jeans. (blues jeans — xato)
→ In New York the taxis are **yellow**. (yellows — xato)

## 3. Sifat be dan keyin ham keladi
• (+) / (-): ega + **be** + sifat — My car's **new**. · The computer **isn't cheap**.
• (?): **be** + ega + sifat — **Is your car new?** · **Are taxis cheap** in New York?
• Ot bo'lmasa, a / an ham yo'q: She's **tall**. (She's a tall — xato)

## 4. very / really, quite
• **very / really** — juda: A Ferrari is **very / really fast**.
• **quite** — ancha, birmuncha (juda emas): It's **quite cold** today.
• **not very** — unchalik emas: He **isn't very** tall.
• Bular sifatdan **oldin** turadi: It's a **very big** city.`,
    [
      q("Which is correct?", ["It's a beautiful picture.", "It's a picture beautiful.", "It's beautiful picture.", "It's an beautiful picture."]),
      q("They're ___ jeans.", ["blue", "blues", "a blue", "the blues"]),
      q("It's ___ old house.", ["an", "a", "—", "two"]),
      q("In New York the taxis are ___.", ["yellow", "yellows", "a yellow", "the yellows"]),
      q("___ cheap?", ["Is your phone", "Your phone is", "Is cheap your phone", "Your phone"]),
      q("She's ___.", ["quite tall", "a quite tall", "tall quite", "quite a tall"]),
      q("It's cold, but not very cold. It's ___ cold.", ["quite", "very", "really", "not"]),
      q("A Ferrari is ___ fast.", ["really", "quite a", "a very", "fasts"]),
      q("Which is correct?", ["We aren't rich.", "We aren't riches.", "We not rich.", "We aren't a rich."]),
      q("Can I have a ___, please?", ["hot dog", "dog hot", "hots dog", "dog hots"]),
    ]
  ),
  "EF-ELE-06": rule(
    "Buyruq gap va Let's",
    `## 1. Buyruq gap (imperative)
Kimgadir **nima qilish / qilmaslik** kerakligini aytamiz.
• (+) fe'lning **asosiy shakli**: **Open** the door. · **Turn** right. · **Sit** down.
• (-) **Don't** + fe'l: **Don't worry.** · **Don't turn** left! · **Don't smoke** here.
• **Be** + sifat: **Be quiet.** · **Be careful!** · **Don't be** late.
• Ega (**you**) **aytilmaydi**: Be quiet. (You be quiet — xato)
• Xushmuomala bo'lish uchun **please**: **Please** sit down. / Open the door, **please**.
• Yana ham muloyim: **Can you** close the window, please?

## 2. Let's (taklif)
• **Let's** + fe'l — «keling, …aylik»: **Let's go** home. · **Let's stop** at a café.
• **Let's not** + fe'l — «…maylik»: **Let's not stop** now.
• Let's dan keyin **to** yo'q: Let's go. (Let's to go — xato)

## 3. His-tuyg'ular: be + sifat
• O'zbekchada «qornim och», inglizchada **be** bilan: I'**m hungry**. (I have hungry — xato)
→ I'm **thirsty / tired / cold / hot / bored / worried**.
→ **What's the matter?** — I'm **sad**.`,
    [
      q("___ careful!", ["Be", "Are", "You be", "Is"]),
      q("___ worry. Everything's OK.", ["Don't", "No", "Not", "Doesn't"]),
      q("___ the window, please.", ["Close", "Closes", "You close", "Closing"]),
      q("Let's ___ at a café.", ["stop", "to stop", "stops", "stopping"]),
      q("It's late. Let's ___ out.", ["not go", "don't go", "no go", "not to go"]),
      q("I want a drink. I ___.", ["'m thirsty", "have thirsty", "thirsty", "'m thirst"]),
      q("Don't ___ photos here.", ["take", "takes", "taking", "to take"]),
      q("Which is correct?", ["Please be quiet.", "Please you be quiet.", "Please are quiet.", "Please quiet."]),
      q("Which is correct?", ["Don't drive fast!", "No drive fast!", "Not drive fast!", "Don't drives fast!"]),
      q("What's the ___? — I'm tired.", ["matter", "problem is", "wrong", "feel"]),
    ]
  ),
  "EF-ELE-07": rule(
    "Present Simple: darak (+) va inkor (-)",
    `**Present Simple** — odatlar, doimiy holatlar va faktlar uchun: I **live** in a flat. · It **rains** a lot in Britain.

## Darak gap (+)
• I / you / we / they + **fe'l**: I **work**. · They **live** in London.
• **he / she / it** + fe'l**-s**: She **works**. · It **rains**. · My boyfriend **cooks**.

## -s qo'shish imlosi
• Ko'pchilik fe'llarga **-s**: like → like**s**, play → play**s**
• **ch, sh, s, x** va **go, do** → **-es**: watch → watch**es**, finish → finish**es**, go → go**es**, do → do**es**
• Undosh + **y** → **-ies**: study → stud**ies** (lekin play → plays)
• **have** → **has**: He **has** a cat.

## Inkor gap (-)
• I / you / we / they + **don't** (do not) + fe'l: I **don't have** a car.
• he / she / it + **doesn't** (does not) + fe'l: It **doesn't rain** every day.
• **doesn't** dan keyin fe'lga -s **qo'shilmaydi**: She doesn't **like** (likes — xato).

## Diqqat!
• Present Simple da **be** ishlatilmaydi: We **live** here. (We are live — xato)
• Talaffuz: -s /s/ (speaks), /z/ (rains), /ɪz/ (watches, closes) — ko'plik otlar kabi.`,
    [
      q("She ___ in a flat.", ["lives", "live", "is live", "living"]),
      q("My brother ___ history.", ["studies", "studys", "study", "is study"]),
      q("He ___ a cat.", ["has", "have", "haves", "is have"]),
      q("It ___ every day.", ["doesn't rain", "don't rain", "doesn't rains", "not rains"]),
      q("I ___ glasses.", ["don't wear", "doesn't wear", "not wear", "don't wears"]),
      q("She ___ TV in the evening.", ["watches", "watchs", "watch", "is watch"]),
      q("We ___ in Tashkent.", ["live", "lives", "are live", "is live"]),
      q("Which is correct?", ["He doesn't like animals.", "He doesn't likes animals.", "He don't like animals.", "He not like animals."]),
      q("My mother ___ exercise every day.", ["does", "do", "dos", "doing"]),
      q("They ___ work on Sunday.", ["don't", "doesn't", "aren't", "not"]),
    ]
  ),
  "EF-ELE-08": rule(
    "Present Simple: so'roq gap (?) va qisqa javoblar",
    `Present Simple da so'roq gap **do / does** yordamchi fe'li bilan tuziladi.

## So'roq gap
• **Do** + I / you / we / they + fe'l: **Do** you **work** at night?
• **Does** + he / she / it + fe'l: **Does** he **have** free weekends?
• **does** dan keyin fe'lga **-s qo'shilmaydi**: Does she **work**…? (Does she works — xato)

## So'roq so'zi bilan
• So'roq so'zi + do / does + ega + fe'l:
→ **What do** you **do**? — I'm a nurse.
→ **What does** your husband **do**? — He's a police officer.
→ **Where does** she **work**? — In a hotel.

## Qisqa javoblar
• Do you like your job? — **Yes, I do.** / **No, I don't.**
• Does he work at the weekend? — **Yes, he does.** / **No, he doesn't.**
• Qisqa javobda asosiy fe'l takrorlanmaydi: Yes, I do. (Yes, I like — xato)

## Kasblar: a / an
• Kasb oldidan **a / an** albatta qo'yiladi: She's **a** nurse. He's **an** engineer.
• Unli tovush bilan boshlansa **an**: an actor, an accountant, an architect.`,
    [
      q("___ you work at night?", ["Do", "Does", "Are", "Is"]),
      q("___ your sister work in a hotel?", ["Does", "Do", "Is", "Has"]),
      q("What ___ your father do?", ["does", "do", "is", "are"]),
      q("Does he ___ a uniform?", ["wear", "wears", "wearing", "to wear"]),
      q("Do you like your job? — Yes, I ___.", ["do", "like", "am", "does"]),
      q("Does she earn a lot? — No, she ___.", ["doesn't", "don't", "isn't", "not"]),
      q("Which is correct?", ["Where do they live?", "Where they live?", "Where does they live?", "Where do they lives?"]),
      q("She's ___ engineer.", ["an", "a", "—", "the"]),
      q("What do you do? — ___", ["I'm a teacher.", "I do teacher.", "I'm teacher.", "Yes, I do."]),
      q("___ Carl and Jess have time together?", ["Do", "Does", "Are", "Is"]),
    ]
  ),
  "EF-ELE-09": rule(
    "So'roq gapda so'z tartibi; so'roq so'zlari",
    `Ingliz tilida so'roq gapning so'z tartibi qat'iy — o'zbek tilidagidan farq qiladi.

## Present Simple so'roq gapi
• So'roq so'zi + **do / does** + ega + fe'l:
→ Where **do you live**? · What **does she do**? · How **do you feel** about cats?

## be (am / is / are) bilan
• So'roq so'zi + **be** + ega: How old **is Barry**? · Where **are you** from? · What's (= What **is**) his name?
• be bilan do / does ishlatilmaydi: Where are you? (Where do you are — xato)

## So'roq so'zlari
• **What** — nima / qanday: What phone do you have?
• **Where** — qayerda · **When** — qachon · **Who** — kim · **Why** — nega (javob: **Because**…)
• **Which** — qaysi (ikki-uch narsadan tanlash): Which do you prefer, cats or dogs?
• **How** — qanday · **How old** — necha yosh · **How many** — nechta · **How much** — qancha (pul)
• **What kind of** — qanaqa: What kind of music do you like?

## Qiziqish bildirish
• Suhbatda **Really? · How interesting! · What about you? · Me too.** deng.`,
    [
      q("Which is correct?", ["Where do you live?", "Where you live?", "Where live you?", "Where does you live?"]),
      q("Which is correct?", ["How old is your sister?", "How old your sister is?", "How old does your sister?", "How old is your sister is?"]),
      q("___ do you like him? — Because he's funny.", ["Why", "Who", "When", "What"]),
      q("___ brothers do you have? — Two.", ["How many", "How much", "How old", "What"]),
      q("___ is that? — £3.", ["How much", "How many", "What kind", "Which"]),
      q("___ do you prefer, tea or coffee?", ["Which", "Who", "Where", "Why"]),
      q("What ___ of music do you like?", ["kind", "kinds", "type of", "sort"]),
      q("What ___ your father do?", ["does", "do", "is", "are"]),
      q("___ is your favourite singer? — Adele.", ["Who", "What", "Which", "Why"]),
      q("I'm a teacher. — Really? ___", ["How interesting!", "How interested!", "Me too!", "What about?"]),
    ]
  ),
  "EF-ELE-10": rule(
    "Egalik 's va Whose…?",
    `Kimgadir tegishli narsani aytish uchun shaxs nomiga **'s** qo'shiladi — o'zbek tilidagi **-ning** qo'shimchasi kabi.

## 's (apostrof + s)
• Ot + **'s** + narsa: **Jake's** sister — Jeykning opasi · my **father's** car — otamning mashinasi
• Ikki marta ham bo'ladi: Grace's **boyfriend's** name — Greysning yigitining ismi
• Odamlar uchun **of** emas, **'s**: my mother's name (the name of my mother — noto'g'ri)

## Ko'plikdagi otlar
• **-s** bilan tugagan ko'plik: faqat **'** qo'yiladi: my **parents'** house
• Notog'ri ko'plik (children, people, men): **'s**: the **children's** toys

## Whose…?
• **Whose** = kimning? Whose bag is it? — It's **Anna's**.
• **Whose** (kimning) va **Who's** (= Who is, kim) talaffuzi bir xil, lekin ma'nosi boshqa: **Who's** that? — My sister.

## 's ning uch ma'nosi
• Tim**'s** a lawyer. → **is** · Tim**'s** wife → **egalik** · He**'s** got… (keyin o'rganamiz)`,
    [
      q("This is ___ car.", ["my sister's", "my sisters", "of my sister", "my sister"]),
      q("___ bag is this? — It's Lola's.", ["Whose", "Who's", "Who", "Which"]),
      q("___ that? — My uncle.", ["Who's", "Whose", "Who", "Whos"]),
      q("This is my ___ house. (mother and father)", ["parents'", "parent's", "parents", "parents's"]),
      q("My brother's daughter is my ___.", ["niece", "nephew", "cousin", "aunt"]),
      q("My mother's sister is my ___.", ["aunt", "uncle", "niece", "cousin"]),
      q("In 'Tim's a lawyer', 's = ___", ["is", "possessive", "has", "was"]),
      q("Which is correct?", ["What's your brother's name?", "What's the name of your brother's?", "What's your brothers name?", "What's your brother name?"]),
      q("The ___ toys are in the box.", ["children's", "childrens'", "childrens", "children"]),
      q("Your husband's mother is your ___.", ["mother-in-law", "grandmother", "aunt", "sister-in-law"]),
    ]
  ),
  "EF-ELE-11": rule(
    "Vaqt predloglari (at / in / on) va joy predloglari (at / in / to)",
    `O'zbek tilida **-da**, **-ga** qo'shimchalari ishlatiladigan joyda ingliz tilida predloglar keladi.

## Vaqt: at / in / on
• **at** + soat: at seven o'clock, at 7.30 · **at night**, **at the weekend**
• **in** + kun qismi, oy, yil: **in the morning / afternoon / evening**, in March, in 2025
• **on** + hafta kuni, sana: **on Monday**, **on Tuesdays**, on Saturday morning

## Joy: at / in / to
• **to** — harakat (qayerga?): go **to** work, go **to** school, get **to** work
• **at** — joyda (qayerda?): **at** home, **at** work, **at** school, **at** the station
• **in** — ichida, shahar va mamlakatda: **in** a hospital, **in** London, **in** Uzbekistan

## Diqqat!
• **home** oldidan **to** qo'yilmaydi: go **home**, get **home** (go to home — xato)
• get up / go to bed **at** + soat: I go to bed **at** ten.`,
    [
      q("I get up ___ seven o'clock.", ["at", "in", "on", "to"]),
      q("We go shopping ___ Saturday.", ["on", "in", "at", "to"]),
      q("I have a shower ___ the morning.", ["in", "on", "at", "to"]),
      q("She works ___ night.", ["at", "in", "on", "to"]),
      q("I go ___ work by bus.", ["to", "at", "in", "on"]),
      q("He has lunch ___ school.", ["at", "to", "on", "by"]),
      q("Which is correct?", ["I go home at six.", "I go to home at six.", "I go at home at six.", "I go in home at six."]),
      q("They live ___ London.", ["in", "at", "on", "to"]),
      q("We relax ___ the weekend.", ["at", "on", "in", "to"]),
      q("My birthday is ___ July.", ["in", "on", "at", "to"]),
    ]
  ),
  "EF-ELE-12": rule(
    "Takrorlanish ravishlari va iboralarining o'rni",
    `Biror ishni qanchalik tez-tez qilishimizni aytish uchun takrorlanish ravishlari ishlatiladi.

## Ravishlar
• **always** (100%) → **usually** → **often** → **sometimes** → **hardly ever** → **never** (0%)

## Gapdagi o'rni
• Asosiy fe'ldan **oldin**: I **always have** breakfast. · He **hardly ever eats** fruit.
• **be** dan **keyin**: He**'s often** in a hurry. · I'm **never** late.
• Inkor gapda: I **don't usually** sleep for eight hours.
• **never** o'zi inkor — **don't** bilan ishlatilmaydi: I never eat meat. (I don't never — xato)

## Takrorlanish iboralari
• **every** day / week / month / year
• **once** (bir marta), **twice** (ikki marta), **three times** + **a** day / week / month / year
• Ular odatda gap **oxirida** keladi: I go to the gym **twice a week**.

## How often…?
• **How often** do you eat fish? — **Hardly ever.** Maybe **once a month**.

## Oylar
• Oylar doim **bosh harf** bilan yoziladi va **in** bilan ishlatiladi: **in** January, **in** July.`,
    [
      q("Which is correct?", ["I always have breakfast.", "I have always breakfast.", "Always I have breakfast.", "I have breakfast always."]),
      q("Which is correct?", ["He's often late.", "He often is late.", "Often he's late.", "He's late often."]),
      q("I go to the gym ___ a week. (2 times)", ["twice", "two", "second", "double"]),
      q("___ do you go to the cinema? — Once a month.", ["How often", "How much", "How many", "When often"]),
      q("We ___ eat fast food. (0%)", ["never", "don't never", "hardly", "ever"]),
      q("She ___ late. (almost never)", ["is hardly ever", "hardly ever is", "is ever hardly", "hardly is ever"]),
      q("My birthday is ___ October.", ["in", "on", "at", "the"]),
      q("Which is correct?", ["I see my parents every week.", "I see every week my parents.", "I every week see my parents.", "Every I see my parents week."]),
      q("I don't ___ sleep for eight hours.", ["usually", "never", "always not", "hardly ever"]),
      q("The month after July is ___.", ["August", "June", "September", "April"]),
    ]
  ),
  "EF-ELE-13": rule(
    "can / can't",
    `**can** — «qila olmoq». U hamma shaxslar uchun bir xil va undan keyin fe'l **to siz** keladi.

## Shakllari
• (+) I / you / he / she / we / they **can** swim. (she **cans** — xato)
• (−) He **can't** (= cannot) cook.
• (?) **Can** you dance? — Yes, I **can**. / No, I **can't**.
• Fe'l **to siz** va **-s siz**: She can **play** the piano. (can to play / can plays — xato)
• So'roq gapda **do** kerak emas: **Can you** drive? (Do you can drive — xato)

## Ma'nolari
• **Qobiliyat**: I can play the guitar. · You can't sing! (qila olmaysan)
• **Imkoniyat**: She can wait there. · I can't come to the meeting.
• **Ruxsat**: You **can't** park here. · **Can** I sit here?
• **Iltimos**: **Can** you come with me, please?

## Talaffuz
• **can** gap ichida qisqa va urg'usiz /kən/: I can **swim**.
• **can't** doim urg'uli /kɑːnt/: I **can't** swim.
• How well? — **very well** / **quite well** / **not very well**.`,
    [
      q("She ___ play the piano.", ["can", "cans", "can to", "is can"]),
      q("___ you speak Spanish?", ["Can", "Do can", "Are", "Does"]),
      q("I can't ___ a parking space.", ["find", "to find", "finding", "finds"]),
      q("Can he cook? — No, he ___.", ["can't", "doesn't", "isn't", "can"]),
      q("You ___ park here. It's not allowed.", ["can't", "can", "don't", "aren't"]),
      q("Which is correct?", ["Can you help me, please?", "Do you can help me, please?", "You can help me, please?", "Can you to help me, please?"]),
      q("Can you swim? — Yes, I ___.", ["can", "swim", "do", "am"]),
      q("'You can't come in if you don't have ID.' means:", ["It isn't OK.", "You don't know how.", "Please do it.", "It's possible."]),
      q("How well can you dance? — ___", ["Quite well.", "Quite good.", "Yes, I can.", "Very much."]),
      q("Where ___?", ["can I sit", "I can sit", "can sit I", "do I can sit"]),
    ]
  ),
  "EF-ELE-14": rule(
    "Present Continuous: be + fe'l + -ing",
    `**Present Continuous** — hozir, ayni paytda bo'layotgan ish uchun (o'zbekcha **-yapti**): She**'s cooking**. — U ovqat pishiryapti.

## Shakllari
• (+) I**'m** work**ing** · you / we / they**'re** work**ing** · he / she / it**'s** work**ing**
• (−) I**'m not** sleeping · he **isn't** listening · they **aren't** playing
• (?) **Are** you watch**ing** TV? — Yes, I **am**. / No, I**'m not**.
• **Is** she cook**ing**? — Yes, she **is**. / No, she **isn't**.
• **What are** you do**ing**? — I'm trying to study.

## -ing qo'shish imlosi
• Ko'pchilik fe'llar: play → play**ing**, cook → cook**ing**
• Oxiridagi **-e** tushadi: make → mak**ing**, practise → practis**ing**
• Qisqa unli + bitta undosh → undosh ikkilanadi: swim → swi**mm**ing, run → ru**nn**ing, sit → si**tt**ing

## Qachon ishlatiladi?
• Hozir bo'layotgan ish: **now**, **right now**, **at the moment**, **Listen!**, **Look!**
• **be** ni tushirib qoldirmang: She's cooking. (She cooking — xato)`,
    [
      q("Be quiet! The baby ___.", ["is sleeping", "sleeps", "sleeping", "are sleeping"]),
      q("They ___ a party next door.", ["'re having", "'s having", "having", "have having"]),
      q("___ you listening to me?", ["Are", "Do", "Is", "Does"]),
      q("What ___ he doing?", ["is", "are", "does", "do"]),
      q("We ___ watching TV. We're reading.", ["aren't", "don't", "isn't", "not"]),
      q("swim → ___", ["swimming", "swiming", "swimmming", "swimeing"]),
      q("make → ___", ["making", "makeing", "makking", "maked"]),
      q("Is she working? — No, she ___.", ["isn't", "doesn't", "aren't", "not"]),
      q("Which is correct?", ["Listen! The dog is barking.", "Listen! The dog barking.", "Listen! The dog barks now.", "Listen! The dog are barking."]),
      q("I ___ to study, but it's impossible!", ["'m trying", "try", "trying", "'m try"]),
    ]
  ),
  "EF-ELE-15": rule(
    "Present Simple yoki Present Continuous?",
    `Ikki zamonni farqlang: **odatiy ish** yoki **hozir bo'layotgan ish**.

## Present Simple — odatda, doim, har kuni
• It **never snows** here in Valencia.
• **Does** it often **rain** there in March?
• I usually **wear** jeans. · What **do** you **do**? — I'm a teacher. (kasb)
• Signal so'zlar: **always, usually, often, sometimes, never, every day**

## Present Continuous — hozir, ayni paytda
• Look! It**'s snowing**!
• I**'m walking** home, and the sun**'s shining**.
• Today I**'m wearing** a suit. · What **are** you **doing**? — I'm reading. (hozir)
• Signal so'zlar: **now, right now, at the moment, today, Look!, Listen!**

## Ob-havo
• **What's the weather like?** — It's **sunny / cloudy / windy / foggy / hot / cold**.
• Hozir: It**'s raining**. It**'s snowing**. · Odatda: It **rains** a lot. It hardly ever **snows**.

## Do'konda
• Can I help you? — Yes, what **size** is this shirt? · Can I **try it on**? · **How much** is it?
• **this / these** (yaqindagi), **that / those** (uzoqdagi): this shirt, these shoes, that jacket, those jeans.`,
    [
      q("Look! It ___.", ["'s raining", "rains", "raining", "rain"]),
      q("It ___ in Tashkent in July.", ["never snows", "isn't snowing never", "is never snowing", "never snowing"]),
      q("___ it often rain in London?", ["Does", "Is", "Do", "Are"]),
      q("What ___? — I'm an engineer.", ["do you do", "are you doing", "you do", "do you doing"]),
      q("What ___? — I'm cooking dinner.", ["are you doing", "do you do", "you are doing", "are you do"]),
      q("I usually wear jeans, but today I ___ a suit.", ["'m wearing", "wear", "wears", "wearing"]),
      q("What's the weather ___ today?", ["like", "as", "how", "is"]),
      q("Can I ___ this shirt on?", ["try", "put", "take", "wear"]),
      q("___ shoes over there are nice.", ["Those", "These", "This", "That"]),
      q("The season after summer is ___.", ["autumn", "spring", "winter", "May"]),
    ]
  ),
  "EF-ELE-16": rule(
    "Object pronouns: me, you, him, her, it, us, them",
    `Gapda olmosh **fe'ldan oldin** (ega) va **fe'ldan keyin** (to'ldiruvchi) turli shaklda bo'ladi.

## Ega va to'ldiruvchi olmoshlar
• I → **me** · you → **you** · he → **him** · she → **her**
• it → **it** · we → **us** · they → **them**

## Qayerda ishlatiladi?
• **Fe'ldan keyin**: I like Anna. → I like **her**. · Do you know **him**?
• **Predlogdan keyin**: Look at **them**! · Wait for **me**! · Listen to **it**.
• **Fe'ldan oldin** — ega olmoshi: **He** works in the fields. (Him works — xato)

## Egalik olmoshlari bilan adashtirmang
• **his / her / their** + ot: **their** mother, **his** bottle, **her** ring
• **him / her / them** — yolg'iz o'zi: Their mother looks after **them**.
• **her** ikkalasi ham bo'la oladi: I like **her**. · **Her** ring is silver.`,
    [
      q("I don't know Tom. Do you know ___?", ["him", "he", "his", "them"]),
      q("This is Lola. I like ___.", ["her", "she", "hers", "him"]),
      q("Where are my glasses? I can't find ___.", ["them", "they", "it", "their"]),
      q("Can you help ___? We're lost.", ["us", "we", "our", "them"]),
      q("___ is my brother.", ["He", "Him", "His", "Them"]),
      q("___ mother looks after them.", ["Their", "Them", "They", "There"]),
      q("Look at ___! They're dancing.", ["them", "they", "their", "us"]),
      q("Call ___ tomorrow, please.", ["me", "I", "my", "mine"]),
      q("I love this song. Do you like ___?", ["it", "them", "him", "its"]),
      q("Which is correct?", ["She gives him a box.", "She gives he a box.", "Her gives him a box.", "She gives his a box."]),
    ]
  ),
  "EF-ELE-17": rule(
    "like / love / don't mind / hate + fe'l-ing; sanalar",
    `Biror ishni yoqtirish-yoqtirmaslik haqida gapirganda, fe'lga **-ing** qo'shiladi.

## Shakl
• 😍 I **love** cook**ing**. · 🙂 I **like** get**ting** up early.
• 😐 I **don't mind** work**ing** on Saturdays. (menga farqi yo'q)
• 🙁 I **don't like** driv**ing** at night. · 😡 I **hate** clean**ing** the flat.
• So'roq: **Do** you **like** swimm**ing**? · **Does** she **like** dancing?
• **-ing** imlosi: get → ge**tt**ing, swim → swi**mm**ing, drive → driv**ing**

## Tartib sonlar
• 1st **first** · 2nd **second** · 3rd **third** · 4th fourth · 5th **fifth**
• 8th **eighth** · 9th **ninth** · 12th **twelfth** · 20th **twentieth** · 21st twenty-**first** · 30th **thirtieth**
• Ko'pchiligi son + **-th**: six → sixth, seven → seventh.

## Sanani aytish
• Yoziladi: 1/3 yoki 1st March → aytiladi: **the first of March**
• Predlog: **on** the third of May · **in** May (faqat oy)`,
    [
      q("I love ___ in the sea.", ["swimming", "swim", "swiming", "to swimming"]),
      q("She hates ___ up early.", ["getting", "get", "geting", "gets"]),
      q("I don't mind ___ the washing-up.", ["doing", "do", "does", "to doing"]),
      q("___ he like watching football?", ["Does", "Do", "Is", "Are"]),
      q("3rd = ___", ["third", "three", "thirth", "threeth"]),
      q("12th = ___", ["twelfth", "twelveth", "twelvth", "twelf"]),
      q("5th = ___", ["fifth", "fiveth", "fivth", "fift"]),
      q("How do you say 1/3?", ["the first of March", "the one of March", "March one", "the first March of"]),
      q("My birthday is ___ the second of June.", ["on", "in", "at", "of"]),
      q("Which is correct?", ["I don't like driving at night.", "I don't like drive at night.", "I not like driving at night.", "I don't like to driving at night."]),
    ]
  ),
  "EF-ELE-18": rule(
    "Takrorlash: be yoki do?",
    `So'roq va inkor gaplarda **be** (am / is / are) yoki **do / does** ishlatiladi. Qaysi biri kerakligini gapdagi so'z hal qiladi.

## be (am / is / are)
• **Ot, sifat, joy** bilan: She **is** British. **Is** he a musician? They **aren't** happy.
• **Present Continuous**da (+ -ing): She **isn't** listening. What **are** you doing?
• Where **is** Adele from? (be from)

## do / does
• **Present Simple**dagi boshqa fe'llar bilan: **Do** you play in a band? I **don't** like hip hop.
• he / she / it → **does / doesn't**: **Does** he play the piano? She **doesn't** sing.
• What kind of music **do** you listen to?

## Esda tuting
• **be** va **do** birga kelmaydi: Are you like jazz? — xato → **Do** you like jazz?
• **-ing** bo'lsa → **be**: She **is** play**ing**. (She does playing — xato)

## Musiqachilar
• -ist: piano → **pianist**, violin → **violinist**, guitar → **guitarist**
• -er: drums → **drummer** · player: **bass player**, **keyboard player**`,
    [
      q("___ you like jazz?", ["Do", "Are", "Does", "Is"]),
      q("___ she a musician?", ["Is", "Does", "Do", "Are"]),
      q("I ___ like hip hop.", ["don't", "'m not", "doesn't", "isn't"]),
      q("He ___ listening to me.", ["isn't", "doesn't", "don't", "aren't"]),
      q("Where ___ Adele from?", ["is", "does", "do", "are"]),
      q("___ he play the guitar?", ["Does", "Is", "Do", "Are"]),
      q("What ___ you doing?", ["are", "do", "does", "is"]),
      q("A person who plays the violin is a ___.", ["violinist", "violiner", "violin player man", "violinman"]),
      q("A person who plays the drums is a ___.", ["drummer", "drumist", "drumer", "drummist"]),
      q("Which is correct?", ["They aren't happy.", "They don't happy.", "They doesn't happy.", "They not happy."]),
    ]
  ),
  "EF-ELE-19": rule(
    "Past Simple: was / were",
    `**be** fe'lining o'tgan zamoni — **was / were** (o'zbekcha **edi**, **bo'lgan**).

## Shakllari
• (+) I / he / she / it **was** · you / we / they **were**
• (−) He **wasn't** married. · They **weren't** very happy.
• (?) **Was** it expensive? — Yes, it **was**. / No, it **wasn't**.
• **Were** they at the concert? — Yes, they **were**. / No, they **weren't**.
• **Where were** you born? · **Who was** he? — He was a famous painter.

## Esda tuting
• **I was born** in 1990. (Tug'ilgan — doim o'tgan zamon; I born — xato)
• **did** ishlatilmaydi: Was it expensive? (Did it expensive — xato)
• Vaqt so'zlari: **yesterday**, **last night**, **two years ago**, **in 1853**, **when I was a child**

## Kasb so'zlari
• fe'l + **-er / -or**: write → writer, paint → painter, act → act**or**, invent → invent**or**
• ot + **-ist / -ian**: art → art**ist**, science → scient**ist**, music → music**ian**, politics → politic**ian**`,
    [
      q("He ___ born in 1853.", ["was", "were", "is", "did"]),
      q("Where ___ you yesterday?", ["were", "was", "did", "are"]),
      q("They ___ at home last night.", ["weren't", "wasn't", "didn't", "not were"]),
      q("___ it expensive?", ["Was", "Were", "Did", "Does"]),
      q("Were you tired? — Yes, I ___.", ["was", "were", "did", "am"]),
      q("Which is correct?", ["I was born in 1999.", "I born in 1999.", "I am born in 1999.", "I were born in 1999."]),
      q("A person who writes novels is a ___.", ["novelist", "noveler", "novelian", "novelor"]),
      q("A person who works in politics is a ___.", ["politician", "politicist", "politicer", "politicor"]),
      q("invent → ___", ["inventor", "inventer", "inventist", "inventian"]),
      q("She ___ a big fan of jazz when she was a teenager.", ["was", "were", "is", "did"]),
    ]
  ),
  "EF-ELE-20": rule(
    "Past Simple: to'g'ri fe'llar (-ed)",
    `O'tgan zamonda tugagan ish uchun **Past Simple** ishlatiladi. To'g'ri fe'llarga **-ed** qo'shiladi va u **hamma shaxslar** uchun bir xil.

## Shakllari
• (+) I / he / they book**ed** the tickets.
• (−) He **didn't want** to pay. (didn't + fe'lning **asl shakli**)
• (?) **Did** you **check** the airport? — Yes, I **did**. / No, I **didn't**.
• **Where did** they **want** to go? — They want**ed** to go to Trinidad.

## -ed imlosi
• Oddiy: ask → ask**ed**, want → want**ed**
• **-e** bilan tugasa → **-d**: decide → decide**d**, live → live**d**
• undosh + **y** → **-ied**: study → stud**ied**, reply → repl**ied**
• qisqa unli + undosh → ikkilanadi: stop → sto**pp**ed, travel → trave**ll**ed

## -ed talaffuzi
• Ko'pincha /d/ yoki /t/: called /d/, booked /t/
• Faqat **t** yoki **d** dan keyin /ɪd/: wait**ed**, need**ed**, decid**ed**

## Vaqt iboralari
• **yesterday**, **last** night / week / month / summer (the last week — xato)
• five minutes **ago**, three days **ago** · **in** 2017 · **the day before yesterday**`,
    [
      q("He ___ to change his surname.", ["decided", "decide", "decides", "decideed"]),
      q("We ___ want to pay.", ["didn't", "don't", "weren't", "not"]),
      q("___ you book the tickets?", ["Did", "Do", "Were", "Was"]),
      q("Did she call you? — No, she ___.", ["didn't", "doesn't", "wasn't", "not called"]),
      q("study → ___", ["studied", "studyed", "studed", "studdied"]),
      q("stop → ___", ["stopped", "stoped", "stopt", "stopied"]),
      q("In which verb is -ed /ɪd/?", ["waited", "called", "booked", "lived"]),
      q("I saw her ___.", ["three days ago", "ago three days", "before three days", "three days last"]),
      q("We went to Turkey ___.", ["last summer", "the last summer", "in last summer", "summer ago"]),
      q("Which is correct?", ["Did you watch TV last night?", "Did you watched TV last night?", "Do you watched TV last night?", "Were you watch TV last night?"]),
    ]
  ),
  "EF-ELE-21": rule(
    "Past Simple: noto'g'ri fe'llar; yo'l so'rash",
    `Ko'p fe'llar o'tgan zamonda **-ed** olmaydi — ularning shaklini yodlash kerak.

## Eng kerakli noto'g'ri fe'llar
• go → **went** · have → **had** · get → **got** · buy → **bought**
• come → **came** · drink → **drank** · find → **found** · know → **knew**
• say → **said** · take → **took** · think → **thought** · wear → **wore**
• can → **could** · feel → **felt** · put → **put**

## Inkor va so'roq — to'g'ri fe'llar kabi
• (−) I **didn't go** out. (didn't went — xato)
• (?) **Did** you **have** a good time? — Yes, I **did**. / No, I **didn't**.
• What **did** you **do** at midnight? — We **went** to a party.
• **was / were** bilan **did** ishlatilmaydi: Where **were** you? How **was** the weather?

## Yo'l so'rash va ko'rsatish
• **Excuse me**, is the museum near here? · Sorry, **can you say that again**, please?
• **Go straight on**. · **Turn left / right** at the traffic lights. · **Go past** the church.
• It's **on the corner** / **opposite** the bank / **at the end of the street**. **You can't miss it.**`,
    [
      q("We ___ to a party last night.", ["went", "goed", "go", "gone"]),
      q("She ___ a beautiful dress.", ["wore", "weared", "wear", "worn"]),
      q("Did you ___ a good time?", ["have", "had", "has", "having"]),
      q("I didn't ___ my phone.", ["find", "found", "finded", "finds"]),
      q("buy → ___", ["bought", "buyed", "brought", "boughted"]),
      q("think → ___", ["thought", "thinked", "taught", "thoughted"]),
      q("What ___ you do at midnight?", ["did", "were", "do", "was"]),
      q("Where ___ you at midnight?", ["were", "did", "was", "do"]),
      q("___ left at the traffic lights.", ["Turn", "Go", "Take", "Walk"]),
      q("The bank is ___ the station — on the other side of the street.", ["opposite", "on the corner", "straight on", "past"]),
    ]
  ),
  "EF-ELE-22": rule(
    "Past Simple: to'g'ri va noto'g'ri fe'llar",
    `Past Simple'da tasdiq gapda fe'l **ikki xil** bo'ladi, inkor va so'roqda esa **hammasi bir xil** ishlaydi.

## Tasdiq (+)
• To'g'ri fe'llar: **-ed** — arrive → arriv**ed**, kill → kill**ed**, hate → hat**ed**
• Noto'g'ri fe'llar: yodlanadi — sit → **sat**, sleep → **slept**, speak → **spoke**, see → **saw**, hear → **heard**, read → **read** /red/

## Inkor (−) va so'roq (?) — doim did
• I **didn't** kill him. · Nobody **didn't** … emas → **Nobody spoke**.
• **Did** you **hear** anything? — Yes, I **did**. / No, I **didn't**.
• **What time did** you **go** to bed? · **What did** you **do** after dinner?
• **did** dan keyin fe'l **asl shaklda**: Did you **see**…? (Did you saw — xato)

## be — alohida
• **was / were** bilan **did** ishlatilmaydi: **Were** you angry? (Did you angry — xato)
• Was your husband asleep? — I don't know.

## Esda tuting
• **read** yozilishi o'zgarmaydi, lekin o'tgan zamonda /red/ deb o'qiladi.`,
    [
      q("Nobody ___.", ["spoke", "speaked", "didn't speak", "spoken"]),
      q("We ___ in different rooms.", ["slept", "sleeped", "sleep", "slep"]),
      q("___ you hear anything?", ["Did", "Were", "Do", "Was"]),
      q("I didn't ___ anybody.", ["see", "saw", "seen", "seed"]),
      q("___ you angry with him?", ["Were", "Did", "Was", "Do"]),
      q("The inspector ___ at nine.", ["arrived", "arrive", "did arrive", "arrives"]),
      q("They ___ down in the library.", ["sat", "sitted", "sit", "seat"]),
      q("What time ___ you get up?", ["did", "were", "do", "was"]),
      q("Which verb is irregular?", ["sleep", "kill", "hate", "close"]),
      q("Which is correct?", ["She didn't hear anything.", "She didn't heard anything.", "She not heard anything.", "She wasn't hear anything."]),
    ]
  ),
  "EF-ELE-23": rule(
    "there is / there are, some / any",
    `Biror joyda nima **bor** yoki **yo'q**ligini aytish uchun **there is / there are** ishlatiladi (o'zbekcha **...da ... bor**).

## Birlik (a / an)
• (+) **There's** (= there is) a library.
• (−) **There isn't** a dishwasher.
• (?) **Is there** a garage? — Yes, **there is**. / No, **there isn't**.

## Ko'plik
• (+) **There are some** families in the village. (bir nechta — aniq son emas)
• (−) **There aren't any** neighbours near here.
• (?) **Are there any** neighbours? — Yes, **there are**. / No, **there aren't**.
• **How many** bedrooms **are there**? — There are six.

## some yoki any?
• **some** — tasdiq gapda: There are **some** books.
• **any** — inkor va so'roqda: There aren't **any** shops. Are there **any** chairs?
• **There are three** families (aniq son) — **There are some** families (bir nechta).

## Esda tuting
• **It has** a garage — bu xato ma'noda; uy haqida: **There's** a garage.`,
    [
      q("___ a big garden.", ["There's", "There are", "It's", "It has"]),
      q("___ three bathrooms upstairs.", ["There are", "There's", "There is", "They are"]),
      q("There ___ a dishwasher.", ["isn't", "aren't", "not", "no"]),
      q("___ a garage? — Yes, there is.", ["Is there", "Are there", "There is", "Has it"]),
      q("Are there ___ neighbours?", ["any", "some", "a", "an"]),
      q("There are ___ pictures on the wall.", ["some", "any", "a", "an"]),
      q("There aren't ___ shops near here.", ["any", "some", "a", "no"]),
      q("How many bedrooms ___?", ["are there", "there are", "is there", "there is"]),
      q("Are there any chairs? — No, there ___.", ["aren't", "isn't", "don't", "not"]),
      q("Which is correct?", ["There's a lamp next to the bed.", "There are a lamp next to the bed.", "It's a lamp next to the bed there.", "There is lamps next to the bed."]),
    ]
  ),
  "EF-ELE-24": rule(
    "there was / there were; predloglar",
    `**there is / there are** ning o'tgan zamoni — **there was / there were** (o'zbekcha **...da ... bor edi**).

## Shakllari
• Birlik: **There was** a strange noise. · **There wasn't** a TV. · **Was there** a TV? — Yes, there **was**. / No, there **wasn't**.
• Ko'plik: **There were** two beds. · **There weren't any** ghosts. · **Were there any** ghosts? — No, there **weren't**.
• **did** ishlatilmaydi: Did there a noise? — xato → **Was there** a noise?

## Joy predloglari (qayerda?)
• **in** (ichida), **on** (ustida), **under** (ostida), **above / below** (tepasida / pastida)
• **in front of** (oldida), **behind** (orqasida), **next to** (yonida), **near** (yaqinida)
• **between** A and B (orasida), **opposite** (qarshisida — of qo'shilmaydi)

## Harakat predloglari (qayerga?)
• **up / down** the stairs · **into / out of** the room
• **across** the bridge · **along** the river · **through** the door
• **over** the wall · **round** the castle · **past** the church · **towards** him`,
    [
      q("There ___ a strange noise last night.", ["was", "were", "is", "did"]),
      q("There ___ any people in the street.", ["weren't", "wasn't", "didn't", "aren't"]),
      q("___ a TV in the room?", ["Was there", "Were there", "Did there", "Is it"]),
      q("___ any ghosts? — No, there weren't.", ["Were there", "Was there", "Did there", "Are there"]),
      q("The hotel is ___ two parks.", ["between", "opposite", "across", "through"]),
      q("The bank is ___ the station.", ["opposite", "opposite of", "between", "across of"]),
      q("The ghost walked ___ the door.", ["through", "across", "along", "over"]),
      q("We walked ___ the bridge to the other side.", ["across", "through", "into", "under"]),
      q("He jumped ___ the window.", ["out of", "out", "off of", "from of"]),
      q("Which is correct?", ["Were there any guests?", "Was there any guests?", "Did there any guests?", "Were there a guests?"]),
    ]
  ),
  "EF-ELE-25": rule(
    "Sanaladigan / sanalmaydigan otlar: a / an, some / any",
    `Inglizchada otlar ikki xil: **sanaladigan** (bitta, ikkita …) va **sanalmaydigan** (sanab bo'lmaydi).

## Sanaladigan otlar (countable)
• Birlik: **a** banana, **an** egg, **an** apple (unli tovushdan oldin **an**)
• Ko'plik: **some** bananas, **some** eggs (tasdiq) · **any** eggs (inkor, so'roq)

## Sanalmaydigan otlar (uncountable)
• bread, rice, milk, cheese, sugar, water, meat, coffee, pasta …
• **a / an** olmaydi va ko'plik **-s** olmaydi: **some** bread (a bread — xato), **some** milk (milks — xato)

## some yoki any?
• (+) There's **some** milk. · I'd like **some** rice.
• (−) We don't have **any** milk. · There aren't **any** tomatoes.
• (?) Is there **any** juice? · Are there **any** eggs?
• Taklif va iltimosda — **some**: Can I have **some** water? Would you like **some** tea?

## O'lchov so'zlari
• **a cup of** coffee · **a piece of** bread · **a bottle of** water · **a glass of** milk`,
    [
      q("I'd like ___ egg, please.", ["an", "a", "some", "any"]),
      q("Can I have ___ bread?", ["some", "a", "an", "any"]),
      q("We don't have ___ sugar.", ["any", "some", "a", "an"]),
      q("Are there ___ tomatoes?", ["any", "some", "a", "an"]),
      q("Which is uncountable?", ["rice", "banana", "egg", "potato"]),
      q("Which is countable?", ["onion", "milk", "cheese", "bread"]),
      q("Which is correct?", ["There's some milk in the fridge.", "There are some milks in the fridge.", "There's a milk in the fridge.", "There's any milk in the fridge."]),
      q("I had ___ sandwich for lunch.", ["a", "an", "some", "any"]),
      q("a ___ of coffee", ["cup", "piece", "slice", "loaf"]),
      q("Would you like ___ tea?", ["some", "any", "a", "an"]),
    ]
  ),
  "EF-ELE-26": rule(
    "Miqdor so'zlari: how much / how many, a lot of, a little, a few",
    `Miqdor haqida so'rash va javob berish ot **sanaladigan** yoki **sanalmaydigan** ekaniga bog'liq.

## So'roq
• Sanalmaydigan: **How much** sugar do you eat? (qancha)
• Sanaladigan: **How many** eggs do you eat? (nechta)

## Javoblar (ko'pdan kamga)
| | Sanalmaydigan (sugar) | Sanaladigan (biscuits) |
|---|---|---|
| ko'p | **a lot** / **a lot of** sugar | **a lot** / **a lot of** biscuits |
| ancha | **quite a lot** | **quite a lot** |
| oz | **not much** · **a little** | **not many** · **a few** |
| hech | **none** | **none** |

• Gapda: There's **a lot of** salt in crisps. · I eat **a few** biscuits. · There's **a little** sugar in it.
• Inkorda: I don't eat **much** sugar. · I don't eat **many** sweets.
• Qisqa javobda **of** tushadi: How much? — **A lot.** (a lot of — faqat otdan oldin)
• **too much** = haddan ortiq: Don't eat **too much** salt.

## Idishlar
**a bottle of** water · **a box of** chocolates · **a can of** Coke · **a carton of** milk · **a jar of** jam · **a packet of** biscuits · **a tin of** tuna`,
    [
      q("___ sugar do you eat?", ["How much", "How many", "How lot", "How"]),
      q("___ eggs do you want?", ["How many", "How much", "How lot", "How"]),
      q("I eat ___ biscuits a week.", ["a few", "a little", "much", "a lot"]),
      q("There's ___ sugar in dark chocolate.", ["a little", "a few", "many", "few of"]),
      q("I don't drink ___ coffee.", ["much", "many", "a few", "lot"]),
      q("I don't eat ___ sweets.", ["many", "much", "a little", "lot"]),
      q("There's ___ salt in crisps.", ["a lot of", "a lot", "many", "a few"]),
      q("How much fast food do you eat? — ___. I never eat it.", ["None", "A few", "Many", "A lot"]),
      q("a ___ of jam", ["jar", "can", "carton", "box of"]),
      q("Which is correct?", ["How much water do you drink?", "How many water do you drink?", "How much waters do you drink?", "How many waters you drink?"]),
    ]
  ),
  "EF-ELE-27": rule(
    "Qiyoslash sifatlari (comparative adjectives)",
    `Ikki narsani solishtirganda sifatning **qiyosiy darajasi** + **than** ishlatiladi (o'zbekcha **...dan ...roq**): Gold is heavier **than** silver. — Oltin kumushdan og'irroq.

## Qanday yasaladi?
• Bir bo'g'inli: **+er** — loud → **louder**, short → **shorter**, cheap → **cheaper**
• **-e** bilan tugasa: **+r** — nice → **nicer**, large → **larger**
• Bitta unli + bitta undosh: undosh **ikkilanadi** — big → **bigger**, hot → **hotter**, thin → **thinner**
• Undosh + **y**: **y → ier** — heavy → **heavier**, easy → **easier**, happy → **happier**
• Uzun sifatlar (2–3+ bo'g'in): **more** + sifat — **more** dangerous, **more** difficult, **more** expensive
• Noto'g'ri: good → **better**, bad → **worse**, far → **further**

## Eslatma
• **than** (dan), **then** emas: bigger **than** Japan
• **more** va **-er** birga ishlatilmaydi: more bigger — xato
• Talaffuz: **-er** va **than** kuchsiz /ə/ bilan aytiladi: a loud**er** noise **than** a lion

## Katta sonlar
• 199 = one hundred **and** ninety-nine · 650 = six hundred **and** fifty
• 4,000 = four thousand · 25,000 = twenty-five thousand · 67,000,000 = sixty-seven million
• **hundred, thousand, million** songa ko'plik **-s** olmaydi: two hundred (two hundreds — xato)`,
    [
      q("China is ___ than Japan.", ["bigger", "biger", "more big", "more bigger"]),
      q("Gold is ___ than silver.", ["heavier", "heavyer", "more heavy", "heavyest"]),
      q("K2 is ___ than Everest.", ["more difficult", "difficulter", "more difficulter", "difficult"]),
      q("Today is ___ than yesterday. (good)", ["better", "gooder", "more good", "best"]),
      q("The weather is ___ than last week. (bad)", ["worse", "badder", "more bad", "worst"]),
      q("My sister is taller ___ me.", ["than", "then", "that", "as"]),
      q("Edinburgh is ___ than Sydney in July. (hot)", ["hotter", "hoter", "more hot", "hottest"]),
      q("This test is ___ than the last one. (easy)", ["easier", "easyer", "more easy", "more easier"]),
      q("650 =", ["six hundred and fifty", "six hundreds fifty", "sixty-five", "six hundred fifteen"]),
      q("Which is correct?", ["There are two hundred people.", "There are two hundreds people.", "There are two hundreds of people.", "There are two hundred of people."]),
    ]
  ),
  "EF-ELE-28": rule(
    "Orttirma daraja (superlative adjectives)",
    `Uch yoki undan ko'p narsa ichida **eng ...** ni aytish uchun **the** + sifatning orttirma darajasi ishlatiladi: The Nile is **the longest** river **in** the world. — Nil dunyodagi **eng uzun** daryo.

## Qanday yasaladi?
| Sifat | Qiyosiy | Orttirma |
|---|---|---|
| old, tall, long | older | **the oldest**, **the tallest** |
| nice, safe (-e) | nicer | **the nicest**, **the safest** |
| big, hot (undosh ikkilanadi) | bigger | **the biggest**, **the hottest** |
| busy, happy (y → i) | busier | **the busiest**, **the happiest** |
| dangerous, beautiful | more dangerous | **the most dangerous**, **the most beautiful** |
| good / bad | better / worse | **the best** / **the worst** |

## Eslatma
• Orttirma darajadan oldin doim **the**: Monday is **the worst** day (worst day — xato).
• Joydan keyin **in**: the tallest building **in** the world / **in** my town (of the world — xato).
• **most** va **-est** birga ishlatilmaydi: the most funniest — xato → **the funniest**.
• Talaffuz: **the most d**angerous, **fas-test** — undoshlar guruhini tushirib qoldirmang.`,
    [
      q("Russia is ___ country in the world.", ["the biggest", "the bigest", "the most big", "biggest"]),
      q("What's ___ building in your town?", ["the oldest", "the older", "the most old", "oldest of"]),
      q("This is ___ street in the city.", ["the busiest", "the busyest", "the most busy", "busiest of"]),
      q("It's ___ place in the world to cross the road.", ["the most dangerous", "the dangerousest", "the more dangerous", "most dangerous of"]),
      q("This is ___ restaurant in town. (good)", ["the best", "the goodest", "the better", "the most good"]),
      q("Monday is ___ day of the week. (bad)", ["the worst", "the baddest", "worse", "the most bad"]),
      q("The tallest cathedral ___ the world is in Ulm.", ["in", "of", "on", "at"]),
      q("July is ___ month. (hot)", ["the hottest", "the hotest", "the most hot", "hotter"]),
      q("Which is correct?", ["She's the funniest person I know.", "She's the most funniest person I know.", "She's the funnyest person I know.", "She's funniest person I know."]),
      q("Which is correct?", ["What's the most beautiful square?", "What's the beautifulest square?", "What's most beautiful square?", "What's the more beautiful square?"]),
    ]
  ),
  "EF-ELE-29": rule(
    "be going to (rejalar)",
    `Kelajakdagi **rejalar** haqida gapirish uchun **be going to + fe'lning oddiy shakli** ishlatiladi (o'zbekcha **...moqchiman, ...aman**): I'm **going to rent** a flat. — Kvartira ijaraga olmoqchiman.

## Shakllari
| | (+) | (−) | (?) |
|---|---|---|---|
| I | I**'m going to** fly | I**'m not going to** fly | **Am** I **going to** fly? |
| he / she / it | She**'s going to** stay | She **isn't going to** stay | **Is** she **going to** stay? |
| you / we / they | We**'re going to** visit | We **aren't going to** visit | **Are** you **going to** visit? |

• Qisqa javob: Are you going to go out? — Yes, I **am**. / No, I**'m not**.
• **do / does** ishlatilmaydi: Do you going to…? — xato → **Are** you going to…?
• **going to** dan keyin fe'l o'zgarmaydi: going to **visit** (visiting / visits — xato).
• **go** fe'li bilan: I'm going to **go** to France yoki qisqaroq: I'm **going to** France.

## Kelajak vaqt iboralari
**tomorrow** · **tonight** · **the day after tomorrow** · **next** week / month / year / summer · **this** summer / weekend · **in two weeks' time**

## Taklif qilish
**Let's** go to Paris. · **Why don't we** stay in a hostel? — **That's a good idea.**`,
    [
      q("We ___ going to rent a flat.", ["'re", "'s", "do", "be"]),
      q("She ___ going to stay in a hotel.", ["isn't", "doesn't", "aren't", "not"]),
      q("___ you going to go out tonight?", ["Are", "Do", "Is", "Does"]),
      q("I'm going to ___ a film.", ["see", "seeing", "saw", "sees"]),
      q("What ___ he going to do next year?", ["is", "does", "are", "do"]),
      q("Are you going to fly? — Yes, I ___.", ["am", "do", "going", "will"]),
      q("They're going to visit us ___.", ["next week", "last week", "yesterday", "a week ago"]),
      q("___ don't we eat out tonight?", ["Why", "What", "How", "Let's"]),
      q("Which is correct?", ["I'm going to visit my grandparents.", "I going to visit my grandparents.", "I'm going to visiting my grandparents.", "I'm go to visit my grandparents."]),
      q("Which sentence is about a plan?", ["We're going to book a flight next week.", "We booked a flight last week.", "We book a flight every year.", "We were booking a flight."]),
    ]
  ),
  "EF-ELE-30": rule(
    "be going to (bashoratlar)",
    `**be going to** faqat reja uchun emas, **bashorat** uchun ham ishlatiladi — hozir ko'rib yoki bilib turgan narsamizga qarab kelajakni aytamiz.

## Reja yoki bashorat?
• **Reja** (o'zim qaror qildim): She's going to **go on holiday** next week.
• **Bashorat** (shunday bo'lishini o'ylayman / ko'ryapman): She's going to **be very lucky**. · Look at those clouds! **It's going to rain.**

## Shakllari (29-dars bilan bir xil)
• (+) You**'re going to** fall in love. · It**'s going to** snow.
• (−) He **isn't going to** win. · They **aren't going to** be late.
• (?) **Am** I **going to** be happy? — Yes, you **are**. / No, you**'re not**.

## Bashorat uchun foydali iboralar
• **I think** it's going to snow tonight. · **I don't think** they're going to win.
• **Be careful!** You're going to fall!
• **Maybe.** / **I'm sure.**

## So'z urg'usi
Ikki bo'g'inli so'zlarning ko'pchiligida urg'u **birinchi** bo'g'inda: **ar**gue, **for**tune, **mar**ried. Ba'zilarida — **ikkinchi**da: be**lieve**, i**dea**, sur**prise**, to**day**.`,
    [
      q("Look at those clouds. It ___ going to rain.", ["'s", "'re", "does", "will"]),
      q("___ I going to be happy?", ["Am", "Do", "Is", "Are"]),
      q("You're going to ___ married.", ["get", "getting", "got", "gets"]),
      q("Be careful! You're going to ___!", ["fall", "falling", "fell", "falls"]),
      q("I don't think they're going ___ the match.", ["to win", "win", "winning", "to winning"]),
      q("Which is a prediction?", ["It's going to be cold tomorrow.", "We're going to book a hotel.", "I'm going to visit my aunt on Sunday.", "They're going to rent a car."]),
      q("Which is a plan?", ["I'm going to start a new course in May.", "You're going to be lucky.", "It's going to snow.", "Our team is going to lose."]),
      q("Which word is stressed on the second syllable?", ["believe", "argue", "money", "travel"]),
      q("Which word is stressed on the first syllable?", ["fortune", "surprise", "idea", "today"]),
      q("Which is correct?", ["I think it's going to snow tonight.", "I think it going to snow tonight.", "I think it's going to snowing tonight.", "I think it's go to snow tonight."]),
    ]
  ),
  "EF-ELE-31": rule(
    "Ravishlar: holat ravishlari va kuchaytiruvchilar",
    `**Ravish** (adverb) ish-harakat **qanday** bajarilishini aytadi: She drives **carefully**. — U **ehtiyotkorlik bilan** haydaydi. Sifat esa otni tasvirlaydi: a **careful** driver.

## Qanday yasaladi?
• Odatda sifat + **-ly**: slow → **slowly**, quiet → **quietly**, polite → **politely**
• **-y** → **-ily**: easy → **easily**, happy → **happily**
• **-ful** → **-fully**: careful → **carefully** (ikkita l)
• Noto'g'ri: good → **well**, hard → **hard**, fast → **fast**, late → **late**
• Diqqat: **hardly** = deyarli ... emas (boshqa ma'no!). He works **hard** (qattiq ishlaydi).

## Qayerga qo'yiladi?
• Fe'ldan (yoki fe'l + to'ldiruvchidan) **keyin**: She speaks English **fluently** (speaks fluently English — xato).
• Kuchaytiruvchilar (**very, really, incredibly, quite, not very**) sifat yoki ravishdan **oldin**:
  - **really** big portions · **incredibly** friendly · **quite** fast · **very** well · **not very** good

## Sifat bilan ravishni adashtirmang
• The test was **incredibly** easy (incredible easy — xato).
• He sings **well** (sings good — xato).`,
    [
      q("He drives very ___.", ["carefully", "careful", "carefuly", "care"]),
      q("She speaks English ___.", ["well", "good", "goodly", "nice"]),
      q("My father works very ___.", ["hard", "hardly", "hardy", "hardily"]),
      q("They drive very ___.", ["fast", "fastly", "faster", "fastily"]),
      q("The portions were ___ big.", ["really", "real", "reallyly", "much"]),
      q("easy → ___", ["easily", "easyly", "easly", "easy"]),
      q("Which is correct?", ["She speaks English fluently.", "She speaks fluently English.", "She fluently speaks English fluently.", "She speaks English fluent."]),
      q("Which is correct?", ["The people are incredibly friendly.", "The people are incredible friendly.", "The people are friendly incredibly.", "The people incredibly are friendly."]),
      q("Which word is an adjective?", ["quiet", "quietly", "slowly", "politely"]),
      q("He's a ___ driver. He drives ___.", ["careful … carefully", "carefully … careful", "careful … careful", "carefully … carefully"]),
    ]
  ),
  "EF-ELE-32": rule(
    "Fe'l + to + infinitiv",
    `Ba'zi fe'llardan keyin ikkinchi fe'l **to + fe'lning oddiy shakli** (infinitiv) bilan keladi: I **decided to go** to Australia. — Avstraliyaga **borishga** qaror qildim.

## Infinitiv oladigan fe'llar
**decide** (qaror qilmoq) · **forget** (unutmoq, o'tgan: forgot) · **hope** (umid qilmoq) · **learn** (o'rganmoq) · **need** (kerak bo'lmoq) · **plan** (rejalashtirmoq, o'tgan: planned) · **promise** (va'da bermoq) · **remember** (esda tutmoq) · **try** (urinmoq, o'tgan: tried) · **want** (xohlamoq) · **would like** (xohlardim)

## Misollar
• I **want to learn** Chinese.
• Don't **forget to lock** the door.
• She **promised to help** me.
• **Would** you **like to go** to Australia? — Yes, I **would**. / No, I **wouldn't**.

## Eslatma
• **to** dan keyin fe'l o'zgarmaydi: She decided **to leave** (to left / to leaving — xato).
• Birinchi fe'l zamon bo'yicha o'zgaradi: I **wanted** to go · She **needs** to go.
• **to** kuchsiz /tə/ bilan aytiladi: I want **to** go **to** Australia.`,
    [
      q("I want ___ a new car.", ["to buy", "buy", "buying", "to buying"]),
      q("Would you like ___ to the cinema?", ["to come", "come", "coming", "to coming"]),
      q("She decided ___ her job.", ["to leave", "leave", "leaving", "to left"]),
      q("Don't forget ___ the door.", ["to lock", "lock", "locking", "locked"]),
      q("We need ___ some milk.", ["to get", "get", "getting", "got"]),
      q("He ___ to call me, but he didn't.", ["promised", "promise to", "promising", "promised to"]),
      q("Would you like to go? — No, I ___.", ["wouldn't", "don't", "won't", "not"]),
      q("Which verb takes to + infinitive?", ["decide", "can", "must", "should"]),
      q("Which is correct?", ["I hope to see you soon.", "I hope see you soon.", "I hope seeing you soon.", "I hope to seeing you soon."]),
      q("Which is correct?", ["She learned to swim when she was eight.", "She learned swim when she was eight.", "She learned to swam when she was eight.", "She learned swimming to when she was eight."]),
    ]
  ),
  "EF-ELE-33": rule(
    "Aniq artikl: the yoki the siz",
    `O'zbek tilida artikl yo'q, shuning uchun **the** ni qachon ishlatishni yodlab olish kerak.

## the ishlatiladi
• Orttirma darajadan oldin: **the best** app, **the biggest** city
• Faqat bitta bo'lgan narsalar: **the sun**, **the world**, **the internet**, **the Tube**
• Ikkalamizga ma'lum bo'lgan aniq narsa: Can you close **the door**? (shu xonadagi eshik)
• Ilgari tilga olingan narsa: I bought a phone. **The** phone is great.

## the ishlatilmaydi
• Umuman olingan odamlar yoki narsalar (ko'plik yoki sanalmaydigan): **Men** use the internet more than **women**. · I love **dogs**. · **Music** is important to me.
• Ovqatlanish: have **breakfast / lunch / dinner**
• Ba'zi umumiy joylar: go to **work**, at **school**, at **university**, go **home**, in **bed**
• Transport bilan **by**: by **bus**, by **coach**, by **train**

## Talaffuz
• Undosh tovushdan oldin /ðə/: **the** centre, **the** sun, **the** world
• Unli tovushdan oldin /ði/: **the** alphabet, **the** end, **the** internet`,
    [
      q("___ use the internet more than women.", ["Men", "The men", "A men", "The man"]),
      q("It's ___ best app in the world.", ["the", "—", "a", "an"]),
      q("I have ___ at one o'clock.", ["lunch", "the lunch", "a lunch", "the lunches"]),
      q("She goes to ___ by bus.", ["work", "the work", "a work", "works"]),
      q("___ sun is very hot today.", ["The", "—", "A", "An"]),
      q("I love ___. They're my favourite animals.", ["dogs", "the dogs", "a dogs", "dog"]),
      q("Can you close ___ door, please?", ["the", "—", "a", "an"]),
      q("We went to Samarkand ___.", ["by coach", "by the coach", "by a coach", "with coach"]),
      q("Which is pronounced /ði/?", ["the internet", "the centre", "the sun", "the world"]),
      q("Which is correct?", ["I usually go home at six.", "I usually go to the home at six.", "I usually go to home at six.", "I usually go the home at six."]),
    ]
  ),
  "EF-ELE-34": rule(
    "Present perfect: tajriba (ever / never)",
    `**Present perfect** hayotimizda **qachondir** bo'lgan (yoki bo'lmagan) tajriba haqida gapiradi — **qachon** bo'lgani muhim emas: I**'ve read** the book. — Kitobni **o'qiganman**.

## Shakli: have / has + past participle (3-shakl)
| | (+) | (−) | (?) |
|---|---|---|---|
| I / you / we / they | I**'ve seen** it | I **haven't seen** it | **Have** you **seen** it? |
| he / she / it | She**'s read** it | She **hasn't read** it | **Has** she **read** it? |

• Qisqa javob: Have you seen it? — **Yes, I have.** / **No, I haven't.** (Yes, I did — xato)
• **'s** = **has** ham bo'lishi mumkin: Ben**'s** fallen in love = Ben **has** fallen…

## Past participle (3-shakl)
• To'g'ri fe'llar: **-ed** (o'tgan zamon bilan bir xil): watch → **watched**, open → **opened**, book → **booked**
• Noto'g'ri fe'llar — yodlash kerak: see – saw – **seen** · read – read – **read** /red/ · hear – heard – **heard** · buy – bought – **bought** · fall – fell – **fallen** · give – gave – **given** · leave – left – **left** · tell – told – **told** · be – was – **been** · eat – ate – **eaten**

## ever va never
• **Have** you **ever** cried in a film? — Hech ... ganmisan?
• I**'ve never** opened a bank account. — Hech qachon ... maganman. (**never** bilan **not** ishlatilmaydi)`,
    [
      q("I ___ seen that film.", ["'ve", "'s", "did", "am"]),
      q("She ___ read the book.", ["has", "have", "did", "is"]),
      q("___ you ever cried in a film?", ["Have", "Did", "Has", "Do"]),
      q("Have you seen it? — No, I ___.", ["haven't", "didn't", "don't", "hasn't"]),
      q("see → past participle", ["seen", "saw", "seed", "sawn"]),
      q("give → past participle", ["given", "gave", "gived", "give"]),
      q("leave → past participle", ["left", "leaved", "leave", "lefted"]),
      q("Ben's ___ in love with Sally.", ["fallen", "fell", "fall", "falled"]),
      q("Which is correct?", ["I've never been to London.", "I haven't never been to London.", "I've never went to London.", "I never have been to London."]),
      q("Which is correct?", ["Has he ever read a Japanese novel?", "Have he ever read a Japanese novel?", "Did he ever read a Japanese novel?", "Has he ever readed a Japanese novel?"]),
    ]
  ),
  "EF-ELE-35": rule(
    "Present perfect yoki past simple?",
    `Ikkalasi ham o'tgan voqea haqida, lekin farqi bor.

## Present perfect — tajriba, vaqt aytilmaydi
• **Have** you **been** to the new Thai restaurant? — Hech borganmisan?
• I**'ve eaten** Japanese food. · She**'s never won** a medal.
• Ko'pincha: **ever, never, recently, twice, three times**

## Past simple — aniq vaqt, aniq voqea
• I **went** there **last week**. · **When did** you **go** there? · **Did** you **like** it?
• Vaqt iboralari: **yesterday, last week / month / year, two days ago, in 2020, on Wednesday, when I was a child**

## Odatiy suhbat
Suhbat ko'pincha present perfect bilan boshlanadi, keyin tafsilotlar past simple bilan so'raladi:
A: **Have** you **been** to Mexican Wave? — B: Yes, I **have**.
A: **When did** you **go** there? — B: Last month. I **went** with people from work.

## Eslatma
• Aniq vaqt bilan present perfect ishlatilmaydi: I've went / I've been there last year — xato → I **went** there last year.
• **When** bilan savol — doim past simple: When **did** you meet him?

## Past participle (3-shakl)
be → **been** · do → **done** · eat → **eaten** · speak → **spoken** · sing → **sung** · lose → **lost** · meet → **met** · win → **won** · get → **got** · have → **had**`,
    [
      q("Have you been to Mexican Wave? — Yes. I ___ there last month.", ["went", "have been", "have gone", "go"]),
      q("___ you ever been to Samarkand?", ["Have", "Did", "Were", "Do"]),
      q("When ___ you go there?", ["did", "have", "were", "do"]),
      q("I ___ my phone yesterday.", ["lost", "have lost", "lose", "losed"]),
      q("She ___ a medal in 2020.", ["won", "has won", "wins", "has winned"]),
      q("I've never ___ Japanese food.", ["eaten", "ate", "eat", "eated"]),
      q("Have you ever ___ to a famous person?", ["spoken", "spoke", "speaked", "speak"]),
      q("Which time expression goes with the past simple?", ["last week", "ever", "never", "recently"]),
      q("Which is correct?", ["I went to London last year.", "I've been to London last year.", "I've went to London last year.", "I go to London last year."]),
      q("Which is correct?", ["Have you ever sung in public?", "Did you ever sung in public?", "Have you ever sang in public?", "Have you ever sing in public?"]),
    ]
  ),
  "EF-ELE-36": rule(
    "Takrorlash: savol tuzish",
    `Inglizcha savolda **yordamchi fe'l** egadan **oldin** keladi. Qaysi yordamchi fe'l kerakligi zamonga bog'liq.

## Savol tartibi
**(So'roq so'z) + yordamchi fe'l + ega + asosiy fe'l …?**
• **Where do you live?** (Where you live? — xato)

## Qaysi yordamchi fe'l?
| Zamon / tuzilma | Savol |
|---|---|
| be (am / is / are) | **Are** you tidy? · Where **are** your parents from? |
| Present simple | What **do** you usually do? · **Does** she like jazz? |
| Present continuous | Why **are** you learn**ing** English? |
| Past simple | What **did** you do last weekend? (did + fe'lning 1-shakli: did you **get**) |
| be going to | Where **are** you **going to** go? |
| can | **Can** you play a musical instrument? (Does he can — xato) |
| Present perfect | **Have** you ever **been** to Britain? · **Has** she **seen** it? |

## So'roq so'zlar
**What** (nima) · **Where** (qayerda) · **When** (qachon) · **Why** (nega) · **How** (qanday) · **Who** (kim) · **What time** (soat nechada) · **How many** (nechta) · **How much** (qancha) · **What kind of** (qanday turdagi) · **How often** (qanchalik tez-tez)

## Eslatma
• **be** va **can** bilan **do / did** ishlatilmaydi.
• **did** dan keyin fe'l o'zgarmaydi: What time did you **get** up? (got — xato)`,
    [
      q("Where ___ you live?", ["do", "are", "did", "have"]),
      q("What ___ you do last weekend?", ["did", "do", "have", "are"]),
      q("Why ___ you learning English?", ["are", "do", "did", "have"]),
      q("___ you ever been to India?", ["Have", "Did", "Are", "Do"]),
      q("___ she play the piano?", ["Can", "Does can", "Is", "Has"]),
      q("Where ___ you going to go on holiday?", ["are", "do", "did", "have"]),
      q("What time did you ___ up?", ["get", "got", "getting", "gets"]),
      q("___ he like jazz?", ["Does", "Do", "Is", "Has"]),
      q("Which is correct?", ["Where are your parents from?", "Where do your parents from?", "Where your parents are from?", "Where are from your parents?"]),
      q("Which is correct?", ["How often do you go to the gym?", "How often you go to the gym?", "How often are you go to the gym?", "How often does you go to the gym?"]),
    ]
  ),
};
