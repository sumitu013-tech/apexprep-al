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
    maxTier: 3, // Basic + Medium + Advance (SSC Mains)
    tagline: "Tier-1 & Tier-2 Complete Syllabus (4 Subjects)"
  },
  "RRB NTPC / Group D": {
    allowedSubjects: ["Maths", "Reasoning", "GK"],
    maxTier: 2, // Basic + Medium (Railway Level)
    tagline: "Railway CBT-1 & CBT-2 Syllabus (No English/Hindi)"
  },
  "Banking (IBPS / SBI)": {
    allowedSubjects: ["Maths", "Reasoning", "English"],
    maxTier: 3, // High Speed Quant, Puzzles & English
    tagline: "Prelims + Mains Quant, Reasoning & English"
  },
  "State Police / SSC GD": {
    allowedSubjects: ["Maths", "Reasoning", "Hindi", "GK"],
    maxTier: 2, // Basic + Medium + Hindi Vyakaran
    tagline: "Constable / GD Syllabus with Samanya Hindi"
  },
  "Foundation (School / Beginner)": {
    allowedSubjects: ["Maths", "Reasoning", "English", "Hindi", "GK"],
    maxTier: 2, // Zero to Medium Foundation
    tagline: "All-Round Zero-Level Foundation (5 Subjects)"
  }
};

