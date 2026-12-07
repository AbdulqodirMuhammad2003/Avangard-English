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
};
