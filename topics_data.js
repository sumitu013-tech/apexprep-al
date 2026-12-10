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
  }
];