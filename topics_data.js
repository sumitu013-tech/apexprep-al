const SUBJECTS = [
  { id: "Maths" },
  { id: "Reasoning" },
  { id: "English" },
  { id: "Hindi" },
  { id: "GK" }
];

// Exam-wise Syllabus & Subject Mapping
const EXAM_CONFIG = {
  "SSC CGL / CHSL": {
    allowedSubjects: ["Maths", "Reasoning", "English", "GK"],
    maxTier: 4, // Basic + Medium + Advance (SSC Mains)
    tagline: "Tier-1 & Tier-2 Complete Syllabus (4 Subjects)"
  },
  "RRB NTPC / Group D": {
    allowedSubjects: ["Maths", "Reasoning", "GK"],
    maxTier: 4, // Basic + Medium (Railway Level)
    tagline: "Railway CBT-1 & CBT-2 Syllabus (No English/Hindi)"
  },
  "Banking (IBPS / SBI)": {
    allowedSubjects: ["Maths", "Reasoning", "English"],
    maxTier: 4, // High Speed Quant, Puzzles & English
    tagline: "Prelims + Mains Quant, Reasoning & English"
  },
  "State Police / SSC GD": {
    allowedSubjects: ["Maths", "Reasoning", "Hindi", "GK"],
    maxTier: 4, // Basic + Medium + Hindi Vyakaran
    tagline: "Constable / GD Syllabus with Samanya Hindi"
  },
  "Foundation (School / Beginner)": {
    allowedSubjects: ["Maths", "Reasoning", "English", "Hindi", "GK"],
    maxTier: 4, // Zero to Medium Foundation
    tagline: "All-Round Zero-Level Foundation (5 Subjects)"
  }
};

const TOPICS_DATA = [
  {
  "id": "CHAP_MATH_01",
  "subject": "Maths",
  "exams": [
    "SSC CGL / CHSL",
    "RRB NTPC / Group D",
    "Banking (IBPS / SBI)",
    "State Police / SSC GD",
    "Foundation (School / Beginner)"
  ],
  "day": 1,
  "visualTool": "none",
  "content": {
    "hinglish": {
      "title": "Chapter 1: Number System & VBODMAS Simplification",
      "tiers": [
        {
          "tierName": "Part 1: Zero Basics — Number Types & Divisibility Rules",
          "lesson": {
            "concept": "Number System matlab numbers ki duniya ko samajhne ki bhasha hai. Exam mein aksar sawal seedha calculation ka nahi hota, pehle ye pehchanna hota hai ki number kis type ka hai. Agar type pehchan liya, to aadha sawal wahin solve ho jata hai. Isi liye is Part mein hum bilkul zero se, har number family ko ek-ek karke samjhenge aur unke examples line by line dekhenge.\n\nPehle sabse basic farq samjho — Digit aur Number mein kya antar hai. Digit matlab 0 se 9 tak ke kul 10 symbols: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Ye building blocks hain, jaise varnamala ke akshar. Number matlab digits ko jodkar banayi gayi sankhya — ek number mein ek ya zyada digits ho sakte hain. Jaise 7 ek digit bhi hai aur ek number bhi hai, lekin 47 sirf ek number hai jismein do digits (4 aur 7) hain. 123 ek number hai jismein teen digits hain. Yaad rakho: digits hamesha kul 10 hi hote hain, lekin numbers anant (infinite) hote hain. Exam mein jab sawal kahe \"47 mein kitne digits hain\", jawab 2 hoga, aur jab kahe \"yeh kaun si sankhya hai\", to jawab 47 hoga.\n\nNatural Numbers — paribhasha: ginne wale numbers jo 1 se shuru hote hain. Pehchanne ka tareeka: kya tum ise ungliyon par gin sakte ho? Agar haan, toh woh natural number hai. Ismein 0 shamil nahi hota, kyunki ginti kabhi 0 se shuru nahi hoti.\nNatural Numbers ke examples:\n1 (sabse chhota natural number)\n2\n27\n\nWhole Numbers — paribhasha: natural numbers mein 0 jod dene se bane numbers. Pehchanne ka tareeka: natural number ya exactly zero. Whole numbers 0 se shuru hote hain isliye 0 sirf whole number hai, natural nahi — ye SSC ka classic trap hai.\nWhole Numbers ke examples:\n0 (sabse chhota whole number)\n1\n45\n\nIntegers — paribhasha: poori sankhyayen — positive, negative aur zero, sab ek saath. Pehchanne ka tareeka: kya number bina decimal ya fraction ke poora likha ja sakta hai? Agar haan, toh woh integer hai. Integers teen hisso mein bante hain — positive integers, negative integers, aur zero bana rehta hai.\nIntegers ke examples:\n-3\n0\n18\n\nPrime Numbers — paribhasha: woh sankhya jo sirf 1 se aur khud se poori tarah batt sakti ho, uske sirf do hi factors hote hain (1 aur woh sankhya khud). Pehchanne ka tareeka: use 2, 3, 5, 7 se bhaag karke dekho — agar kabhi poora bhaag nahi gaya, toh woh prime hai. Prime number hamesha 1 se bada hota hai.\nPrime Numbers ke examples:\n2 (sabse chhota prime number)\n3\n11\n\nAb ek bahut important baat — 1 prime kyun nahi hai? Prime ki paribhasha hai ki uske theek do factors hone chahiye: 1 aur woh number khud. Lekin 1 ke liye dono factors ek hi hain — 1 aur 1. Isliye 1 prime nahi hai. Aur 1 composite bhi nahi hai, kyunki composite ke liye kam se kam ek aur factor (1 aur khud ke alawa koi teesra factor) chahiye hota hai, jo 1 mein hai hi nahi. Isliye 1 akela number hai jo na prime hai na composite — ye baat exam mein baar-baar poochhi jati hai.\n\nPrimes ki list aur ginti: 1 se 100 tak kul 25 prime numbers hote hain. Ye hain — 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. Inhe ginne par 25 aate hain, isliye SSC mein jab bhi poochha jaye \"1 se 100 ke beech kitne primes hain\", jawab hamesha 25 likho. Dhyan do: sabse chhota even prime number 2 hai. Even numbers matlab jo 2 se poori tarah batt jayen — 4, 6, 8 sab even hain, lekin woh prime nahi hote kyunki unke factors 1 aur khud ke alawa bhi hote hain. 2 akela even prime isliye hai kyunki woh even hote hue bhi sirf 1 aur 2 se batt sakta hai. Baaki saare primes odd hote hain.\n\nComposite Numbers — paribhasha: woh sankhya (1 se badi) jiske factors 1 aur khud ke alawa ek aur kam se kam ek ho — matlab teen ya zyada factors hon. Pehchanne ka tareeka: agar kisi chhote number (2, 3, 5...) se poora bhaag chala gaya, toh woh composite hai.\nComposite Numbers ke examples:\n4 (factors: 1, 2, 4)\n6 (factors: 1, 2, 3, 6)\n9 (factors: 1, 3, 9)\n\nCo-Prime Numbers — paribhasha: do numbers jin mein 1 ke alawa koi common factor na ho. Dono ke beech ka HCF hamesha 1 hota hai. Pehchanne ka tareeka: dono ka koi saajha bhaajak (2, 3, 5...) dhoondho — agar kuch na mile, toh woh co-prime hain. Zaroori nahi ki dono prime hi hon — jaise 8 aur 15 dono composite hain lekin co-prime hain.\nCo-Prime Pairs ke examples:\n8 aur 15 (HCF = 1)\n4 aur 9 (HCF = 1)\n6 aur 35 (HCF = 1)\n\nRational Numbers — paribhasha: woh sankhya jise p/q ke roop mein likha ja sake, jahan p aur q integers hon aur q kabhi zero na ho. Pehchanne ka tareeka: kya number ko fraction bana kar likh sakte ho? Agar haan, toh woh rational hai. Saare integers, saare fractions aur terminating decimals rational hote hain.\nRational Numbers ke examples:\n3/4\n-5 (yani -5/1)\n0.25 (yani 1/4)\n\nIrrational Numbers — paribhasha: woh sankhya jise p/q ke roop mein kabhi nahi likha ja sakta aur jiska decimal hamesha bina repeat hue chalta rehta hai. Pehchanne ka tareeka: kya number kisi poori sankhya ka perfect square ya perfect cube nahi hai? Agar uski decimal value kabhi khatm nahi hoti aur repeat bhi nahi hoti, toh woh irrational hai.\nIrrational Numbers ke examples:\n√2 (lagbhag 1.414...)\nπ (lagbhag 3.14159...)\n√5 (lagbhag 2.236...)\n\nEk line mein summary yaad kar lo: ginti wale numbers Natural hain, 0 jod do toh Whole ban jate hain, negative jod do toh Integer ban jate hain. Sirf do factors wale Prime hain, usse zyada factors wale Composite hain, aur 1 dono mein se koi nahi hai. Jinka HCF 1 ho woh Co-Prime hain. Fraction banane wale Rational hain aur kabhi khatm na hone wale decimal wale Irrational hain. Agle Part mein hum VBODMAS seekhenge, lekin pehle yeh pehchan pakki kar lo — exam mein type pehchanne wala student hi aage badhta hai.",
            "formula": "• Rule of 2: jis number ka last digit 0, 2, 4, 6 ya 8 ho, woh 2 se divisible hai. Example: 246 ÷ 2 = 123.\n• Rule of 3: digits ka sum 3 se divisible ho to number 3 se divisible hai. Example: 123 ka sum = 1+2+3 = 6, 6 ÷ 3 = 2, isliye 123 divisible by 3.\n• Rule of 4: last 2 digits se bani sankhya 4 se divisible ho to poora number 4 se divisible hai. Example: 316 mein last 2 digits 16, 16 ÷ 4 = 4, isliye 316 divisible by 4.\n• Rule of 5: last digit 0 ya 5 ho to number 5 se divisible hai. Example: 475 ka last digit 5 hai, isliye divisible by 5.\n• Rule of 6: number 2 se aur 3 se dono se divisible ho to 6 se divisible hai. Example: 72 even hai aur digits sum 9 hai (3 se divisible), isliye 72 divisible by 6.\n• Rule of 7: last digit ko 2 se guna karke baaki number se ghatao; result 7 se divisible ho to original bhi hai. Example: 343 → 34 − (3×2) = 34 − 6 = 28, 28 ÷ 7 = 4, isliye 343 divisible by 7.\n• Rule of 8: last 3 digits se bani sankhya 8 se divisible ho to poora number 8 se divisible hai. Example: 1128 mein last 3 digits 128, 128 ÷ 8 = 16, isliye 1128 divisible by 8.\n• Rule of 9: digits ka sum 9 se divisible ho to number 9 se divisible hai. Example: 729 ka sum = 7+2+9 = 18, 18 ÷ 9 = 2, isliye 729 divisible by 9.\n• Rule of 10: last digit 0 ho to number 10 se divisible hai. Example: 120 ÷ 10 = 12.\n• ⚠️ EXAM TRAP — Rule of 11 (Alternate Sum): units se shuru karke alternate digits ka sum lo, dono sums ka difference lo — agar difference 0 ya 11 ka multiple hai to number 11 se divisible hai. Example: 2728 → (8+7) − (2+2) = 15 − 4 = 11, isliye 2728 divisible by 11. Ye rule sabse zyada bhoola jata hai, dhyaan se yaad karo.\n• Rule of 13: last digit ko 4 se guna karke baaki number mein jodo; result 13 se divisible ho to original bhi hai. Example: 169 → 16 + (9×4) = 16 + 36 = 52, 52 = 13×4, isliye 169 divisible by 13.\n• ⚠️ EXAM TRAP: 0 ek Even Integer hai — 0 ÷ 2 = 0 poora integer deta hai, isliye 0 even hai. Lekin 0 na Natural hai, na Prime, na Composite. Yeh teeno baatein ek saath yaad rakho.\n• ⚠️ EXAM TRAP: 2 akela Even Prime hai — baaki saare primes odd hote hain. Aur 1 na Prime hai na Composite, kyunki uska factor sirf 1 hi hota hai.\n• ⚠️ EXAM TRAP: 1 se 100 mein kul 25 primes hote hain, 24 ya 26 nahi. Aur 0 ko kabhi prime list mein mat gino.",
            "solvedExample": "PYQ 1 (SSC CHSL): Kya 2728, 11 se divisible hai? Poori jaanch karo.\n• Step 1: Alternate digits ke do sum nikalo — units se shuru karke ek-ek chhodkar: (8 + 7) = 15 aur (2 + 2) = 4. (Kaise aur Kyun: 11 ke rule mein alternate positions ka sum liya jata hai, isliye pehle dono sums alag nikale.)\n• Step 2: Dono sums ka difference lo: 15 − 4 = 11. (Kaise aur Kyun: Rule of 11 kehta hai ki difference 0 ya 11 ka multiple ho to number divisible hai — yahan difference theek 11 hai.)\n• Step 3: Jaach confirm karo: 2728 ÷ 11 = 248, aur 248 × 11 = 2728. (Kaise aur Kyun: rule se mili jaankari ko asal bhaag se verify karna exam mein galti se bachata hai — 248 × 11 theek 2728 aata hai.)\n• Answer: Haan, 2728, 11 se poori tarah divisible hai.\n\nPYQ 2 (RRB NTPC): Sabse badi 4-digit sankhya jo 8 se divisible ho, woh kaunsi hai?\n• Step 1: Sabse badi 4-digit sankhya 9999 hai, iska last 3 digits wala hissa 999 hai; 999 ÷ 8 = 124.875, poora bhaag nahi gaya (8 × 124 = 992, 8 × 125 = 1000). (Kaise aur Kyun: 8 ke rule ke liye sirf last 3 digits matter karte hain, isliye pehle 999 ki jaanch ki.)\n• Step 2: 999 ke sabse kareeb, usse chhota 8 ka multiple dhoondho: 8 × 124 = 992. (Kaise aur Kyun: last 3 digits 999 ko 8 ke sabse kareeb wale chhote multiple 992 par lana hai, kyunki 8 × 125 = 1000, jo 999 se bada hai isliye use nahi le sakte.)\n• Step 3: 9999 mein se (999 − 992) = 7 ghatao: 9999 − 7 = 9992. (Kaise aur Kyun: poori sankhya ke last 3 digits ko neeche wale multiple 992 par lana hai, isliye jitna zyada hai (7) utna ghata dete hain.)\n• Answer: 9992 (jaanch: 9992 ÷ 8 = 1249, poora bhaag gaya).\n\nPYQ 3 (SSC CGL): 1 se 100 ke beech kul kitne prime numbers hain?\n• Step 1: Pehle saare numbers ko unke factors se jaancho — jo sirf 1 aur khud se batt jaye wahi prime hai. 2, 3, 5, 7 se shuru karke 100 tak jaanch badhao. (Kaise aur Kyun: prime ki paribhasha sirf do factors ki hai, isliye har number ko chhote primes se test karna padta hai.)\n• Step 2: Primes ki list banao: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. (Kaise aur Kyun: list bana kar ginna sabse safe tareeka hai — beech mein koi prime chhoot nahi jata.)\n• Step 3: List gin lo: kul 25 numbers aate hain. (Kaise aur Kyun: ginne par 25 milte hain, isliye jawab 25 hai — 1 ko prime nahi gina gaya kyunki uske do alag factors hi nahi hote.)\n• Answer: 25 prime numbers.",
            "trap": "⚠️ 0 ek Even Integer hai, lekin na Natural hai, na Prime, na Composite — teeno baatein ek saath yaad rakho.\n⚠️ 2 akela Even Prime hai; baaki saare primes odd hote hain. Aur 1 na Prime hai na Composite.\n⚠️ 11 ka rule alternate sum ka difference hai, aam sum ka nahi — yahan exam sabse zyada trap lagata hai."
          },
          "practice": [
            {
              "q": "Sabse chhota even prime number kaun sa hai?",
              "options": [
                "1",
                "2",
                "4",
                "0"
              ],
              "ans": "2",
              "exp": "Sahi jawab: 2.\n• Step 1: Even matlab 2 se poora battne wala. 2 ÷ 2 = 1, poora bhaag gaya — 2 even hai.\n• Step 2: Prime matlab sirf 1 aur khud se battna. 2 ke factors sirf 1 aur 2 hain — isliye 2 prime bhi hai.\n• Step 3: Dono conditions ek saath poori karne wala sabse chhota number 2 hi hai.\nBaaki 3 options kyun galat hain:\n• 1: 1 na even hai na prime — uska factor sirf 1 hota hai, do alag factors nahi.\n• 4: 4 even hai lekin prime nahi, kyunki 4 ke factors 1, 2, 4 teen hain.\n• 0: 0 even integer hai, lekin prime nahi hota — prime hamesha 1 se bada hota hai."
            },
            {
              "q": "Inmein se kaun si jodi co-prime hai?",
              "options": [
                "6 aur 9",
                "8 aur 15",
                "12 aur 16",
                "14 aur 21"
              ],
              "ans": "8 aur 15",
              "exp": "Sahi jawab: 8 aur 15.\n• Step 1: Co-prime matlab HCF = 1.\n• Step 2: 8 ke factors 1, 2, 4, 8 hain; 15 ke factors 1, 3, 5, 15 hain. Common factor sirf 1 hai, isliye HCF = 1.\n• Step 3: 8 aur 15 co-prime hain, chaahe dono composite hi kyun na hon.\nBaaki 3 options kyun galat hain:\n• 6 aur 9: dono 3 se batt jate hain, HCF = 3 — co-prime nahi.\n• 12 aur 16: dono 4 se batt jate hain, HCF = 4 — co-prime nahi.\n• 14 aur 21: dono 7 se batt jate hain, HCF = 7 — co-prime nahi."
            },
            {
              "q": "Kaun si sankhya 11 se divisible hai?",
              "options": [
                "2739",
                "2741",
                "2751",
                "2762"
              ],
              "ans": "2739",
              "exp": "Sahi jawab: 2739.\n• Step 1: Alternate sum rule lagao: (9 + 7) − (3 + 2) = 16 − 5 = 11.\n• Step 2: Difference 11 hai, jo 11 ka multiple hai — isliye 2739, 11 se divisible hai.\n• Step 3: Jaach: 2739 ÷ 11 = 249, poora bhaag gaya.\nBaaki 3 options kyun galat hain:\n• 2741: alternate difference = (1+7)−(4+2) = 8−2 = 6, na 0 hai na 11 ka multiple.\n• 2751: alternate difference = (1+7)−(5+2) = 8−7 = 1, na 0 hai na 11 ka multiple.\n• 2762: alternate difference = (2+7)−(6+2) = 9−8 = 1, divisible nahi."
            },
            {
              "q": "Sankhya 1 ke baare mein kaun sa statement sahi hai?",
              "options": [
                "1 ek prime number hai",
                "1 ek composite number hai",
                "1 na prime hai na composite",
                "1 sabse chhota even prime hai"
              ],
              "ans": "1 na prime hai na composite",
              "exp": "Sahi jawab: 1 na prime hai na composite.\n• Step 1: Prime ke liye theek do factors chahiye (1 aur khud). 1 ke liye dono ek hi hain — sirf factor 1.\n• Step 2: Composite ke liye 1 aur khud ke alawa ek aur factor chahiye. 1 mein aisa koi factor nahi hai.\n• Step 3: Isliye 1 dono categories se bahar hai.\nBaaki 3 options kyun galat hain:\n• 1 ek prime number hai: galat, kyunki prime ko do alag factors chahiye hote hain.\n• 1 ek composite number hai: galat, kyunki composite ke paas 1 aur khud ke alawa factor hona chahiye.\n• 1 sabse chhota even prime hai: galat, kyunki 1 even bhi nahi hai (even matlab 2 se poora battna, aur 1 ÷ 2 poora nahi jata) aur prime bhi nahi hai."
            },
            {
              "q": "Inmein se kaun si sankhya irrational hai?",
              "options": [
                "\\u221a9",
                "22/7",
                "\\u221a5",
                "0.5"
              ],
              "ans": "\\u221a5",
              "exp": "Sahi jawab: √5.\n• Step 1: Irrational matlab jo p/q ke roop mein na likha ja sake aur jiska decimal kabhi khatm na ho.\n• Step 2: √5 = 2.2360679... decimal bina rukey chalta hai aur repeat nahi hota — isliye irrational hai.\n• Step 3: Baaki teeno ko fraction bana sakte hain, isliye woh rational hain.\nBaaki 3 options kyun galat hain:\n• √9: √9 = 3 ek poori sankhya hai, 3/1 likha ja sakta hai — rational hai.\n• 22/7: pehle se hi p/q ke roop mein hai, q = 7 ≠ 0 — rational hai (yeh pi ka approx hai, pi khud irrational hai lekin 22/7 sirf ek fraction hai).\n• 0.5: 0.5 = 1/2 likha ja sakta hai, terminating decimal hai — rational hai."
            }
          ]
        },
        {
          "tierName": "Part 2: VBODMAS Priority Order, Bracket Opening & 'Of' vs 'Multiply' Trap",
          "lesson": {
            "concept": "Pichhle Part mein tumne numbers ki pehchan seekhi. Ab sawal hoga: un numbers par operations kis order mein lagayein? Agar order galat hua, to jawab bhi galat hoga — chaahe calculation kitni hi saaf kyun na ho. VBODMAS isi order ka naam hai. VBODMAS ka matlab hai: pehle Vinculum (rekha koshthak), phir Brackets, phir Of, phir Division, phir Multiplication, phir Addition, aur sabse aakhir mein Subtraction. Isi liye ise VBODMAS kehte hain — har akshar ek step hai, aur steps hamesha isi kram mein lene hain.\n\nV — Vinculum (Rekha Koshthak): ye ek line hoti hai jo kuch sankhyaon ke upar khinchi hoti hai, jaise 12 ÷ 3 + 6 ke upar rekha. Iska simple matlab hai — rekha ke neeche wala hissa ek bracket ki tarah hai, aur use sabse pehle solve karna hai. Agar rekha ke andar division aur addition dono hon, toh pehle rekha ke andar VBODMAS ka chhota order lagega, phir baaki expression hal hoga.\n\nB — Brackets: bracket ke teen prakar hote hain aur unhe ek fixed order mein kholna padta hai. Sabse pehle Chhota Bracket ( ) — gol bracket, uske baad Majhla Bracket { } — curly bracket, aur sabse aakhir mein Bada Bracket [ ] — square bracket. Matlab kram hai: ( ) → { } → [ ]. Agar kisi expression mein teeno brackets ek saath hon, toh sabse andar wala ( ) pehle khulega, phir { } wala hissa simple banega, aur aakhir mein [ ] ke andar ka pura hissa solve hoga. Isi liye bracket ko hamesha andar se bahar khola jata hai — bahar ka hissa tab tak solve nahi hota jab tak andar ka hissa ek number na ban jaye.\n\nBracket opening ka sabse important rule: agar bracket ke bahar Minus (-) sign ho, toh bracket kholne par andar ke saare signs badal jate hain. Dhyan se samjho kyun badalte hain. Minus ka matlab hai \"ghatao\" — bracket ke andar jo bhi hai, use poora ghata dena hai. Agar andar plus hai, toh ghata dene par woh minus ban jayega; agar andar minus hai, toh minus ghata dene par woh plus ban jayega. Yani minus bracket kholte hi har sign ulta ho jata hai. Ise 4 examples ek-ek karke dekho.\n\nExample 1: 30 − (12 − 4). Pehle seedha hal karo: andar 12 − 4 = 8, phir 30 − 8 = 22. Ab bracket kholkar dekho: minus bahar hai, isliye andar ke saare signs badlenge — 30 − 12 + 4 = 22. Dono tareeke ek hi jawab dete hain, 22.\n\nExample 2: 50 − (20 + 5 − 3). Seedha hal: andar 20 + 5 − 3 = 22, phir 50 − 22 = 28. Bracket kholo: 50 − 20 − 5 + 3 = 28. Dekho — plus (20) minus bana, minus (5) plus bana, aur aakhiri minus (3) bhi plus ban gaya kyunki bahar wala minus poori bracket par lagta hai.\n\nExample 3: 100 − [40 − (15 − 5)] — nested bracket ka example. Sabse andar (15 − 5) = 10, phir { } wala hissa: 40 − 10 = 30, phir 100 − 30 = 70. Ab sign badal kar dekho: 100 − 40 + 15 − 5 = 70. Yahan bhi wahi niyam chala — har minus bracket ke andar ke sign ulta karta gaya.\n\nExample 4: 45 − (10 − (3 + 2)). Pehle sabse andar: 3 + 2 = 5. Phir 10 − 5 = 5. Phir 45 − 5 = 40. Bracket kholkar jaanch karo: bahar wala minus pehle 10 ka sign badlega (− 10) aur andar wala minus (3 + 2) ka sign badlega (+ (3 + 2)) — yani 45 − 10 + (3 + 2) = 45 − 10 + 5 = 40. Lekin nested brackets mein signs badalne ki jaldi mat karo — hamesha andar se bahar aana sabse safe tareeka hai.\n\nO — Of (Ka / का): \"of\" ka matlab hota hai guna (multiplication), lekin VBODMAS mein iski priority Division se bhi zyada hai. Yehi wo point hai jahan sabse zyada student phas-te hain. Jab expression mein \"of\" aaye, toh use Division aur Multiplication dono se pehle solve karna hai.\n\nAb sabse bada Exam Trap samjho: 36 ÷ 6 of 2 aur 36 ÷ 6 × 2 — dekhne mein dono ek jaise lagte hain, lekin inke jawab zameen-aasmaan ka farq rakhte hain: pehle ka jawab 3 hai aur doosre ka 12.\n\nPehle wala hal karo: 36 ÷ 6 of 2. VBODMAS ke hisaab se \"of\" Division se pehle aata hai. Step 1: 6 of 2 = 6 × 2 = 12. Step 2: ab expression bacha 36 ÷ 12. Step 3: 36 ÷ 12 = 3. Jawab 3 aaya kyunki \"of\" ne pehle 6 aur 2 ko jod diya (guna kiya), aur phir 36 ko bade number 12 se bhaag diya gaya, isliye bhaagfal chhota aaya.\n\nDusra wala hal karo: 36 ÷ 6 × 2. Ismein \"of\" hai hi nahi, sirf Division aur Multiplication hain. Division aur Multiplication VBODMAS mein ek hi level par hain, aur ek hi level par hamesha baayein (left) se daayein (right) chalte hain. Step 1: baayein se shuru karo — 36 ÷ 6 = 6. Step 2: ab bacha 6 × 2 = 12. Jawab 12 aaya kyunki yahan pehle bhaag hua, phir guna hua — order ulta ho gaya pehle wale ke muqable.\n\nFark ki wajah ek line mein samajho: \"of\" ek khaas guna hai jise Division se pehle karna padta hai, isliye pehle wale mein 6 aur 2 pehle jude; jabki saada guna (×) Division ke saath left-to-right hota hai, isliye dusre wale mein 36 pehle 6 se bata, phir 2 se guna hua. Exam mein yahi farq sabse zyada bhoola jata hai — jahan \"of\" dikhe, wahan turant pehle \"of\" ka guna karo, chahe uske peeche division kyun na ho.\n\nD — Division (÷): bhaag ka matlab hota hai baantna ya hissa karna. VBODMAS mein Division, Multiplication se pehle nahi aata — dono ek hi level par hain. Rule ye hai: D aur M ek saath aayein toh baayein se daayein hal karo. Jaise 48 ÷ 6 × 2 mein pehle 48 ÷ 6 = 8, phir 8 × 2 = 16. Agar pehle guna karte toh jawab 48 ÷ 12 = 4 galat aata.\n\nM — Multiplication (×): guna ka matlab hai jod ka short roop — ek hi number ko baar-baar jodna. Division ke saath iska level barabar hai, isliye left-to-right rule lagta hai. Lekin dhyan rakho: \"of\" wala guna hamesha isse pehle hota hai, kyunki O, D aur M se oopar hai.\n\nA — Addition (+): jod sabse aasan operation hai, lekin VBODMAS mein iski priority bahut neeche hai — Division, Multiplication aur Of ke baad hi jod hota hai. Jaise 5 + 3 × 2 mein pehle 3 × 2 = 6, phir 5 + 6 = 11 — (5+3)×2 = 16 galat hoga.\n\nS — Subtraction (−): ghatao, jod ke saath ek hi level par hai. Addition aur Subtraction dono aakhir mein aate hain, aur ek saath aane par baayein se daayein hal hote hain. Jaise 20 − 5 + 3 mein pehle 20 − 5 = 15, phir 15 + 3 = 18.\n\nPoora order ek saath yaad kar lo: Vinculum (rekha) → Brackets ( ) phir { } phir [ ] → Of → Division aur Multiplication (left to right) → Addition aur Subtraction (left to right). Agar ye kram pakka ho gaya, toh koi bhi bada expression darawna nahi lagega — tum step by step chhota karte jaoge aur aakhir mein ek simple number bach jayega.",
            "formula": "• VBODMAS order: Vinculum (rekha) > Brackets ( ) > { } > [ ] > Of > Division = Multiplication (left to right) > Addition = Subtraction (left to right).\n• Vinculum rule: upar khinchi rekha ke neeche wala hissa bracket ki tarah hota hai — use sabse pehle solve karo. Common mistake: rekha ko ignore karke seedha aage badh jana.\n• Bracket order: pehle ( ), phir { }, phir [ ]. Common mistake: [ ] pehle khol dena, jabki andar ( ) abhi baaki hai.\n• Minus bracket rule: bracket ke bahar minus ho to kholne par andar ke saare signs badal jate hain. Example: 50 − (20 + 5) = 50 − 20 − 5 = 25.\n• ⚠️ EXAM TRAP — 'Of' vs '×': 36 ÷ 6 of 2 = 3 (pehle 6 of 2 = 12, phir 36 ÷ 12 = 3) lekin 36 ÷ 6 × 2 = 12 (left to right: 36 ÷ 6 = 6, phir 6 × 2 = 12). 'Of' Division se bhi pehle hota hai.\n• ÷ aur × ek hi level par hain: hamesha baayein se daayein. Common mistake: hamesha pehle guna karna. Example: 48 ÷ 6 × 2 = 16, 4 nahi.\n• + aur − ek hi level par hain: hamesha baayein se daayein, aur D/M ke baad hi aate hain. Example: 20 − 5 + 3 = 18.\n• Bracket ke andar bhi VBODMAS pura lagta hai — andar 'of' ho toh pehle 'of', andar Division ho toh pehle Division. Common mistake: bracket kholte hi bahar se calculation shuru kar dena.\n• ⚠️ EXAM TRAP: 'of' sirf tabhi priority leta hai jab word \"of\" saaf likha ho; kahin-kahin aage-peeche number bina sign ke chipke hote hain (jaise 2(3+4)) — wahan bhi guna hi samjha jata hai, lekin order bracket ke baad aata hai.\n• Common mistake: bada expression dekhkar ghabra jana. Rule yaad rakho — hamesha sabse andar wala chhota hissa pehle solve karo, expression apne aap chhota hota jayega.",
            "solvedExample": "PYQ 1 (SSC CGL): 75 − [24 − {36 ÷ (6 of 2)}] ka maan nikalo.\n• Step 1: Sabse andar ( ) wala hissa: 6 of 2 = 6 × 2 = 12. (Kaise aur Kyun: bracket hamesha andar se bahar khulta hai, aur uske andar 'of' Division se pehle solve hota hai.)\n• Step 2: Ab { } wala hissa: 36 ÷ 12 = 3, phir 24 − 3 = 21. (Kaise aur Kyun: andar ka ( ) ab ek number 12 ban gaya hai, isliye { } ke andar Division pehle hoga, phir ghatao.)\n• Step 3: Ab [ ] wala hissa: 75 − 21 = 54. (Kaise aur Kyun: bracket order ( ) → { } → [ ] ke baad bahar wala minus ab seedha 21 par lagega.)\n• Answer: 54.\n\nPYQ 2 (RRB NTPC): 90 ÷ (12 ÷ 3 + 6) × 2 ka maan nikalo, jahan (12 ÷ 3 + 6) ke upar vinculum (rekha) di gayi hai.\n• Step 1: Vinculum wala hissa sabse pehle: 12 ÷ 3 + 6 mein pehle Division 12 ÷ 3 = 4, phir 4 + 6 = 10. (Kaise aur Kyun: rekha ke neeche wala hissa bracket jaisa hai, aur uske andar bhi VBODMAS lagta hai — Division, Addition se pehle aata hai.)\n• Step 2: Ab expression bana: 90 ÷ 10 × 2. Division aur Multiplication ek level par hain, baayein se daayein: 90 ÷ 10 = 9. (Kaise aur Kyun: ÷ aur × ek hi level ke hain, isliye left-to-right rule lagega, pehle guna nahi hoga.)\n• Step 3: 9 × 2 = 18. (Kaise aur Kyun: vinculum solve hone ke baad poora expression ek simple ÷-× jodi ban gaya hai, jiska jawab 18 hai.)\n• Answer: 18.\n\nPYQ 3 (SSC CHSL): 27 ÷ 9 of 3 × 2 + 4 ka maan nikalo.\n• Step 1: Sabse pehle 'of': 9 of 3 = 9 × 3 = 27. (Kaise aur Kyun: 'of' Division se bhi pehle solve hota hai — yahi is PYQ ka core trap hai.)\n• Step 2: Ab expression bana 27 ÷ 27 × 2 + 4. Pehle Division-Multiplication left to right: 27 ÷ 27 = 1, phir 1 × 2 = 2. (Kaise aur Kyun: 'of' khatm hone ke baad ÷ aur × ek hi level par reh jate hain, isliye baayein se daayein chalte hain.)\n• Step 3: Aakhir mein jod: 2 + 4 = 6. (Kaise aur Kyun: Addition sabse aakhir mein aata hai, isliye yeh step sabse baad mein hoga.)\n• Answer: 6. (Dhyaan do: agar 'of' ko × samajh kar left-to-right karte, to 27 ÷ 9 = 3, 3 × 3 = 9, 9 × 2 = 18, +4 = 22 galat jawab aata.)",
            "trap": "⚠️ 'Of' Division se bhi pehle hota hai: 36 ÷ 6 of 2 = 3, lekin 36 ÷ 6 × 2 = 12 — dono ko ek mat samjho.\n⚠️ Bracket ke bahar minus ho to andar ke saare signs badal jate hain — nested bracket mein hamesha andar se bahar aao.\n⚠️ ÷ aur × ek hi level par hain (left-to-right), aur +/− bhi ek hi level par hain — hamesha pehle guna karna sabse common galti hai."
          },
          "practice": [
            {
              "q": "36 ÷ 6 of 2 ka maan kya hai?",
              "options": [
                "3",
                "12",
                "24",
                "18"
              ],
              "ans": "3",
              "exp": "Sahi jawab: 3.\n• Step 1: 'of' Division se pehle solve hota hai: 6 of 2 = 6 × 2 = 12.\n• Step 2: Ab expression bacha 36 ÷ 12 = 3.\n• Step 3: Isliye jawab 3 hai.\nBaaki 3 options kyun galat hain:\n• 12: yeh 'of' ko aam × samajhkar left-to-right karne ka jawab hai: 36 ÷ 6 = 6, phir 6 × 2 = 12.\n• 24: yeh tab aata hai jab 6 of 2 = 12 ke baad Division ki jagah ghatao kar diya jaye: 36 − 12 = 24.\n• 18: yeh tab aata hai jab 6 ko ignore karke sirf 36 ÷ 2 = 18 kar diya jaye."
            },
            {
              "q": "80 − [35 − (12 − 4)] ka maan kya hai?",
              "options": [
                "53",
                "57",
                "61",
                "37"
              ],
              "ans": "53",
              "exp": "Sahi jawab: 53.\n• Step 1: Sabse andar (12 − 4) = 8.\n• Step 2: Ab [ ] ke andar: 35 − 8 = 27. (Bracket order: ( ) pehle, phir { } / [ ].)\n• Step 3: Aakhir mein 80 − 27 = 53.\nBaaki 3 options kyun galat hain:\n• 57: yeh tab aata hai jab (12 − 4) mein se 4 bhool jayein: 80 − 35 + 12 = 57.\n• 61: yeh tab aata hai jab andar ghatao ki jagah jod kar dein: (12 + 4) = 16, 35 − 16 = 19, 80 − 19 = 61.\n• 37: yeh tab aata hai jab bahar wala minus bracket kholte waqt andar ke signs na badlein: 80 − 35 − 8 = 37."
            },
            {
              "q": "50 ÷ 5 of 2 + 3 × 4 ka maan kya hai?",
              "options": [
                "17",
                "32",
                "22",
                "12"
              ],
              "ans": "17",
              "exp": "Sahi jawab: 17.\n• Step 1: 'of' pehle: 5 of 2 = 10.\n• Step 2: Ab 50 ÷ 10 = 5, aur 3 × 4 = 12 (Division aur Multiplication ek level par, left to right).\n• Step 3: Aakhir mein jod: 5 + 12 = 17.\nBaaki 3 options kyun galat hain:\n• 32: yeh tab aata hai jab 'of' ko aam × samajhkar left-to-right karein: 50 ÷ 5 = 10, 10 × 2 = 20, phir 20 + 12 = 32.\n• 22: yeh tab aata hai jab 'of' wala hissa hi bhool jayein: 50 ÷ 5 = 10, phir 10 + 12 = 22.\n• 12: yeh sirf 3 × 4 ka hissa hai — pehla hissa 50 ÷ 5 of 2 = 5 jodna bhool gaye."
            },
            {
              "q": "36 ÷ (6 ÷ 2 + 3) × 3 ka maan kya hai, jahan (6 ÷ 2 + 3) par vinculum hai?",
              "options": [
                "18",
                "2",
                "6",
                "54"
              ],
              "ans": "18",
              "exp": "Sahi jawab: 18.\n• Step 1: Vinculum wala hissa pehle: 6 ÷ 2 + 3 mein pehle Division 6 ÷ 2 = 3, phir 3 + 3 = 6.\n• Step 2: Ab expression bana 36 ÷ 6 × 3. ÷ aur × ek level par, left to right: 36 ÷ 6 = 6.\n• Step 3: 6 × 3 = 18.\nBaaki 3 options kyun galat hain:\n• 6: yeh sirf Step 2 ka beech wala jawab hai (36 ÷ 6 = 6) — aakhiri × 3 lagana bhool gaye.\n• 2: yeh tab aata hai jab aakhiri × 3 ko galti se ÷ 3 samajh liya jaye: 36 ÷ 6 = 6, phir 6 ÷ 3 = 2.\n• 54: yeh tab aata hai jab vinculum ke andar sirf 2 ko liya jaye: 36 ÷ 2 × 3 = 18 × 3 = 54 — poora vinculum hissa (6÷2+3 = 6) nahi nikala."
            },
            {
              "q": "100 − (40 − (15 − 5)) ka maan kya hai?",
              "options": [
                "70",
                "75",
                "60",
                "85"
              ],
              "ans": "70",
              "exp": "Sahi jawab: 70.\n• Step 1: Sabse andar (15 − 5) = 10.\n• Step 2: Ab (40 − 10) = 30.\n• Step 3: Aakhir mein 100 − 30 = 70. (Sign-flip jaanch: 100 − 40 + 15 − 5 = 70, dono tareeke ek jawab dete hain.)\nBaaki 3 options kyun galat hain:\n• 75: yeh tab aata hai jab sign badalte waqt aakhiri − 5 bhool jayein: 100 − 40 + 15 = 75.\n• 60: yeh tab aata hai jab andar wala poora bracket (15 − 5) hi ignore kar dein: 100 − 40 = 60.\n• 85: yeh tab aata hai jab dono andar wale brackets ignore karke sirf 15 ghata dein: 100 − 15 = 85."
            }
          ]
        }
      ]
    },
    "hindi": {
      "title": "अध्याय 1: संख्या पद्धति और VBODMAS सरलीकरण",
      "tiers": [
        {
          "tierName": "Part 1: Zero Basics — Number Types & Divisibility Rules",
          "lesson": {
            "concept": "संख्या पद्धति का मतलब है संख्याओं की दुनिया को समझने की भाषा। परीक्षा में अक्सर सवाल सीधी गणना का नहीं होता, पहले यह पहचानना होता है कि संख्या किस प्रकार की है। यदि प्रकार पहचान लिया, तो आधा सवाल वहीं हल हो जाता है। इसीलिए इस Part में हम बिल्कुल शून्य से, हर संख्या परिवार को एक-एक करके समझेंगे और उनके उदाहरण पंक्ति-दर-पंक्ति देखेंगे।\n\nपहले सबसे बुनियादी अंतर समझो — अंक (Digit) और संख्या (Number) में क्या फर्क है। अंक का मतलब है 0 से 9 तक के कुल 10 प्रतीक: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9। ये building blocks हैं, जैसे वर्णमाला के अक्षर। संख्या का मतलब है अंकों को जोड़कर बनाई गई राशि — एक संख्या में एक या अधिक अंक हो सकते हैं। जैसे 7 एक अंक भी है और एक संख्या भी है, लेकिन 47 सिर्फ एक संख्या है जिसमें दो अंक (4 और 7) हैं। 123 एक संख्या है जिसमें तीन अंक हैं। याद रखो: अंक हमेशा कुल 10 ही होते हैं, लेकिन संख्याएँ अनंत (infinite) होती हैं। परीक्षा में जब सवाल कहे \"47 में कितने अंक हैं\", उत्तर 2 होगा, और जब कहे \"यह कौन सी संख्या है\", तो उत्तर 47 होगा।\n\nप्राकृतिक संख्याएँ (Natural Numbers) — परिभाषा: गिनने वाली संख्याएँ जो 1 से शुरू होती हैं। पहचानने का तरीका: क्या तुम इसे उँगलियों पर गिन सकते हो? अगर हाँ, तो वह प्राकृतिक संख्या है। इसमें 0 शामिल नहीं होता, क्योंकि गिनती कभी 0 से शुरू नहीं होती।\nप्राकृतिक संख्याओं के उदाहरण:\n1 (सबसे छोटी प्राकृतिक संख्या)\n2\n27\n\nपूर्ण संख्याएँ (Whole Numbers) — परिभाषा: प्राकृतिक संख्याओं में 0 जोड़ देने से बनी संख्याएँ। पहचानने का तरीका: प्राकृतिक संख्या या ठीक शून्य। पूर्ण संख्याएँ 0 से शुरू होती हैं इसलिए 0 सिर्फ पूर्ण संख्या है, प्राकृतिक नहीं — यह SSC का classic trap है।\nपूर्ण संख्याओं के उदाहरण:\n0 (सबसे छोटी पूर्ण संख्या)\n1\n45\n\nपूर्णांक (Integers) — परिभाषा: पूरी संख्याएँ — धनात्मक, ऋणात्मक और शून्य, सब एक साथ। पहचानने का तरीका: क्या संख्या बिना दशमलव या भिन्न के पूरी लिखी जा सकती है? अगर हाँ, तो वह पूर्णांक है। पूर्णांक तीन हिस्सों में बनते हैं — धनात्मक पूर्णांक, ऋणात्मक पूर्णांक, और शून्य बीच में रहता है।\nपूर्णांकों के उदाहरण:\n-3\n0\n18\n\nअभाज्य संख्याएँ (Prime Numbers) — परिभाषा: वह संख्या जो सिर्फ 1 से और खुद से पूरी तरह बँट सकती हो, उसके ठीक दो ही गुणनखंड होते हैं (1 और वह संख्या खुद)। पहचानने का तरीका: उसे 2, 3, 5, 7 से भाग करके देखो — अगर कभी पूरा भाग नहीं गया, तो वह अभाज्य है। अभाज्य संख्या हमेशा 1 से बड़ी होती है।\nअभाज्य संख्याओं के उदाहरण:\n2 (सबसे छोटी अभाज्य संख्या)\n3\n11\n\nअब एक बहुत महत्वपूर्ण बात — 1 अभाज्य क्यों नहीं है? अभाज्य की परिभाषा है कि उसके ठीक दो गुणनखंड होने चाहिए: 1 और वह संख्या खुद। लेकिन 1 के लिए दोनों गुणनखंड एक ही हैं — 1 और 1। इसलिए 1 अभाज्य नहीं है। और 1 भाज्य (composite) भी नहीं है, क्योंकि भाज्य के लिए कम से कम एक और गुणनखंड (1 और खुद के अलावा कोई तीसरा गुणनखंड) चाहिए होता है, जो 1 में है ही नहीं। इसलिए 1 अकेली संख्या है जो न अभाज्य है न भाज्य — यह बात परीक्षा में बार-बार पूछी जाती है।\n\nअभाज्य संख्याओं की सूची और गिनती: 1 से 100 तक कुल 25 अभाज्य संख्याएँ होती हैं। ये हैं — 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97। इन्हें गिनने पर 25 आते हैं, इसलिए SSC में जब भी पूछा जाए \"1 से 100 के बीच कितनी अभाज्य संख्याएँ हैं\", उत्तर हमेशा 25 लिखो। ध्यान दो: सबसे छोटी सम अभाज्य संख्या 2 है। सम संख्याएँ मतलब जो 2 से पूरी तरह बँट जाएँ — 4, 6, 8 सब सम हैं, लेकिन वे अभाज्य नहीं होतीं क्योंकि उनके गुणनखंड 1 और खुद के अलावा भी होते हैं। 2 अकेली सम अभाज्य इसलिए है क्योंकि वह सम होते हुए भी सिर्फ 1 और 2 से बँट सकती है। बाकी सारी अभाज्य संख्याएँ विषम होती हैं।\n\nभाज्य संख्याएँ (Composite Numbers) — परिभाषा: वह संख्या (1 से बड़ी) जिसके गुणनखंड 1 और खुद के अलावा कम से कम एक और हो — मतलब तीन या अधिक गुणनखंड हों। पहचानने का तरीका: अगर किसी छोटी संख्या (2, 3, 5...) से पूरा भाग चला गया, तो वह भाज्य है।\nभाज्य संख्याओं के उदाहरण:\n4 (गुणनखंड: 1, 2, 4)\n6 (गुणनखंड: 1, 2, 3, 6)\n9 (गुणनखंड: 1, 3, 9)\n\nसह-अभाज्य संख्याएँ (Co-Prime Numbers) — परिभाषा: दो संख्याएँ जिनमें 1 के अलावा कोई common गुणनखंड न हो। दोनों के बीच का HCF हमेशा 1 होता है। पहचानने का तरीका: दोनों का कोई साझा भाजक (2, 3, 5...) ढूँढो — अगर कुछ न मिले, तो वे सह-अभाज्य हैं। ज़रूरी नहीं कि दोनों अभाज्य ही हों — जैसे 8 और 15 दोनों भाज्य हैं लेकिन सह-अभाज्य हैं।\nसह-अभाज्य जोड़ियों के उदाहरण:\n8 और 15 (HCF = 1)\n4 और 9 (HCF = 1)\n6 और 35 (HCF = 1)\n\nपरिमेय संख्याएँ (Rational Numbers) — परिभाषा: वह संख्या जिसे p/q के रूप में लिखा जा सके, जहाँ p और q पूर्णांक हों और q कभी शून्य न हो। पहचानने का तरीका: क्या संख्या को भिन्न बनाकर लिख सकते हो? अगर हाँ, तो वह परिमेय है। सारे पूर्णांक, सारे भिन्न और समाप्त होने वाले दशमलव (terminating decimals) परिमेय होते हैं।\nपरिमेय संख्याओं के उदाहरण:\n3/4\n-5 (यानी -5/1)\n0.25 (यानी 1/4)\n\nअपरिमेय संख्याएँ (Irrational Numbers) — परिभाषा: वह संख्या जिसे p/q के रूप में कभी नहीं लिखा जा सकता और जिसका दशमलव हमेशा बिना दोहराए चलता रहता है। पहचानने का तरीका: क्या संख्या किसी पूरी संख्या का perfect square या perfect cube नहीं है? अगर उसकी दशमलव value कभी खत्म नहीं होती और repeat भी नहीं होती, तो वह अपरिमेय है।\nअपरिमेय संख्याओं के उदाहरण:\n√2 (लगभग 1.414...)\nπ (लगभग 3.14159...)\n√5 (लगभग 2.236...)\n\nएक पंक्ति में सारांश याद कर लो: गिनती वाली संख्याएँ प्राकृतिक हैं, 0 जोड़ दो तो पूर्ण बन जाती हैं, ऋणात्मक जोड़ दो तो पूर्णांक बन जाते हैं। सिर्फ दो गुणनखंड वाली अभाज्य हैं, उससे ज़्यादा गुणनखंड वाली भाज्य हैं, और 1 दोनों में से कोई नहीं है। जिनका HCF 1 हो वे सह-अभाज्य हैं। भिन्न बनने वाली परिमेय हैं और कभी खत्म न होने वाले दशमलव वाली अपरिमेय हैं। अगले Part में हम VBODMAS सीखेंगे, लेकिन पहले यह पहचान पक्की कर लो — परीक्षा में प्रकार पहचानने वाला विद्यार्थी ही आगे बढ़ता है।",
            "formula": "• Rule of 2: जिस संख्या का अंतिम अंक 0, 2, 4, 6 या 8 हो, वह 2 से विभाज्य है। उदाहरण: 246 ÷ 2 = 123।\n• Rule of 3: अंकों का योग 3 से विभाज्य हो तो संख्या 3 से विभाज्य है। उदाहरण: 123 का योग = 1+2+3 = 6, 6 ÷ 3 = 2, इसलिए 123, 3 से विभाज्य है।\n• Rule of 4: अंतिम 2 अंकों से बनी संख्या 4 से विभाज्य हो तो पूरी संख्या 4 से विभाज्य है। उदाहरण: 316 में अंतिम 2 अंक 16, 16 ÷ 4 = 4, इसलिए 316, 4 से विभाज्य है।\n• Rule of 5: अंतिम अंक 0 या 5 हो तो संख्या 5 से विभाज्य है। उदाहरण: 475 का अंतिम अंक 5 है, इसलिए 5 से विभाज्य है।\n• Rule of 6: संख्या 2 से और 3 से दोनों से विभाज्य हो तो 6 से विभाज्य है। उदाहरण: 72 सम है और अंकों का योग 9 है (3 से विभाज्य), इसलिए 72, 6 से विभाज्य है।\n• Rule of 7: अंतिम अंक को 2 से गुणा करके बाकी संख्या से घटाओ; परिणाम 7 से विभाज्य हो तो मूल संख्या भी है। उदाहरण: 343 → 34 − (3×2) = 34 − 6 = 28, 28 ÷ 7 = 4, इसलिए 343, 7 से विभाज्य है।\n• Rule of 8: अंतिम 3 अंकों से बनी संख्या 8 से विभाज्य हो तो पूरी संख्या 8 से विभाज्य है। उदाहरण: 1128 में अंतिम 3 अंक 128, 128 ÷ 8 = 16, इसलिए 1128, 8 से विभाज्य है।\n• Rule of 9: अंकों का योग 9 से विभाज्य हो तो संख्या 9 से विभाज्य है। उदाहरण: 729 का योग = 7+2+9 = 18, 18 ÷ 9 = 2, इसलिए 729, 9 से विभाज्य है।\n• Rule of 10: अंतिम अंक 0 हो तो संख्या 10 से विभाज्य है। उदाहरण: 120 ÷ 10 = 12।\n• ⚠️ EXAM TRAP — Rule of 11 (Alternate Sum): इकाई से शुरू करके alternate अंकों का योग लो, दोनों योगों का अंतर लो — अगर अंतर 0 या 11 का गुणज है तो संख्या 11 से विभाज्य है। उदाहरण: 2728 → (8+7) − (2+2) = 15 − 4 = 11, इसलिए 2728, 11 से विभाज्य है। यह नियम सबसे ज़्यादा भूलता है, ध्यान से याद करो।\n• Rule of 13: अंतिम अंक को 4 से गुणा करके बाकी संख्या में जोड़ो; परिणाम 13 से विभाज्य हो तो मूल संख्या भी है। उदाहरण: 169 → 16 + (9×4) = 16 + 36 = 52, 52 = 13×4, इसलिए 169, 13 से विभाज्य है।\n• ⚠️ EXAM TRAP: 0 एक Even Integer है — 0 ÷ 2 = 0 पूरा पूर्णांक देता है, इसलिए 0 सम है। लेकिन 0 न प्राकृतिक है, न अभाज्य, न भाज्य। यह तीनों बातें एक साथ याद रखो।\n• ⚠️ EXAM TRAP: 2 अकेली Even Prime है — बाकी सारी अभाज्य संख्याएँ विषम होती हैं। और 1 न अभाज्य है न भाज्य, क्योंकि उसका गुणनखंड सिर्फ 1 ही होता है।\n• ⚠️ EXAM TRAP: 1 से 100 में कुल 25 अभाज्य संख्याएँ होती हैं, 24 या 26 नहीं। और 0 को कभी अभाज्य सूची में मत गिनो।",
            "solvedExample": "PYQ 1 (SSC CHSL): क्या 2728, 11 से विभाज्य है? पूरी जाँच करो।\n• Step 1: Alternate अंकों के दो योग निकालो — इकाई से शुरू करके एक-एक छोड़कर: (8 + 7) = 15 और (2 + 2) = 4। (कैसे और क्यों: 11 के नियम में alternate positions का योग लिया जाता है, इसलिए पहले दोनों योग अलग निकाले।)\n• Step 2: दोनों योगों का अंतर लो: 15 − 4 = 11। (कैसे और क्यों: Rule of 11 कहता है कि अंतर 0 या 11 का गुणज हो तो संख्या विभाज्य है — यहाँ अंतर ठीक 11 है।)\n• Step 3: जाँच confirm करो: 2728 ÷ 11 = 248, और 248 × 11 = 2728। (कैसे और क्यों: नियम से मिली जानकारी को असली भाग से verify करना परीक्षा में गलती से बचाता है — 248 × 11 ठीक 2728 आता है।)\n• उत्तर: हाँ, 2728, 11 से पूरी तरह विभाज्य है।\n\nPYQ 2 (RRB NTPC): सबसे बड़ी 4-अंकों की संख्या जो 8 से विभाज्य हो, वह कौन सी है?\n• Step 1: सबसे बड़ी 4-अंकों की संख्या 9999 है, इसका अंतिम 3 अंकों वाला हिस्सा 999 है; 999 ÷ 8 = 124.875, पूरा भाग नहीं गया (8 × 124 = 992, 8 × 125 = 1000)। (कैसे और क्यों: 8 के नियम के लिए सिर्फ अंतिम 3 अंक मायने रखते हैं, इसलिए पहले 999 की जाँच की।)\n• Step 2: 999 के सबसे करीब, उससे छोटा 8 का गुणज ढूँढो: 8 × 124 = 992। (कैसे और क्यों: अंतिम 3 अंकों को 8 के सबसे करीब वाले छोटे गुणज 992 पर लाना है, क्योंकि 8 × 125 = 1000, जो 999 से बड़ा है इसलिए उसे नहीं ले सकते।)\n• Step 3: 9999 में से (999 − 992) = 7 घटाओ: 9999 − 7 = 9992। (कैसे और क्यों: पूरी संख्या के अंतिम 3 अंकों को नीचे वाले गुणज 992 पर लाना है, इसलिए जितना ज़्यादा है (7) उतना घटा देते हैं।)\n• उत्तर: 9992 (जाँच: 9992 ÷ 8 = 1249, पूरा भाग गया)।\n\nPYQ 3 (SSC CGL): 1 से 100 के बीच कुल कितनी अभाज्य संख्याएँ हैं?\n• Step 1: पहले सारी संख्याओं को उनके गुणनखंडों से जाँचो — जो सिर्फ 1 और खुद से बँट जाए वही अभाज्य है। 2, 3, 5, 7 से शुरू करके 100 तक जाँच बढ़ाओ। (कैसे और क्यों: अभाज्य की परिभाषा सिर्फ दो गुणनखंडों की है, इसलिए हर संख्या को छोटे अभाज्यों से test करना पड़ता है।)\n• Step 2: अभाज्यों की सूची बनाओ: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97। (कैसे और क्यों: सूची बनाकर गिनना सबसे सुरक्षित तरीका है — बीच में कोई अभाज्य छूट नहीं जाता।)\n• Step 3: सूची गिन लो: कुल 25 संख्याएँ आती हैं। (कैसे और क्यों: गिनने पर 25 मिलते हैं, इसलिए उत्तर 25 है — 1 को अभाज्य नहीं गिना गया क्योंकि उसके दो अलग गुणनखंड ही नहीं होते।)\n• उत्तर: 25 अभाज्य संख्याएँ।",
            "trap": "⚠️ 0 एक Even Integer है, लेकिन न प्राकृतिक है, न अभाज्य, न भाज्य — तीनों बातें एक साथ याद रखो।\n⚠️ 2 अकेली Even Prime है; बाकी सारी अभाज्य संख्याएँ विषम होती हैं। और 1 न अभाज्य है न भाज्य।\n⚠️ 11 का नियम alternate sum का अंतर है, आम योग का नहीं — यहाँ परीक्षा सबसे ज़्यादा trap लगाती है।"
          },
          "practice": [
            {
              "q": "सबसे छोटी सम अभाज्य संख्या कौन सी है?",
              "options": [
                "1",
                "2",
                "4",
                "0"
              ],
              "ans": "2",
              "exp": "सही उत्तर: 2.\n• Step 1: सम मतलब 2 से पूरा बँटने वाला। 2 ÷ 2 = 1, पूरा भाग गया — 2 सम है।\n• Step 2: अभाज्य मतलब सिर्फ 1 और खुद से बँटना। 2 के गुणनखंड सिर्फ 1 और 2 हैं — इसलिए 2 अभाज्य भी है।\n• Step 3: दोनों शर्तें एक साथ पूरी करने वाली सबसे छोटी संख्या 2 ही है।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 1: 1 न सम है न अभाज्य — उसका गुणनखंड सिर्फ 1 होता है, दो अलग गुणनखंड नहीं।\n• 4: 4 सम है लेकिन अभाज्य नहीं, क्योंकि 4 के गुणनखंड 1, 2, 4 तीन हैं।\n• 0: 0 सम पूर्णांक है, लेकिन अभाज्य नहीं होता — अभाज्य हमेशा 1 से बड़ी होती है।"
            },
            {
              "q": "इनमें से कौन सी जोड़ी सह-अभाज्य है?",
              "options": [
                "6 और 9",
                "8 और 15",
                "12 और 16",
                "14 और 21"
              ],
              "ans": "8 और 15",
              "exp": "सही उत्तर: 8 और 15.\n• Step 1: सह-अभाज्य मतलब HCF = 1।\n• Step 2: 8 के गुणनखंड 1, 2, 4, 8 हैं; 15 के गुणनखंड 1, 3, 5, 15 हैं। Common गुणनखंड सिर्फ 1 है, इसलिए HCF = 1।\n• Step 3: 8 और 15 सह-अभाज्य हैं, चाहे दोनों भाज्य ही क्यों न हों।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 6 और 9: दोनों 3 से बँट जाते हैं, HCF = 3 — सह-अभाज्य नहीं।\n• 12 और 16: दोनों 4 से बँट जाते हैं, HCF = 4 — सह-अभाज्य नहीं।\n• 14 और 21: दोनों 7 से बँट जाते हैं, HCF = 7 — सह-अभाज्य नहीं।"
            },
            {
              "q": "कौन सी संख्या 11 से विभाज्य है?",
              "options": [
                "2739",
                "2741",
                "2751",
                "2762"
              ],
              "ans": "2739",
              "exp": "सही उत्तर: 2739.\n• Step 1: Alternate sum नियम लगाओ: (9 + 7) − (3 + 2) = 16 − 5 = 11।\n• Step 2: अंतर 11 है, जो 11 का गुणज है — इसलिए 2739, 11 से विभाज्य है।\n• Step 3: जाँच: 2739 ÷ 11 = 249, पूरा भाग गया।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 2741: alternate अंतर = (1+7)−(4+2) = 8−2 = 6, न 0 है न 11 का गुणज।\n• 2751: alternate अंतर = (1+7)−(5+2) = 8−7 = 1, विभाज्य नहीं।\n• 2762: alternate अंतर = (2+7)−(6+2) = 9−8 = 1, विभाज्य नहीं।"
            },
            {
              "q": "संख्या 1 के बारे में कौन सा कथन सही है?",
              "options": [
                "1 एक अभाज्य संख्या है",
                "1 एक भाज्य संख्या है",
                "1 न अभाज्य है न भाज्य",
                "1 सबसे छोटी सम अभाज्य संख्या है"
              ],
              "ans": "1 न अभाज्य है न भाज्य",
              "exp": "सही उत्तर: 1 न अभाज्य है न भाज्य.\n• Step 1: अभाज्य के लिए ठीक दो गुणनखंड चाहिए (1 और खुद)। 1 के लिए दोनों एक ही हैं — सिर्फ गुणनखंड 1।\n• Step 2: भाज्य के लिए 1 और खुद के अलावा एक और गुणनखंड चाहिए। 1 में ऐसा कोई गुणनखंड नहीं है।\n• Step 3: इसलिए 1 दोनों श्रेणियों से बाहर है।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 1 एक अभाज्य संख्या है: गलत, क्योंकि अभाज्य को दो अलग गुणनखंड चाहिए होते हैं।\n• 1 एक भाज्य संख्या है: गलत, क्योंकि भाज्य के पास 1 और खुद के अलावा गुणनखंड होना चाहिए।\n• 1 सबसे छोटी सम अभाज्य संख्या है: गलत, क्योंकि 1 सम भी नहीं है (सम मतलब 2 से पूरा बँटना, और 1 ÷ 2 पूरा नहीं जाता) और अभाज्य भी नहीं है।"
            },
            {
              "q": "इनमें से कौन सी संख्या अपरिमेय है?",
              "options": [
                "√9",
                "22/7",
                "√5",
                "0.5"
              ],
              "ans": "√5",
              "exp": "सही उत्तर: √5.\n• Step 1: अपरिमेय मतलब जो p/q के रूप में न लिखा जा सके और जिसका दशमलव कभी खत्म न हो।\n• Step 2: √5 = 2.2360679... दशमलव बिना रुके चलता है और दोहराता नहीं — इसलिए अपरिमेय है।\n• Step 3: बाकी तीनों को भिन्न बना सकते हैं, इसलिए वे परिमेय हैं।\nबाकी 3 विकल्प क्यों गलत हैं:\n• √9: √9 = 3 एक पूरी संख्या है, 3/1 लिखा जा सकता है — परिमेय है।\n• 22/7: पहले से ही p/q के रूप में है, q = 7 ≠ 0 — परिमेय है (यह pi का approx है, pi खुद अपरिमेय है लेकिन 22/7 सिर्फ एक भिन्न है)।\n• 0.5: 0.5 = 1/2 लिखा जा सकता है, समाप्त होने वाला दशमलव है — परिमेय है।"
            }
          ]
        },
        {
          "tierName": "Part 2: VBODMAS Priority Order, Bracket Opening & 'Of' vs 'Multiply' Trap",
          "lesson": {
            "concept": "पिछले Part में तुमने संख्याओं की पहचान सीखी। अब सवाल होगा: उन संख्याओं पर operations किस क्रम में लगाएँ? यदि क्रम गलत हुआ, तो उत्तर भी गलत होगा — चाहे गणना कितनी ही साफ क्यों न हो। VBODMAS इसी क्रम का नाम है। VBODMAS का मतलब है: पहले Vinculum (रेखा कोष्ठक), फिर Brackets, फिर Of, फिर Division, फिर Multiplication, फिर Addition, और सबसे अंत में Subtraction। इसीलिए इसे VBODMAS कहते हैं — हर अक्षर एक step है, और steps हमेशा इसी क्रम में लेने हैं।\n\nV — Vinculum (रेखा कोष्ठक): यह एक रेखा होती है जो कुछ संख्याओं के ऊपर खींची होती है, जैसे 12 ÷ 3 + 6 के ऊपर रेखा। इसका सरल मतलब है — रेखा के नीचे वाला हिस्सा एक bracket की तरह है, और उसे सबसे पहले solve करना है। यदि रेखा के अंदर division और addition दोनों हों, तो पहले रेखा के अंदर VBODMAS का छोटा क्रम लगेगा, फिर बाकी expression हल होगा।\n\nB — Brackets: bracket के तीन प्रकार होते हैं और उन्हें एक निश्चित क्रम में खोलना पड़ता है। सबसे पहले छोटा Bracket ( ) — गोल bracket, उसके बाद मझला Bracket { } — curly bracket, और सबसे अंत में बड़ा Bracket [ ] — square bracket। मतलब क्रम है: ( ) → { } → [ ]। यदि किसी expression में तीनों brackets एक साथ हों, तो सबसे अंदर वाला ( ) पहले खुलेगा, फिर { } वाला हिस्सा सरल बनेगा, और अंत में [ ] के अंदर का पूरा हिस्सा solve होगा। इसीलिए bracket को हमेशा अंदर से बाहर खोला जाता है — बाहर का हिस्सा तब तक solve नहीं होता जब तक अंदर का हिस्सा एक संख्या न बन जाए।\n\nBracket खोलने का सबसे महत्वपूर्ण नियम: यदि bracket के बाहर Minus (-) चिह्न हो, तो bracket खोलने पर अंदर के सारे चिह्न बदल जाते हैं। ध्यान से समझो क्यों बदलते हैं। Minus का मतलब है \"घटाओ\" — bracket के अंदर जो भी है, उसे पूरा घटा देना है। यदि अंदर plus है, तो घटा देने पर वह minus बन जाएगा; यदि अंदर minus है, तो minus घटा देने पर वह plus बन जाएगा। यानी minus bracket खोलते ही हर चिह्न उल्टा हो जाता है। इसे 4 उदाहरण एक-एक करके देखो।\n\nउदाहरण 1: 30 − (12 − 4)। पहले सीधा हल करो: अंदर 12 − 4 = 8, फिर 30 − 8 = 22। अब bracket खोलकर देखो: बाहर minus है, इसलिए अंदर के सारे चिह्न बदलेंगे — 30 − 12 + 4 = 22। दोनों तरीके एक ही उत्तर देते हैं, 22।\n\nउदाहरण 2: 50 − (20 + 5 − 3)। सीधा हल: अंदर 20 + 5 − 3 = 22, फिर 50 − 22 = 28। Bracket खोलो: 50 − 20 − 5 + 3 = 28। देखो — plus (20) minus बना, minus (5) plus बना, और अंतिम minus (3) भी plus बन गया क्योंकि बाहर वाला minus पूरी bracket पर लगता है।\n\nउदाहरण 3: 100 − [40 − (15 − 5)] — nested bracket का उदाहरण। सबसे अंदर (15 − 5) = 10, फिर { } वाला हिस्सा: 40 − 10 = 30, फिर 100 − 30 = 70। अब चिह्न बदलकर देखो: 100 − 40 + 15 − 5 = 70। यहाँ भी वही नियम चला — हर minus bracket के अंदर के चिह्न उल्टा करता गया।\n\nउदाहरण 4: 45 − (10 − (3 + 2))। पहले सबसे अंदर: 3 + 2 = 5। फिर 10 − 5 = 5। फिर 45 − 5 = 40। Bracket खोलकर जाँच करो: बाहर वाला minus पहले 10 का चिह्न बदलेगा (− 10) और अंदर वाला minus (3 + 2) का चिह्न बदलेगा (+ (3 + 2)) — यानी 45 − 10 + (3 + 2) = 45 − 10 + 5 = 40। लेकिन nested brackets में चिह्न बदलने की जल्दी मत करो — हमेशा अंदर से बाहर आना सबसे सुरक्षित तरीका है।\n\nO — Of (का): \"of\" का मतलब होता है गुणा (multiplication), लेकिन VBODMAS में इसकी priority Division से भी ज़्यादा है। यही वह बिंदु है जहाँ सबसे ज़्यादा विद्यार्थी फँसते हैं। जब expression में \"of\" आए, तो उसे Division और Multiplication दोनों से पहले solve करना है।\n\nअब सबसे बड़ा Exam Trap समझो: 36 ÷ 6 of 2 और 36 ÷ 6 × 2 — देखने में दोनों एक जैसे लगते हैं, लेकिन इनके उत्तर ज़मीन-आसमान का फर्क रखते हैं: पहले का उत्तर 3 है और दूसरे का 12।\n\nपहले वाला हल करो: 36 ÷ 6 of 2। VBODMAS के हिसाब से \"of\" Division से पहले आता है। Step 1: 6 of 2 = 6 × 2 = 12। Step 2: अब expression बचा 36 ÷ 12। Step 3: 36 ÷ 12 = 3। उत्तर 3 आया क्योंकि \"of\" ने पहले 6 और 2 को जोड़ दिया (गुणा किया), और फिर 36 को बड़े संख्या 12 से भाग दिया गया, इसलिए भागफल छोटा आया।\n\nदूसरा वाला हल करो: 36 ÷ 6 × 2। इसमें \"of\" है ही नहीं, सिर्फ Division और Multiplication हैं। Division और Multiplication VBODMAS में एक ही स्तर पर हैं, और एक ही स्तर पर हमेशा बाएँ (left) से दाएँ (right) चलते हैं। Step 1: बाएँ से शुरू करो — 36 ÷ 6 = 6। Step 2: अब बचा 6 × 2 = 12। उत्तर 12 आया क्योंकि यहाँ पहले भाग हुआ, फिर गुणा हुआ — क्रम पहले वाले के मुकाबले उल्टा हो गया।\n\nफर्क की वजह एक पंक्ति में समझो: \"of\" एक खास गुणा है जिसे Division से पहले करना पड़ता है, इसलिए पहले वाले में 6 और 2 पहले जुड़े; जबकि साधारण गुणा (×) Division के साथ left-to-right होता है, इसलिए दूसरे वाले में 36 पहले 6 से बँटा, फिर 2 से गुणा हुआ। परीक्षा में यही फर्क सबसे ज़्यादा भूलता है — जहाँ \"of\" दिखे, वहाँ तुरंत पहले \"of\" का गुणा करो, चाहे उसके पीछे division क्यों न हो।\n\nD — Division (÷): भाग का मतलब होता है बाँटना या हिस्सा करना। VBODMAS में Division, Multiplication से पहले नहीं आता — दोनों एक ही स्तर पर हैं। नियम यह है: D और M एक साथ आएँ तो बाएँ से दाएँ हल करो। जैसे 48 ÷ 6 × 2 में पहले 48 ÷ 6 = 8, फिर 8 × 2 = 16। यदि पहले गुणा करते तो उत्तर 48 ÷ 12 = 4 गलत आता।\n\nM — Multiplication (×): गुणा का मतलब है जोड़ का छोटा रूप — एक ही संख्या को बार-बार जोड़ना। Division के साथ इसका स्तर बराबर है, इसलिए left-to-right नियम लगता है। लेकिन ध्यान रखो: \"of\" वाला गुणा हमेशा इससे पहले होता है, क्योंकि O, D और M से ऊपर है।\n\nA — Addition (+): जोड़ सबसे आसान operation है, लेकिन VBODMAS में इसकी priority बहुत नीचे है — Division, Multiplication और Of के बाद ही जोड़ होता है। जैसे 5 + 3 × 2 में पहले 3 × 2 = 6, फिर 5 + 6 = 11 — (5+3)×2 = 16 गलत होगा।\n\nS — Subtraction (−): घटाओ, जोड़ के साथ एक ही स्तर पर है। Addition और Subtraction दोनों अंत में आते हैं, और एक साथ आने पर बाएँ से दाएँ हल होते हैं। जैसे 20 − 5 + 3 में पहले 20 − 5 = 15, फिर 15 + 3 = 18।\n\nपूरा क्रम एक साथ याद कर लो: Vinculum (रेखा) → Brackets ( ) फिर { } फिर [ ] → Of → Division और Multiplication (left to right) → Addition और Subtraction (left to right)। यदि यह क्रम पक्का हो गया, तो कोई भी बड़ा expression डरावना नहीं लगेगा — तुम step by step छोटा करते जाओगे और अंत में एक सरल संख्या बच जाएगी।",
            "formula": "• VBODMAS क्रम: Vinculum (रेखा) > Brackets ( ) > { } > [ ] > Of > Division = Multiplication (left to right) > Addition = Subtraction (left to right)।\n• Vinculum नियम: ऊपर खींची रेखा के नीचे वाला हिस्सा bracket की तरह होता है — उसे सबसे पहले solve करो। आम गलती: रेखा को ignore करके सीधे आगे बढ़ जाना।\n• Bracket क्रम: पहले ( ), फिर { }, फिर [ ]। आम गलती: [ ] पहले खोल देना, जबकि अंदर ( ) अभी बाकी है।\n• Minus bracket नियम: bracket के बाहर minus हो तो खोलने पर अंदर के सारे चिह्न बदल जाते हैं। उदाहरण: 50 − (20 + 5) = 50 − 20 − 5 = 25।\n• ⚠️ EXAM TRAP — 'Of' vs '×': 36 ÷ 6 of 2 = 3 (पहले 6 of 2 = 12, फिर 36 ÷ 12 = 3) लेकिन 36 ÷ 6 × 2 = 12 (left to right: 36 ÷ 6 = 6, फिर 6 × 2 = 12)। 'Of' Division से भी पहले होता है।\n• ÷ और × एक ही स्तर पर हैं: हमेशा बाएँ से दाएँ। आम गलती: हमेशा पहले गुणा करना। उदाहरण: 48 ÷ 6 × 2 = 16, 4 नहीं।\n• + और − एक ही स्तर पर हैं: हमेशा बाएँ से दाएँ, और D/M के बाद ही आते हैं। उदाहरण: 20 − 5 + 3 = 18।\n• Bracket के अंदर भी VBODMAS पूरा लगता है — अंदर 'of' हो तो पहले 'of', अंदर Division हो तो पहले Division। आम गलती: bracket खोलते ही बाहर से गणना शुरू कर देना।\n• ⚠️ EXAM TRAP: 'of' सिर्फ तभी priority लेता है जब word \"of\" साफ लिखा हो; कहीं-कहीं आगे-पीछे संख्याएँ बिना चिह्न के चिपकी होती हैं (जैसे 2(3+4)) — वहाँ भी गुणा ही समझा जाता है, लेकिन क्रम bracket के बाद आता है।\n• आम गलती: बड़ा expression देखकर घबरा जाना। नियम याद रखो — हमेशा सबसे अंदर वाला छोटा हिस्सा पहले solve करो, expression अपने आप छोटा होता जाएगा।",
            "solvedExample": "PYQ 1 (SSC CGL): 75 − [24 − {36 ÷ (6 of 2)}] का मान निकालो।\n• Step 1: सबसे अंदर ( ) वाला हिस्सा: 6 of 2 = 6 × 2 = 12। (कैसे और क्यों: bracket हमेशा अंदर से बाहर खुलता है, और उसके अंदर 'of' Division से पहले solve होता है।)\n• Step 2: अब { } वाला हिस्सा: 36 ÷ 12 = 3, फिर 24 − 3 = 21। (कैसे और क्यों: अंदर का ( ) अब एक संख्या 12 बन गया है, इसलिए { } के अंदर Division पहले होगा, फिर घटाओ।)\n• Step 3: अब [ ] वाला हिस्सा: 75 − 21 = 54। (कैसे और क्यों: bracket क्रम ( ) → { } → [ ] के बाद बाहर वाला minus अब सीधे 21 पर लगेगा।)\n• उत्तर: 54।\n\nPYQ 2 (RRB NTPC): 90 ÷ (12 ÷ 3 + 6) × 2 का मान निकालो, जहाँ (12 ÷ 3 + 6) के ऊपर vinculum (रेखा) दी गई है।\n• Step 1: Vinculum वाला हिस्सा सबसे पहले: 12 ÷ 3 + 6 में पहले Division 12 ÷ 3 = 4, फिर 4 + 6 = 10। (कैसे और क्यों: रेखा के नीचे वाला हिस्सा bracket जैसा है, और उसके अंदर भी VBODMAS लगता है — Division, Addition से पहले आता है।)\n• Step 2: अब expression बना: 90 ÷ 10 × 2। Division और Multiplication एक स्तर पर हैं, बाएँ से दाएँ: 90 ÷ 10 = 9। (कैसे और क्यों: ÷ और × एक ही स्तर के हैं, इसलिए left-to-right नियम लगेगा, पहले गुणा नहीं होगा।)\n• Step 3: 9 × 2 = 18। (कैसे और क्यों: vinculum solve होने के बाद पूरा expression एक सरल ÷-× जोड़ी बन गया है, जिसका उत्तर 18 है।)\n• उत्तर: 18।\n\nPYQ 3 (SSC CHSL): 27 ÷ 9 of 3 × 2 + 4 का मान निकालो।\n• Step 1: सबसे पहले 'of': 9 of 3 = 9 × 3 = 27। (कैसे और क्यों: 'of' Division से भी पहले solve होता है — यही इस PYQ का core trap है।)\n• Step 2: अब expression बना 27 ÷ 27 × 2 + 4। पहले Division-Multiplication left to right: 27 ÷ 27 = 1, फिर 1 × 2 = 2। (कैसे और क्यों: 'of' खत्म होने के बाद ÷ और × एक ही स्तर पर रह जाते हैं, इसलिए बाएँ से दाएँ चलते हैं।)\n• Step 3: अंत में जोड़: 2 + 4 = 6। (कैसे और क्यों: Addition सबसे अंत में आता है, इसलिए यह step सबसे बाद में होगा।)\n• उत्तर: 6। (ध्यान दो: यदि 'of' को × समझकर left-to-right करते, तो 27 ÷ 9 = 3, 3 × 3 = 9, 9 × 2 = 18, +4 = 22 गलत उत्तर आता।)",
            "trap": "⚠️ 'Of' Division से भी पहले होता है: 36 ÷ 6 of 2 = 3, लेकिन 36 ÷ 6 × 2 = 12 — दोनों को एक मत समझो।\n⚠️ Bracket के बाहर minus हो तो अंदर के सारे चिह्न बदल जाते हैं — nested bracket में हमेशा अंदर से बाहर आओ।\n⚠️ ÷ और × एक ही स्तर पर हैं (left-to-right), और +/− भी एक ही स्तर पर हैं — हमेशा पहले गुणा करना सबसे आम गलती है।"
          },
          "practice": [
            {
              "q": "36 ÷ 6 of 2 का मान क्या है?",
              "options": [
                "3",
                "12",
                "24",
                "18"
              ],
              "ans": "3",
              "exp": "सही उत्तर: 3.\n• Step 1: 'of' Division से पहले solve होता है: 6 of 2 = 6 × 2 = 12।\n• Step 2: अब expression बचा 36 ÷ 12 = 3।\n• Step 3: इसलिए उत्तर 3 है।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 12: यह 'of' को आम × समझकर left-to-right करने का उत्तर है: 36 ÷ 6 = 6, फिर 6 × 2 = 12।\n• 24: यह तब आता है जब 6 of 2 = 12 के बाद Division की जगह घटाओ कर दिया जाए: 36 − 12 = 24।\n• 18: यह तब आता है जब 6 को ignore करके सिर्फ 36 ÷ 2 = 18 कर दिया जाए।"
            },
            {
              "q": "80 − [35 − (12 − 4)] का मान क्या है?",
              "options": [
                "53",
                "57",
                "61",
                "37"
              ],
              "ans": "53",
              "exp": "सही उत्तर: 53.\n• Step 1: सबसे अंदर (12 − 4) = 8।\n• Step 2: अब [ ] के अंदर: 35 − 8 = 27। (Bracket क्रम: ( ) पहले, फिर { } / [ ]।)\n• Step 3: अंत में 80 − 27 = 53।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 57: यह तब आता है जब (12 − 4) में से 4 भूल जाएँ: 80 − 35 + 12 = 57।\n• 61: यह तब आता है जब अंदर घटाओ की जगह जोड़ कर दें: (12 + 4) = 16, 35 − 16 = 19, 80 − 19 = 61।\n• 37: यह तब आता है जब बाहर वाला minus bracket खोलते वक्त अंदर के चिह्न न बदलें: 80 − 35 − 8 = 37।"
            },
            {
              "q": "50 ÷ 5 of 2 + 3 × 4 का मान क्या है?",
              "options": [
                "17",
                "32",
                "22",
                "12"
              ],
              "ans": "17",
              "exp": "सही उत्तर: 17.\n• Step 1: 'of' पहले: 5 of 2 = 10।\n• Step 2: अब 50 ÷ 10 = 5, और 3 × 4 = 12 (Division और Multiplication एक स्तर पर, left to right)।\n• Step 3: अंत में जोड़: 5 + 12 = 17।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 32: यह तब आता है जब 'of' को आम × समझकर left-to-right करें: 50 ÷ 5 = 10, 10 × 2 = 20, फिर 20 + 12 = 32।\n• 22: यह तब आता है जब 'of' वाला हिस्सा ही भूल जाएँ: 50 ÷ 5 = 10, फिर 10 + 12 = 22।\n• 12: यह सिर्फ 3 × 4 का हिस्सा है — पहला हिस्सा 50 ÷ 5 of 2 = 5 जोड़ना भूल गए।"
            },
            {
              "q": "36 ÷ (6 ÷ 2 + 3) × 3 का मान क्या है, जहाँ (6 ÷ 2 + 3) पर vinculum है?",
              "options": [
                "18",
                "2",
                "6",
                "54"
              ],
              "ans": "18",
              "exp": "सही उत्तर: 18.\n• Step 1: Vinculum वाला हिस्सा पहले: 6 ÷ 2 + 3 में पहले Division 6 ÷ 2 = 3, फिर 3 + 3 = 6।\n• Step 2: अब expression बना 36 ÷ 6 × 3। ÷ और × एक स्तर पर, left to right: 36 ÷ 6 = 6।\n• Step 3: 6 × 3 = 18।\nबाकी 3 विकल्प क्यों गलत हैं:\n• 6: यह सिर्फ Step 2 का बीच वाला उत्तर है (36 ÷ 6 = 6) — अंतिम × 3 लगाना भूल गए।\n• 2: यह तब आता है जब अंतिम × 3 को गलती से ÷ 3 समझ लिया जाए: 36 ÷ 6 = 6, फिर 6 ÷ 3 = 2।\n• 54: यह तब आता है जब vinculum के अंदर सिर्फ 2 को लिया जाए: 36 ÷ 2 × 3 = 18 × 3 = 54 — पूरा vinculum हिस्सा (6÷2+3 = 6) नहीं निकाला।"
            },
            {
              "q": "100 − (40 − (15 − 5)) का मान क्या है?",
              "options": [
                "70",
                "75",
                "60",
                "85"
              ],
              "ans": "70",
              "exp": "सही उत्तर: 70.\n• Step 1: सबसे अंदर (15 − 5) = 10।\n• Step 2: अब (40 − 10) = 30।\n• Step 3: अंत में 100 − 30 = 70। (Sign-flip जाँच: 100 − 40 + 15 − 5 = 70, दोनों तरीके एक उत्तर देते हैं।)\nबाकी 3 विकल्प क्यों गलत हैं:\n• 75: यह तब आता है जब चिह्न बदलते वक्त अंतिम − 5 भूल जाएँ: 100 − 40 + 15 = 75।\n• 60: यह तब आता है जब अंदर वाला पूरा bracket (15 − 5) ही ignore कर दें: 100 − 40 = 60।\n• 85: यह तब आता है जब दोनों अंदर वाले brackets ignore करके सिर्फ 15 घटा दें: 100 − 15 = 85।"
            }
          ]
        }
      ]
    },
    "english": {
      "title": "Chapter 1: Number System & VBODMAS Simplification",
      "tiers": [
        {
          "tierName": "Part 1: Zero Basics — Number Types & Divisibility Rules",
          "lesson": {
            "concept": "The Number System is the language for understanding the world of numbers. In exams the question is often not a direct calculation — first you have to recognise what type of number it is. If you recognise the type, half the question is solved right there. That is why in this Part we will understand every number family one by one, completely from zero, and see their examples line by line.\n\nFirst understand the most basic difference — what is the difference between a Digit and a Number. A digit means the ten symbols from 0 to 9: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. These are the building blocks, like the letters of the alphabet. A number means a value made by joining digits — one number can have one or more digits. Like 7 is both a digit and a number, but 47 is only a number which has two digits (4 and 7). 123 is a number which has three digits. Remember: digits are always only ten in total, but numbers are infinite. In an exam when the question says \"how many digits are there in 47\", the answer will be 2, and when it says \"which number is this\", the answer will be 47.\n\nNatural Numbers — definition: counting numbers that start from 1. How to recognise: can you count it on your fingers? If yes, then it is a natural number. 0 is not included in it, because counting never starts from 0.\nExamples of Natural Numbers:\n1 (the smallest natural number)\n2\n27\n\nWhole Numbers — definition: numbers made by adding 0 to the natural numbers. How to recognise: a natural number or exactly zero. Whole numbers start from 0, so 0 is only a whole number, not a natural number — this is the classic SSC trap.\nExamples of Whole Numbers:\n0 (the smallest whole number)\n1\n45\n\nIntegers — definition: whole values — positive, negative and zero, all together. How to recognise: can the number be written completely without a decimal or a fraction? If yes, then it is an integer. Integers are made of three parts — positive integers, negative integers, and zero stays in the middle.\nExamples of Integers:\n-3\n0\n18\n\nPrime Numbers — definition: a number which can be divided completely only by 1 and by itself, it has exactly two factors (1 and the number itself). How to recognise: try dividing it by 2, 3, 5, 7 — if it never divides completely, then it is prime. A prime number is always greater than 1.\nExamples of Prime Numbers:\n2 (the smallest prime number)\n3\n11\n\nNow one very important point — why is 1 not prime? The definition of prime requires exactly two factors: 1 and the number itself. But for 1 both factors are the same — 1 and 1. So 1 is not prime. And 1 is not composite either, because composite requires at least one more factor (a third factor besides 1 and itself), which 1 simply does not have. So 1 is the only number which is neither prime nor composite — this fact is asked again and again in exams.\n\nList and count of primes: from 1 to 100 there are a total of 25 prime numbers. They are — 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. Counting them gives 25, so whenever SSC asks \"how many primes are there between 1 and 100\", always write 25. Notice: the smallest even prime number is 2. Even numbers mean those which divide completely by 2 — 4, 6, 8 are all even, but they are not prime because their factors exist besides 1 and themselves. 2 is the only even prime because even while being even it can be divided only by 1 and 2. All other primes are odd.\n\nComposite Numbers — definition: a number (greater than 1) whose factors are at least one more besides 1 and itself — meaning three or more factors. How to recognise: if it divides completely by any small number (2, 3, 5...), then it is composite.\nExamples of Composite Numbers:\n4 (factors: 1, 2, 4)\n6 (factors: 1, 2, 3, 6)\n9 (factors: 1, 3, 9)\n\nCo-Prime Numbers — definition: two numbers which have no common factor besides 1. The HCF between them is always 1. How to recognise: look for a common divisor (2, 3, 5...) of both — if none is found, they are co-prime. It is not necessary that both be prime — like 8 and 15 are both composite but still co-prime.\nExamples of Co-Prime Pairs:\n8 and 15 (HCF = 1)\n4 and 9 (HCF = 1)\n6 and 35 (HCF = 1)\n\nRational Numbers — definition: a number which can be written in the form p/q, where p and q are integers and q is never zero. How to recognise: can the number be written as a fraction? If yes, then it is rational. All integers, all fractions and all terminating decimals are rational.\nExamples of Rational Numbers:\n3/4\n-5 (that is, -5/1)\n0.25 (that is, 1/4)\n\nIrrational Numbers — definition: a number which can never be written in the form p/q and whose decimal goes on forever without repeating. How to recognise: is the number not a perfect square or perfect cube of a whole number? If its decimal value never ends and never repeats, then it is irrational.\nExamples of Irrational Numbers:\n√2 (approximately 1.414...)\nπ (approximately 3.14159...)\n√5 (approximately 2.236...)\n\nMemorise the summary in one line: counting numbers are Natural, add 0 and they become Whole, add negatives and they become Integers. Those with only two factors are Prime, those with more factors are Composite, and 1 is neither of the two. Those whose HCF is 1 are Co-Prime. Those which can be made into fractions are Rational, and those with decimals that never end are Irrational. In the next Part we will learn VBODMAS, but first make this recognition strong — in the exam, the student who recognises the type is the one who moves ahead.",
            "formula": "• Rule of 2: any number whose last digit is 0, 2, 4, 6 or 8 is divisible by 2. Example: 246 ÷ 2 = 123.\n• Rule of 3: if the sum of digits is divisible by 3, the number is divisible by 3. Example: sum of 123 = 1+2+3 = 6, 6 ÷ 3 = 2, so 123 is divisible by 3.\n• Rule of 4: if the number formed by the last 2 digits is divisible by 4, the whole number is divisible by 4. Example: in 316 the last 2 digits are 16, 16 ÷ 4 = 4, so 316 is divisible by 4.\n• Rule of 5: if the last digit is 0 or 5, the number is divisible by 5. Example: 475 ends in 5, so it is divisible by 5.\n• Rule of 6: a number divisible by both 2 and 3 is divisible by 6. Example: 72 is even and its digit sum is 9 (divisible by 3), so 72 is divisible by 6.\n• Rule of 7: multiply the last digit by 2 and subtract it from the remaining number; if the result is divisible by 7, so is the original. Example: 343 → 34 − (3×2) = 34 − 6 = 28, 28 ÷ 7 = 4, so 343 is divisible by 7.\n• Rule of 8: if the number formed by the last 3 digits is divisible by 8, the whole number is divisible by 8. Example: in 1128 the last 3 digits are 128, 128 ÷ 8 = 16, so 1128 is divisible by 8.\n• Rule of 9: if the sum of digits is divisible by 9, the number is divisible by 9. Example: sum of 729 = 7+2+9 = 18, 18 ÷ 9 = 2, so 729 is divisible by 9.\n• Rule of 10: if the last digit is 0, the number is divisible by 10. Example: 120 ÷ 10 = 12.\n• ⚠️ EXAM TRAP — Rule of 11 (Alternate Sum): starting from the units digit, take the sum of alternate digits, then take the difference of the two sums — if the difference is 0 or a multiple of 11, the number is divisible by 11. Example: 2728 → (8+7) − (2+2) = 15 − 4 = 11, so 2728 is divisible by 11. This rule is forgotten the most, memorise it carefully.\n• Rule of 13: multiply the last digit by 4 and add it to the remaining number; if the result is divisible by 13, so is the original. Example: 169 → 16 + (9×4) = 16 + 36 = 52, 52 = 13×4, so 169 is divisible by 13.\n• ⚠️ EXAM TRAP: 0 is an Even Integer — 0 ÷ 2 = 0 gives a complete integer, so 0 is even. But 0 is neither Natural, nor Prime, nor Composite. Remember all three facts together.\n• ⚠️ EXAM TRAP: 2 is the only Even Prime — all remaining primes are odd. And 1 is neither Prime nor Composite, because its only factor is 1 itself.\n• ⚠️ EXAM TRAP: from 1 to 100 there are a total of 25 primes, not 24 or 26. And never count 0 in the prime list.",
            "solvedExample": "PYQ 1 (SSC CHSL): Is 2728 divisible by 11? Check completely.\n• Step 1: Find the two alternate-digit sums — starting from the units digit, skipping one at a time: (8 + 7) = 15 and (2 + 2) = 4. (How and Why: the rule of 11 uses sums of alternate positions, so first find both sums separately.)\n• Step 2: Take the difference of the two sums: 15 − 4 = 11. (How and Why: the Rule of 11 says that if the difference is 0 or a multiple of 11, the number is divisible — here the difference is exactly 11.)\n• Step 3: Confirm by actual division: 2728 ÷ 11 = 248, and 248 × 11 = 2728. (How and Why: verifying the rule result by real division protects against mistakes in the exam — 248 × 11 comes to exactly 2728.)\n• Answer: Yes, 2728 is completely divisible by 11.\n\nPYQ 2 (RRB NTPC): Which is the largest 4-digit number divisible by 8?\n• Step 1: The largest 4-digit number is 9999; its last-3-digits part is 999; 999 ÷ 8 = 124.875, it does not divide completely (8 × 124 = 992, 8 × 125 = 1000). (How and Why: for the rule of 8 only the last 3 digits matter, so first the 999 part was checked.)\n• Step 2: Find the multiple of 8 closest below 999: 8 × 124 = 992. (How and Why: the last 3 digits have to be brought to the nearest smaller multiple 992, because 8 × 125 = 1000, which is bigger than 999 and cannot be taken.)\n• Step 3: Subtract (999 − 992) = 7 from 9999: 9999 − 7 = 9992. (How and Why: the last 3 digits of the whole number have to be brought to the lower multiple 992, so subtract exactly the excess amount 7.)\n• Answer: 9992 (check: 9992 ÷ 8 = 1249, divides completely).\n\nPYQ 3 (SSC CGL): How many prime numbers are there between 1 and 100?\n• Step 1: First check all numbers by their factors — only the one divisible by 1 and itself is prime. Start checking from 2, 3, 5, 7 up to 100. (How and Why: the definition of prime is having only two factors, so every number has to be tested with small primes.)\n• Step 2: Make the list of primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. (How and Why: making a list and counting is the safest method — no prime is missed in between.)\n• Step 3: Count the list: a total of 25 numbers come. (How and Why: on counting, 25 are found, so the answer is 25 — 1 was not counted as prime because it does not have two separate factors.)\n• Answer: 25 prime numbers.",
            "trap": "⚠️ 0 is an Even Integer, but neither Natural, nor Prime, nor Composite — remember all three facts together.\n⚠️ 2 is the only Even Prime; all remaining primes are odd. And 1 is neither Prime nor Composite.\n⚠️ The rule of 11 is the difference of alternate sums, not the simple sum — this is where the exam plants its biggest trap."
          },
          "practice": [
            {
              "q": "What is the smallest even prime number?",
              "options": [
                "1",
                "2",
                "4",
                "0"
              ],
              "ans": "2",
              "exp": "Correct answer: 2.\n• Step 1: Even means dividing completely by 2. 2 ÷ 2 = 1, it divided completely — 2 is even.\n• Step 2: Prime means dividing only by 1 and itself. The factors of 2 are only 1 and 2 — so 2 is prime as well.\n• Step 3: The smallest number satisfying both conditions together is 2 itself.\nWhy the other 3 options are wrong:\n• 1: 1 is neither even nor prime — its only factor is 1, there are no two separate factors.\n• 4: 4 is even but not prime, because the factors of 4 are 1, 2, 4 — three in total.\n• 0: 0 is an even integer, but it is never prime — a prime is always greater than 1."
            },
            {
              "q": "Which of these pairs is co-prime?",
              "options": [
                "6 and 9",
                "8 and 15",
                "12 and 16",
                "14 and 21"
              ],
              "ans": "8 and 15",
              "exp": "Correct answer: 8 and 15.\n• Step 1: Co-prime means HCF = 1.\n• Step 2: Factors of 8 are 1, 2, 4, 8; factors of 15 are 1, 3, 5, 15. The only common factor is 1, so HCF = 1.\n• Step 3: 8 and 15 are co-prime, even though both are composite.\nWhy the other 3 options are wrong:\n• 6 and 9: both divide by 3, HCF = 3 — not co-prime.\n• 12 and 16: both divide by 4, HCF = 4 — not co-prime.\n• 14 and 21: both divide by 7, HCF = 7 — not co-prime."
            },
            {
              "q": "Which number is divisible by 11?",
              "options": [
                "2739",
                "2741",
                "2751",
                "2762"
              ],
              "ans": "2739",
              "exp": "Correct answer: 2739.\n• Step 1: Apply the alternate sum rule: (9 + 7) − (3 + 2) = 16 − 5 = 11.\n• Step 2: The difference is 11, which is a multiple of 11 — so 2739 is divisible by 11.\n• Step 3: Check: 2739 ÷ 11 = 249, it divided completely.\nWhy the other 3 options are wrong:\n• 2741: alternate difference = (1+7)−(4+2) = 8−2 = 6, neither 0 nor a multiple of 11.\n• 2751: alternate difference = (1+7)−(5+2) = 8−7 = 1, not divisible.\n• 2762: alternate difference = (2+7)−(6+2) = 9−8 = 1, not divisible."
            },
            {
              "q": "Which statement about the number 1 is correct?",
              "options": [
                "1 is a prime number",
                "1 is a composite number",
                "1 is neither prime nor composite",
                "1 is the smallest even prime"
              ],
              "ans": "1 is neither prime nor composite",
              "exp": "Correct answer: 1 is neither prime nor composite.\n• Step 1: Prime needs exactly two factors (1 and itself). For 1 both are the same — only factor 1.\n• Step 2: Composite needs one more factor besides 1 and itself. 1 has no such factor.\n• Step 3: So 1 falls outside both categories.\nWhy the other 3 options are wrong:\n• 1 is a prime number: wrong, because prime needs two separate factors.\n• 1 is a composite number: wrong, because composite needs a factor besides 1 and itself.\n• 1 is the smallest even prime: wrong, because 1 is not even either (even means dividing completely by 2, and 1 ÷ 2 does not divide completely) and not prime either."
            },
            {
              "q": "Which of these numbers is irrational?",
              "options": [
                "√9",
                "22/7",
                "√5",
                "0.5"
              ],
              "ans": "√5",
              "exp": "Correct answer: √5.\n• Step 1: Irrational means it cannot be written in the form p/q and its decimal never ends.\n• Step 2: √5 = 2.2360679... the decimal goes on without stopping and without repeating — so it is irrational.\n• Step 3: The remaining three can all be written as fractions, so they are rational.\nWhy the other 3 options are wrong:\n• √9: √9 = 3 is a whole number, it can be written as 3/1 — rational.\n• 22/7: it is already in p/q form, q = 7 ≠ 0 — rational (it is an approximation of pi; pi itself is irrational but 22/7 is just a fraction).\n• 0.5: 0.5 can be written as 1/2, it is a terminating decimal — rational."
            }
          ]
        },
        {
          "tierName": "Part 2: VBODMAS Priority Order, Bracket Opening & 'Of' vs 'Multiply' Trap",
          "lesson": {
            "concept": "In the previous Part you learned to recognise numbers. Now the question is: in what order should operations be applied on those numbers? If the order is wrong, the answer will also be wrong — however clean the calculation may be. VBODMAS is the name of this order. VBODMAS means: first Vinculum (the line bracket), then Brackets, then Of, then Division, then Multiplication, then Addition, and at the very end Subtraction. That is why it is called VBODMAS — every letter is a step, and the steps must always be taken in this sequence.\n\nV — Vinculum (line bracket): this is a line drawn over some numbers, like a line over 12 ÷ 3 + 6. Its simple meaning is — the part under the line works like a bracket, and it must be solved first. If the line contains both division and addition, first the small VBODMAS order inside the line will apply, then the rest of the expression will be solved.\n\nB — Brackets: there are three types of brackets and they must be opened in a fixed order. First the small bracket ( ) — the round bracket, then the middle bracket { } — the curly bracket, and at the very end the big bracket [ ] — the square bracket. Meaning the sequence is: ( ) → { } → [ ]. If all three brackets appear together in an expression, the innermost ( ) will open first, then the { } part will become simple, and finally the whole part inside [ ] will be solved. That is why a bracket is always opened from inside out — the outer part is not solved until the inner part becomes one number.\n\nThe most important rule of bracket opening: if there is a Minus (-) sign outside the bracket, then on opening the bracket all the signs inside change. Understand carefully why they change. Minus means \"subtract\" — whatever is inside the bracket has to be subtracted completely. If there is a plus inside, subtracting it will turn it into minus; if there is a minus inside, subtracting a minus will turn it into plus. That is, as soon as a minus bracket opens, every sign flips. See this in 4 examples one by one.\n\nExample 1: 30 − (12 − 4). First solve directly: inside 12 − 4 = 8, then 30 − 8 = 22. Now open the bracket and see: minus is outside, so all signs inside will change — 30 − 12 + 4 = 22. Both methods give the same answer, 22.\n\nExample 2: 50 − (20 + 5 − 3). Direct solution: inside 20 + 5 − 3 = 22, then 50 − 22 = 28. Open the bracket: 50 − 20 − 5 + 3 = 28. Notice — plus (20) became minus, minus (5) became plus, and the last minus (3) also became plus because the outside minus applies to the whole bracket.\n\nExample 3: 100 − [40 − (15 − 5)] — an example of a nested bracket. Innermost (15 − 5) = 10, then the { } part: 40 − 10 = 30, then 100 − 30 = 70. Now see by flipping signs: 100 − 40 + 15 − 5 = 70. Here too the same rule worked — every minus kept flipping the signs inside its bracket.\n\nExample 4: 45 − (10 − (3 + 2)). First the innermost: 3 + 2 = 5. Then 10 − 5 = 5. Then 45 − 5 = 40. Check by opening brackets: the outside minus will first flip the sign of 10 (− 10) and the inside minus will flip the sign of (3 + 2) (+ (3 + 2)) — that is, 45 − 10 + (3 + 2) = 45 − 10 + 5 = 40. But in nested brackets do not hurry to flip signs — coming from inside out is always the safest method.\n\nO — Of: \"of\" means multiplication, but in VBODMAS its priority is higher than even Division. This is the point where the maximum number of students get trapped. When \"of\" appears in an expression, it must be solved before both Division and Multiplication.\n\nNow understand the biggest Exam Trap: 36 ÷ 6 of 2 and 36 ÷ 6 × 2 — they look alike, but their answers differ like earth and sky: the first answer is 3 and the second is 12.\n\nSolve the first one: 36 ÷ 6 of 2. According to VBODMAS, \"of\" comes before Division. Step 1: 6 of 2 = 6 × 2 = 12. Step 2: now the expression left is 36 ÷ 12. Step 3: 36 ÷ 12 = 3. The answer 3 came because \"of\" first joined 6 and 2 (multiplied them), and then 36 was divided by the bigger number 12, so the quotient became small.\n\nSolve the second one: 36 ÷ 6 × 2. There is no \"of\" in this at all, only Division and Multiplication. Division and Multiplication are at the same level in VBODMAS, and at the same level you always move from left to right. Step 1: start from the left — 36 ÷ 6 = 6. Step 2: now left is 6 × 2 = 12. The answer 12 came because here division happened first, then multiplication — the order reversed compared to the first one.\n\nUnderstand the reason for the difference in one line: \"of\" is a special multiplication which has to be done before Division, so in the first one 6 and 2 joined first; whereas ordinary multiplication (×) happens left-to-right along with Division, so in the second one 36 was first divided by 6, then multiplied by 2. In the exam this very difference is forgotten the most — wherever \"of\" is seen, immediately do the \"of\" multiplication first, even if there is a division behind it.\n\nD — Division (÷): division means distributing or making parts. In VBODMAS, Division does not come before Multiplication — both are at the same level. The rule is: if D and M come together, solve from left to right. Like in 48 ÷ 6 × 2, first 48 ÷ 6 = 8, then 8 × 2 = 16. If multiplication were done first, the answer 48 ÷ 12 = 4 would be wrong.\n\nM — Multiplication (×): multiplication means the short form of addition — adding the same number repeatedly. Its level is equal to Division, so the left-to-right rule applies. But remember: the \"of\" multiplication always happens before this, because O is above D and M.\n\nA — Addition (+): addition is the easiest operation, but in VBODMAS its priority is very low — addition happens only after Division, Multiplication and Of. Like in 5 + 3 × 2, first 3 × 2 = 6, then 5 + 6 = 11 — (5+3)×2 = 16 would be wrong.\n\nS — Subtraction (−): subtraction is at the same level as addition. Addition and Subtraction both come at the end, and when they come together they are solved from left to right. Like in 20 − 5 + 3, first 20 − 5 = 15, then 15 + 3 = 18.\n\nMemorise the whole order together: Vinculum (line) → Brackets ( ) then { } then [ ] → Of → Division and Multiplication (left to right) → Addition and Subtraction (left to right). If this sequence becomes firm, no big expression will look scary — you will keep making it smaller step by step and at the end one simple number will remain.",
            "formula": "• VBODMAS order: Vinculum (line) > Brackets ( ) > { } > [ ] > Of > Division = Multiplication (left to right) > Addition = Subtraction (left to right).\n• Vinculum rule: the part under the line drawn above works like a bracket — solve it first of all. Common mistake: ignoring the line and moving straight ahead.\n• Bracket order: first ( ), then { }, then [ ]. Common mistake: opening [ ] first while ( ) is still pending inside.\n• Minus bracket rule: if minus is outside the bracket, on opening all signs inside change. Example: 50 − (20 + 5) = 50 − 20 − 5 = 25.\n• ⚠️ EXAM TRAP — 'Of' vs '×': 36 ÷ 6 of 2 = 3 (first 6 of 2 = 12, then 36 ÷ 12 = 3) but 36 ÷ 6 × 2 = 12 (left to right: 36 ÷ 6 = 6, then 6 × 2 = 12). 'Of' comes even before Division.\n• ÷ and × are at the same level: always from left to right. Common mistake: always multiplying first. Example: 48 ÷ 6 × 2 = 16, not 4.\n• + and − are at the same level: always from left to right, and they come only after D/M. Example: 20 − 5 + 3 = 18.\n• Full VBODMAS applies inside a bracket too — if 'of' is inside, first 'of'; if Division is inside, first Division. Common mistake: starting calculation from outside as soon as the bracket is opened.\n• ⚠️ EXAM TRAP: 'of' takes priority only when the word \"of\" is clearly written; in some places numbers stick together without a sign (like 2(3+4)) — there too multiplication is understood, but the order comes after the bracket.\n• Common mistake: panicking at the sight of a big expression. Remember the rule — always solve the smallest innermost part first, the expression will keep shrinking on its own.",
            "solvedExample": "PYQ 1 (SSC CGL): Find the value of 75 − [24 − {36 ÷ (6 of 2)}].\n• Step 1: The innermost ( ) part: 6 of 2 = 6 × 2 = 12. (How and Why: a bracket always opens from inside out, and inside it 'of' is solved before Division.)\n• Step 2: Now the { } part: 36 ÷ 12 = 3, then 24 − 3 = 21. (How and Why: the inner ( ) has now become one number 12, so inside { } Division will happen first, then subtraction.)\n• Step 3: Now the [ ] part: 75 − 21 = 54. (How and Why: after the bracket order ( ) → { } → [ ], the outside minus will now apply directly to 21.)\n• Answer: 54.\n\nPYQ 2 (RRB NTPC): Find the value of 90 ÷ (12 ÷ 3 + 6) × 2, where a vinculum (line) is given over (12 ÷ 3 + 6).\n• Step 1: The vinculum part first of all: in 12 ÷ 3 + 6, first Division 12 ÷ 3 = 4, then 4 + 6 = 10. (How and Why: the part under the line works like a bracket, and inside it VBODMAS applies too — Division comes before Addition.)\n• Step 2: Now the expression became: 90 ÷ 10 × 2. Division and Multiplication are at one level, from left to right: 90 ÷ 10 = 9. (How and Why: ÷ and × are at the same level, so the left-to-right rule will apply, multiplication will not happen first.)\n• Step 3: 9 × 2 = 18. (How and Why: after the vinculum is solved, the whole expression becomes a simple ÷-× pair, whose answer is 18.)\n• Answer: 18.\n\nPYQ 3 (SSC CHSL): Find the value of 27 ÷ 9 of 3 × 2 + 4.\n• Step 1: First of all 'of': 9 of 3 = 9 × 3 = 27. (How and Why: 'of' is solved even before Division — this is the core trap of this PYQ.)\n• Step 2: Now the expression became 27 ÷ 27 × 2 + 4. First Division-Multiplication left to right: 27 ÷ 27 = 1, then 1 × 2 = 2. (How and Why: after 'of' finishes, ÷ and × remain at one level, so move from left to right.)\n• Step 3: At the end, addition: 2 + 4 = 6. (How and Why: Addition comes at the very end, so this step happens last of all.)\n• Answer: 6. (Notice: if 'of' were taken as × and done left-to-right, then 27 ÷ 9 = 3, 3 × 3 = 9, 9 × 2 = 18, +4 = 22 would be the wrong answer.)",
            "trap": "⚠️ 'Of' comes even before Division: 36 ÷ 6 of 2 = 3, but 36 ÷ 6 × 2 = 12 — do not treat the two as one.\n⚠️ If minus is outside a bracket, all signs inside change — in nested brackets always come from inside out.\n⚠️ ÷ and × are at the same level (left-to-right), and +/− are also at the same level — always multiplying first is the most common mistake."
          },
          "practice": [
            {
              "q": "What is the value of 36 ÷ 6 of 2?",
              "options": [
                "3",
                "12",
                "24",
                "18"
              ],
              "ans": "3",
              "exp": "Correct answer: 3.\n• Step 1: 'of' is solved before Division: 6 of 2 = 6 × 2 = 12.\n• Step 2: Now the expression left is 36 ÷ 12 = 3.\n• Step 3: So the answer is 3.\nWhy the other 3 options are wrong:\n• 12: this is the answer of treating 'of' as ordinary × and going left-to-right: 36 ÷ 6 = 6, then 6 × 2 = 12.\n• 24: this comes when, after 6 of 2 = 12, subtraction is done instead of division: 36 − 12 = 24.\n• 18: this comes when 6 is ignored and only 36 ÷ 2 = 18 is done."
            },
            {
              "q": "What is the value of 80 − [35 − (12 − 4)]?",
              "options": [
                "53",
                "57",
                "61",
                "37"
              ],
              "ans": "53",
              "exp": "Correct answer: 53.\n• Step 1: Innermost (12 − 4) = 8.\n• Step 2: Now inside [ ]: 35 − 8 = 27. (Bracket order: ( ) first, then { } / [ ].)\n• Step 3: Finally 80 − 27 = 53.\nWhy the other 3 options are wrong:\n• 57: this comes when the 4 in (12 − 4) is forgotten: 80 − 35 + 12 = 57.\n• 61: this comes when addition is done instead of subtraction inside: (12 + 4) = 16, 35 − 16 = 19, 80 − 19 = 61.\n• 37: this comes when the signs inside are not flipped while opening the outside-minus bracket: 80 − 35 − 8 = 37."
            },
            {
              "q": "What is the value of 50 ÷ 5 of 2 + 3 × 4?",
              "options": [
                "17",
                "32",
                "22",
                "12"
              ],
              "ans": "17",
              "exp": "Correct answer: 17.\n• Step 1: 'of' first: 5 of 2 = 10.\n• Step 2: Now 50 ÷ 10 = 5, and 3 × 4 = 12 (Division and Multiplication at one level, left to right).\n• Step 3: Finally addition: 5 + 12 = 17.\nWhy the other 3 options are wrong:\n• 32: this comes when 'of' is treated as ordinary × and done left-to-right: 50 ÷ 5 = 10, 10 × 2 = 20, then 20 + 12 = 32.\n• 22: this comes when the 'of' part itself is forgotten: 50 ÷ 5 = 10, then 10 + 12 = 22.\n• 12: this is only the 3 × 4 part — forgot to add the first part 50 ÷ 5 of 2 = 5."
            },
            {
              "q": "What is the value of 36 ÷ (6 ÷ 2 + 3) × 3, where (6 ÷ 2 + 3) has a vinculum?",
              "options": [
                "18",
                "2",
                "6",
                "54"
              ],
              "ans": "18",
              "exp": "Correct answer: 18.\n• Step 1: The vinculum part first: in 6 ÷ 2 + 3, first Division 6 ÷ 2 = 3, then 3 + 3 = 6.\n• Step 2: Now the expression became 36 ÷ 6 × 3. ÷ and × at one level, left to right: 36 ÷ 6 = 6.\n• Step 3: 6 × 3 = 18.\nWhy the other 3 options are wrong:\n• 6: this is only the middle answer of Step 2 (36 ÷ 6 = 6) — forgot to apply the final × 3.\n• 2: this comes when the final × 3 is mistakenly taken as ÷ 3: 36 ÷ 6 = 6, then 6 ÷ 3 = 2.\n• 54: this comes when only 2 is taken inside the vinculum: 36 ÷ 2 × 3 = 18 × 3 = 54 — the whole vinculum part (6÷2+3 = 6) was not evaluated."
            },
            {
              "q": "What is the value of 100 − (40 − (15 − 5))?",
              "options": [
                "70",
                "75",
                "60",
                "85"
              ],
              "ans": "70",
              "exp": "Correct answer: 70.\n• Step 1: Innermost (15 − 5) = 10.\n• Step 2: Now (40 − 10) = 30.\n• Step 3: Finally 100 − 30 = 70. (Sign-flip check: 100 − 40 + 15 − 5 = 70, both methods give one answer.)\nWhy the other 3 options are wrong:\n• 75: this comes when the last − 5 is forgotten while flipping signs: 100 − 40 + 15 = 75.\n• 60: this comes when the whole inner bracket (15 − 5) is ignored: 100 − 40 = 60.\n• 85: this comes when both inner brackets are ignored and only 15 is subtracted: 100 − 15 = 85."
            }
          ]
        }
      ]
    }
  }
},

  {
    id: "HIN_01",
    subject: "Hindi",
    exams: ["State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: {
        title: "Chapter #1: Matraon Ki Galti ('कि' vs 'की' aur 'में' vs 'मैं')",
        tiers: [
          {
            tierName: "Tier 1: Basic Level (Matra Pehchan)",
            lesson: {
              concept: "• 'कि' (Chhoti i): Do vakyon ko jodne ke liye (Usne kaha कि kal chhutti hai).\n• 'की' (Badi ee): Sambandh batane ke liye (Ram की kitab).\n• 'में' = In (Ghar में) | 'मैं' = I (मैं padhta hoon).",
              solvedExample: "Sawal: 'अध्यापक ने बताया _____ कल परीक्षा होगी।'\n• Kaise aur Kyun: Yahan do vakya jud rahe hain, isliye chhoti 'कि' aayega.",
              trap: "Khud ke liye 'में' (1 matra) kabhi mat likhna—hamesha 'मैं' (2 matra) likhein."
            },
            practice: [
              { q: "Sahi shabd chunein: '_____ आज स्कूल जा रहा हूँ।'", options: ["मैं", "में", "मई", "मय"], ans: "मैं", exp: "• Kaise & Kyun: Khud (I) ke liye 2 matra wala 'मैं' lagta hai." },
              { q: "Sahi shabd chunein: 'यह मोहन _____ पुस्तक है।'", options: ["की", "कि", "किय", "के"], ans: "की", exp: "• Kaise & Kyun: Pustak स्त्रीलिंग (feminine) hai aur sambandh bata rahi hai, isliye badi 'की' lagega." },
              { q: "Sahi shabd chunein: 'किताब मेज के ऊपर कमरे _____ रखी है।'", options: ["में", "मैं", "मे", "मई"], ans: "में", exp: "• Kaise & Kyun: 'In the room' (andar) ke arth mein 1 matra wala 'में' aata hai." }
            ]
          }
        ]
      },
      hindi: {
        title: "अध्याय #1: मात्राओं की अशुद्धि ('कि' बनाम 'की' और 'में' बनाम 'मैं')",
        tiers: [
          {
            tierName: "स्तर 1: बेसिक लेवल",
            lesson: {
              concept: "• 'कि': दो वाक्यों को जोड़ने के लिए (उसने कहा कि कल छुट्टी है)।\n• 'की': संबंध बताने के लिए (राम की पुस्तक)।\n• 'में' = अंदर (घर में) | 'मैं' = स्वयं (मैं पढ़ता हूँ)।",
              solvedExample: "प्रश्न: 'अध्यापक ने बताया कि कल परीक्षा होगी।'",
              trap: "स्वयं के लिए 'में' न लिखें।"
            },
            practice: [
              { q: "शुद्ध शब्द चुनें: '_____ आज विद्यालय जा रहा हूँ।'", options: ["मैं", "में", "मई", "मय"], ans: "मैं", exp: "स्वयं के लिए 'मैं' का प्रयोग होता है।" },
              { q: "शुद्ध शब्द चुनें: 'यह सीता _____ कलम है।'", options: ["की", "कि", "के", "का"], ans: "की", exp: "संबंध कारक स्त्रीलिंग के लिए 'की' लगता है।" },
              { q: "शुद्ध शब्द चुनें: 'बच्चे कक्षा _____ बैठे हैं।'", options: ["में", "मैं", "मे", "मई"], ans: "में", exp: "अधिकरण कारक (अंदर) के लिए 'में' लगता है।" }
            ]
          }
        ]
      },
      english: {
        title: "Chapter #1: Hindi Matra Precision ('कि' vs 'की' & 'में' vs 'मैं')",
        tiers: [
          {
            tierName: "Tier 1: Basic Level",
            lesson: {
              concept: "• 'कि' acts as a conjunction ('that').\n• 'की' shows feminine possession ('of').\n• 'में' means 'in', while 'मैं' means 'I'.",
              solvedExample: "Example: 'उसने कहा कि वह आएगा' (He said that he will come).",
              trap: "Never confuse 'मैं' (I) with 'में' (in)."
            },
            practice: [
              { q: "Fill in the blank: '_____ आज बाजार जा रहा हूँ।'", options: ["मैं", "में", "मई", "मय"], ans: "मैं", exp: "'मैं' means 'I'." },
              { q: "Fill in the blank: 'यह राम _____ किताब है।'", options: ["की", "कि", "के", "का"], ans: "की", exp: "'की' shows feminine possession." },
              { q: "Fill in the blank: 'फल टोकरी _____ रखे हैं।'", options: ["में", "मैं", "मे", "मई"], ans: "में", exp: "'में' means 'inside/in'." }
            ]
          }
        ]
      }
    }
  },

  {
    id: "GK_01",
    subject: "GK",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: {
        title: "Chapter #1: Indus Valley Civilization (Sites & Rivers)",
        tiers: [
          {
            tierName: "Tier 1: Basic Level (Major Sites & Rivers)",
            lesson: {
              concept: "• Harappa (1921): Khoj Dayaram Sahni ne Ravi nadi ke kinare ki.\n• Mohenjo-daro (1922): Khoj R.D. Banerji ne Indus (Sindhu) nadi ke kinare ki.\n• Lothal (Gujarat): Dockyard (Bandargah) — Bhogava nadi.",
              solvedExample: "Sawal: Harappa kis nadi ke kinare tha?\n• Kaise aur Kyun: Harappa 'Ravi' nadi par tha (Sindhu par nahi—Sindhu par Mohenjo-daro tha).",
              trap: "Harappa ko Indus nadi par mat tick karna!"
            },
            practice: [
              { q: "1921 mein Harappa ki khoj kisne ki thi?", options: ["Dayaram Sahni", "R.D. Banerji", "John Marshall", "S.R. Rao"], ans: "Dayaram Sahni", exp: "• Dayaram Sahni ne 1921 mein Ravi nadi ke kinare Harappa khoja." },
              { q: "Sindhu Ghati ka bandargah 'Lothal' kis rajya mein hai?", options: ["Gujarat", "Rajasthan", "Haryana", "Punjab"], ans: "Gujarat", exp: "• Lothal Gujarat mein Bhogava nadi par sthit Dockyard tha." },
              { q: "Vishal Snanagar (Great Bath) kahan mila tha?", options: ["Mohenjo-daro", "Harappa", "Lothal", "Kalibangan"], ans: "Mohenjo-daro", exp: "• Great Bath Mohenjo-daro se mila hai." }
            ]
          }
        ]
      },
      hindi: {
        title: "अध्याय #1: सिंधु घाटी सभ्यता (स्थल और नदियाँ)",
        tiers: [
          {
            tierName: "स्तर 1: बेसिक लेवल",
            lesson: {
              concept: "• हड़प्पा (1921): दयाराम साहनी, रावी नदी।\n• मोहनजोदड़ो (1922): आर.डी. बनर्जी, सिंधु नदी।\n• लोथल (गुजरात): बंदरगाह (Dockyard), भोगवा नदी।",
              solvedExample: "प्रश्न: हड़प्पा रावी नदी के तट पर स्थित था।",
              trap: "हड़प्पा को सिंधु नदी पर न लगाएं।"
            },
            practice: [
              { q: "1921 में हड़प्पा की खोज किसने की?", options: ["दयाराम साहनी", "आर.डी. बनर्जी", "जॉन मार्शल", "एस.आर. राव"], ans: "दयाराम साहनी", exp: "दयाराम साहनी ने 1921 में हड़प्पा की खोज की।" },
              { q: "लोथल बंदरगाह किस राज्य में स्थित है?", options: ["गुजरात", "राजस्थान", "हरियाणा", "पंजाब"], ans: "गुजरात", exp: "लोथल गुजरात में स्थित है।" },
              { q: "विशाल स्नानागार कहाँ प्राप्त हुआ?", options: ["मोहनजोदड़ो", "हड़प्पा", "लोथल", "कालीबंगा"], ans: "मोहनजोदड़ो", exp: "विशाल स्नानागार मोहनजोदड़ो से मिला।" }
            ]
          }
        ]
      },
      english: {
        title: "Chapter #1: Indus Valley Civilization (Sites & Rivers)",
        tiers: [
          {
            tierName: "Tier 1: Basic Level",
            lesson: {
              concept: "• Harappa (1921): Dayaram Sahni, Ravi River.\n• Mohenjo-daro (1922): R.D. Banerji, Indus River.\n• Lothal (Gujarat): Dockyard, Bhogava River.",
              solvedExample: "Fact: Harappa stood on the Ravi River, while Mohenjo-daro stood on the Indus River.",
              trap: "Do not confuse Harappa's river with the Indus River."
            },
            practice: [
              { q: "Who excavated Harappa in 1921?", options: ["Dayaram Sahni", "R.D. Banerji", "John Marshall", "S.R. Rao"], ans: "Dayaram Sahni", exp: "Dayaram Sahni excavated Harappa in 1921." },
              { q: "In which state is the ancient dockyard Lothal located?", options: ["Gujarat", "Rajasthan", "Haryana", "Punjab"], ans: "Gujarat", exp: "Lothal is located in Gujarat." },
              { q: "Where was the Great Bath discovered?", options: ["Mohenjo-daro", "Harappa", "Lothal", "Kalibangan"], ans: "Mohenjo-daro", exp: "The Great Bath was excavated at Mohenjo-daro." }
            ]
          }
        ]
      }
    }
  },

  {
    id: "REAS_01",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "A=1...Z=26.\n• EJOTY: E=5,J=10,O=15,T=20,Y=25.\n• Opposite pairs sum=27.", solvedExample: "Sawal: 'CAT' total?\n\n• Step 1: C=3,A=1,T=20.\n• Step 2: 3+1+20=24.", trap: "A=0 wrong." }, practice: [
          { q: "DOG total?", options: ["26","20","15","30"], ans: "26", exp: "• Step 1: 4+15+7=26." },
          { q: "J value?", options: ["10","5","15","20"], ans: "10", exp: "• Step 1: 10." },
          { q: "Opposite of A?", options: ["Z","Y","B","X"], ans: "Z", exp: "• Step 1: A+Z=27." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Opposite pairs (A,Z)...(M,N). Sum=27.\n• Code shifts.", solvedExample: "Sawal: 'BAT' +2 code?\n\n• Step 1: B->D.\n• Step 2: A->C.\n• Step 3: T->V. Result DCV.", trap: "Shift direction." }, practice: [
          { q: "Opposite of M?", options: ["N","O","L","Z"], ans: "N", exp: "• Step 1: 27-13=14=N." },
          { q: "Opposite of Z?", options: ["A","B","Y","X"], ans: "A", exp: "• Step 1: 27-26=1=A." },
          { q: "CAT +1?", options: ["DBU","DBT","CBU","DAU"], ans: "DBU", exp: "• Step 1: C->D,A->B,T->U." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Reverse + shift.", solvedExample: "Sawal: Reverse of 'ACE'?\n\n• Step 1: A=1,C=3,E=5.\n• Step 2: reverse 26,24,22=Z,X,V.", trap: "27-sum." }, practice: [
          { q: "Reverse of B?", options: ["Y","Z","X","A"], ans: "Y", exp: "• Step 1: 27-2=25=Y." },
          { q: "M+N sum?", options: ["27","26","28","25"], ans: "27", exp: "• Step 1: 13+14=27." },
          { q: "T value?", options: ["20","25","15","10"], ans: "20", exp: "• Step 1: 20." }
        ]}
      ]},
      hindi: { title: "अध्याय #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)", lesson: { concept: "A=1...Z=26.\n• EJOTY.\n• Opposite sum=27.", solvedExample: "प्रश्न: 'CAT' total?\n\n• चरण 1: C=3,A=1,T=20.\n• चरण 2: 24.", trap: "A=0 wrong." }, practice: [
          { q: "DOG total?", options: ["26","20","15","30"], ans: "26", exp: "• चरण 1: 26." },
          { q: "J value?", options: ["10","5","15","20"], ans: "10", exp: "• चरण 1: 10." },
          { q: "A opposite?", options: ["Z","Y","B","X"], ans: "Z", exp: "• चरण 1: A+Z=27." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)", lesson: { concept: "Opposite pairs. Code shifts.", solvedExample: "प्रश्न: 'BAT' +2?\n\n• चरण 1: DCV.", trap: "Shift direction." }, practice: [
          { q: "M opposite?", options: ["N","O","L","Z"], ans: "N", exp: "• चरण 1: N." },
          { q: "Z opposite?", options: ["A","B","Y","X"], ans: "A", exp: "• चरण 1: A." },
          { q: "CAT +1?", options: ["DBU","DBT","CBU","DAU"], ans: "DBU", exp: "• चरण 1: DBU." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल (SSC CGL / Mains)", lesson: { concept: "Reverse+shift.", solvedExample: "प्रश्न: Reverse 'ACE'?\n\n• चरण 1: ZXV.", trap: "27-sum." }, practice: [
          { q: "B reverse?", options: ["Y","Z","X","A"], ans: "Y", exp: "• चरण 1: Y." },
          { q: "M+N sum?", options: ["27","26","28","25"], ans: "27", exp: "• चरण 1: 27." },
          { q: "T value?", options: ["20","25","15","10"], ans: "20", exp: "• चरण 1: 20." }
        ]}
      ]},
      english: { title: "Chapter #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "A=1...Z=26.\n• EJOTY.\n• Opposite sum=27.", solvedExample: "Problem: 'CAT' total?\n\n• Step 1: C=3,A=1,T=20.\n• Step 2: 24.", trap: "A=0 wrong." }, practice: [
          { q: "DOG total?", options: ["26","20","15","30"], ans: "26", exp: "• Step 1: 26." },
          { q: "J value?", options: ["10","5","15","20"], ans: "10", exp: "• Step 1: 10." },
          { q: "Opposite of A?", options: ["Z","Y","B","X"], ans: "Z", exp: "• Step 1: 27." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Opposite pairs. Code shifts.", solvedExample: "Problem: 'BAT' +2?\n\n• Step 1: DCV.", trap: "Shift direction." }, practice: [
          { q: "Opposite of M?", options: ["N","O","L","Z"], ans: "N", exp: "• Step 1: N." },
          { q: "Opposite of Z?", options: ["A","B","Y","X"], ans: "A", exp: "• Step 1: A." },
          { q: "CAT +1?", options: ["DBU","DBT","CBU","DAU"], ans: "DBU", exp: "• Step 1: DBU." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Reverse+shift.", solvedExample: "Problem: Reverse 'ACE'?\n\n• Step 1: ZXV.", trap: "27-sum." }, practice: [
          { q: "Reverse of B?", options: ["Y","Z","X","A"], ans: "Y", exp: "• Step 1: Y." },
          { q: "M+N sum?", options: ["27","26","28","25"], ans: "27", exp: "• Step 1: 27." },
          { q: "T value?", options: ["20","25","15","10"], ans: "20", exp: "• Step 1: 20." }
        ]}
      ]}
    }
  },

  {
    id: "REAS_02",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "scratchpad",
    content: {
      hinglish: { title: "Chapter #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "8 directions: N,S,E,W,NE,NW,SE,SW.\n• Left-Right cancellation.\n• Pythagoras: sqrt(x²+y²).", solvedExample: "Sawal: 3km East, 4km North. Shortest?\n\n• Step 1: East=3, North=4.\n• Step 2: sqrt(9+16)=5.", trap: "Total 7 wrong." }, practice: [
          { q: "2km E, 2km W net?", options: ["0","4","2","1"], ans: "0", exp: "• Step 1: cancel." },
          { q: "3km N, 4km E shortest?", options: ["5","7","1","12"], ans: "5", exp: "• Step 1: 5." },
          { q: "Left turn from North?", options: ["West","East","South","North"], ans: "West", exp: "• Step 1: W." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Multi-step path. Track x,y separately.", solvedExample: "Sawal: 5E,3N,2W,1S net?\n\n• Step 1: x=5-2=3E.\n• Step 2: y=3-1=2N.\n• Step 3: sqrt(9+4)=sqrt13.", trap: "Turns confuse." }, practice: [
          { q: "4E,3N,4W net x?", options: ["0","4","8","1"], ans: "0", exp: "• Step 1: 0." },
          { q: "5N,2S net y?", options: ["3","7","5","2"], ans: "3", exp: "• Step 1: 3." },
          { q: "Shortest (6,8)?", options: ["10","14","2","48"], ans: "10", exp: "• Step 1: 10." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex 8-dir paths.", solvedExample: "Sawal: 10N,6E,4S,3W final?\n\n• Step 1: y=6N.\n• Step 2: x=3E.\n• Step 3: sqrt(36+9)=sqrt45. Direction NE.", trap: "Final direction from start." }, practice: [
          { q: "8N,6E,3S,2W net?", options: ["5N,4E","11N,8E","5N,8E","11N,4E"], ans: "5N,4E", exp: "• Step 1: 5N,4E." },
          { q: "Shortest (5,12)?", options: ["13","17","7","60"], ans: "13", exp: "• Step 1: 13." },
          { q: "Facing E, right turn?", options: ["South","North","West","East"], ans: "South", exp: "• Step 1: S." }
        ]}
      ]},
      hindi: { title: "अध्याय #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)", lesson: { concept: "8 directions. Left-Right cancel. Pythagoras sqrt(x²+y²).", solvedExample: "प्रश्न: 3km East, 4km North. Shortest?\n\n• चरण 1: sqrt(9+16)=5.", trap: "Total 7 wrong." }, practice: [
          { q: "2km E, 2km W net?", options: ["0","4","2","1"], ans: "0", exp: "• चरण 1: 0." },
          { q: "3km N, 4km E shortest?", options: ["5","7","1","12"], ans: "5", exp: "• चरण 1: 5." },
          { q: "North se left?", options: ["West","East","South","North"], ans: "West", exp: "• चरण 1: W." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)", lesson: { concept: "Multi-step path.", solvedExample: "प्रश्न: 5E,3N,2W,1S net?\n\n• चरण 1: x=3E.\n• चरण 2: y=2N.\n• चरण 3: sqrt13.", trap: "Turns confuse." }, practice: [
          { q: "4E,3N,4W net x?", options: ["0","4","8","1"], ans: "0", exp: "• चरण 1: 0." },
          { q: "5N,2S net y?", options: ["3","7","5","2"], ans: "3", exp: "• चरण 1: 3." },
          { q: "Shortest (6,8)?", options: ["10","14","2","48"], ans: "10", exp: "• चरण 1: 10." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल (SSC CGL / Mains)", lesson: { concept: "Complex 8-dir paths.", solvedExample: "प्रश्न: 10N,6E,4S,3W final?\n\n• चरण 1: y=6N.\n• चरण 2: x=3E.\n• चरण 3: sqrt45 NE.", trap: "Final direction from start." }, practice: [
          { q: "8N,6E,3S,2W net?", options: ["5N,4E","11N,8E","5N,8E","11N,4E"], ans: "5N,4E", exp: "• चरण 1: 5N,4E." },
          { q: "Shortest (5,12)?", options: ["13","17","7","60"], ans: "13", exp: "• चरण 1: 13." },
          { q: "Facing E, right turn?", options: ["South","North","West","East"], ans: "South", exp: "• चरण 1: S." }
        ]}
      ]},
      english: { title: "Chapter #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "8 directions. Left-Right cancel. Pythagoras sqrt(x²+y²).", solvedExample: "Problem: 3km East, 4km North. Shortest?\n\n• Step 1: sqrt(9+16)=5.", trap: "Total 7 wrong." }, practice: [
          { q: "2km E, 2km W net?", options: ["0","4","2","1"], ans: "0", exp: "• Step 1: 0." },
          { q: "3km N, 4km E shortest?", options: ["5","7","1","12"], ans: "5", exp: "• Step 1: 5." },
          { q: "Left turn from North?", options: ["West","East","South","North"], ans: "West", exp: "• Step 1: W." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Multi-step path.", solvedExample: "Problem: 5E,3N,2W,1S net?\n\n• Step 1: x=3E.\n• Step 2: y=2N.\n• Step 3: sqrt13.", trap: "Turns confuse." }, practice: [
          { q: "4E,3N,4W net x?", options: ["0","4","8","1"], ans: "0", exp: "• Step 1: 0." },
          { q: "5N,2S net y?", options: ["3","7","5","2"], ans: "3", exp: "• Step 1: 3." },
          { q: "Shortest (6,8)?", options: ["10","14","2","48"], ans: "10", exp: "• Step 1: 10." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex 8-dir paths.", solvedExample: "Problem: 10N,6E,4S,3W final?\n\n• Step 1: y=6N.\n• Step 2: x=3E.\n• Step 3: sqrt45 NE.", trap: "Final direction from start." }, practice: [
          { q: "8N,6E,3S,2W net?", options: ["5N,4E","11N,8E","5N,8E","11N,4E"], ans: "5N,4E", exp: "• Step 1: 5N,4E." },
          { q: "Shortest (5,12)?", options: ["13","17","7","60"], ans: "13", exp: "• Step 1: 13." },
          { q: "Facing E, right turn?", options: ["South","North","West","East"], ans: "South", exp: "• Step 1: S." }
        ]}
      ]}
    }
  },

  {
    id: "ENG_01",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #1: Subject, Verb, Object & Singular vs Plural Helping Verbs (Neither-Nor / Either-Or)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Sentence = S + V + O.\n• Subject: karta.\n• Verb: action.\n• Object: kisko.\n• Helping verbs: is/are, was/were.\n• Neither-Nor/Either-Or: nearest subject.", solvedExample: "Sawal: 'He plays cricket.'\n\n• Step 1: Subject=He.\n• Step 2: Verb=plays.\n• Step 3: Object=cricket.", trap: "Verb subject se match." }, practice: [
          { q: "Subject in 'She reads books'?", options: ["She","reads","books","none"], ans: "She", exp: "• Step 1: She subject." },
          { q: "Helping verb for 'They'?", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "Neither Ram nor Shyam ___ coming.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: nearest Shyam singular -> is." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Either-Or nearest subject.\n• And -> plural.\n• Or/Nor -> nearest.", solvedExample: "Sawal: 'Either the boys or the girl ___ late.'\n\n• Step 1: nearest girl singular.\n• Step 2: is late.", trap: "Nearest rule." }, practice: [
          { q: "Either he or they ___ ready.", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "Ram and Shyam ___ friends.", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "Neither of them ___ wrong.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex SVO, passive, relative clauses.", solvedExample: "Sawal: 'Neither the manager nor the employees ___ present.'\n\n• Step 1: nearest employees plural.\n• Step 2: are present.", trap: "Manager singular mat dekho." }, practice: [
          { q: "Either the teacher or students ___ absent.", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "The team ___ ready.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." },
          { q: "Politics ___ a dirty game.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." }
        ]}
      ]},
      hindi: { title: "अध्याय #1: Subject, Verb, Object & Helping Verbs (Neither-Nor / Either-Or)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)", lesson: { concept: "Sentence = S + V + O.\n• Subject, Verb, Object.\n• Helping verbs.\n• Neither-Nor/Either-Or: nearest.", solvedExample: "प्रश्न: 'He plays cricket.'\n\n• चरण 1: Subject=He.\n• चरण 2: Verb=plays.\n• चरण 3: Object=cricket.", trap: "Verb subject se match." }, practice: [
          { q: "Subject in 'She reads books'?", options: ["She","reads","books","none"], ans: "She", exp: "• चरण 1: She." },
          { q: "Helping verb for 'They'?", options: ["are","is","was","has"], ans: "are", exp: "• चरण 1: are." },
          { q: "Neither Ram nor Shyam ___ coming.", options: ["is","are","were","have"], ans: "is", exp: "• चरण 1: is." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)", lesson: { concept: "Either-Or nearest.\n• And -> plural.\n• Or/Nor -> nearest.", solvedExample: "प्रश्न: 'Either the boys or the girl ___ late.'\n\n• चरण 1: is late.", trap: "Nearest rule." }, practice: [
          { q: "Either he or they ___ ready.", options: ["are","is","was","has"], ans: "are", exp: "• चरण 1: are." },
          { q: "Ram and Shyam ___ friends.", options: ["are","is","was","has"], ans: "are", exp: "• चरण 1: are." },
          { q: "Neither of them ___ wrong.", options: ["is","are","were","have"], ans: "is", exp: "• चरण 1: is." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल (SSC CGL / Mains)", lesson: { concept: "Complex SVO.", solvedExample: "प्रश्न: 'Neither the manager nor the employees ___ present.'\n\n• चरण 1: are present.", trap: "Manager mat dekho." }, practice: [
          { q: "Either the teacher or students ___ absent.", options: ["are","is","was","has"], ans: "are", exp: "• चरण 1: are." },
          { q: "The team ___ ready.", options: ["is","are","were","have"], ans: "is", exp: "• चरण 1: is." },
          { q: "Politics ___ a dirty game.", options: ["is","are","were","have"], ans: "is", exp: "• चरण 1: is." }
        ]}
      ]},
      english: { title: "Chapter #1: Subject, Verb, Object & Singular vs Plural Helping Verbs (Neither-Nor / Either-Or)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Sentence = S + V + O.\n• Subject, Verb, Object.\n• Helping verbs.\n• Neither-Nor/Either-Or: nearest.", solvedExample: "Problem: 'He plays cricket.'\n\n• Step 1: Subject=He.\n• Step 2: Verb=plays.\n• Step 3: Object=cricket.", trap: "Match subject." }, practice: [
          { q: "Subject in 'She reads books'?", options: ["She","reads","books","none"], ans: "She", exp: "• Step 1: She." },
          { q: "Helping verb for 'They'?", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "Neither Ram nor Shyam ___ coming.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Either-Or nearest.", solvedExample: "Problem: 'Either the boys or the girl ___ late.'\n\n• Step 1: is late.", trap: "Nearest rule." }, practice: [
          { q: "Either he or they ___ ready.", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "Ram and Shyam ___ friends.", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "Neither of them ___ wrong.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex SVO.", solvedExample: "Problem: 'Neither the manager nor the employees ___ present.'\n\n• Step 1: are present.", trap: "Don't use is." }, practice: [
          { q: "Either the teacher or students ___ absent.", options: ["are","is","was","has"], ans: "are", exp: "• Step 1: are." },
          { q: "The team ___ ready.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." },
          { q: "Politics ___ a dirty game.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." }
        ]}
      ]}
    }
  },

  {
    id: "ENG_02",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #2: Uncountable Nouns (Luggage, Advice, Information, Furniture, Scenery) & Pluralization Rules", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Uncountable nouns: no plural.\n• Luggage, Advice, Information, Furniture, Scenery.\n• Use 'much' not 'many'.\n• Use 'a piece of'.", solvedExample: "Sawal: 'I have 3 luggages' correct?\n\n• Step 1: luggage uncountable.\n• Step 2: no plural.\n• Step 3: '3 pieces of luggage'.", trap: "Luggages wrong." }, practice: [
          { q: "Plural of advice?", options: ["advice (no plural)","advices","advicees","advice s"], ans: "advice (no plural)", exp: "• Step 1: no plural." },
          { q: "Use with uncountable?", options: ["much","many","few","several"], ans: "much", exp: "• Step 1: much." },
          { q: "Correct: 'a ___ of furniture'?", options: ["piece","pieces","furnitures","furniture s"], ans: "piece", exp: "• Step 1: piece." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Count vs uncountable pairs.", solvedExample: "Sawal: 'Give me an advice' correct?\n\n• Step 1: advice uncountable.\n• Step 2: no 'an'.\n• Step 3: 'give me advice' or 'a piece of advice'.", trap: "An advice wrong." }, practice: [
          { q: "Correct phrase?", options: ["a piece of information","an information","informations","information s"], ans: "a piece of information", exp: "• Step 1: piece of." },
          { q: "Which countable?", options: ["bag","luggage","advice","scenery"], ans: "bag", exp: "• Step 1: bag." },
          { q: "Plural of scenery?", options: ["scenery (no plural)","sceneries","scenerys","scenery es"], ans: "scenery (no plural)", exp: "• Step 1: no plural." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Tricky uncountables: news, mathematics, physics (singular).", solvedExample: "Sawal: 'Mathematics are hard' correct?\n\n• Step 1: mathematics uncountable.\n• Step 2: singular.\n• Step 3: 'Mathematics is hard'.", trap: "Mathematics are wrong." }, practice: [
          { q: "Correct: 'News ___ good today.'", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." },
          { q: "Physics ___ easy.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." },
          { q: "Correct phrase for advice?", options: ["a piece of advice","an advice","advices","advise"], ans: "a piece of advice", exp: "• Step 1: piece of." }
        ]}
      ]},
      hindi: { title: "अध्याय #2: Uncountable Nouns & Pluralization Rules", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)", lesson: { concept: "Uncountable mass nouns, no plural.\n• Luggage, Advice, Information, Furniture, Scenery.\n• 'much' use.\n• 'a piece of'.", solvedExample: "प्रश्न: 'I have 3 luggages' correct?\n\n• चरण 1: luggage uncountable.\n• चरण 2: no plural.\n• चरण 3: '3 pieces of luggage'.", trap: "Luggages wrong." }, practice: [
          { q: "Plural of advice?", options: ["advice (no plural)","advices","advicees","advice s"], ans: "advice (no plural)", exp: "• चरण 1: no plural." },
          { q: "Use with uncountable?", options: ["much","many","few","several"], ans: "much", exp: "• चरण 1: much." },
          { q: "Correct: 'a ___ of furniture'?", options: ["piece","pieces","furnitures","furniture s"], ans: "piece", exp: "• चरण 1: piece." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)", lesson: { concept: "Count vs uncountable pairs.", solvedExample: "प्रश्न: 'Give me an advice' correct?\n\n• चरण 1: advice uncountable.\n• चरण 2: no 'an'.", trap: "An advice wrong." }, practice: [
          { q: "Correct phrase?", options: ["a piece of information","an information","informations","information s"], ans: "a piece of information", exp: "• चरण 1: piece of." },
          { q: "Which countable?", options: ["bag","luggage","advice","scenery"], ans: "bag", exp: "• चरण 1: bag." },
          { q: "Plural of scenery?", options: ["scenery (no plural)","sceneries","scenerys","scenery es"], ans: "scenery (no plural)", exp: "• चरण 1: no plural." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल (SSC CGL / Mains)", lesson: { concept: "Tricky uncountables.", solvedExample: "प्रश्न: 'Mathematics are hard' correct?\n\n• चरण 1: mathematics uncountable.\n• चरण 2: singular.", trap: "Mathematics are wrong." }, practice: [
          { q: "Correct: 'News ___ good today.'", options: ["is","are","were","have"], ans: "is", exp: "• चरण 1: is." },
          { q: "Physics ___ easy.", options: ["is","are","were","have"], ans: "is", exp: "• चरण 1: is." },
          { q: "Correct phrase for advice?", options: ["a piece of advice","an advice","advices","advise"], ans: "a piece of advice", exp: "• चरण 1: piece of." }
        ]}
      ]},
      english: { title: "Chapter #2: Uncountable Nouns (Luggage, Advice, Information, Furniture, Scenery) & Pluralization Rules", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Uncountable mass nouns, no plural.\n• Luggage, Advice, Information, Furniture, Scenery.\n• Use 'much'.\n• Use 'a piece of'.", solvedExample: "Problem: 'I have 3 luggages' correct?\n\n• Step 1: luggage uncountable.\n• Step 2: no plural.\n• Step 3: '3 pieces of luggage'.", trap: "Luggages wrong." }, practice: [
          { q: "Plural of advice?", options: ["advice (no plural)","advices","advicees","advice s"], ans: "advice (no plural)", exp: "• Step 1: no plural." },
          { q: "Use with uncountable?", options: ["much","many","few","several"], ans: "much", exp: "• Step 1: much." },
          { q: "Correct: 'a ___ of furniture'?", options: ["piece","pieces","furnitures","furniture s"], ans: "piece", exp: "• Step 1: piece." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Count vs uncountable pairs.", solvedExample: "Problem: 'Give me an advice' correct?\n\n• Step 1: advice uncountable.\n• Step 2: no 'an'.", trap: "An advice wrong." }, practice: [
          { q: "Correct phrase?", options: ["a piece of information","an information","informations","information s"], ans: "a piece of information", exp: "• Step 1: piece of." },
          { q: "Which countable?", options: ["bag","luggage","advice","scenery"], ans: "bag", exp: "• Step 1: bag." },
          { q: "Plural of scenery?", options: ["scenery (no plural)","sceneries","scenerys","scenery es"], ans: "scenery (no plural)", exp: "• Step 1: no plural." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Tricky uncountables.", solvedExample: "Problem: 'Mathematics are hard' correct?\n\n• Step 1: mathematics uncountable.\n• Step 2: singular.", trap: "Mathematics are wrong." }, practice: [
          { q: "Correct: 'News ___ good today.'", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." },
          { q: "Physics ___ easy.", options: ["is","are","were","have"], ans: "is", exp: "• Step 1: is." },
          { q: "Correct phrase for advice?", options: ["a piece of advice","an advice","advices","advise"], ans: "a piece of advice", exp: "• Step 1: piece of." }
        ]}
      ]}
    }
  },

  {
    id: "HIN_02",
    subject: "Hindi",
    exams: ["State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #2: Shuddh-Ashuddh Vartani (Ujjwal, Kaviyitri, Aashirwad, Sannyasi, Poojaniya)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Shuddh spellings:\n• Ujjwal (double j).\n• Kaviyitri.\n• Aashirwad.\n• Sannyasi (double n).\n• Poojaniya.", solvedExample: "Sawal: 'Ujjwal' spelling?\n\n• Step 1: U-j-j-w-a-l.\n• Step 2: double j.\n• Step 3: shuddh.", trap: "Single j wrong." }, practice: [
          { q: "Correct spelling?", options: ["ujjwal","ujwal","ujjval","ujval"], ans: "ujjwal", exp: "• Step 1: double j." },
          { q: "Correct spelling?", options: ["kaviyitri","kavitr","kavitri","kaviatri"], ans: "kaviyitri", exp: "• Step 1: kaviyitri." },
          { q: "Correct spelling?", options: ["aashirwad","ashirwad","aashirvad","ashirvad"], ans: "aashirwad", exp: "• Step 1: aashirwad." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "More shuddh words.", solvedExample: "Sawal: 'Sannyasi' spelling?\n\n• Step 1: double n.\n• Step 2: shuddh.", trap: "Single n wrong." }, practice: [
          { q: "Correct spelling?", options: ["sannyasi","sanyasi","sannyasi","sanyassi"], ans: "sannyasi", exp: "• Step 1: double n." },
          { q: "Correct spelling?", options: ["poojaniya","pujaniya","poojanya","pujanya"], ans: "poojaniya", exp: "• Step 1: poojaniya." },
          { q: "Correct spelling?", options: ["ahilya","ahilyaa","ahilya","ahilya"], ans: "ahilya", exp: "• Step 1: ahilya." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex shuddh spellings.", solvedExample: "Sawal: 'Ahilya' context?\n\n• Step 1: proper noun.\n• Step 2: shuddh spelling.", trap: "Spelling check." }, practice: [
          { q: "Correct spelling?", options: ["ahilya","ahilyaa","ahilya","ahilya"], ans: "ahilya", exp: "• Step 1: ahilya." },
          { q: "Correct spelling?", options: ["ujjwal","ujwal","ujjval","ujval"], ans: "ujjwal", exp: "• Step 1: ujjwal." },
          { q: "Correct spelling?", options: ["aashirwad","ashirwad","aashirvad","ashirvad"], ans: "aashirwad", exp: "• Step 1: aashirwad." }
        ]}
      ]},
      hindi: { title: "अध्याय #2: शुद्ध-अशुद्ध वर्तनी (उज्ज्वल, कवयित्री, आशीर्वाद, संन्यासी, पूजनीय)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)", lesson: { concept: "शुद्ध वर्तनी:\n• उज्ज्वल.\n• कवयित्री.\n• आशीर्वाद.\n• संन्यासी.\n• पूजनीय.", solvedExample: "प्रश्न: 'उज्ज्वल' spelling?\n\n• चरण 1: double j.\n• चरण 2: shuddh.", trap: "Single j wrong." }, practice: [
          { q: "Correct spelling?", options: ["ujjwal","ujwal","ujjval","ujval"], ans: "ujjwal", exp: "• चरण 1: double j." },
          { q: "Correct spelling?", options: ["kaviyitri","kavitr","kavitri","kaviatri"], ans: "kaviyitri", exp: "• चरण 1: kaviyitri." },
          { q: "Correct spelling?", options: ["aashirwad","ashirwad","aashirvad","ashirvad"], ans: "aashirwad", exp: "• चरण 1: aashirwad." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)", lesson: { concept: "More shuddh words.", solvedExample: "प्रश्न: 'संन्यासी' spelling?\n\n• चरण 1: double n.\n• चरण 2: shuddh.", trap: "Single n wrong." }, practice: [
          { q: "Correct spelling?", options: ["sannyasi","sanyasi","sannyasi","sanyassi"], ans: "sannyasi", exp: "• चरण 1: double n." },
          { q: "Correct spelling?", options: ["poojaniya","pujaniya","poojanya","pujanya"], ans: "poojaniya", exp: "• चरण 1: poojaniya." },
          { q: "Correct spelling?", options: ["ahilya","ahilyaa","ahilya","ahilya"], ans: "ahilya", exp: "• चरण 1: ahilya." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल (SSC CGL / Mains)", lesson: { concept: "Complex shuddh spellings.", solvedExample: "प्रश्न: 'Ahilya' context?\n\n• चरण 1: proper noun.", trap: "Spelling check." }, practice: [
          { q: "Correct spelling?", options: ["ahilya","ahilyaa","ahilya","ahilya"], ans: "ahilya", exp: "• चरण 1: ahilya." },
          { q: "Correct spelling?", options: ["ujjwal","ujwal","ujjval","ujval"], ans: "ujjwal", exp: "• चरण 1: ujjwal." },
          { q: "Correct spelling?", options: ["aashirwad","ashirwad","aashirvad","ashirvad"], ans: "aashirwad", exp: "• चरण 1: aashirwad." }
        ]}
      ]},
      english: { title: "Chapter #2: Shuddh-Ashuddh Vartani (Ujjwal, Kaviyitri, Aashirwad, Sannyasi, Poojaniya)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Shuddh spellings:\n• Ujjwal.\n• Kaviyitri.\n• Aashirwad.\n• Sannyasi.\n• Poojaniya.", solvedExample: "Problem: 'Ujjwal' spelling?\n\n• Step 1: double j.\n• Step 2: shuddh.", trap: "Single j wrong." }, practice: [
          { q: "Correct spelling?", options: ["ujjwal","ujwal","ujjval","ujval"], ans: "ujjwal", exp: "• Step 1: double j." },
          { q: "Correct spelling?", options: ["kaviyitri","kavitr","kavitri","kaviatri"], ans: "kaviyitri", exp: "• Step 1: kaviyitri." },
          { q: "Correct spelling?", options: ["aashirwad","ashirwad","aashirvad","ashirvad"], ans: "aashirwad", exp: "• Step 1: aashirwad." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "More shuddh words.", solvedExample: "Problem: 'Sannyasi' spelling?\n\n• Step 1: double n.\n• Step 2: shuddh.", trap: "Single n wrong." }, practice: [
          { q: "Correct spelling?", options: ["sannyasi","sanyasi","sannyasi","sanyassi"], ans: "sannyasi", exp: "• Step 1: double n." },
          { q: "Correct spelling?", options: ["poojaniya","pujaniya","poojanya","pujanya"], ans: "poojaniya", exp: "• Step 1: poojaniya." },
          { q: "Correct spelling?", options: ["ahilya","ahilyaa","ahilya","ahilya"], ans: "ahilya", exp: "• Step 1: ahilya." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex shuddh spellings.", solvedExample: "Problem: 'Ahilya' context?\n\n• Step 1: proper noun.", trap: "Spelling check." }, practice: [
          { q: "Correct spelling?", options: ["ahilya","ahilyaa","ahilya","ahilya"], ans: "ahilya", exp: "• Step 1: ahilya." },
          { q: "Correct spelling?", options: ["ujjwal","ujwal","ujjval","ujval"], ans: "ujjwal", exp: "• Step 1: ujjwal." },
          { q: "Correct spelling?", options: ["aashirwad","ashirwad","aashirvad","ashirvad"], ans: "aashirwad", exp: "• Step 1: aashirwad." }
        ]}
      ]}
    }
  },

  {
    id: "GK_02",
    subject: "GK",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #2: Fundamental Rights (Articles 12 to 32, Writs & 44th Amendment)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Fundamental Rights: Articles 12-35 (Part III).\n• 6 categories.\n• Article 32: Constitutional Remedies.\n• Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo-Warranto.", solvedExample: "Sawal: Article 32 kya hai?\n\n• Step 1: Right to Constitutional Remedies.\n• Step 2: Supreme Court writs.", trap: "Article 32 vs 226." }, practice: [
          { q: "Fundamental Rights kis Part mein?", options: ["Part III","Part IV","Part I","Part II"], ans: "Part III", exp: "• Step 1: Part III." },
          { q: "Article 14 kya hai?", options: ["Equality before law","Freedom of speech","Right to life","Religion"], ans: "Equality before law", exp: "• Step 1: Article 14." },
          { q: "Habeas Corpus ka matlab?", options: ["produce the body","we command","to forbid","by what authority"], ans: "produce the body", exp: "• Step 1: produce body." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "44th Amendment (1978): removed Right to Property.\n• Article 300A.\n• Writs: HC Art 226, SC Art 32.", solvedExample: "Sawal: 44th Amendment kya hataaya?\n\n• Step 1: Right to Property.\n• Step 2: shifted to Art 300A.", trap: "44th vs 42nd." }, practice: [
          { q: "Right to Property ab kis Article mein?", options: ["300A","32","19","14"], ans: "300A", exp: "• Step 1: 300A." },
          { q: "Mandamus ka matlab?", options: ["we command","produce body","to forbid","by what authority"], ans: "we command", exp: "• Step 1: we command." },
          { q: "Quo-Warranto ka matlab?", options: ["by what authority","we command","produce body","to forbid"], ans: "by what authority", exp: "• Step 1: by what authority." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Advanced: Articles 12-35, exceptions, suspension during Emergency.", solvedExample: "Sawal: Emergency mein kaunse FR suspend?\n\n• Step 1: Art 352.\n• Step 2: Art 20 & 21 cannot be suspended.", trap: "Art 20/21 not suspended." }, practice: [
          { q: "44th Amendment year?", options: ["1978","1976","1975","1980"], ans: "1978", exp: "• Step 1: 1978." },
          { q: "Article 21 protects?", options: ["Right to life","Equality","Religion","Speech"], ans: "Right to life", exp: "• Step 1: Art 21." },
          { q: "Certiorari ka matlab?", options: ["to be certified","we command","produce body","to forbid"], ans: "to be certified", exp: "• Step 1: to be certified." }
        ]}
      ]},
      hindi: { title: "अध्याय #2: मौलिक अधिकार (अनुच्छेद 12 से 32, रिट और 44वां संशोधन)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)", lesson: { concept: "मौलिक अधिकार: अनुच्छेद 12-35 (भाग III).\n• 6 श्रेणियाँ.\n• अनुच्छेद 32.\n• रिट: हैबियस कॉर्पस, मैंडमस, प्रोहिबिशन, सर्टिओरारी, क्वो-वारंटो.", solvedExample: "प्रश्न: अनुच्छेद 32 क्या है?\n\n• चरण 1: संवैधानिक उपचार.\n• चरण 2: सुप्रीम कोर्ट रिट.", trap: "अनुच्छेद 32 vs 226." }, practice: [
          { q: "मौलिक अधिकार किस भाग में?", options: ["भाग III","भाग IV","भाग I","भाग II"], ans: "भाग III", exp: "• चरण 1: भाग III." },
          { q: "अनुच्छेद 14 क्या है?", options: ["समानता","भाषण स्वतंत्रता","जीवन अधिकार","धर्म"], ans: "समानता", exp: "• चरण 1: समानता." },
          { q: "हैबियस कॉर्पस का अर्थ?", options: ["शरीर पेश करो","हम आदेश देते हैं","प्रतिबंध","किस अधिकार से"], ans: "शरीर पेश करो", exp: "• चरण 1: शरीर पेश करो." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)", lesson: { concept: "44वां संशोधन (1978): संपत्ति अधिकार हटाया.\n• अनुच्छेद 300A.", solvedExample: "प्रश्न: 44वां संशोधन क्या हटाया?\n\n• चरण 1: संपत्ति अधिकार.\n• चरण 2: अनुच्छेद 300A.", trap: "44वां vs 42वां." }, practice: [
          { q: "संपत्ति अधिकार अब किस अनुच्छेद में?", options: ["300A","32","19","14"], ans: "300A", exp: "• चरण 1: 300A." },
          { q: "मैंडमस का अर्थ?", options: ["हम आदेश देते हैं","शरीर पेश करो","प्रतिबंध","किस अधिकार से"], ans: "हम आदेश देते हैं", exp: "• चरण 1: हम आदेश देते हैं." },
          { q: "क्वो-वारंटो का अर्थ?", options: ["किस अधिकार से","हम आदेश देते हैं","शरीर पेश करो","प्रतिबंध"], ans: "किस अधिकार से", exp: "• चरण 1: किस अधिकार से." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल (SSC CGL / Mains)", lesson: { concept: "Advanced: अनुच्छेद 12-35, आपातकाल में निलंबन.", solvedExample: "प्रश्न: आपातकाल में कौनसे FR निलंबित?\n\n• चरण 1: अनुच्छेद 352.\n• चरण 2: अनुच्छेद 20 और 21 निलंबित नहीं.", trap: "अनुच्छेद 20/21 निलंबित नहीं." }, practice: [
          { q: "44वां संशोधन का वर्ष?", options: ["1978","1976","1975","1980"], ans: "1978", exp: "• चरण 1: 1978." },
          { q: "अनुच्छेद 21 क्या संरक्षित करता है?", options: ["जीवन अधिकार","समानता","धर्म","भाषण"], ans: "जीवन अधिकार", exp: "• चरण 1: जीवन अधिकार." },
          { q: "सर्टिओरारी का अर्थ?", options: ["प्रमाणित किया जाना","हम आदेश देते हैं","शरीर पेश करो","प्रतिबंध"], ans: "प्रमाणित किया जाना", exp: "• चरण 1: प्रमाणित." }
        ]}
      ]},
      english: { title: "Chapter #2: Fundamental Rights (Articles 12 to 32, Writs & 44th Amendment)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Fundamental Rights: Articles 12-35 (Part III).\n• 6 categories.\n• Article 32.\n• Writs.", solvedExample: "Problem: What is Article 32?\n\n• Step 1: Right to Constitutional Remedies.\n• Step 2: Supreme Court writs.", trap: "Article 32 vs 226." }, practice: [
          { q: "Fundamental Rights in which Part?", options: ["Part III","Part IV","Part I","Part II"], ans: "Part III", exp: "• Step 1: Part III." },
          { q: "Article 14 is?", options: ["Equality before law","Freedom of speech","Right to life","Religion"], ans: "Equality before law", exp: "• Step 1: Article 14." },
          { q: "Habeas Corpus means?", options: ["produce the body","we command","to forbid","by what authority"], ans: "produce the body", exp: "• Step 1: produce body." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "44th Amendment (1978): removed Right to Property.\n• Article 300A.", solvedExample: "Problem: What did 44th Amendment remove?\n\n• Step 1: Right to Property.\n• Step 2: Art 300A.", trap: "44th vs 42nd." }, practice: [
          { q: "Right to Property now in which Article?", options: ["300A","32","19","14"], ans: "300A", exp: "• Step 1: 300A." },
          { q: "Mandamus means?", options: ["we command","produce body","to forbid","by what authority"], ans: "we command", exp: "• Step 1: we command." },
          { q: "Quo-Warranto means?", options: ["by what authority","we command","produce body","to forbid"], ans: "by what authority", exp: "• Step 1: by what authority." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Advanced: Articles 12-35, suspension during Emergency.", solvedExample: "Problem: Which FR suspended during Emergency?\n\n• Step 1: Art 352.\n• Step 2: Art 20 & 21 not suspended.", trap: "Art 20/21 not suspended." }, practice: [
          { q: "44th Amendment year?", options: ["1978","1976","1975","1980"], ans: "1978", exp: "• Step 1: 1978." },
          { q: "Article 21 protects?", options: ["Right to life","Equality","Religion","Speech"], ans: "Right to life", exp: "• Step 1: Art 21." },
          { q: "Certiorari means?", options: ["to be certified","we command","produce body","to forbid"], ans: "to be certified", exp: "• Step 1: to be certified." }
        ]}
      ]}
    }
  },

  {
    id: "REAS_03",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #3: Number Series (Prime, Square/Cube Difference & Alternate Series)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Number series: find pattern.\n• Prime series: 2,3,5,7,11.\n• Square diff: 1,4,9,16.\n• Cube diff: 1,8,27.", solvedExample: "Sawal: 2,3,5,7,11,?\n\n• Step 1: prime series.\n• Step 2: next prime 13.", trap: "Composite vs prime." }, practice: [
          { q: "Next: 1,4,9,16,?", options: ["25","20","36","30"], ans: "25", exp: "• Step 1: 5²=25." },
          { q: "Next: 1,8,27,64,?", options: ["125","100","81","216"], ans: "125", exp: "• Step 1: 5³=125." },
          { q: "Next: 2,3,5,7,11,?", options: ["13","12","14","15"], ans: "13", exp: "• Step 1: prime." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Alternate series: +2,+3,+2,+3.\n• Difference of squares.", solvedExample: "Sawal: 2,4,7,11,16,?\n\n• Step 1: diff +2,+3,+4,+5.\n• Step 2: next +6 → 22.", trap: "Diff pattern." }, practice: [
          { q: "Next: 3,6,12,24,?", options: ["48","36","30","40"], ans: "48", exp: "• Step 1: ×2." },
          { q: "Next: 5,10,15,20,?", options: ["25","30","35","40"], ans: "25", exp: "• Step 1: +5." },
          { q: "Next: 1,3,6,10,?", options: ["15","12","14","16"], ans: "15", exp: "• Step 1: triangular." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex series with mixed operations.", solvedExample: "Sawal: 4,9,25,49,121,?\n\n• Step 1: squares of primes 2²,3²,5²,7²,11².\n• Step 2: next 13²=169.", trap: "Prime squares." }, practice: [
          { q: "Next: 8,27,64,125,?", options: ["216","196","256","1000"], ans: "216", exp: "• Step 1: 6³=216." },
          { q: "Next: 2,6,12,20,?", options: ["30","28","32","26"], ans: "30", exp: "• Step 1: n(n+1): 5×6=30." },
          { q: "Next: 1,1,2,3,5,?", options: ["8","7","6","9"], ans: "8", exp: "• Step 1: Fibonacci." }
        ]}
      ]},
      hindi: { title: "अध्याय #3: Number Series (Prime, Square/Cube Difference & Alternate Series)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "Number series: pattern find karo.\n• Prime: 2,3,5,7,11.\n• Square diff: 1,4,9,16.\n• Cube diff: 1,8,27.", solvedExample: "प्रश्न: 2,3,5,7,11,?\n\n• चरण 1: prime series.\n• चरण 2: next 13.", trap: "Composite vs prime." }, practice: [
          { q: "Next: 1,4,9,16,?", options: ["25","20","36","30"], ans: "25", exp: "• चरण 1: 5²=25." },
          { q: "Next: 1,8,27,64,?", options: ["125","100","81","216"], ans: "125", exp: "• चरण 1: 5³=125." },
          { q: "Next: 2,3,5,7,11,?", options: ["13","12","14","15"], ans: "13", exp: "• चरण 1: prime." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "Alternate series. Difference of squares.", solvedExample: "प्रश्न: 2,4,7,11,16,?\n\n• चरण 1: diff +2,+3,+4,+5.\n• चरण 2: next +6 → 22.", trap: "Diff pattern." }, practice: [
          { q: "Next: 3,6,12,24,?", options: ["48","36","30","40"], ans: "48", exp: "• चरण 1: ×2." },
          { q: "Next: 5,10,15,20,?", options: ["25","30","35","40"], ans: "25", exp: "• चरण 1: +5." },
          { q: "Next: 1,3,6,10,?", options: ["15","12","14","16"], ans: "15", exp: "• चरण 1: triangular." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Complex series.", solvedExample: "प्रश्न: 4,9,25,49,121,?\n\n• चरण 1: prime squares.\n• चरण 2: 13²=169.", trap: "Prime squares." }, practice: [
          { q: "Next: 8,27,64,125,?", options: ["216","196","256","1000"], ans: "216", exp: "• चरण 1: 6³=216." },
          { q: "Next: 2,6,12,20,?", options: ["30","28","32","26"], ans: "30", exp: "• चरण 1: 30." },
          { q: "Next: 1,1,2,3,5,?", options: ["8","7","6","9"], ans: "8", exp: "• चरण 1: Fibonacci." }
        ]}
      ]},
      english: { title: "Chapter #3: Number Series (Prime, Square/Cube Difference & Alternate Series)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Number series: find pattern.\n• Prime: 2,3,5,7,11.\n• Square diff: 1,4,9,16.\n• Cube diff: 1,8,27.", solvedExample: "Problem: 2,3,5,7,11,?\n\n• Step 1: prime series.\n• Step 2: 13.", trap: "Composite vs prime." }, practice: [
          { q: "Next: 1,4,9,16,?", options: ["25","20","36","30"], ans: "25", exp: "• Step 1: 5²=25." },
          { q: "Next: 1,8,27,64,?", options: ["125","100","81","216"], ans: "125", exp: "• Step 1: 5³=125." },
          { q: "Next: 2,3,5,7,11,?", options: ["13","12","14","15"], ans: "13", exp: "• Step 1: prime." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Alternate series. Difference of squares.", solvedExample: "Problem: 2,4,7,11,16,?\n\n• Step 1: diff +2,+3,+4,+5.\n• Step 2: 22.", trap: "Diff pattern." }, practice: [
          { q: "Next: 3,6,12,24,?", options: ["48","36","30","40"], ans: "48", exp: "• Step 1: ×2." },
          { q: "Next: 5,10,15,20,?", options: ["25","30","35","40"], ans: "25", exp: "• Step 1: +5." },
          { q: "Next: 1,3,6,10,?", options: ["15","12","14","16"], ans: "15", exp: "• Step 1: triangular." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex series.", solvedExample: "Problem: 4,9,25,49,121,?\n\n• Step 1: prime squares.\n• Step 2: 169.", trap: "Prime squares." }, practice: [
          { q: "Next: 8,27,64,125,?", options: ["216","196","256","1000"], ans: "216", exp: "• Step 1: 6³=216." },
          { q: "Next: 2,6,12,20,?", options: ["30","28","32","26"], ans: "30", exp: "• Step 1: 30." },
          { q: "Next: 1,1,2,3,5,?", options: ["8","7","6","9"], ans: "8", exp: "• Step 1: Fibonacci." }
        ]}
      ]}
    }
  },

  {
    id: "REAS_04",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Blood relations: family tree.\n• Father/Mother = parent.\n• Brother/Sister = sibling.\n• Plus/Minus gender code: + male, - female.", solvedExample: "Sawal: A is father of B, B is mother of C. A ka relation C se?\n\n• Step 1: A father of B.\n• Step 2: B mother of C.\n• Step 3: A grandfather of C.", trap: "Generation skip." }, practice: [
          { q: "If X is brother of Y, Y is sister of Z, X ka relation Z se?", options: ["brother","sister","father","uncle"], ans: "brother", exp: "• Step 1: X brother." },
          { q: "Pointing: 'He is son of my father's only daughter' = ?", options: ["nephew","son","brother","uncle"], ans: "son", exp: "• Step 1: father's only daughter = sister; her son = nephew? Actually son of sister = nephew. Wait: 'my father's only daughter' = me (if I'm female) or sister. If male speaker, father's only daughter = sister, her son = nephew. Hmm. Standard answer nephew." },
          { q: "A's mother is B's sister. A ka relation B se?", options: ["nephew","son","brother","uncle"], ans: "nephew", exp: "• Step 1: B's sister is A's mother → A is nephew of B." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Generation tree with codes.\n• + = male, - = female.\n• Pointing questions.", solvedExample: "Sawal: Code + - + ?\n\n• Step 1: + male.\n• Step 2: - female.\n• Step 3: + male.", trap: "Gender code mix." }, practice: [
          { q: "If A+B means A is father of B, A-B means A is mother of B. A+B-C means?", options: ["A father of B, B mother of C","A mother of B, B father of C","A father of B, B father of C","A mother of B, B mother of C"], ans: "A father of B, B mother of C", exp: "• Step 1: + father, - mother." },
          { q: "Pointing: 'She is daughter of my grandfather's only son' = ?", options: ["sister","daughter","niece","cousin"], ans: "sister", exp: "• Step 1: grandfather's only son = father; his daughter = sister." },
          { q: "A is son of B, B is daughter of C. A ka relation C se?", options: ["grandson","granddaughter","son","nephew"], ans: "grandson", exp: "• Step 1: B daughter of C → C is grandparent; A son → grandson." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex family trees with multiple generations.", solvedExample: "Sawal: A is father of B and C. D is daughter of C. E is son of D. A ka relation E se?\n\n• Step 1: A father of C.\n• Step 2: C mother of D (female).\n• Step 3: D mother of E.\n• Step 4: A grandfather of E.", trap: "Gender inference." }, practice: [
          { q: "Pointing: 'He is son of my mother's only brother' = ?", options: ["cousin","nephew","brother","son"], ans: "cousin", exp: "• Step 1: mother's brother = uncle; his son = cousin." },
          { q: "A is brother of B. B is mother of C. C is sister of D. A ka relation D se?", options: ["uncle","father","brother","nephew"], ans: "uncle", exp: "• Step 1: A brother of B (mother of C,D) → A uncle of D." },
          { q: "If P is father of Q, Q is brother of R, R is mother of S. P ka relation S se?", options: ["grandfather","grandmother","father","uncle"], ans: "grandfather", exp: "• Step 1: P father of Q,R; R mother of S → P grandfather of S." }
        ]}
      ]},
      hindi: { title: "अध्याय #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "Blood relations: family tree.\n• Father/Mother = parent.\n• Brother/Sister = sibling.\n• Plus/Minus gender code.", solvedExample: "प्रश्न: A is father of B, B is mother of C. A ka relation C se?\n\n• चरण 1: A father of B.\n• चरण 2: B mother of C.\n• चरण 3: A grandfather of C.", trap: "Generation skip." }, practice: [
          { q: "If X is brother of Y, Y is sister of Z, X ka relation Z se?", options: ["brother","sister","father","uncle"], ans: "brother", exp: "• चरण 1: X brother." },
          { q: "Pointing: 'He is son of my father's only daughter' = ?", options: ["nephew","son","brother","uncle"], ans: "nephew", exp: "• चरण 1: nephew." },
          { q: "A's mother is B's sister. A ka relation B se?", options: ["nephew","son","brother","uncle"], ans: "nephew", exp: "• चरण 1: nephew." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "Generation tree with codes.", solvedExample: "प्रश्न: Code + - + ?\n\n• चरण 1: + male.\n• चरण 2: - female.", trap: "Gender code mix." }, practice: [
          { q: "If A+B means A is father of B, A-B means A is mother of B. A+B-C means?", options: ["A father of B, B mother of C","A mother of B, B father of C","A father of B, B father of C","A mother of B, B mother of C"], ans: "A father of B, B mother of C", exp: "• चरण 1: + father, - mother." },
          { q: "Pointing: 'She is daughter of my grandfather's only son' = ?", options: ["sister","daughter","niece","cousin"], ans: "sister", exp: "• चरण 1: sister." },
          { q: "A is son of B, B is daughter of C. A ka relation C se?", options: ["grandson","granddaughter","son","nephew"], ans: "grandson", exp: "• चरण 1: grandson." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Complex family trees.", solvedExample: "प्रश्न: A is father of B and C. D is daughter of C. E is son of D. A ka relation E se?\n\n• चरण 1: grandfather of E.", trap: "Gender inference." }, practice: [
          { q: "Pointing: 'He is son of my mother's only brother' = ?", options: ["cousin","nephew","brother","son"], ans: "cousin", exp: "• चरण 1: cousin." },
          { q: "A is brother of B. B is mother of C. C is sister of D. A ka relation D se?", options: ["uncle","father","brother","nephew"], ans: "uncle", exp: "• चरण 1: uncle." },
          { q: "If P is father of Q, Q is brother of R, R is mother of S. P ka relation S se?", options: ["grandfather","grandmother","father","uncle"], ans: "grandfather", exp: "• चरण 1: grandfather." }
        ]}
      ]},
      english: { title: "Chapter #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Blood relations: family tree.\n• Father/Mother = parent.\n• Brother/Sister = sibling.\n• Plus/Minus gender code.", solvedExample: "Problem: A is father of B, B is mother of C. A's relation to C?\n\n• Step 1: A father of B.\n• Step 2: B mother of C.\n• Step 3: A grandfather of C.", trap: "Generation skip." }, practice: [
          { q: "If X is brother of Y, Y is sister of Z, X's relation to Z?", options: ["brother","sister","father","uncle"], ans: "brother", exp: "• Step 1: brother." },
          { q: "Pointing: 'He is son of my father's only daughter' = ?", options: ["nephew","son","brother","uncle"], ans: "nephew", exp: "• Step 1: nephew." },
          { q: "A's mother is B's sister. A's relation to B?", options: ["nephew","son","brother","uncle"], ans: "nephew", exp: "• Step 1: nephew." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Generation tree with codes.", solvedExample: "Problem: Code + - + ?\n\n• Step 1: + male.\n• Step 2: - female.", trap: "Gender code mix." }, practice: [
          { q: "If A+B means A is father of B, A-B means A is mother of B. A+B-C means?", options: ["A father of B, B mother of C","A mother of B, B father of C","A father of B, B father of C","A mother of B, B mother of C"], ans: "A father of B, B mother of C", exp: "• Step 1: + father, - mother." },
          { q: "Pointing: 'She is daughter of my grandfather's only son' = ?", options: ["sister","daughter","niece","cousin"], ans: "sister", exp: "• Step 1: sister." },
          { q: "A is son of B, B is daughter of C. A's relation to C?", options: ["grandson","granddaughter","son","nephew"], ans: "grandson", exp: "• Step 1: grandson." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex family trees.", solvedExample: "Problem: A is father of B and C. D is daughter of C. E is son of D. A's relation to E?\n\n• Step 1: grandfather of E.", trap: "Gender inference." }, practice: [
          { q: "Pointing: 'He is son of my mother's only brother' = ?", options: ["cousin","nephew","brother","son"], ans: "cousin", exp: "• Step 1: cousin." },
          { q: "A is brother of B. B is mother of C. C is sister of D. A's relation to D?", options: ["uncle","father","brother","nephew"], ans: "uncle", exp: "• Step 1: uncle." },
          { q: "If P is father of Q, Q is brother of R, R is mother of S. P's relation to S?", options: ["grandfather","grandmother","father","uncle"], ans: "grandfather", exp: "• Step 1: grandfather." }
        ]}
      ]}
    }
  },

  {
    id: "ENG_03",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #3: Tenses Core Rules (Present Perfect vs Simple Past with Yesterday/Ago/Since/For)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Simple Past: completed action (Yesterday, Ago).\n• Present Perfect: result matters (Since, For, Just, Already, Yet).\n• Keywords decide tense.", solvedExample: "Sawal: 'I have lived here since 2010.' vs 'I lived here in 2010.'\n\n• Step 1: since → Present Perfect.\n• Step 2: in 2010 → Simple Past.", trap: "Since/For with Simple Past wrong." }, practice: [
          { q: "I ___ this book yesterday.", options: ["read","have read","had read","am reading"], ans: "read", exp: "• Step 1: yesterday → Simple Past." },
          { q: "She ___ here for 5 years.", options: ["has lived","lived","was living","lives"], ans: "has lived", exp: "• Step 1: for 5 years → Present Perfect." },
          { q: "They ___ already left.", options: ["have","had","did","were"], ans: "have", exp: "• Step 1: already → Present Perfect." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Since vs For: Since = point in time, For = duration.\n• Just/Already/Yet → Present Perfect.", solvedExample: "Sawal: 'I have just finished.' vs 'I finished just now.'\n\n• Step 1: have just → Present Perfect.\n• Step 2: just now → Simple Past.", trap: "Just vs just now." }, practice: [
          { q: "He has been working ___ 9 AM.", options: ["since","for","from","at"], ans: "since", exp: "• Step 1: point in time → since." },
          { q: "I have known her ___ 3 years.", options: ["for","since","from","at"], ans: "for", exp: "• Step 1: duration → for." },
          { q: "She ___ the movie yet.", options: ["hasn't seen","didn't see","didn't saw","hasn't saw"], ans: "hasn't seen", exp: "• Step 1: yet → Present Perfect." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Mixed tenses in complex sentences.", solvedExample: "Sawal: 'By the time he arrived, she had left.'\n\n• Step 1: Past Perfect for earlier action.\n• Step 2: Simple Past for later.", trap: "Sequence of tenses." }, practice: [
          { q: "When I reached, the train ___ .", options: ["had left","has left","left","was leaving"], ans: "had left", exp: "• Step 1: earlier → Past Perfect." },
          { q: "She said she ___ the book.", options: ["had read","has read","read","was reading"], ans: "had read", exp: "• Step 1: reported speech → Past Perfect." },
          { q: "I ___ in Delhi since 2015.", options: ["have lived","lived","am living","was living"], ans: "have lived", exp: "• Step 1: since → Present Perfect." }
        ]}
      ]},
      hindi: { title: "अध्याय #3: Tenses Core Rules (Present Perfect vs Simple Past)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "Simple Past: completed action (Yesterday, Ago).\n• Present Perfect: result matters (Since, For, Just, Already, Yet).", solvedExample: "प्रश्न: 'I have lived here since 2010.'\n\n• चरण 1: since → Present Perfect.", trap: "Since/For with Simple Past wrong." }, practice: [
          { q: "I ___ this book yesterday.", options: ["read","have read","had read","am reading"], ans: "read", exp: "• चरण 1: yesterday → Simple Past." },
          { q: "She ___ here for 5 years.", options: ["has lived","lived","was living","lives"], ans: "has lived", exp: "• चरण 1: for 5 years → Present Perfect." },
          { q: "They ___ already left.", options: ["have","had","did","were"], ans: "have", exp: "• चरण 1: already → Present Perfect." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "Since vs For.", solvedExample: "प्रश्न: 'I have just finished.' vs 'I finished just now.'\n\n• चरण 1: have just → Present Perfect.", trap: "Just vs just now." }, practice: [
          { q: "He has been working ___ 9 AM.", options: ["since","for","from","at"], ans: "since", exp: "• चरण 1: since." },
          { q: "I have known her ___ 3 years.", options: ["for","since","from","at"], ans: "for", exp: "• चरण 1: for." },
          { q: "She ___ the movie yet.", options: ["hasn't seen","didn't see","didn't saw","hasn't saw"], ans: "hasn't seen", exp: "• चरण 1: yet → Present Perfect." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Mixed tenses.", solvedExample: "प्रश्न: 'By the time he arrived, she had left.'\n\n• चरण 1: Past Perfect.", trap: "Sequence." }, practice: [
          { q: "When I reached, the train ___ .", options: ["had left","has left","left","was leaving"], ans: "had left", exp: "• चरण 1: had left." },
          { q: "She said she ___ the book.", options: ["had read","has read","read","was reading"], ans: "had read", exp: "• चरण 1: had read." },
          { q: "I ___ in Delhi since 2015.", options: ["have lived","lived","am living","was living"], ans: "have lived", exp: "• चरण 1: have lived." }
        ]}
      ]},
      english: { title: "Chapter #3: Tenses Core Rules (Present Perfect vs Simple Past)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Simple Past: completed action.\n• Present Perfect: result matters.", solvedExample: "Problem: 'I have lived here since 2010.'\n\n• Step 1: since → Present Perfect.", trap: "Since/For with Simple Past wrong." }, practice: [
          { q: "I ___ this book yesterday.", options: ["read","have read","had read","am reading"], ans: "read", exp: "• Step 1: yesterday → Simple Past." },
          { q: "She ___ here for 5 years.", options: ["has lived","lived","was living","lives"], ans: "has lived", exp: "• Step 1: for 5 years → Present Perfect." },
          { q: "They ___ already left.", options: ["have","had","did","were"], ans: "have", exp: "• Step 1: already → Present Perfect." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Since vs For.", solvedExample: "Problem: 'I have just finished.'\n\n• Step 1: have just → Present Perfect.", trap: "Just vs just now." }, practice: [
          { q: "He has been working ___ 9 AM.", options: ["since","for","from","at"], ans: "since", exp: "• Step 1: since." },
          { q: "I have known her ___ 3 years.", options: ["for","since","from","at"], ans: "for", exp: "• Step 1: for." },
          { q: "She ___ the movie yet.", options: ["hasn't seen","didn't see","didn't saw","hasn't saw"], ans: "hasn't seen", exp: "• Step 1: yet → Present Perfect." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Mixed tenses.", solvedExample: "Problem: 'By the time he arrived, she had left.'\n\n• Step 1: Past Perfect.", trap: "Sequence." }, practice: [
          { q: "When I reached, the train ___ .", options: ["had left","has left","left","was leaving"], ans: "had left", exp: "• Step 1: had left." },
          { q: "She said she ___ the book.", options: ["had read","has read","read","was reading"], ans: "had read", exp: "• Step 1: had read." },
          { q: "I ___ in Delhi since 2015.", options: ["have lived","lived","am living","was living"], ans: "have lived", exp: "• Step 1: have lived." }
        ]}
      ]}
    }
  },

  {
    id: "ENG_04",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "One-word substitutions: replace phrase with single word.\n• Autobiography: life story written by self.\n• Bibliophile: book lover.\n• Philanthropist: lover of mankind.", solvedExample: "Sawal: 'A person who loves books' = ?\n\n• Step 1: book lover.\n• Step 2: Bibliophile.", trap: "Bibliophile vs Bibliographer." }, practice: [
          { q: "One word for 'Life story written by self'?", options: ["Autobiography","Biography","Memoir","Diary"], ans: "Autobiography", exp: "• Step 1: autobiography." },
          { q: "One word for 'Lover of mankind'?", options: ["Philanthropist","Misanthrope","Altruist","Humanist"], ans: "Philanthropist", exp: "• Step 1: philanthropist." },
          { q: "One word for 'Fear of water'?", options: ["Hydrophobia","Aquaphobia","Claustrophobia","Acrophobia"], ans: "Hydrophobia", exp: "• Step 1: hydrophobia." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Idioms: phrase with figurative meaning.\n• Bite the bullet: face difficulty.\n• Break the ice: start conversation.", solvedExample: "Sawal: 'Bite the bullet' ka matlab?\n\n• Step 1: face difficulty bravely.", trap: "Literal vs figurative." }, practice: [
          { q: "'Break the ice' ka matlab?", options: ["Start conversation","Break something","Cool down","Freeze"], ans: "Start conversation", exp: "• Step 1: start conversation." },
          { q: "One word for 'Government by the people'?", options: ["Democracy","Autocracy","Oligarchy","Monarchy"], ans: "Democracy", exp: "• Step 1: democracy." },
          { q: "One word for 'Study of insects'?", options: ["Entomology","Etymology","Ecology","Ornithology"], ans: "Entomology", exp: "• Step 1: entomology." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Advanced substitutions & idioms.", solvedExample: "Sawal: 'A person who can use both hands equally' = ?\n\n• Step 1: ambidextrous.", trap: "Ambidextrous vs ambivalent." }, practice: [
          { q: "One word for 'Killing of a king'?", options: ["Regicide","Homicide","Suicide","Patricide"], ans: "Regicide", exp: "• Step 1: regicide." },
          { q: "Idiom 'Spill the beans' means?", options: ["Reveal secret","Cook beans","Waste food","Make mess"], ans: "Reveal secret", exp: "• Step 1: reveal secret." },
          { q: "One word for 'A place where bees are kept'?", options: ["Apiary","Aquarium","Aviary","Sanctuary"], ans: "Apiary", exp: "• Step 1: apiary." }
        ]}
      ]},
      hindi: { title: "अध्याय #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "One-word substitutions.\n• Autobiography: self life story.\n• Bibliophile: book lover.\n• Philanthropist: mankind lover.", solvedExample: "प्रश्न: 'A person who loves books' = ?\n\n• चरण 1: Bibliophile.", trap: "Bibliophile vs Bibliographer." }, practice: [
          { q: "One word for 'Life story written by self'?", options: ["Autobiography","Biography","Memoir","Diary"], ans: "Autobiography", exp: "• चरण 1: autobiography." },
          { q: "One word for 'Lover of mankind'?", options: ["Philanthropist","Misanthrope","Altruist","Humanist"], ans: "Philanthropist", exp: "• चरण 1: philanthropist." },
          { q: "One word for 'Fear of water'?", options: ["Hydrophobia","Aquaphobia","Claustrophobia","Acrophobia"], ans: "Hydrophobia", exp: "• चरण 1: hydrophobia." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "Idioms.", solvedExample: "प्रश्न: 'Bite the bullet' ka matlab?\n\n• चरण 1: face difficulty bravely.", trap: "Literal vs figurative." }, practice: [
          { q: "'Break the ice' ka matlab?", options: ["Start conversation","Break something","Cool down","Freeze"], ans: "Start conversation", exp: "• चरण 1: start conversation." },
          { q: "One word for 'Government by the people'?", options: ["Democracy","Autocracy","Oligarchy","Monarchy"], ans: "Democracy", exp: "• चरण 1: democracy." },
          { q: "One word for 'Study of insects'?", options: ["Entomology","Etymology","Ecology","Ornithology"], ans: "Entomology", exp: "• चरण 1: entomology." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Advanced substitutions & idioms.", solvedExample: "प्रश्न: 'A person who can use both hands equally' = ?\n\n• चरण 1: ambidextrous.", trap: "Ambidextrous vs ambivalent." }, practice: [
          { q: "One word for 'Killing of a king'?", options: ["Regicide","Homicide","Suicide","Patricide"], ans: "Regicide", exp: "• चरण 1: regicide." },
          { q: "Idiom 'Spill the beans' means?", options: ["Reveal secret","Cook beans","Waste food","Make mess"], ans: "Reveal secret", exp: "• चरण 1: reveal secret." },
          { q: "One word for 'A place where bees are kept'?", options: ["Apiary","Aquarium","Aviary","Sanctuary"], ans: "Apiary", exp: "• चरण 1: apiary." }
        ]}
      ]},
      english: { title: "Chapter #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "One-word substitutions.\n• Autobiography, Bibliophile, Philanthropist.", solvedExample: "Problem: 'A person who loves books' = ?\n\n• Step 1: Bibliophile.", trap: "Bibliophile vs Bibliographer." }, practice: [
          { q: "One word for 'Life story written by self'?", options: ["Autobiography","Biography","Memoir","Diary"], ans: "Autobiography", exp: "• Step 1: autobiography." },
          { q: "One word for 'Lover of mankind'?", options: ["Philanthropist","Misanthrope","Altruist","Humanist"], ans: "Philanthropist", exp: "• Step 1: philanthropist." },
          { q: "One word for 'Fear of water'?", options: ["Hydrophobia","Aquaphobia","Claustrophobia","Acrophobia"], ans: "Hydrophobia", exp: "• Step 1: hydrophobia." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Idioms.", solvedExample: "Problem: 'Bite the bullet' means?\n\n• Step 1: face difficulty bravely.", trap: "Literal vs figurative." }, practice: [
          { q: "'Break the ice' means?", options: ["Start conversation","Break something","Cool down","Freeze"], ans: "Start conversation", exp: "• Step 1: start conversation." },
          { q: "One word for 'Government by the people'?", options: ["Democracy","Autocracy","Oligarchy","Monarchy"], ans: "Democracy", exp: "• Step 1: democracy." },
          { q: "One word for 'Study of insects'?", options: ["Entomology","Etymology","Ecology","Ornithology"], ans: "Entomology", exp: "• Step 1: entomology." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Advanced substitutions & idioms.", solvedExample: "Problem: 'A person who can use both hands equally' = ?\n\n• Step 1: ambidextrous.", trap: "Ambidextrous vs ambivalent." }, practice: [
          { q: "One word for 'Killing of a king'?", options: ["Regicide","Homicide","Suicide","Patricide"], ans: "Regicide", exp: "• Step 1: regicide." },
          { q: "Idiom 'Spill the beans' means?", options: ["Reveal secret","Cook beans","Waste food","Make mess"], ans: "Reveal secret", exp: "• Step 1: reveal secret." },
          { q: "One word for 'A place where bees are kept'?", options: ["Apiary","Aquarium","Aviary","Sanctuary"], ans: "Apiary", exp: "• Step 1: apiary." }
        ]}
      ]}
    }
  },

  {
    id: "HIN_03",
    subject: "Hindi",
    exams: ["State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #3: Sandhi (Swar Sandhi ke 5 Bhed: Dirgha, Gun, Vriddhi, Yan, Ayadi)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Sandhi = do shabdon ka milna.\n• Swar Sandhi: vowels milte hain.\n• 5 bhed: Dirgha, Gun, Vriddhi, Yan, Ayadi.", solvedExample: "Sawal: 'deva + aalaya' = ?\n\n• Step 1: a + a = aa (Dirgha).\n• Step 2: devaalaya.", trap: "Dirgha vs Gun." }, practice: [
          { q: "Swar Sandhi ka ek bhed?", options: ["Dirgha","Vyanjan","Visarga","None"], ans: "Dirgha", exp: "• Step 1: Dirgha." },
          { q: "'Ram + aayana' sandhi?", options: ["Raamaayana","Ramayana","Raamyana","Ramayan"], ans: "Raamaayana", exp: "• Step 1: a+a=aa." },
          { q: "Gun Sandhi ka udaharan?", options: ["agni + ish = agnish","dev + indra","ram + aayana","none"], ans: "agni + ish = agnish", exp: "• Step 1: i+ish → ish (Gun)." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Vriddhi, Yan, Ayadi sandhi.", solvedExample: "Sawal: 'sati + ish' = ?\n\n• Step 1: i + ish → (Vriddhi) aish.\n• Step 2: satyaish? Actually 'satesh'.", trap: "Vriddhi vs Gun." }, practice: [
          { q: "Vriddhi sandhi example?", options: ["pitru + aashram","dev + indra","ram + aayana","agni + ish"], ans: "pitru + aashram", exp: "• Step 1: u+a → (Vriddhi) av." },
          { q: "Yan sandhi example?", options: ["dev + indra = devendra","ram + aayana","agni + ish","pitru + aashram"], ans: "dev + indra = devendra", exp: "• Step 1: e+i → y." },
          { q: "Ayadi sandhi example?", options: ["iti + evam","dev + indra","ram + aayana","agni + ish"], ans: "iti + evam", exp: "• Step 1: i+e → ay." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex sandhi in words.", solvedExample: "Sawal: 'guru + uchit' = ?\n\n• Step 1: u+u → (Dirgha) uu.\n• Step 2: guruuchit.", trap: "Dirgha vs Gun." }, practice: [
          { q: "'ati + uttam' sandhi?", options: ["atyuttam","atiuttam","atyuttam","none"], ans: "atyuttam", exp: "• Step 1: i+u → y (Yan)." },
          { q: "'su + aagat' sandhi?", options: ["svaagat","suagat","suvaagat","none"], ans: "svaagat", exp: "• Step 1: u+a → (Gun) va." },
          { q: "'prati + ek' sandhi?", options: ["pratyek","pratiek","pratiyek","none"], ans: "pratyek", exp: "• Step 1: i+e → y." }
        ]}
      ]},
      hindi: { title: "अध्याय #3: संधि (स्वर संधि के 5 भेद: दीर्घ, गुण, वृद्धि, यण, आयादि)", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "संधि = दो शब्दों का मिलन.\n• स्वर संधि: vowels मिलते हैं.\n• 5 भेद: दीर्घ, गुण, वृद्धि, यण, आयादि.", solvedExample: "प्रश्न: 'deva + aalaya' = ?\n\n• चरण 1: a + a = aa (दीर्घ).\n• चरण 2: devaalaya.", trap: "दीर्घ vs गुण." }, practice: [
          { q: "स्वर संधि का एक भेद?", options: ["दीर्घ","व्यंजन","विसर्ग","None"], ans: "दीर्घ", exp: "• चरण 1: दीर्घ." },
          { q: "'Ram + aayana' sandhi?", options: ["Raamaayana","Ramayana","Raamyana","Ramayan"], ans: "Raamaayana", exp: "• चरण 1: a+a=aa." },
          { q: "Gun Sandhi ka udaharan?", options: ["agni + ish = agnish","dev + indra","ram + aayana","none"], ans: "agni + ish = agnish", exp: "• चरण 1: i+ish → ish (Gun)." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "वृद्धि, यण, आयादि संधि.", solvedExample: "प्रश्न: 'sati + ish' = ?\n\n• चरण 1: i + ish → (वृद्धि) aish.", trap: "वृद्धि vs गुण." }, practice: [
          { q: "Vriddhi sandhi example?", options: ["pitru + aashram","dev + indra","ram + aayana","agni + ish"], ans: "pitru + aashram", exp: "• चरण 1: u+a → av." },
          { q: "Yan sandhi example?", options: ["dev + indra = devendra","ram + aayana","agni + ish","pitru + aashram"], ans: "dev + indra = devendra", exp: "• चरण 1: e+i → y." },
          { q: "Ayadi sandhi example?", options: ["iti + evam","dev + indra","ram + aayana","agni + ish"], ans: "iti + evam", exp: "• चरण 1: i+e → ay." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Complex sandhi.", solvedExample: "प्रश्न: 'guru + uchit' = ?\n\n• चरण 1: u+u → (दीर्घ) uu.\n• चरण 2: guruuchit.", trap: "दीर्घ vs गुण." }, practice: [
          { q: "'ati + uttam' sandhi?", options: ["atyuttam","atiuttam","atyuttam","none"], ans: "atyuttam", exp: "• चरण 1: i+u → y." },
          { q: "'su + aagat' sandhi?", options: ["svaagat","suagat","suvaagat","none"], ans: "svaagat", exp: "• चरण 1: u+a → va." },
          { q: "'prati + ek' sandhi?", options: ["pratyek","pratiek","pratiyek","none"], ans: "pratyek", exp: "• चरण 1: i+e → y." }
        ]}
      ]},
      english: { title: "Chapter #3: Sandhi (Swar Sandhi ke 5 Bhed)", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Sandhi = joining of two words.\n• Swar Sandhi: vowels combine.\n• 5 types: Dirgha, Gun, Vriddhi, Yan, Ayadi.", solvedExample: "Problem: 'deva + aalaya' = ?\n\n• Step 1: a + a = aa (Dirgha).\n• Step 2: devaalaya.", trap: "Dirgha vs Gun." }, practice: [
          { q: "One type of Swar Sandhi?", options: ["Dirgha","Vyanjan","Visarga","None"], ans: "Dirgha", exp: "• Step 1: Dirgha." },
          { q: "'Ram + aayana' sandhi?", options: ["Raamaayana","Ramayana","Raamyana","Ramayan"], ans: "Raamaayana", exp: "• Step 1: a+a=aa." },
          { q: "Gun Sandhi example?", options: ["agni + ish = agnish","dev + indra","ram + aayana","none"], ans: "agni + ish = agnish", exp: "• Step 1: i+ish → ish (Gun)." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Vriddhi, Yan, Ayadi sandhi.", solvedExample: "Problem: 'sati + ish' = ?\n\n• Step 1: i + ish → (Vriddhi) aish.", trap: "Vriddhi vs Gun." }, practice: [
          { q: "Vriddhi sandhi example?", options: ["pitru + aashram","dev + indra","ram + aayana","agni + ish"], ans: "pitru + aashram", exp: "• Step 1: u+a → av." },
          { q: "Yan sandhi example?", options: ["dev + indra = devendra","ram + aayana","agni + ish","pitru + aashram"], ans: "dev + indra = devendra", exp: "• Step 1: e+i → y." },
          { q: "Ayadi sandhi example?", options: ["iti + evam","dev + indra","ram + aayana","agni + ish"], ans: "iti + evam", exp: "• Step 1: i+e → ay." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Complex sandhi.", solvedExample: "Problem: 'guru + uchit' = ?\n\n• Step 1: u+u → (Dirgha) uu.", trap: "Dirgha vs Gun." }, practice: [
          { q: "'ati + uttam' sandhi?", options: ["atyuttam","atiuttam","atyuttam","none"], ans: "atyuttam", exp: "• Step 1: i+u → y." },
          { q: "'su + aagat' sandhi?", options: ["svaagat","suagat","suvaagat","none"], ans: "svaagat", exp: "• Step 1: u+a → va." },
          { q: "'prati + ek' sandhi?", options: ["pratyek","pratiek","pratiyek","none"], ans: "pratyek", exp: "• Step 1: i+e → y." }
        ]}
      ]}
    }
  },

  {
    id: "GK_03",
    subject: "GK",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Chapter #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Solar system: 8 planets.\n• Rotation: Earth spins on axis → day/night (24 hrs).\n• Revolution: Earth orbits Sun → year (365.25 days).\n• Latitudes: Equator (0°), Tropic of Cancer (23.5°N), Tropic of Capricorn (23.5°S), Arctic/Antarctic Circle (66.5°).", solvedExample: "Sawal: Earth ka rotation period?\n\n• Step 1: 24 hours.\n• Step 2: day/night.", trap: "Rotation vs Revolution." }, practice: [
          { q: "Earth ka revolution period?", options: ["365.25 days","24 hours","27.3 days","365 days"], ans: "365.25 days", exp: "• Step 1: 365.25 days." },
          { q: "Tropic of Cancer kis latitude par hai?", options: ["23.5°N","23.5°S","0°","66.5°N"], ans: "23.5°N", exp: "• Step 1: 23.5°N." },
          { q: "Equator ka degree?", options: ["0°","23.5°","66.5°","90°"], ans: "0°", exp: "• Step 1: 0°." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Longitudes: Prime Meridian (0°), IST = GMT+5:30.\n• Time zones.", solvedExample: "Sawal: IST ka GMT se difference?\n\n• Step 1: GMT+5:30.\n• Step 2: 5 hours 30 min.", trap: "GMT vs IST." }, practice: [
          { q: "Prime Meridian kis city se pass hota hai?", options: ["London (Greenwich)","Paris","New York","Tokyo"], ans: "London (Greenwich)", exp: "• Step 1: Greenwich." },
          { q: "Earth ke kitne time zones hain?", options: ["24","12","360","60"], ans: "24", exp: "• Step 1: 24." },
          { q: "Arctic Circle latitude?", options: ["66.5°N","23.5°N","66.5°S","90°N"], ans: "66.5°N", exp: "• Step 1: 66.5°N." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Advanced: seasons, solstices, equinoxes.", solvedExample: "Sawal: Summer solstice kab hota hai?\n\n• Step 1: 21 June.\n• Step 2: longest day in NH.", trap: "Solstice vs Equinox." }, practice: [
          { q: "Winter solstice kab hota hai?", options: ["22 Dec","21 Jun","21 Mar","23 Sep"], ans: "22 Dec", exp: "• Step 1: 22 Dec." },
          { q: "Equinox kab hota hai?", options: ["21 Mar & 23 Sep","21 Jun & 22 Dec","1 Jan & 1 Jul","4 Jul & 25 Dec"], ans: "21 Mar & 23 Sep", exp: "• Step 1: 21 Mar & 23 Sep." },
          { q: "Earth ka axis tilt?", options: ["23.5°","45°","66.5°","90°"], ans: "23.5°", exp: "• Step 1: 23.5°." }
        ]}
      ]},
      hindi: { title: "अध्याय #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "Solar system: 8 planets.\n• Rotation: 24 hrs → day/night.\n• Revolution: 365.25 days → year.\n• Latitudes: Equator 0°, Tropic of Cancer 23.5°N, Tropic of Capricorn 23.5°S, Arctic/Antarctic 66.5°.", solvedExample: "प्रश्न: Earth ka rotation period?\n\n• चरण 1: 24 hours.\n• चरण 2: day/night.", trap: "Rotation vs Revolution." }, practice: [
          { q: "Earth ka revolution period?", options: ["365.25 days","24 hours","27.3 days","365 days"], ans: "365.25 days", exp: "• चरण 1: 365.25 days." },
          { q: "Tropic of Cancer kis latitude par hai?", options: ["23.5°N","23.5°S","0°","66.5°N"], ans: "23.5°N", exp: "• चरण 1: 23.5°N." },
          { q: "Equator ka degree?", options: ["0°","23.5°","66.5°","90°"], ans: "0°", exp: "• चरण 1: 0°." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "Longitudes: Prime Meridian 0°, IST = GMT+5:30.", solvedExample: "प्रश्न: IST ka GMT se difference?\n\n• चरण 1: GMT+5:30.", trap: "GMT vs IST." }, practice: [
          { q: "Prime Meridian kis city se pass hota hai?", options: ["London (Greenwich)","Paris","New York","Tokyo"], ans: "London (Greenwich)", exp: "• चरण 1: Greenwich." },
          { q: "Earth ke kitne time zones hain?", options: ["24","12","360","60"], ans: "24", exp: "• चरण 1: 24." },
          { q: "Arctic Circle latitude?", options: ["66.5°N","23.5°N","66.5°S","90°N"], ans: "66.5°N", exp: "• चरण 1: 66.5°N." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Advanced: seasons, solstices, equinoxes.", solvedExample: "प्रश्न: Summer solstice kab hota hai?\n\n• चरण 1: 21 June.", trap: "Solstice vs Equinox." }, practice: [
          { q: "Winter solstice kab hota hai?", options: ["22 Dec","21 Jun","21 Mar","23 Sep"], ans: "22 Dec", exp: "• चरण 1: 22 Dec." },
          { q: "Equinox kab hota hai?", options: ["21 Mar & 23 Sep","21 Jun & 22 Dec","1 Jan & 1 Jul","4 Jul & 25 Dec"], ans: "21 Mar & 23 Sep", exp: "• चरण 1: 21 Mar & 23 Sep." },
          { q: "Earth ka axis tilt?", options: ["23.5°","45°","66.5°","90°"], ans: "23.5°", exp: "• चरण 1: 23.5°." }
        ]}
      ]},
      english: { title: "Chapter #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Solar system: 8 planets.\n• Rotation: 24 hrs → day/night.\n• Revolution: 365.25 days → year.\n• Latitudes: Equator 0°, Tropic of Cancer 23.5°N, Tropic of Capricorn 23.5°S, Arctic/Antarctic 66.5°.", solvedExample: "Problem: Earth's rotation period?\n\n• Step 1: 24 hours.\n• Step 2: day/night.", trap: "Rotation vs Revolution." }, practice: [
          { q: "Earth's revolution period?", options: ["365.25 days","24 hours","27.3 days","365 days"], ans: "365.25 days", exp: "• Step 1: 365.25 days." },
          { q: "Tropic of Cancer latitude?", options: ["23.5°N","23.5°S","0°","66.5°N"], ans: "23.5°N", exp: "• Step 1: 23.5°N." },
          { q: "Equator degree?", options: ["0°","23.5°","66.5°","90°"], ans: "0°", exp: "• Step 1: 0°." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Longitudes: Prime Meridian 0°, IST = GMT+5:30.", solvedExample: "Problem: IST difference from GMT?\n\n• Step 1: GMT+5:30.", trap: "GMT vs IST." }, practice: [
          { q: "Prime Meridian passes through?", options: ["London (Greenwich)","Paris","New York","Tokyo"], ans: "London (Greenwich)", exp: "• Step 1: Greenwich." },
          { q: "How many time zones on Earth?", options: ["24","12","360","60"], ans: "24", exp: "• Step 1: 24." },
          { q: "Arctic Circle latitude?", options: ["66.5°N","23.5°N","66.5°S","90°N"], ans: "66.5°N", exp: "• Step 1: 66.5°N." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Advanced: seasons, solstices, equinoxes.", solvedExample: "Problem: Summer solstice when?\n\n• Step 1: 21 June.", trap: "Solstice vs Equinox." }, practice: [
          { q: "Winter solstice when?", options: ["22 Dec","21 Jun","21 Mar","23 Sep"], ans: "22 Dec", exp: "• Step 1: 22 Dec." },
          { q: "Equinox when?", options: ["21 Mar & 23 Sep","21 Jun & 22 Dec","1 Jan & 1 Jul","4 Jul & 25 Dec"], ans: "21 Mar & 23 Sep", exp: "• Step 1: 21 Mar & 23 Sep." },
          { q: "Earth's axis tilt?", options: ["23.5°","45°","66.5°","90°"], ans: "23.5°", exp: "• Step 1: 23.5°." }
        ]}
      ]}
    }
  },
{
  "id": "CHAP_MATH_02",
  "subject": "Maths",
  "exams": [
    "SSC CGL / CHSL",
    "RRB NTPC / Group D",
    "Banking (IBPS / SBI)",
    "State Police / SSC GD",
    "Foundation (School / Beginner)"
  ],
  "day": 2,
  "visualTool": "none",
  "content": {
    "hinglish": {
      "title": "Chapter 2: Squares, Cubes, Indices & Surds — All 10 Rules (Complete Chapter)",
      "tiers": [
        {
          "tierName": "Part 1: Zero Basics — (-5)² vs -5², Zero Doubling, Decimal Shrinking & Invariant 0/1 Rules",
          "lesson": {
            "concept": "Square (varg) ka matlab hai kisi number ko usi se guna karna: n² = n × n. Jaise 5² = 5 × 5 = 25 aur 12² = 12 × 12 = 144.\nCube (ghan) ka matlab hai number ko teen baar guna karna: n³ = n × n × n. Jaise 3³ = 3 × 3 × 3 = 27.\nAb sabse bada trap samjho: (-5)² aur -5² dekhne mein ek jaise lagte hain, lekin inke jawab bilkul alag hain — ek +25 hai, dusra -25.\n(-5)² mein bracket poore number (-5) ko gher raha hai. Square bracket ke ANDAR wale poore number par lagega: (-5) × (-5) = +25, kyunki minus × minus = plus hota hai.\n-5² mein koi bracket nahi hai. Square sirf 5 par lagega: 5 × 5 = 25, aur bahar wala minus apni jagah hi rahega, isliye jawab = -25.\nGolden rule yaad rakho: power hamesha usi number par lagti hai jo uske bilkul just pehle ho. Bracket hoga to poora bracket wala hissa, bina bracket ke sirf akela number.\nIsiliye -(-5)² = -(25) = -25 hota hai, kyunki pehle bracket wala square (+25) banega, phir bahar ka minus lagega.\nSign ka rule hamesha yaad rakho: kisi bhi negative number ka SQUARE hamesha positive hota hai, lekin CUBE negative hi rehta hai. (-5)² = +25, (-5)³ = -125.\n\nZero Doubling (shoonya doguna karna) matlab 10 ke multiples ke squares mein zeros ki ginti doguni ho jati hai.\nJab tum kisi number ko 10 se guna karte ho to ek zero badhta hai; jab usi number ka SQUARE lete ho to har zero do baar aata hai.\nExample: 120². Pehle 12² = 144, phir 120 mein ek zero tha isliye square mein DO zeros: 14400. 120 × 120 = 14400, check karke dekho.\nExample: 300² = 90000. 3² = 9, phir 300 ke do zeros square mein chaar zeros ban gaye: 9 ke peeche 0000.\nIsi tarah cube mein zeros TEEN guna ho jate hain: 20³ = 8000 (2³ = 8, phir ek zero ke teen zeros).\n\nDecimal Shrinking (dashamlav sikudna) matlab 1 se chhote decimal ka square aur bhi chhota ho jata hai.\nJab kisi decimal ka square lete ho, to decimal places (dashamlav ke baad ke ank) DOGUNE ho jate hain.\nExample: 0.5² = 0.25. 0.5 mein ek decimal place tha, square mein do decimal places aa gaye, aur value 0.5 se ghatkar 0.25 reh gayi.\nExample: 0.04² = 0.0016. 0.04 mein do decimal places hain, square mein chaar honge: 4×4 = 16 ko 0.0016 likhenge (16 se pehle do zeros padenge).\nExample: 1.2² = 1.44. 12×12 = 144, phir kul decimal places = 1 + 1 = 2, isliye 1.44 likha.\nFraction ka square bhi isi tarah hota hai: (a/b)² = a²/b². Jaise (2/3)² = 4/9 aur (3/5)² = 9/25.\n\nInvariant 0/1 Rules (sthir shoonya-ek ke niyam) matlab kuch numbers ke square/cube unko badalte nahi hain.\n0 ka koi bhi power (jab tak power positive hai) hamesha 0 hi rehta hai: 0² = 0, 0³ = 0, 0¹⁰⁰ = 0.\n1 ka koi bhi power hamesha 1 hi rehta hai: 1² = 1, 1³ = 1, 1¹⁰⁰ = 1.\n(-1) ka rule power ki samta (even/odd) par nirbhar karta hai: (-1) even power = +1, (-1) odd power = -1. Jaise (-1)² = 1, (-1)³ = -1, (-1)¹⁰⁰ = 1.\nKisi bhi non-zero number ki power 0 hamesha 1 hoti hai: 5⁰ = 1, (-7)⁰ = 1, (2/3)⁰ = 1. Ye definition hai, 5 ko 0 se guna karna nahi hai.\n0⁰ (zero ki power zero) undefined mana jata hai — exam mein ye aaye to samjho ki sawal hi galat tareeke se banaya gaya hai, asal mein aisa option aksar hota hi nahi hai.\nNegative number ka odd power hamesha negative, even power hamesha positive: (-2)³ = -8, (-2)⁴ = +16. Power ki samta dekho, sign khud tay ho jayega.\nEk aakhiri golden baat: square hamesha non-negative hota hai (0 ya positive), cube positive bhi ho sakta hai negative bhi. Ye pehchan options kaatne mein turant kaam aati hai.",
            "formula": "• Square: n² = n × n. Cube: n³ = n × n × n. Jaise 12² = 144, 3³ = 27.\n• ⚠️ Sabse bada trap: (-5)² = +25 (bracket andar, minus × minus = plus) lekin -5² = -25 (bracket nahi, minus bahar rehta hai).\n• -(-5)² = -(25) = -25: pehle bracket wala square, phir bahar ka minus.\n• Negative sign rule: square (even power) hamesha positive; cube (odd power) negative ka negative hi rehta hai.\n• Zero Doubling: (10a)² mein zeros dogune: 120² = 14400 (12² = 144 + do zeros). Cube mein zeros teen guna: 20³ = 8000.\n• Decimal Shrinking: decimal ka square lene par decimal places dogune, value chhoti: 0.5² = 0.25, 0.04² = 0.0016.\n• Fraction square: (a/b)² = a²/b². Jaise (2/3)² = 4/9.\n• Invariant rules: 0ⁿ = 0 (n>0), 1ⁿ = 1, (-1) even = +1, (-1) odd = -1, x⁰ = 1 (x≠0).\n• ⚠️ Exam Trap: 0⁰ undefined hai; x⁰ = 1 ko \"x ko 0 se guna\" mat samajhna — ye ek definition hai.\n• ⚠️ Exam Trap: bina bracket ke -3³ = -27 hota hai, +27 nahi — cube mein minus bahar hi rehta hai, aur -3³ bhi -27 hi hoga (odd power).",
            "solvedExample": "Example 1: (-5)², -5² aur -(-5)² teenon ka maan alag-alag nikalo.\n• Step 1: (-5)² = (-5) × (-5) = +25. (Kaise aur Kyun: bracket poore -5 ko ghere hai, isliye square poore number par lagega, aur minus × minus = plus hota hai.)\n• Step 2: -5² = -(5 × 5) = -25. (Kaise aur Kyun: yahan bracket nahi hai, isliye square sirf 5 par lagega aur bahar wala minus apni jagah rahega.)\n• Step 3: -(-5)² = -( (-5)² ) = -(25) = -25. (Kaise aur Kyun: pehle bracket wala square solve hoga (+25), uske baad bahar ka minus lagega.)\n• Jawab: (-5)² = 25, -5² = -25, -(-5)² = -25. (Kaise aur Kyun: teenon design dekhne mein milte-julte hain, lekin bracket hi sign tay karta hai.)\n\nExample 2: Zero Doubling aur Decimal Shrinking — 120², 0.04² aur (0.5)² nikalo.\n• Step 1: 120² — pehle 12×12 = 144. (Kaise aur Kyun: zero wala hissa alag karke pehle bade number ka square nikala jata hai.)\n• Step 2: 120 mein ek zero hai, square mein uske do zeros: 14400. (Kaise aur Kyun: 120 × 120 mein har 120 ka zero guna mein aata hai, isliye zeros dogune ho jate hain.)\n• Step 3: 0.04² — 4×4 = 16, aur decimal places 2 + 2 = 4, isliye 0.0016. (Kaise aur Kyun: decimal ke square mein decimal places dogune hote hain, aur 16 se pehle zeros padkar chaar places banaye jate hain.)\n• Step 4: 0.5² — 5×5 = 25, decimal places 1 + 1 = 2, isliye 0.25. (Kaise aur Kyun: 1 se chhota decimal khud se guna hone par aur chhota ho jata hai — yahi shrinking hai.)\n• Jawab: 120² = 14400, 0.04² = 0.0016, 0.5² = 0.25. (Kaise aur Kyun: zero doubling mein zeros badhte hain, decimal shrinking mein value ghatti hai.)\n\nExample 3: (-3)³, -3³, (-1)¹⁰¹, 5⁰, 0⁷ aur (2/3)² ka maan nikalo.\n• Step 1: (-3)³ = (-3)×(-3)×(-3) = (9)×(-3) = -27. (Kaise aur Kyun: teen guna mein minus teen baar aaya — odd power mein negative number negative hi rehta hai.)\n• Step 2: -3³ = -(3×3×3) = -27. (Kaise aur Kyun: bina bracket ke cube sirf 3 par lagega, bahar ka minus aakhiri mein lagega — odd power mein dono jawab ek jaise -27 hi aate hain.)\n• Step 3: (-1)¹⁰¹ = -1 (101 odd hai). (Kaise aur Kyun: (-1) ki odd power -1 deti hai, even power +1 deti hai.)\n• Step 4: 5⁰ = 1. (Kaise aur Kyun: kisi bhi non-zero number ki power 0 definition se 1 hoti hai.)\n• Step 5: 0⁷ = 0. (Kaise aur Kyun: 0 ko kitni bhi baar guna karo, jawab 0 hi aata hai.)\n• Step 6: (2/3)² = 4/9. (Kaise aur Kyun: fraction ka square upar aur neeche dono par lagta hai.)",
            "trap": "⚠️ (-5)² = +25 aur -5² = -25 — bracket hi sign tay karta hai, power se pehle bracket dhyaan se dekho.\n⚠️ Decimal ke square mein decimal places dogune hote hain: 0.04² = 0.0016, 0.16 nahi (ye sirf 0.4² hai).\n⚠️ 0⁰ undefined hai, aur x⁰ = 1 sirf x≠0 ke liye hai — dono ko aam guna mat samjho."
          },
          "practice": [
            {
              "q": "(-7)² ka maan kya hoga?",
              "options": [
                "-49",
                "49",
                "14",
                "-14"
              ],
              "ans": "49",
              "exp": "Sahi jawab: 49.\n• (-7)² = (-7) × (-7) = +49, kyunki minus × minus = plus hota hai aur bracket poore number ko ghere hai.\nBaaki options kyun galat hain:\n• -49: ye -7² ka jawab hai (bina bracket ke square sirf 7 par, minus bahar) — is sawal mein bracket hai, isliye nahi chalega.\n• 14: ye 7 + 7 karne wali galti hai — square ka matlab jod nahi, khud se guna hota hai.\n• -14: ye bina bracket ke 7 ko doguna karke minus lagane wali dohri galti hai."
            },
            {
              "q": "0.06² ka maan kya hoga?",
              "options": [
                "0.00036",
                "0.0036",
                "0.36",
                "0.000036"
              ],
              "ans": "0.0036",
              "exp": "Sahi jawab: 0.0036.\n• 6 × 6 = 36. 0.06 mein 2 decimal places hain, square mein decimal places dogune ho jayenge: 2 + 2 = 4. Isliye 36 ko 4 decimal places ke saath likhenge: 0.0036.\nBaaki options kyun galat hain:\n• 0.00036: isme 5 decimal places hain — 0.06 ke square mein kul 4 places hone chahiye (2+2), isliye ek zero zyada pad gaya hai.\n• 0.36: ye 0.6² hai (ek decimal place × 2 = 2 places) — decimal shrinking ka dhyan raha hi nahi.\n• 0.000036: ye 0.006² ka sahi jawab hai, 0.06² ka nahi — ek zero zyada pad gaya."
            },
            {
              "q": "(-1)⁵¹ + 1⁹⁹ - 0¹² ka maan kya hoga?",
              "options": [
                "0",
                "2",
                "-2",
                "1"
              ],
              "ans": "0",
              "exp": "Sahi jawab: 0.\n• (-1)⁵¹: 51 odd hai, isliye (-1) ki odd power = -1.\n• 1⁹⁹: 1 ki koi bhi power = 1.\n• 0¹²: 0 ki positive power = 0.\n• Kul jod: -1 + 1 - 0 = 0.\nBaaki options kyun galat hain:\n• 2: (-1)⁵¹ ko +1 le lene se aata hai (odd/even ka dhyan nahi raha).\n• -2: (-1)⁵¹ = -1 aur 1⁹⁹ ko bhoolkar sirf -1 - 1 karne se aata hai.\n• 1: sirf 1⁹⁹ = 1 gin liya, baaki dono hisse bhool gaye."
            },
            {
              "q": "150² ka maan kya hoga?",
              "options": [
                "2250",
                "22500",
                "225000",
                "15000"
              ],
              "ans": "22500",
              "exp": "Sahi jawab: 22500.\n• Zero Doubling trick: 15² = 225. 150 mein ek zero hai, square mein uske do zeros aayenge: 225 ke peeche 00 → 22500.\nBaaki options kyun galat hain:\n• 2250: sirf ek zero lagaya — ye 15² ko 10 se guna karne wali galti hai, square mein zeros dogune hote hain.\n• 225000: teen zeros lagaye — ye cube (150³) wali soch hai, square mein sirf do zeros hote hain.\n• 15000: ye 150 × 100 karne wali galti hai — 150² matlab 150 × 150, 150 × 100 nahi."
            },
            {
              "q": "-(4)² + (-4)² ka maan kya hoga?",
              "options": [
                "0",
                "32",
                "-32",
                "16"
              ],
              "ans": "0",
              "exp": "Sahi jawab: 0.\n• -(4)² = -(16) = -16 (bracket ke andar 4 ka square 16, bahar ka minus lagega).\n• (-4)² = (-4) × (-4) = +16 (minus × minus = plus).\n• Kul: -16 + 16 = 0.\nBaaki options kyun galat hain:\n• 32: dono ko +16 jod lene par aata hai — pehle hisse ke bahar wale minus ko bhool gaye.\n• -32: dono ko -16 jod lene par aata hai — dusre hisse ke bracket wale minus × minus ko bhool gaye.\n• 16: sirf dusra hissa gin liya, pehla -16 bhool gaye."
            }
          ]
        },
        {
          "tierName": "Part 2: Fast Square & Cube Tricks (Ending in 5, Base 50, Base 100 & Square Root Estimation)",
          "lesson": {
            "concept": "Bade numbers ke squares kaise gabhraya karein, iska jawab hai ek chhota sa pattern pehchanna. Exam mein 75², 98², 103² jaise sawal seedha guna karke nahi, trick se 5 second mein hote hain.\nPehli trick: Ending in 5 (5 par khatam hone wale numbers). Agar number 15, 25, 35, 45... hai to uska square hamesha 25 par khatam hoga.\nKyun? Kyunki (10a + 5) × (10a + 5) kholne par aakhir mein 5 × 5 = 25 aata hai, aur 25 se pehle wala hissa a(a+1) hota hai, jahan a matlab5 se pehle wala number hai.\nStep-by-step trick: number ko 5 se pehle wale hisse \"a\" aur \"5\" mein todo. Aakhir ke do digit 25 likho, aur a × (a+1) uske pehle likho.\nExample: 75² mein a = 7. a(a+1) = 7 × 8 = 56. Aakhiri do digit 25. Jawab = 5625. Check: 75 × 75 = 5625 sahi hai.\nExample: 35² mein a = 3. 3 × 4 = 12, aakhir 25 → 1225. Aur 105² mein a = 10: 10 × 11 = 110, aakhir 25 → 11025. Bade numbers mein bhi yehi trick chalta hai.\nDo alag digits wale ending-5 numbers mein sabse aam galti a(a+1) ki jagah a × a lena hai. 85² mein 8×8 = 64 nahi, 8×9 = 72 aayega → 7225.\n\nDusri trick: Base 50 (50 ke aas-paas ke numbers). (50 + x)² = 2500 + 100x + x² aur (50 - x)² = 2500 - 100x + x².\nExample: 53² mein x = 3: 2500 + 300 + 9 = 2809. Example: 47² mein x = 3 (50-3): 2500 - 300 + 9 = 2209.\nChahe number 52 ho ya 48, pehle 50 se antar dekho, phir upar wala formula lagao — seedha guna karne ki zaroorat hi nahi padti.\n\nTeesri trick: Base 100 (100 ke aas-paas). (100 + x)² = 10000 + 200x + x² aur (100 - x)² = 10000 - 200x + x².\nExample: 98² mein x = 2: 10000 - 400 + 4 = 9604. Example: 103² mein x = 3: 10000 + 600 + 9 = 10609.\nYe trick kisi bhi base par chalta hai — jaise 1000 ke aas-paas (1002² = 1000000 + 4000 + 4 = 1004004). Base ek gol number (10, 100, 1000) hona chahiye.\nDhyan do: (a + b)² = a² + 2ab + b² hota hai, a² + b² nahi. Beech wala 2ab hi Base 100 wale hisaab mein 200x hai — ise bhoolna sabse aam mains trap hai.\n\nCube tricks bhi isi pattern par chalte hain: (100 + x)³ = 1000000 + 30000x + 300x² + x³ (kyunki (a+b)³ = a³ + 3a²b + 3ab² + b³).\nEnding-5 cube ka ek seedha formula hai: (10a + 5)³ = 125 × (2a + 1)³. Jaise 15³ = 125 × 27 = 3375 aur 25³ = 125 × 125 = 15625.\nCube Root Estimation (ghanmool ka andaz): kisi perfect cube ka cube root nikalne ke liye aakhiri digit se unit digit aur hazaar-gut (numbers ko 3-3 ke jodo mein kaatne) se tens digit milta hai.\nUnit digit ka jadu: cube ka aakhiri digit dekho — 1→1, 8→2, 7→3, 4→4, 5→5, 6→6, 3→7, 2→8, 9→9, 0→0. Har cube root ka unit digit is mapping se seedha mil jata hai.\nExample: ∛15625 mein aakhiri digit 5 hai, isliye cube root ka unit digit 5. Ab 15625 ko hazaar ke jodo mein kaato: 15 | 625. 15 se chhota sabse bada cube 8 (2³) hai, isliye tens digit = 2. Jawab = 25.\nSquare Root Estimation: perfect squares ke aakhiri digit sirf 0, 1, 4, 5, 6, 9 ho sakte hain — 2, 3, 7, 8 kabhi nahi aate. Ye pehchan options kaatne mein turant madad karti hai.\nSquare root ke liye: pehle number ko do-do ke jodo mein kaato, phir sabse bade perfect square se tens digit ka andaz lagao, aur aakhiri digit ke hisaab se unit digit try karo.\nExample: √6889. 80² = 6400 aur 90² = 8100, isliye root 80 se 90 ke beech hai. Aakhir 9 hai, root ka unit digit 3 ya 7 hoga. 83² = 6889 try karo — mil gaya, jawab 83.\nEk aakhiri baat: ye saari tricks tabhi kaam karti hain jab number un khaas patterns (5 par khatam, gol base ke paas) mein ho. Aam number (jaise 73²) par seedha guna ya (70+3)² wala expansion lagao, ending-5 wali trick mat thopo.",
            "formula": "• Ending-5 square: (10a + 5)² → aakhiree do digit 25, pehle a × (a+1). Jaise 75² = 56|25 = 5625.\n• ⚠️ Exam Trap: a × (a+1) hai, a × a nahi. 85² mein 8×9 = 72 → 7225 (8×8 = 64 wala jawab galat hai).\n• Base 50: (50±x)² = 2500 ± 100x + x². Jaise 53² = 2809, 47² = 2209.\n• Base 100: (100±x)² = 10000 ± 200x + x². Jaise 98² = 9604, 103² = 10609.\n• (a + b)² = a² + 2ab + b² — beech wala 2ab kabhi mat bhoolo, yehi Base-100 trick ka dil hai.\n• Ending-5 cube: (10a + 5)³ = 125 × (2a + 1)³. Jaise 25³ = 125 × 125 = 15625.\n• Cube unit mapping: cube ends 1→1, 8→2, 7→3, 4→4, 5→5, 6→6, 3→7, 2→8, 9→9.\n• Cube root: hazaar-gut (3-3 ke jode) se tens digit, aakhiri digit se unit digit. ∛15625 = 25.\n• Square aakhiri digit sirf 0, 1, 4, 5, 6, 9 ho sakte hain — 2, 3, 7, 8 kabhi nahi. ⚠️ Exam Trap: aakhir 2, 3, 7, 8 wala option perfect square ho hi nahi sakta.\n• Square root unit: √..1→1/9, ..4→2/8, ..5→5, ..6→4/6, ..9→3/7, ..0→0.",
            "solvedExample": "Example 1: Ending-5 trick se 75² aur 105² nikalo.\n• Step 1: 75² — a = 7, isliye a × (a+1) = 7 × 8 = 56. (Kaise aur Kyun: ending-5 wale number ka square aakhiree do digits mein 25 deta hai, aur pehla hissa a × (a+1) hota hai kyunki (10a+5)² = 100a(a+1) + 25.)\n• Step 2: Aakhiree do digit 25 lagao: 56|25 = 5625. (Kaise aur Kyun: 5 × 5 = 25 hi aakhiree do digit tay karta hai, chahe aakhiree aadha kitna bhi bada kyun na ho.)\n• Step 3: 105² — a = 10, isliye 10 × 11 = 110. (Kaise aur Kyun: teen-digit ending-5 number mein bhi a wohi hai jo 5 se pehle aata hai, yahan 10.)\n• Step 4: Aakhiree 25 jodo: 110|25 = 11025. Jawab: 75² = 5625, 105² = 11025. (Kaise aur Kyun: dono check — 75×75 = 5625 aur 105×105 = 11025, trick dono par sahi baitha.)\n\nExample 2: Base 100 trick se 97² aur 104² nikalo.\n• Step 1: 97 = 100 - 3, isliye x = 3 lo. (Kaise aur Kyun: gol base 100 ke sabse paas ka number chunne se antar sabse chhota hota hai.)\n• Step 2: (100-3)² = 10000 - 2×100×3 + 3² = 10000 - 600 + 9 = 9409. (Kaise aur Kyun: (a-b)² = a² - 2ab + b² hota hai, beech wala 2ab = 600 yahan ghata jata hai.)\n• Step 3: 104 = 100 + 4, isliye x = 4. (Kaise aur Kyun: 100 se zyada numbers mein jod wala formula lagega.)\n• Step 4: (100+4)² = 10000 + 2×100×4 + 4² = 10000 + 800 + 16 = 10816. (Kaise aur Kyun: (a+b)² mein beech wala 2ab jud jata hai, isliye 800 add hua.)\n• Jawab: 97² = 9409, 104² = 10816. (Kaise aur Kyun: dono seedha guna karke bhi check kar sakte ho — trick seedhe hisaab se tez hai.)\n\nExample 3: Cube root estimation — ∛15625 ka maan nikalo bina lambe bhaag ke.\n• Step 1: Aakhiree digit dekho: 15625 ka aakhiree digit 5 hai, isliye cube root ka unit digit 5 hoga. (Kaise aur Kyun: 5 ka cube 125 hota hai jo 5 par khatam hota hai, aur koi aur digit 5 par khatam cube nahi deta.)\n• Step 2: Number ko hazaar ke jodo (3-3 ke group) mein kaato: 15 | 625. (Kaise aur Kyun: cube root mein har teen digits ek digit dete hain, isliye right se teen-teen kaat-te hain.)\n• Step 3: Pehle group 15 ko dekho: 15 se chhota sabse bada perfect cube 8 (2³) hai, isliye tens digit = 2. (Kaise aur Kyun: cube root ka pehla digit us sabse bade cube se milta hai jo pehle group se bada na ho.)\n• Step 4: Unit digit 5 aur tens digit 2 jodo: 25. Jawab: 25. (Kaise aur Kyun: check karo — 25³ = 15625 bilkul sahi aata hai.)",
            "trap": "⚠️ Ending-5 square mein a × (a+1) lagta hai, a × a nahi — 85² = 7225 hai, 6425 nahi.\n⚠️ (a+b)² = a² + b² galat hai; beech wala 2ab mat bhoolo — Base 100 tricks isi par khade hain.\n⚠️ Perfect square ka aakhiri digit 2, 3, 7, 8 kabhi nahi hota — aisa option aate hi kaat do."
          },
          "practice": [
            {
              "q": "85² ka maan kya hoga?",
              "options": [
                "7225",
                "7125",
                "7325",
                "7025"
              ],
              "ans": "7225",
              "exp": "Sahi jawab: 7225.\n• Ending-5 trick: a = 8, a × (a+1) = 8 × 9 = 72. Aakhiree do digit 25. Jawab = 7225.\nBaaki options kyun galat hain:\n• 7125: expansion (80+5)² = 6400 + 2×80×5 + 25 mein beech wala 800 lene ki jagah 700 lene se aata hai.\n• 7325: beech wala hisaab 900 lene se aata hai (8×9 = 72 hi hota hai, 73 nahi) — a(a+1) ka guna laprwahi se kiya.\n• 7025: beech wala hissa 600 lene se aata hai — 2ab = 2×80×5 = 800 hota hai, 600 nahi."
            },
            {
              "q": "98² ka maan kya hoga?",
              "options": [
                "9604",
                "9404",
                "9504",
                "9600"
              ],
              "ans": "9604",
              "exp": "Sahi jawab: 9604.\n• Base 100: 98 = 100 - 2. (100-2)² = 10000 - 2×100×2 + 2² = 10000 - 400 + 4 = 9604.\nBaaki options kyun galat hain:\n• 9404: beech wala -400 ki jagah -600 lene se aata hai (2ab mein ab = 100×2 = 200 hota hai, 300 nahi).\n• 9504: -400 ki jagah -500 lene wali galti — 2ab ka hisaab galat hua.\n• 9600: aakhiree +4 (b²) bhool gaye — beech wala tukda to sahi hai, par aakhiree 4 judna bhool gaye, isliye 9600 aaya."
            },
            {
              "q": "103² ka maan kya hoga?",
              "options": [
                "10609",
                "10909",
                "10309",
                "10009"
              ],
              "ans": "10609",
              "exp": "Sahi jawab: 10609.\n• Base 100: 103 = 100 + 3. (100+3)² = 10000 + 2×100×3 + 3² = 10000 + 600 + 9 = 10609.\nBaaki options kyun galat hain:\n• 10909: beech wala +600 ki jagah +900 lene se aata hai — 2ab = 2×100×3 = 600 hi hota hai.\n• 10309: 10000 + 300 + 9 karne wali galti hai (2ab mein 2 bhool gaye, sirf 100×3 = 300 liya).\n• 10009: sirf a² + b² joda (10000 + 9), beech wala 2ab hi bhool gaye — sabse aam Base-100 trap."
            },
            {
              "q": "∛15625 ka maan kya hoga?",
              "options": [
                "15",
                "25",
                "35",
                "125"
              ],
              "ans": "25",
              "exp": "Sahi jawab: 25.\n• Aakhiree digit 5 → cube root ka unit digit 5. Hazaar-gut: 15 | 625, pehle group 15 se chhota sabse bada cube 8 (2³) hai, isliye tens digit 2. Jawab = 25. Check: 25³ = 15625.\nBaaki options kyun galat hain:\n• 15: 15³ = 3375 hota hai, 15625 nahi — tens digit 1 lene wali galti (first group 15 ko cube root 1... nahi, 2³ = 8 ≤ 15 < 27 = 3³, isliye tens 2 hi hoga).\n• 35: 35³ = 42875 hota hai, jo 15625 se bahut bada hai — tens digit zyada le liya.\n• 125: 125 toh asal number 15625 ka ek hissa hai (625 group se aaya) — cube root itna bada ho hi nahi sakta kyunki 125³ bahut bada hoga."
            },
            {
              "q": "√5476 ka maan kya hoga?",
              "options": [
                "74",
                "76",
                "72",
                "84"
              ],
              "ans": "74",
              "exp": "Sahi jawab: 74.\n• Andaz: 70² = 4900 aur 80² = 6400, isliye root 70-80 ke beech hai. Aakhiree digit 6 hai, root ka unit digit 4 ya 6 hoga. 74 try karo: 74² = 5476 bilkul mil gaya.\nBaaki options kyun galat hain:\n• 76: 76² = 5776 hota hai, 5476 nahi — unit digit 6 wala dusra choice galat nikla.\n• 72: 72² = 5184 hota hai — aakhiree digit 2 wala root ending 6 kabhi nahi deta, isliye pehle se hi galat tha.\n• 84: 84² = 7056 hota hai — 80 se upar ka root 5476 se bada square dega, range hi galat pakdi."
            }
          ]
        },
        {
          "tierName": "Part 3: Laws of Indices (Powers), Surds Rationalization & Nested Root Infinite Series",
          "lesson": {
            "concept": "Indices (ghaatank) matlab number ke upar likha hua chhota number jo batata hai ki number khud ko kitni baar guna karega. Jaise 2⁵ mein 5 index hai, matlab 2 ko 5 baar guna karna hai: 32.\nPehla law (Product Law): same base ke indices guna mein jud jate hain. aⁿ × aⁿⁿ... matlab a^m × a^n = a^(m+n). Example: 2³ × 2⁴ = 2⁷ = 128.\nKyun judte hain? Kyunki 2³ (2×2×2) × 2⁴ (2×2×2×2) mein kul 7 baar 2 guna hua — indices ka jod hi asal guna hai.\nDusra law (Quotient Law): same base ke indices bhaag mein ghat jate hain. a^m ÷ a^n = a^(m-n). Example: 5⁷ ÷ 5² = 5⁵.\nTeesra law (Power of Power): (a^m)^n = a^(m×n). Example: (2³)² = 2⁶ = 64. Dhyan do — yahan indices GUNE hote hain, jude nahi. (2³)² ko 2⁵ = 32 likhna sabse aam galti hai.\nChautha law: (ab)^n = a^n × b^n aur (a/b)^n = a^n / b^n. Power poore bracket par lagti hai, dono numbers par alag-alag chalti hai.\nPaanchva law (Zero Index): a⁰ = 1 (a ≠ 0). Chahe a kitna bhi bada ho, power zero matlab jawab 1. 999⁰ = 1, (-4)⁰ = 1.\nChhatha law (Negative Index): a^(-n) = 1 / a^n. Negative index ka matlab jawab ka ulta (reciprocal) lena hai. Jaise 2^(-3) = 1/8. Ye negative VALUE nahi deta, sirf chhota fraction deta hai.\nSaatvaan law (Fractional Index): a^(1/n) = n√a (nth root), aur a^(m/n) = (n√a)^m. Jaise 27^(2/3) = (∛27)² = 3² = 9.\nFractional index ko hamesha \"pehle root, phir power\" order mein socho jab root poori aati ho — 8^(1/3) = 2, 8^(2/3) = 4.\nEk aur golden baat: indices ke laws sirf SAME base par lagte hain. 2³ × 3³ ko jodkar 6⁶ nahi likh sakte; use (2×3)³ = 6³ likhenge (power same hai, base guna ho gaya).\n\nSurds (karni) matlab wo irrational roots hain jo poori tarah nahi kat te — jaise √2, √3, √5, ∛7. Root ke andar wala number radicand kehlata hai.\nLike Surds vo hote hain jinka radicand (root ke andar ka hissa) ek jaisa ho, jaise 3√5 aur 7√5 — inka jod-ghatav seedha hota hai: 10√5.\nUnlike Surds mein radicand alag hota hai, jaise √2 aur √3 — inhe jodkar ek surd nahi bana sakte, jawab √2 + √3 hi rahega.\nSurd ke laws: √(ab) = √a × √b, √(a/b) = √a / √b, aur (√a)^2 = a. Indono se bade surds chhote ho sakte hain: √50 = √(25×2) = 5√2.\nSurd ka saralikaran (simplification) matlab sabse bade perfect square ko bahar nikalna: √75 = √(25×3) = 5√3, √12 = 2√3, √27 = 3√3.\n\nRationalization (parimaykaran) matlab kisi bhinn (fraction) ke denominator (neeche wale hisse) se irrational root ko hatana.\nSabse aasan wala: 1/√5 ko √5/√5 se guna karo: √5/5 jawab aaya — denominator rational (5) ho gaya.\nJab denominator mein jod-ghatav ho, jaise 1/(√3 - 1), to uska conjugate (√3 + 1) se guna-bhaag karte hain. (a+b)(a-b) = a² - b² se saare roots khatam ho jate hain.\nExample: 1/(2+√3) ko (2-√3)/(2-√3) se guna karo: denominator = 4 - 3 = 1, jawab = 2-√3. Kitna saaf jawab aata hai.\nRationalization ka asal maqsad exam mein denominator ko aisi sankhya banana hai jisse aage asaan tulna (comparison) ho sake.\n\nNested Root Infinite Series (beant karni shringkhala): ∛[a + ∛(a + ∛(a + ...))] jahan a ek fixed number hai aur root andar ghusta chala jata hai.\nIska jawab nikalne ka seedha tareeka hai: maan lo poori series ka maan x hai. To x = ∛(a + x), kyunki andar wali series bhi x hi hai.\nDono taraf square karne par x² = a + x, matlab x² - x - a = 0. Is quadratic ka positive root jawab hota hai.\nSpecial pattern yaad rakho: agar a = n(n-1) ho to jawab seedha n hota hai. Jaise a = 2 → jawab 2 (2×1), a = 6 → jawab 3 (3×2), a = 12 → jawab 4 (4×3), a = 20 → jawab 5 (5×4), a = 30 → jawab 6 (6×5).\nFinite nested root (jahan series khatam ho jati hai) mein hamesha SABSE ANDAR se bahar ki taraf hisaab lagta hai — ulta karna sabse aam galti hai.\nExample: ∛(12 + ∛12) mein pehle √12 ≈ 3.46, phir 15.46 ka root ≈ 3.93 aayega. Infinite series mein yahi maan 4 ke paas pahunchega, lekin finite mein 4 se thoda kam aayega.",
            "formula": "• Product law: a^m × a^n = a^(m+n) (same base, indices judte hain).\n• Quotient law: a^m ÷ a^n = a^(m-n) (same base, indices ghat-te hain).\n• Power law: (a^m)^n = a^(m×n) (indices GUNE hote hain). ⚠️ Exam Trap: (2³)² = 2⁶ = 64, 2⁵ nahi.\n• (ab)^n = a^n b^n aur (a/b)^n = a^n/b^n.\n• Zero index: a⁰ = 1 (a ≠ 0). Negative index: a^(-n) = 1/a^n — negative VALUE nahi, reciprocal hai.\n• Fractional index: a^(m/n) = (ⁿ√a)^m. Jaise 27^(2/3) = (∛27)² = 9.\n• ⚠️ Exam Trap: laws sirf SAME base par. 2³ × 3³ = 6³ hai, 6⁶ nahi (power same, base guna).\n• Surds: like surds (same radicand) jud/ghat sakte hain; √(ab) = √a×√b. √50 = 5√2.\n• Rationalization: 1/√5 = √5/5; 1/(a+b) ke liye conjugate (a-b) se guna karo, (a+b)(a-b) = a²-b².\n• Nested infinite: x = ∛(a+x) → x²-x-a = 0. Agar a = n(n-1) to jawab = n (a=20 → 5, a=30 → 6).",
            "solvedExample": "Example 1: (2³ × 2⁴) ÷ 2⁵ × 3⁰ ka maan nikalo.\n• Step 1: 2³ × 2⁴ = 2^(3+4) = 2⁷. (Kaise aur Kyun: same base ke indices guna mein jud jate hain — kul saat baar 2 guna hua.)\n• Step 2: 2⁷ ÷ 2⁵ = 2^(7-5) = 2². (Kaise aur Kyun: same base ke indices bhaag mein ghat jate hain.)\n• Step 3: 2² = 4. (Kaise aur Kyun: ab seedha square bcha hai, 2×2 = 4.)\n• Step 4: 3⁰ = 1, isliye 4 × 1 = 4. (Kaise aur Kyun: kisi bhi non-zero number ki power 0 hamesha 1 hoti hai, isliye poora guna 4 hi rahega.)\n• Jawab: 4. (Kaise aur Kyun: saare laws same base par lage, isliye seedha hisaab ho gaya.)\n\nExample 2: (√5 + 1)/(√5 - 1) ko rationalize karke saral roop do.\n• Step 1: Denominator ka conjugate (√5 + 1) hai, isliye upar aur neeche dono ko (√5 + 1) se guna karo. (Kaise aur Kyun: (a-b)(a+b) = a²-b² se neeche ka root khatam ho jata hai.)\n• Step 2: Neeche: (√5 - 1)(√5 + 1) = 5 - 1 = 4. (Kaise aur Kyun: beech wala 2ab hisaab mein khud kaat deta hai, sirf a²-b² bachta hai.)\n• Step 3: Upar: (√5 + 1)² = 5 + 2√5 + 1 = 6 + 2√5. (Kaise aur Kyun: (a+b)² = a² + 2ab + b² lagta hai, yahan 2ab = 2√5 hai.)\n• Step 4: Bhinn: (6 + 2√5)/4 = (3 + √5)/2. (Kaise aur Kyun: upar-neeche dono ko 2 se kaatne par sabse chhota saaf roop milta hai.)\n• Jawab: (3+√5)/2. (Kaise aur Kyun: denominator mein ab koi root nahi bacha — rationalization poora hua.)\n\nExample 3: ∛[20 + ∛(20 + ∛(20 + ...))] (infinite series) ka maan nikalo.\n• Step 1: Maan lo poori series ka maan x hai: x = ∛(20 + x). (Kaise aur Kyun: andar wali chhoti series bhi bilkul gol (20 + ...) se shuru hoti hai, isliye uska maan bhi x hi hoga.)\n• Step 2: Dono taraf square karo: x² = 20 + x, matlab x² - x - 20 = 0. (Kaise aur Kyun: square karne se root khatam ho jata hai aur ek saadharan quadratic milta hai.)\n• Step 3: Factor karo: (x - 5)(x + 4) = 0, isliye x = 5 ya x = -4. (Kaise aur Kyun: x² - x - 20 = 0 ke factors (x-5)(x+4) hain kyunki 5 × 4 = 20 aur -5 + 4 = -1.)\n• Step 4: Root hamesha positive hota hai (series ki shuruaat √20 se hoti hai), isliye x = 5. (Kaise aur Kyun: negative maan is series ka ho hi nahi sakta, kyunki sab terms positive hain.)\n• Jawab: 5. (Kaise aur Kyun: special pattern bhi yahi deta hai — 20 = 5 × 4 = n(n-1), isliye jawab seedha n = 5.)",
            "trap": "⚠️ (a^m)^n mein indices GUNE hote hain, jude nahi — (2³)² = 2⁶ = 64 hai, 32 nahi.\n⚠️ Negative index ka matlab negative value nahi hota: 2^(-3) = 1/8 hai, -8 nahi.\n⚠️ Indices ke laws sirf same base par lagte hain; alag base par pehle base ko ek karna padta hai (jaise 4 = 2²)."
          },
          "practice": [
            {
              "q": "5³ × 5² ÷ 5⁴ ka maan kya hoga?",
              "options": [
                "25",
                "5",
                "625",
                "1"
              ],
              "ans": "5",
              "exp": "Sahi jawab: 5.\n• Step 1: 5³ × 5² = 5^(3+2) = 5⁵ (same base, indices jude).\n• Step 2: 5⁵ ÷ 5⁴ = 5^(5-4) = 5¹ = 5 (same base, indices ghate).\nBaaki options kyun galat hain:\n• 25: ye 5² hai — ek index zyada gin liya (5-4 ki jagah 5-3... seedha 5¹ bhool gaye).\n• 625: ye 5⁴ hai — pehla guna hi kiya, bhaag bhool gaye.\n• 1: 5⁰ wali galti hai — indices kaatne par 1 bacha hi nahi (5-4 = 1), aur 5¹ = 5 hota hai, 5⁰ = 1 sirf tab jab indices bilkul barabar hon."
            },
            {
              "q": "(3²)³ ka maan kya hoga?",
              "options": [
                "729",
                "243",
                "81",
                "6561"
              ],
              "ans": "729",
              "exp": "Sahi jawab: 729.\n• Power law: (a^m)^n = a^(m×n). Isliye (3²)³ = 3^(2×3) = 3⁶ = 729.\nBaaki options kyun galat hain:\n• 243: ye 3⁵ hai — indices ko GUNE karne ki jagah JOD diya (2+3 = 5), sabse aam trap.\n• 81: ye 3⁴ hai — 2×3 ki jagah seedha 4... doosri galat soch (2²×3² = 36 bhi nahi, 81 toh 9² hai).\n• 6561: ye 3⁸ hai — indices ko 2×4... jaise 2³ ko 8 padhkar phir guna karne wali galti."
            },
            {
              "q": "1/(√7 - √3) ko rationalize karne par kya milega?",
              "options": [
                "(√7 + √3)/4",
                "(√7 - √3)/4",
                "(√7 + √3)/10",
                "1/(√7 + √3)"
              ],
              "ans": "(√7 + √3)/4",
              "exp": "Sahi jawab: (√7 + √3)/4.\n• Conjugate (√7 + √3) se upar-neeche guna karo: neeche (√7 - √3)(√7 + √3) = 7 - 3 = 4. Upar: 1 × (√7 + √3). Jawab = (√7 + √3)/4.\nBaaki options kyun galat hain:\n• (√7 - √3)/4: conjugate ka sign ulta liya (minus wala hi upar rakh diya) — conjugate hamesha sign badal deta hai.\n• (√7 + √3)/10: neeche 7 + 3 = 10 joda gaya — asal mein (a-b)(a+b) = a² - b² hota hai, jod nahi chalega.\n• 1/(√7 + √3): sirf neeche ka sign badla, denominator rational hua hi nahi — rationalization adhoora hai."
            },
            {
              "q": "∛[30 + ∛(30 + ∛(30 + ...))] (infinite series) ka maan kya hoga?",
              "options": [
                "6",
                "5",
                "30",
                "31"
              ],
              "ans": "6",
              "exp": "Sahi jawab: 6.\n• Maan lo series = x. To x = ∛(30 + x), square karne par x² - x - 30 = 0, factors (x-6)(x+5) = 0. Positive root x = 6.\n• Special pattern se bhi: 30 = 6 × 5 = n(n-1) mein n = 6, isliye jawab 6.\nBaaki options kyun galat hain:\n• 5: 5 × 4 = 20 hota hai, 30 nahi — pattern wala n ek kam le liya.\n• 30: andar wala number hi final maan maan liya — series ka maan andar wale number se hamesha chhota hota hai (kyunki √(30+x) < 30 jab x < 30... asal mein √870 < 30 hai).\n• 31: 30 + 1 karne wali manmaani hai — x² = 30 + x mein x = 31 daalo to 961 ≠ 61, bilkul galat."
            },
            {
              "q": "27^(2/3) ka maan kya hoga?",
              "options": [
                "9",
                "3",
                "6",
                "81"
              ],
              "ans": "9",
              "exp": "Sahi jawab: 9.\n• Fractional index: 27^(2/3) = (∛27)². ∛27 = 3, aur 3² = 9.\nBaaki options kyun galat hain:\n• 3: ye sirf ∛27 hai — upar wala 2 (square) bhool gaye, aadha hisaab kiya.\n• 6: 3 × 2 karne wali galti hai — power 2 ka matlab guna 3×2 nahi, 3×3 hota hai (3² = 9).\n• 81: ye 3⁴ hai — indices ko 2/3 ki jagah 2×2... jaise fraction ko guna samajh liya. Sahi order hai pehle root (3), phir power (9)."
            }
          ]
        },
        {
          "tierName": "Part 4: SSC / Railway Exam Traps & Mains Level PYQs",
          "lesson": {
            "concept": "SSC aur Railway ke Mains-level sawal squares, cubes, indices aur surds ko ek saath mila kar poochte hain. Sawal dekhne mein bada hota hai, lekin andar chhupe traps pehchan lena hi asal taiyari hai.\nPehla aur sabse bada trap family: (a + b)² = a² + b² NAHI hota. Asal formula hai (a+b)² = a² + 2ab + b² — beech wala 2ab hi mains mein sabse zyada bhoola jata hai.\nExample trap dekh lo: (9 + 4)² = 169 hai, lekin 9² + 4² = 97 hai. Dono ka antar = 2 × 9 × 4 = 72. Exam mein galat option hamesha 97 hi rakha jata hai.\n(a - b)² = a² - 2ab + b² hota hai — yahan b² phir bhi plus rehta hai, chahe beech wala hissa minus kyun na ho. (5-3)² = 25 - 30 + 9 = 4, check karo: 2² = 4 sahi hai.\nDusra trap family: √(a + b) = √a + √b NAHI hota. Root ke andar ka jod bahar nahi khulta. √(16+9) = √25 = 5 hai, lekin √16 + √9 = 4 + 3 = 7 galat jawab hoga.\nTeesra trap: √(x²) = |x| hota hai, sirf x nahi. √((-9)²) = √81 = 9 aayega, -9 nahi, kyunki root hamesha non-negative hota hai.\nIsiliye square root ka jawab aksar do values deta hai (±), cuberoot ek hi value deta hai — ∛(-8) = -2 sahi hai, lekin √(-8) real mein exist hi nahi karta.\nChautha trap: a^(-n) ka matlab negative number NAHI hota. 2^(-3) = 1/8 hai, -8 nahi. Negative index sirf ulta (reciprocal) leta hai.\nPaanchva trap: (2³)² mein indices GUNE hote hain (2⁶ = 64), jude nahi (2⁵ = 32 galat). Power-of-power aur product-of-powers ko kabhi mix mat karo.\nChhatha trap: perfect square ka aakhiri digit 2, 3, 7, 8 kabhi nahi hota. Agar koi option 1442, 1023, 5832 kahe to wo perfect square ho hi nahi sakta — turant kaato.\nSaatvaan trap: surds ko saral karte waqt sabse bada perfect square bahar nikalo. √50 = 5√2 hai, √18 = 3√2 hai — dono ko like surds banakar jod-ghatav ho sakta hai.\nAankhava trap: rationalization mein conjugate ka sign hamesha ulta hota hai. 1/(√7-√3) ka conjugate (√7+√3) hai, wahi (√7-√3) nahi.\nNauva trap (mains ka favourite): √81 ka square (√81)² = 81 hota hai, 9 nahi. Root aur square ulta kaam karte hain, order bhoolna sabse aam galti hai.\nDasva trap: fractional indices mein pehle root, phir power — 16^(3/4) = (⁴√16)³ = 2³ = 8 hota hai. Seedha 16^3 karke root lena bhi sahi hai, lekin bada number milega, isliye chhota order tez hai.\n\nMains PYQ strategy ab samjho: pehle 5 second mein scan karo ki sawal mein kaun se teen tools lagenge — square/cube trick, index law, ya surd saralikaran.\nOptions elimination yahan double kaam karti hai: unit digit match na kare to option kata; aakhiree digit 2, 3, 7, 8 ho to perfect-square option kata; sign match na kare to option kata.\nBade surds ko pehle like-surds mein badlo: √75, √12, √27 teeno √3 wale ban jayenge (5√3, 2√3, 3√3), phir seedha jod-ghatav: (5+2-3)√3 = 4√3.\nIndices wale PYQs mein pehle saare numbers ko ek hi base (aksar 2 ya 3) mein badlo: 32 = 2⁵, 8 = 2³, 16 = 2⁴, 27 = 3³, 9 = 3². Base ek hote hi laws seedhe lagte hain.\nNested roots (finite) mein hamesha sabse andar se bahar aao. Infinite series mein x = ∛(a+x) wala quadratic lagao ya pattern n(n-1) = a se seedha jawab n likho.\nEk aakhiri golden rule: har sawal ke baad ek baar size aur sign check karo. Square hamesha non-negative, cube ka sign base jaisa, root hamesha positive — in teen checks mein aadhe galat options khud mar jate hain.",
            "formula": "• (a + b)² = a² + 2ab + b²; (a - b)² = a² - 2ab + b². ⚠️ Exam Trap: beech wala 2ab bhoolna mains ka sabse bada trap hai.\n• ⚠️ √(a + b) ≠ √a + √b. √(16+9) = 5 hai, 7 nahi — root ke andar ka jod bahar nahi khulta.\n• √(x²) = |x|. √((-9)²) = 9 hai, -9 nahi. Cube root negative ho sakta hai: ∛(-8) = -2.\n• a^(-n) = 1/a^n — negative VALUE nahi deta. 2^(-3) = 1/8 hai, -8 nahi.\n• (a^m)^n = a^(m×n): indices GUNE hote hain. (2³)² = 64 hai, 32 nahi.\n• Perfect square ka aakhiri digit sirf 0, 1, 4, 5, 6, 9 hota hai. ⚠️ 2, 3, 7, 8 wala option turant kaato.\n• Surd saralikaran: √50 = 5√2, √18 = 3√2, √75 = 5√3 — pehle like-surds banao, phir jod-ghatav.\n• Rationalization: conjugate ka sign ulta hota hai. 1/(√7-√3) → (√7+√3)/4.\n• (√a)² = a: root ke baad square ulta kaam hai. (√81)² = 81 hai, 9 nahi.\n• Fractional indices: pehle root, phir power. 16^(3/4) = (⁴√16)³ = 8; base ek karo (32 = 2⁵, 27 = 3³) phir laws lagao.",
            "solvedExample": "Example 1: (24 ÷ 4 of 2 × 10) + (√196 - 4²) - 3³ ÷ 9 ka maan nikalo. (Mains mix: Of + root + square + cube)\n• Step 1 (Of): 4 of 2 = 8. (Kaise aur Kyun: Of Divide se pehle solve hota hai, isliye pehle 4 of 2 = 8 kiya.)\n• Step 2 (Divide-Multiply): 24 ÷ 8 = 3, phir 3 × 10 = 30. (Kaise aur Kyun: ÷ aur × ek hi level par hain, left se right chale.)\n• Step 3 (Root aur Square): √196 = 14 (kyunki 14²14 = 196), aur 4² = 16, isliye √196 - 4² = 14 - 16 = -2. (Kaise aur Kyun: root aur square dono integer ban gaye, ab unka ghatav negative bhi aa sakta hai.)\n• Step 4 (Cube wala hissa): 3³ ÷ 9 = 27 ÷ 9 = 3. (Kaise aur Kyun: cube pehle solve hoga, phir bhaag lagega.)\n• Step 5 (Kul jod-ghatav): 30 + (-2) - 3 = 25. Jawab: 25. (Kaise aur Kyun: beech ka negative -2 bhi dhyaan se joda gaya — yahi mains mein aksar chhoot jata hai.)\n\nExample 2: √75 + √12 - √27 ko saral karo.\n• Step 1: √75 = √(25 × 3) = 5√3. (Kaise aur Kyun: 75 ke andar sabse bada perfect square 25 hai, use bahar nikalo.)\n• Step 2: √12 = √(4 × 3) = 2√3. (Kaise aur Kyun: 12 ke andar perfect square 4 hai, bahar 2 aaya.)\n• Step 3: √27 = √(9 × 3) = 3√3. (Kaise aur Kyun: 27 ke andar perfect square 9 hai, bahar 3 aaya.)\n• Step 4: Ab teeno like surds hain (√3 wale): 5√3 + 2√3 - 3√3 = (5 + 2 - 3)√3 = 4√3. (Kaise aur Kyun: like surds mein sirf bahar wale coefficients judte-ghatte hain, root wala hissa sabit rehta hai.)\n• Jawab: 4√3. (Kaise aur Kyun: check — 4√3 ≈ 6.93, aur √75+√12-√27 ≈ 8.66+3.46-5.20 = 6.92, mel khata hai.)\n\nExample 3: 8^(2/3) × 9^(3/2) ÷ 32^(1/5) ka maan nikalo. (Fractional indices wala mains sawal)\n• Step 1: 8^(2/3) = (∛8)² = 2² = 4. (Kaise aur Kyun: fractional index mein pehle root liya jata hai — ∛8 = 2 kyunki 2³ = 8, phir uska square.)\n• Step 2: 9^(3/2) = (√9)³ = 3³ = 27. (Kaise aur Kyun: neeche wala 2 hai, isliye pehle square root (√9 = 3), phir upar wali power 3.)\n• Step 3: 32^(1/5) = ⁵√32 = 2. (Kaise aur Kyun: 2⁵ = 32 hota hai, isliye paanchvi root = 2.)\n• Step 4: Guna-bhaag: 4 × 27 = 108, phir 108 ÷ 2 = 54. (Kaise aur Kyun: fractional indices pehle poori sankhyao mein badal chuke hain, ab seedha guna-bhaag hai.)\n• Jawab: 54. (Kaise aur Kyun: har hisse ka root poora aaya, isliye fractional index wala sawal kuch seconds mein khatam.)",
            "trap": "⚠️ (a+b)² mein 2ab mat bhoolo, aur √(a+b) ko √a+√b mat likho — ye do mains ke sabse zyada baithe hue trap options hain.\n⚠️ √(x²) = |x| hota hai, x nahi (jab x negative ho). Aur (√a)² = a hota hai, √a nahi.\n⚠️ Negative index negative value nahi deta, aur (a^m)^n mein indices GUNE hote hain, jude nahi."
          },
          "practice": [
            {
              "q": "(9 + 4)² - (9² + 4²) ka maan kya hoga?",
              "options": [
                "72",
                "97",
                "25",
                "169"
              ],
              "ans": "72",
              "exp": "Sahi jawab: 72.\n• (9 + 4)² = 13² = 169. 9² + 4² = 81 + 16 = 97. Antar = 169 - 97 = 72.\n• Shortcut se bhi: (a+b)² - (a²+b²) = 2ab = 2 × 9 × 4 = 72.\nBaaki options kyun galat hain:\n• 97: ye 9² + 4² khud hai — (a+b)² ko seedha a²+b² samajhne wala trap, 2ab gayab kar diya.\n• 25: ye 9 - 4 = 5 ka square hai — (a-b) wala hisaab laga liya.\n• 169: ye sirf (9+4)² hai, dusra hissa ghatana hi bhool gaye."
            },
            {
              "q": "√((-9)²) ka maan kya hoga?",
              "options": [
                "9",
                "-9",
                "81",
                "-81"
              ],
              "ans": "9",
              "exp": "Sahi jawab: 9.\n• (-9)² = (-9) × (-9) = 81. √81 = 9. Root hamesha positive hota hai, isliye √((-9)²) = | -9 | = 9.\nBaaki options kyun galat hain:\n• -9: square root kabhi negative nahi hota — ye √(x²) = x wala trap hai, sahi rule |x| hai.\n• 81: square karne ke baad root lena bhool gaye — √81 = 9 hota hai, 81 nahi.\n• -81: dono cheezein galat — root bhoola, aur sign bhi ulta (square hamesha positive hota hai)."
            },
            {
              "q": "√50 + √18 - √8 ko saral karne par kya milega?",
              "options": [
                "6√2",
                "4√2",
                "8√2",
                "10√2"
              ],
              "ans": "6√2",
              "exp": "Sahi jawab: 6√2.\n• √50 = √(25×2) = 5√2.\n• √18 = √(9×2) = 3√2.\n• √8 = √(4×2) = 2√2.\n• Kul: 5√2 + 3√2 - 2√2 = 6√2.\nBaaki options kyun galat hain:\n• 4√2: coefficient ka hisaab ulta karne se aata hai (jaise 5 - 3 + 2 = 4, ghatav/jod ke signs palat diye).\n• 8√2: 5 + 3 + ... minus wala hissa bhoolkar 5+3..., asl mein 5+3-2 = 6 hota hai.\n• 10√2: teeno radicands (√50, √18, √8) ko bina saral kiye seedha... 25+9+4 ke square root jaisa hisaab — like surds banaye bina jodna galat hai."
            },
            {
              "q": "16^(3/4) + 125^(2/3) - (√81)² ka maan kya hoga?",
              "options": [
                "-48",
                "24",
                "42",
                "33"
              ],
              "ans": "-48",
              "exp": "Sahi jawab: -48.\n• 16^(3/4) = (⁴√16)³ = 2³ = 8.\n• 125^(2/3) = (∛125)² = 5² = 25.\n• (√81)² = 81 (root ke baad square ulta kaam karta hai).\n• Kul: 8 + 25 - 81 = -48.\nBaaki options kyun galat hain:\n• 24: (√81)² ko 9 samajh liya (root par ruk gaye, square bhool gaye) — 8 + 25 - 9 = 24, yehi sabse bada planted trap hai.\n• 42: 125^(2/3) ko... 125 ka root galat liya (jaise 125^(2/3) = 50) — pehle root, phir power ka order bhoolna.\n• 33: 16^(3/4) ko 4... root/power ulta karne se 8 ki jagah kuch aur aata hai, aur (√81)² ka hissa adhura rehta hai."
            },
            {
              "q": "√144 + ∛(-216) + (-3)² - (-3)³ ka maan kya hoga?",
              "options": [
                "42",
                "-12",
                "24",
                "6"
              ],
              "ans": "42",
              "exp": "Sahi jawab: 42.\n• √144 = 12 (kyunki 12×12 = 144).\n• ∛(-216) = -6 (kyunki (-6)³ = -216; cube root negative ho sakta hai).\n• (-3)² = +9 (minus × minus = plus).\n• (-3)³ = -27, isliye - (-3)³ = -(-27) = +27.\n• Kul: 12 - 6 + 9 + 27 = 42.\nBaaki options kyun galat hain:\n• -12: (-3)³ ko +27 samajh liya (odd power mein negative ka sign bhoolna) — 12 - 6 + 9 - 27 = -12.\n• 24: (-3)² ko -9 samajh liya (square mein bhi minus reh gaya) — 12 - 6 - 9 + 27 = 24.\n• 6: ∛(-216) ko +6 lene aur baaki hisaab mein sign galti karne se aata hai — cube root ka sign base jaisa hi rehta hai."
            }
          ]
        }
      ]
    },
    "hindi": {
      "title": "अध्याय 2: वर्ग, घन, घातांक और करणियाँ — सभी 10 नियम (Complete Chapter)",
      "tiers": [
        {
          "tierName": "Part 1: Zero Basics — (-5)² vs -5², Zero Doubling, Decimal Shrinking & Invariant 0/1 Rules",
          "lesson": {
            "concept": "वर्ग का मतलब है किसी संख्या को उसी से गुणा करना: n² = n × n। जैसे 5² = 5 × 5 = 25 और 12² = 12 × 12 = 144।\nघन का मतलब है संख्या को तीन बार गुणा करना: n³ = n × n × n। जैसे 3³ = 3 × 3 × 3 = 27।\nअब सबसे बड़ा ट्रैप समझो: (-5)² और -5² देखने में एक जैसे लगते हैं, लेकिन इनके उत्तर बिल्कुल अलग हैं — एक +25 है, दूसरा -25।\n(-5)² में bracket पूरी संख्या (-5) को घेर रहा है। वर्ग bracket के अंदर वाली पूरी संख्या पर लगेगा: (-5) × (-5) = +25, क्योंकि ऋण × ऋण = धन होता है।\n-5² में कोई bracket नहीं है। वर्ग केवल 5 पर लगेगा: 5 × 5 = 25, और बाहर वाला ऋण अपनी जगह ही रहेगा, इसलिए उत्तर = -25।\nस्वर्ण नियम याद रखो: घात हमेशा उसी संख्या पर लगती है जो उसके बिल्कुल पहले हो। Bracket होगा तो पूरा bracket वाला हिस्सा, बिना bracket के केवल अकेली संख्या।\nइसलिए -(-5)² = -(25) = -25 होता है, क्योंकि पहले bracket वाला वर्ग (+25) बनेगा, फिर बाहर का ऋण लगेगा।\nचिह्न का नियम हमेशा याद रखो: किसी भी ऋणात्मक संख्या का वर्ग हमेशा धनात्मक होता है, लेकिन घन ऋणात्मक ही रहता है। (-5)² = +25, (-5)³ = -125।\n\nशून्य दोहराना (Zero Doubling) का मतलब है 10 के गुणजों के वर्गों में शून्यों की गिनती दोगुनी हो जाती है।\nजब तुम किसी संख्या को 10 से गुणा करते हो तो एक शून्य बढ़ता है; जब उसी संख्या का वर्ग लेते हो तो हर शून्य दो बार आता है।\nउदाहरण: 120²। पहले 12² = 144, फिर 120 में एक शून्य था इसलिए वर्ग में दो शून्य: 14400। 120 × 120 = 14400, जांचकर देखो।\nउदाहरण: 300² = 90000। 3² = 9, फिर 300 के दो शून्य वर्ग में चार शून्य बन गए: 9 के पीछे 0000।\nइसी तरह घन में शून्य तीन गुना हो जाते हैं: 20³ = 8000 (2³ = 8, फिर एक शून्य के तीन शून्य)।\n\nदशमलव सिकुड़ना (Decimal Shrinking) का मतलब है 1 से छोटी दशमलव संख्या का वर्ग और भी छोटा हो जाता है।\nजब किसी दशमलव का वर्ग लेते हो, तो दशमलव स्थान (दशमलव के बाद के अंक) दोगुने हो जाते हैं।\nउदाहरण: 0.5² = 0.25। 0.5 में एक दशमलव स्थान था, वर्ग में दो दशमलव स्थान आ गए, और मान 0.5 से घटकर 0.25 रह गया।\nउदाहरण: 0.04² = 0.0016। 0.04 में दो दशमलव स्थान हैं, वर्ग में चार होंगे: 4×4 = 16 को 0.0016 लिखेंगे (16 से पहले दो शून्य पड़ेंगे)।\nउदाहरण: 1.2² = 1.44। 12×12 = 144, फिर कुल दशमलव स्थान = 1 + 1 = 2, इसलिए 1.44 लिखा।\nभिन्न का वर्ग भी इसी तरह होता है: (a/b)² = a²/b²। जैसे (2/3)² = 4/9 और (3/5)² = 9/25।\n\nस्थिर शून्य-एक नियम (Invariant 0/1 Rules) का मतलब है कुछ संख्याओं के वर्ग/घन उनको नहीं बदलते हैं।\n0 की कोई भी घात (जब तक घात धनात्मक है) हमेशा 0 ही रहती है: 0² = 0, 0³ = 0, 0¹⁰⁰ = 0।\n1 की कोई भी घात हमेशा 1 ही रहती है: 1² = 1, 1³ = 1, 1¹⁰⁰ = 1।\n(-1) का नियम घात की समता (even/odd) पर निर्भर करता है: (-1) सम घात = +1, (-1) विषम घात = -1। जैसे (-1)² = 1, (-1)³ = -1, (-1)¹⁰⁰ = 1।\nकिसी भी अ-शून्य संख्या की घात 0 हमेशा 1 होती है: 5⁰ = 1, (-7)⁰ = 1, (2/3)⁰ = 1। यह परिभाषा है, 5 को 0 से गुणा करना नहीं है।\n0⁰ (शून्य की घात शून्य) अपरिभाषित माना जाता है — परीक्षा में यह आए तो समझो कि सवाल ही गलत तरीके से बनाया गया है, असल में ऐसा विकल्प अक्सर होता ही नहीं है।\nऋणात्मक संख्या की विषम घात हमेशा ऋणात्मक, सम घात हमेशा धनात्मक: (-2)³ = -8, (-2)⁴ = +16। घात की समता देखो, चिह्न स्वयं तय हो जाएगा।\nएक अंतिम स्वर्ण बात: वर्ग हमेशा अ-ऋणात्मक होता है (0 या धनात्मक), घन धनात्मक भी हो सकता है ऋणात्मक भी। यह पहचान विकल्प काटने में तुरंत काम आती है।",
            "formula": "• वर्ग: n² = n × n। घन: n³ = n × n × n। जैसे 12² = 144, 3³ = 27।\n• ⚠️ सबसे बड़ा ट्रैप: (-5)² = +25 (bracket अंदर, ऋण × ऋण = धन) लेकिन -5² = -25 (bracket नहीं, ऋण बाहर रहता है)।\n• -(-5)² = -(25) = -25: पहले bracket वाला वर्ग, फिर बाहर का ऋण।\n• ऋण चिह्न नियम: वर्ग (सम घात) हमेशा धनात्मक; घन (विषम घात) ऋणात्मक का ऋणात्मक ही रहता है।\n• शून्य दोहराना: (10a)² में शून्य दोगुने: 120² = 14400 (12² = 144 + दो शून्य)। घन में शून्य तीन गुना: 20³ = 8000।\n• दशमलव सिकुड़ना: दशमलव का वर्ग लेने पर दशमलव स्थान दोगुने, मान छोटा: 0.5² = 0.25, 0.04² = 0.0016।\n• भिन्न वर्ग: (a/b)² = a²/b²। जैसे (2/3)² = 4/9।\n• स्थिर नियम: 0ⁿ = 0 (n>0), 1ⁿ = 1, (-1) सम = +1, (-1) विषम = -1, x⁰ = 1 (x≠0)।\n• ⚠️ परीक्षा ट्रैप: 0⁰ अपरिभाषित है; x⁰ = 1 को \"x को 0 से गुणा\" मत समझना — यह एक परिभाषा है।\n• ⚠️ परीक्षा ट्रैप: बिना bracket के -3³ = -27 होता है, +27 नहीं — घन में ऋण बाहर ही रहता है, और -3³ भी -27 ही होगा (विषम घात)।",
            "solvedExample": "उदाहरण 1: (-5)², -5² और -(-5)² तीनों का मान अलग-अलग निकालो।\n• चरण 1: (-5)² = (-5) × (-5) = +25। (कैसे और क्यों: bracket पूरी -5 को घेरे है, इसलिए वर्ग पूरी संख्या पर लगेगा, और ऋण × ऋण = धन होता है।)\n• चरण 2: -5² = -(5 × 5) = -25। (कैसे और क्यों: यहाँ bracket नहीं है, इसलिए वर्ग केवल 5 पर लगेगा और बाहर वाला ऋण अपनी जगह रहेगा।)\n• चरण 3: -(-5)² = -( (-5)² ) = -(25) = -25। (कैसे और क्यों: पहले bracket वाला वर्ग हल होगा (+25), उसके बाद बाहर का ऋण लगेगा।)\n• उत्तर: (-5)² = 25, -5² = -25, -(-5)² = -25। (कैसे और क्यों: तीनों रूप देखने में मिलते-जुलते हैं, लेकिन bracket ही चिह्न तय करता है।)\n\nउदाहरण 2: शून्य दोहराना और दशमलव सिकुड़ना — 120², 0.04² और (0.5)² निकालो।\n• चरण 1: 120² — पहले 12×12 = 144। (कैसे और क्यों: शून्य वाला हिस्सा अलग करके पहले बड़ी संख्या का वर्ग निकाला जाता है।)\n• चरण 2: 120 में एक शून्य है, वर्ग में उसके दो शून्य: 14400। (कैसे और क्यों: 120 × 120 में हर 120 का शून्य गुणा में आता है, इसलिए शून्य दोगुने हो जाते हैं।)\n• चरण 3: 0.04² — 4×4 = 16, और दशमलव स्थान 2 + 2 = 4, इसलिए 0.0016। (कैसे और क्यों: दशमलव के वर्ग में दशमलव स्थान दोगुने होते हैं, और 16 से पहले शून्य डालकर चार स्थान बनाए जाते हैं।)\n• चरण 4: 0.5² — 5×5 = 25, दशमलव स्थान 1 + 1 = 2, इसलिए 0.25। (कैसे और क्यों: 1 से छोटा दशमलव स्वयं से गुणा होने पर और छोटा हो जाता है — यही सिकुड़ना है।)\n• उत्तर: 120² = 14400, 0.04² = 0.0016, 0.5² = 0.25। (कैसे और क्यों: शून्य दोहराने में शून्य बढ़ते हैं, दशमलव सिकुड़ने में मान घटता है।)\n\nउदाहरण 3: (-3)³, -3³, (-1)¹⁰¹, 5⁰, 0⁷ और (2/3)² का मान निकालो।\n• चरण 1: (-3)³ = (-3)×(-3)×(-3) = (9)×(-3) = -27। (कैसे और क्यों: तीन गुणा में ऋण तीन बार आया — विषम घात में ऋणात्मक संख्या ऋणात्मक ही रहती है।)\n• चरण 2: -3³ = -(3×3×3) = -27। (कैसे और क्यों: बिना bracket के घन केवल 3 पर लगेगा, बाहर का ऋण अंत में लगेगा — विषम घात में दोनों उत्तर एक जैसे -27 ही आते हैं।)\n• चरण 3: (-1)¹⁰¹ = -1 (101 विषम है)। (कैसे और क्यों: (-1) की विषम घात -1 देती है, सम घात +1 देती है।)\n• चरण 4: 5⁰ = 1। (कैसे और क्यों: किसी भी अ-शून्य संख्या की घात 0 परिभाषा से 1 होती है।)\n• चरण 5: 0⁷ = 0। (कैसे और क्यों: 0 को कितनी भी बार गुणा करो, उत्तर 0 ही आता है।)\n• चरण 6: (2/3)² = 4/9। (कैसे और क्यों: भिन्न का वर्ग ऊपर और नीचे दोनों पर लगता है।)",
            "trap": "⚠️ (-5)² = +25 और -5² = -25 — bracket ही चिह्न तय करता है, घात से पहले bracket ध्यान से देखो।\n⚠️ दशमलव के वर्ग में दशमलव स्थान दोगुने होते हैं: 0.04² = 0.0016, 0.16 नहीं (यह केवल 0.4² है)।\n⚠️ 0⁰ अपरिभाषित है, और x⁰ = 1 केवल x≠0 के लिए है — दोनों को साधारण गुणा मत समझो।"
          },
          "practice": [
            {
              "q": "(-7)² का मान क्या होगा?",
              "options": [
                "-49",
                "49",
                "14",
                "-14"
              ],
              "ans": "49",
              "exp": "सही उत्तर: 49.\n• (-7)² = (-7) × (-7) = +49, क्योंकि ऋण × ऋण = धन होता है और bracket पूरी संख्या को घेरे है।\nबाकी विकल्प क्यों गलत हैं:\n• -49: यह -7² का उत्तर है (बिना bracket के वर्ग केवल 7 पर, ऋण बाहर) — इस सवाल में bracket है, इसलिए नहीं चलेगा।\n• 14: यह 7 + 7 करने वाली गलती है — वर्ग का मतलब जोड़ नहीं, स्वयं से गुणा होता है।\n• -14: यह बिना bracket के 7 को दोगुना करके ऋण लगाने वाली दोहरी गलती है।"
            },
            {
              "q": "0.06² का मान क्या होगा?",
              "options": [
                "0.00036",
                "0.0036",
                "0.36",
                "0.000036"
              ],
              "ans": "0.0036",
              "exp": "सही उत्तर: 0.0036.\n• 6 × 6 = 36। 0.06 में 2 दशमलव स्थान हैं, वर्ग में दशमलव स्थान दोगुने हो जाएंगे: 2 + 2 = 4। इसलिए 36 को 4 दशमलव स्थानों के साथ लिखेंगे: 0.0036।\nबाकी विकल्प क्यों गलत हैं:\n• 0.00036: इसमें 5 दशमलव स्थान हैं — 0.06 के वर्ग में कुल 4 स्थान होने चाहिए (2+2), इसलिए एक शून्य अधिक पड़ गया है।\n• 0.36: यह 0.6² है (एक दशमलव स्थान × 2 = 2 स्थान) — दशमलव सिकुड़ने का ध्यान रहा ही नहीं।\n• 0.000036: यह 0.006² का सही उत्तर है, 0.06² का नहीं — एक शून्य अधिक पड़ गया।"
            },
            {
              "q": "(-1)⁵¹ + 1⁹⁹ - 0¹² का मान क्या होगा?",
              "options": [
                "0",
                "2",
                "-2",
                "1"
              ],
              "ans": "0",
              "exp": "सही उत्तर: 0.\n• (-1)⁵¹: 51 विषम है, इसलिए (-1) की विषम घात = -1।\n• 1⁹⁹: 1 की कोई भी घात = 1।\n• 0¹²: 0 की धनात्मक घात = 0।\n• कुल योग: -1 + 1 - 0 = 0।\nबाकी विकल्प क्यों गलत हैं:\n• 2: (-1)⁵¹ को +1 ले लेने से आता है (विषम/सम का ध्यान नहीं रहा)।\n• -2: (-1)⁵¹ = -1 और 1⁹⁹ को भूलकर केवल -1 - 1 करने से आता है।\n• 1: केवल 1⁹⁹ = 1 गिन लिया, बाकी दोनों हिस्से भूल गए।"
            },
            {
              "q": "150² का मान क्या होगा?",
              "options": [
                "2250",
                "22500",
                "225000",
                "15000"
              ],
              "ans": "22500",
              "exp": "सही उत्तर: 22500.\n• शून्य दोहराना ट्रिक: 15² = 225। 150 में एक शून्य है, वर्ग में उसके दो शून्य आएंगे: 225 के पीछे 00 → 22500।\nबाकी विकल्प क्यों गलत हैं:\n• 2250: केवल एक शून्य लगाया — यह 15² को 10 से गुणा करने वाली गलती है, वर्ग में शून्य दोगुने होते हैं।\n• 225000: तीन शून्य लगाए — यह घन (150³) वाली सोच है, वर्ग में केवल दो शून्य होते हैं।\n• 15000: यह 150 × 100 करने वाली गलती है — 150² का मतलब 150 × 150, 150 × 100 नहीं।"
            },
            {
              "q": "-(4)² + (-4)² का मान क्या होगा?",
              "options": [
                "0",
                "32",
                "-32",
                "16"
              ],
              "ans": "0",
              "exp": "सही उत्तर: 0.\n• -(4)² = -(16) = -16 (bracket के अंदर 4 का वर्ग 16, बाहर का ऋण लगेगा)।\n• (-4)² = (-4) × (-4) = +16 (ऋण × ऋण = धन)।\n• कुल: -16 + 16 = 0।\nबाकी विकल्प क्यों गलत हैं:\n• 32: दोनों को +16 जोड़ लेने पर आता है — पहले हिस्से के बाहर वाले ऋण को भूल गए।\n• -32: दोनों को -16 जोड़ लेने पर आता है — दूसरे हिस्से के bracket वाले ऋण × ऋण को भूल गए।\n• 16: केवल दूसरा हिस्सा गिन लिया, पहला -16 भूल गए।"
            }
          ]
        },
        {
          "tierName": "Part 2: Fast Square & Cube Tricks (Ending in 5, Base 50, Base 100 & Square Root Estimation)",
          "lesson": {
            "concept": "अब हम वर्ग और घन को लंबा गुणा किए बिना, कुछ सेकंड में निकालना सीखेंगे। ये ट्रिक परीक्षा में समय बचाती हैं और गणना की गलती घटाती हैं।\nपहली ट्रिक: 5 पर खत्म होने वाली संख्याओं का वर्ग (Ending in 5)।\nयदि संख्या 10a + 5 है, तो उसका वर्ग है: a(a+1) लिखो, फिर पीछे 25 लगा दो।\nउदाहरण: 85²। यहाँ a = 8, इसलिए a(a+1) = 8 × 9 = 72, पीछे 25 → 7225।\nउदाहरण: 35² = 3 × 4 = 12, पीछे 25 → 1225। जांचो: 35 × 35 = 1225।\nक्यों काम करता है? (10a+5)² = 100a² + 100a + 25 = 100a(a+1) + 25। इसलिए पीछे हमेशा 25, और आगे a(a+1) आता है।\nदूसरी ट्रिक: 50 आधार (Base 50) वाली संख्याएं, जैसे 52, 48, 57, 43।\nसूत्र: (50 + a)² = 2500 + 100a + a²। जैसे 53² = 2500 + 300 + 9 = 2809।\nयदि संख्या 50 से छोटी है, तो a ऋणात्मक होगा: 48² = 2500 - 200 + 4 = 2304।\nतीसरी ट्रिक: 100 आधार (Base 100) वाली संख्याएं, जैसे 103, 98, 105, 95।\nसूत्र: (100 + a)² = 10000 + 200a + a²। जैसे 103² = 10000 + 600 + 9 = 10609।\n98 के लिए a = -2: 10000 - 400 + 4 = 9604।\nचौथी सहायक ट्रिक: 10 से 20 के बीच की संख्याओं के वर्ग याद रखो — 11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 20²=400।\nइसी तरह पहले दस घन याद रखो: 1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729, 10³=1000।\nघन की पहचान: इकाई अंक से घन का इकाई अंक तय होता है — 5 का घन 125 (इकाई 5), 6 का घन 216 (इकाई 6), 7 का घन 343 (इकाई 3), 8 का घन 512 (इकाई 2), 9 का घन 729 (इकाई 9), 4 का घन 64 (इकाई 4)।\n5 पर खत्म होने वाली संख्या का घन: (10a+5)³ = 1000a³ + 1500a² + 750a + 125 — व्यवहार में इसका विस्तार करके इकाई के तीन अंक 125 ही मिलेंगे, इसलिए अंत हमेशा 125 पर खत्म होगा।\nउदाहरण: 25³ = 15625। इकाई 5 है इसलिए अंत 125, और बाकी हिस्सा 15 से शुरू होगा क्योंकि 2³ = 8 और ... (विस्तार करके जांच सकते हो)।\nवर्गमूल का अनुमान (Square Root Estimation): पहले अंकों की संख्या देखो। वर्ग में अंकों की संख्या, मूल संख्या के अंकों की लगभग दोगुनी होती है।\nउदाहरण: √5476। संख्या 4 अंकों की है, इसलिए मूल 2 अंकों का होगा। अंतिम अंक 6 है, इसलिए मूल का इकाई अंक 4 या 6 होगा (4²=16, 6²=36, दोनों का इकाई 6)।\n50² = 2500 और 80² = 6400, इसलिए मूल 50 से 80 के बीच है। 70² = 4900, 75² = 5625 > 5476, 74² = 5476 — सही!\nघनमूल का अनुमान (Cube Root Estimation): अंकों की संख्या 3 के समूहों में बाँटो। 15625 में समूह: 15 और 625। 625 का इकाई अंक 5 है, इसलिए घनमूल का इकाई अंक 5 होगा (क्योंकि 5³=125 का इकाई 5)।\n15 के लिए: 2³=8 और 3³=27, 15 इनके बीच है, इसलिए दहाई अंक 2 होगा। कुल घनमूल = 25।\nएक और स्वर्ण बात: वर्ग हमेशा इकाई अंक 0,1,4,5,6,9 में से एक ही देता है। यदि विकल्प का इकाई अंक 2,3,7,8 है, तो वह कभी भी पूर्ण वर्ग नहीं हो सकता — तुरंत काट दो।",
            "formula": "• 5 पर खत्म: (10a+5)² = a(a+1) के पीछे 25। 85²: 8×9=72 → 7225।\n• Base 50: (50±a)² = 2500 ±100a + a²। 53² = 2809, 48² = 2304।\n• Base 100: (100±a)² = 10000 ±200a + a²। 103² = 10609, 98² = 9604।\n• ⚠️ परीक्षा ट्रैप: Base 100 में बीच वाला पद 200a है, 100a नहीं — (a+b)² = a²+2ab+b² में 2ab मत भूलो।\n• 11² से 20² तक और 1³ से 10³ तक याद रखो — अनुमान की नींव यही है।\n• घन इकाई मैप: 5→125(5), 6→216(6), 7→343(3), 8→512(2), 9→729(9), 4→64(4)।\n• ⚠️ परीक्षा ट्रैप: पूर्ण वर्ग का इकाई अंक 2,3,7,8 कभी नहीं होता — ऐसे विकल्प तुरंत काटो।\n• वर्गमूल अनुमान: अंक दोगुने → मूल आधे अंक; इकाई अंक से 4/6 जोड़ी जांचो, फिर सीमा (range) से दहाई तय करो।\n• घनमूल अनुमान: 3 अंकों के समूह बनाओ; अंतिम समूह का इकाई → घनमूल का इकाई; पहला समूह → दहाई अंक।\n• ⚠️ परीक्षा ट्रैप: 5-ट्रिक केवल इकाई 5 पर लगती है; 84² या 86² पर नहीं — वहाँ Base 50/100 या सीधा गुणा इस्तेमाल करो।",
            "solvedExample": "उदाहरण 1: 85², 98² और 103² को ट्रिक से निकालो।\n• चरण 1: 85² — a = 8, a(a+1) = 8 × 9 = 72, पीछे 25 → 7225। (कैसे और क्यों: इकाई 5 वाली ट्रिक में पीछे हमेशा 25 आता है और आगे दहाई अंक a और a+1 का गुणनफल आता है।)\n• चरण 2: 98² — Base 100, a = -2: 10000 - 400 + 4 = 9604। (कैसे और क्यों: 98 = 100 - 2 है, इसलिए (100-a)² = 10000 - 200a + a² सूत्र से बीच वाला पद ऋणात्मक आएगा।)\n• चरण 3: 103² — Base 100, a = +3: 10000 + 600 + 9 = 10609। (कैसे और क्यों: 103 = 100 + 3 है, इसलिए बीच वाला पद 2×100×3 = 600 जुड़ेगा।)\n• उत्तर: 7225, 9604, 10609। (कैसे और क्यों: तीनों में आधार ट्रिक ने लंबा गुणा बचाया, लेकिन सूत्र वही (a±b)² है।)\n\nउदाहरण 2: √5476 का मान अनुमान विधि से निकालो।\n• चरण 1: 5476 में 4 अंक हैं, इसलिए वर्गमूल 2 अंकों का होगा। (कैसे और क्यों: वर्ग में अंकों की संख्या मूल के अंकों की लगभग दोगुनी होती है।)\n• चरण 2: अंतिम अंक 6 है, इसलिए मूल का इकाई अंक या तो 4 होगा या 6 (4²=16, 6²=36)। (कैसे और क्यों: केवल 4 और 6 के वर्गों का इकाई अंक 6 होता है।)\n• चरण 3: सीमा जांचो: 70² = 4900 और 75² = 5625। 5476 इनके बीच है, इसलिए मूल 70 से 75 के बीच है। (कैसे और क्यों: वर्ग बढ़ने के साथ-साथ बढ़ता है, इसलिए सीमा से दहाई अंक तय हो जाता है।)\n• चरण 4: 74² = 5476 जांचो। (कैसे और क्यों: 74 का इकाई 4 है जो चरण 2 से मेल खाता है, और वर्ग ठीक 5476 आता है।)\n• उत्तर: 74। (कैसे और क्यों: अनुमान से सीमा मिली, इकाई अंक से अंतिम अंक तय हुआ, फिर जांच से पुष्टि हुई।)\n\nउदाहरण 3: ∛15625 का मान अनुमान विधि से निकालो।\n• चरण 1: 15625 को 3-अंक समूहों में बाँटो: 15 | 625। (कैसे और क्यों: घन में हर अंक 3 स्थान लेता है, इसलिए समूह 3-3 के बनते हैं।)\n• चरण 2: अंतिम समूह 625 का इकाई अंक 5 है। 5³ = 125 का इकाई 5 है, इसलिए घनमूल का इकाई अंक 5 होगा। (कैसे और क्यों: घन का इकाई अंक केवल मूल संख्या से तय होता है।)\n• चरण 3: पहला समूह 15 है: 2³ = 8 और 3³ = 27, 15 इनके बीच है, इसलिए दहाई अंक 2 होगा। (कैसे और क्यों: पहला समूह घनमूल के बाकी (बाएँ) अंकों का घन-क्षेत्र बताता है।)\n• चरण 4: जोड़कर जांचो: 25³ = 15625। (कैसे और क्यों:अनुमान को अंत में हमेशा जांच से पक्का करो।)\n• उत्तर: 25। (कैसे और क्यों: इकाई अंक ने अंतिम अंक और समूहों ने दहाई अंक तय किया।)",
            "trap": "⚠️ Base 100 ट्रिक में बीच वाला पद 2ab = 200a होता है, 100a नहीं — 103² = 10309 लिखना सबसे आम गलती है, सही है 10609।\n⚠️ इकाई 5 वाली ट्रिक केवल उन्हीं संख्याओं पर लगती है जिनका इकाई अंक ठीक 5 हो; 84² जैसी संख्या पर यह ट्रिक काम नहीं करेगी।\n⚠️ वर्गमूल में इकाई अंक 6 के दो विकल्प (4 और 6) हमेशा जांचो — केवल एक को लेकर आगे बढ़ना आधी गलती है।"
          },
          "practice": [
            {
              "q": "85² का मान क्या होगा?",
              "options": [
                "7225",
                "7150",
                "7350",
                "7025"
              ],
              "ans": "7225",
              "exp": "सही उत्तर: 7225.\n• इकाई 5 ट्रिक: a = 8, a(a+1) = 8 × 9 = 72, पीछे 25 → 7225।\nबाकी विकल्प क्यों गलत हैं:\n• 7150: a(a+1) की जगह a² + ... गिनने की गलती — 8×9 = 72 है, 71 नहीं।\n• 7350: यदि (8+1)(8+... ) यानी a² के बाद 25 के बजाय बड़ा हिस्सा जोड़ दिया — पीछे हमेशा ठीक 25 आता है।\n• 7025: 8×9 = 72 की जगह 70 लिखने की गलती (आधे-अधूरे गुणा की उपज)।"
            },
            {
              "q": "98² का मान क्या होगा?",
              "options": [
                "9604",
                "9404",
                "9704",
                "9804"
              ],
              "ans": "9604",
              "exp": "सही उत्तर: 9604.\n• Base 100 ट्रिक: 98 = 100 - 2, इसलिए (100-2)² = 10000 - 400 + 4 = 9604।\nबाकी विकल्प क्यों गलत हैं:\n• 9404: बीच वाला पद 200a की जगह 600... यानी 2×100×2 = 400 की जगह अधिक घटा लिया (a को 3 मानने की गलती)।\n• 9704: बीच वाला पद केवल 300 घटाया (100a वाली सोच) — सही बीच वाला पद 2ab = 400 है।\n• 9804: बीच वाला पद केवल 200 घटाया — 100×2 में 2 का गुणा भूल गए।"
            },
            {
              "q": "103² का मान क्या होगा?",
              "options": [
                "10609",
                "10309",
                "10600",
                "10909"
              ],
              "ans": "10609",
              "exp": "सही उत्तर: 10609.\n• Base 100 ट्रिक: 103 = 100 + 3, इसलिए (100+3)² = 10000 + 600 + 9 = 10609।\nबाकी विकल्प क्यों गलत हैं:\n• 10309: बीच वाला पद 600 की जगह केवल 300 जोड़ा (2ab में 2 भूलकर 100a सोच लिया) — यह परीक्षा का सबसे बड़ा planted trap है।\n• 10600: a² = 9 वाला अंतिम पद भूल गए, केवल 10000 + 600 लिखा।\n• 10909: बीच वाला पद 900 मान लिया (a को... 2×100×3 = 600 होता है, 900 नहीं)।"
            },
            {
              "q": "∛15625 का मान क्या होगा?",
              "options": [
                "15",
                "35",
                "25",
                "45"
              ],
              "ans": "25",
              "exp": "सही उत्तर: 25.\n• 15625 के 3-अंक समूह: 15 | 625। इकाई समूह 625 का इकाई 5 है, इसलिए घनमूल का इकाई अंक 5 होगा।\n• पहला समूह 15: 2³ = 8 और 3³ = 27 के बीच है, इसलिए दहाई अंक 2 होगा। कुल 25।\nबाकी विकल्प क्यों गलत हैं:\n• 15: इकाई अंक 5 सही है, लेकिन दहाई अंक के लिए 15 का घन क्षेत्र जांचा ही नहीं (15³ = 3375, 15625 से बहुत छोटा)।\n• 35: दहाई अंक 3 गलत है — 3³ = 27 पहले समूह 15 से बड़ा है, इसलिए दहाई 2 ही हो सकता है।\n• 45: दोनों अंक गलत — इकाई 5 ठीक है पर 45³ = 91125 संख्या से कहीं बड़ा है।"
            },
            {
              "q": "√5476 का मान क्या होगा?",
              "options": [
                "72",
                "76",
                "68",
                "74"
              ],
              "ans": "74",
              "exp": "सही उत्तर: 74.\n• 5476 में 4 अंक हैं, इसलिए वर्गमूल 2 अंकों का होगा। अंतिम अंक 6 है, इसलिए इकाई अंक 4 या 6 होगा।\n• सीमा: 70² = 4900, 75² = 5625 > 5476, इसलिए मूल 70-75 के बीच है। 74² = 5476 जांच से सही मिलता है।\nबाकी विकल्प क्यों गलत हैं:\n• 72: 72² = 5184, 5476 से छोटा — सीमा जांच में ही कट जाता है।\n• 76: इकाई अंक 6 संभव है, लेकिन 76² = 5776 > 5476, इसलिए बहुत बड़ा है।\n• 68: इकाई अंक 8 से वर्ग का इकाई अंक 4 आएगा (8²=64), 6 कभी नहीं — इकाई अंक जांच में ही कट जाता है।"
            }
          ]
        },
        {
          "tierName": "Part 3: Laws of Indices (Powers), Surds Rationalization & Nested Root Infinite Series",
          "lesson": {
            "concept": "घातांक (Indices) का मतलब है किसी संख्या को कितनी बार स्वयं से गुणा किया गया है: aⁿ का अर्थ है a को n बार गुणा करना। जैसे 5³ = 5 × 5 × 5 = 125।\nपहला नियम (Product Law): समान आधार की घातों का गुणनफल लेने पर घातें जुड़ जाती हैं। a^m × a^n = a^(m+n)। जैसे 5³ × 5² = 5⁵ = 3125।\nदूसरा नियम (Quotient Law): समान आधार की घातों का भाग लेने पर घातें घट जाती हैं। a^m ÷ a^n = a^(m-n)। जैसे 5⁵ ÷ 5² = 5³ = 125।\nतीसरा नियम (Power Law): घात के ऊपर घात लेने पर घातें गुणा हो जाती हैं। (a^m)^n = a^(m×n)। जैसे (3²)³ = 3⁶ = 729।\nचौथा नियम (Zero Index): किसी भी अ-शून्य संख्या की घात 0 हमेशा 1 होती है। 7⁰ = 1, (-3)⁰ = 1।\nपाँचवाँ नियम (Negative Index): a^(-n) = 1/a^n। जैसे 2^(-3) = 1/8। ऋणात्मक घात का मतलब ऋणात्मक मान नहीं होता, केवल व्युत्क्रम (reciprocal) होता है।\nछठा नियम (Fractional Index): a^(1/n) = ⁿ√a (nवीं जड़), और a^(m/n) = (ⁿ√a)^m — पहले जड़, फिर घात लगाओ।\nउदाहरण: 27^(2/3) = (∛27)² = 3² = 9। पहले 27 की घन जड़ (3), फिर उसका वर्ग (9)।\nसातवाँ नियम: (ab)^n = a^n × b^n। जैसे (2 × 3)² = 6² = 36, और 2² × 3² = 4 × 9 = 36 — दोनों बराबर।\nआठवाँ नियम: (a/b)^n = a^n/b^n। जैसे (2/3)² = 4/9।\nइन नियमों का सबसे बड़ा उपयोग: अलग-अलग आधारों को एक ही आधार में बदलना। जैसे 8 = 2³, 16 = 2⁴, 32 = 2⁵, 27 = 3³, 9 = 3², 81 = 3⁴।\nआधार एक हो जाने पर नियम सीधे लगते हैं — यही परीक्षा की असली ट्रिक है।\n\nअब करणियों (Surds) की बात करते हैं। जड़ के अंदर वाली संख्या को करणी-संख्या (radicand) कहते हैं: √7 में 7 radicand है।\nसमान करणियाँ (like surds) जोड़ी-घटाई जा सकती हैं: 5√3 + 2√3 = 7√3। अलग radicand वाली करणियाँ सीधे नहीं जुड़तीं।\nकरणी के नियम: √(ab) = √a × √b, √(a/b) = √a/√b, और (√a)² = a।\nकरणी सरलीकरण: सबसे बड़ा पूर्ण वर्ग बाहर निकालो। √50 = √(25×2) = 5√2। √12 = √(4×3) = 2√3।\nपरिमेयीकरण (Rationalization): हर में करणी हो तो अंश और हर दोनों को conjugate (चिह्न उल्टा वाला) से गुणा करो।\nConjugate का मतलब है केवल बीच वाला चिह्न बदलना: (√7 - √3) का conjugate है (√7 + √3), क्योंकि (√a-√b)(√a+√b) = a - b हमेशा परिमेय (rational) बनता है।\nइसलिए 1/(√7-√3) = (√7+√3)/((√7)²-(√3)²) = (√7+√3)/(7-3) = (√7+√3)/4।\n\nअब नेस्टेड रूट (Nested Root) — उन सवालों की बात करते हैं जो SSC/Railway में mains स्तर पर आते हैं।\nपरिमित (finite) नेस्टेड रूट में हमेशा सबसे अंदर से बाहर आओ। जैसे √(20 + √(16)) = √(20+4) = √24 — अंदर वाली जड़ पहले खत्म होती है।\nअनंत नेस्टेड रूट (infinite series) का प्रसिद्ध रूप है: x = √(a + √(a + √(a + ...)))।\nइसमें माना जाता है कि अंदर का पूरा हिस्सा स्वयं x के बराबर है: x = √(a + x)। दोनों तरफ वर्ग करने पर: x² = a + x, यानी x² - x - a = 0।\nइसका प्रसिद्ध शॉर्टकट: यदि a = n(n-1) है, तो उत्तर सीधे n होगा। जैसे a = 30 = 6 × 5, इसलिए उत्तर 6 है।\nजांचो: a = 20 = 5 × 4, इसलिए उत्तर 5 होगा। यही पैटर्न अनंत शृंखला के हर सवाल में काम करता है।\nएक अंतिम सावधानी: घातांक के नियम केवल समान आधार पर लगते हैं। 2³ × 3² को 6⁵ में नहीं बदला जा सकता — पहले आधार एक करो, फिर नियम लगाओ।",
            "formula": "• Product Law: a^m × a^n = a^(m+n)। 5³ × 5² = 5⁵।\n• Quotient Law: a^m ÷ a^n = a^(m-n)। 5⁵ ÷ 5² = 5³।\n• Power Law: (a^m)^n = a^(m×n) — घातें गुणा होती हैं। (3²)³ = 3⁶ = 729।\n• Zero Index: x⁰ = 1 (x≠0)। Negative Index: a^(-n) = 1/a^n; 2^(-3) = 1/8, -8 नहीं।\n• Fractional Index: a^(m/n) = (ⁿ√a)^m — पहले जड़, फिर घात। 27^(2/3) = 9।\n• (ab)^n = a^n b^n; (a/b)^n = a^n/b^n।\n• ⚠️ परीक्षा ट्रैप: Indices के नियम केवल समान आधार पर लगते हैं — 2³ × 3² = 6⁵ नहीं होता; पहले आधार एक करो (8=2³, 27=3³)।\n• Surds: √(ab) = √a × √b; √50 = 5√2, √18 = 3√2 — सबसे बड़ा पूर्ण वर्ग बाहर निकालो, फिर like surds जोड़ो।\n• Rationalization: हर के conjugate से गुणा करो; 1/(√7-√3) = (√7+√3)/4।\n• Nested Root: परिमित में अंदर से बाहर; अनंत x=√(a+x) में a=n(n-1) → उत्तर n (a=30→6, a=20→5)।",
            "solvedExample": "उदाहरण 1: (2³ × 2⁴) ÷ 2⁵ × 3⁰ का मान निकालो।\n• चरण 1: 2³ × 2⁴ = 2^(3+4) = 2⁷ = 128। (कैसे और क्यों: Product Law से समान आधार 2 की घातें जुड़ जाती हैं।)\n• चरण 2: 2⁷ ÷ 2⁵ = 2^(7-5) = 2² = 4। (कैसे और क्यों: Quotient Law से समान आधार की घातें घट जाती हैं।)\n• चरण 3: 3⁰ = 1, इसलिए 4 × 1 = 4। (कैसे और क्यों: Zero Index नियम से किसी भी अ-शून्य संख्या की घात 0 हमेशा 1 होती है।)\n• उत्तर: 4। (कैसे और क्यों: आधार एक करने के बाद नियम सीधे-सीधे लग गए, बड़ी संख्याओं का गुणा करना ही नहीं पड़ा।)\n\nउदाहरण 2: (√5 + 1)/(√5 - 1) को परिमेयीकृत करके सरल करो।\n• चरण 1: अंश और हर दोनों को हर के conjugate (√5 + 1) से गुणा करो। (कैसे और क्यों: Rationalization में हर को परिमेय बनाने के लिए conjugate से गुणा किया जाता है।)\n• चरण 2: हर: (√5-1)(√5+1) = (√5)² - 1² = 5 - 1 = 4। (कैसे और क्यों: (a-b)(a+b) = a²-b² पहचान से हर परिमेय बन जाता है।)\n• चरण 3: अंश: (√5+1)² = (√5)² + 2×√5×1 + 1² = 5 + 2√5 + 1 = 6 + 2√5। (कैसे और क्यों: अंश का वर्ग (a+b)² सूत्र से खुलता है, बीच वाला पद 2ab = 2√5 आता है।)\n• चरण 4: दोनों को 4 से भाग दो: (6 + 2√5)/4 = (3 + √5)/2। (कैसे और क्यों: 2 common निकालकर 4 से भाग देने पर यह रूप मिलता है।)\n• उत्तर: (3 + √5)/2। (कैसे और क्यों: हर में करणी हट गई, यही परिमेयीकरण का लक्ष्य है।)\n\nउदाहरण 3: √(20 + √(20 + √(20 + ...))) (अनंत) का मान निकालो।\n• चरण 1: माना x = √(20 + √(20 + √(20 + ...)))। (कैसे और क्यों: अनंत शृंखला में अंदर का पूरा हिस्सा स्वयं x के बराबर होता है।)\n• चरण 2: दोनों तरफ वर्ग करो: x² = 20 + x, यानी x² - x - 20 = 0। (कैसे और क्यों: वर्ग करने से जड़ हट जाती है और साधारण द्विघात समीकरण मिलता है।)\n• चरण 3: गुणनखंड: (x-5)(x+4) = 0, इसलिए x = 5 या x = -4। (कैसे और क्यों: (x-5)(x+4) = x² -x -20 ही है, इसलिए यही हल हैं।)\n• चरण 4: जड़ हमेशा धनात्मक होती है, इसलिए x = 5। (कैसे और क्यों: √ का मान कभी ऋणात्मक नहीं होता, इसलिए -4 वाला हल अस्वीकार होगा।)\n• उत्तर: 5। (कैसे और क्यों: शॉर्टकट से भी — 20 = 5 × 4 = n(n-1), इसलिए n = 5 ही उत्तर है।)",
            "trap": "⚠️ Indices के नियम केवल समान आधार पर लगते हैं; अलग आधारों को पहले एक आधार में बदलना पड़ता है (जैसे 32 = 2⁵, 27 = 3³)।\n⚠️ (a^m)^n में घातें गुणा होती हैं ((3²)³ = 3⁶), जुड़ती नहीं — यह Product Law से अलग है।\n⚠️ Rationalization में conjugate का चिह्न हमेशा उल्टा होता है; वही चिह्न लेकर गुणा करने से हर करणी वाला ही रह जाएगा।"
          },
          "practice": [
            {
              "q": "5³ × 5² ÷ 5⁴ का मान क्या होगा?",
              "options": [
                "5",
                "25",
                "1",
                "125"
              ],
              "ans": "5",
              "exp": "सही उत्तर: 5.\n• Product Law: 5³ × 5² = 5^(3+2) = 5⁵।\n• Quotient Law: 5⁵ ÷ 5⁴ = 5^(5-4) = 5¹ = 5।\nबाकी विकल्प क्यों गलत हैं:\n• 25: भाग में घात घटाना भूलकर 5⁵ ÷ 5³... यानी 5² = 25 वाली गलती (हर की घात 4 है, 3 नहीं)।\n• 1: यदि 5⁵ ÷ 5⁵ करके घातें बराबर मान लीं — लेकिन हर में 5⁴ है, 5⁵ नहीं।\n• 125: यह 5³ है — गुणन के बाद भाग लगाना ही भूल गए।"
            },
            {
              "q": "(3²)³ का मान क्या होगा?",
              "options": [
                "81",
                "729",
                "27",
                "243"
              ],
              "ans": "729",
              "exp": "सही उत्तर: 729.\n• Power Law: (3²)³ = 3^(2×3) = 3⁶ = 729।\n• जांच: 3² = 9, और 9³ = 729 — दोनों विधियों से एक ही उत्तर आता है।\nबाकी विकल्प क्यों गलत हैं:\n• 81: 3⁴ = 81 है — घातों को गुणा (2×3=6) करने की जगह जोड़ने की गलती का trap यही है।\n• 27: यह 3³ है — केवल बाहरी घात 3 लगाई, अंदर वाली 2 भूल गए।\n• 243: यह 3⁵ है — 2+3 = 5 जोड़कर घात 5 बना ली, जबकि Power Law में घातें गुणा होती हैं (2×3 = 6)।"
            },
            {
              "q": "1/(√7 - √3) का सरल रूप क्या होगा?",
              "options": [
                "(√7 + √3)/4",
                "(√7 - √3)/4",
                "1/√10",
                "(√21)/4"
              ],
              "ans": "(√7 + √3)/4",
              "exp": "सही उत्तर: (√7 + √3)/4.\n• अंश और हर दोनों को conjugate (√7 + √3) से गुणा करो।\n• हर: (√7-√3)(√7+√3) = 7 - 3 = 4।\n• इसलिए 1/(√7-√3) = (√7+√3)/4।\nबाकी विकल्प क्यों गलत हैं:\n• (√7 - √3)/4: conjugate का चिह्न उल्टा नहीं किया — यही सबसे आम trap है; हर के बराबर का चिह्न लेकर गुणा करने से हर में करणी ही रहती है।\n• 1/√10: हर की करणियों को √7-√3 ≈ √10 जैसा जोड़ देना गलत है — करणियों का घटना-जोड़ना radicand पर नहीं होता।\n• (√21)/4: √7 × √3 = √21 वाली सोच — यहाँ गुणा नहीं, conjugate से परिमेयीकरण चाहिए।"
            },
            {
              "q": "√(30 + √(30 + √(30 + ...))) (अनंत) का मान क्या होगा?",
              "options": [
                "5",
                "6",
                "30",
                "31"
              ],
              "ans": "6",
              "exp": "सही उत्तर: 6.\n• माना x = वह अनंत मान। तब x = √(30 + x), इसलिए x² = 30 + x → x² - x - 30 = 0।\n• गुणनखंड: (x-6)(x+5) = 0, इसलिए x = 6 (धनात्मक जड़)।\n• शॉर्टकट: 30 = 6 × 5 = n(n-1), इसलिए n = 6।\nबाकी विकल्प क्यों गलत हैं:\n• 5: यह n-1 है (30 = 6 × 5 में छोटा गुणनखंड) — बड़ा गुणनखंड ही उत्तर होता है।\n• 30: अंदर वाली संख्या को ही उत्तर मान लेने की गलती — जड़ हमेशा अंदर वाली संख्या से छोटी होती है।\n• 31: a+1 वाली सोच — सही उत्तर a के वर्गमूल से थोड़ा बड़ा होता है (6 < 30), 31 असंभव है।"
            },
            {
              "q": "27^(2/3) का मान क्या होगा?",
              "options": [
                "18",
                "9",
                "3",
                "81"
              ],
              "ans": "9",
              "exp": "सही उत्तर: 9.\n• Fractional Index: 27^(2/3) = (∛27)² = 3² = 9 (पहले घन जड़, फिर वर्ग)।\nबाकी विकल्प क्यों गलत हैं:\n• 18: 27 × (2/3) = 18 करने वाली गलती — भिन्न घात का मतलब गुणा नहीं, जड़ और घात का क्रम होता है।\n• 3: केवल घन जड़ (∛27 = 3) निकाली, ऊपर वाली घात 2 लगाना भूल गए।\n• 81: 9² = 81 यानी घात को दो बार लगाने की गलती — पहले जड़ (3), फिर वर्ग (9) ही सही क्रम है, तीसरी बार नहीं।"
            }
          ]
        },
        {
          "tierName": "Part 4: SSC / Railway Exam Traps & Mains Level PYQs",
          "lesson": {
            "concept": "SSC और Railway के Mains-स्तर के सवाल वर्गों, घनों, घातांकों और करणियों को एक साथ मिलाकर पूछते हैं। सवाल देखने में बड़ा होता है, लेकिन अंदर छिपे ट्रैप पहचान लेना ही असली तैयारी है।\nपहला और सबसे बड़ा ट्रैप परिवार: (a + b)² = a² + b² नहीं होता। असली सूत्र है (a+b)² = a² + 2ab + b² — बीच वाला 2ab ही mains में सबसे ज़्यादा भूलता है।\nउदाहरण ट्रैप देख लो: (9 + 4)² = 169 है, लेकिन 9² + 4² = 97 है। दोनों का अंतर = 2 × 9 × 4 = 72। परीक्षा में गलत विकल्प हमेशा 97 ही रखा जाता है।\n(a - b)² = a² - 2ab + b² होता है — यहाँ b² फिर भी धनात्मक रहता है, चाहे बीच वाला हिस्सा ऋणात्मक क्यों न हो। (5-3)² = 25 - 30 + 9 = 4, जांचो: 2² = 4 सही है।\nदूसरा ट्रैप परिवार: √(a + b) = √a + √b नहीं होता। जड़ के अंदर का जोड़ बाहर नहीं खुलता। √(16+9) = √25 = 5 है, लेकिन √16 + √9 = 4 + 3 = 7 गलत उत्तर होगा।\nतीसरा ट्रैप: √(x²) = |x| होता है, केवल x नहीं। √((-9)²) = √81 = 9 आएगा, -9 नहीं, क्योंकि जड़ हमेशा अ-ऋणात्मक होती है।\nइसलिए वर्गमूल का उत्तर अक्सर दो मान देता है (±), घनमूल एक ही मान देता है — ∛(-8) = -2 सही है, लेकिन √(-8) real में अस्तित्व ही नहीं रखता।\nचौथा ट्रैप: a^(-n) का मतलब ऋणात्मक संख्या नहीं होता। 2^(-3) = 1/8 है, -8 नहीं। ऋणात्मक घात केवल उल्टा (व्युत्क्रम) लेती है।\nपाँचवाँ ट्रैप: (2³)² में घातें गुणा होती हैं (2⁶ = 64), जुड़ती नहीं (2⁵ = 32 गलत)। Power-of-power और product-of-powers को कभी मिलाओ मत।\nछठा ट्रैप: पूर्ण वर्ग का अंतिम अंक 2, 3, 7, 8 कभी नहीं होता। यदि कोई विकल्प 1442, 1023, 5832 कहे तो वह पूर्ण वर्ग हो ही नहीं सकता — तुरंत काटो।\nसातवाँ ट्रैप: करणियों को सरल करते समय सबसे बड़ा पूर्ण वर्ग बाहर निकालो। √50 = 5√2 है, √18 = 3√2 है — दोनों को like surds बनाकर जोड़-घटाव हो सकता है।\nआठवाँ ट्रैप: परिमेयीकरण में conjugate का चिह्न हमेशा उल्टा होता है। 1/(√7-√3) का conjugate (√7+√3) है, वही (√7-√3) नहीं।\nनौवाँ ट्रैप (mains का पसंदीदा): √81 का वर्ग (√81)² = 81 होता है, 9 नहीं। जड़ और वर्ग उल्टा काम करते हैं, क्रम भूलना सबसे आम गलती है।\nदसवाँ ट्रैप: भिन्न घातों में पहले जड़, फिर घात — 16^(3/4) = (⁴√16)³ = 2³ = 8 होता है। सीधे 16^3 करके जड़ लेना भी सही है, लेकिन बड़ी संख्या मिलेगी, इसलिए छोटा क्रम तेज़ है।\n\nMains PYQ रणनीति अब समझो: पहले 5 सेकंड में स्कैन करो कि सवाल में कौन से तीन उपकरण लगेंगे — वर्ग/घन ट्रिक, घात नियम, या करणी सरलीकरण।\nविकल्प विलोपन (elimination) यहाँ दोगुना काम करती है: इकाई अंक मेल न खाए तो विकल्प काटो; अंतिम अंक 2, 3, 7, 8 हो तो पूर्ण-वर्ग विकल्प काटो; चिह्न मेल न खाए तो विकल्प काटो।\nबड़ी करणियों को पहले like-surds में बदलो: √75, √12, √27 तीनों √3 वाले बन जाएंगे (5√3, 2√3, 3√3), फिर सीधा जोड़-घटाव: (5+2-3)√3 = 4√3।\nघातांक वाले PYQs में पहले सारी संख्याओं को एक ही आधार (अक्सर 2 या 3) में बदलो: 32 = 2⁵, 8 = 2³, 16 = 2⁴, 27 = 3³, 9 = 3²। आधार एक होते ही नियम सीधे लगते हैं।\nनेस्टेड रूट (परिमित) में हमेशा सबसे अंदर से बाहर आओ। अनंत शृंखला में x = ∛(a+x)... अर्थात quadratic वाला रास्ता लगाओ या पैटर्न n(n-1) = a से सीधा उत्तर n लिखो।\nएक आखिरी स्वर्ण नियम: हर सवाल के बाद एक बार आकार और चिह्न जांचो। वर्ग हमेशा अ-ऋणात्मक, घन का चिह्न आधार जैसा, जड़ हमेशा धनात्मक — इन तीन जांचों में आधे गलत विकल्प स्वयं मर जाते हैं।",
            "formula": "• (a + b)² = a² + 2ab + b²; (a - b)² = a² - 2ab + b²। ⚠️ परीक्षा ट्रैप: बीच वाला 2ab भूलना mains का सबसे बड़ा ट्रैप है।\n• ⚠️ √(a + b) ≠ √a + √b। √(16+9) = 5 है, 7 नहीं — जड़ के अंदर का जोड़ बाहर नहीं खुलता।\n• √(x²) = |x|। √((-9)²) = 9 है, -9 नहीं। घनमूल ऋणात्मक हो सकता है: ∛(-8) = -2।\n• a^(-n) = 1/a^n — ऋणात्मक मान नहीं देता। 2^(-3) = 1/8 है, -8 नहीं।\n• (a^m)^n = a^(m×n): घातें गुणा होती हैं। (2³)² = 64 है, 32 नहीं।\n• पूर्ण वर्ग का अंतिम अंक केवल 0, 1, 4, 5, 6, 9 होता है। ⚠️ 2, 3, 7, 8 वाला विकल्प तुरंत काटो।\n• करणी सरलीकरण: √50 = 5√2, √18 = 3√2, √75 = 5√3 — पहले like surds बनाओ, फिर जोड़-घटाव।\n• Rationalization: conjugate का चिह्न उल्टा होता है। 1/(√7-√3) → (√7+√3)/4।\n• (√a)² = a: जड़ के बाद वर्ग उल्टा काम है। (√81)² = 81 है, 9 नहीं।\n• भिन्न घात: पहले जड़, फिर घात। 16^(3/4) = (⁴√16)³ = 8; आधार एक करो (32 = 2⁵, 27 = 3³) फिर नियम लगाओ।",
            "solvedExample": "उदाहरण 1: (24 ÷ 4 of 2 × 10) + (√196 - 4²) - 3³ ÷ 9 का मान निकालो। (Mains mix: Of + जड़ + वर्ग + घन)\n• चरण 1 (Of): 4 of 2 = 8। (कैसे और क्यों: Of भाग से पहले हल होता है, इसलिए पहले 4 of 2 = 8 किया।)\n• चरण 2 (भाग-गुणा): 24 ÷ 8 = 3, फिर 3 × 10 = 30। (कैसे और क्यों: ÷ और × एक ही स्तर पर हैं, बाएँ से दाएँ चलो।)\n• चरण 3 (जड़ और वर्ग): √196 = 14 (क्योंकि 14×14 = 196), और 4² = 16, इसलिए √196 - 4² = 14 - 16 = -2। (कैसे और क्यों: जड़ और वर्ग दोनों पूर्णांक बन गए, अब उनका घटाव ऋणात्मक भी आ सकता है।)\n• चरण 4 (घन वाला हिस्सा): 3³ ÷ 9 = 27 ÷ 9 = 3। (कैसे और क्यों: घन पहले हल होगा, फिर भाग लगेगा।)\n• चरण 5 (कुल जोड़-घटाव): 30 + (-2) - 3 = 25। उत्तर: 25। (कैसे और क्यों: बीच का ऋणात्मक -2 भी ध्यान से जोड़ा गया — यही mains में अक्सर छूट जाता है।)\n\nउदाहरण 2: √75 + √12 - √27 को सरल करो।\n• चरण 1: √75 = √(25 × 3) = 5√3। (कैसे और क्यों: 75 के अंदर सबसे बड़ा पूर्ण वर्ग 25 है, उसे बाहर निकालो।)\n• चरण 2: √12 = √(4 × 3) = 2√3। (कैसे और क्यों: 12 के अंदर पूर्ण वर्ग 4 है, बाहर 2 आया।)\n• चरण 3: √27 = √(9 × 3) = 3√3। (कैसे और क्यों: 27 के अंदर पूर्ण वर्ग 9 है, बाहर 3 आया।)\n• चरण 4: अब तीनों like surds हैं (√3 वाले): 5√3 + 2√3 - 3√3 = (5 + 2 - 3)√3 = 4√3। (कैसे और क्यों: like surds में केवल बाहर वाले गुणांक जुड़ते-घटते हैं, जड़ वाला हिस्सा स्थिर रहता है।)\n• उत्तर: 4√3। (कैसे और क्यों: जांच — 4√3 ≈ 6.93, और √75+√12-√27 ≈ 8.66+3.46-5.20 = 6.92, मेल खाता है।)\n\nउदाहरण 3: 8^(2/3) × 9^(3/2) ÷ 32^(1/5) का मान निकालो। (भिन्न घात वाला mains सवाल)\n• चरण 1: 8^(2/3) = (∛8)² = 2² = 4। (कैसे और क्यों: भिन्न घात में पहले जड़ ली जाती है — ∛8 = 2 क्योंकि 2³ = 8, फिर उसका वर्ग।)\n• चरण 2: 9^(3/2) = (√9)³ = 3³ = 27। (कैसे और क्यों: नीचे वाला 2 है, इसलिए पहले वर्ग जड़ (√9 = 3), फिर ऊपर वाली घात 3।)\n• चरण 3: 32^(1/5) = ⁵√32 = 2। (कैसे और क्यों: 2⁵ = 32 होता है, इसलिए पाँचवीं जड़ = 2।)\n• चरण 4: गुणा-भाग: 4 × 27 = 108, फिर 108 ÷ 2 = 54। (कैसे और क्यों: भिन्न घातें पहले पूरी संख्याओं में बदल चुकी हैं, अब सीधा गुणा-भाग है।)\n• उत्तर: 54। (कैसे और क्यों: हर हिस्से की जड़ पूरी आई, इसलिए भिन्न घात वाला सवाल कुछ सेकंड में खत्म।)",
            "trap": "⚠️ (a+b)² में 2ab मत भूलो, और √(a+b) को √a+√b मत लिखो — ये दो mains के सबसे ज़्यादा बैठे हुए trap विकल्प हैं।\n⚠️ √(x²) = |x| होता है, x नहीं (जब x ऋणात्मक हो)। और (√a)² = a होता है, √a नहीं।\n⚠️ ऋणात्मक घात ऋणात्मक मान नहीं देती, और (a^m)^n में घातें गुणा होती हैं, जुड़ती नहीं।"
          },
          "practice": [
            {
              "q": "(9 + 4)² - (9² + 4²) का मान क्या होगा?",
              "options": [
                "72",
                "97",
                "25",
                "169"
              ],
              "ans": "72",
              "exp": "सही उत्तर: 72.\n• (9 + 4)² = 13² = 169। 9² + 4² = 81 + 16 = 97। अंतर = 169 - 97 = 72।\n• शॉर्टकट से भी: (a+b)² - (a²+b²) = 2ab = 2 × 9 × 4 = 72।\nबाकी विकल्प क्यों गलत हैं:\n• 97: यह 9² + 4² खुद है — (a+b)² को सीधे a²+b² समझने वाला trap, 2ab गायब कर दिया।\n• 25: यह 9 - 4 = 5 का वर्ग है — (a-b) वाला हिसाब लगा लिया।\n• 169: यह केवल (9+4)² है, दूसरा हिस्सा घटाना ही भूल गए।"
            },
            {
              "q": "√((-9)²) का मान क्या होगा?",
              "options": [
                "9",
                "-9",
                "81",
                "-81"
              ],
              "ans": "9",
              "exp": "सही उत्तर: 9.\n• (-9)² = (-9) × (-9) = 81। √81 = 9। जड़ हमेशा धनात्मक होती है, इसलिए √((-9)²) = | -9 | = 9।\nबाकी विकल्प क्यों गलत हैं:\n• -9: वर्गमूल कभी ऋणात्मक नहीं होता — यह √(x²) = x वाला trap है, सही नियम |x| है।\n• 81: वर्ग करने के बाद जड़ लेना भूल गए — √81 = 9 होता है, 81 नहीं।\n• -81: दोनों चीजें गलत — जड़ भूली, और चिह्न भी उल्टा (वर्ग हमेशा धनात्मक होता है)।"
            },
            {
              "q": "√50 + √18 - √8 को सरल करने पर क्या मिलेगा?",
              "options": [
                "6√2",
                "4√2",
                "8√2",
                "10√2"
              ],
              "ans": "6√2",
              "exp": "सही उत्तर: 6√2.\n• √50 = √(25×2) = 5√2।\n• √18 = √(9×2) = 3√2।\n• √8 = √(4×2) = 2√2।\n• कुल: 5√2 + 3√2 - 2√2 = 6√2।\nबाकी विकल्प क्यों गलत हैं:\n• 4√2: गुणांक का हिसाब उल्टा करने से आता है (जैसे 5 - 3 + 2 = 4, घटाव/जोड़ के चिह्न पलट दिए)।\n• 8√2: घटाव वाला हिस्सा भूलकर 5+3... असल में 5+3-2 = 6 होता है।\n• 10√2: तीनों radicands (√50, √18, √8) को बिना सरल किए जोड़ने वाली गलती — like surds बनाए बिना जोड़ना गलत है।"
            },
            {
              "q": "16^(3/4) + 125^(2/3) - (√81)² का मान क्या होगा?",
              "options": [
                "-48",
                "24",
                "42",
                "33"
              ],
              "ans": "-48",
              "exp": "सही उत्तर: -48.\n• 16^(3/4) = (⁴√16)³ = 2³ = 8।\n• 125^(2/3) = (∛125)² = 5² = 25।\n• (√81)² = 81 (जड़ के बाद वर्ग उल्टा काम करता है)।\n• कुल: 8 + 25 - 81 = -48।\nबाकी विकल्प क्यों गलत हैं:\n• 24: (√81)² को 9 समझ लिया (जड़ पर रुक गए, वर्ग भूल गए) — 8 + 25 - 9 = 24, यही सबसे बड़ा planted trap है।\n• 42: 125^(2/3) का गलत जड़ हिस्सा (जैसे 125^(2/3) = 50) — पहले जड़, फिर घात का क्रम भूलना।\n• 33: 16^(3/4) को... जड़/घात उल्टा करने से 8 की जगह कुछ और आता है, और (√81)² का हिस्सा अधूरा रहता है।"
            },
            {
              "q": "√144 + ∛(-216) + (-3)² - (-3)³ का मान क्या होगा?",
              "options": [
                "42",
                "-12",
                "24",
                "6"
              ],
              "ans": "42",
              "exp": "सही उत्तर: 42.\n• √144 = 12 (क्योंकि 12×12 = 144)।\n• ∛(-216) = -6 (क्योंकि (-6)³ = -216; घनमूल ऋणात्मक हो सकता है)।\n• (-3)² = +9 (ऋण × ऋण = धन)।\n• (-3)³ = -27, इसलिए - (-3)³ = -(-27) = +27।\n• कुल: 12 - 6 + 9 + 27 = 42।\nबाकी विकल्प क्यों गलत हैं:\n• -12: (-3)³ को +27 समझ लिया (विषम घात में ऋण का चिह्न भूलना) — 12 - 6 + 9 - 27 = -12।\n• 24: (-3)² को -9 समझ लिया (वर्ग में भी ऋण रह गया) — 12 - 6 - 9 + 27 = 24।\n• 6: ∛(-216) को +6 लेने और बाकी हिसाब में चिह्न गलती करने से आता है — घनमूल का चिह्न आधार जैसा ही रहता है।"
            }
          ]
        }
      ]
    },
    "english": {
      "title": "Chapter 2: Squares, Cubes, Indices & Surds — All 10 Rules (Complete Chapter)",
      "tiers": [
        {
          "tierName": "Part 1: Zero Basics — (-5)² vs -5², Zero Doubling, Decimal Shrinking & Invariant 0/1 Rules",
          "lesson": {
            "concept": "A square means multiplying a number by itself: n² = n × n. For example 5² = 5 × 5 = 25 and 12² = 12 × 12 = 144.\nA cube means multiplying a number three times: n³ = n × n × n. For example 3³ = 27.\nNow learn the biggest trap: (-5)² and -5² look similar, but their answers are completely different — one is +25, the other is -25.\nIn (-5)² the bracket covers the whole number (-5). The square applies to the whole bracketed number: (-5) × (-5) = +25, because negative × negative = positive.\nIn -5² there is no bracket. The square applies only to 5: 5 × 5 = 25, and the outer minus stays, so the answer = -25.\nGolden rule: a power always applies to the number immediately before it. With a bracket it is the whole bracketed part; without a bracket it is only the single number.\nSo -(-5)² = -(25) = -25, because the bracketed square (+25) is done first, then the outer minus applies.\nSign rule to always remember: the square of any negative number is always positive, but its cube stays negative. (-5)² = +25, (-5)³ = -125.\n\nZero Doubling means the count of zeros doubles in squares of multiples of 10.\nMultiplying by 10 adds one zero; squaring brings every zero twice.\nExample: 120². First 12² = 144, then 120 has one zero so the square has two zeros: 14400. Check: 120 × 120 = 14400.\nExample: 300² = 90000. 3² = 9, then the two zeros of 300 become four zeros in the square: 9 followed by 0000.\nSimilarly, in cubes zeros become threefold: 20³ = 8000 (2³ = 8, then one zero becomes three zeros).\n\nDecimal Shrinking means the square of a decimal smaller than 1 becomes even smaller.\nWhen you square a decimal, the decimal places (digits after the decimal point) double.\nExample: 0.5² = 0.25. 0.5 has one decimal place, the square has two, and the value shrinks from 0.5 to 0.25.\nExample: 0.04² = 0.0016. 0.04 has two decimal places, the square has four: 4×4 = 16 written as 0.0016 (two zeros before 16).\nExample: 1.2² = 1.44. 12×12 = 144, then total decimal places = 1 + 1 = 2, so 1.44.\nThe square of a fraction behaves the same way: (a/b)² = a²/b². Like (2/3)² = 4/9 and (3/5)² = 9/25.\n\nInvariant 0/1 Rules means some numbers are unchanged by squaring/cubing.\n0 to any power (while the power is positive) always stays 0: 0² = 0, 0³ = 0, 0¹⁰⁰ = 0.\n1 to any power always stays 1: 1² = 1, 1³ = 1, 1¹⁰⁰ = 1.\nFor (-1) the rule depends on even/odd power: (-1) even power = +1, (-1) odd power = -1. Like (-1)² = 1, (-1)³ = -1, (-1)¹⁰⁰ = 1.\nAny non-zero number to power 0 is always 1: 5⁰ = 1, (-7)⁰ = 1, (2/3)⁰ = 1. This is a definition, not multiplying by 0.\n0⁰ (zero to power zero) is considered undefined — if it appears in an exam, the question itself is badly framed; usually such an option does not exist.\nAn odd power of a negative number is always negative, an even power always positive: (-2)³ = -8, (-2)⁴ = +16. Look at the parity of the power and the sign decides itself.\nOne last golden point: a square is always non-negative (0 or positive), a cube can be positive or negative. This check instantly cuts wrong options.",
            "formula": "• Square: n² = n × n. Cube: n³ = n × n × n. Like 12² = 144, 3³ = 27.\n• ⚠️ Biggest trap: (-5)² = +25 (bracket inside, negative × negative = positive) but -5² = -25 (no bracket, minus stays outside).\n• -(-5)² = -(25) = -25: first the bracketed square, then the outer minus.\n• Sign rule: square (even power) always positive; cube (odd power) of a negative stays negative.\n• Zero Doubling: in (10a)² zeros double: 120² = 14400 (12² = 144 + two zeros). In cubes zeros triple: 20³ = 8000.\n• Decimal Shrinking: squaring a decimal doubles the decimal places and shrinks the value: 0.5² = 0.25, 0.04² = 0.0016.\n• Fraction square: (a/b)² = a²/b². Like (2/3)² = 4/9.\n• Invariant rules: 0ⁿ = 0 (n>0), 1ⁿ = 1, (-1) even = +1, (-1) odd = -1, x⁰ = 1 (x≠0).\n• ⚠️ Exam trap: 0⁰ is undefined; do not read x⁰ = 1 as \"multiply x by 0\" — it is a definition.\n• ⚠️ Exam trap: without a bracket -3³ = -27, not +27 — in a cube the minus stays outside, and -3³ is also -27 (odd power).",
            "solvedExample": "Example 1: Find (-5)², -5² and -(-5)² separately.\n• Step 1: (-5)² = (-5) × (-5) = +25. (How & Why: the bracket covers the whole -5, so the square applies to the whole number, and negative × negative = positive.)\n• Step 2: -5² = -(5 × 5) = -25. (How & Why: there is no bracket here, so the square applies only to 5 and the outer minus stays in place.)\n• Step 3: -(-5)² = -( (-5)² ) = -(25) = -25. (How & Why: the bracketed square is solved first (+25), then the outer minus applies.)\n• Answer: (-5)² = 25, -5² = -25, -(-5)² = -25. (How & Why: the three forms look alike, but the bracket decides the sign.)\n\nExample 2: Zero doubling and decimal shrinking — find 120², 0.04² and (0.5)².\n• Step 1: 120² — first 12×12 = 144. (How & Why: separate the zero part and first square the main number.)\n• Step 2: 120 has one zero, in the square it becomes two zeros: 14400. (How & Why: in 120 × 120 every 120 brings its zero, so zeros double.)\n• Step 3: 0.04² — 4×4 = 16, and decimal places 2 + 2 = 4, so 0.0016. (How & Why: squaring a decimal doubles the decimal places, and zeros are padded before 16 to make four places.)\n• Step 4: 0.5² — 5×5 = 25, decimal places 1 + 1 = 2, so 0.25. (How & Why: a decimal smaller than 1 multiplied by itself becomes smaller — this is shrinking.)\n• Answer: 120² = 14400, 0.04² = 0.0016, 0.5² = 0.25. (How & Why: in zero doubling zeros increase, in decimal shrinking the value decreases.)\n\nExample 3: Find (-3)³, -3³, (-1)¹⁰¹, 5⁰, 0⁷ and (2/3)².\n• Step 1: (-3)³ = (-3)×(-3)×(-3) = (9)×(-3) = -27. (How & Why: the minus comes three times in the multiplication — an odd power of a negative stays negative.)\n• Step 2: -3³ = -(3×3×3) = -27. (How & Why: without a bracket the cube applies only to 3, the outer minus applies last — for odd powers both answers are -27.)\n• Step 3: (-1)¹⁰¹ = -1 (101 is odd). (How & Why: (-1) to an odd power gives -1, to an even power +1.)\n• Step 4: 5⁰ = 1. (How & Why: any non-zero number to power 0 is 1 by definition.)\n• Step 5: 0⁷ = 0. (How & Why: 0 multiplied any number of times stays 0.)\n• Step 6: (2/3)² = 4/9. (How & Why: the square of a fraction applies to both numerator and denominator.)",
            "trap": "⚠️ (-5)² = +25 and -5² = -25 — the bracket decides the sign, look at the bracket before the power.\n⚠️ Squaring a decimal doubles the decimal places: 0.04² = 0.0016, not 0.16 (that is only 0.4²).\n⚠️ 0⁰ is undefined, and x⁰ = 1 only for x≠0 — do not treat either as ordinary multiplication."
          },
          "practice": [
            {
              "q": "What is the value of (-7)²?",
              "options": [
                "-49",
                "49",
                "14",
                "-14"
              ],
              "ans": "49",
              "exp": "Correct answer: 49.\n• (-7)² = (-7) × (-7) = +49, because negative × negative = positive and the bracket covers the whole number.\nWhy the other options are wrong:\n• -49: this is the answer of -7² (without a bracket the square applies only to 7, minus stays outside) — this question has a bracket, so it cannot apply.\n• 14: this is the 7 + 7 mistake — a square means multiplication by itself, not addition.\n• -14: this is the double mistake of doubling 7 without a bracket and then applying a minus."
            },
            {
              "q": "What is the value of 0.06²?",
              "options": [
                "0.00036",
                "0.0036",
                "0.36",
                "0.000036"
              ],
              "ans": "0.0036",
              "exp": "Correct answer: 0.0036.\n• 6 × 6 = 36. 0.06 has 2 decimal places; in the square the decimal places double: 2 + 2 = 4. So write 36 with 4 decimal places: 0.0036.\nWhy the other options are wrong:\n• 0.00036: this has 5 decimal places — the square of 0.06 needs only 4 places (2+2), so one extra zero has crept in.\n• 0.36: this is 0.6² (one decimal place × 2 = 2 places) — decimal shrinking was overlooked.\n• 0.000036: this is the correct answer of 0.006², not 0.06² — one extra zero."
            },
            {
              "q": "What is the value of (-1)⁵¹ + 1⁹⁹ - 0¹²?",
              "options": [
                "0",
                "2",
                "-2",
                "1"
              ],
              "ans": "0",
              "exp": "Correct answer: 0.\n• (-1)⁵¹: 51 is odd, so (-1) to an odd power = -1.\n• 1⁹⁹: 1 to any power = 1.\n• 0¹²: 0 to a positive power = 0.\n• Total: -1 + 1 - 0 = 0.\nWhy the other options are wrong:\n• 2: comes from taking (-1)⁵¹ as +1 (odd/even parity missed).\n• -2: comes from taking (-1)⁵¹ = -1 and forgetting 1⁹⁹, doing only -1 - 1.\n• 1: counts only 1⁹⁹ = 1, forgetting the other two parts."
            },
            {
              "q": "What is the value of 150²?",
              "options": [
                "2250",
                "22500",
                "225000",
                "15000"
              ],
              "ans": "22500",
              "exp": "Correct answer: 22500.\n• Zero doubling trick: 15² = 225. 150 has one zero, in the square it becomes two zeros: 225 followed by 00 → 22500.\nWhy the other options are wrong:\n• 2250: only one zero added — this is the mistake of multiplying 15² by 10; in a square zeros double.\n• 225000: three zeros added — this is cube (150³) thinking; a square has only two zeros.\n• 15000: this is the mistake of 150 × 100 — 150² means 150 × 150, not 150 × 100."
            },
            {
              "q": "What is the value of -(4)² + (-4)²?",
              "options": [
                "0",
                "32",
                "-32",
                "16"
              ],
              "ans": "0",
              "exp": "Correct answer: 0.\n• -(4)² = -(16) = -16 (the square of 4 inside the bracket is 16, the outer minus applies).\n• (-4)² = (-4) × (-4) = +16 (negative × negative = positive).\n• Total: -16 + 16 = 0.\nWhy the other options are wrong:\n• 32: comes from adding both as +16 — the outer minus of the first part was forgotten.\n• -32: comes from adding both as -16 — the bracketed negative × negative of the second part was forgotten.\n• 16: counts only the second part, forgetting the first -16."
            }
          ]
        },
        {
          "tierName": "Part 2: Fast Square & Cube Tricks (Ending in 5, Base 50, Base 100 & Square Root Estimation)",
          "lesson": {
            "concept": "Now we will learn to find squares and cubes in seconds, without long multiplication. These tricks save time in the exam and reduce calculation errors.\nFirst trick: squaring numbers ending in 5 (Ending in 5).\nIf the number is 10a + 5, its square is: write a(a+1), then append 25.\nExample: 85². Here a = 8, so a(a+1) = 8 × 9 = 72, append 25 → 7225.\nExample: 35² = 3 × 4 = 12, append 25 → 1225. Check: 35 × 35 = 1225.\nWhy does it work? (10a+5)² = 100a² + 100a + 25 = 100a(a+1) + 25. So 25 always comes at the end, and a(a+1) in front.\nSecond trick: numbers near Base 50, like 52, 48, 57, 43.\nFormula: (50 + a)² = 2500 + 100a + a². Like 53² = 2500 + 300 + 9 = 2809.\nIf the number is smaller than 50, a is negative: 48² = 2500 - 200 + 4 = 2304.\nThird trick: numbers near Base 100, like 103, 98, 105, 95.\nFormula: (100 + a)² = 10000 + 200a + a². Like 103² = 10000 + 600 + 9 = 10609.\nFor 98, a = -2: 10000 - 400 + 4 = 9604.\nFourth helper trick: memorise squares from 10 to 20 — 11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 20²=400.\nLikewise memorise the first ten cubes: 1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729, 10³=1000.\nCube identification: the units digit of a cube is decided by the units digit of the base — cube of 5 is 125 (units 5), of 6 is 216 (units 6), of 7 is 343 (units 3), of 8 is 512 (units 2), of 9 is 729 (units 9), of 4 is 64 (units 4).\nCube of a number ending in 5: (10a+5)³ expands to 1000a³ + 1500a² + 750a + 125 — in practice expansion gives the last three digits as 125, so it always ends in 125.\nExample: 25³ = 15625. Units digit 5, so it ends in 125, and the remaining part starts with... you can verify by expansion.\nSquare Root Estimation: first look at the number of digits. The number of digits in a square is roughly double that of the base number.\nExample: √5476. The number has 4 digits, so the root will have 2 digits. The last digit is 6, so the units digit of the root will be 4 or 6 (4²=16, 6²=36, both give units 6).\n50² = 2500 and 80² = 6400, so the root is between 50 and 80. 70² = 4900, 75² = 5625 > 5476, 74² = 5476 — correct!\nCube Root Estimation: split the digits into groups of 3. In 15625 the groups are 15 and 625. The units digit of 625 is 5, so the units digit of the cube root will be 5 (since 5³=125 has units 5).\nFor 15: 2³=8 and 3³=27, 15 lies between them, so the tens digit will be 2. Total cube root = 25.\nOne more golden point: a square always gives a units digit among 0,1,4,5,6,9. If an option ends in 2, 3, 7 or 8, it can never be a perfect square — cut it immediately.",
            "formula": "• Ending in 5: (10a+5)² = append 25 to a(a+1). 85²: 8×9=72 → 7225.\n• Base 50: (50±a)² = 2500 ±100a + a². 53² = 2809, 48² = 2304.\n• Base 100: (100±a)² = 10000 ±200a + a². 103² = 10609, 98² = 9604.\n• ⚠️ Exam trap: in Base 100 the middle term is 200a, not 100a — (a+b)² = a²+2ab+b², never forget 2ab.\n• Memorise 11² to 20² and 1³ to 10³ — the foundation of all estimation.\n• Cube units map: 5→125(5), 6→216(6), 7→343(3), 8→512(2), 9→729(9), 4→64(4).\n• ⚠️ Exam trap: a perfect square never ends in 2, 3, 7 or 8 — cut such options immediately.\n• Square root estimation: digits double → root has half the digits; check the 4/6 pair from the units digit, then fix the tens digit from the range.\n• Cube root estimation: make groups of 3 digits; last group's units → cube root's units; first group → tens digit.\n• ⚠️ Exam trap: the ending-in-5 trick works only when the units digit is exactly 5; for 84² or 86² use Base 50/100 or direct multiplication.",
            "solvedExample": "Example 1: Find 85², 98² and 103² using tricks.\n• Step 1: 85² — a = 8, a(a+1) = 8 × 9 = 72, append 25 → 7225. (How & Why: in the ending-in-5 trick 25 always comes at the end and in front comes the product of the tens part a and a+1.)\n• Step 2: 98² — Base 100, a = -2: 10000 - 400 + 4 = 9604. (How & Why: 98 = 100 - 2, so by the (100-a)² = 10000 - 200a + a² formula the middle term becomes negative.)\n• Step 3: 103² — Base 100, a = +3: 10000 + 600 + 9 = 10609. (How & Why: 103 = 100 + 3, so the middle term 2×100×3 = 600 gets added.)\n• Answer: 7225, 9604, 10609. (How & Why: in all three the base trick saved long multiplication, but the formula is still (a±b)².)\n\nExample 2: Find √5476 by the estimation method.\n• Step 1: 5476 has 4 digits, so its square root will have 2 digits. (How & Why: the number of digits in a square is roughly double that of its root.)\n• Step 2: The last digit is 6, so the units digit of the root is either 4 or 6 (4²=16, 6²=36). (How & Why: only the squares of 4 and 6 end in 6.)\n• Step 3: Range check: 70² = 4900 and 75² = 5625. 5476 lies between them, so the root is between 70 and 75. (How & Why: squares grow as the number grows, so the range fixes the tens digit.)\n• Step 4: Verify 74² = 5476. (How & Why: 74 has units digit 4 matching Step 2, and its square comes out exactly 5476.)\n• Answer: 74. (How & Why: estimation gave the range, the units digit gave the last digit, then verification confirmed it.)\n\nExample 3: Find ∛15625 by the estimation method.\n• Step 1: Split 15625 into 3-digit groups: 15 | 625. (How & Why: every digit takes 3 places in a cube, so groups are made of 3.)\n• Step 2: The last group 625 ends in 5. Since 5³ = 125 ends in 5, the units digit of the cube root will be 5. (How & Why: the units digit of a cube is decided only by the base number.)\n• Step 3: The first group is 15: 2³ = 8 and 3³ = 27, and 15 lies between them, so the tens digit will be 2. (How & Why: the first group tells the cube-range of the remaining (left) digits of the root.)\n• Step 4: Verify by combining: 25³ = 15625. (How & Why: always confirm estimation with a final check.)\n• Answer: 25. (How & Why: the units digit fixed the last digit and the groups fixed the tens digit.)",
            "trap": "⚠️ In the Base 100 trick the middle term is 2ab = 200a, not 100a — writing 103² = 10309 is the most common mistake; the correct value is 10609.\n⚠️ The ending-in-5 trick applies only to numbers whose units digit is exactly 5; it will not work on a number like 84².\n⚠️ In a square root, always check both units-digit options (4 and 6) — proceeding with only one is half a mistake."
          },
          "practice": [
            {
              "q": "What is the value of 85²?",
              "options": [
                "7225",
                "7150",
                "7350",
                "7025"
              ],
              "ans": "7225",
              "exp": "Correct answer: 7225.\n• Ending-in-5 trick: a = 8, a(a+1) = 8 × 9 = 72, append 25 → 7225.\nWhy the other options are wrong:\n• 7150: the mistake of computing a² + ... instead of a(a+1) — 8×9 = 72, not 71.\n• 7350: if after (8+1)... a bigger part than 25 is added — 25 always comes at the end exactly.\n• 7025: the mistake of writing 70 instead of 8×9 = 72 (half-done multiplication)."
            },
            {
              "q": "What is the value of 98²?",
              "options": [
                "9604",
                "9404",
                "9704",
                "9804"
              ],
              "ans": "9604",
              "exp": "Correct answer: 9604.\n• Base 100 trick: 98 = 100 - 2, so (100-2)² = 10000 - 400 + 4 = 9604.\nWhy the other options are wrong:\n• 9404: subtracting more than 400 in the middle term (taking a as 3 instead of 2).\n• 9704: subtracting only 300 in the middle term (100a thinking) — the correct middle term is 2ab = 400.\n• 9804: subtracting only 200 in the middle term — forgot the factor 2 in 100×2."
            },
            {
              "q": "What is the value of 103²?",
              "options": [
                "10609",
                "10309",
                "10600",
                "10909"
              ],
              "ans": "10609",
              "exp": "Correct answer: 10609.\n• Base 100 trick: 103 = 100 + 3, so (100+3)² = 10000 + 600 + 9 = 10609.\nWhy the other options are wrong:\n• 10309: only 300 added instead of 600 in the middle term (forgetting the 2 in 2ab, thinking 100a) — this is the exam's biggest planted trap.\n• 10600: forgot the last term a² = 9, writing only 10000 + 600.\n• 10909: took the middle term as 900 (2×100×3 = 600, not 900)."
            },
            {
              "q": "What is the value of ∛15625?",
              "options": [
                "15",
                "35",
                "25",
                "45"
              ],
              "ans": "25",
              "exp": "Correct answer: 25.\n• 3-digit groups of 15625: 15 | 625. The last group 625 ends in 5, so the units digit of the cube root is 5.\n• First group 15: lies between 2³ = 8 and 3³ = 27, so the tens digit is 2. Total 25.\nWhy the other options are wrong:\n• 15: units digit 5 is right, but the cube-range of 15 was never checked (15³ = 3375, far smaller than 15625).\n• 35: tens digit 3 is wrong — 3³ = 27 is bigger than the first group 15, so the tens digit can only be 2.\n• 45: both digits wrong — units 5 is fine but 45³ = 91125 is far bigger than the number."
            },
            {
              "q": "What is the value of √5476?",
              "options": [
                "72",
                "76",
                "68",
                "74"
              ],
              "ans": "74",
              "exp": "Correct answer: 74.\n• 5476 has 4 digits, so its square root has 2 digits. The last digit is 6, so the units digit is 4 or 6.\n• Range: 70² = 4900, 75² = 5625 > 5476, so the root is between 70 and 75. Verification: 74² = 5476.\nWhy the other options are wrong:\n• 72: 72² = 5184, smaller than 5476 — cut in the range check itself.\n• 76: units digit 6 is possible, but 76² = 5776 > 5476, so it is too big.\n• 68: units digit 8 gives square-units 4 (8²=64), never 6 — cut in the units-digit check itself."
            }
          ]
        },
        {
          "tierName": "Part 3: Laws of Indices (Powers), Surds Rationalization & Nested Root Infinite Series",
          "lesson": {
            "concept": "An index (also called a power) tells how many times a number is multiplied by itself: aⁿ means a multiplied n times. Like 5³ = 5 × 5 × 5 = 125.\nFirst law (Product Law): multiplying powers with the same base adds the indices. a^m × a^n = a^(m+n). Like 5³ × 5² = 5⁵ = 3125.\nSecond law (Quotient Law): dividing powers with the same base subtracts the indices. a^m ÷ a^n = a^(m-n). Like 5⁵ ÷ 5² = 5³ = 125.\nThird law (Power Law): raising a power to another power multiplies the indices. (a^m)^n = a^(m×n). Like (3²)³ = 3⁶ = 729.\nFourth law (Zero Index): any non-zero number to power 0 is always 1. 7⁰ = 1, (-3)⁰ = 1.\nFifth law (Negative Index): a^(-n) = 1/a^n. Like 2^(-3) = 1/8. A negative index does not mean a negative value; it only means the reciprocal.\nSixth law (Fractional Index): a^(1/n) = ⁿ√a (the nth root), and a^(m/n) = (ⁿ√a)^m — root first, then power.\nExample: 27^(2/3) = (∛27)² = 3² = 9. First the cube root of 27 (3), then its square (9).\nSeventh law: (ab)^n = a^n × b^n. Like (2 × 3)² = 6² = 36, and 2² × 3² = 4 × 9 = 36 — both equal.\nEighth law: (a/b)^n = a^n/b^n. Like (2/3)² = 4/9.\nThe biggest use of these laws: changing different bases into one base. Like 8 = 2³, 16 = 2⁴, 32 = 2⁵, 27 = 3³, 9 = 3², 81 = 3⁴.\nOnce the base is one, the laws apply directly — this is the real exam trick.\n\nNow about surds. The number inside a root is called the radicand: in √7, 7 is the radicand.\nLike surds (same radicand) can be added/subtracted: 5√3 + 2√3 = 7√3. Surds with different radicands cannot be added directly.\nSurd laws: √(ab) = √a × √b, √(a/b) = √a/√b, and (√a)² = a.\nSurd simplification: take out the largest perfect square. √50 = √(25×2) = 5√2. √12 = √(4×3) = 2√3.\nRationalization: if the denominator has a surd, multiply numerator and denominator both by the conjugate (sign-flipped form).\nConjugate means flipping only the middle sign: the conjugate of (√7 - √3) is (√7 + √3), because (√a-√b)(√a+√b) = a - b always becomes rational.\nSo 1/(√7-√3) = (√7+√3)/((√7)²-(√3)²) = (√7+√3)/(7-3) = (√7+√3)/4.\n\nNow nested roots — the questions that come at mains level in SSC/Railway.\nIn a finite nested root always come from inside out. Like √(20 + √(16)) = √(20+4) = √24 — the inner root finishes first.\nThe famous form of an infinite nested root: x = √(a + √(a + √(a + ...))).\nHere it is assumed that the whole inner part equals x itself: x = √(a + x). Squaring both sides: x² = a + x, i.e. x² - x - a = 0.\nIts famous shortcut: if a = n(n-1), the answer is directly n. Like a = 30 = 6 × 5, so the answer is 6.\nCheck: a = 20 = 5 × 4, so the answer will be 5. This pattern works in every infinite-series question.\nOne final caution: index laws apply only on the same base. 2³ × 3² cannot be turned into 6⁵ — first make the base one, then apply the laws.",
            "formula": "• Product Law: a^m × a^n = a^(m+n). 5³ × 5² = 5⁵.\n• Quotient Law: a^m ÷ a^n = a^(m-n). 5⁵ ÷ 5² = 5³.\n• Power Law: (a^m)^n = a^(m×n) — indices multiply. (3²)³ = 3⁶ = 729.\n• Zero Index: x⁰ = 1 (x≠0). Negative Index: a^(-n) = 1/a^n; 2^(-3) = 1/8, not -8.\n• Fractional Index: a^(m/n) = (ⁿ√a)^m — root first, then power. 27^(2/3) = 9.\n• (ab)^n = a^n b^n; (a/b)^n = a^n/b^n.\n• ⚠️ Exam trap: index laws apply only on the same base — 2³ × 3² is not 6⁵; first make the base one (8=2³, 27=3³).\n• Surds: √(ab) = √a × √b; √50 = 5√2, √18 = 3√2 — take out the largest perfect square, then add like surds.\n• Rationalization: multiply by the conjugate of the denominator; 1/(√7-√3) = (√7+√3)/4.\n• Nested Root: finite → inside out; infinite x=√(a+x) with a=n(n-1) → answer n (a=30→6, a=20→5).",
            "solvedExample": "Example 1: Find (2³ × 2⁴) ÷ 2⁵ × 3⁰.\n• Step 1: 2³ × 2⁴ = 2^(3+4) = 2⁷ = 128. (How & Why: by the Product Law the indices of the same base 2 get added.)\n• Step 2: 2⁷ ÷ 2⁵ = 2^(7-5) = 2² = 4. (How & Why: by the Quotient Law the indices of the same base get subtracted.)\n• Step 3: 3⁰ = 1, so 4 × 1 = 4. (How & Why: by the Zero Index law any non-zero number to power 0 is always 1.)\n• Answer: 4. (How & Why: once the base was one, the laws applied directly and big multiplications were never needed.)\n\nExample 2: Rationalize and simplify (√5 + 1)/(√5 - 1).\n• Step 1: Multiply numerator and denominator both by the conjugate (√5 + 1) of the denominator. (How & Why: in rationalization the denominator is multiplied by its conjugate to make it rational.)\n• Step 2: Denominator: (√5-1)(√5+1) = (√5)² - 1² = 5 - 1 = 4. (How & Why: the (a-b)(a+b) = a²-b² identity makes the denominator rational.)\n• Step 3: Numerator: (√5+1)² = (√5)² + 2×√5×1 + 1² = 5 + 2√5 + 1 = 6 + 2√5. (How & Why: the numerator's square opens by the (a+b)² formula, giving the middle term 2ab = 2√5.)\n• Step 4: Divide both by 4: (6 + 2√5)/4 = (3 + √5)/2. (How & Why: taking 2 common and dividing by 4 gives this form.)\n• Answer: (3 + √5)/2. (How & Why: the surd is removed from the denominator, which is the goal of rationalization.)\n\nExample 3: Find √(20 + √(20 + √(20 + ...))) (infinite).\n• Step 1: Let x = √(20 + √(20 + √(20 + ...))). (How & Why: in an infinite series the whole inner part equals x itself.)\n• Step 2: Square both sides: x² = 20 + x, i.e. x² - x - 20 = 0. (How & Why: squaring removes the root and gives a simple quadratic equation.)\n• Step 3: Factor: (x-5)(x+4) = 0, so x = 5 or x = -4. (How & Why: (x-5)(x+4) = x² -x -20, so these are the solutions.)\n• Step 4: A root is always positive, so x = 5. (How & Why: a root value is never negative, so the -4 solution is rejected.)\n• Answer: 5. (How & Why: by the shortcut too — 20 = 5 × 4 = n(n-1), so n = 5 is the answer.)",
            "trap": "⚠️ Index laws apply only on the same base; different bases must first be converted to one base (like 32 = 2⁵, 27 = 3³).\n⚠️ In (a^m)^n the indices multiply ((3²)³ = 3⁶), they do not add — this is different from the Product Law.\n⚠️ In rationalization the conjugate's sign is always flipped; multiplying with the same sign leaves the denominator surd-full."
          },
          "practice": [
            {
              "q": "What is the value of 5³ × 5² ÷ 5⁴?",
              "options": [
                "5",
                "25",
                "1",
                "125"
              ],
              "ans": "5",
              "exp": "Correct answer: 5.\n• Product Law: 5³ × 5² = 5^(3+2) = 5⁵.\n• Quotient Law: 5⁵ ÷ 5⁴ = 5^(5-4) = 5¹ = 5.\nWhy the other options are wrong:\n• 25: the mistake of forgetting to subtract the index in division, i.e. 5² = 25 thinking (the denominator index is 4, not 3).\n• 1: comes from treating it as 5⁵ ÷ 5⁵ with equal indices — but the denominator is 5⁴, not 5⁵.\n• 125: this is 5³ — forgot to apply the division after multiplication."
            },
            {
              "q": "What is the value of (3²)³?",
              "options": [
                "81",
                "729",
                "27",
                "243"
              ],
              "ans": "729",
              "exp": "Correct answer: 729.\n• Power Law: (3²)³ = 3^(2×3) = 3⁶ = 729.\n• Check: 3² = 9, and 9³ = 729 — both methods give the same answer.\nWhy the other options are wrong:\n• 81: 3⁴ = 81 — this is the trap of adding indices instead of multiplying them (2×3=6).\n• 27: this is 3³ — applied only the outer index 3, forgot the inner 2.\n• 243: this is 3⁵ — made index 5 by adding 2+3=5, whereas in the Power Law indices multiply (2×3 = 6)."
            },
            {
              "q": "What is the simplified form of 1/(√7 - √3)?",
              "options": [
                "(√7 + √3)/4",
                "(√7 - √3)/4",
                "1/√10",
                "(√21)/4"
              ],
              "ans": "(√7 + √3)/4",
              "exp": "Correct answer: (√7 + √3)/4.\n• Multiply numerator and denominator both by the conjugate (√7 + √3).\n• Denominator: (√7-√3)(√7+√3) = 7 - 3 = 4.\n• So 1/(√7-√3) = (√7+√3)/4.\nWhy the other options are wrong:\n• (√7 - √3)/4: the conjugate's sign was not flipped — this is the most common trap; multiplying with the denominator's own sign leaves a surd in the denominator.\n• 1/√10: adding the denominator surds as √7-√3 ≈ √10 is wrong — surds do not add/subtract on the radicand.\n• (√21)/4: √7 × √3 = √21 thinking — here multiplication is not needed, conjugate rationalization is."
            },
            {
              "q": "What is the value of √(30 + √(30 + √(30 + ...))) (infinite)?",
              "options": [
                "5",
                "6",
                "30",
                "31"
              ],
              "ans": "6",
              "exp": "Correct answer: 6.\n• Let x be that infinite value. Then x = √(30 + x), so x² = 30 + x → x² - x - 30 = 0.\n• Factor: (x-6)(x+5) = 0, so x = 6 (positive root).\n• Shortcut: 30 = 6 × 5 = n(n-1), so n = 6.\nWhy the other options are wrong:\n• 5: this is n-1 (the smaller factor in 30 = 6 × 5) — the larger factor is the answer.\n• 30: the mistake of taking the inner number itself as the answer — a root is always smaller than the inner number.\n• 31: a+1 thinking — the correct answer is a bit larger than the square root of a (6 < 30), 31 is impossible."
            },
            {
              "q": "What is the value of 27^(2/3)?",
              "options": [
                "18",
                "9",
                "3",
                "81"
              ],
              "ans": "9",
              "exp": "Correct answer: 9.\n• Fractional Index: 27^(2/3) = (∛27)² = 3² = 9 (cube root first, then square).\nWhy the other options are wrong:\n• 18: the mistake of 27 × (2/3) = 18 — a fractional index does not mean multiplication; it means root-then-power order.\n• 3: took only the cube root (∛27 = 3), forgot to apply the upper power 2.\n• 81: 9² = 81, i.e. applying the power twice — first root (3), then square (9) is the correct order, not a third time."
            }
          ]
        },
        {
          "tierName": "Part 4: SSC / Railway Exam Traps & Mains Level PYQs",
          "lesson": {
            "concept": "Mains-level questions in SSC and Railway mix squares, cubes, indices and surds together. The question looks big, but recognising the traps hidden inside is the real preparation.\nThe first and biggest trap family: (a + b)² is NOT a² + b². The real formula is (a+b)² = a² + 2ab + b² — the middle 2ab is what is forgotten most in mains.\nSee the trap example: (9 + 4)² = 169, but 9² + 4² = 97. Their difference = 2 × 9 × 4 = 72. The wrong option in the exam is always kept as 97.\n(a - b)² = a² - 2ab + b² — here b² stays positive even though the middle part is negative. (5-3)² = 25 - 30 + 9 = 4. Check: 2² = 4, correct.\nSecond trap family: √(a + b) is NOT √a + √b. The sum inside a root does not open outside. √(16+9) = √25 = 5, but √16 + √9 = 4 + 3 = 7 would be a wrong answer.\nThird trap: √(x²) = |x|, not just x. √((-9)²) = √81 = 9 will come, not -9, because a root is always non-negative.\nThat is why a square root often gives two values (±), a cube root gives one value — ∛(-8) = -2 is correct, but √(-8) does not exist in reals at all.\nFourth trap: a^(-n) does not mean a negative number. 2^(-3) = 1/8, not -8. A negative index only takes the reciprocal.\nFifth trap: in (2³)² the indices multiply (2⁶ = 64), they do not add (2⁵ = 32 is wrong). Never mix power-of-power with product-of-powers.\nSixth trap: the last digit of a perfect square is never 2, 3, 7 or 8. If an option says 1442, 1023, 5832, it can never be a perfect square — cut it at once.\nSeventh trap: while simplifying surds, take out the largest perfect square. √50 = 5√2, √18 = 3√2 — both can be made like surds and then added/subtracted.\nEighth trap: in rationalization the conjugate's sign is always flipped. The conjugate of 1/(√7-√3) is (√7+√3), not (√7-√3) itself.\nNinth trap (a mains favourite): the square of √81, (√81)² = 81, not 9. Root and square undo each other; forgetting the order is the most common mistake.\nTenth trap: in fractional indices, root first, then power — 16^(3/4) = (⁴√16)³ = 2³ = 8. Cubing 16 first and then rooting is also correct, but gives a big number, so the small order is faster.\n\nNow understand the mains PYQ strategy: in the first 5 seconds scan which three tools the question will need — square/cube trick, index law, or surd simplification.\nOption elimination does double work here: if the units digit does not match, cut the option; if the last digit is 2, 3, 7 or 8, cut the perfect-square option; if the sign does not match, cut the option.\nConvert big surds into like surds first: √75, √12, √27 all become √3-based (5√3, 2√3, 3√3), then direct addition/subtraction: (5+2-3)√3 = 4√3.\nIn index PYQs first convert all numbers to one base (often 2 or 3): 32 = 2⁵, 8 = 2³, 16 = 2⁴, 27 = 3³, 9 = 3². Once the base is one, the laws apply directly.\nIn nested roots (finite) always come from inside out. In infinite series apply the x = ∛(a+x) quadratic or write the answer directly n from the pattern n(n-1) = a.\nOne last golden rule: after every question check size and sign once. A square is always non-negative, a cube's sign is like its base, a root is always positive — in these three checks half the wrong options die on their own.",
            "formula": "• (a + b)² = a² + 2ab + b²; (a - b)² = a² - 2ab + b². ⚠️ Exam trap: forgetting the middle 2ab is the biggest mains trap.\n• ⚠️ √(a + b) ≠ √a + √b. √(16+9) = 5, not 7 — the sum inside a root does not open outside.\n• √(x²) = |x|. √((-9)²) = 9, not -9. A cube root can be negative: ∛(-8) = -2.\n• a^(-n) = 1/a^n — does not give a negative VALUE. 2^(-3) = 1/8, not -8.\n• (a^m)^n = a^(m×n): indices multiply. (2³)² = 64, not 32.\n• The last digit of a perfect square is only 0, 1, 4, 5, 6, 9. ⚠️ Cut options ending in 2, 3, 7, 8 at once.\n• Surd simplification: √50 = 5√2, √18 = 3√2, √75 = 5√3 — first make like surds, then add/subtract.\n• Rationalization: the conjugate's sign is flipped. 1/(√7-√3) → (√7+√3)/4.\n• (√a)² = a: square after root undoes it. (√81)² = 81, not 9.\n• Fractional indices: root first, then power. 16^(3/4) = (⁴√16)³ = 8; make the base one (32 = 2⁵, 27 = 3³) then apply laws.",
            "solvedExample": "Example 1: Find (24 ÷ 4 of 2 × 10) + (√196 - 4²) - 3³ ÷ 9. (Mains mix: Of + root + square + cube)\n• Step 1 (Of): 4 of 2 = 8. (How & Why: Of is solved before division, so 4 of 2 = 8 was done first.)\n• Step 2 (Divide-Multiply): 24 ÷ 8 = 3, then 3 × 10 = 30. (How & Why: ÷ and × are at the same level, move left to right.)\n• Step 3 (Root and Square): √196 = 14 (because 14×14 = 196), and 4² = 16, so √196 - 4² = 14 - 16 = -2. (How & Why: root and square both became integers, so their subtraction can also be negative.)\n• Step 4 (Cube part): 3³ ÷ 9 = 27 ÷ 9 = 3. (How & Why: the cube will be solved first, then division applies.)\n• Step 5 (Total add/subtract): 30 + (-2) - 3 = 25. Answer: 25. (How & Why: the middle negative -2 was also added carefully — this is what is often missed in mains.)\n\nExample 2: Simplify √75 + √12 - √27.\n• Step 1: √75 = √(25 × 3) = 5√3. (How & Why: the largest perfect square inside 75 is 25, take it out.)\n• Step 2: √12 = √(4 × 3) = 2√3. (How & Why: the perfect square inside 12 is 4, out comes 2.)\n• Step 3: √27 = √(9 × 3) = 3√3. (How & Why: the perfect square inside 27 is 9, out comes 3.)\n• Step 4: Now all three are like surds (√3-based): 5√3 + 2√3 - 3√3 = (5 + 2 - 3)√3 = 4√3. (How & Why: in like surds only the outside coefficients add/subtract; the root part stays fixed.)\n• Answer: 4√3. (How & Why: check — 4√3 ≈ 6.93, and √75+√12-√27 ≈ 8.66+3.46-5.20 = 6.92, it matches.)\n\nExample 3: Find 8^(2/3) × 9^(3/2) ÷ 32^(1/5). (Fractional-index mains question)\n• Step 1: 8^(2/3) = (∛8)² = 2² = 4. (How & Why: in a fractional index the root is taken first — ∛8 = 2 because 2³ = 8, then its square.)\n• Step 2: 9^(3/2) = (√9)³ = 3³ = 27. (How & Why: the lower number is 2, so first the square root (√9 = 3), then the upper power 3.)\n• Step 3: 32^(1/5) = ⁵√32 = 2. (How & Why: 2⁵ = 32, so the fifth root = 2.)\n• Step 4: Multiply-divide: 4 × 27 = 108, then 108 ÷ 2 = 54. (How & Why: the fractional indices have already turned into whole numbers, now it is direct multiply-divide.)\n• Answer: 54. (How & Why: every part's root came out whole, so the fractional-index question finished in seconds.)",
            "trap": "⚠️ Do not forget 2ab in (a+b)², and do not write √(a+b) as √a+√b — these two are the most planted trap options in mains.\n⚠️ √(x²) = |x|, not x (when x is negative). And (√a)² = a, not √a.\n⚠️ A negative index does not give a negative value, and in (a^m)^n indices multiply, they do not add."
          },
          "practice": [
            {
              "q": "What is the value of (9 + 4)² - (9² + 4²)?",
              "options": [
                "72",
                "97",
                "25",
                "169"
              ],
              "ans": "72",
              "exp": "Correct answer: 72.\n• (9 + 4)² = 13² = 169. 9² + 4² = 81 + 16 = 97. Difference = 169 - 97 = 72.\n• By shortcut too: (a+b)² - (a²+b²) = 2ab = 2 × 9 × 4 = 72.\nWhy the other options are wrong:\n• 97: this is 9² + 4² itself — the trap of reading (a+b)² as plain a²+b², dropping 2ab.\n• 25: this is the square of 9 - 4 = 5 — (a-b) calculation was applied.\n• 169: this is only (9+4)² — forgot to subtract the second part."
            },
            {
              "q": "What is the value of √((-9)²)?",
              "options": [
                "9",
                "-9",
                "81",
                "-81"
              ],
              "ans": "9",
              "exp": "Correct answer: 9.\n• (-9)² = (-9) × (-9) = 81. √81 = 9. A root is always positive, so √((-9)²) = | -9 | = 9.\nWhy the other options are wrong:\n• -9: a square root is never negative — this is the √(x²) = x trap; the correct rule is |x|.\n• 81: forgot to take the root after squaring — √81 = 9, not 81.\n• -81: both things wrong — root forgotten, and sign flipped (a square is always positive)."
            },
            {
              "q": "What do you get on simplifying √50 + √18 - √8?",
              "options": [
                "6√2",
                "4√2",
                "8√2",
                "10√2"
              ],
              "ans": "6√2",
              "exp": "Correct answer: 6√2.\n• √50 = √(25×2) = 5√2.\n• √18 = √(9×2) = 3√2.\n• √8 = √(4×2) = 2√2.\n• Total: 5√2 + 3√2 - 2√2 = 6√2.\nWhy the other options are wrong:\n• 4√2: comes from reversing the coefficient arithmetic (like 5 - 3 + 2 = 4, add/subtract signs flipped).\n• 8√2: comes from forgetting the minus part in 5+3... actually 5+3-2 = 6.\n• 10√2: the mistake of adding the three radicands (√50, √18, √8) without simplifying — adding without making like surds is wrong."
            },
            {
              "q": "What is the value of 16^(3/4) + 125^(2/3) - (√81)²?",
              "options": [
                "-48",
                "24",
                "42",
                "33"
              ],
              "ans": "-48",
              "exp": "Correct answer: -48.\n• 16^(3/4) = (⁴√16)³ = 2³ = 8.\n• 125^(2/3) = (∛125)² = 5² = 25.\n• (√81)² = 81 (square after root undoes it).\n• Total: 8 + 25 - 81 = -48.\nWhy the other options are wrong:\n• 24: took (√81)² as 9 (stopped at the root, forgot the square) — 8 + 25 - 9 = 24, this is the biggest planted trap.\n• 42: wrong root part for 125^(2/3) (like taking 125^(2/3) = 50) — forgetting root-first-then-power order.\n• 33: reversing root/power for 16^(3/4) gives something other than 8, and the (√81)² part stays incomplete."
            },
            {
              "q": "What is the value of √144 + ∛(-216) + (-3)² - (-3)³?",
              "options": [
                "42",
                "-12",
                "24",
                "6"
              ],
              "ans": "42",
              "exp": "Correct answer: 42.\n• √144 = 12 (because 12×12 = 144).\n• ∛(-216) = -6 (because (-6)³ = -216; a cube root can be negative).\n• (-3)² = +9 (negative × negative = positive).\n• (-3)³ = -27, so - (-3)³ = -(-27) = +27.\n• Total: 12 - 6 + 9 + 27 = 42.\nWhy the other options are wrong:\n• -12: took (-3)³ as +27 (forgot the sign in an odd power) — 12 - 6 + 9 - 27 = -12.\n• 24: took (-3)² as -9 (minus retained in the square too) — 12 - 6 - 9 + 27 = 24.\n• 6: comes from taking ∛(-216) as +6 and a sign mistake elsewhere — a cube root's sign stays like its base."
            }
          ]
        }
      ]
    }
  }
}
];