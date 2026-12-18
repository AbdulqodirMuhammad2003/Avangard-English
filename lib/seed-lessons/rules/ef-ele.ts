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
};
