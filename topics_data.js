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
  }
];