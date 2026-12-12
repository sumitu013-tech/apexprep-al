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
        "title": "Chapter 1: Number System & VBODMAS Simplification (Complete Chapter)",
        "tiers": [
          {
            "tierName": "Part 1: Zero Basics — Number Types (Natural, Whole, Integer, Prime, Rational) & Divisibility Rules (2 to 13)",
            "lesson": {
              "concept": "Number System matlab numbers ko pehchanne ki bhasha hai — har number kis family se hai, ye jaanna exam mein half sawal wahin solve kar deta hai.\nSocho jab tum ginti shuru karte ho: 1, 2, 3, 4... yehi sabse pehli family hai.\n\nNatural Numbers (N): 1, 2, 3, 4, ... ginne wale numbers. Inme 0 NAHI hota, kyunki ginti hamesha 1 se shuru hoti hai — Indian exams mein 0 ko natural number nahi mana gaya hai.\nWhole Numbers (W): 0, 1, 2, 3, ... matlab natural numbers mein 0 jod do. 0 sirf whole number hai, natural nahi — ye SSC ka classic trap hai.\nIntegers (Z): ..., -3, -2, -1, 0, 1, 2, 3, ... negative, zero aur positive teeno. Integer ka matlab hai \"poora number\" — aadha ya decimal number integer nahi hota.\nZero ek special number hai: ye na positive hai na negative, na prime hai na composite — bilkul neutral hai.\n\nRational Numbers (Q): har wo number jo p/q ki form mein likha ja sake, jahan p aur q integers hain aur q ≠ 0 hai.\nHar integer ek rational number bhi hai, kyunki 5 = 5/1 likh sakte hain. Lekin har rational integer nahi hota — 3/5 rational hai, integer nahi hai.\nRational numbers do type ke hote hain: jin ka decimal khatam ho jata hai (jaise 1/4 = 0.25) aur jin ka decimal repeat hota rehta hai (jaise 1/3 = 0.333...).\nIrrational Numbers: jo p/q mein NAHI likhe ja sakte. Unka decimal kabhi khatam nahi hota aur kabhi repeat bhi nahi hota — jaise √2, √3 aur π (pi).\nReal Numbers = saare Rational + saare Irrational. Exam mein jo bhi number dikhega, wo real number hi hoga.\n\nAb aate hain Prime Numbers par: wo number jo 1 se bada ho aur jiske sirf DO factors hon — 1 aur khud wo number. Jaise 2, 3, 5, 7, 11, 13, 17, 19, 23.\n1 prime NAHI hai, kyunki uska sirf ek hi factor hota hai (khud 1). Aur 1 composite bhi nahi hai — 1 dono se alag, apni class hai.\n2 sabse chhota prime number hai aur akela even prime hai, kyunki baaki saare primes odd hote hain.\nComposite Numbers: 1 se bade wo numbers jin ke 2 se zyada factors hon — jaise 4 (1, 2, 4), 6 (1, 2, 3, 6), 9 (1, 3, 9).\nCo-prime numbers: unka HCF = 1 hota hai. Dhyan do — 4 aur 9 dono composite hain, phir bhi co-prime hain kyunki 1 ke alawa koi common factor nahi hai.\nTwin Primes: do prime numbers jin ke beech ka antar sirf 2 ho, jaise (3, 5), (5, 7), (11, 13), (17, 19).\nEven number wo hai jo 2 se kat jata hai, odd wo jo 2 se nahi kat sakta. Ek even aur ek odd ka jod hamesha odd hota hai.\n\nEk sabse powerful exam idea: divisibility rule yaad karne ki asal wajah uska REASON hai. Jaise 10 ko 3 se bhaag dene par 1 bachta hai, isiliye 3 ka rule digits ke jod par chalta hai.\nDivisibility by 2: aakhiri digit (unit digit) 0, 2, 4, 6 ya 8 ho to pura number 2 se katega.\nDivisibility by 3: digits ka jod 3 se katega to pura number 3 se katega. Example 48240: jod = 4+8+2+4+0 = 18 aur 18 ÷ 3 = 6, matlab number 3 se katega.\nDivisibility by 5: aakhiri digit 0 ya 5. Divisibility by 10: aakhiri digit sirf 0.\nDivisibility by 4: last TWO digits se bana number 4 se katega, kyunki 100 khud 4 se kat jata hai. Divisibility by 8: last THREE digits se bana number 8 se katega, kyunki 1000 khud 8 se kat jata hai.\nDivisibility by 6: number 2 se bhi katna chahiye aur 3 se bhi. Divisibility by 12: 3 se bhi aur 4 se bhi — dono conditions ek saath chahiye.\nDivisibility by 9: digits ka jod 9 se katega to pura number 9 se katega.\nDivisibility by 11: right se start karke alternating (+, -, +, -) jod ka antar 0 ya 11 ka multiple hoga.\nDivisibility by 7: aakhiri digit ko double karke baaki bache hue number se ghatao. Agar result 7 se kat jaye to pura number 7 se katega.\nDivisibility by 13: aakhiri digit ko 4 guna karke baaki bache number mein jodo. Agar result 13 se kat jaye to pura number 13 se katega.",
              "formula": "• Natural Numbers N = {1, 2, 3, ...} — 0 shamil nahi hai.\n• Whole Numbers W = {0, 1, 2, 3, ...} — 0 sirf whole hai, natural nahi.\n• Integers Z = {..., -2, -1, 0, 1, 2, ...} — har poora number, negative bhi.\n• Rational Q = p/q (q ≠ 0); har integer rational hai kyunki 5 = 5/1.\n• Irrational: p/q mein nahi likha ja sakta; decimal na khatam, na repeat (√2, π).\n• Prime: sirf 2 factors (1 aur khud); 1 na prime na composite; 2 akela even prime hai.\n• Composite: 1 se bada aur 2 se zyada factors. Co-prime: HCF = 1 (jaise 4, 9).\n• ⚠️ Exam Trap: 0 ko natural mat kehna; 1 ko prime mat kehna; 9, 25, 49 composite hain — perfect square hone se prime nahi ban jate.\n• Divisibility: 2→last digit even | 3→digit sum ÷3 | 4→last 2 digits ÷4 | 5→0/5 | 6→2+3 dono | 7→rest − 2×last | 8→last 3 digits ÷8 | 9→digit sum ÷9 | 10→last digit 0 | 11→alternating diff ÷11 | 12→3+4 dono | 13→rest + 4×last.\n• ⚠️ Exam Trap: 6 ke liye sirf 3 dekhna kaafi nahi — number even bhi hona chahiye; 12 ke liye 3 aur 4 dono zaroori hain.",
              "solvedExample": "Example 1: Classification — numbers hain: -7, 0, 3/5, √2, 11. Har ek ki family pehchano.\n• -7: Integer aur Rational hai, Natural/Whole nahi. (Kaise aur Kyun: negative numbers sirf Integers aur usse badi families mein aate hain, aur -7 = -7/1 isliye rational hai.)\n• 0: Whole, Integer aur Rational hai; Natural nahi hai. (Kaise aur Kyun: ginti 1 se shuru hoti hai isliye 0 natural nahi, lekin 0 = 0/1 isliye rational hai.)\n• 3/5: Sirf Rational hai. (Kaise aur Kyun: ye p/q form mein hai isliye rational hai, lekin poora number nahi hai isliye integer nahi hai.)\n• √2: Sirf Irrational (Real) hai. (Kaise aur Kyun: iska decimal 1.41421356... kabhi khatam nahi hota aur repeat bhi nahi hota, isliye p/q mein likha hi nahi ja sakta.)\n• 11: Natural, Whole, Integer, Rational — sab hai, aur Prime bhi hai. (Kaise aur Kyun: 11 ke factors sirf 1 aur 11 hain, isliye prime hai.)\n\nExample 2: Kya 48236 number 3, 4, 6 aur 11 se kat sakta hai? Har rule lagao.\n• By 3: digit sum = 4+8+2+3+6 = 23; 23 ko 3 se bhaag nahi jata. (Kaise aur Kyun: 3 ka rule kehta hai digit sum 3 se katna chahiye; 23 nahi kat ta, isliye 48236 bhi 3 se nahi katega.)\n• By 4: last two digits = 36; 36 ÷ 4 = 9 pura kata. (Kaise aur Kyun: 100 khud 4 se kat jata hai, isliye sirf last 2 digits dekhna kaafi hai.)\n• By 6: Number 3 se hi nahi kata, isliye 6 se bhi nahi katega. (Kaise aur Kyun: 6 = 2 × 3, matlab 6 se katne ke liye 2 aur 3 dono se katna zaroori hai.)\n• By 11: right se alternating jod = 6 - 3 + 2 - 8 + 4 = 1; 1 na 0 hai na 11 ka multiple. (Kaise aur Kyun: 10 ≡ -1 (mod 11) hota hai, isliye 11 ka rule alternating jod par chalta hai.)\n\nExample 3: Kya 123456, 8 se aur 13 se kat sakta hai? 13 wala trick step by step lagao.\n• By 8: last three digits = 456; 456 ÷ 8 = 57 pura kata. (Kaise aur Kyun: 1000 khud 8 se kat jata hai, isliye sirf last 3 digits dekhna kaafi hai.)\n• By 13 (Step 1): aakhiri digit 6 ko 4 guna = 24; baaki number 12345 + 24 = 12369. (Kaise aur Kyun: 13 ke rule mein last digit × 4 baaki mein jodte hain kyunki 10 × 4 = 40, aur 40 ko 13 se bhaag dene par 1 bachta hai — ye 10 ki jagah kaam karta hai.)\n• By 13 (Step 2): 12369 par phir wahi trick: 1236 + (9 × 4) = 1236 + 36 = 1272. (Kaise aur Kyun: bada number chhota karne ke liye trick baar-baar lagate hain jab tak 2-digit number na ban jaye.)\n• By 13 (Step 3): 1272 → 127 + (2 × 4) = 135. (Kaise aur Kyun: har step mein number chhota hota gaya, lekin 13 se katne ki property nahi badli.)\n• By 13 (Step 4): 135 → 13 + (5 × 4) = 33; 33 ko 13 se bhaag nahi jata. (Kaise aur Kyun: aakhiri result 33, 13 se nahi kata, isliye original number 123456 bhi 13 se nahi katega.)",
              "trap": "⚠️ 0 natural nahi, sirf whole hai. 1 na prime hai na composite — ye dono sabse zyada pooche jaane wale traps hain.\n⚠️ Perfect squares (9, 25, 49) prime NAHI hote, wo composite hote hain kyunki unke 2 se zyada factors hote hain.\n⚠️ 6 ke liye 2 aur 3 dono check karo; 12 ke liye 3 aur 4 dono. Sirf ek condition dekhkar tick mat lagao."
            },
            "practice": [
              {
                "q": "Inme se kaun-sa number na prime hai, na composite hai?",
                "options": [
                  "0",
                  "1",
                  "4",
                  "9"
                ],
                "ans": "1",
                "exp": "Sahi jawab: 1.\n• 1 ke factors sirf ek hain — khud 1. Prime ke liye exactly 2 factors chahiye (1 aur khud), isliye 1 prime nahi hai.\n• Composite ke liye bhi 2 se zyada factors chahiye, isliye 1 composite bhi nahi hai — 1 apni alag class hai.\nBaaki options kyun galat hain:\n• 0: 0 na prime hai na composite bhi hai, lekin exam mein 'neither' poochne par jawab hamesha 1 hota hai kyunki 0 prime/composite ki list mein — factors wali family mein ginna hi nahi jata; 0 ek whole/integer hai, iska factor test hi nahi hota.\n• 4: factors 1, 2, 4 — 2 se zyada, isliye composite hai.\n• 9: factors 1, 3, 9 — 2 se zyada, isliye composite hai (perfect square hone se prime nahi ban jata)."
              },
              {
                "q": "Inme se kaun-sa number 11 se pura kat sakta hai (divisible by 11)?",
                "options": [
                  "48236",
                  "13579",
                  "2728",
                  "4567"
                ],
                "ans": "2728",
                "exp": "Sahi jawab: 2728.\n• Rule: right se alternating jod ka antar 0 ya 11 ka multiple hona chahiye. 2728 ke liye: 8 - 2 + 7 - 2 = 11. 11, 11 ka multiple hai, isliye 2728 ÷ 11 = 248 pura katega.\nBaaki options kyun galat hain:\n• 48236: 6 - 3 + 2 - 8 + 4 = 1 — na 0, na 11 ka multiple, isliye nahi katega.\n• 13579: 9 - 7 + 5 - 3 + 1 = 5 — 11 ka multiple nahi hai.\n• 4567: 7 - 6 + 5 - 4 = 2 — 11 se nahi katega.\nTrick yaad rakho: 11 ke liye hamesha right se + - + - lagao, answer 0 ya 11, 22, 33... aana chahiye."
              },
              {
                "q": "Sabse chhota 4-digit number kaun-sa hai jo 12 se pura kat sakta hai?",
                "options": [
                  "1002",
                  "1008",
                  "1014",
                  "1020"
                ],
                "ans": "1008",
                "exp": "Sahi jawab: 1008.\n• 12 = 3 × 4, isliye number ko 3 se bhi aur 4 se bhi katna chahiye. 1008: digit sum = 1+0+0+8 = 9, 9 ÷ 3 kata; last two digits 08, 8 ÷ 4 kata. Dono conditions poori, isliye 1008 ÷ 12 = 84.\n• Ye sabse chhota kyun hai: 1000 se upar 12 ka pehla pura multiple 1008 hi hai (1000 = 12×83 + 4, isliye agla multiple 1000 + 8 = 1008).\nBaaki options kyun galat hain:\n• 1002: digit sum = 3 (3 se kata), lekin last two digits 02, 2 ÷ 4 nahi kata — 4 wali condition fail.\n• 1014: digit sum = 6 (3 se kata), lekin last two digits 14 ÷ 4 nahi kata — 4 wali condition fail.\n• 1020: ye 12 se kat sakta hai (1020 ÷ 12 = 85), lekin 1008 se bada hai, isliye 'sabse chhota' nahi hai."
              },
              {
                "q": "Inme se kaun-sa number Irrational hai?",
                "options": [
                  "√9",
                  "0.333...",
                  "√2",
                  "22/7"
                ],
                "ans": "√2",
                "exp": "Sahi jawab: √2.\n• √2 ka decimal 1.41421356... kabhi khatam nahi hota aur kabhi kisi pattern mein repeat bhi nahi hota — isliye isko p/q ki form mein likha hi nahi ja sakta, isliye ye irrational hai.\nBaaki options kyun galat hain:\n• √9 = 3 — ek perfect square ki root poora integer deti hai, aur har integer rational hota hai (3 = 3/1).\n• 0.333... = 1/3 — decimal repeat ho raha hai, aur jo repeat ho use p/q mein likh sakte hain, isliye rational hai.\n• 22/7 — yekhud p/q form mein hai (22 aur 7 integers hain), isliye rational hai. Ye π ki approx value hai, asal π irrational hai."
              },
              {
                "q": "13 wale trick se check karo — kaun-sa number 13 se pura kat sakta hai?",
                "options": [
                  "6552",
                  "7845",
                  "1234",
                  "5678"
                ],
                "ans": "6552",
                "exp": "Sahi jawab: 6552.\n• Trick: last digit × 4 jodo baaki mein, baar-baar lagao. 6552 → 655 + (2×4) = 663 → 66 + (3×4) = 78 → 78 ÷ 13 = 6 pura kata, isliye 6552 bhi 13 se katega (6552 ÷ 13 = 504).\nBaaki options kyun galat hain:\n• 7845 → 784 + 20 = 804 → 80 + 16 = 96 → 96 ÷ 13 nahi kata (13×7 = 91), isliye nahi katega.\n• 1234 → 123 + 16 = 139 → 13 + 36 = 49 → 49 ÷ 13 nahi kata.\n• 5678 → 567 + 32 = 599 → 59 + 36 = 95 → 95 ÷ 13 nahi kata (13×7 = 91)."
              }
            ]
          },
          {
            "tierName": "Part 2: VBODMAS Priority Order, Bracket Opening & 'Of' vs 'Multiply' Trap",
            "lesson": {
              "concept": "VBODMAS ka matlab sirf \"BODMAS yaad karna\" nahi hai — iska matlab hai pehle V, phir B, phir O, phir D/M, phir A/S. Isi order se har step solve hota hai, koi shortcut order nahi badal sakta.\nV = Vinculum, matlab number ke upar lagi hui seedhi line (bar). Example: 8 - 3̄ mein 3 ke upar line hai, ise bar kehte hain.\nBar sabse pehle solve hoti hai — bracket se bhi pehle, kyunki bar khud ek chhota bracket jaisa kaam karti hai.\nBar ke bahar wala minus sign bar ke andar NAHI ghusta. 18 - (8 - 3̄): pehle bar = 8 - 3 = 5, phir (18 - 5) = 13. Bahar ka minus andar jaakar +3 nahi banega.\n\nB = Brackets: ( ), { }, [ ]. Khulne ka order hamesha chhote se bade ki taraf hota hai — pehle ( ), phir { }, phir [ ]. Isse ulta kabhi nahi hota.\nEk bracket ke andar dusra bracket ho to sabse andar wala pehle khulta hai — bilkul pyaaz ki paraton ki tarah, andar se bahar ki taraf khulta hai.\nMinus sign bracket ke bahar ho to bracket kholne par andar ke saare signs palat jate hain: -(a - b) = -a + b. Plus sign ke bahar ho to koi change nahi hota.\nBina sign ke bracket ke aage number ho, jaise 3(2+1), to uska matlab hai 3 × (2+1) = 9. Bracket khud ek multiply chhupaye hota hai.\n\nO = Of, matlab Hindi mein \"ka\". Jaise \"4 ka 2\" matlab 4 × 2 = 8. Lekin Of sirf ek aam multiply nahi hai — Of, Divide (÷) se BHI pehle solve hota hai, aur ye VBODMAS ka sabse bada trap hai.\nExample trap: 36 ÷ 6 of 3. Agar tum pehle 36 ÷ 6 = 6 karoge to jawab 18 aayega — ye GALAT hai. Sahi tareeka: pehle 6 of 3 = 18, phir 36 ÷ 18 = 2.\nPercentage wale sawalon mein \"15% of 240\" mein bhi yahi Of lagta hai: 15/100 × 240 = 36.\n\nD = Divide (÷) aur M = Multiply (×): ye dono EK hi level par hain. Inka order left se right hota hai — jahan pehle operator dikhe, wahi pehle solve hoga.\nIska matlab ye nahi ki poore sawal mein saari divide pehle aur saari multiply baad mein hongi. 48 ÷ 8 × 3 mein left se chalo: 48 ÷ 8 = 6, phir 6 × 3 = 18.\nA = Add (+) aur S = Subtract (-): ye bhi ek hi level par hain, left se right chalte hain, lekin multiplication/division ke baad hi aate hain.\nPoora VBODMAS order ek line mein: V (bar) → B (bracket) → O (Of) → D/M (left-right) → A/S (left-right).\n\nFraction bar (upar-neeche wali line) bhi ek bracket ki tarah kaam karti hai: pehle numerator (upar wala hissa) aur denominator (neeche wala hissa) alag-alag solve karo, phir aakhiri mein divide karo.\nJaise (18 + 6) ÷ (4 - 1): upar 24, neeche 3, jawab 8. Fraction ho ya na ho, upar aur neeche wale hisse pehle khatam hote hain.\nNegative numbers ke signs yaad rakho: (+) × (+) = +, (-) × (-) = +, (+) × (-) = -, (-) × (+) = -. Do minus milkar plus ban jate hain.\nDecimal numbers par bhi VBODMAS bilkul waisa hi lagta hai — decimal hone se order bilkul nahi badalta.\nSabse safe exam strategy: pehle bar, phir sabse andar wala bracket, phir bahar ki taraf brackets, phir Of, phir ÷× left-right, aur aakhiri mein jod-ghatav left se right.\nHar step ke baad naya number likho aur purane par kata lagao — lambi calculation mein purana number dubara gin lena sabse aam galti hai.\nSpeed trick: sawal ko pehle scan karke dekho ki bar ya Of hai ya nahi — agar hai to wahi pehla step hoga, aur wahi step sabse zyada students miss karte hain.\nAakhiri golden rule: har bracket khulne par number chhota hona chahiye. Agar bracket kholne ke baad number badh raha hai, to kahin sign wali galti hui hai — wahi ruk kar check karo.",
              "formula": "• VBODMAS order: V (Bar) > B (Bracket ()→{}→[]) > O (Of = ka) > D/M (÷, × left se right) > A/S (+, - left se right).\n• Bar rule: number ke upar wali line sabse pehle solve hoti hai; bahar ka minus andar nahi jata. 18-(8-3̄): bar = 5 → 18-5 = 13.\n• Bracket order: pehle ( ), phir { }, phir [ ]; sabse andar wala bracket hamesha pehle khulta hai.\n• Minus-bracket rule: -(a-b) = -a+b (andar ke signs palat jate hain); +(a-b) = a-b (koi change nahi).\n• ⚠️ Exam Trap (Of wala): 36÷6 of 3 = 36÷18 = 2. Pehle 36÷6 karna sabse bada trap hai — Of, Divide se pehle aata hai.\n• D/M same level: 48÷8×3 = 6×3 = 18 (left se right). \"Saari ÷ pehle, saari × baad mein\" wala myth galat hai.\n• A/S same level: jod-ghatav, ÷× ke baad aata hai aur left se right hota hai.\n• Fraction bar: pehle numerator solve karo, phir denominator, aakhiri mein divide karo.\n• Bina sign wala bracket chhupa multiply hai: 3(2+1) = 3×3 = 9.\n• ⚠️ Exam Trap: bracket kholte hi andar ke signs dobara check karo; minus ke baad bracket aate hi andar ke -, + palat jayenge.",
              "solvedExample": "Example 1: 36 ÷ 6 of 3 + [15 - (8 - 3)] ka maan nikalo.\n• Step 1 (Bracket): pehle (8 - 3) = 5. (Kaise aur Kyun: sabse andar wala bracket sabse pehle khulta hai, isliye pehle chhota bracket solve hua.)\n• Step 2 (Bracket): [15 - 5] = 10. (Kaise aur Kyun: andar wala bracket khatam hote hi bahar wala bada bracket khulta hai.)\n• Step 3 (Of): 6 of 3 = 6 × 3 = 18. (Kaise aur Kyun: Of ka matlab multiply hai, aur Of Divide se pehle solve hota hai — isliye 36 ÷ 6 pehle nahi kiya.)\n• Step 4 (Divide): 36 ÷ 18 = 2. (Kaise aur Kyun: Of wala hissa 18 ban gaya, ab divide ki baari aayi.)\n• Step 5 (Add): 2 + 10 = 12. Jawab: 12. (Kaise aur Kyun: jod-ghatav VBODMAS mein sabse aakhiri mein aata hai.)\n\nExample 2: 25 - [16 - {14 - (18 - 8 - 3̄)}] ka maan nikalo. Bar wala sawal hai.\n• Step 1 (Bar): 8 - 3̄ pehle solve hoga, bar ke andar 8 - 3 = 5. (Kaise aur Kyun: VBODMAS mein V sabse pehle aata hai, bar bracket se bhi pehle solve hoti hai.)\n• Step 2 (Chhota Bracket): (18 - 5) = 13. (Kaise aur Kyun: bar khatam hote hi uske bahar wala ( ) bracket khulta hai; bahar ka minus andar nahi gaya.)\n• Step 3 (Maans Bracket): {14 - 13} = 1. (Kaise aur Kyun: ( ) ke baad {} khulne ki baari aati hai.)\n• Step 4 (Bada Bracket): [16 - 1] = 15. (Kaise aur Kyun: {} khatam hote hi sabse bahar wala [ ] bracket bachta hai.)\n• Step 5 (Subtract): 25 - 15 = 10. Jawab: 10. (Kaise aur Kyun: saare brackets khatam, ab aakhiri ghatav bacha hai.)\n\nExample 3: 72 ÷ [12 - {18 ÷ 3 of 2 + (7 - 4)}] ka maan nikalo.\n• Step 1 (Chhota Bracket): (7 - 4) = 3. (Kaise aur Kyun: sabse andar wala ( ) bracket sabse pehle khulta hai.)\n• Step 2 (Of): 3 of 2 = 3 × 2 = 6. (Kaise aur Kyun: Of, Divide se pehle solve hota hai, isliye 18 ÷ 3 pehle nahi kiya.)\n• Step 3 (Divide): 18 ÷ 6 = 3. (Kaise aur Kyun: Of wala hissa 6 ban gaya, ab divide lag sakta hai.)\n• Step 4 (Maans Bracket): {3 + 3} = 6. (Kaise aur Kyun: {} ke andar divide aur chhota bracket dono khatam ho chuke hain, ab unka jod hoga.)\n• Step 5 (Bada Bracket): [12 - 6] = 6. (Kaise aur Kyun: {} khatam hote hi [ ] khulta hai.)\n• Step 6 (Divide): 72 ÷ 6 = 12. Jawab: 12. (Kaise aur Kyun: saare brackets khatam, aakhiri mein divide bacha hai.)",
              "trap": "⚠️ Of wala trap sabse bada hai: 36÷6 of 3 mein pehle 36÷6 mat karna, pehle 6 of 3 = 18 karo.\n⚠️ Bar ke bahar ka minus andar nahi jata — 18-(8-3̄) mein bahar ka minus +3 nahi banega.\n⚠️ ÷ aur × ek hi level par hain: left se right chalo, \"saari ÷ pehle\" wala myth exam mein galat jawab deta hai."
            },
            "practice": [
              {
                "q": "24 ÷ 4 of 2 + 7 ka maan kya hoga?",
                "options": [
                  "19",
                  "10",
                  "3",
                  "12"
                ],
                "ans": "10",
                "exp": "Sahi jawab: 10.\n• Step 1 (Of sabse pehle): 4 of 2 = 4 × 2 = 8.\n• Step 2 (Divide): 24 ÷ 8 = 3.\n• Step 3 (Add): 3 + 7 = 10.\nBaaki options kyun galat hain:\n• 19: ye tab aata hai jab pehle 24 ÷ 4 = 6 karke left-to-right 6 × 2 = 12, phir 12 + 7 = 19 karte hain — Of wala trap, exam isi ko rakhte hain.\n• 3: ye Step 2 tak ka jawab hai; aakhiri +7 bhool gaye to 3 aayega.\n• 12: 24 ÷ 4 = 6 × 2 = 12 — Of ko aam multiply samajhkar left-to-right chalne aur phir +7 bhoolne se aata hai."
              },
              {
                "q": "40 - [20 - {12 - (6 - 2)}] ka maan nikalein:",
                "options": [
                  "28",
                  "12",
                  "32",
                  "24"
                ],
                "ans": "28",
                "exp": "Sahi jawab: 28.\n• Step 1: (6 - 2) = 4.\n• Step 2: {12 - 4} = 8.\n• Step 3: [20 - 8] = 12.\n• Step 4: 40 - 12 = 28.\nBaaki options kyun galat hain:\n• 12: ye Step 3 ka beech wala jawab hai — sabse bahar ka 40 - ... karna bhool gaye to 12 aayega.\n• 32: sabse bahar wala [ ] bracket skip karke seedha 40 - 8 karne se aata hai.\n• 24: agar (6 - 2) ki jagah 6 + 2 = 8 liya jaye to: {12 - 8} = 4, [20 - 4] = 16, 40 - 16 = 24 aata hai — andar wale ghatav ko jod padhne wali galti."
              },
              {
                "q": "30 - [18 - {12 - (9 - 4 - 1̄)}] ka maan kya hoga?",
                "options": [
                  "18",
                  "12",
                  "24",
                  "6"
                ],
                "ans": "18",
                "exp": "Sahi jawab: 18.\n• Step 1 (Bar): 4 - 1̄ = 4 - 1 = 3.\n• Step 2 (Chhota Bracket): (9 - 3) = 6.\n• Step 3 (Maans Bracket): {12 - 6} = 6.\n• Step 4 (Bada Bracket): [18 - 6] = 12.\n• Step 5 (Subtract): 30 - 12 = 18.\nBaaki options kyun galat hain:\n• 12: ye Step 4 ka beech wala jawab hai — sabse bahar ka 30 - ... bhool gaye to 12 aayega.\n• 24: sabse bahar wala [18 - ...] bracket skip karke seedha 30 - 6 karne se aata hai.\n• 6: {12 - 6} = 6 par ruk gaye, ya [18 - 12] = 6 liya — dono hi adhoori calculation hain, aakhiri step baki reh gaya."
              },
              {
                "q": "15 - (8 - 3) + 2 × 4 ka maan nikalein:",
                "options": [
                  "18",
                  "12",
                  "10",
                  "28"
                ],
                "ans": "18",
                "exp": "Sahi jawab: 18.\n• Step 1 (Bracket): (8 - 3) = 5.\n• Step 2 (Multiply): 2 × 4 = 8.\n• Step 3 (Left se right jod-ghatav): 15 - 5 = 10, phir 10 + 8 = 18.\nBaaki options kyun galat hain:\n• 12: agar bracket ke baad minus andar ghusa kar 15 - 8 - 3 + 8 = 12 karte hain to yahi aata hai — minus-bracket sign wali galti.\n• 10: sirf bracket solve karke ruk gaye (15 - 5 = 10), aakhiri + 2 × 4 bhool gaye.\n• 28: bahar wale minus ko plus padh liya to 15 + 5 + 8 = 28 aata hai."
              },
              {
                "q": "(18 + 6) ÷ (4 - 1) × 2 + 9 ÷ 3 of 3 ka maan kya hoga?",
                "options": [
                  "17",
                  "25",
                  "19",
                  "11"
                ],
                "ans": "17",
                "exp": "Sahi jawab: 17.\n• Step 1 (Brackets): (18 + 6) = 24 aur (4 - 1) = 3.\n• Step 2 (Divide-Multiply left-right): 24 ÷ 3 = 8, phir 8 × 2 = 16.\n• Step 3 (Of sabse pehle): 3 of 3 = 9.\n• Step 4 (Divide): 9 ÷ 9 = 1.\n• Step 5 (Add): 16 + 1 = 17.\nBaaki options kyun galat hain:\n• 25: agar 9 ÷ 3 of 3 ko left-to-right kiya: 9 ÷ 3 = 3 × 3 = 9, phir 16 + 9 = 25 — Of wala classic trap.\n• 19: Of bhoolkar sirf 9 ÷ 3 = 3 liya, phir 16 + 3 = 19 aaya.\n• 11: agar beech mein 8 × 2 ki jagah 8 + 2 = 10 liya (multiply bhoola), phir 10 + 1 = 11 aata hai."
              }
            ]
          },
          {
            "tierName": "Part 3: Unit Digit, Remainder Theorem & Trailing Zeros Shortcuts",
            "lesson": {
              "concept": "Unit digit matlab kisi number ka aakhiri (sabse right wala) digit. Jod, ghatav aur guna mein sirf unit digit hi jawab ka unit digit tay karta hai.\nKyun? Kyunki 10, 20, 30, 100... sab 10 ke multiples hain. Unka hissa carry mein chala jata hai, unit digit ko nahi badalta.\nJod ka example: 128 + 457. Unit digits 8 + 7 = 15, isliye jawab ka unit digit 5 hoga (beech wala 1 carry hai, unit digit nahi).\nGuna ka example: 23 × 47. Sirf unit digits ka guna karo: 3 × 7 = 21, isliye jawab ka unit digit 1 hoga.\nGhatav mein dhyan: agar unit digit chhota ho to pichhle digit se 10 udhaar lena padta hai. 52 - 38: 12 - 8 = 4, isliye unit digit 4 aayega.\nEk sabse bada trap: DIVISION mein unit digit ka seedha rule nahi lagta. Bhaag ke sawalon ke liye hamesha Remainder Theorem lagao, unit digit nahi.\n\nPowers mein unit digit ek cycle (chakkar) banata hai. 2 ki powers dekho: 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16 (unit 6), 2⁵ = 32 (unit 2) — yahan se 2, 4, 8, 6 dobara repeat hoga.\nHar base ka apna cycle hota hai: 2, 3, 7, 8 ka cycle period 4 ka hota hai; 4 aur 9 ka period 2 ka; 0, 1, 5, 6 ka unit digit hamesha wahi rehta hai (fixed).\nCycle table yaad rakho: 2→2,4,8,6 | 3→3,9,7,1 | 7→7,9,3,1 | 8→8,4,2,6 | 4→4,6 | 9→9,1.\nFormula: exponent ko 4 se bhaag do. Remainder 0 matlab cycle ka 4th digit; remainder r matlab cycle ka r-th digit (1-indexed).\nExample logic: 3⁴⁷ mein 47 ÷ 4 ka remainder 3 hai, isliye cycle 3, 9, 7, 1 ka 3rd digit = 7, jawab ka unit digit 7 hoga.\nDo powers ke guna mein: pehle har power ka unit digit nikalo, phir un dono ka guna karke uska unit digit lo. Jaise 3⁴⁷ × 7⁴²: units 7 aur 9, guna 63, unit digit 3.\n\nRemainder Theorem (sheshfal wala rule): Dividend = Divisor × Quotient + Remainder, jahan 0 ≤ Remainder < Divisor hota hai.\nRemainder ka matlab hai bhaag dene ke baad bacha hua hissa. Jaise 47 ÷ 5: 47 = 5 × 9 + 2, isliye remainder = 2.\nBadi powers ka remainder cycle se nikalo: 2¹⁰⁰ ko 7 se bhaag dene par cycle 3 ka banta hai (2, 4, 1), kyunki 2³ = 8 ko 7 se bhaag dene par 1 bachta hai.\nNegative trick bhi kaam karta hai: 2 ko 3 se bhaag dene par 2 ≡ -1 (mod 3), isliye 2ʸ (even) mod 3 = 1 aur 2ⁿ (odd) mod 3 = 2 hota hai.\nJod ka remainder: pehle har number ka remainder (us divisor se) nikalo, unka jod karo, phir jod ko divisor se bhaag do.\nGuna ka remainder: pehle har number ka remainder nikalo, unka guna karo, phir guna ko divisor se bhaag do. Example: mod 11 mein 12345 ka remainder 3 aur 6789 ka remainder 2 hai, guna = 6, isliye poore guna ka remainder 6 hoga.\nAlgebraic Remainder Theorem: f(x) ko (x - a) se bhaag dene par remainder = f(a) hota hai. Yani divisor ka root x ki jagah daal do, wahi remainder milega.\n\nTrailing Zeros matlab kisi number ke aakhir mein peeche-peeche lage hue zeros ki ginti. Ye 10 = 2 × 5 ke jode (pairs) se bante hain.\nNumber ke andar 2 ke factors aksar bahut saare hote hain, lekin 5 ke factors kam hote hain — isliye zeros ki ginti hamesha 5 ke factors par rukti hai.\nFactorial ke liye Legendre Formula: n! mein trailing zeros = floor(n/5) + floor(n/25) + floor(n/125) + ... jab tak bhaag 1 se zyada aata rahe.\nExample: 100! ke zeros = 100/5 (20) + 100/25 (4) = 24. Sirf 20 likhna sabse aam trap hai, kyunki 25, 50, 75, 100 mein ek extra 5 chhupa hota hai.\nKisi product mein zeros ginne ke liye saare numbers ke 2 aur 5 ke factors gino; jitne poore (2,5) jode banenge, utne hi zeros honge — yani min(2s ki ginti, 5s ki ginti).\nCheck karke dekho: 5! = 120 (1 zero, kyunki floor(5/5)=1) aur 10! = 3628800 (2 zeros, kyunki floor(10/5)=2).\nExam mein iska use: chaar options mein se unit digit match na karne wale turant hata do, aur remainder wale sawalon mein cycle wala tareeka 10 second mein jawab de deta hai.\nEk aakhiri dhyan wali baat: remainder hamesha positive hota hai aur divisor se chhota hota hai. Beech ki calculation mein negative remainder use kar sakte ho, lekin final jawab 0 se divisor-1 ke beech mein hi aayega.",
              "formula": "• Unit digit jod/guna: sirf last digits (unit digits) dekho; carry final unit digit nahi badalta.\n• Power cycles: 2, 3, 7, 8 → period 4 | 4, 9 → period 2 | 0, 1, 5, 6 → fixed unit digit.\n• Cycle rule: exponent ÷ 4 ka remainder lo; remainder 0 ho to cycle ka 4th digit, warna remainder-th digit.\n• ⚠️ Exam Trap: division mein unit digit ka rule NAHI lagta — bhaag ke liye remainder theorem lagao.\n• Remainder identity: Dividend = Divisor × Quotient + Remainder, jahan 0 ≤ Remainder < Divisor.\n• (a + b) mod m aur (a × b) mod m: pehle remainders nikalo, phir un par jod/guna lagakar mod m lo.\n• 2ⁿ mod 3: (-1)ⁿ trick — even exponent = 1, odd exponent = 2. 2ⁿ mod 7 cycle (period 3): 2, 4, 1.\n• Trailing zeros of n! = floor(n/5) + floor(n/25) + floor(n/125) + ... (jab tak bhaag ≥ 1 aaye).\n• Product ke trailing zeros = min(2 ke factors ki ginti, 5 ke factors ki ginti).\n• ⚠️ Exam Trap: 100! mein zeros 24 hote hain, 20 nahi — 25, 50, 75, 100 har ek mein doosra 5 chhupa hota hai.",
              "solvedExample": "Example 1: 3⁴⁷ × 7⁴² ka unit digit nikalo.\n• Step 1: 3⁴⁷ ka unit digit: cycle 3, 9, 7, 1; 47 ÷ 4 remainder 3, isliye 3rd digit = 7. (Kaise aur Kyun: 3 ki powers ka unit digit har 4 steps mein repeat hota hai, isliye exponent mod 4 lete hain.)\n• Step 2: 7⁴² ka unit digit: cycle 7, 9, 3, 1; 42 ÷ 4 remainder 2, isliye 2nd digit = 9. (Kaise aur Kyun: 7 ka cycle bhi period 4 ka hai, remainder 2 matlab 2nd position.)\n• Step 3: Dono units ka guna: 7 × 9 = 63, iska unit digit 3. (Kaise aur Kyun: guna mein sirf unit digits ka guna final unit digit deta hai, beech ke digits matter nahi karte.)\n• Jawab: poore guna ka unit digit = 3. (Kaise aur Kyun: beech wala 6 carry hai — asal number 3 se khatam hoga.)\n\nExample 2: 2¹⁰⁰ ko 7 se bhaag dene par remainder kya aayega?\n• Step 1: 2 ki powers mod 7 ka cycle banao: 2¹=2, 2²=4, 2³=8→1 (mod 7), isliye cycle 2, 4, 1 (period 3). (Kaise aur Kyun: 8 ko 7 se bhaag dene par 1 bachta hai, isliye har 3rd power par wapas 1 aa jata hai.)\n• Step 2: Exponent 100 ko 3 se bhaag do: 100 = 3 × 33 + 1, remainder 1. (Kaise aur Kyun: cycle period 3 ka hai, isliye exponent mod 3 se position milti hai.)\n• Step 3: Remainder 1 matlab cycle ka 1st digit = 2. (Kaise aur Kyun: 2⁹⁹ = (2³)³³ ≡ 1 (mod 7), isliye 2¹⁰⁰ = 2⁹⁹ × 2 ≡ 2 (mod 7).)\n• Jawab: remainder = 2. (Kaise aur Kyun: 2, divisor 7 se chhota hai, isliye ye valid remainder hai.)\n\nExample 3: 75! ke aakhir mein kitne zeros honge?\n• Step 1: floor(75/5) = 15 — 1 se 75 tak kul 15 numbers 5 ke multiple hain. (Kaise aur Kyun: har multiple of 5 ek factor 5 deta hai, aur saath mein 2s ki koi kami nahi hoti.)\n• Step 2: floor(75/25) = 3 — 25, 50, 75 mein ek extra 5 chhupa hai. (Kaise aur Kyun: 25 = 5 × 5, matlab 25 mein DO 5s hote hain; pehla 15 mein gin chuke, doosra yahan ginna hai.)\n• Step 3: floor(75/125) = 0 — 125, 75 se bada hai, isliye yahan ruk jao. (Kaise aur Kyun: bhaag 1 se kam ho jaye to aage koi term nahi judta.)\n• Step 4: Kul zeros = 15 + 3 = 18. (Kaise aur Kyun: 75! mein 5 ke total factors 18 hain, aur 2 ke factors isse zyada hain, isliye 18 poore (2×5) jode banenge — har joda ek zero deta hai.)",
              "trap": "⚠️ Division mein unit digit ka rule mat lagana — wahan remainder theorem lagega, unit digit nahi.\n⚠️ Exponent mod 4 mein remainder 0 aaye to 0 nahi, cycle ka 4th digit lena hai — ye sabse aam cycle galti hai.\n⚠️ 100! ke zeros 24 hain, 20 nahi. 25 ke multiples (25, 50, 75, 100) har ek ek extra 5 dete hain."
            },
            "practice": [
              {
                "q": "2³⁵ ka unit digit kya hoga?",
                "options": [
                  "2",
                  "4",
                  "6",
                  "8"
                ],
                "ans": "8",
                "exp": "Sahi jawab: 8.\n• 2 ka cycle: 2, 4, 8, 6 (period 4). 35 ÷ 4 = remainder 3, isliye cycle ka 3rd digit = 8.\nBaaki options kyun galat hain:\n• 2: ye cycle ka 1st digit hai — galat tab aata hai jab 35 ko 4 se bhaag dene mein remainder 1 le lein (35 ÷ 4 = 8 remainder 3 hota hai, 1 nahi).\n• 4: ye cycle ka 2nd digit hai — remainder 2 lene wali galti se aata hai.\n• 6: ye cycle ka 4th digit hai — remainder 0 lene wali galti; 35 odd hai, remainder 0 nahi aa sakta."
              },
              {
                "q": "3¹⁰⁰ ko 5 se bhaag dene par remainder kya aayega?",
                "options": [
                  "3",
                  "4",
                  "2",
                  "1"
                ],
                "ans": "1",
                "exp": "Sahi jawab: 1.\n• 3 ko 5 se bhaag dene par cycle: 3¹=3, 3²=9→4, 3³→2, 3⁴→1, phir repeat (period 4). 100 ÷ 4 ka remainder 0, matlab cycle ka 4th digit = 1.\nBaaki options kyun galat hain:\n• 3: cycle ka 1st digit hai — remainder 1 lene wali galti.\n• 4: cycle ka 2nd digit hai — remainder 2 lene wali galti.\n• 2: cycle ka 3rd digit hai — remainder 3 lene wali galti.\nGolden rule: remainder 0 aaye to '0' mat likho, cycle ke aakhiri digit ko lo."
              },
              {
                "q": "100! ke aakhir mein kitne trailing zeros honge?",
                "options": [
                  "20",
                  "24",
                  "25",
                  "10"
                ],
                "ans": "24",
                "exp": "Sahi jawab: 24.\n• Legendre formula: floor(100/5) + floor(100/25) + floor(100/125) = 20 + 4 + 0 = 24.\nBaaki options kyun galat hain:\n• 20: sirf pehla term (floor(100/5)) liya aur ruk gaye — 25, 50, 75, 100 mein chhupe extra 5s bhool gaye. Ye sabse bada trap option hai.\n• 25: dusre term ko galat (100/20 = 5) le lene se aata hai; sahi dusra term 100/25 = 4 hai.\n• 10: 100 ko 10 se bhaag dene wala galat formula hai — zeros 10s ginne se nahi, 5 ke factors ginne se milte hain."
              },
              {
                "q": "9¹⁸ ka unit digit kya hoga?",
                "options": [
                  "9",
                  "1",
                  "7",
                  "3"
                ],
                "ans": "1",
                "exp": "Sahi jawab: 1.\n• 9 ka cycle: 9, 1 (period 2) — odd power par 9, even power par 1. 18 even hai, isliye unit digit = 1.\nBaaki options kyun galat hain:\n• 9: ye tab hota agar exponent odd hota (9¹, 9³, 9⁵... sab ka unit 9) — 18 even hai, isliye nahi.\n• 7: 7 ka cycle (7, 9, 3, 1) ka digit hai — base 9 hai, 7 nahi, isliye cycle hi galat liya gaya.\n• 3: 3 ke cycle ka digit hai — base galat padha gaya."
              },
              {
                "q": "12345 × 6789 ko 11 se bhaag dene par remainder kya aayega?",
                "options": [
                  "6",
                  "5",
                  "7",
                  "11"
                ],
                "ans": "6",
                "exp": "Sahi jawab: 6.\n• Step 1: 12345 ÷ 11 = 1122 remainder 3 (kyunki 11×1122 = 12342).\n• Step 2: 6789 ÷ 11 = 617 remainder 2 (kyunki 11×617 = 6787).\n• Step 3 (Guna ka remainder): remainders ka guna = 3 × 2 = 6; 6 < 11 hai, isliye final remainder = 6.\nBaaki options kyun galat hain:\n• 5: ye remainders ko guna karne ke bajaye jod dene (3 + 2 = 5) wali galti hai — guna ke sawal mein guna ka hi remainder rule lagega.\n• 7: tab aata hai jab ek remainder 1 zyada gin liya jaye (jaise 3 × 2 ki jagah koi remainder galat liya).\n• 11: remainder kabhi divisor (11) ke barabar nahi ho sakta — remainder hamesha divisor se chhota hota hai (0 se 10 ke beech)."
              }
            ]
          },
          {
            "tierName": "Part 4: SSC CGL / CHSL & RRB NTPC High-Level Simplification PYQs",
            "lesson": {
              "concept": "SSC CGL/CHSL aur RRB NTPC ke Mains-level simplification sawal koi naya math nahi hote — ye Parts 1, 2 aur 3 ke rules ko ek hi sawal mein mila kar poochte hain.\nSawal bada dikhta hai, lekin andar sirf teen cheezein chhupi hoti hain: VBODMAS order, bracket/bar ki gahrai, aur ek chhupa hua trap (Of, minus-bracket, ya decimal point).\nIsiliye Mains ki taiyari ka matlab hai zyada sawal ratna nahi — matlab hai har sawal ko 5 second mein scan karke sahi pehla step pehchanna.\n\nPehle 5 second ka scan (exam strategy): (1) Bar hai lekin? (2) Of hai lekin? (3) Brackets kitne deep nest hue hain? (4) Fraction bar hai ya decimal hai? Is scan ke baad pehla step khud tay ho jata hai.\nHamesha sabse andar se shuruaat karo: bar → sabse chhota bracket ( ) → { } → [ ] → Of → ÷× left-right → jod-ghatav left-right. Ye order kabhi mat todo.\nOptions elimination sabse tez hathiyaar hai: chaar options mein se jiska unit digit tumhare unit digit se match nahi karta, use turant kaato. Aksar 2 options wahin mar jate hain.\nDivisibility elimination bhi kaam karta hai: agar jawab ko 3 se katna chahiye aur kisi option ka digit sum 3 se nahi kat ta, to wo option out hai.\nBade numbers ka guna karne se pehle hamesha cancel karo: 210 ÷ 150 mein seedha bhaag ki jagah dono ko 30 se kaato → 7/5 = 1.4. Cancel karne se calculation aadhi ho jati hai.\nFraction mein numerator aur denominator alag-alag solve karo, aur beech mein aane wale fraction ko HMM (HCF) se kaat-te raho taaki numbers chhote rahein.\n\nPercentage + Of wale PYQs bohot aam hain: \"15% of 240\" ka matlab hai 240 × 15/100. Pehle 240 ko 100 se kaatne ki jagah 15 se guna karke 240 ke saath cancel socho — 24 × 15 = 360, phir ÷ 10 = 36.\nDecimal wale sawalon mein sabse zyada galti decimal point ki jagah hoti hai: 56 ÷ 20 = 2.8 hai, 28 nahi. Har divide ke baad ek baar size check karo — jawab sawal ke size jaisa hona chahiye.\nNegative intermediate values se daro mat: bracket ke andar -4 aana normal hai. Sign ko dhyaan se aage badhao, minus × minus = plus ka rule lagao.\n\nBar + nested bracket wale PYQs (jaise 100 - [60 - {30 - (20 - 10 - 5̄)}]) mein sabse aam galti bar ko ordinary minus samajhna hai.\nYaad rakho: bar wala hissa pehle solve hoga aur uske baad hi uske aas-paas ke numbers juenge/ghatenge. (20 - 10 - 5̄) mein pehle bar = 5, phir 20 - 5 = 15 — seedha left-to-right 20 - 10 - 5 = 5 galat jawab dega.\nChhota square shortcut PYQs mein kaam aata hai: jiska unit digit 5 ho (jaise 35, 75), uska square = last mein 25, aur pehle digits (3) ke saath 3 × 4 = 12 → 1225. Ye simplification mein seedha fit hota hai.\nUnit digit + VBODMAS combo sawal bhi aate hain: pehle power ka unit digit cycle se nikalo, phir baaki simplification normal karo.\n\nTime management ka sach: ek simplification sawal par 30-40 second se zyada mat ruko. Agar brackets 3 se zyada deep hain aur samajh na aaye, to us sawal ko chhodkar aage badho — wahi 40 second doosre asaan sawal mein ek number pakka karenge.\nHar step ke baad intermediate value ek chhoti line mein likho aur purane number par kata lagao. Mains mein galti calculation ki nahi, \"purana number dobara gin lene\" ki hoti hai.\nAgar beech calculation mein koi option match hota dikhe, tab bhi aakhiri step tak jao — exam banane wale beech wale values ko hi galat options banate hain (intermediate traps).\nExample pattern pehchano: SSC mein \"72 ÷ [12 - {18 ÷ 3 of 2 + (7 - 4)}]\" jaisa sawal baar-baar aata hai — andar se bahar kholo aur Of ko pehle rakho, jawab 12 aayega.\nRRB NTPC mein decimal aur percentage mix zyada aata hai: \"15% of 240 + 25% of 180 - 48 ÷ 4 × 2\" → 36 + 45 - 24 = 57. Pehle Of (percentage) wale hisse, phir ÷×, aakhiri mein jod-ghatav.\nAakhiri golden rule: scan → andar se bahar → cancel → unit digit check. Ye chaar steps follow karoge to Mains ka koi bhi simplification sawal 40 second mein hoga, chahe kitna bhi bada dikhe.",
              "formula": "• Exam order hamesha wahi: scan (bar/Of/bracket?) → andar se bahar → Of → ÷× left-right → jod-ghatav left-right.\n• Unit-digit elimination: jiska unit digit match nahi, wo option turant kaato — aksar 2 options wahin khatm.\n• Cancel pehle, guna baad mein: 210 ÷ 150 = 7/5 = 1.4 (dono ko 30 se kaato).\n• Percentage Of: x% of N = (x/100) × N. Pehle chhota cancel socho, phir guna karo.\n• Ending-5 square trick: (10a + 5)² = 100 × a(a+1) + 25. Jaise 35² = 1225 (3×4 = 12, aakhir mein 25).\n• Bar + bracket nested: pehle bar, phir sabse andar ( ), phir { }, phir [ ] — andar se bahar, hamesha.\n• Har bracket kholne par sign check: minus ke baad bracket = andar ke signs palat jayenge.\n• ⚠️ Exam Trap: Of ko ÷ se pehle rakho; left-to-right karne par 1.4 ki jagah galat bada jawab aata hai.\n• ⚠️ Exam Trap: decimal point ki jagah — 56÷20 = 2.8 hai, 28 nahi. Har divide par size check karo.\n• Time rule: ek sawal par 30-40 second se zyada nahi; beech wala intermediate value aksar galat option hota hai, aakhiri step tak jao.",
              "solvedExample": "Example 1: 56 ÷ [12 + {18 - (15 - 9 - 4̄)}] ka maan nikalo. (SSC pattern: bar + nested bracket + decimal jawab)\n• Step 1 (Bar): 9 - 4̄ = 9 - 4 = 5. (Kaise aur Kyun: VBODMAS mein V sabse pehle hai, bar bracket se bhi pehle solve hota hai.)\n• Step 2 (Chhota Bracket): (15 - 5) = 10. (Kaise aur Kyun: bar khatam hote hi sabse andar wala ( ) bracket khulta hai.)\n• Step 3 (Maans Bracket): {18 - 10} = 8. (Kaise aur Kyun: ( ) ke baad { } khulne ki baari aati hai.)\n• Step 4 (Bada Bracket): [12 + 8] = 20. (Kaise aur Kyun: {} khatam hote hi sabse bahar wala [ ] bracket bachta hai.)\n• Step 5 (Divide): 56 ÷ 20 = 2.8. (Kaise aur Kyun: saare brackets khatam; 56 ko 20 se kaatne par 2.8 aata hai — decimal point ka dhyan rakho, 28 nahi aayega.)\n\nExample 2: {(36 ÷ 9 × 5) + (24 ÷ 8 of 3)} ÷ {(20 - 8) ÷ 4} + 3 ka maan nikalo.\n• Step 1 (Pehle Numerator ka pehla hissa): 36 ÷ 9 = 4, phir 4 × 5 = 20. (Kaise aur Kyun: ÷ aur × ek hi level par hain, isliye left se right chale.)\n• Step 2 (Numerator ka Of wala hissa): 8 of 3 = 24, phir 24 ÷ 24 = 1. (Kaise aur Kyun: Of Divide se pehle solve hota hai, isliye pehle 8 of 3 = 24 kiya, phir 24 ÷ 24 = 1.)\n• Step 3 (Numerator ka Jod): 20 + 1 = 21. (Kaise aur Kyun: fraction ke upar wala hissa poora solve kiye bina neeche nahi ja sakte.)\n• Step 4 (Denominator): (20 - 8) = 12, phir 12 ÷ 4 = 3. (Kaise aur Kyun: fraction bar bracket ki tarah kaam karti hai — neeche wala hissa alag se solve hota hai.)\n• Step 5 (Fraction Divide): 21 ÷ 3 = 7. (Kaise aur Kyun: upar 21 aur neeche 3 tayyar hain, ab aakhiri divide lagega.)\n• Step 6 (Aakhiri Jod): 7 + 3 = 10. Jawab: 10. (Kaise aur Kyun: jod-ghatav sabse aakhiri step hai.)\n\nExample 3: 15% of 240 + 25% of 180 - 48 ÷ 4 × 2 ka maan nikalo. (RRB pattern: percentage Of + ÷× mix)\n• Step 1 (Pehla Percentage): 15% of 240 = 240 × 15/100 = 36. (Kaise aur Kyun: \"of\" ka matlab guna hai, aur 240 ÷ 100 × 15 shortcut se 36 aata hai.)\n• Step 2 (Doosra Percentage): 25% of 180 = 180 × 25/100 = 45. (Kaise aur Kyun: 25% ka matlab hai ek chauthai hissa, 180 ka chauthai = 45.)\n• Step 3 (Divide-Multiply): 48 ÷ 4 = 12, phir 12 × 2 = 24. (Kaise aur Kyun: ÷ aur × ek hi level par hain, left se right chalenge.)\n• Step 4 (Jod): 36 + 45 = 81. (Kaise aur Kyun: dono percentage hisse tayyar hain, ab unka jod hoga.)\n• Step 5 (Ghatav): 81 - 24 = 57. Jawab: 57. (Kaise aur Kyun: jod-ghatav aakhiri steps hain, pehle guna-bhaag ke hisse tayyar karne zaroori the.)",
              "trap": "⚠️ Beech wala intermediate value aksar galat option hota hai — kisi beech ke step par rukkar tick mat lagao, aakhiri step tak jao.\n⚠️ Decimal point ki galti: 56÷20 = 2.8 hai, 28 nahi. Har divide ke baad jawab ka size check karo.\n⚠️ Bar ko ordinary minus samajhna sabse bada nested-bracket trap hai — bar hamesha pehle, phir bracket."
            },
            "practice": [
              {
                "q": "100 - [60 - {30 - (20 - 10 - 5̄)}] ka maan kya hoga?",
                "options": [
                  "55",
                  "45",
                  "35",
                  "65"
                ],
                "ans": "55",
                "exp": "Sahi jawab: 55.\n• Step 1 (Bar): 10 - 5̄ = 10 - 5 = 5.\n• Step 2 (Chhota Bracket): (20 - 5) = 15.\n• Step 3 (Maans Bracket): {30 - 15} = 15.\n• Step 4 (Bada Bracket): [60 - 15] = 45.\n• Step 5 (Subtract): 100 - 45 = 55.\nBaaki options kyun galat hain:\n• 45: ye Step 4 ka beech wala jawab hai — sabse bahar ka 100 - ... bhool gaye to 45 aayega.\n• 65: agar bar ko bina solve kiye seedha left-to-right (20 - 10 - 5) = 5 liya, to: {30 - 5} = 25, [60 - 25] = 35, 100 - 35 = 65 aata hai — bar priority wali galti.\n• 35: upar wali galti ke baad beech mein [60 - 25] = 35 par ruk gaye to ye aayega."
              },
              {
                "q": "(7/8 of 240) ÷ (5/6 of 180) + 15 ka maan kya hoga?",
                "options": [
                  "16.4",
                  "15.4",
                  "1.4",
                  "17.4"
                ],
                "ans": "16.4",
                "exp": "Sahi jawab: 16.4.\n• Step 1: 7/8 of 240 = 240 ÷ 8 × 7 = 30 × 7 = 210.\n• Step 2: 5/6 of 180 = 180 ÷ 6 × 5 = 30 × 5 = 150.\n• Step 3: 210 ÷ 150 = 21/15 = 1.4 (dono ko 10 se kaata).\n• Step 4: 1.4 + 15 = 16.4.\nBaaki options kyun galat hain:\n• 1.4: ye Step 3 ka beech wala jawab hai — aakhiri +15 bhool gaye to ye aayega.\n• 15.4: agar 210 ÷ 150 ko galat 0.4 padha (decimal point ki galti), to 15 + 0.4 = 15.4 aata hai.\n• 17.4: agar ek fraction ka guna galat hua (jaise 7/8 of 240 ko 230 liya), to divide ke baad ~2.4 banega aur +15 = 17.4 aayega — fraction cancel na karne wali galti."
              },
              {
                "q": "45 ÷ [9 + {12 - (8 - 6 - 1̄)}] × 2 ka maan kya hoga?",
                "options": [
                  "5",
                  "2.5",
                  "10",
                  "4"
                ],
                "ans": "5",
                "exp": "Sahi jawab: 5.\n• Step 1 (Bar): 6 - 1̄ = 5.\n• Step 2 (Chhota Bracket): (8 - 5) = 3.\n• Step 3 (Maans Bracket): {12 - 3} = 9.\n• Step 4 (Bada Bracket): [9 + 9] = 18.\n• Step 5 (÷× left-right): 45 ÷ 18 = 2.5, phir 2.5 × 2 = 5.\nBaaki options kyun galat hain:\n• 2.5: ye Step 5 ka beech wala jawab hai — aakhiri × 2 bhool gaye to 2.5 aayega.\n• 10: agar bracket ko [9] hi liya (andar ke brackets skip kiye), to 45 ÷ 9 = 5 × 2 = 10 aata hai.\n• 4: agar 45 ÷ 18 ko 2.5 ki jagah 2 liya (decimal kaat diya), to 2 × 2 = 4 aayega."
              },
              {
                "q": "3²⁰ × 2¹⁵ ke ek saath guna ka unit digit kya hoga?",
                "options": [
                  "8",
                  "2",
                  "6",
                  "4"
                ],
                "ans": "8",
                "exp": "Sahi jawab: 8.\n• Step 1: 3²⁰ ka unit digit — 3 ka cycle 3, 9, 7, 1; 20 ÷ 4 remainder 0, matlab 4th digit = 1.\n• Step 2: 2¹⁵ ka unit digit — 2 ka cycle 2, 4, 8, 6; 15 ÷ 4 remainder 3, matlab 3rd digit = 8.\n• Step 3: Dono units ka guna: 1 × 8 = 8, isliye poore guna ka unit digit = 8.\nBaaki options kyun galat hain:\n• 2: agar 3²⁰ ka unit galat 9 liya (even exponent par 9 padha), to 9 × 8 = 72, unit 2 aata hai.\n• 6: agar 2¹⁵ ka unit galat 6 liya (remainder 0 wala 4th digit, jabki remainder 3 hai), to 1 × 6 = 6 aata hai.\n• 4: dono cycles mein ek-ek position galat lene se aata hai — exponent mod 4 dhyaan se lo."
              },
              {
                "q": "{(144 ÷ 12 of 2) × 15} - [24 ÷ 8 × 3] ka maan kya hoga?",
                "options": [
                  "81",
                  "90",
                  "89",
                  "99"
                ],
                "ans": "81",
                "exp": "Sahi jawab: 81.\n• Step 1 (Of): 12 of 2 = 24.\n• Step 2 (Divide): 144 ÷ 24 = 6.\n• Step 3 (Multiply): 6 × 15 = 90.\n• Step 4 (Doosra hissa, left-right): 24 ÷ 8 = 3, phir 3 × 3 = 9.\n• Step 5 (Subtract): 90 - 9 = 81.\nBaaki options kyun galat hain:\n• 90: ye Step 3 ka beech wala jawab hai — dusra hissa [24 ÷ 8 × 3] ghatana bhool gaye to 90 aayega.\n• 99: beech wale minus ko plus padh liya to 90 + 9 = 99 aata hai.\n• 89: agar dusre hisse ko 24 ÷ (8 × 3) = 1 padha (left-to-right ÷× ka rule bhoola), to 90 - 1 = 89 aata hai."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय 1: संख्या पद्धति और VBODMAS सरलीकरण (Complete Chapter)",
        "tiers": [
          {
            "tierName": "Part 1: Zero Basics — Number Types (Natural, Whole, Integer, Prime, Rational) & Divisibility Rules (2 to 13)",
            "lesson": {
              "concept": "संख्या पद्धति का मतलब है संख्याओं को पहचानने की भाषा — हर संख्या किस परिवार से है, यह जानना परीक्षा में आधा सवाल वहीं हल कर देता है।\nसोचो जब तुम गिनती शुरू करते हो: 1, 2, 3, 4... यही सबसे पहला परिवार है।\n\nप्राकृतिक संख्याएँ (N): 1, 2, 3, 4, ... गिनने वाली संख्याएँ। इनमें 0 नहीं होता, क्योंकि गिनती हमेशा 1 से शुरू होती है — भारतीय परीक्षाओं में 0 को प्राकृतिक संख्या नहीं माना गया है।\nपूर्ण संख्याएँ (W): 0, 1, 2, 3, ... मतलब प्राकृतिक संख्याओं में 0 जोड़ दो। 0 केवल पूर्ण संख्या है, प्राकृतिक नहीं — यह SSC का क्लासिक ट्रैप है।\nपूर्णांक (Z): ..., -3, -2, -1, 0, 1, 2, 3, ... ऋणात्मक, शून्य और धनात्मक तीनों। पूर्णांक का मतलब है \"पूरी संख्या\" — आधी या दशमलव संख्या पूर्णांक नहीं होती।\nशून्य एक विशेष संख्या है: यह न धनात्मक है न ऋणात्मक, न अभाज्य है न भाज्य — बिल्कुल तटस्थ है।\n\nपरिमेय संख्याएँ (Q): हर वह संख्या जो p/q रूप में लिखी जा सके, जहाँ p और q पूर्णांक हैं और q ≠ 0 है।\nहर पूर्णांक एक परिमेय संख्या भी है, क्योंकि 5 = 5/1 लिख सकते हैं। लेकिन हर परिमेय पूर्णांक नहीं होता — 3/5 परिमेय है, पूर्णांक नहीं है।\nपरिमेय संख्याएँ दो प्रकार की होती हैं: जिनका दशमलव खत्म हो जाता है (जैसे 1/4 = 0.25) और जिनका दशमलव बार-बार दोहराता है (जैसे 1/3 = 0.333...)।\nअपरिमेय संख्याएँ: जो p/q में नहीं लिखी जा सकतीं। उनका दशमलव कभी खत्म नहीं होता और कभी दोहराता भी नहीं — जैसे √2, √3 और π (pi)।\nवास्तविक संख्याएँ = सारी परिमेय + सारी अपरिमेय। परीक्षा में जो भी संख्या दिखेगी, वह वास्तविक संख्या ही होगी।\n\nअब अभाज्य संख्याओं पर आते हैं: वह संख्या जो 1 से बड़ी हो और जिसके केवल दो गुणनखंड हों — 1 और स्वयं वह संख्या। जैसे 2, 3, 5, 7, 11, 13, 17, 19, 23।\n1 अभाज्य नहीं है, क्योंकि उसका केवल एक ही गुणनखंड होता है (स्वयं 1)। और 1 भाज्य भी नहीं है — 1 दोनों से अलग, अपनी कक्षा है।\n2 सबसे छोटी अभाज्य संख्या है और अकेली सम अभाज्य है, क्योंकि बाकी सारी अभाज्य विषम होती हैं।\nभाज्य संख्याएँ: 1 से बड़ी वे संख्याएँ जिनके 2 से अधिक गुणनखंड हों — जैसे 4 (1, 2, 4), 6 (1, 2, 3, 6), 9 (1, 3, 9)।\nसह-अभाज्य संख्याएँ: उनका HCF = 1 होता है। ध्यान दो — 4 और 9 दोनों भाज्य हैं, फिर भी सह-अभाज्य हैं क्योंकि 1 के अलावा कोई सार्व गुणनखंड नहीं है।\nजुड़वाँ अभाज्य (Twin Primes): दो अभाज्य संख्याएँ जिनके बीच का अंतर केवल 2 हो, जैसे (3, 5), (5, 7), (11, 13), (17, 19)।\nसम संख्या वह है जो 2 से कट जाती है, विषम वह जो 2 से नहीं कटती। एक सम और एक विषम का योग हमेशा विषम होता है।\n\nएक सबसे शक्तिशाली परीक्षा-विचार: विभाज्यता नियम याद करने की असली वजह उसका कारण है। जैसे 10 को 3 से भाग देने पर 1 बचता है, इसलिए 3 का नियम अंकों के योग पर चलता है।\nविभाज्यता by 2: अंतिम अंक (इकाई अंक) 0, 2, 4, 6, 8 हो तो पूरी संख्या 2 से कटेगी।\nविभाज्यता by 3: अंकों का योग 3 से कटेगा तो पूरी संख्या 3 से कटेगी। उदाहरण 48240: योग = 4+8+2+4+0 = 18 और 18 ÷ 3 = 6, मतलब संख्या 3 से कटेगी।\nविभाज्यता by 5: अंतिम अंक 0 या 5। विभाज्यता by 10: अंतिम अंक केवल 0।\nविभाज्यता by 4: अंतिम दो अंकों से बनी संख्या 4 से कटेगी, क्योंकि 100 स्वयं 4 से कट जाता है। विभाज्यता by 8: अंतिम तीन अंकों से बनी संख्या 8 से कटेगी, क्योंकि 1000 स्वयं 8 से कट जाता है।\nविभाज्यता by 6: संख्या 2 से भी कटनी चाहिए और 3 से भी। विभाज्यता by 12: 3 से भी और 4 से भी — दोनों शर्तें एक साथ चाहिए।\nविभाज्यता by 9: अंकों का योग 9 से कटेगा तो पूरी संख्या 9 से कटेगी।\nविभाज्यता by 11: दाएँ से शुरू करके alternating (+, -, +, -) योग का अंतर 0 या 11 का गुणज होगा।\nविभाज्यता by 7: अंतिम अंक को दोगुना करके शेष संख्या से घटाओ। यदि परिणाम 7 से कट जाए तो पूरी संख्या 7 से कटेगी।\nविभाज्यता by 13: अंतिम अंक को 4 गुना करके शेष संख्या में जोड़ो। यदि परिणाम 13 से कट जाए तो पूरी संख्या 13 से कटेगी।",
              "formula": "• प्राकृतिक संख्याएँ N = {1, 2, 3, ...} — 0 शामिल नहीं है।\n• पूर्ण संख्याएँ W = {0, 1, 2, 3, ...} — 0 केवल पूर्ण है, प्राकृतिक नहीं।\n• पूर्णांक Z = {..., -2, -1, 0, 1, 2, ...} — हर पूरी संख्या, ऋणात्मक भी।\n• परिमेय Q = p/q (q ≠ 0); हर पूर्णांक परिमेय है क्योंकि 5 = 5/1।\n• अपरिमेय: p/q में नहीं लिखा जा सकता; दशमलव न खत्म, न दोहराता (√2, π)।\n• अभाज्य: केवल 2 गुणनखंड (1 और स्वयं); 1 न अभाज्य न भाज्य; 2 अकेली सम अभाज्य है।\n• भाज्य: 1 से बड़ी और 2 से अधिक गुणनखंड। सह-अभाज्य: HCF = 1 (जैसे 4, 9)।\n• ⚠️ परीक्षा ट्रैप: 0 को प्राकृतिक मत कहना; 1 को अभाज्य मत कहना; 9, 25, 49 भाज्य हैं — पूर्ण वर्ग होने से अभाज्य नहीं बन जाते।\n• विभाज्यता: 2→अंतिम अंक सम | 3→अंक योग ÷3 | 4→अंतिम 2 अंक ÷4 | 5→0/5 | 6→2+3 दोनों | 7→शेष − 2×अंतिम | 8→अंतिम 3 अंक ÷8 | 9→अंक योग ÷9 | 10→अंतिम अंक 0 | 11→alternating अंतर ÷11 | 12→3+4 दोनों | 13→शेष + 4×अंतिम।\n• ⚠️ परीक्षा ट्रैप: 6 के लिए केवल 3 देखना काफी नहीं — संख्या सम भी होनी चाहिए; 12 के लिए 3 और 4 दोनों जरूरी हैं।",
              "solvedExample": "उदाहरण 1: वर्गीकरण — संख्याएँ हैं: -7, 0, 3/5, √2, 11। हर एक का परिवार पहचानो।\n• -7: पूर्णांक और परिमेय है, प्राकृतिक/पूर्ण नहीं। (कैसे और क्यों: ऋणात्मक संख्याएँ केवल पूर्णांकों और उससे बड़े परिवारों में आती हैं, और -7 = -7/1 इसलिए परिमेय है।)\n• 0: पूर्ण, पूर्णांक और परिमेय है; प्राकृतिक नहीं है। (कैसे और क्यों: गिनती 1 से शुरू होती है इसलिए 0 प्राकृतिक नहीं, लेकिन 0 = 0/1 इसलिए परिमेय है।)\n• 3/5: केवल परिमेय है। (कैसे और क्यों: यह p/q रूप में है इसलिए परिमेय है, लेकिन पूरी संख्या नहीं है इसलिए पूर्णांक नहीं है।)\n• √2: केवल अपरिमेय (वास्तविक) है। (कैसे और क्यों: इसका दशमलव 1.41421356... कभी खत्म नहीं होता और दोहराता भी नहीं, इसलिए p/q में लिखा ही नहीं जा सकता।)\n• 11: प्राकृतिक, पूर्ण, पूर्णांक, परिमेय — सब है, और अभाज्य भी है। (कैसे और क्यों: 11 के गुणनखंड केवल 1 और 11 हैं, इसलिए अभाज्य है।)\n\nउदाहरण 2: क्या 48236 संख्या 3, 4, 6 और 11 से कट सकती है? हर नियम लगाओ।\n• By 3: अंक योग = 4+8+2+3+6 = 23; 23 को 3 से भाग नहीं जाता। (कैसे और क्यों: 3 का नियम कहता है अंक योग 3 से कटना चाहिए; 23 नहीं कटता, इसलिए 48236 भी 3 से नहीं कटेगा।)\n• By 4: अंतिम दो अंक = 36; 36 ÷ 4 = 9 पूरा कटा। (कैसे और क्यों: 100 स्वयं 4 से कट जाता है, इसलिए केवल अंतिम 2 अंक देखना काफी है।)\n• By 6: संख्या 3 से ही नहीं कटी, इसलिए 6 से भी नहीं कटेगी। (कैसे और क्यों: 6 = 2 × 3, मतलब 6 से कटने के लिए 2 और 3 दोनों से कटना जरूरी है।)\n• By 11: दाएँ से alternating योग = 6 - 3 + 2 - 8 + 4 = 1; 1 न 0 है न 11 का गुणज। (कैसे और क्यों: 10 ≡ -1 (mod 11) होता है, इसलिए 11 का नियम alternating योग पर चलता है।)\n\nउदाहरण 3: क्या 123456, 8 से और 13 से कट सकती है? 13 वाली ट्रिक चरण-दर-चरण लगाओ।\n• By 8: अंतिम तीन अंक = 456; 456 ÷ 8 = 57 पूरा कटा। (कैसे और क्यों: 1000 स्वयं 8 से कट जाता है, इसलिए केवल अंतिम 3 अंक देखना काफी है।)\n• By 13 (चरण 1): अंतिम अंक 6 को 4 गुना = 24; शेष संख्या 12345 + 24 = 12369। (कैसे और क्यों: 13 के नियम में अंतिम अंक × 4 शेष में जोड़ते हैं क्योंकि 10 × 4 = 40, और 40 को 13 से भाग देने पर 1 बचता है — यह 10 की जगह काम करता है।)\n• By 13 (चरण 2): 12369 पर फिर वही ट्रिक: 1236 + (9 × 4) = 1236 + 36 = 1272। (कैसे और क्यों: बड़ी संख्या छोटी करने के लिए ट्रिक बार-बार लगाते हैं जब तक 2-अंकीय संख्या न बन जाए।)\n• By 13 (चरण 3): 1272 → 127 + (2 × 4) = 135। (कैसे और क्यों: हर चरण में संख्या छोटी होती गई, लेकिन 13 से कटने का गुण नहीं बदला।)\n• By 13 (चरण 4): 135 → 13 + (5 × 4) = 33; 33 को 13 से भाग नहीं जाता। (कैसे और क्यों: अंतिम परिणाम 33, 13 से नहीं कटा, इसलिए मूल संख्या 123456 भी 13 से नहीं कटेगी।)",
              "trap": "⚠️ 0 प्राकृतिक नहीं, केवल पूर्ण है। 1 न अभाज्य है न भाज्य — यह दोनों सबसे अधिक पूछे जाने वाले ट्रैप हैं।\n⚠️ पूर्ण वर्ग (9, 25, 49) अभाज्य नहीं होते, वे भाज्य होते हैं क्योंकि उनके 2 से अधिक गुणनखंड होते हैं।\n⚠️ 6 के लिए 2 और 3 दोनों जांचो; 12 के लिए 3 और 4 दोनों। केवल एक शर्त देखकर टिक मत लगाओ।"
            },
            "practice": [
              {
                "q": "इनमें से कौन-सी संख्या न अभाज्य है, न भाज्य है?",
                "options": [
                  "0",
                  "1",
                  "4",
                  "9"
                ],
                "ans": "1",
                "exp": "सही उत्तर: 1.\n• 1 के गुणनखंड केवल एक हैं — स्वयं 1। अभाज्य के लिए ठीक 2 गुणनखंड चाहिए (1 और स्वयं), इसलिए 1 अभाज्य नहीं है।\n• भाज्य के लिए भी 2 से अधिक गुणनखंड चाहिए, इसलिए 1 भाज्य भी नहीं है — 1 अपनी अलग कक्षा है।\nबाकी विकल्प क्यों गलत हैं:\n• 0: 0 न अभाज्य है न भाज्य, लेकिन परीक्षा में 'न अभाज्य न भाज्य' पूछे जाने पर उत्तर हमेशा 1 होता है क्योंकि 0 गुणनखंड वाले परिवार में गिना ही नहीं जाता; 0 एक पूर्ण/पूर्णांक है, उसका गुणनखंड परीक्षण ही नहीं होता।\n• 4: गुणनखंड 1, 2, 4 — 2 से अधिक, इसलिए भाज्य है।\n• 9: गुणनखंड 1, 3, 9 — 2 से अधिक, इसलिए भाज्य है (पूर्ण वर्ग होने से अभाज्य नहीं बन जाता)।"
              },
              {
                "q": "इनमें से कौन-सी संख्या 11 से पूरी कट सकती है (divisible by 11)?",
                "options": [
                  "48236",
                  "13579",
                  "2728",
                  "4567"
                ],
                "ans": "2728",
                "exp": "सही उत्तर: 2728.\n• नियम: दाएँ से alternating योग का अंतर 0 या 11 का गुणज होना चाहिए। 2728 के लिए: 8 - 2 + 7 - 2 = 11। 11, 11 का गुणज है, इसलिए 2728 ÷ 11 = 248 पूरा कटेगा।\nबाकी विकल्प क्यों गलत हैं:\n• 48236: 6 - 3 + 2 - 8 + 4 = 1 — न 0, न 11 का गुणज, इसलिए नहीं कटेगा।\n• 13579: 9 - 7 + 5 - 3 + 1 = 5 — 11 का गुणज नहीं है।\n• 4567: 7 - 6 + 5 - 4 = 2 — 11 से नहीं कटेगा।\nट्रिक याद रखो: 11 के लिए हमेशा दाएँ से + - + - लगाओ, उत्तर 0 या 11, 22, 33... आना चाहिए।"
              },
              {
                "q": "सबसे छोटी 4-अंकीय संख्या कौन-सी है जो 12 से पूरी कट सकती है?",
                "options": [
                  "1002",
                  "1008",
                  "1014",
                  "1020"
                ],
                "ans": "1008",
                "exp": "सही उत्तर: 1008.\n• 12 = 3 × 4, इसलिए संख्या को 3 से भी और 4 से भी कटना चाहिए। 1008: अंक योग = 1+0+0+8 = 9, 9 ÷ 3 कटा; अंतिम दो अंक 08, 8 ÷ 4 कटा। दोनों शर्तें पूरी, इसलिए 1008 ÷ 12 = 84।\n• यह सबसे छोटी क्यों है: 1000 से ऊपर 12 का पहला पूरा गुणज 1008 ही है (1000 = 12×83 + 4, इसलिए अगला गुणज 1000 + 8 = 1008)।\nबाकी विकल्प क्यों गलत हैं:\n• 1002: अंक योग = 3 (3 से कटा), लेकिन अंतिम दो अंक 02, 2 ÷ 4 नहीं कटा — 4 वाली शर्त असफल।\n• 1014: अंक योग = 6 (3 से कटा), लेकिन अंतिम दो अंक 14 ÷ 4 नहीं कटा — 4 वाली शर्त असफल।\n• 1020: यह 12 से कट सकती है (1020 ÷ 12 = 85), लेकिन 1008 से बड़ी है, इसलिए 'सबसे छोटी' नहीं है।"
              },
              {
                "q": "इनमें से कौन-सी संख्या अपरिमेय है?",
                "options": [
                  "√9",
                  "0.333...",
                  "√2",
                  "22/7"
                ],
                "ans": "√2",
                "exp": "सही उत्तर: √2.\n• √2 का दशमलव 1.41421356... कभी खत्म नहीं होता और कभी किसी पैटर्न में दोहराता भी नहीं — इसलिए इसको p/q रूप में लिखा ही नहीं जा सकता, इसलिए यह अपरिमेय है।\nबाकी विकल्प क्यों गलत हैं:\n• √9 = 3 — एक पूर्ण वर्ग की मूल पूरी पूर्णांक देती है, और हर पूर्णांक परिमेय होता है (3 = 3/1)।\n• 0.333... = 1/3 — दशमलव दोहरा रहा है, और जो दोहराए उसे p/q में लिख सकते हैं, इसलिए परिमेय है।\n• 22/7 — यह स्वयं p/q रूप में है (22 और 7 पूर्णांक हैं), इसलिए परिमेय है। यह π का सन्निकट मान है, असली π अपरिमेय है।"
              },
              {
                "q": "13 वाली ट्रिक से जांचो — कौन-सी संख्या 13 से पूरी कट सकती है?",
                "options": [
                  "6552",
                  "7845",
                  "1234",
                  "5678"
                ],
                "ans": "6552",
                "exp": "सही उत्तर: 6552.\n• ट्रिक: अंतिम अंक × 4 शेष में जोड़ो, बार-बार लगाओ। 6552 → 655 + (2×4) = 663 → 66 + (3×4) = 78 → 78 ÷ 13 = 6 पूरा कटा, इसलिए 6552 भी 13 से कटेगा (6552 ÷ 13 = 504)।\nबाकी विकल्प क्यों गलत हैं:\n• 7845 → 784 + 20 = 804 → 80 + 16 = 96 → 96 ÷ 13 नहीं कटा (13×7 = 91), इसलिए नहीं कटेगा।\n• 1234 → 123 + 16 = 139 → 13 + 36 = 49 → 49 ÷ 13 नहीं कटा।\n• 5678 → 567 + 32 = 599 → 59 + 36 = 95 → 95 ÷ 13 नहीं कटा (13×7 = 91)।"
              }
            ]
          },
          {
            "tierName": "Part 2: VBODMAS Priority Order, Bracket Opening & 'Of' vs 'Multiply' Trap",
            "lesson": {
              "concept": "VBODMAS का मतलब केवल \"BODMAS याद करना\" नहीं है — इसका मतलब है पहले V, फिर B, फिर O, फिर D/M, फिर A/S। इसी क्रम से हर चरण हल होता है, कोई शॉर्टकट क्रम नहीं बदल सकता।\nV = Vinculum, मतलब संख्या के ऊपर लगी हुई सीधी रेखा (bar)। उदाहरण: 8 - 3̄ में 3 के ऊपर रेखा है, इसे bar कहते हैं।\nBar सबसे पहले हल होती है — bracket से भी पहले, क्योंकि bar स्वयं एक छोटा bracket जैसा काम करती है।\nBar के बाहर वाला ऋण चिह्न bar के अंदर नहीं घुसता। 18 - (8 - 3̄): पहले bar = 8 - 3 = 5, फिर (18 - 5) = 13। बाहर का ऋण अंदर जाकर +3 नहीं बनेगा।\n\nB = Brackets: ( ), { }, [ ]। खुलने का क्रम हमेशा छोटे से बड़े की ओर होता है — पहले ( ), फिर { }, फिर [ ]। इससे उल्टा कभी नहीं होता।\nएक bracket के अंदर दूसरा bracket हो तो सबसे अंदर वाला पहले खुलता है — बिल्कुल प्याज की परतों की तरह, अंदर से बाहर की ओर खुलता है।\nऋण चिह्न bracket के बाहर हो तो bracket खोलने पर अंदर के सारे चिह्न पलट जाते हैं: -(a - b) = -a + b। धन चिह्न के बाहर हो तो कोई परिवर्तन नहीं होता।\nबिना चिह्न के bracket के आगे संख्या हो, जैसे 3(2+1), तो उसका मतलब है 3 × (2+1) = 9। Bracket स्वयं एक गुणा छिपाए होता है।\n\nO = Of, मतलब हिंदी में \"का\"। जैसे \"4 का 2\" मतलब 4 × 2 = 8। लेकिन Of केवल एक साधारण गुणा नहीं है — Of, भाग (÷) से भी पहले हल होता है, और यह VBODMAS का सबसे बड़ा ट्रैप है।\nउदाहरण ट्रैप: 36 ÷ 6 of 3। यदि तुम पहले 36 ÷ 6 = 6 करोगे तो उत्तर 18 आएगा — यह गलत है। सही तरीका: पहले 6 of 3 = 18, फिर 36 ÷ 18 = 2।\nप्रतिशत वाले सवालों में \"15% of 240\" में भी यही Of लगता है: 15/100 × 240 = 36।\n\nD = भाग (÷) और M = गुणा (×): ये दोनों एक ही स्तर पर हैं। इनका क्रम बाएँ से दाएँ होता है — जहाँ पहले operator दिखे, वही पहले हल होगा।\nइसका मतलब यह नहीं कि पूरे सवाल में सारी भाग पहले और सारी गुणा बाद में होंगी। 48 ÷ 8 × 3 में बाएँ से चलो: 48 ÷ 8 = 6, फिर 6 × 3 = 18।\nA = जोड़ (+) और S = घटाव (-): ये भी एक ही स्तर पर हैं, बाएँ से दाएँ चलते हैं, लेकिन गुणा/भाग के बाद ही आते हैं।\nपूरा VBODMAS क्रम एक पंक्ति में: V (bar) → B (bracket) → O (Of) → D/M (left-right) → A/S (left-right)।\n\nभिन्न रेखा (ऊपर-नीचे वाली रेखा) भी एक bracket की तरह काम करती है: पहले अंश (ऊपर वाला हिस्सा) और हर (नीचे वाला हिस्सा) अलग-अलग हल करो, फिर अंत में भाग करो।\nजैसे (18 + 6) ÷ (4 - 1): ऊपर 24, नीचे 3, उत्तर 8। भिन्न हो या न हो, ऊपर और नीचे वाले हिस्से पहले खत्म होते हैं।\nऋणात्मक संख्याओं के चिह्न याद रखो: (+) × (+) = +, (-) × (-) = +, (+) × (-) = -, (-) × (+) = -। दो ऋण मिलकर धन बन जाते हैं।\nदशमलव संख्याओं पर भी VBODMAS बिल्कुल वैसा ही लगता है — दशमलव होने से क्रम बिल्कुल नहीं बदलता।\nसबसे सुरक्षित परीक्षा रणनीति: पहले bar, फिर सबसे अंदर वाला bracket, फिर बाहर की ओर brackets, फिर Of, फिर ÷× left-right, और अंत में जोड़-घटाव बाएँ से दाएँ।\nहर चरण के बाद नई संख्या लिखो और पुरानी पर काट लगाओ — लंबी गणना में पुरानी संख्या दोबारा गिन लेना सबसे आम गलती है।\nगति की ट्रिक: सवाल को पहले स्कैन करके देखो कि bar या Of है या नहीं — यदि है तो वही पहला चरण होगा, और वही चरण सबसे अधिक विद्यार्थी चूकते हैं।\nअंतिम स्वर्ण नियम: हर bracket खुलने पर संख्या छोटी होनी चाहिए। यदि bracket खोलने के बाद संख्या बढ़ रही है, तो कहीं चिह्न वाली गलती हुई है — वहीं रुककर जांचो।",
              "formula": "• VBODMAS क्रम: V (Bar) > B (Bracket ()→{}→[]) > O (Of = का) > D/M (÷, × बाएँ से दाएँ) > A/S (+, - बाएँ से दाएँ)।\n• Bar नियम: संख्या के ऊपर वाली रेखा सबसे पहले हल होती है; बाहर का ऋण अंदर नहीं जाता। 18-(8-3̄): bar = 5 → 18-5 = 13।\n• Bracket क्रम: पहले ( ), फिर { }, फिर [ ]; सबसे अंदर वाला bracket हमेशा पहले खुलता है।\n• ऋण-bracket नियम: -(a-b) = -a+b (अंदर के चिह्न पलट जाते हैं); +(a-b) = a-b (कोई परिवर्तन नहीं)।\n• ⚠️ परीक्षा ट्रैप (Of वाला): 36÷6 of 3 = 36÷18 = 2। पहले 36÷6 करना सबसे बड़ा ट्रैप है — Of, भाग से पहले आता है।\n• D/M समान स्तर: 48÷8×3 = 6×3 = 18 (बाएँ से दाएँ)। \"सारी ÷ पहले, सारी × बाद में\" वाला मिथ्या गलत है।\n• A/S समान स्तर: जोड़-घटाव, ÷× के बाद आता है और बाएँ से दाएँ होता है।\n• भिन्न रेखा: पहले अंश हल करो, फिर हर, अंत में भाग करो।\n• बिना चिह्न वाला bracket छिपा गुणा है: 3(2+1) = 3×3 = 9।\n• ⚠️ परीक्षा ट्रैप: bracket खोलते ही अंदर के चिह्न दोबारा जांचो; ऋण के बाद bracket आते ही अंदर के -, + पलट जाएंगे।",
              "solvedExample": "उदाहरण 1: 36 ÷ 6 of 3 + [15 - (8 - 3)] का मान निकालो।\n• चरण 1 (Bracket): पहले (8 - 3) = 5। (कैसे और क्यों: सबसे अंदर वाला bracket सबसे पहले खुलता है, इसलिए पहले छोटा bracket हल हुआ।)\n• चरण 2 (Bracket): [15 - 5] = 10। (कैसे और क्यों: अंदर वाला bracket खत्म होते ही बाहर वाला बड़ा bracket खुलता है।)\n• चरण 3 (Of): 6 of 3 = 6 × 3 = 18। (कैसे और क्यों: Of का मतलब गुणा है, और Of भाग से पहले हल होता है — इसलिए 36 ÷ 6 पहले नहीं किया।)\n• चरण 4 (भाग): 36 ÷ 18 = 2। (कैसे और क्यों: Of वाला हिस्सा 18 बन गया, अब भाग की बारी आई।)\n• चरण 5 (जोड़): 2 + 10 = 12। उत्तर: 12। (कैसे और क्यों: जोड़-घटाव VBODMAS में सबसे अंत में आता है।)\n\nउदाहरण 2: 25 - [16 - {14 - (18 - 8 - 3̄)}] का मान निकालो। Bar वाला सवाल है।\n• चरण 1 (Bar): 8 - 3̄ पहले हल होगा, bar के अंदर 8 - 3 = 5। (कैसे और क्यों: VBODMAS में V सबसे पहले आता है, bar bracket से भी पहले हल होती है।)\n• चरण 2 (छोटा Bracket): (18 - 5) = 13। (कैसे और क्यों: bar खत्म होते ही उसके बाहर वाला ( ) bracket खुलता है; बाहर का ऋण अंदर नहीं गया।)\n• चरण 3 (मँझला Bracket): {14 - 13} = 1। (कैसे और क्यों: ( ) के बाद {} खुलने की बारी आती है।)\n• चरण 4 (बड़ा Bracket): [16 - 1] = 15। (कैसे और क्यों: {} खत्म होते ही सबसे बाहर वाला [ ] bracket बचता है।)\n• चरण 5 (घटाव): 25 - 15 = 10। उत्तर: 10। (कैसे और क्यों: सारे brackets खत्म, अब अंतिम घटाव बचा है।)\n\nउदाहरण 3: 72 ÷ [12 - {18 ÷ 3 of 2 + (7 - 4)}] का मान निकालो।\n• चरण 1 (छोटा Bracket): (7 - 4) = 3। (कैसे और क्यों: सबसे अंदर वाला ( ) bracket सबसे पहले खुलता है।)\n• चरण 2 (Of): 3 of 2 = 3 × 2 = 6। (कैसे और क्यों: Of, भाग से पहले हल होता है, इसलिए 18 ÷ 3 पहले नहीं किया।)\n• चरण 3 (भाग): 18 ÷ 6 = 3। (कैसे और क्यों: Of वाला हिस्सा 6 बन गया, अब भाग लग सकता है।)\n• चरण 4 (मँझला Bracket): {3 + 3} = 6। (कैसे और क्यों: {} के अंदर भाग और छोटा bracket दोनों खत्म हो चुके हैं, अब उनका योग होगा।)\n• चरण 5 (बड़ा Bracket): [12 - 6] = 6। (कैसे और क्यों: {} खत्म होते ही [ ] खुलता है।)\n• चरण 6 (भाग): 72 ÷ 6 = 12। उत्तर: 12। (कैसे और क्यों: सारे brackets खत्म, अंत में भाग बचा है।)",
              "trap": "⚠️ Of वाला ट्रैप सबसे बड़ा है: 36÷6 of 3 में पहले 36÷6 मत करना, पहले 6 of 3 = 18 करो।\n⚠️ Bar के बाहर का ऋण अंदर नहीं जाता — 18-(8-3̄) में बाहर का ऋण +3 नहीं बनेगा।\n⚠️ ÷ और × एक ही स्तर पर हैं: बाएँ से दाएँ चलो, \"सारी ÷ पहले\" वाला मिथ्या परीक्षा में गलत उत्तर देता है।"
            },
            "practice": [
              {
                "q": "24 ÷ 4 of 2 + 7 का मान क्या होगा?",
                "options": [
                  "19",
                  "10",
                  "3",
                  "12"
                ],
                "ans": "10",
                "exp": "सही उत्तर: 10.\n• चरण 1 (Of सबसे पहले): 4 of 2 = 4 × 2 = 8।\n• चरण 2 (भाग): 24 ÷ 8 = 3।\n• चरण 3 (जोड़): 3 + 7 = 10।\nबाकी विकल्प क्यों गलत हैं:\n• 19: यह तब आता है जब पहले 24 ÷ 4 = 6 करके left-to-right 6 × 2 = 12, फिर 12 + 7 = 19 करते हैं — Of वाला ट्रैप, परीक्षा इसी को रखती है।\n• 3: यह चरण 2 तक का उत्तर है; अंतिम +7 भूल गए तो 3 आएगा।\n• 12: 24 ÷ 4 = 6 × 2 = 12 — Of को साधारण गुणा समझकर left-to-right चलने और फिर +7 भूलने से आता है।"
              },
              {
                "q": "40 - [20 - {12 - (6 - 2)}] का मान निकालें:",
                "options": [
                  "28",
                  "12",
                  "32",
                  "24"
                ],
                "ans": "28",
                "exp": "सही उत्तर: 28.\n• चरण 1: (6 - 2) = 4।\n• चरण 2: {12 - 4} = 8।\n• चरण 3: [20 - 8] = 12।\n• चरण 4: 40 - 12 = 28।\nबाकी विकल्प क्यों गलत हैं:\n• 12: यह चरण 3 का बीच वाला उत्तर है — सबसे बाहर का 40 - ... करना भूल गए तो 12 आएगा।\n• 32: सबसे बाहर वाला [ ] bracket छोड़कर सीधा 40 - 8 करने से आता है।\n• 24: यदि (6 - 2) की जगह 6 + 2 = 8 लिया जाए तो: {12 - 8} = 4, [20 - 4] = 16, 40 - 16 = 24 आता है — अंदर वाले घटाव को जोड़ पढ़ने वाली गलती।"
              },
              {
                "q": "30 - [18 - {12 - (9 - 4 - 1̄)}] का मान क्या होगा?",
                "options": [
                  "18",
                  "12",
                  "24",
                  "6"
                ],
                "ans": "18",
                "exp": "सही उत्तर: 18.\n• चरण 1 (Bar): 4 - 1̄ = 4 - 1 = 3।\n• चरण 2 (छोटा Bracket): (9 - 3) = 6।\n• चरण 3 (मँझला Bracket): {12 - 6} = 6।\n• चरण 4 (बड़ा Bracket): [18 - 6] = 12।\n• चरण 5 (घटाव): 30 - 12 = 18।\nबाकी विकल्प क्यों गलत हैं:\n• 12: यह चरण 4 का बीच वाला उत्तर है — सबसे बाहर का 30 - ... भूल गए तो 12 आएगा।\n• 24: सबसे बाहर वाला [18 - ...] bracket छोड़कर सीधा 30 - 6 करने से आता है।\n• 6: {12 - 6} = 6 पर रुक गए, या [18 - 12] = 6 लिया — दोनों ही अधूरी गणना हैं, अंतिम चरण बाकी रह गया।"
              },
              {
                "q": "15 - (8 - 3) + 2 × 4 का मान निकालें:",
                "options": [
                  "18",
                  "12",
                  "10",
                  "28"
                ],
                "ans": "18",
                "exp": "सही उत्तर: 18.\n• चरण 1 (Bracket): (8 - 3) = 5।\n• चरण 2 (गुणा): 2 × 4 = 8।\n• चरण 3 (बाएँ से दाएँ जोड़-घटाव): 15 - 5 = 10, फिर 10 + 8 = 18।\nबाकी विकल्प क्यों गलत हैं:\n• 12: यदि bracket के बाद ऋण अंदर घुसाकर 15 - 8 - 3 + 8 = 12 करते हैं तो यही आता है — ऋण-bracket चिह्न वाली गलती।\n• 10: केवल bracket हल करके रुक गए (15 - 5 = 10), अंतिम + 2 × 4 भूल गए।\n• 28: बाहर वाले ऋण को धन पढ़ लिया तो 15 + 5 + 8 = 28 आता है।"
              },
              {
                "q": "(18 + 6) ÷ (4 - 1) × 2 + 9 ÷ 3 of 3 का मान क्या होगा?",
                "options": [
                  "17",
                  "25",
                  "19",
                  "11"
                ],
                "ans": "17",
                "exp": "सही उत्तर: 17.\n• चरण 1 (Brackets): (18 + 6) = 24 और (4 - 1) = 3।\n• चरण 2 (भाग-गुणा left-right): 24 ÷ 3 = 8, फिर 8 × 2 = 16।\n• चरण 3 (Of सबसे पहले): 3 of 3 = 9।\n• चरण 4 (भाग): 9 ÷ 9 = 1।\n• चरण 5 (जोड़): 16 + 1 = 17।\nबाकी विकल्प क्यों गलत हैं:\n• 25: यदि 9 ÷ 3 of 3 को left-to-right किया: 9 ÷ 3 = 3 × 3 = 9, फिर 16 + 9 = 25 — Of वाला क्लासिक ट्रैप।\n• 19: Of भूलकर केवल 9 ÷ 3 = 3 लिया, फिर 16 + 3 = 19 आया।\n• 11: यदि बीच में 8 × 2 की जगह 8 + 2 = 10 लिया (गुणा भूले), फिर 10 + 1 = 11 आता है।"
              }
            ]
          },
          {
            "tierName": "Part 3: Unit Digit, Remainder Theorem & Trailing Zeros Shortcuts",
            "lesson": {
              "concept": "इकाई अंक का मतलब है किसी संख्या का अंतिम (सबसे दाएँ वाला) अंक। जोड़, घटाव और गुणा में केवल इकाई अंक ही उत्तर का इकाई अंक तय करता है।\nक्यों? क्योंकि 10, 20, 30, 100... सब 10 के गुणज हैं। उनका हिस्सा carry में चला जाता है, इकाई अंक को नहीं बदलता।\nजोड़ का उदाहरण: 128 + 457। इकाई अंक 8 + 7 = 15, इसलिए उत्तर का इकाई अंक 5 होगा (बीच वाला 1 carry है, इकाई अंक नहीं)।\nगुणा का उदाहरण: 23 × 47। केवल इकाई अंकों का गुणा करो: 3 × 7 = 21, इसलिए उत्तर का इकाई अंक 1 होगा।\nघटाव में ध्यान: यदि इकाई अंक छोटा हो तो पिछले अंक से 10 उधार लेना पड़ता है। 52 - 38: 12 - 8 = 4, इसलिए इकाई अंक 4 आएगा।\nएक सबसे बड़ा ट्रैप: भाग (division) में इकाई अंक का सीधा नियम नहीं लगता। भाग के सवालों के लिए हमेशा शेषफल प्रमेय लगाओ, इकाई अंक नहीं।\n\nघातों (powers) में इकाई अंक एक चक्र (cycle) बनाता है। 2 की घातें देखो: 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16 (इकाई 6), 2⁵ = 32 (इकाई 2) — यहाँ से 2, 4, 8, 6 दोबारा दोहराएगा।\nहर आधार (base) का अपना चक्र होता है: 2, 3, 7, 8 का चक्र period 4 का होता है; 4 और 9 का period 2 का; 0, 1, 5, 6 का इकाई अंक हमेशा वही रहता है (fixed)।\nचक्र सारणी याद रखो: 2→2,4,8,6 | 3→3,9,7,1 | 7→7,9,3,1 | 8→8,4,2,6 | 4→4,6 | 9→9,1।\nसूत्र: घातांक को 4 से भाग दो। शेष 0 मतलब चक्र का 4था अंक; शेष r मतलब चक्र का r-वाँ अंक (1-indexed)।\nउदाहरण तर्क: 3⁴⁷ में 47 ÷ 4 का शेष 3 है, इसलिए चक्र 3, 9, 7, 1 का 3रा अंक = 7, उत्तर का इकाई अंक 7 होगा।\nदो घातों के गुणा में: पहले हर घात का इकाई अंक निकालो, फिर उन दोनों का गुणा करके उसका इकाई अंक लो। जैसे 3⁴⁷ × 7⁴²: इकाइयाँ 7 और 9, गुणा 63, इकाई अंक 3।\n\nशेषफल प्रमेय (Remainder Theorem): भाज्य = भाजक × भागफल + शेषफल, जहाँ 0 ≤ शेषफल < भाजक होता है।\nशेषफल का मतलब है भाग देने के बाद बचा हुआ हिस्सा। जैसे 47 ÷ 5: 47 = 5 × 9 + 2, इसलिए शेषफल = 2।\nबड़ी घातों का शेषफल चक्र से निकालो: 2¹⁰⁰ को 7 से भाग देने पर चक्र period 3 का बनता है (2, 4, 1), क्योंकि 2³ = 8 को 7 से भाग देने पर 1 बचता है।\nऋणात्मक ट्रिक भी काम करती है: 2 को 3 से भाग देने पर 2 ≡ -1 (mod 3), इसलिए 2ʸ (सम घात) mod 3 = 1 और 2ⁿ (विषम घात) mod 3 = 2 होता है।\nजोड़ का शेषफल: पहले हर संख्या का शेषफल (उस भाजक से) निकालो, उनका योग करो, फिर योग को भाजक से भाग दो।\nगुणा का शेषफल: पहले हर संख्या का शेषफल निकालो, उनका गुणा करो, फिर गुणा को भाजक से भाग दो। उदाहरण: mod 11 में 12345 का शेषफल 3 और 6789 का शेषफल 2 है, गुणा = 6, इसलिए पूरे गुणा का शेषफल 6 होगा।\nबीजगणितीय शेषफल प्रमेय: f(x) को (x - a) से भाग देने पर शेषफल = f(a) होता है। यानी भाजक का मूल x की जगह डाल दो, वही शेषफल मिलेगा।\n\nTrailing Zeros का मतलब है किसी संख्या के अंत में लगे हुए शून्यों की गिनती। ये 10 = 2 × 5 के जोड़ों (pairs) से बनते हैं।\nसंख्या के अंदर 2 के गुणनखंड अक्सर बहुत सारे होते हैं, लेकिन 5 के गुणनखंड कम होते हैं — इसलिए शून्यों की गिनती हमेशा 5 के गुणनखंडों पर रुकती है।\nFactorial के लिए Legendre सूत्र: n! में trailing zeros = floor(n/5) + floor(n/25) + floor(n/125) + ... जब तक भाग 1 से अधिक आता रहे।\nउदाहरण: 100! के zeros = 100/5 (20) + 100/25 (4) = 24। केवल 20 लिखना सबसे आम ट्रैप है, क्योंकि 25, 50, 75, 100 में एक अतिरिक्त 5 छिपा होता है।\nकिसी गुणनफल में zeros गिनने के लिए सारी संख्याओं के 2 और 5 के गुणनखंड गिनो; जितने पूरे (2,5) जोड़े बनेंगे, उतने ही zeros होंगे — यानी min(2s की गिनती, 5s की गिनती)।\nजांचकर देखो: 5! = 120 (1 zero, क्योंकि floor(5/5)=1) और 10! = 3628800 (2 zeros, क्योंकि floor(10/5)=2)।\nपरीक्षा में इसका उपयोग: चार विकल्पों में से इकाई अंक मेल न खाने वाले तुरंत हटा दो, और शेषफल वाले सवालों में चक्र वाला तरीका 10 सेकंड में उत्तर दे देता है।\nएक अंतिम ध्यान देने वाली बात: शेषफल हमेशा धनात्मक होता है और भाजक से छोटा होता है। बीच की गणना में ऋणात्मक शेषफल प्रयोग कर सकते हो, लेकिन अंतिम उत्तर 0 से भाजक-1 के बीच ही आएगा।",
              "formula": "• इकाई अंक जोड़/गुणा: केवल अंतिम अंक (इकाई अंक) देखो; carry अंतिम इकाई अंक नहीं बदलता।\n• घात चक्र: 2, 3, 7, 8 → period 4 | 4, 9 → period 2 | 0, 1, 5, 6 → fixed इकाई अंक।\n• चक्र नियम: घातांक ÷ 4 का शेष लो; शेष 0 हो तो चक्र का 4था अंक, वरना शेष-वाँ अंक।\n• ⚠️ परीक्षा ट्रैप: भाग में इकाई अंक का नियम नहीं लगता — भाग के लिए शेषफल प्रमेय लगाओ।\n• शेषफल सर्वसमिका: भाज्य = भाजक × भागफल + शेषफल, जहाँ 0 ≤ शेषफल < भाजक।\n• (a + b) mod m और (a × b) mod m: पहले शेषफल निकालो, फिर उन पर जोड़/गुणा लगाकर mod m लो।\n• 2ⁿ mod 3: (-1)ⁿ ट्रिक — सम घातांक = 1, विषम घातांक = 2। 2ⁿ mod 7 चक्र (period 3): 2, 4, 1।\n• n! के trailing zeros = floor(n/5) + floor(n/25) + floor(n/125) + ... (जब तक भाग ≥ 1 आए)।\n• गुणनफल के trailing zeros = min(2 के गुणनखंडों की गिनती, 5 के गुणनखंडों की गिनती)।\n• ⚠️ परीक्षा ट्रैप: 100! में zeros 24 होते हैं, 20 नहीं — 25, 50, 75, 100 हर एक में दूसरा 5 छिपा होता है।",
              "solvedExample": "उदाहरण 1: 3⁴⁷ × 7⁴² का इकाई अंक निकालो।\n• चरण 1: 3⁴⁷ का इकाई अंक: चक्र 3, 9, 7, 1; 47 ÷ 4 शेष 3, इसलिए 3रा अंक = 7। (कैसे और क्यों: 3 की घातों का इकाई अंक हर 4 चरणों में दोहराता है, इसलिए घातांक mod 4 लेते हैं।)\n• चरण 2: 7⁴² का इकाई अंक: चक्र 7, 9, 3, 1; 42 ÷ 4 शेष 2, इसलिए 2रा अंक = 9। (कैसे और क्यों: 7 का चक्र भी period 4 का है, शेष 2 मतलब 2री स्थिति।)\n• चरण 3: दोनों इकाइयों का गुणा: 7 × 9 = 63, इसका इकाई अंक 3। (कैसे और क्यों: गुणा में केवल इकाई अंकों का गुणा अंतिम इकाई अंक देता है, बीच के अंक matter नहीं करते।)\n• उत्तर: पूरे गुणा का इकाई अंक = 3। (कैसे और क्यों: बीच वाला 6 carry है — असली संख्या 3 से खत्म होगी।)\n\nउदाहरण 2: 2¹⁰⁰ को 7 से भाग देने पर शेषफल क्या आएगा?\n• चरण 1: 2 की घातें mod 7 का चक्र बनाओ: 2¹=2, 2²=4, 2³=8→1 (mod 7), इसलिए चक्र 2, 4, 1 (period 3)। (कैसे और क्यों: 8 को 7 से भाग देने पर 1 बचता है, इसलिए हर 3री घात पर वापस 1 आ जाता है।)\n• चरण 2: घातांक 100 को 3 से भाग दो: 100 = 3 × 33 + 1, शेष 1। (कैसे और क्यों: चक्र period 3 का है, इसलिए घातांक mod 3 से स्थिति मिलती है।)\n• चरण 3: शेष 1 मतलब चक्र का 1ला अंक = 2। (कैसे और क्यों: 2⁹⁹ = (2³)³³ ≡ 1 (mod 7), इसलिए 2¹⁰⁰ = 2⁹⁹ × 2 ≡ 2 (mod 7)।)\n• उत्तर: शेषफल = 2। (कैसे और क्यों: 2, भाजक 7 से छोटा है, इसलिए यह वैध शेषफल है।)\n\nउदाहरण 3: 75! के अंत में कितने zeros होंगे?\n• चरण 1: floor(75/5) = 15 — 1 से 75 तक कुल 15 संख्याएँ 5 की गुणज हैं। (कैसे और क्यों: हर 5 का गुणज एक गुणनखंड 5 देता है, और साथ में 2s की कोई कमी नहीं होती।)\n• चरण 2: floor(75/25) = 3 — 25, 50, 75 में एक अतिरिक्त 5 छिपा है। (कैसे और क्यों: 25 = 5 × 5, मतलब 25 में दो 5s होते हैं; पहला 15 में गिन चुके, दूसरा यहाँ गिनना है।)\n• चरण 3: floor(75/125) = 0 — 125, 75 से बड़ा है, इसलिए यहाँ रुक जाओ। (कैसे और क्यों: भाग 1 से कम हो जाए तो आगे कोई पद नहीं जुड़ता।)\n• चरण 4: कुल zeros = 15 + 3 = 18। (कैसे और क्यों: 75! में 5 के कुल गुणनखंड 18 हैं, और 2 के गुणनखंड इससे अधिक हैं, इसलिए 18 पूरे (2×5) जोड़े बनेंगे — हर जोड़ा एक zero देता है।)",
              "trap": "⚠️ भाग में इकाई अंक का नियम मत लगाना — वहाँ शेषफल प्रमेय लगेगा, इकाई अंक नहीं।\n⚠️ घातांक mod 4 में शेष 0 आए तो 0 नहीं, चक्र का 4था अंक लेना है — यह सबसे आम चक्र गलती है।\n⚠️ 100! के zeros 24 हैं, 20 नहीं। 25 के गुणज (25, 50, 75, 100) हर एक एक अतिरिक्त 5 देते हैं।"
            },
            "practice": [
              {
                "q": "2³⁵ का इकाई अंक क्या होगा?",
                "options": [
                  "2",
                  "4",
                  "6",
                  "8"
                ],
                "ans": "8",
                "exp": "सही उत्तर: 8.\n• 2 का चक्र: 2, 4, 8, 6 (period 4)। 35 ÷ 4 = शेष 3, इसलिए चक्र का 3रा अंक = 8।\nबाकी विकल्प क्यों गलत हैं:\n• 2: यह चक्र का 1ला अंक है — गलत तब आता है जब 35 को 4 से भाग देने में शेष 1 ले लें (35 ÷ 4 = 8 शेष 3 होता है, 1 नहीं)।\n• 4: यह चक्र का 2रा अंक है — शेष 2 लेने वाली गलती से आता है।\n• 6: यह चक्र का 4था अंक है — शेष 0 लेने वाली गलती; 35 विषम है, शेष 0 नहीं आ सकता।"
              },
              {
                "q": "3¹⁰⁰ को 5 से भाग देने पर शेषफल क्या आएगा?",
                "options": [
                  "3",
                  "4",
                  "2",
                  "1"
                ],
                "ans": "1",
                "exp": "सही उत्तर: 1.\n• 3 को 5 से भाग देने पर चक्र: 3¹=3, 3²=9→4, 3³→2, 3⁴→1, फिर दोहराता है (period 4)। 100 ÷ 4 का शेष 0, मतलब चक्र का 4था अंक = 1।\nबाकी विकल्प क्यों गलत हैं:\n• 3: चक्र का 1ला अंक है — शेष 1 लेने वाली गलती।\n• 4: चक्र का 2रा अंक है — शेष 2 लेने वाली गलती।\n• 2: चक्र का 3रा अंक है — शेष 3 लेने वाली गलती।\nस्वर्ण नियम: शेष 0 आए तो '0' मत लिखो, चक्र के अंतिम अंक को लो।"
              },
              {
                "q": "100! के अंत में कितने trailing zeros होंगे?",
                "options": [
                  "20",
                  "24",
                  "25",
                  "10"
                ],
                "ans": "24",
                "exp": "सही उत्तर: 24.\n• Legendre सूत्र: floor(100/5) + floor(100/25) + floor(100/125) = 20 + 4 + 0 = 24।\nबाकी विकल्प क्यों गलत हैं:\n• 20: केवल पहला पद (floor(100/5)) लिया और रुक गए — 25, 50, 75, 100 में छिपे अतिरिक्त 5s भूल गए। यह सबसे बड़ा ट्रैप विकल्प है।\n• 25: दूसरे पद को गलत (100/20 = 5) ले लेने से आता है; सही दूसरा पद 100/25 = 4 है।\n• 10: 100 को 10 से भाग देने वाला गलत सूत्र है — zeros 10s गिनने से नहीं, 5 के गुणनखंड गिनने से मिलते हैं।"
              },
              {
                "q": "9¹⁸ का इकाई अंक क्या होगा?",
                "options": [
                  "9",
                  "1",
                  "7",
                  "3"
                ],
                "ans": "1",
                "exp": "सही उत्तर: 1.\n• 9 का चक्र: 9, 1 (period 2) — विषम घात पर 9, सम घात पर 1। 18 सम है, इसलिए इकाई अंक = 1।\nबाकी विकल्प क्यों गलत हैं:\n• 9: यह तब होता यदि घातांक विषम होता (9¹, 9³, 9⁵... सब का इकाई 9) — 18 सम है, इसलिए नहीं।\n• 7: 7 के चक्र (7, 9, 3, 1) का अंक है — आधार 9 है, 7 नहीं, इसलिए चक्र ही गलत लिया गया।\n• 3: 3 के चक्र का अंक है — आधार गलत पढ़ा गया।"
              },
              {
                "q": "12345 × 6789 को 11 से भाग देने पर शेषफल क्या आएगा?",
                "options": [
                  "6",
                  "5",
                  "7",
                  "11"
                ],
                "ans": "6",
                "exp": "सही उत्तर: 6.\n• चरण 1: 12345 ÷ 11 = 1122 शेष 3 (क्योंकि 11×1122 = 12342)।\n• चरण 2: 6789 ÷ 11 = 617 शेष 2 (क्योंकि 11×617 = 6787)।\n• चरण 3 (गुणा का शेषफल): शेषफलों का गुणा = 3 × 2 = 6; 6 < 11 है, इसलिए अंतिम शेषफल = 6।\nबाकी विकल्प क्यों गलत हैं:\n• 5: यह शेषफलों को गुणा करने के बजाय जोड़ देने (3 + 2 = 5) वाली गलती है — गुणा के सवाल में गुणा का ही शेषफल नियम लगेगा।\n• 7: तब आता है जब एक शेषफल 1 अधिक गिन लिया जाए (जैसे 3 × 2 की जगह कोई शेषफल गलत लिया)।\n• 11: शेषफल कभी भाजक (11) के बराबर नहीं हो सकता — शेषफल हमेशा भाजक से छोटा होता है (0 से 10 के बीच)।"
              }
            ]
          },
          {
            "tierName": "Part 4: SSC CGL / CHSL & RRB NTPC High-Level Simplification PYQs",
            "lesson": {
              "concept": "SSC CGL/CHSL और RRB NTPC के Mains-स्तर के सरलीकरण सवाल कोई नया गणित नहीं होते — ये Parts 1, 2 और 3 के नियमों को एक ही सवाल में मिलाकर पूछते हैं।\nसवाल बड़ा दिखता है, लेकिन अंदर केवल तीन चीजें छिपी होती हैं: VBODMAS क्रम, bracket/bar की गहराई, और एक छिपा हुआ ट्रैप (Of, ऋण-bracket, या दशमलव बिंदु)।\nइसलिए Mains की तैयारी का मतलब है अधिक सवाल रटना नहीं — मतलब है हर सवाल को 5 सेकंड में स्कैन करके सही पहला चरण पहचानना।\n\nपहले 5 सेकंड का स्कैन (परीक्षा रणनीति): (1) Bar है लेकिन? (2) Of है लेकिन? (3) Brackets कितने गहरे nest हुए हैं? (4) भिन्न रेखा है या दशमलव है? इस स्कैन के बाद पहला चरण स्वयं तय हो जाता है।\nहमेशा सबसे अंदर से शुरुआत करो: bar → सबसे छोटा bracket ( ) → { } → [ ] → Of → ÷× बाएँ-दाएँ → जोड़-घटाव बाएँ-दाएँ। यह क्रम कभी मत तोड़ो।\nविकल्प विलोपन सबसे तेज हथियार है: चार विकल्पों में से जिसका इकाई अंक तुम्हारे इकाई अंक से मेल नहीं खाता, उसे तुरंत काटो। अक्सर 2 विकल्प वहीं मर जाते हैं।\nविभाज्यता विलोपन भी काम करता है: यदि उत्तर को 3 से कटना चाहिए और किसी विकल्प का अंक योग 3 से नहीं कटता, तो वह विकल्प हट गया।\nबड़ी संख्याओं का गुणा करने से पहले हमेशा cancel करो: 210 ÷ 150 में सीधा भाग की जगह दोनों को 30 से काटो → 7/5 = 1.4। Cancel करने से गणना आधी हो जाती है।\nभिन्न में अंश और हर अलग-अलग हल करो, और बीच में आने वाले भिन्न को HCF से काटते रहो ताकि संख्याएँ छोटी रहें।\n\nप्रतिशत + Of वाले PYQs बहुत आम हैं: \"15% of 240\" का मतलब है 240 × 15/100। पहले 240 को 100 से काटने की जगह 15 से गुणा करके 240 के साथ cancel सोचो — 24 × 15 = 360, फिर ÷ 10 = 36।\nदशमलव वाले सवालों में सबसे अधिक गलती दशमलव बिंदु की जगह होती है: 56 ÷ 20 = 2.8 है, 28 नहीं। हर भाग के बाद एक बार आकार जांचो — उत्तर सवाल के आकार जैसा होना चाहिए।\nऋणात्मक मध्यवर्ती मानों से डरो मत: bracket के अंदर -4 आना सामान्य है। चिह्न को ध्यान से आगे बढ़ाओ, ऋण × ऋण = धन का नियम लगाओ।\n\nBar + nested bracket वाले PYQs (जैसे 100 - [60 - {30 - (20 - 10 - 5̄)}]) में सबसे आम गलती bar को साधारण ऋण समझना है।\nयाद रखो: bar वाला हिस्सा पहले हल होगा और उसके बाद ही उसके आस-पास की संख्याएँ जुड़ेंगी/घटेंगी। (20 - 10 - 5̄) में पहले bar = 5, फिर 20 - 5 = 15 — सीधा बाएँ-दाएँ 20 - 10 - 5 = 5 गलत उत्तर देगा।\nछोटा वर्ग शॉर्टकट PYQs में काम आता है: जिसका इकाई अंक 5 हो (जैसे 35, 75), उसका वर्ग = अंत में 25, और पहले अंकों (3) के साथ 3 × 4 = 12 → 1225। यह सरलीकरण में सीधा फिट होता है।\nइकाई अंक + VBODMAS संयुक्त सवाल भी आते हैं: पहले घात का इकाई अंक चक्र से निकालो, फिर बाकी सरलीकरण सामान्य करो।\n\nसमय प्रबंधन का सच: एक सरलीकरण सवाल पर 30-40 सेकंड से अधिक मत रुको। यदि brackets 3 से अधिक गहरे हैं और समझ न आए, तो उस सवाल को छोड़कर आगे बढ़ो — वही 40 सेकंड दूसरे आसान सवाल में एक नंबर पक्का करेंगे।\nहर चरण के बाद मध्यवर्ती मान एक छोटी पंक्ति में लिखो और पुरानी संख्या पर काट लगाओ। Mains में गलती गणना की नहीं, \"पुरानी संख्या दोबारा गिन लेने\" की होती है।\nयदि बीच की गणना में कोई विकल्प मेल खाता दिखे, तब भी अंतिम चरण तक जाओ — परीक्षा बनाने वाले बीच वाले मानों को ही गलत विकल्प बनाते हैं (intermediate traps)।\nउदाहरण पैटर्न पहचानो: SSC में \"72 ÷ [12 - {18 ÷ 3 of 2 + (7 - 4)}]\" जैसा सवाल बार-बार आता है — अंदर से बाहर खोलो और Of को पहले रखो, उत्तर 12 आएगा।\nRRB NTPC में दशमलव और प्रतिशत मिश्रण अधिक आता है: \"15% of 240 + 25% of 180 - 48 ÷ 4 × 2\" → 36 + 45 - 24 = 57। पहले Of (प्रतिशत) वाले हिस्से, फिर ÷×, अंत में जोड़-घटाव।\nअंतिम स्वर्ण नियम: स्कैन → अंदर से बाहर → cancel → इकाई अंक जांच। ये चार चरण अपनाओगे तो Mains का कोई भी सरलीकरण सवाल 40 सेकंड में होगा, चाहे कितना भी बड़ा दिखे।",
              "formula": "• परीक्षा क्रम हमेशा वही: स्कैन (bar/Of/bracket?) → अंदर से बाहर → Of → ÷× बाएँ-दाएँ → जोड़-घटाव बाएँ-दाएँ।\n• इकाई-अंक विलोपन: जिसका इकाई अंक मेल नहीं खाता, वह विकल्प तुरंत काटो — अक्सर 2 विकल्प वहीं खत्म।\n• Cancel पहले, गुणा बाद में: 210 ÷ 150 = 7/5 = 1.4 (दोनों को 30 से काटो)।\n• प्रतिशत Of: x% of N = (x/100) × N। पहले छोटा cancel सोचो, फिर गुणा करो।\n• अंत-5 वर्ग ट्रिक: (10a + 5)² = 100 × a(a+1) + 25। जैसे 35² = 1225 (3×4 = 12, अंत में 25)।\n• Bar + bracket nested: पहले bar, फिर सबसे अंदर ( ), फिर { }, फिर [ ] — अंदर से बाहर, हमेशा।\n• हर bracket खोलने पर चिह्न जांचो: ऋण के बाद bracket = अंदर के चिह्न पलट जाएंगे।\n• ⚠️ परीक्षा ट्रैप: Of को ÷ से पहले रखो; बाएँ-दाएँ करने पर 1.4 की जगह गलत बड़ा उत्तर आता है।\n• ⚠️ परीक्षा ट्रैप: दशमलव बिंदु की जगह — 56÷20 = 2.8 है, 28 नहीं। हर भाग पर आकार जांचो।\n• समय नियम: एक सवाल पर 30-40 सेकंड से अधिक नहीं; बीच वाला मध्यवर्ती मान अक्सर गलत विकल्प होता है, अंतिम चरण तक जाओ।",
              "solvedExample": "उदाहरण 1: 56 ÷ [12 + {18 - (15 - 9 - 4̄)}] का मान निकालो। (SSC पैटर्न: bar + nested bracket + दशमलव उत्तर)\n• चरण 1 (Bar): 9 - 4̄ = 9 - 4 = 5। (कैसे और क्यों: VBODMAS में V सबसे पहले है, bar bracket से भी पहले हल होती है।)\n• चरण 2 (छोटा Bracket): (15 - 5) = 10। (कैसे और क्यों: bar खत्म होते ही सबसे अंदर वाला ( ) bracket खुलता है।)\n• चरण 3 (मँझला Bracket): {18 - 10} = 8। (कैसे और क्यों: ( ) के बाद { } खुलने की बारी आती है।)\n• चरण 4 (बड़ा Bracket): [12 + 8] = 20। (कैसे और क्यों: {} खत्म होते ही सबसे बाहर वाला [ ] bracket बचता है।)\n• चरण 5 (भाग): 56 ÷ 20 = 2.8। (कैसे और क्यों: सारे brackets खत्म; 56 को 20 से काटने पर 2.8 आता है — दशमलव बिंदु का ध्यान रखो, 28 नहीं आएगा।)\n\nउदाहरण 2: {(36 ÷ 9 × 5) + (24 ÷ 8 of 3)} ÷ {(20 - 8) ÷ 4} + 3 का मान निकालो।\n• चरण 1 (अंश का पहला हिस्सा): 36 ÷ 9 = 4, फिर 4 × 5 = 20। (कैसे और क्यों: ÷ और × एक ही स्तर पर हैं, इसलिए बाएँ से दाएँ चले।)\n• चरण 2 (अंश का Of वाला हिस्सा): 8 of 3 = 24, फिर 24 ÷ 24 = 1। (कैसे और क्यों: Of भाग से पहले हल होता है, इसलिए पहले 8 of 3 = 24 किया, फिर 24 ÷ 24 = 1।)\n• चरण 3 (अंश का योग): 20 + 1 = 21। (कैसे और क्यों: भिन्न के ऊपर वाला हिस्सा पूरा हल किए बिना नीचे नहीं जा सकते।)\n• चरण 4 (हर): (20 - 8) = 12, फिर 12 ÷ 4 = 3। (कैसे और क्यों: भिन्न रेखा bracket की तरह काम करती है — नीचे वाला हिस्सा अलग से हल होता है।)\n• चरण 5 (भिन्न भाग): 21 ÷ 3 = 7। (कैसे और क्यों: ऊपर 21 और नीचे 3 तैयार हैं, अब अंतिम भाग लगेगा।)\n• चरण 6 (अंतिम जोड़): 7 + 3 = 10। उत्तर: 10। (कैसे और क्यों: जोड़-घटाव सबसे अंतिम चरण है।)\n\nउदाहरण 3: 15% of 240 + 25% of 180 - 48 ÷ 4 × 2 का मान निकालो। (RRB पैटर्न: प्रतिशत Of + ÷× मिश्रण)\n• चरण 1 (पहला प्रतिशत): 15% of 240 = 240 × 15/100 = 36। (कैसे और क्यों: \"of\" का मतलब गुणा है, और 240 ÷ 100 × 15 शॉर्टकट से 36 आता है।)\n• चरण 2 (दूसरा प्रतिशत): 25% of 180 = 180 × 25/100 = 45। (कैसे और क्यों: 25% का मतलब है एक चौथाई हिस्सा, 180 का चौथाई = 45।)\n• चरण 3 (भाग-गुणा): 48 ÷ 4 = 12, फिर 12 × 2 = 24। (कैसे और क्यों: ÷ और × एक ही स्तर पर हैं, बाएँ से दाएँ चलेंगे।)\n• चरण 4 (जोड़): 36 + 45 = 81। (कैसे और क्यों: दोनों प्रतिशत हिस्से तैयार हैं, अब उनका योग होगा।)\n• चरण 5 (घटाव): 81 - 24 = 57। उत्तर: 57। (कैसे और क्यों: जोड़-घटाव अंतिम चरण हैं, पहले गुणा-भाग के हिस्से तैयार करने जरूरी थे।)",
              "trap": "⚠️ बीच वाला मध्यवर्ती मान अक्सर गलत विकल्प होता है — किसी बीच के चरण पर रुककर टिक मत लगाओ, अंतिम चरण तक जाओ।\n⚠️ दशमलव बिंदु की गलती: 56÷20 = 2.8 है, 28 नहीं। हर भाग के बाद उत्तर का आकार जांचो।\n⚠️ Bar को साधारण ऋण समझना सबसे बड़ा nested-bracket ट्रैप है — bar हमेशा पहले, फिर bracket।"
            },
            "practice": [
              {
                "q": "100 - [60 - {30 - (20 - 10 - 5̄)}] का मान क्या होगा?",
                "options": [
                  "55",
                  "45",
                  "35",
                  "65"
                ],
                "ans": "55",
                "exp": "सही उत्तर: 55.\n• चरण 1 (Bar): 10 - 5̄ = 10 - 5 = 5।\n• चरण 2 (छोटा Bracket): (20 - 5) = 15।\n• चरण 3 (मँझला Bracket): {30 - 15} = 15।\n• चरण 4 (बड़ा Bracket): [60 - 15] = 45।\n• चरण 5 (घटाव): 100 - 45 = 55।\nबाकी विकल्प क्यों गलत हैं:\n• 45: यह चरण 4 का बीच वाला उत्तर है — सबसे बाहर का 100 - ... भूल गए तो 45 आएगा।\n• 65: यदि bar को बिना हल किए सीधा बाएँ-दाएँ (20 - 10 - 5) = 5 लिया, तो: {30 - 5} = 25, [60 - 25] = 35, 100 - 35 = 65 आता है — bar प्राथमिकता वाली गलती।\n• 35: ऊपर वाली गलती के बाद बीच में [60 - 25] = 35 पर रुक गए तो यह आएगा।"
              },
              {
                "q": "(7/8 of 240) ÷ (5/6 of 180) + 15 का मान क्या होगा?",
                "options": [
                  "16.4",
                  "15.4",
                  "1.4",
                  "17.4"
                ],
                "ans": "16.4",
                "exp": "सही उत्तर: 16.4.\n• चरण 1: 7/8 of 240 = 240 ÷ 8 × 7 = 30 × 7 = 210।\n• चरण 2: 5/6 of 180 = 180 ÷ 6 × 5 = 30 × 5 = 150।\n• चरण 3: 210 ÷ 150 = 21/15 = 1.4 (दोनों को 10 से काटा)।\n• चरण 4: 1.4 + 15 = 16.4।\nबाकी विकल्प क्यों गलत हैं:\n• 1.4: यह चरण 3 का बीच वाला उत्तर है — अंतिम +15 भूल गए तो यह आएगा।\n• 15.4: यदि 210 ÷ 150 को गलत 0.4 पढ़ा (दशमलव बिंदु की गलती), तो 15 + 0.4 = 15.4 आता है।\n• 17.4: यदि एक भिन्न का गुणा गलत हुआ (जैसे 7/8 of 240 को 230 लिया), तो भाग के बाद ~2.4 बनेगा और +15 = 17.4 आएगा — भिन्न cancel न करने वाली गलती।"
              },
              {
                "q": "45 ÷ [9 + {12 - (8 - 6 - 1̄)}] × 2 का मान क्या होगा?",
                "options": [
                  "5",
                  "2.5",
                  "10",
                  "4"
                ],
                "ans": "5",
                "exp": "सही उत्तर: 5.\n• चरण 1 (Bar): 6 - 1̄ = 5।\n• चरण 2 (छोटा Bracket): (8 - 5) = 3।\n• चरण 3 (मँझला Bracket): {12 - 3} = 9।\n• चरण 4 (बड़ा Bracket): [9 + 9] = 18।\n• चरण 5 (÷× बाएँ-दाएँ): 45 ÷ 18 = 2.5, फिर 2.5 × 2 = 5।\nबाकी विकल्प क्यों गलत हैं:\n• 2.5: यह चरण 5 का बीच वाला उत्तर है — अंतिम × 2 भूल गए तो 2.5 आएगा।\n• 10: यदि bracket को [9] ही लिया (अंदर के brackets छोड़ दिए), तो 45 ÷ 9 = 5 × 2 = 10 आता है।\n• 4: यदि 45 ÷ 18 को 2.5 की जगह 2 लिया (दशमलव काट दिया), तो 2 × 2 = 4 आएगा।"
              },
              {
                "q": "3²⁰ × 2¹⁵ के एक साथ गुणा का इकाई अंक क्या होगा?",
                "options": [
                  "8",
                  "2",
                  "6",
                  "4"
                ],
                "ans": "8",
                "exp": "सही उत्तर: 8.\n• चरण 1: 3²⁰ का इकाई अंक — 3 का चक्र 3, 9, 7, 1; 20 ÷ 4 शेष 0, मतलब 4था अंक = 1।\n• चरण 2: 2¹⁵ का इकाई अंक — 2 का चक्र 2, 4, 8, 6; 15 ÷ 4 शेष 3, मतलब 3रा अंक = 8।\n• चरण 3: दोनों इकाइयों का गुणा: 1 × 8 = 8, इसलिए पूरे गुणा का इकाई अंक = 8।\nबाकी विकल्प क्यों गलत हैं:\n• 2: यदि 3²⁰ का इकाई गलत 9 लिया (सम घातांक पर 9 पढ़ा), तो 9 × 8 = 72, इकाई 2 आता है।\n• 6: यदि 2¹⁵ का इकाई गलत 6 लिया (शेष 0 वाला 4था अंक, जबकि शेष 3 है), तो 1 × 6 = 6 आता है।\n• 4: दोनों चक्रों में एक-एक स्थिति गलत लेने से आता है — घातांक mod 4 ध्यान से लो।"
              },
              {
                "q": "{(144 ÷ 12 of 2) × 15} - [24 ÷ 8 × 3] का मान क्या होगा?",
                "options": [
                  "81",
                  "90",
                  "89",
                  "99"
                ],
                "ans": "81",
                "exp": "सही उत्तर: 81.\n• चरण 1 (Of): 12 of 2 = 24।\n• चरण 2 (भाग): 144 ÷ 24 = 6।\n• चरण 3 (गुणा): 6 × 15 = 90।\n• चरण 4 (दूसरा हिस्सा, बाएँ-दाएँ): 24 ÷ 8 = 3, फिर 3 × 3 = 9।\n• चरण 5 (घटाव): 90 - 9 = 81।\nबाकी विकल्प क्यों गलत हैं:\n• 90: यह चरण 3 का बीच वाला उत्तर है — दूसरा हिस्सा [24 ÷ 8 × 3] घटाना भूल गए तो 90 आएगा।\n• 99: बीच वाले ऋण को धन पढ़ लिया तो 90 + 9 = 99 आता है।\n• 89: यदि दूसरे हिस्से को 24 ÷ (8 × 3) = 1 पढ़ा (बाएँ-दाएँ ÷× का नियम भूले), तो 90 - 1 = 89 आता है।"
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter 1: Number System & VBODMAS Simplification (Complete Chapter)",
        "tiers": [
          {
            "tierName": "Part 1: Zero Basics — Number Types (Natural, Whole, Integer, Prime, Rational) & Divisibility Rules (2 to 13)",
            "lesson": {
              "concept": "The Number System is the language for recognizing numbers — knowing which family every number belongs to solves half the question right there in the exam.\nThink of when you start counting: 1, 2, 3, 4... that is the very first family.\nNatural Numbers (N): 1, 2, 3, 4, ... the counting numbers. Zero is NOT included, because counting always starts from 1 — in Indian exams, 0 is not treated as a natural number.\nWhole Numbers (W): 0, 1, 2, 3, ... natural numbers with 0 added. 0 is a whole number only, not natural — this is the classic SSC trap.\nIntegers (Z): ..., -3, -2, -1, 0, 1, 2, 3, ... negatives, zero and positives together. Integer means a \"whole number\" — a fraction or decimal is not an integer.\nZero is a special number: it is neither positive nor negative, neither prime nor composite — completely neutral.\nRational Numbers (Q): every number that can be written in p/q form, where p and q are integers and q ≠ 0.\nEvery integer is also a rational number, because 5 = 5/1. But not every rational is an integer — 3/5 is rational, not an integer.\nRationals come in two types: those whose decimal terminates (like 1/4 = 0.25) and those whose decimal repeats forever (like 1/3 = 0.333...).\nIrrational Numbers: those that CANNOT be written in p/q form. Their decimal neither terminates nor repeats — like √2, √3 and π (pi).\nReal Numbers = all Rationals + all Irrationals. Whatever number appears in an exam, it will be a real number.\nNow to Prime Numbers: a number greater than 1 with exactly TWO factors — 1 and the number itself. Like 2, 3, 5, 7, 11, 13, 17, 19, 23.\n1 is NOT prime, because it has only one factor (itself). And 1 is not composite either — 1 stands in its own class, separate from both.\n2 is the smallest prime and the only even prime, because every other prime is odd.\nComposite Numbers: numbers greater than 1 with more than two factors — like 4 (1, 2, 4), 6 (1, 2, 3, 6), 9 (1, 3, 9).\nCo-prime numbers: their HCF = 1. Note carefully — 4 and 9 are both composite, yet they are co-prime because they share no common factor except 1.\nTwin Primes: two prime numbers whose difference is only 2, like (3, 5), (5, 7), (11, 13), (17, 19).\nAn even number is one divisible by 2, an odd number is one not divisible by 2. The sum of one even and one odd is always odd.\nOne of the most powerful exam ideas: the real reason behind a divisibility rule is its LOGIC. For example, 10 divided by 3 leaves remainder 1, which is why the rule for 3 works on the digit sum.\nDivisibility by 2: if the last digit (unit digit) is 0, 2, 4, 6 or 8, the whole number is divisible by 2.\nDivisibility by 3: if the digit sum is divisible by 3, the whole number is divisible by 3. Example 48240: sum = 4+8+2+4+0 = 18 and 18 ÷ 3 = 6, so the number is divisible by 3.\nDivisibility by 5: last digit 0 or 5. Divisibility by 10: last digit only 0.\nDivisibility by 4: the number formed by the last TWO digits must be divisible by 4, because 100 itself is divisible by 4. Divisibility by 8: the last THREE digits must be divisible by 8, because 1000 itself is divisible by 8.\nDivisibility by 6: the number must be divisible by 2 AND by 3. Divisibility by 12: by 3 AND by 4 — both conditions together are required.\nDivisibility by 9: if the digit sum is divisible by 9, the whole number is divisible by 9.\nDivisibility by 11: starting from the right, the alternating (+, -, +, -) sum difference must be 0 or a multiple of 11.\nDivisibility by 7: double the last digit and subtract it from the remaining number. If the result is divisible by 7, the whole number is divisible by 7.\nDivisibility by 13: multiply the last digit by 4 and add it to the remaining number. If the result is divisible by 13, the whole number is divisible by 13.",
              "formula": "• Natural Numbers N = {1, 2, 3, ...} — 0 is not included.\n• Whole Numbers W = {0, 1, 2, 3, ...} — 0 is whole only, not natural.\n• Integers Z = {..., -2, -1, 0, 1, 2, ...} — every whole number, negatives too.\n• Rational Q = p/q (q ≠ 0); every integer is rational because 5 = 5/1.\n• Irrational: cannot be written as p/q; decimal neither terminates nor repeats (√2, π).\n• Prime: exactly 2 factors (1 and itself); 1 is neither prime nor composite; 2 is the only even prime.\n• Composite: greater than 1 with more than 2 factors. Co-prime: HCF = 1 (like 4, 9).\n• ⚠️ Exam Trap: never call 0 natural; never call 1 prime; 9, 25, 49 are composite — being perfect squares does not make them prime.\n• Divisibility: 2→last digit even | 3→digit sum ÷3 | 4→last 2 digits ÷4 | 5→0/5 | 6→2+3 both | 7→rest − 2×last | 8→last 3 digits ÷8 | 9→digit sum ÷9 | 10→last digit 0 | 11→alternating diff ÷11 | 12→3+4 both | 13→rest + 4×last.\n• ⚠️ Exam Trap: for 6, checking 3 alone is not enough — the number must also be even; for 12, both 3 and 4 are required.",
              "solvedExample": "Example 1: Classification — the numbers are: -7, 0, 3/5, √2, 11. Identify each family.\n• -7: Integer and Rational, but not Natural/Whole. (How and Why: negative numbers belong only to Integers and larger families, and -7 = -7/1 so it is rational.)\n• 0: Whole, Integer and Rational; not Natural. (How and Why: counting starts from 1 so 0 is not natural, but 0 = 0/1 so it is rational.)\n• 3/5: Rational only. (How and Why: it is in p/q form so rational, but it is not a whole number so not an integer.)\n• √2: Irrational (Real) only. (How and Why: its decimal 1.41421356... neither terminates nor repeats, so it cannot be written as p/q at all.)\n• 11: Natural, Whole, Integer, Rational — all of them, and Prime too. (How and Why: the factors of 11 are only 1 and 11, so it is prime.)\n\nExample 2: Can 48236 be divided by 3, 4, 6 and 11? Apply every rule.\n• By 3: digit sum = 4+8+2+3+6 = 23; 23 does not divide by 3. (How and Why: the rule for 3 says the digit sum must be divisible by 3; 23 is not, so 48236 is not divisible by 3 either.)\n• By 4: last two digits = 36; 36 ÷ 4 = 9 exactly. (How and Why: 100 itself is divisible by 4, so only the last 2 digits need checking.)\n• By 6: the number failed 3 itself, so it also fails 6. (How and Why: 6 = 2 × 3, so divisibility by 6 needs divisibility by both 2 and 3.)\n• By 11: alternating sum from the right = 6 - 3 + 2 - 8 + 4 = 1; 1 is neither 0 nor a multiple of 11. (How and Why: 10 ≡ -1 (mod 11), which is why the rule for 11 works on the alternating sum.)\n\nExample 3: Is 123456 divisible by 8 and by 13? Apply the 13 trick step by step.\n• By 8: last three digits = 456; 456 ÷ 8 = 57 exactly. (How and Why: 1000 itself is divisible by 8, so only the last 3 digits need checking.)\n• By 13 (Step 1): last digit 6 × 4 = 24; remaining number 12345 + 24 = 12369. (How and Why: in the 13 rule, last digit × 4 is added to the rest because 10 × 4 = 40, and 40 leaves remainder 1 on dividing by 13 — this does the job of 10.)\n• By 13 (Step 2): apply the same trick to 12369: 1236 + (9 × 4) = 1236 + 36 = 1272. (How and Why: to shrink a big number, repeat the trick until a 2-digit number remains.)\n• By 13 (Step 3): 1272 → 127 + (2 × 4) = 135. (How and Why: at every step the number shrank, but its property of divisibility by 13 did not change.)\n• By 13 (Step 4): 135 → 13 + (5 × 4) = 33; 33 does not divide by 13. (How and Why: the final result 33 is not divisible by 13, so the original number 123456 is not divisible by 13 either.)",
              "trap": "⚠️ 0 is not natural, only whole. 1 is neither prime nor composite — these two are the most frequently asked traps.\n⚠️ Perfect squares (9, 25, 49) are NOT prime, they are composite because they have more than two factors.\n⚠️ For 6 check both 2 and 3; for 12 check both 3 and 4. Never tick an option seeing only one condition."
            },
            "practice": [
              {
                "q": "Which of these numbers is neither prime nor composite?",
                "options": [
                  "0",
                  "1",
                  "4",
                  "9"
                ],
                "ans": "1",
                "exp": "Correct answer: 1.\n• 1 has only one factor — itself. A prime needs exactly 2 factors (1 and itself), so 1 is not prime.\n• A composite also needs more than 2 factors, so 1 is not composite either — 1 stands in its own class.\nWhy the other options are wrong:\n• 0: 0 is also neither prime nor composite, but when exams ask 'neither', the answer is always 1 because 0 is not counted in the factor family at all; 0 is a whole/integer number, its factor test does not even apply.\n• 4: factors 1, 2, 4 — more than 2, so it is composite.\n• 9: factors 1, 3, 9 — more than 2, so it is composite (being a perfect square does not make it prime)."
              },
              {
                "q": "Which of these numbers is exactly divisible by 11?",
                "options": [
                  "48236",
                  "13579",
                  "2728",
                  "4567"
                ],
                "ans": "2728",
                "exp": "Correct answer: 2728.\n• Rule: the alternating sum difference from the right must be 0 or a multiple of 11. For 2728: 8 - 2 + 7 - 2 = 11. 11 is a multiple of 11, so 2728 ÷ 11 = 248 exactly.\nWhy the other options are wrong:\n• 48236: 6 - 3 + 2 - 8 + 4 = 1 — neither 0 nor a multiple of 11, so it will not divide.\n• 13579: 9 - 7 + 5 - 3 + 1 = 5 — not a multiple of 11.\n• 4567: 7 - 6 + 5 - 4 = 2 — will not divide by 11.\nRemember the trick: for 11, always apply + - + - from the right; the answer must come out 0 or 11, 22, 33..."
              },
              {
                "q": "What is the smallest 4-digit number that is exactly divisible by 12?",
                "options": [
                  "1002",
                  "1008",
                  "1014",
                  "1020"
                ],
                "ans": "1008",
                "exp": "Correct answer: 1008.\n• 12 = 3 × 4, so the number must be divisible by 3 AND by 4. 1008: digit sum = 1+0+0+8 = 9, 9 ÷ 3 divides; last two digits 08, 8 ÷ 4 divides. Both conditions meet, so 1008 ÷ 12 = 84.\n• Why it is the smallest: above 1000, the first exact multiple of 12 is 1008 itself (1000 = 12×83 + 4, so the next multiple is 1000 + 8 = 1008).\nWhy the other options are wrong:\n• 1002: digit sum = 3 (divisible by 3), but last two digits 02, 2 ÷ 4 does not divide — the 4-condition fails.\n• 1014: digit sum = 6 (divisible by 3), but last two digits 14 ÷ 4 does not divide — the 4-condition fails.\n• 1020: this is divisible by 12 (1020 ÷ 12 = 85), but it is larger than 1008, so it is not the 'smallest'."
              },
              {
                "q": "Which of these numbers is Irrational?",
                "options": [
                  "√9",
                  "0.333...",
                  "√2",
                  "22/7"
                ],
                "ans": "√2",
                "exp": "Correct answer: √2.\n• The decimal of √2 is 1.41421356... it neither terminates nor ever repeats in any pattern — so it cannot be written in p/q form at all, making it irrational.\nWhy the other options are wrong:\n• √9 = 3 — the root of a perfect square gives a whole integer, and every integer is rational (3 = 3/1).\n• 0.333... = 1/3 — the decimal is repeating, and anything repeating can be written as p/q, so it is rational.\n• 22/7 — this is itself in p/q form (22 and 7 are integers), so it is rational. It is only an approximation of π; the real π is irrational."
              },
              {
                "q": "Using the 13 trick, check — which number is exactly divisible by 13?",
                "options": [
                  "6552",
                  "7845",
                  "1234",
                  "5678"
                ],
                "ans": "6552",
                "exp": "Correct answer: 6552.\n• Trick: add last digit × 4 to the rest, repeat. 6552 → 655 + (2×4) = 663 → 66 + (3×4) = 78 → 78 ÷ 13 = 6 exactly, so 6552 is also divisible by 13 (6552 ÷ 13 = 504).\nWhy the other options are wrong:\n• 7845 → 784 + 20 = 804 → 80 + 16 = 96 → 96 ÷ 13 does not divide (13×7 = 91), so it will not divide.\n• 1234 → 123 + 16 = 139 → 13 + 36 = 49 → 49 ÷ 13 does not divide.\n• 5678 → 567 + 32 = 599 → 59 + 36 = 95 → 95 ÷ 13 does not divide (13×7 = 91)."
              }
            ]
          },
          {
            "tierName": "Part 2: VBODMAS Priority Order, Bracket Opening & 'Of' vs 'Multiply' Trap",
            "lesson": {
              "concept": "VBODMAS does not just mean \"remember BODMAS\" — it means first V, then B, then O, then D/M, then A/S. Every step is solved in exactly this order; no shortcut can change the order.\nV = Vinculum, the straight line drawn over a number (bar). Example: in 8 - 3̄, the line over 3 is called a bar.\nThe bar is solved first of all — even before brackets, because the bar itself works like a small bracket.\nThe minus sign outside the bar does NOT enter inside the bar. 18 - (8 - 3̄): first the bar = 8 - 3 = 5, then (18 - 5) = 13. The outside minus will not become +3 inside.\nB = Brackets: ( ), { }, [ ]. Opening order is always smallest to biggest — first ( ), then { }, then [ ]. It never happens the other way round.\nIf one bracket sits inside another, the innermost opens first — exactly like onion layers, from inside to outside.\nIf a minus sign stands outside a bracket, opening the bracket flips every sign inside: -(a - b) = -a + b. If a plus sign stands outside, nothing changes.\nIf a number stands before a bracket without any sign, like 3(2+1), it means 3 × (2+1) = 9. The bracket itself hides a multiplication.\nO = Of, meaning \"ka\" in Hindi. Like \"4 ka 2\" means 4 × 2 = 8. But Of is not an ordinary multiplication — Of is solved even BEFORE Division (÷), and this is the biggest trap in VBODMAS.\nTrap example: 36 ÷ 6 of 3. If you do 36 ÷ 6 = 6 first, the answer becomes 18 — that is WRONG. Correct way: first 6 of 3 = 18, then 36 ÷ 18 = 2.\nIn percentage questions, \"15% of 240\" also uses this same Of: 15/100 × 240 = 36.\nD = Divide (÷) and M = Multiply (×): these two are at the SAME level. Their order is left to right — whichever operator appears first gets solved first.\nThis does not mean all divisions in the question happen before all multiplications. In 48 ÷ 8 × 3 move left to right: 48 ÷ 8 = 6, then 6 × 3 = 18.\nA = Add (+) and S = Subtract (-): these are also at one level, moving left to right, but they come only after multiplication/division.\nThe full VBODMAS order in one line: V (bar) → B (bracket) → O (Of) → D/M (left-right) → A/S (left-right).\nThe fraction bar (the horizontal line) also works like a bracket: first solve the numerator (top part) and denominator (bottom part) separately, then divide at the very end.\nLike (18 + 6) ÷ (4 - 1): top 24, bottom 3, answer 8. Fraction or not, the top and bottom parts finish first.\nRemember sign rules for negatives: (+) × (+) = +, (-) × (-) = +, (+) × (-) = -, (-) × (+) = -. Two minuses make a plus.\nVBODMAS applies in exactly the same way to decimal numbers — decimals do not change the order at all.\nThe safest exam strategy: first the bar, then the innermost bracket, then brackets moving outward, then Of, then ÷× left to right, and finally add-subtract left to right.\nAfter every step write the new number and cross out the old one — in long calculations, counting an old number again is the most common mistake.\nSpeed trick: scan the question first to see if a bar or Of is present — if yes, that will be the first step, and that is exactly the step most students miss.\nFinal golden rule: every time a bracket opens, the number should get smaller. If the number grows after opening a bracket, a sign mistake has happened somewhere — stop right there and check.",
              "formula": "• VBODMAS order: V (Bar) > B (Bracket ()→{}→[]) > O (Of = ka) > D/M (÷, × left to right) > A/S (+, - left to right).\n• Bar rule: the line over a number is solved first; the outside minus does not go inside. 18-(8-3̄): bar = 5 → 18-5 = 13.\n• Bracket order: first ( ), then { }, then [ ]; the innermost bracket always opens first.\n• Minus-bracket rule: -(a-b) = -a+b (inner signs flip); +(a-b) = a-b (no change).\n• ⚠️ Exam Trap (Of trap): 36÷6 of 3 = 36÷18 = 2. Doing 36÷6 first is the biggest trap — Of comes before Division.\n• D/M same level: 48÷8×3 = 6×3 = 18 (left to right). The myth \"all ÷ first, all × later\" is wrong.\n• A/S same level: addition-subtraction comes after ÷× and moves left to right.\n• Fraction bar: solve the numerator first, then the denominator, divide at the very end.\n• A bracket without a sign hides a multiplication: 3(2+1) = 3×3 = 9.\n• ⚠️ Exam Trap: re-check inner signs the moment a bracket opens; after a minus, a bracket flips every inner -, +.",
              "solvedExample": "Example 1: Find the value of 36 ÷ 6 of 3 + [15 - (8 - 3)].\n• Step 1 (Bracket): first (8 - 3) = 5. (How and Why: the innermost bracket opens first, so the small bracket was solved first.)\n• Step 2 (Bracket): [15 - 5] = 10. (How and Why: as soon as the inner bracket finishes, the outer bracket opens.)\n• Step 3 (Of): 6 of 3 = 6 × 3 = 18. (How and Why: Of means multiplication, and Of is solved before Division — that is why 36 ÷ 6 was not done first.)\n• Step 4 (Divide): 36 ÷ 18 = 2. (How and Why: the Of part became 18, now it is division's turn.)\n• Step 5 (Add): 2 + 10 = 12. Answer: 12. (How and Why: addition-subtraction comes last in VBODMAS.)\n\nExample 2: Find the value of 25 - [16 - {14 - (18 - 8 - 3̄)}]. This is a bar question.\n• Step 1 (Bar): 8 - 3̄ will be solved first, inside the bar 8 - 3 = 5. (How and Why: in VBODMAS, V comes first; the bar is solved even before brackets.)\n• Step 2 (Small Bracket): (18 - 5) = 13. (How and Why: as soon as the bar finishes, the ( ) bracket outside it opens; the outside minus did not go inside.)\n• Step 3 (Middle Bracket): {14 - 13} = 1. (How and Why: after ( ), it is the turn of {} to open.)\n• Step 4 (Big Bracket): [16 - 1] = 15. (How and Why: after {} finishes, the outermost [ ] bracket remains.)\n• Step 5 (Subtract): 25 - 15 = 10. Answer: 10. (How and Why: all brackets are done, only the final subtraction remains.)\n\nExample 3: Find the value of 72 ÷ [12 - {18 ÷ 3 of 2 + (7 - 4)}].\n• Step 1 (Small Bracket): (7 - 4) = 3. (How and Why: the innermost ( ) bracket opens first.)\n• Step 2 (Of): 3 of 2 = 3 × 2 = 6. (How and Why: Of is solved before Division, so 18 ÷ 3 was not done first.)\n• Step 3 (Divide): 18 ÷ 6 = 3. (How and Why: the Of part became 6, now division can be applied.)\n• Step 4 (Middle Bracket): {3 + 3} = 6. (How and Why: inside {} both the division and the small bracket are finished, now their sum will be taken.)\n• Step 5 (Big Bracket): [12 - 6] = 6. (How and Why: as soon as {} finishes, [ ] opens.)\n• Step 6 (Divide): 72 ÷ 6 = 12. Answer: 12. (How and Why: all brackets are finished, division remains at the end.)",
              "trap": "⚠️ The Of trap is the biggest: in 36÷6 of 3 never do 36÷6 first, first do 6 of 3 = 18.\n⚠️ The minus outside a bar does not go inside — in 18-(8-3̄) the outside minus will not become +3.\n⚠️ ÷ and × are at one level: move left to right; the \"all ÷ first\" myth gives the wrong answer in exams."
            },
            "practice": [
              {
                "q": "What will be the value of 24 ÷ 4 of 2 + 7?",
                "options": [
                  "19",
                  "10",
                  "3",
                  "12"
                ],
                "ans": "10",
                "exp": "Correct answer: 10.\n• Step 1 (Of first): 4 of 2 = 4 × 2 = 8.\n• Step 2 (Divide): 24 ÷ 8 = 3.\n• Step 3 (Add): 3 + 7 = 10.\nWhy the other options are wrong:\n• 19: this comes when you first do 24 ÷ 4 = 6 and move left-to-right 6 × 2 = 12, then 12 + 7 = 19 — the Of trap, which exams love to set.\n• 3: this is the answer up to Step 2; forgetting the final +7 gives 3.\n• 12: 24 ÷ 4 = 6 × 2 = 12 — treating Of as ordinary multiplication, moving left-to-right, and then forgetting +7."
              },
              {
                "q": "Evaluate: 40 - [20 - {12 - (6 - 2)}]",
                "options": [
                  "28",
                  "12",
                  "32",
                  "24"
                ],
                "ans": "28",
                "exp": "Correct answer: 28.\n• Step 1: (6 - 2) = 4.\n• Step 2: {12 - 4} = 8.\n• Step 3: [20 - 8] = 12.\n• Step 4: 40 - 12 = 28.\nWhy the other options are wrong:\n• 12: this is the middle answer of Step 3 — forgetting the outermost 40 - ... gives 12.\n• 32: this comes from skipping the outermost [ ] bracket and directly doing 40 - 8.\n• 24: if instead of (6 - 2) you take 6 + 2 = 8: {12 - 8} = 4, [20 - 4] = 16, 40 - 16 = 24 — misreading the inner subtraction as addition."
              },
              {
                "q": "What will be the value of 30 - [18 - {12 - (9 - 4 - 1̄)}]?",
                "options": [
                  "18",
                  "12",
                  "24",
                  "6"
                ],
                "ans": "18",
                "exp": "Correct answer: 18.\n• Step 1 (Bar): 4 - 1̄ = 4 - 1 = 3.\n• Step 2 (Small Bracket): (9 - 3) = 6.\n• Step 3 (Middle Bracket): {12 - 6} = 6.\n• Step 4 (Big Bracket): [18 - 6] = 12.\n• Step 5 (Subtract): 30 - 12 = 18.\nWhy the other options are wrong:\n• 12: this is the middle answer of Step 4 — forgetting the outermost 30 - ... gives 12.\n• 24: this comes from skipping the outermost [18 - ...] bracket and directly doing 30 - 6.\n• 6: stopping at {12 - 6} = 6, or taking [18 - 12] = 6 — both are incomplete calculations, the final step remains."
              },
              {
                "q": "Evaluate: 15 - (8 - 3) + 2 × 4",
                "options": [
                  "18",
                  "12",
                  "10",
                  "28"
                ],
                "ans": "18",
                "exp": "Correct answer: 18.\n• Step 1 (Bracket): (8 - 3) = 5.\n• Step 2 (Multiply): 2 × 4 = 8.\n• Step 3 (Add-subtract left to right): 15 - 5 = 10, then 10 + 8 = 18.\nWhy the other options are wrong:\n• 12: pushing the minus inside the bracket, 15 - 8 - 3 + 8 = 12 — the minus-bracket sign mistake.\n• 10: solving only the bracket and stopping (15 - 5 = 10), forgetting the final + 2 × 4.\n• 28: misreading the outside minus as plus gives 15 + 5 + 8 = 28."
              },
              {
                "q": "What will be the value of (18 + 6) ÷ (4 - 1) × 2 + 9 ÷ 3 of 3?",
                "options": [
                  "17",
                  "25",
                  "19",
                  "11"
                ],
                "ans": "17",
                "exp": "Correct answer: 17.\n• Step 1 (Brackets): (18 + 6) = 24 and (4 - 1) = 3.\n• Step 2 (Divide-Multiply left-right): 24 ÷ 3 = 8, then 8 × 2 = 16.\n• Step 3 (Of first): 3 of 3 = 9.\n• Step 4 (Divide): 9 ÷ 9 = 1.\n• Step 5 (Add): 16 + 1 = 17.\nWhy the other options are wrong:\n• 25: doing 9 ÷ 3 of 3 left-to-right: 9 ÷ 3 = 3 × 3 = 9, then 16 + 9 = 25 — the classic Of trap.\n• 19: forgetting Of and taking only 9 ÷ 3 = 3, then 16 + 3 = 19.\n• 11: taking 8 + 2 = 10 instead of 8 × 2 in the middle (forgetting multiplication), then 10 + 1 = 11."
              }
            ]
          },
          {
            "tierName": "Part 3: Unit Digit, Remainder Theorem & Trailing Zeros Shortcuts",
            "lesson": {
              "concept": "Unit digit means the last (rightmost) digit of a number. In addition, subtraction and multiplication, only the unit digit decides the unit digit of the answer.\nWhy? Because 10, 20, 30, 100... are all multiples of 10. Their part goes into carry, it cannot change the unit digit.\nAddition example: 128 + 457. Unit digits 8 + 7 = 15, so the unit digit of the answer will be 5 (the middle 1 is carry, not the unit digit).\nMultiplication example: 23 × 47. Multiply only the unit digits: 3 × 7 = 21, so the unit digit of the answer will be 1.\nCareful in subtraction: if the unit digit is smaller, borrow 10 from the previous digit. 52 - 38: 12 - 8 = 4, so the unit digit will be 4.\nOne of the biggest traps: there is NO direct unit-digit rule in DIVISION. For division questions, always apply the Remainder Theorem, not the unit digit.\nIn powers, the unit digit forms a cycle. Look at powers of 2: 2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16 (unit 6), 2⁵ = 32 (unit 2) — from here 2, 4, 8, 6 will repeat again.\nEvery base has its own cycle: 2, 3, 7, 8 have period 4; 4 and 9 have period 2; 0, 1, 5, 6 always keep the same unit digit (fixed).\nRemember the cycle table: 2→2,4,8,6 | 3→3,9,7,1 | 7→7,9,3,1 | 8→8,4,2,6 | 4→4,6 | 9→9,1.\nFormula: divide the exponent by 4. Remainder 0 means the 4th digit of the cycle; remainder r means the r-th digit of the cycle (1-indexed).\nExample logic: in 3⁴⁷, dividing 47 by 4 leaves remainder 3, so the 3rd digit of cycle 3, 9, 7, 1 = 7, and the unit digit of the answer will be 7.\nIn multiplication of two powers: first find the unit digit of each power, then multiply those two and take its unit digit. Like 3⁴⁷ × 7⁴²: units 7 and 9, product 63, unit digit 3.\nRemainder Theorem: Dividend = Divisor × Quotient + Remainder, where 0 ≤ Remainder < Divisor.\nRemainder means the part left over after division. Like 47 ÷ 5: 47 = 5 × 9 + 2, so remainder = 2.\nFind remainders of big powers using cycles: dividing 2¹⁰⁰ by 7 gives a cycle of period 3 (2, 4, 1), because dividing 2³ = 8 by 7 leaves 1.\nThe negative trick also works: dividing 2 by 3, 2 ≡ -1 (mod 3), so 2ʸ (even power) mod 3 = 1 and 2ⁿ (odd power) mod 3 = 2.\nRemainder of a sum: first find the remainder of each number (with that divisor), add them, then divide the sum by the divisor.\nRemainder of a product: first find the remainder of each number, multiply them, then divide the product by the divisor. Example: mod 11, 12345 has remainder 3 and 6789 has remainder 2, product = 6, so the remainder of the whole product will be 6.\nAlgebraic Remainder Theorem: dividing f(x) by (x - a) gives remainder = f(a). That is, put the root of the divisor in place of x, and you get the remainder directly.\nTrailing Zeros means the count of zeros lined up at the end of a number. They are formed by pairs of 10 = 2 × 5.\nInside a number, factors of 2 are usually plentiful, but factors of 5 are fewer — so the count of zeros always stops at the factors of 5.\nLegendre Formula for factorials: trailing zeros in n! = floor(n/5) + floor(n/25) + floor(n/125) + ... as long as the quotient stays above 1.\nExample: zeros in 100! = 100/5 (20) + 100/25 (4) = 24. Writing only 20 is the most common trap, because 25, 50, 75, 100 each hide an extra 5.\nTo count zeros in any product, count the factors of 2 and 5 in all numbers; as many complete (2,5) pairs form, that many zeros there will be — i.e. min(count of 2s, count of 5s).\nVerify it yourself: 5! = 120 (1 zero, because floor(5/5)=1) and 10! = 3628800 (2 zeros, because floor(10/5)=2).\nIts exam use: in four options, immediately eliminate those whose unit digit does not match, and in remainder questions the cycle method gives the answer in 10 seconds.\nOne last thing to note: the remainder is always positive and smaller than the divisor. You may use a negative remainder in middle calculations, but the final answer will always lie between 0 and divisor-1.",
              "formula": "• Unit digit addition/multiplication: look only at last digits (unit digits); carry does not change the final unit digit.\n• Power cycles: 2, 3, 7, 8 → period 4 | 4, 9 → period 2 | 0, 1, 5, 6 → fixed unit digit.\n• Cycle rule: take exponent ÷ 4 remainder; remainder 0 means the 4th digit of the cycle, otherwise the remainder-th digit.\n• ⚠️ Exam Trap: there is NO unit-digit rule in division — for division, apply the remainder theorem.\n• Remainder identity: Dividend = Divisor × Quotient + Remainder, where 0 ≤ Remainder < Divisor.\n• (a + b) mod m and (a × b) mod m: first find remainders, then apply addition/multiplication on them and take mod m.\n• 2ⁿ mod 3: (-1)ⁿ trick — even exponent = 1, odd exponent = 2. 2ⁿ mod 7 cycle (period 3): 2, 4, 1.\n• Trailing zeros of n! = floor(n/5) + floor(n/25) + floor(n/125) + ... (while quotient ≥ 1).\n• Trailing zeros of a product = min(count of factors of 2, count of factors of 5).\n• ⚠️ Exam Trap: zeros in 100! are 24, not 20 — 25, 50, 75, 100 each hide a second 5.",
              "solvedExample": "Example 1: Find the unit digit of 3⁴⁷ × 7⁴².\n• Step 1: unit digit of 3⁴⁷: cycle 3, 9, 7, 1; 47 ÷ 4 remainder 3, so the 3rd digit = 7. (How and Why: the unit digit of powers of 3 repeats every 4 steps, so we take exponent mod 4.)\n• Step 2: unit digit of 7⁴²: cycle 7, 9, 3, 1; 42 ÷ 4 remainder 2, so the 2nd digit = 9. (How and Why: the cycle of 7 also has period 4; remainder 2 means the 2nd position.)\n• Step 3: multiply both units: 7 × 9 = 63, its unit digit is 3. (How and Why: in multiplication, only the unit digits' product gives the final unit digit; middle digits do not matter.)\n• Answer: the unit digit of the whole product = 3. (How and Why: the middle 6 is carry — the real number will end in 3.)\n\nExample 2: What remainder will 2¹⁰⁰ give on dividing by 7?\n• Step 1: build the cycle of powers of 2 mod 7: 2¹=2, 2²=4, 2³=8→1 (mod 7), so the cycle is 2, 4, 1 (period 3). (How and Why: dividing 8 by 7 leaves 1, so every 3rd power returns to 1.)\n• Step 2: divide exponent 100 by 3: 100 = 3 × 33 + 1, remainder 1. (How and Why: the cycle has period 3, so exponent mod 3 gives the position.)\n• Step 3: remainder 1 means the 1st digit of the cycle = 2. (How and Why: 2⁹⁹ = (2³)³³ ≡ 1 (mod 7), so 2¹⁰⁰ = 2⁹⁹ × 2 ≡ 2 (mod 7).)\n• Answer: remainder = 2. (How and Why: 2 is smaller than divisor 7, so this is a valid remainder.)\n\nExample 3: How many zeros will be at the end of 75!?\n• Step 1: floor(75/5) = 15 — from 1 to 75 there are 15 multiples of 5 in total. (How and Why: every multiple of 5 gives one factor 5, and 2s are never in short supply alongside.)\n• Step 2: floor(75/25) = 3 — 25, 50, 75 each hide an extra 5. (How and Why: 25 = 5 × 5, meaning 25 contains TWO 5s; the first was counted in 15, the second is counted here.)\n• Step 3: floor(75/125) = 0 — 125 is bigger than 75, so stop here. (How and Why: once the quotient falls below 1, no further term is added.)\n• Step 4: total zeros = 15 + 3 = 18. (How and Why: 75! has 18 factors of 5 in total, and more factors of 2 than that, so 18 complete (2×5) pairs will form — each pair gives one zero.)",
              "trap": "⚠️ Never apply the unit-digit rule in division — there the remainder theorem applies, not the unit digit.\n⚠️ When exponent mod 4 gives remainder 0, take the 4th digit of the cycle, not 0 — this is the most common cycle mistake.\n⚠️ Zeros in 100! are 24, not 20. Multiples of 25 (25, 50, 75, 100) each give one extra 5."
            },
            "practice": [
              {
                "q": "What will be the unit digit of 2³⁵?",
                "options": [
                  "2",
                  "4",
                  "6",
                  "8"
                ],
                "ans": "8",
                "exp": "Correct answer: 8.\n• Cycle of 2: 2, 4, 8, 6 (period 4). 35 ÷ 4 = remainder 3, so the 3rd digit of the cycle = 8.\nWhy the other options are wrong:\n• 2: this is the 1st digit of the cycle — it comes from wrongly taking remainder 1 on dividing 35 by 4 (35 ÷ 4 = 8 remainder 3, not 1).\n• 4: this is the 2nd digit of the cycle — the mistake of taking remainder 2.\n• 6: this is the 4th digit of the cycle — the mistake of taking remainder 0; 35 is odd, remainder 0 is impossible."
              },
              {
                "q": "What remainder will 3¹⁰⁰ give on dividing by 5?",
                "options": [
                  "3",
                  "4",
                  "2",
                  "1"
                ],
                "ans": "1",
                "exp": "Correct answer: 1.\n• Dividing by 5, cycle of 3: 3¹=3, 3²=9→4, 3³→2, 3⁴→1, then it repeats (period 4). 100 ÷ 4 leaves remainder 0, meaning the 4th digit of the cycle = 1.\nWhy the other options are wrong:\n• 3: the 1st digit of the cycle — the mistake of taking remainder 1.\n• 4: the 2nd digit of the cycle — the mistake of taking remainder 2.\n• 2: the 3rd digit of the cycle — the mistake of taking remainder 3.\nGolden rule: when remainder comes 0, do not write '0' — take the last digit of the cycle."
              },
              {
                "q": "How many trailing zeros will 100! have?",
                "options": [
                  "20",
                  "24",
                  "25",
                  "10"
                ],
                "ans": "24",
                "exp": "Correct answer: 24.\n• Legendre formula: floor(100/5) + floor(100/25) + floor(100/125) = 20 + 4 + 0 = 24.\nWhy the other options are wrong:\n• 20: taking only the first term (floor(100/5)) and stopping — forgetting the extra 5s hidden in 25, 50, 75, 100. This is the biggest trap option.\n• 25: this comes from wrongly taking the second term as (100/20 = 5); the correct second term is 100/25 = 4.\n• 10: this is the wrong formula of dividing 100 by 10 — zeros are found by counting factors of 5, not by counting 10s."
              },
              {
                "q": "What will be the unit digit of 9¹⁸?",
                "options": [
                  "9",
                  "1",
                  "7",
                  "3"
                ],
                "ans": "1",
                "exp": "Correct answer: 1.\n• Cycle of 9: 9, 1 (period 2) — odd power gives 9, even power gives 1. 18 is even, so the unit digit = 1.\nWhy the other options are wrong:\n• 9: this would happen if the exponent were odd (9¹, 9³, 9⁵... all end in 9) — 18 is even, so no.\n• 7: this is a digit from the cycle of 7 (7, 9, 3, 1) — the base is 9, not 7, so the cycle itself was taken wrong.\n• 3: this is a digit from the cycle of 3 — the base was misread."
              },
              {
                "q": "What remainder will 12345 × 6789 give on dividing by 11?",
                "options": [
                  "6",
                  "5",
                  "7",
                  "11"
                ],
                "ans": "6",
                "exp": "Correct answer: 6.\n• Step 1: 12345 ÷ 11 = 1122 remainder 3 (because 11×1122 = 12342).\n• Step 2: 6789 ÷ 11 = 617 remainder 2 (because 11×617 = 6787).\n• Step 3 (remainder of a product): product of remainders = 3 × 2 = 6; 6 < 11, so the final remainder = 6.\nWhy the other options are wrong:\n• 5: this is the mistake of adding the remainders (3 + 2 = 5) instead of multiplying — a product question needs the product-of-remainders rule.\n• 7: this comes when one remainder is counted 1 too high (taking a wrong remainder instead of 3 × 2).\n• 11: a remainder can never equal the divisor (11) — the remainder is always smaller than the divisor (between 0 and 10)."
              }
            ]
          },
          {
            "tierName": "Part 4: SSC CGL / CHSL & RRB NTPC High-Level Simplification PYQs",
            "lesson": {
              "concept": "Mains-level simplification questions in SSC CGL/CHSL and RRB NTPC are no new mathematics — they mix the rules of Parts 1, 2 and 3 into a single question.\nThe question looks big, but inside it hides only three things: VBODMAS order, the depth of brackets/bars, and one hidden trap (Of, minus-bracket, or decimal point).\nSo preparation for Mains does not mean memorizing more questions — it means recognizing the correct first step by scanning every question in 5 seconds.\nThe first-5-seconds scan (exam strategy): (1) Is there a bar? (2) Is there an Of? (3) How deeply are brackets nested? (4) Is this a fraction bar or a decimal? After this scan the first step decides itself.\nAlways begin from the innermost: bar → smallest bracket ( ) → { } → [ ] → Of → ÷× left-right → add-subtract left-right. Never break this order.\nOption elimination is the fastest weapon: among four options, cut the one whose unit digit does not match your unit digit. Often 2 options die right there.\nDivisibility elimination also works: if the answer must be divisible by 3 and some option's digit sum is not divisible by 3, that option is out.\nBefore multiplying big numbers, always cancel: in 210 ÷ 150, instead of direct division cut both by 30 → 7/5 = 1.4. Cancelling halves the calculation.\nIn fractions, solve numerator and denominator separately, and keep cancelling fractions appearing in between by HCF so numbers stay small.\nPercentage + Of PYQs are very common: \"15% of 240\" means 240 × 15/100. Instead of cutting 240 by 100 first, think of cancelling with 15 — 24 × 15 = 360, then ÷ 10 = 36.\nIn decimal questions the most common mistake is the place of the decimal point: 56 ÷ 20 = 2.8, not 28. After every division, check the size once — the answer should look the size of the question.\nDo not fear negative intermediate values: -4 coming inside a bracket is normal. Carry the sign carefully forward and apply minus × minus = plus.\nIn bar + nested bracket PYQs (like 100 - [60 - {30 - (20 - 10 - 5̄)}]) the most common mistake is treating the bar as an ordinary minus.\nRemember: the bar part will be solved first, and only after that will the numbers around it get added/subtracted. In (20 - 10 - 5̄), first bar = 5, then 20 - 5 = 15 — directly left-to-right 20 - 10 - 5 = 5 gives the wrong answer.\nThe small square shortcut works in PYQs: if the unit digit is 5 (like 35, 75), its square = 25 at the end, and with the preceding digits (3) 3 × 4 = 12 → 1225. This fits directly into simplifications.\nCombined unit-digit + VBODMAS questions also come: first find the unit digit of the power from its cycle, then do the rest of the simplification normally.\nThe truth about time management: do not spend more than 30-40 seconds on one simplification question. If brackets are nested more than 3 deep and nothing clicks, leave that question and move on — those same 40 seconds will secure one definite number in another easy question.\nAfter every step, write the intermediate value in a short line and cross out the old number. In Mains, mistakes happen not in calculation, but in \"counting the old number again\".\nEven if some option seems to match a middle calculation, still go to the final step — question setters turn middle values themselves into wrong options (intermediate traps).\nRecognize example patterns: in SSC, a question like \"72 ÷ [12 - {18 ÷ 3 of 2 + (7 - 4)}]\" comes again and again — open from inside to outside and keep Of first, the answer will be 12.\nIn RRB NTPC, decimal and percentage mixes come more: \"15% of 240 + 25% of 180 - 48 ÷ 4 × 2\" → 36 + 45 - 24 = 57. First the Of (percentage) parts, then ÷×, finally add-subtract.\nFinal golden rule: scan → inside to outside → cancel → unit-digit check. Follow these four steps and any Mains simplification question, however big it looks, will be done in 40 seconds.",
              "formula": "• Exam order is always the same: scan (bar/Of/bracket?) → inside to outside → Of → ÷× left-right → add-subtract left-right.\n• Unit-digit elimination: cut the option whose unit digit does not match immediately — often 2 options die right there.\n• Cancel first, multiply later: 210 ÷ 150 = 7/5 = 1.4 (cut both by 30).\n• Percentage Of: x% of N = (x/100) × N. Think of the small cancellation first, then multiply.\n• Ending-5 square trick: (10a + 5)² = 100 × a(a+1) + 25. Like 35² = 1225 (3×4 = 12, 25 at the end).\n• Bar + bracket nested: first the bar, then the innermost ( ), then { }, then [ ] — inside to outside, always.\n• Check signs every time a bracket opens: after a minus, a bracket flips the inner signs.\n• ⚠️ Exam Trap: keep Of before ÷; moving left-to-right gives a wrong big answer instead of 1.4.\n• ⚠️ Exam Trap: decimal point place — 56÷20 = 2.8, not 28. Check size after every division.\n• Time rule: not more than 30-40 seconds on one question; a middle intermediate value is often a wrong option, go to the final step.",
              "solvedExample": "Example 1: Find the value of 56 ÷ [12 + {18 - (15 - 9 - 4̄)}]. (SSC pattern: bar + nested bracket + decimal answer)\n• Step 1 (Bar): 9 - 4̄ = 9 - 4 = 5. (How and Why: in VBODMAS, V comes first; the bar is solved even before brackets.)\n• Step 2 (Small Bracket): (15 - 5) = 10. (How and Why: as soon as the bar finishes, the innermost ( ) bracket opens.)\n• Step 3 (Middle Bracket): {18 - 10} = 8. (How and Why: after ( ), it is the turn of {} to open.)\n• Step 4 (Big Bracket): [12 + 8] = 20. (How and Why: after {} finishes, the outermost [ ] bracket remains.)\n• Step 5 (Divide): 56 ÷ 20 = 2.8. (How and Why: all brackets are done; cutting 56 by 20 gives 2.8 — mind the decimal point, 28 will not come.)\n\nExample 2: Find the value of {(36 ÷ 9 × 5) + (24 ÷ 8 of 3)} ÷ {(20 - 8) ÷ 4} + 3.\n• Step 1 (First part of numerator): 36 ÷ 9 = 4, then 4 × 5 = 20. (How and Why: ÷ and × are at one level, so we moved left to right.)\n• Step 2 (Of part of numerator): 8 of 3 = 24, then 24 ÷ 24 = 1. (How and Why: Of is solved before Division, so first 8 of 3 = 24 was done, then 24 ÷ 24 = 1.)\n• Step 3 (Numerator sum): 20 + 1 = 21. (How and Why: without completely solving the top part of the fraction, we cannot go below.)\n• Step 4 (Denominator): (20 - 8) = 12, then 12 ÷ 4 = 3. (How and Why: the fraction bar works like a bracket — the bottom part is solved separately.)\n• Step 5 (Fraction divide): 21 ÷ 3 = 7. (How and Why: top 21 and bottom 3 are ready, now the final division will apply.)\n• Step 6 (Final addition): 7 + 3 = 10. Answer: 10. (How and Why: addition-subtraction is the final step.)\n\nExample 3: Find the value of 15% of 240 + 25% of 180 - 48 ÷ 4 × 2. (RRB pattern: percentage Of + ÷× mix)\n• Step 1 (First percentage): 15% of 240 = 240 × 15/100 = 36. (How and Why: \"of\" means multiplication, and the shortcut 240 ÷ 100 × 15 gives 36.)\n• Step 2 (Second percentage): 25% of 180 = 180 × 25/100 = 45. (How and Why: 25% means one-fourth part, one-fourth of 180 = 45.)\n• Step 3 (Divide-Multiply): 48 ÷ 4 = 12, then 12 × 2 = 24. (How and Why: ÷ and × are at one level, they will move left to right.)\n• Step 4 (Addition): 36 + 45 = 81. (How and Why: both percentage parts are ready, now their sum will be taken.)\n• Step 5 (Subtraction): 81 - 24 = 57. Answer: 57. (How and Why: addition-subtraction are the final steps; the multiplication-division parts had to be ready first.)",
              "trap": "⚠️ A middle intermediate value is often a wrong option — never tick an option stopping at a middle step, go to the final step.\n⚠️ Decimal point mistake: 56÷20 = 2.8, not 28. Check the size of the answer after every division.\n⚠️ Treating the bar as an ordinary minus is the biggest nested-bracket trap — bar always first, then bracket."
            },
            "practice": [
              {
                "q": "What will be the value of 100 - [60 - {30 - (20 - 10 - 5̄)}]?",
                "options": [
                  "55",
                  "45",
                  "35",
                  "65"
                ],
                "ans": "55",
                "exp": "Correct answer: 55.\n• Step 1 (Bar): 10 - 5̄ = 10 - 5 = 5.\n• Step 2 (Small Bracket): (20 - 5) = 15.\n• Step 3 (Middle Bracket): {30 - 15} = 15.\n• Step 4 (Big Bracket): [60 - 15] = 45.\n• Step 5 (Subtract): 100 - 45 = 55.\nWhy the other options are wrong:\n• 45: this is the middle answer of Step 4 — forgetting the outermost 100 - ... gives 45.\n• 65: taking (20 - 10 - 5) = 5 directly left-to-right without solving the bar: {30 - 5} = 25, [60 - 25] = 35, 100 - 35 = 65 — the bar-priority mistake.\n• 35: stopping in the middle at [60 - 25] = 35 after the above mistake gives this."
              },
              {
                "q": "What will be the value of (7/8 of 240) ÷ (5/6 of 180) + 15?",
                "options": [
                  "16.4",
                  "15.4",
                  "1.4",
                  "17.4"
                ],
                "ans": "16.4",
                "exp": "Correct answer: 16.4.\n• Step 1: 7/8 of 240 = 240 ÷ 8 × 7 = 30 × 7 = 210.\n• Step 2: 5/6 of 180 = 180 ÷ 6 × 5 = 30 × 5 = 150.\n• Step 3: 210 ÷ 150 = 21/15 = 1.4 (cut both by 10).\n• Step 4: 1.4 + 15 = 16.4.\nWhy the other options are wrong:\n• 1.4: this is the middle answer of Step 3 — forgetting the final +15 gives this.\n• 15.4: misreading 210 ÷ 150 as 0.4 (decimal point mistake), 15 + 0.4 = 15.4.\n• 17.4: a wrong fraction multiplication (e.g. taking 7/8 of 240 as 230) makes about 2.4 after division, then +15 = 17.4 — the mistake of not cancelling fractions."
              },
              {
                "q": "What will be the value of 45 ÷ [9 + {12 - (8 - 6 - 1̄)}] × 2?",
                "options": [
                  "5",
                  "2.5",
                  "10",
                  "4"
                ],
                "ans": "5",
                "exp": "Correct answer: 5.\n• Step 1 (Bar): 6 - 1̄ = 5.\n• Step 2 (Small Bracket): (8 - 5) = 3.\n• Step 3 (Middle Bracket): {12 - 3} = 9.\n• Step 4 (Big Bracket): [9 + 9] = 18.\n• Step 5 (÷× left-right): 45 ÷ 18 = 2.5, then 2.5 × 2 = 5.\nWhy the other options are wrong:\n• 2.5: this is the middle answer of Step 5 — forgetting the final × 2 gives 2.5.\n• 10: taking the bracket as [9] itself (skipping the inner brackets), 45 ÷ 9 = 5 × 2 = 10.\n• 4: taking 45 ÷ 18 as 2 instead of 2.5 (cutting the decimal), 2 × 2 = 4."
              },
              {
                "q": "What will be the unit digit of the product 3²⁰ × 2¹⁵ together?",
                "options": [
                  "8",
                  "2",
                  "6",
                  "4"
                ],
                "ans": "8",
                "exp": "Correct answer: 8.\n• Step 1: unit digit of 3²⁰ — cycle of 3 is 3, 9, 7, 1; 20 ÷ 4 remainder 0, meaning the 4th digit = 1.\n• Step 2: unit digit of 2¹⁵ — cycle of 2 is 2, 4, 8, 6; 15 ÷ 4 remainder 3, meaning the 3rd digit = 8.\n• Step 3: product of both units: 1 × 8 = 8, so the unit digit of the whole product = 8.\nWhy the other options are wrong:\n• 2: taking the unit of 3²⁰ wrongly as 9 (reading 9 on an even exponent), 9 × 8 = 72, unit 2 comes.\n• 6: taking the unit of 2¹⁵ wrongly as 6 (the remainder-0 4th digit, while remainder is 3), 1 × 6 = 6 comes.\n• 4: this comes from taking one wrong position in both cycles — take exponent mod 4 carefully."
              },
              {
                "q": "What will be the value of {(144 ÷ 12 of 2) × 15} - [24 ÷ 8 × 3]?",
                "options": [
                  "81",
                  "90",
                  "89",
                  "99"
                ],
                "ans": "81",
                "exp": "Correct answer: 81.\n• Step 1 (Of): 12 of 2 = 24.\n• Step 2 (Divide): 144 ÷ 24 = 6.\n• Step 3 (Multiply): 6 × 15 = 90.\n• Step 4 (Second part, left-right): 24 ÷ 8 = 3, then 3 × 3 = 9.\n• Step 5 (Subtract): 90 - 9 = 81.\nWhy the other options are wrong:\n• 90: this is the middle answer of Step 3 — forgetting to subtract the second part [24 ÷ 8 × 3] gives 90.\n• 99: misreading the middle minus as plus, 90 + 9 = 99.\n• 89: reading the second part as 24 ÷ (8 × 3) = 1 (forgetting the left-to-right ÷× rule), 90 - 1 = 89."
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