const TOPICS_DATA = [
  // ================= MATHS =================
  {
    id: "MATH_01",
    subject: "Maths",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: {
        title: "Topic #1: BODMAS & Bracket Opening Order",
        tiers: [
          {
            tierName: "Tier 1: Basic Level (Zero Foundation)",
            lesson: {
              concept: "Jab ek hi sawal mein +, -, ×, ÷ ek saath aayein, toh left se right nahi chalte. Sahi order hai: D (Divide ÷) → M (Multiply ×) → A (Add +) → S (Subtract -).",
              solvedExample: "Sawal: 18 + 12 ÷ 4 × 2\n\n• Step 1 (Divide kaise aur kyun): Sabse pehle '12 ÷ 4' = 3 kiya kyunki BODMAS mein Divide ki taaqat Multiply aur Add se zyada hoti hai.\n• Step 2 (Multiply kaise aur kyun): Fir '3 × 2' = 6 kiya kyunki Multiply, Add se pehle aata hai.\n• Step 3 (Add): Aakhir mein 18 + 6 = 24.",
              trap: "Kabhi bhi Divide se pehle Add (+) mat karna!"
            },
            practice: [
              { q: "10 + 6 × 3 ka sahi maan kya hoga?", options: ["28", "48", "19", "36"], ans: "28", exp: "• Kaise hua: Pehle 6 × 3 = 18, fir 10 + 18 = 28.\n• Kyun hua: Multiply (×) hamesha Add (+) se pehle hota hai." },
              { q: "24 ÷ 6 + 5 × 2 ka maan nikalein:", options: ["14", "18", "4", "11"], ans: "14", exp: "• Step 1: 24 ÷ 6 = 4.\n• Step 2: 5 × 2 = 10.\n• Step 3: 4 + 10 = 14." },
              { q: "30 - 15 ÷ 3 × 2 ka maan kya hoga?", options: ["20", "10", "25", "15"], ans: "20", exp: "• Step 1: 15 ÷ 3 = 5.\n• Step 2: 5 × 2 = 10.\n• Step 3: 30 - 10 = 20." }
            ]
          },
          {
            tierName: "Tier 2: Medium Level ('Of' & Nested Brackets)",
            lesson: {
              concept: "B (Brackets): Pehle ( ), fir { }, fir [ ].\nO ('Of' yaani 'का'): 'Of' ka matlab multiply hi hai, par yeh Divide (÷) se bhi PEHLE solve hota hai.",
              solvedExample: "Sawal: 36 ÷ 6 of 3 + [15 - (8 - 3)]\n\n• Step 1 (Bracket kaise aur kyun): Pehle (8 - 3) = 5 khola → [15 - 5] = 10.\n• Step 2 ('Of' kaise aur kyun): Pehle '6 of 3' = 18 kiya kyunki 'Of' Divide se pehle aata hai.\n• Step 3 (Divide & Add): 36 ÷ 18 = 2 → 2 + 10 = 12.",
              trap: "36 ÷ 6 of 3 mein pehle 36 ÷ 6 = 6 mat karna!"
            },
            practice: [
              { q: "24 ÷ 4 of 2 + 7 ka maan kya hoga?", options: ["10", "19", "13", "8"], ans: "10", exp: "• Step 1: 4 of 2 = 8.\n• Step 2: 24 ÷ 8 = 3.\n• Step 3: 3 + 7 = 10." },
              { q: "40 - [20 - {12 - (6 - 2)}] ka maan nikalein:", options: ["28", "12", "32", "24"], ans: "28", exp: "• (6-2)=4 → {12-4}=8 → [20-8]=12 → 40 - 12 = 28." },
              { q: "48 ÷ 8 × 3 + 12 ÷ 3 of 2 ka maan kya hai?", options: ["20", "26", "4", "14"], ans: "20", exp: "• 48÷8×3 = 18 aur 12÷6 = 2. Total = 20." }
            ]
          },
          {
            tierName: "Tier 3: Advance Level (Vinculum Bar & Mains)",
            lesson: {
              concept: "Numbers ke upar lagi seedhi line (Vinculum / Bar, jaise 8 - 3̄) chhote bracket se bhi pehle solve hoti hai.",
              solvedExample: "Sawal: 25 - [16 - {14 - (18 - 8 - 3̄)}]\n\n• Step 1 (Bar): 8 - 3 = 5 (bahar ka minus andar nahi jata).\n• Step 2: (18 - 5) = 13 → {14 - 13} = 1 → [16 - 1] = 15.\n• Step 3: 25 - 15 = 10.",
              trap: "18 - 8 - 3̄ mein '-8 - 3 = -11' mat karna!"
            },
            practice: [
              { q: "20 - [15 - {10 - (8 - 5 - 2̄)}] ka maan kya hoga?", options: ["10", "14", "6", "12"], ans: "10", exp: "• Bar: 5-2=3 → (8-3)=5 → {10-5}=5 → [15-5]=10 → 20 - 10 = 10." },
              { q: "56 ÷ [12 + {18 - (15 - 9 - 4̄)}] ka maan kya hai?", options: ["2.8", "4", "2", "3.5"], ans: "2.8", exp: "• Bar: 9-4=5 → (15-5)=10 → {18-10}=8 → [12+8]=20 → 56 ÷ 20 = 2.8." },
              { q: "100 - [60 - {30 - (20 - 10 - 5̄)}] ka maan nikalein:", options: ["55", "45", "65", "35"], ans: "55", exp: "• Bar: 10-5=5 → (20-5)=15 → {30-15}=15 → [60-15]=45 → 100 - 45 = 55." }
            ]
          }
        ]
      },
      hindi: {
        title: "टॉपिक #1: BODMAS और कोष्ठक खोलने का क्रम",
        tiers: [
          {
            tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)",
            lesson: {
              concept: "सही क्रम है: D (भाग ÷) → M (गुणा ×) → A (जोड़ +) → S (घटाव -)।",
              solvedExample: "प्रश्न: 18 + 12 ÷ 4 × 2\n• चरण 1: 12 ÷ 4 = 3 (भाग पहले)\n• चरण 2: 3 × 2 = 6 (गुणा फिर)\n• चरण 3: 18 + 6 = 24",
              trap: "भाग से पहले जोड़ (+) न करें!"
            },
            practice: [
              { q: "10 + 6 × 3 का मान क्या होगा?", options: ["28", "48", "19", "36"], ans: "28", exp: "पहले 6 × 3 = 18, फिर 10 + 18 = 28।" },
              { q: "24 ÷ 6 + 5 × 2 का मान निकालें:", options: ["14", "18", "4", "11"], ans: "14", exp: "4 + 10 = 14।" },
              { q: "30 - 15 ÷ 3 × 2 का मान क्या होगा?", options: ["20", "10", "25", "15"], ans: "20", exp: "30 - 10 = 20।" }
            ]
          },
          {
            tierName: "स्तर 2: मीडियम लेवल ('का' और कोष्ठक)",
            lesson: {
              concept: "'का (Of)' भाग (÷) से पहले हल होता है। कोष्ठक: ( ) → { } → [ ]।",
              solvedExample: "प्रश्न: 36 ÷ 6 का 3 + [15 - (8 - 3)]\n• चरण 1: (8 - 3) = 5 → [15 - 5] = 10\n• चरण 2: 6 का 3 = 18 → 36 ÷ 18 = 2\n• चरण 3: 2 + 10 = 12",
              trap: "पहले 'का' हल करें, भाग नहीं!"
            },
            practice: [
              { q: "24 ÷ 4 का 2 + 7 का मान क्या होगा?", options: ["10", "19", "13", "8"], ans: "10", exp: "24 ÷ 8 + 7 = 10।" },
              { q: "40 - [20 - {12 - (6 - 2)}] का मान:", options: ["28", "12", "32", "24"], ans: "28", exp: "40 - 12 = 28।" },
              { q: "48 ÷ 8 × 3 + 12 ÷ 3 का 2:", options: ["20", "26", "4", "14"], ans: "20", exp: "18 + 2 = 20।" }
            ]
          },
          {
            tierName: "स्तर 3: एडवांस लेवल (रेखा कोष्ठक)",
            lesson: {
              concept: "रेखा कोष्ठक (Vinculum Bar) छोटे कोष्ठक से भी पहले हल होता है।",
              solvedExample: "प्रश्न: 25 - [16 - {14 - (18 - 8 - 3̄)}] = 10",
              trap: "रेखा के बाहर का माइनस अंदर नहीं जाता।"
            },
            practice: [
              { q: "20 - [15 - {10 - (8 - 5 - 2̄)}] का मान:", options: ["10", "14", "6", "12"], ans: "10", exp: "20 - 10 = 10।" },
              { q: "56 ÷ [12 + {18 - (15 - 9 - 4̄)}] का मान:", options: ["2.8", "4", "2", "3.5"], ans: "2.8", exp: "56 ÷ 20 = 2.8।" },
              { q: "100 - [60 - {30 - (20 - 10 - 5̄)}]:", options: ["55", "45", "65", "35"], ans: "55", exp: "100 - 45 = 55।" }
            ]
          }
        ]
      },
      english: {
        title: "Topic #1: BODMAS & Bracket Opening Order",
        tiers: [
          {
            tierName: "Tier 1: Basic Level (Zero Foundation)",
            lesson: {
              concept: "Follow operator precedence: D (Divide ÷) → M (Multiply ×) → A (Add +) → S (Subtract -).",
              solvedExample: "Problem: 18 + 12 ÷ 4 × 2\n• Step 1: 12 ÷ 4 = 3\n• Step 2: 3 × 2 = 6\n• Step 3: 18 + 6 = 24",
              trap: "Never add before dividing!"
            },
            practice: [
              { q: "Evaluate: 10 + 6 × 3", options: ["28", "48", "19", "36"], ans: "28", exp: "6 × 3 = 18, then 10 + 18 = 28." },
              { q: "Evaluate: 24 ÷ 6 + 5 × 2", options: ["14", "18", "4", "11"], ans: "14", exp: "4 + 10 = 14." },
              { q: "Simplify: 30 - 15 ÷ 3 × 2", options: ["20", "10", "25", "15"], ans: "20", exp: "30 - 10 = 20." }
            ]
          },
          {
            tierName: "Tier 2: Medium Level ('Of' & Brackets)",
            lesson: {
              concept: "'Of' binds tighter than Division (÷). Brackets open: ( ) → { } → [ ].",
              solvedExample: "Problem: 36 ÷ 6 of 3 + [15 - (8 - 3)] = 12",
              trap: "Always solve 'Of' before Division!"
            },
            practice: [
              { q: "Evaluate: 24 ÷ 4 of 2 + 7", options: ["10", "19", "13", "8"], ans: "10", exp: "24 ÷ 8 + 7 = 10." },
              { q: "Simplify: 40 - [20 - {12 - (6 - 2)}]", options: ["28", "12", "32", "24"], ans: "28", exp: "40 - 12 = 28." },
              { q: "Evaluate: 48 ÷ 8 × 3 + 12 ÷ 3 of 2", options: ["20", "26", "4", "14"], ans: "20", exp: "18 + 2 = 20." }
            ]
          },
          {
            tierName: "Tier 3: Advance Level (Vinculum Bar)",
            lesson: {
              concept: "Vinculum (Bar) overrides parentheses and is solved first.",
              solvedExample: "Problem: 25 - [16 - {14 - (18 - 8 - 3̄)}] = 10",
              trap: "Minus sign outside the bar does not apply inside."
            },
            practice: [
              { q: "Simplify: 20 - [15 - {10 - (8 - 5 - 2̄)}]", options: ["10", "14", "6", "12"], ans: "10", exp: "20 - 10 = 10." },
              { q: "Evaluate: 56 ÷ [12 + {18 - (15 - 9 - 4̄)}]", options: ["2.8", "4", "2", "3.5"], ans: "2.8", exp: "56 ÷ 20 = 2.8." },
              { q: "Evaluate: 100 - [60 - {30 - (20 - 10 - 5̄)}]", options: ["55", "45", "65", "35"], ans: "55", exp: "100 - 45 = 55." }
            ]
          }
        ]
      }
    }
  },

  // ================= HINDI (ONLY FOR STATE POLICE / GD / FOUNDATION) =================
  {
    id: "HIN_01",
    subject: "Hindi",
    exams: ["State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: {
        title: "Topic #1: Matraon Ki Galti ('कि' vs 'की' aur 'में' vs 'मैं')",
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
        title: "टॉपिक #1: मात्राओं की अशुद्धि ('कि' बनाम 'की' और 'में' बनाम 'मैं')",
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
        title: "Topic #1: Hindi Matra Precision ('कि' vs 'की' & 'में' vs 'मैं')",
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

  // ================= GK (NOT FOR BANKING QUANT/REASONING TRACK) =================
  {
    id: "GK_01",
    subject: "GK",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: {
        title: "Topic #1: Indus Valley Civilization (Sites & Rivers)",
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
        title: "टॉपिक #1: सिंधु घाटी सभ्यता (स्थल और नदियाँ)",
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
        title: "Topic #1: Indus Valley Civilization (Sites & Rivers)",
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
  // ================= MATHS TOPIC #2: SQUARES =================
  {
    id: "MATH_02",
    subject: "Maths",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #2: Squares (-5)² vs -5², Zero Doubling & Decimal Shrinking", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Square ka matlab number ko khud se multiply karna hai:\n• (-5)² = (-5)×(-5)=25.\n• -5² = -(5×5)=-25.\n• 0²=0 (Zero Doubling).\n• Decimal shrinking: 0.5²=0.25.", solvedExample: "Sawal: (-5)² vs -5²\n\n• Step 1 (Kaise): (-5)² = 25.\n• Step 2 (Kyun): bracket makes single number.\n• Step 3 (Kaise): -5² = -25.\n• Step 4 (Kyun): exponent applies first.", trap: "(-5)² aur -5² same nahi." }, practice: [
          { q: "(-5)² ka value?", options: ["25","-25","10","-10"], ans: "25", exp: "• Step 1: (-5)×(-5)=25." },
          { q: "-5² ka value?", options: ["-25","25","10","-10"], ans: "-25", exp: "• Step 1: 5²=25 then minus." },
          { q: "0 ka square?", options: ["0","1","2","0.5"], ans: "0", exp: "• Step 1: 0×0=0." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Traps:\n• (-a)²=a².\n• -a²=-(a²).\n• (a+b)²=a²+2ab+b².", solvedExample: "Sawal: (3-2)² vs 3²-2²\n\n• Step 1: (3-2)²=1.\n• Step 2: 3²-2²=5.\n• Step 3: missing 2ab.", trap: "(a-b)² ≠ a²-b²." }, practice: [
          { q: "(4+3)²?", options: ["49","25","16+9","12"], ans: "49", exp: "• Step 1: 7²=49." },
          { q: "(-7)²?", options: ["49","-49","14","-14"], ans: "49", exp: "• Step 1: 49." },
          { q: "0.3²?", options: ["0.09","0.9","0.6","0.03"], ans: "0.09", exp: "• Step 1: 0.09." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Identities & last digit tricks.", solvedExample: "Sawal: 99²\n\n• Step 1: 99=100-1.\n• Step 2: (100-1)²=9801.", trap: "99²=9801 not 9999." }, practice: [
          { q: "99²?", options: ["9801","9999","10000","9604"], ans: "9801", exp: "• Step 1: 9801." },
          { q: "101²?", options: ["10201","10101","10000","10200"], ans: "10201", exp: "• Step 1: 10201." },
          { q: "Last digit of 7²?", options: ["9","7","4","5"], ans: "9", exp: "• Step 1: 49." }
        ]}
      ]},
      hindi: { title: "टॉपिक #2: वर्ग (-5)² बनाम -5²", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल (शून्य आधार)", lesson: { concept: "वर्ग:\n• (-5)²=25.\n• -5²=-25.\n• 0²=0.\n• 0.5²=0.25.", solvedExample: "प्रश्न: (-5)² बनाम -5²\n\n• चरण 1: (-5)²=25.\n• चरण 2: -5²=-25.", trap: "same nahi." }, practice: [
          { q: "(-5)²?", options: ["25","-25","10","-10"], ans: "25", exp: "• चरण 1: 25." },
          { q: "-5²?", options: ["-25","25","10","-10"], ans: "-25", exp: "• चरण 1: -25." },
          { q: "0²?", options: ["0","1","2","0.5"], ans: "0", exp: "• चरण 1: 0." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)", lesson: { concept: "Traps.", solvedExample: "प्रश्न: (3-2)² vs 3²-2²\n\n• चरण 1: 1 vs 5.", trap: "cross term." }, practice: [
          { q: "(4+3)²?", options: ["49","25","16+9","12"], ans: "49", exp: "• चरण 1: 49." },
          { q: "(-7)²?", options: ["49","-49","14","-14"], ans: "49", exp: "• चरण 1: 49." },
          { q: "0.3²?", options: ["0.09","0.9","0.6","0.03"], ans: "0.09", exp: "• चरण 1: 0.09." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल (SSC CGL / Mains)", lesson: { concept: "Identities.", solvedExample: "प्रश्न: 99²\n\n• चरण 1: 9801.", trap: "9801." }, practice: [
          { q: "99²?", options: ["9801","9999","10000","9604"], ans: "9801", exp: "• चरण 1: 9801." },
          { q: "101²?", options: ["10201","10101","10000","10200"], ans: "10201", exp: "• चरण 1: 10201." },
          { q: "Last digit 7²?", options: ["9","7","4","5"], ans: "9", exp: "• चरण 1: 9." }
        ]}
      ]},
      english: { title: "Topic #2: Squares (-5)² vs -5², Zero Doubling & Decimal Shrinking", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Square means multiply by itself.\n• (-5)²=25.\n• -5²=-25.\n• 0²=0.\n• 0.5²=0.25.", solvedExample: "Problem: (-5)² vs -5²\n\n• Step 1: (-5)²=25.\n• Step 2: -5²=-25.", trap: "Not same." }, practice: [
          { q: "(-5)²?", options: ["25","-25","10","-10"], ans: "25", exp: "• Step 1: 25." },
          { q: "-5²?", options: ["-25","25","10","-10"], ans: "-25", exp: "• Step 1: -25." },
          { q: "0²?", options: ["0","1","2","0.5"], ans: "0", exp: "• Step 1: 0." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Traps.", solvedExample: "Problem: (3-2)² vs 3²-2²\n\n• Step 1: 1 vs 5.", trap: "cross term." }, practice: [
          { q: "(4+3)²?", options: ["49","25","16+9","12"], ans: "49", exp: "• Step 1: 49." },
          { q: "(-7)²?", options: ["49","-49","14","-14"], ans: "49", exp: "• Step 1: 49." },
          { q: "0.3²?", options: ["0.09","0.9","0.6","0.03"], ans: "0.09", exp: "• Step 1: 0.09." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Identities.", solvedExample: "Problem: 99²\n\n• Step 1: 9801.", trap: "9801." }, practice: [
          { q: "99²?", options: ["9801","9999","10000","9604"], ans: "9801", exp: "• Step 1: 9801." },
          { q: "101²?", options: ["10201","10101","10000","10200"], ans: "10201", exp: "• Step 1: 10201." },
          { q: "Last digit 7²?", options: ["9","7","4","5"], ans: "9", exp: "• Step 1: 9." }
        ]}
      ]}
    }
  },
  // ================= REASONING TOPIC #1: ALPHABET =================
  {
    id: "REAS_01",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)", tiers: [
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
      hindi: { title: "टॉपिक #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)", tiers: [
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
      english: { title: "Topic #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)", tiers: [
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
  // ================= REASONING TOPIC #2: DIRECTION & DISTANCE =================
  {
    id: "REAS_02",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "scratchpad",
    content: {
      hinglish: { title: "Topic #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)", tiers: [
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
      hindi: { title: "टॉपिक #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)", tiers: [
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
      english: { title: "Topic #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)", tiers: [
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
  // ================= ENGLISH TOPIC #1: SVO & HELPING VERBS =================
  {
    id: "ENG_01",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #1: Subject, Verb, Object & Singular vs Plural Helping Verbs (Neither-Nor / Either-Or)", tiers: [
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
      hindi: { title: "टॉपिक #1: Subject, Verb, Object & Helping Verbs (Neither-Nor / Either-Or)", tiers: [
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
      english: { title: "Topic #1: Subject, Verb, Object & Singular vs Plural Helping Verbs (Neither-Nor / Either-Or)", tiers: [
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
  // ================= ENGLISH TOPIC #2: UNCOUNTABLE NOUNS =================
  {
    id: "ENG_02",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #2: Uncountable Nouns (Luggage, Advice, Information, Furniture, Scenery) & Pluralization Rules", tiers: [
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
      hindi: { title: "टॉपिक #2: Uncountable Nouns & Pluralization Rules", tiers: [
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
      english: { title: "Topic #2: Uncountable Nouns (Luggage, Advice, Information, Furniture, Scenery) & Pluralization Rules", tiers: [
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
  // ================= HINDI TOPIC #2: SHUDDH-ASHUDDH =================
  {
    id: "HIN_02",
    subject: "Hindi",
    exams: ["State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #2: Shuddh-Ashuddh Vartani (Ujjwal, Kaviyitri, Aashirwad, Sannyasi, Poojaniya)", tiers: [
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
      hindi: { title: "टॉपिक #2: शुद्ध-अशुद्ध वर्तनी (उज्ज्वल, कवयित्री, आशीर्वाद, संन्यासी, पूजनीय)", tiers: [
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
      english: { title: "Topic #2: Shuddh-Ashuddh Vartani (Ujjwal, Kaviyitri, Aashirwad, Sannyasi, Poojaniya)", tiers: [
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
  // ================= GK TOPIC #2: FUNDAMENTAL RIGHTS =================
  {
    id: "GK_02",
    subject: "GK",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 1,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #2: Fundamental Rights (Articles 12 to 32, Writs & 44th Amendment)", tiers: [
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
      hindi: { title: "टॉपिक #2: मौलिक अधिकार (अनुच्छेद 12 से 32, रिट और 44वां संशोधन)", tiers: [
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
      english: { title: "Topic #2: Fundamental Rights (Articles 12 to 32, Writs & 44th Amendment)", tiers: [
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
  // ================= MATHS TOPIC #3: ENDING IN 5 & BASE TRICKS =================
  {
    id: "MATH_03",
    subject: "Maths",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #3: Ending in 5 & Base 50 / Base 100 Fast Square Tricks", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Ending in 5 trick: (a5)² = a(a+1)25.\n• Base 50: (50+n)² = 2500 + 100n + n².\n• Base 100: (100-n)² = 10000 - 200n + n².", solvedExample: "Sawal: 35²?\n\n• Step 1: a=3, a(a+1)=3×4=12.\n• Step 2: 1225.", trap: "Last two digits always 25." }, practice: [
          { q: "45²?", options: ["2025","1625","2225","1825"], ans: "2025", exp: "• Step 1: 4×5=20 → 2025." },
          { q: "50+3 squared?", options: ["2809","2709","2609","2909"], ans: "2809", exp: "• Step 1: 2500+300+9=2809." },
          { q: "98²?", options: ["9604","9404","9804","9204"], ans: "9604", exp: "• Step 1: 10000-400+4=9604." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Apply base tricks to 2-digit squares.", solvedExample: "Sawal: 75²?\n\n• Step 1: 7×8=56.\n• Step 2: 5625.", trap: "Don't multiply fully." }, practice: [
          { q: "65²?", options: ["4225","3625","4825","4025"], ans: "4225", exp: "• Step 1: 6×7=42 → 4225." },
          { q: "50-4 squared?", options: ["2116","2016","2216","1916"], ans: "2116", exp: "• Step 1: 2500-400+16=2116." },
          { q: "97²?", options: ["9409","9209","9609","9009"], ans: "9409", exp: "• Step 1: 10000-600+9=9409." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Combine base tricks for speed.", solvedExample: "Sawal: 96²?\n\n• Step 1: 100-4.\n• Step 2: 10000-800+16=9216.", trap: "Sign check." }, practice: [
          { q: "95²?", options: ["9025","8925","9125","8825"], ans: "9025", exp: "• Step 1: 9×10=90 → 9025." },
          { q: "85²?", options: ["7225","6825","7625","7025"], ans: "7225", exp: "• Step 1: 8×9=72 → 7225." },
          { q: "52²?", options: ["2704","2604","2804","2504"], ans: "2704", exp: "• Step 1: 2500+400+4=2904? Wait 2500+200+4=2704." }
        ]}
      ]},
      hindi: { title: "टॉपिक #3: Ending in 5 & Base 50 / Base 100 Fast Square Tricks", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "Ending in 5: (a5)²=a(a+1)25.\n• Base 50: (50+n)²=2500+100n+n².\n• Base 100: (100-n)²=10000-200n+n².", solvedExample: "प्रश्न: 35²?\n\n• चरण 1: 3×4=12.\n• चरण 2: 1225.", trap: "Last two digits 25." }, practice: [
          { q: "45²?", options: ["2025","1625","2225","1825"], ans: "2025", exp: "• चरण 1: 2025." },
          { q: "50+3 squared?", options: ["2809","2709","2609","2909"], ans: "2809", exp: "• चरण 1: 2809." },
          { q: "98²?", options: ["9604","9404","9804","9204"], ans: "9604", exp: "• चरण 1: 9604." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "Apply base tricks.", solvedExample: "प्रश्न: 75²?\n\n• चरण 1: 7×8=56.\n• चरण 2: 5625.", trap: "Don't multiply fully." }, practice: [
          { q: "65²?", options: ["4225","3625","4825","4025"], ans: "4225", exp: "• चरण 1: 4225." },
          { q: "50-4 squared?", options: ["2116","2016","2216","1916"], ans: "2116", exp: "• चरण 1: 2116." },
          { q: "97²?", options: ["9409","9209","9609","9009"], ans: "9409", exp: "• चरण 1: 9409." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Combine tricks.", solvedExample: "प्रश्न: 96²?\n\n• चरण 1: 9216.", trap: "Sign check." }, practice: [
          { q: "95²?", options: ["9025","8925","9125","8825"], ans: "9025", exp: "• चरण 1: 9025." },
          { q: "85²?", options: ["7225","6825","7625","7025"], ans: "7225", exp: "• चरण 1: 7225." },
          { q: "52²?", options: ["2704","2604","2804","2504"], ans: "2704", exp: "• चरण 1: 2704." }
        ]}
      ]},
      english: { title: "Topic #3: Ending in 5 & Base 50 / Base 100 Fast Square Tricks", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Ending in 5: (a5)²=a(a+1)25.\n• Base 50: (50+n)²=2500+100n+n².\n• Base 100: (100-n)²=10000-200n+n².", solvedExample: "Problem: 35²?\n\n• Step 1: 3×4=12 → 1225.", trap: "Last two digits 25." }, practice: [
          { q: "45²?", options: ["2025","1625","2225","1825"], ans: "2025", exp: "• Step 1: 2025." },
          { q: "50+3 squared?", options: ["2809","2709","2609","2909"], ans: "2809", exp: "• Step 1: 2809." },
          { q: "98²?", options: ["9604","9404","9804","9204"], ans: "9604", exp: "• Step 1: 9604." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Apply base tricks.", solvedExample: "Problem: 75²?\n\n• Step 1: 7×8=56 → 5625.", trap: "Don't multiply fully." }, practice: [
          { q: "65²?", options: ["4225","3625","4825","4025"], ans: "4225", exp: "• Step 1: 4225." },
          { q: "50-4 squared?", options: ["2116","2016","2216","1916"], ans: "2116", exp: "• Step 1: 2116." },
          { q: "97²?", options: ["9409","9209","9609","9009"], ans: "9409", exp: "• Step 1: 9409." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Combine tricks.", solvedExample: "Problem: 96²?\n\n• Step 1: 9216.", trap: "Sign check." }, practice: [
          { q: "95²?", options: ["9025","8925","9125","8825"], ans: "9025", exp: "• Step 1: 9025." },
          { q: "85²?", options: ["7225","6825","7625","7025"], ans: "7225", exp: "• Step 1: 7225." },
          { q: "52²?", options: ["2704","2604","2804","2504"], ans: "2704", exp: "• Step 1: 2704." }
        ]}
      ]}
    }
  },
  // ================= MATHS TOPIC #4: PERCENTAGE =================
  {
    id: "MATH_04",
    subject: "Maths",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #4: Percentage to Fraction Conversion (1/2 to 1/15) & Unit Method", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Percentage = per hundred.\n• 50% = 1/2, 25% = 1/4, 20% = 1/5, 10% = 1/10, 5% = 1/20.\n• Unit method: 1% = value/100.", solvedExample: "Sawal: 20% of 500?\n\n• Step 1: 20% = 1/5.\n• Step 2: 500/5 = 100.", trap: "Percent to fraction confuse." }, practice: [
          { q: "25% of 200?", options: ["50","25","100","75"], ans: "50", exp: "• Step 1: 200/4=50." },
          { q: "10% of 450?", options: ["45","4.5","450","4.5"], ans: "45", exp: "• Step 1: 450/10=45." },
          { q: "50% of 80?", options: ["40","80","20","160"], ans: "40", exp: "• Step 1: 80/2=40." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Percentage increase/decrease.\n• New = old × (1 ± %/100).", solvedExample: "Sawal: 200 increased by 10%?\n\n• Step 1: 200 × 1.1 = 220.", trap: "Increase vs decrease." }, practice: [
          { q: "300 decreased by 20%?", options: ["240","260","280","220"], ans: "240", exp: "• Step 1: 300×0.8=240." },
          { q: "10% of 10% of 1000?", options: ["10","1","100","0.1"], ans: "10", exp: "• Step 1: 1000×0.1=100; 100×0.1=10." },
          { q: "What % is 25 of 200?", options: ["12.5%","25%","50%","10%"], ans: "12.5%", exp: "• Step 1: 25/200×100=12.5%." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Successive percentage changes.", solvedExample: "Sawal: 20% increase then 20% decrease on 100?\n\n• Step 1: 100→120→96.", trap: "Not back to original." }, practice: [
          { q: "Net change after +20% then -20%?", options: ["-4%","0%","+4%","-2%"], ans: "-4%", exp: "• Step 1: 1.2×0.8=0.96 → -4%." },
          { q: "If price increased by 25%, new price 125, old?", options: ["100","90","80","110"], ans: "100", exp: "• Step 1: 125/1.25=100." },
          { q: "20% of 50% of 200?", options: ["20","10","40","5"], ans: "20", exp: "• Step 1: 200×0.5=100; 100×0.2=20." }
        ]}
      ]},
      hindi: { title: "टॉपिक #4: Percentage to Fraction Conversion & Unit Method", tiers: [
        { tierName: "स्तर 1: बेसिक लेवल", lesson: { concept: "Percentage = प्रति सौ.\n• 50%=1/2, 25%=1/4, 20%=1/5, 10%=1/10, 5%=1/20.\n• Unit method: 1% = value/100.", solvedExample: "प्रश्न: 20% of 500?\n\n• चरण 1: 20%=1/5.\n• चरण 2: 500/5=100.", trap: "Percent to fraction confuse." }, practice: [
          { q: "25% of 200?", options: ["50","25","100","75"], ans: "50", exp: "• चरण 1: 200/4=50." },
          { q: "10% of 450?", options: ["45","4.5","450","4.5"], ans: "45", exp: "• चरण 1: 450/10=45." },
          { q: "50% of 80?", options: ["40","80","20","160"], ans: "40", exp: "• चरण 1: 80/2=40." }
        ]},
        { tierName: "स्तर 2: मीडियम लेवल", lesson: { concept: "Percentage increase/decrease.", solvedExample: "प्रश्न: 200 increased by 10%?\n\n• चरण 1: 200×1.1=220.", trap: "Increase vs decrease." }, practice: [
          { q: "300 decreased by 20%?", options: ["240","260","280","220"], ans: "240", exp: "• चरण 1: 300×0.8=240." },
          { q: "10% of 10% of 1000?", options: ["10","1","100","0.1"], ans: "10", exp: "• चरण 1: 10." },
          { q: "What % is 25 of 200?", options: ["12.5%","25%","50%","10%"], ans: "12.5%", exp: "• चरण 1: 12.5%." }
        ]},
        { tierName: "स्तर 3: एडवांस लेवल", lesson: { concept: "Successive percentage changes.", solvedExample: "प्रश्न: 20% increase then 20% decrease on 100?\n\n• चरण 1: 100→120→96.", trap: "Not back to original." }, practice: [
          { q: "Net change after +20% then -20%?", options: ["-4%","0%","+4%","-2%"], ans: "-4%", exp: "• चरण 1: -4%." },
          { q: "If price increased by 25%, new price 125, old?", options: ["100","90","80","110"], ans: "100", exp: "• चरण 1: 100." },
          { q: "20% of 50% of 200?", options: ["20","10","40","5"], ans: "20", exp: "• चरण 1: 20." }
        ]}
      ]},
      english: { title: "Topic #4: Percentage to Fraction Conversion (1/2 to 1/15) & Unit Method", tiers: [
        { tierName: "Tier 1: Basic Level (Zero Foundation)", lesson: { concept: "Percentage = per hundred.\n• 50%=1/2, 25%=1/4, 20%=1/5, 10%=1/10, 5%=1/20.\n• Unit method.", solvedExample: "Problem: 20% of 500?\n\n• Step 1: 20%=1/5.\n• Step 2: 500/5=100.", trap: "Percent to fraction confuse." }, practice: [
          { q: "25% of 200?", options: ["50","25","100","75"], ans: "50", exp: "• Step 1: 50." },
          { q: "10% of 450?", options: ["45","4.5","450","4.5"], ans: "45", exp: "• Step 1: 45." },
          { q: "50% of 80?", options: ["40","80","20","160"], ans: "40", exp: "• Step 1: 40." }
        ]},
        { tierName: "Tier 2: Medium Level (Exam Application)", lesson: { concept: "Percentage increase/decrease.", solvedExample: "Problem: 200 increased by 10%?\n\n• Step 1: 200×1.1=220.", trap: "Increase vs decrease." }, practice: [
          { q: "300 decreased by 20%?", options: ["240","260","280","220"], ans: "240", exp: "• Step 1: 240." },
          { q: "10% of 10% of 1000?", options: ["10","1","100","0.1"], ans: "10", exp: "• Step 1: 10." },
          { q: "What % is 25 of 200?", options: ["12.5%","25%","50%","10%"], ans: "12.5%", exp: "• Step 1: 12.5%." }
        ]},
        { tierName: "Tier 3: Advance Level (SSC CGL / Mains)", lesson: { concept: "Successive percentage changes.", solvedExample: "Problem: 20% increase then 20% decrease on 100?\n\n• Step 1: 100→120→96.", trap: "Not back to original." }, practice: [
          { q: "Net change after +20% then -20%?", options: ["-4%","0%","+4%","-2%"], ans: "-4%", exp: "• Step 1: -4%." },
          { q: "If price increased by 25%, new price 125, old?", options: ["100","90","80","110"], ans: "100", exp: "• Step 1: 100." },
          { q: "20% of 50% of 200?", options: ["20","10","40","5"], ans: "20", exp: "• Step 1: 20." }
        ]}
      ]}
    }
  },
  // ================= REASONING TOPIC #3: NUMBER SERIES =================
  {
    id: "REAS_03",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #3: Number Series (Prime, Square/Cube Difference & Alternate Series)", tiers: [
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
      hindi: { title: "टॉपिक #3: Number Series (Prime, Square/Cube Difference & Alternate Series)", tiers: [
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
      english: { title: "Topic #3: Number Series (Prime, Square/Cube Difference & Alternate Series)", tiers: [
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
  // ================= REASONING TOPIC #4: BLOOD RELATIONS =================
  {
    id: "REAS_04",
    subject: "Reasoning",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "Banking (IBPS / SBI)", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)", tiers: [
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
      hindi: { title: "टॉपिक #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)", tiers: [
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
      english: { title: "Topic #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)", tiers: [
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
  // ================= ENGLISH TOPIC #3: TENSES =================
  {
    id: "ENG_03",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #3: Tenses Core Rules (Present Perfect vs Simple Past with Yesterday/Ago/Since/For)", tiers: [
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
      hindi: { title: "टॉपिक #3: Tenses Core Rules (Present Perfect vs Simple Past)", tiers: [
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
      english: { title: "Topic #3: Tenses Core Rules (Present Perfect vs Simple Past)", tiers: [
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
  // ================= ENGLISH TOPIC #4: ONE-WORD SUBSTITUTIONS =================
  {
    id: "ENG_04",
    subject: "English",
    exams: ["SSC CGL / CHSL", "Banking (IBPS / SBI)", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms", tiers: [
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
      hindi: { title: "टॉपिक #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms", tiers: [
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
      english: { title: "Topic #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms", tiers: [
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
  // ================= HINDI TOPIC #3: SANDHI =================
  {
    id: "HIN_03",
    subject: "Hindi",
    exams: ["State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #3: Sandhi (Swar Sandhi ke 5 Bhed: Dirgha, Gun, Vriddhi, Yan, Ayadi)", tiers: [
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
      hindi: { title: "टॉपिक #3: संधि (स्वर संधि के 5 भेद: दीर्घ, गुण, वृद्धि, यण, आयादि)", tiers: [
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
      english: { title: "Topic #3: Sandhi (Swar Sandhi ke 5 Bhed)", tiers: [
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
  // ================= GK TOPIC #3: SOLAR SYSTEM =================
  {
    id: "GK_03",
    subject: "GK",
    exams: ["SSC CGL / CHSL", "RRB NTPC / Group D", "State Police / SSC GD", "Foundation (School / Beginner)"],
    day: 2,
    visualTool: "none",
    content: {
      hinglish: { title: "Topic #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes", tiers: [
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
      hindi: { title: "टॉपिक #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes", tiers: [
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
      english: { title: "Topic #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes", tiers: [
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
  }
];