const SUBJECTS = [
  {
    "id": "Maths"
  },
  {
    "id": "Reasoning"
  },
  {
    "id": "English"
  },
  {
    "id": "Hindi"
  },
  {
    "id": "GK"
  }
];

const EXAM_CONFIG = {
  "SSC CGL / CHSL": {
    "allowedSubjects": [
      "Maths",
      "Reasoning",
      "English",
      "GK"
    ],
    "maxTier": 4,
    "tagline": "Tier-1 & Tier-2 Complete Syllabus (4 Subjects)"
  },
  "RRB NTPC / Group D": {
    "allowedSubjects": [
      "Maths",
      "Reasoning",
      "GK"
    ],
    "maxTier": 4,
    "tagline": "Railway CBT-1 & CBT-2 Syllabus (No English/Hindi)"
  },
  "Banking (IBPS / SBI)": {
    "allowedSubjects": [
      "Maths",
      "Reasoning",
      "English"
    ],
    "maxTier": 4,
    "tagline": "Prelims + Mains Quant, Reasoning & English"
  },
  "State Police / SSC GD": {
    "allowedSubjects": [
      "Maths",
      "Reasoning",
      "Hindi",
      "GK"
    ],
    "maxTier": 4,
    "tagline": "Constable / GD Syllabus with Samanya Hindi"
  },
  "Foundation (School / Beginner)": {
    "allowedSubjects": [
      "Maths",
      "Reasoning",
      "English",
      "Hindi",
      "GK"
    ],
    "maxTier": 4,
    "tagline": "All-Round Zero-Level Foundation (5 Subjects)"
  }
};

const TOPICS_DATA = [
  
  {
    "id": "HIN_01",
    "subject": "Hindi",
    "exams": [
      "State Police / SSC GD",
      "Foundation (School / Beginner)"
    ],
    "day": 1,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #1: Matraon Ki Galti ('कि' vs 'की' aur 'में' vs 'मैं')",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Matra Pehchan)",
            "lesson": {
              "concept": "• 'कि' (Chhoti i): Do vakyon ko jodne ke liye (Usne kaha कि kal chhutti hai).\n• 'की' (Badi ee): Sambandh batane ke liye (Ram की kitab).\n• 'में' = In (Ghar में) | 'मैं' = I (मैं padhta hoon).",
              "solvedExample": "Sawal: 'अध्यापक ने बताया _____ कल परीक्षा होगी।'\n• Kaise aur Kyun: Yahan do vakya jud rahe hain, isliye chhoti 'कि' aayega.",
              "trap": "Khud ke liye 'में' (1 matra) kabhi mat likhna—hamesha 'मैं' (2 matra) likhein."
            },
            "practice": [
              {
                "q": "Sahi shabd chunein: '_____ आज स्कूल जा रहा हूँ।'",
                "options": [
                  "मैं",
                  "में",
                  "मई",
                  "मय"
                ],
                "ans": 0,
                "exp": "• Kaise & Kyun: Khud (I) ke liye 2 matra wala 'मैं' lagta hai."
              },
              {
                "q": "Sahi shabd chunein: 'यह मोहन _____ पुस्तक है।'",
                "options": [
                  "की",
                  "कि",
                  "किय",
                  "के"
                ],
                "ans": 0,
                "exp": "• Kaise & Kyun: Pustak स्त्रीलिंग (feminine) hai aur sambandh bata rahi hai, isliye badi 'की' lagega."
              },
              {
                "q": "Sahi shabd chunein: 'किताब मेज के ऊपर कमरे _____ रखी है।'",
                "options": [
                  "में",
                  "मैं",
                  "मे",
                  "मई"
                ],
                "ans": 0,
                "exp": "• Kaise & Kyun: 'In the room' (andar) ke arth mein 1 matra wala 'में' aata hai."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #1: मात्राओं की अशुद्धि ('कि' बनाम 'की' और 'में' बनाम 'मैं')",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "• 'कि': दो वाक्यों को जोड़ने के लिए (उसने कहा कि कल छुट्टी है)।\n• 'की': संबंध बताने के लिए (राम की पुस्तक)।\n• 'में' = अंदर (घर में) | 'मैं' = स्वयं (मैं पढ़ता हूँ)।",
              "solvedExample": "प्रश्न: 'अध्यापक ने बताया कि कल परीक्षा होगी।'",
              "trap": "स्वयं के लिए 'में' न लिखें।"
            },
            "practice": [
              {
                "q": "शुद्ध शब्द चुनें: '_____ आज विद्यालय जा रहा हूँ।'",
                "options": [
                  "मैं",
                  "में",
                  "मई",
                  "मय"
                ],
                "ans": 0,
                "exp": "स्वयं के लिए 'मैं' का प्रयोग होता है।"
              },
              {
                "q": "शुद्ध शब्द चुनें: 'यह सीता _____ कलम है।'",
                "options": [
                  "की",
                  "कि",
                  "के",
                  "का"
                ],
                "ans": 0,
                "exp": "संबंध कारक स्त्रीलिंग के लिए 'की' लगता है।"
              },
              {
                "q": "शुद्ध शब्द चुनें: 'बच्चे कक्षा _____ बैठे हैं।'",
                "options": [
                  "में",
                  "मैं",
                  "मे",
                  "मई"
                ],
                "ans": 0,
                "exp": "अधिकरण कारक (अंदर) के लिए 'में' लगता है।"
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #1: Hindi Matra Precision ('कि' vs 'की' & 'में' vs 'मैं')",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level",
            "lesson": {
              "concept": "• 'कि' acts as a conjunction ('that').\n• 'की' shows feminine possession ('of').\n• 'में' means 'in', while 'मैं' means 'I'.",
              "solvedExample": "Example: 'उसने कहा कि वह आएगा' (He said that he will come).",
              "trap": "Never confuse 'मैं' (I) with 'में' (in)."
            },
            "practice": [
              {
                "q": "Fill in the blank: '_____ आज बाजार जा रहा हूँ।'",
                "options": [
                  "मैं",
                  "में",
                  "मई",
                  "मय"
                ],
                "ans": 0,
                "exp": "'मैं' means 'I'."
              },
              {
                "q": "Fill in the blank: 'यह राम _____ किताब है।'",
                "options": [
                  "की",
                  "कि",
                  "के",
                  "का"
                ],
                "ans": 0,
                "exp": "'की' shows feminine possession."
              },
              {
                "q": "Fill in the blank: 'फल टोकरी _____ रखे हैं।'",
                "options": [
                  "में",
                  "मैं",
                  "मे",
                  "मई"
                ],
                "ans": 0,
                "exp": "'में' means 'inside/in'."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "GK_01",
    "subject": "GK",
    "exams": [
      "SSC CGL / CHSL",
      "RRB NTPC / Group D",
      "State Police / SSC GD",
      "Foundation (School / Beginner)"
    ],
    "day": 1,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #1: Indus Valley Civilization (Sites & Rivers)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Major Sites & Rivers)",
            "lesson": {
              "concept": "• Harappa (1921): Khoj Dayaram Sahni ne Ravi nadi ke kinare ki.\n• Mohenjo-daro (1922): Khoj R.D. Banerji ne Indus (Sindhu) nadi ke kinare ki.\n• Lothal (Gujarat): Dockyard (Bandargah) — Bhogava nadi.",
              "solvedExample": "Sawal: Harappa kis nadi ke kinare tha?\n• Kaise aur Kyun: Harappa 'Ravi' nadi par tha (Sindhu par nahi—Sindhu par Mohenjo-daro tha).",
              "trap": "Harappa ko Indus nadi par mat tick karna!"
            },
            "practice": [
              {
                "q": "1921 mein Harappa ki khoj kisne ki thi?",
                "options": [
                  "Dayaram Sahni",
                  "R.D. Banerji",
                  "John Marshall",
                  "S.R. Rao"
                ],
                "ans": 0,
                "exp": "• Dayaram Sahni ne 1921 mein Ravi nadi ke kinare Harappa khoja."
              },
              {
                "q": "Sindhu Ghati ka bandargah 'Lothal' kis rajya mein hai?",
                "options": [
                  "Gujarat",
                  "Rajasthan",
                  "Haryana",
                  "Punjab"
                ],
                "ans": 0,
                "exp": "• Lothal Gujarat mein Bhogava nadi par sthit Dockyard tha."
              },
              {
                "q": "Vishal Snanagar (Great Bath) kahan mila tha?",
                "options": [
                  "Mohenjo-daro",
                  "Harappa",
                  "Lothal",
                  "Kalibangan"
                ],
                "ans": 0,
                "exp": "• Great Bath Mohenjo-daro se mila hai."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #1: सिंधु घाटी सभ्यता (स्थल और नदियाँ)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "• हड़प्पा (1921): दयाराम साहनी, रावी नदी।\n• मोहनजोदड़ो (1922): आर.डी. बनर्जी, सिंधु नदी।\n• लोथल (गुजरात): बंदरगाह (Dockyard), भोगवा नदी।",
              "solvedExample": "प्रश्न: हड़प्पा रावी नदी के तट पर स्थित था।",
              "trap": "हड़प्पा को सिंधु नदी पर न लगाएं।"
            },
            "practice": [
              {
                "q": "1921 में हड़प्पा की खोज किसने की?",
                "options": [
                  "दयाराम साहनी",
                  "आर.डी. बनर्जी",
                  "जॉन मार्शल",
                  "एस.आर. राव"
                ],
                "ans": 0,
                "exp": "दयाराम साहनी ने 1921 में हड़प्पा की खोज की।"
              },
              {
                "q": "लोथल बंदरगाह किस राज्य में स्थित है?",
                "options": [
                  "गुजरात",
                  "राजस्थान",
                  "हरियाणा",
                  "पंजाब"
                ],
                "ans": 0,
                "exp": "लोथल गुजरात में स्थित है।"
              },
              {
                "q": "विशाल स्नानागार कहाँ प्राप्त हुआ?",
                "options": [
                  "मोहनजोदड़ो",
                  "हड़प्पा",
                  "लोथल",
                  "कालीबंगा"
                ],
                "ans": 0,
                "exp": "विशाल स्नानागार मोहनजोदड़ो से मिला।"
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #1: Indus Valley Civilization (Sites & Rivers)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level",
            "lesson": {
              "concept": "• Harappa (1921): Dayaram Sahni, Ravi River.\n• Mohenjo-daro (1922): R.D. Banerji, Indus River.\n• Lothal (Gujarat): Dockyard, Bhogava River.",
              "solvedExample": "Fact: Harappa stood on the Ravi River, while Mohenjo-daro stood on the Indus River.",
              "trap": "Do not confuse Harappa's river with the Indus River."
            },
            "practice": [
              {
                "q": "Who excavated Harappa in 1921?",
                "options": [
                  "Dayaram Sahni",
                  "R.D. Banerji",
                  "John Marshall",
                  "S.R. Rao"
                ],
                "ans": 0,
                "exp": "Dayaram Sahni excavated Harappa in 1921."
              },
              {
                "q": "In which state is the ancient dockyard Lothal located?",
                "options": [
                  "Gujarat",
                  "Rajasthan",
                  "Haryana",
                  "Punjab"
                ],
                "ans": 0,
                "exp": "Lothal is located in Gujarat."
              },
              {
                "q": "Where was the Great Bath discovered?",
                "options": [
                  "Mohenjo-daro",
                  "Harappa",
                  "Lothal",
                  "Kalibangan"
                ],
                "ans": 0,
                "exp": "The Great Bath was excavated at Mohenjo-daro."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "REAS_01",
    "subject": "Reasoning",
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
        "title": "Chapter #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "A=1...Z=26.\n• EJOTY: E=5,J=10,O=15,T=20,Y=25.\n• Opposite pairs sum=27.",
              "solvedExample": "Sawal: 'CAT' total?\n\n• Step 1: C=3,A=1,T=20.\n• Step 2: 3+1+20=24.",
              "trap": "A=0 wrong."
            },
            "practice": [
              {
                "q": "DOG total?",
                "options": [
                  "26",
                  "20",
                  "15",
                  "30"
                ],
                "ans": 0,
                "exp": "• Step 1: 4+15+7=26."
              },
              {
                "q": "J value?",
                "options": [
                  "10",
                  "5",
                  "15",
                  "20"
                ],
                "ans": 0,
                "exp": "• Step 1: 10."
              },
              {
                "q": "Opposite of A?",
                "options": [
                  "Z",
                  "Y",
                  "B",
                  "X"
                ],
                "ans": 0,
                "exp": "• Step 1: A+Z=27."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Opposite pairs (A,Z)...(M,N). Sum=27.\n• Code shifts.",
              "solvedExample": "Sawal: 'BAT' +2 code?\n\n• Step 1: B->D.\n• Step 2: A->C.\n• Step 3: T->V. Result DCV.",
              "trap": "Shift direction."
            },
            "practice": [
              {
                "q": "Opposite of M?",
                "options": [
                  "N",
                  "O",
                  "L",
                  "Z"
                ],
                "ans": 0,
                "exp": "• Step 1: 27-13=14=N."
              },
              {
                "q": "Opposite of Z?",
                "options": [
                  "A",
                  "B",
                  "Y",
                  "X"
                ],
                "ans": 0,
                "exp": "• Step 1: 27-26=1=A."
              },
              {
                "q": "CAT +1?",
                "options": [
                  "DBU",
                  "DBT",
                  "CBU",
                  "DAU"
                ],
                "ans": 0,
                "exp": "• Step 1: C->D,A->B,T->U."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Reverse + shift.",
              "solvedExample": "Sawal: Reverse of 'ACE'?\n\n• Step 1: A=1,C=3,E=5.\n• Step 2: reverse 26,24,22=Z,X,V.",
              "trap": "27-sum."
            },
            "practice": [
              {
                "q": "Reverse of B?",
                "options": [
                  "Y",
                  "Z",
                  "X",
                  "A"
                ],
                "ans": 0,
                "exp": "• Step 1: 27-2=25=Y."
              },
              {
                "q": "M+N sum?",
                "options": [
                  "27",
                  "26",
                  "28",
                  "25"
                ],
                "ans": 0,
                "exp": "• Step 1: 13+14=27."
              },
              {
                "q": "T value?",
                "options": [
                  "20",
                  "25",
                  "15",
                  "10"
                ],
                "ans": 0,
                "exp": "• Step 1: 20."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल (शून्य आधार)",
            "lesson": {
              "concept": "A=1...Z=26.\n• EJOTY.\n• Opposite sum=27.",
              "solvedExample": "प्रश्न: 'CAT' total?\n\n• चरण 1: C=3,A=1,T=20.\n• चरण 2: 24.",
              "trap": "A=0 wrong."
            },
            "practice": [
              {
                "q": "DOG total?",
                "options": [
                  "26",
                  "20",
                  "15",
                  "30"
                ],
                "ans": 0,
                "exp": "• चरण 1: 26."
              },
              {
                "q": "J value?",
                "options": [
                  "10",
                  "5",
                  "15",
                  "20"
                ],
                "ans": 0,
                "exp": "• चरण 1: 10."
              },
              {
                "q": "A opposite?",
                "options": [
                  "Z",
                  "Y",
                  "B",
                  "X"
                ],
                "ans": 0,
                "exp": "• चरण 1: A+Z=27."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)",
            "lesson": {
              "concept": "Opposite pairs. Code shifts.",
              "solvedExample": "प्रश्न: 'BAT' +2?\n\n• चरण 1: DCV.",
              "trap": "Shift direction."
            },
            "practice": [
              {
                "q": "M opposite?",
                "options": [
                  "N",
                  "O",
                  "L",
                  "Z"
                ],
                "ans": 0,
                "exp": "• चरण 1: N."
              },
              {
                "q": "Z opposite?",
                "options": [
                  "A",
                  "B",
                  "Y",
                  "X"
                ],
                "ans": 0,
                "exp": "• चरण 1: A."
              },
              {
                "q": "CAT +1?",
                "options": [
                  "DBU",
                  "DBT",
                  "CBU",
                  "DAU"
                ],
                "ans": 0,
                "exp": "• चरण 1: DBU."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल (SSC CGL / Mains)",
            "lesson": {
              "concept": "Reverse+shift.",
              "solvedExample": "प्रश्न: Reverse 'ACE'?\n\n• चरण 1: ZXV.",
              "trap": "27-sum."
            },
            "practice": [
              {
                "q": "B reverse?",
                "options": [
                  "Y",
                  "Z",
                  "X",
                  "A"
                ],
                "ans": 0,
                "exp": "• चरण 1: Y."
              },
              {
                "q": "M+N sum?",
                "options": [
                  "27",
                  "26",
                  "28",
                  "25"
                ],
                "ans": 0,
                "exp": "• चरण 1: 27."
              },
              {
                "q": "T value?",
                "options": [
                  "20",
                  "25",
                  "15",
                  "10"
                ],
                "ans": 0,
                "exp": "• चरण 1: 20."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #1: Alphabet Place Values (EJOTY) & Opposite Letter Pairs (Sum=27)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "A=1...Z=26.\n• EJOTY.\n• Opposite sum=27.",
              "solvedExample": "Problem: 'CAT' total?\n\n• Step 1: C=3,A=1,T=20.\n• Step 2: 24.",
              "trap": "A=0 wrong."
            },
            "practice": [
              {
                "q": "DOG total?",
                "options": [
                  "26",
                  "20",
                  "15",
                  "30"
                ],
                "ans": 0,
                "exp": "• Step 1: 26."
              },
              {
                "q": "J value?",
                "options": [
                  "10",
                  "5",
                  "15",
                  "20"
                ],
                "ans": 0,
                "exp": "• Step 1: 10."
              },
              {
                "q": "Opposite of A?",
                "options": [
                  "Z",
                  "Y",
                  "B",
                  "X"
                ],
                "ans": 0,
                "exp": "• Step 1: 27."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Opposite pairs. Code shifts.",
              "solvedExample": "Problem: 'BAT' +2?\n\n• Step 1: DCV.",
              "trap": "Shift direction."
            },
            "practice": [
              {
                "q": "Opposite of M?",
                "options": [
                  "N",
                  "O",
                  "L",
                  "Z"
                ],
                "ans": 0,
                "exp": "• Step 1: N."
              },
              {
                "q": "Opposite of Z?",
                "options": [
                  "A",
                  "B",
                  "Y",
                  "X"
                ],
                "ans": 0,
                "exp": "• Step 1: A."
              },
              {
                "q": "CAT +1?",
                "options": [
                  "DBU",
                  "DBT",
                  "CBU",
                  "DAU"
                ],
                "ans": 0,
                "exp": "• Step 1: DBU."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Reverse+shift.",
              "solvedExample": "Problem: Reverse 'ACE'?\n\n• Step 1: ZXV.",
              "trap": "27-sum."
            },
            "practice": [
              {
                "q": "Reverse of B?",
                "options": [
                  "Y",
                  "Z",
                  "X",
                  "A"
                ],
                "ans": 0,
                "exp": "• Step 1: Y."
              },
              {
                "q": "M+N sum?",
                "options": [
                  "27",
                  "26",
                  "28",
                  "25"
                ],
                "ans": 0,
                "exp": "• Step 1: 27."
              },
              {
                "q": "T value?",
                "options": [
                  "20",
                  "25",
                  "15",
                  "10"
                ],
                "ans": 0,
                "exp": "• Step 1: 20."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "REAS_02",
    "subject": "Reasoning",
    "exams": [
      "SSC CGL / CHSL",
      "RRB NTPC / Group D",
      "Banking (IBPS / SBI)",
      "State Police / SSC GD",
      "Foundation (School / Beginner)"
    ],
    "day": 1,
    "visualTool": "scratchpad",
    "content": {
      "hinglish": {
        "title": "Chapter #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "8 directions: N,S,E,W,NE,NW,SE,SW.\n• Left-Right cancellation.\n• Pythagoras: sqrt(x²+y²).",
              "solvedExample": "Sawal: 3km East, 4km North. Shortest?\n\n• Step 1: East=3, North=4.\n• Step 2: sqrt(9+16)=5.",
              "trap": "Total 7 wrong."
            },
            "practice": [
              {
                "q": "2km E, 2km W net?",
                "options": [
                  "0",
                  "4",
                  "2",
                  "1"
                ],
                "ans": 0,
                "exp": "• Step 1: cancel."
              },
              {
                "q": "3km N, 4km E shortest?",
                "options": [
                  "5",
                  "7",
                  "1",
                  "12"
                ],
                "ans": 0,
                "exp": "• Step 1: 5."
              },
              {
                "q": "Left turn from North?",
                "options": [
                  "West",
                  "East",
                  "South",
                  "North"
                ],
                "ans": 0,
                "exp": "• Step 1: W."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Multi-step path. Track x,y separately.",
              "solvedExample": "Sawal: 5E,3N,2W,1S net?\n\n• Step 1: x=5-2=3E.\n• Step 2: y=3-1=2N.\n• Step 3: sqrt(9+4)=sqrt13.",
              "trap": "Turns confuse."
            },
            "practice": [
              {
                "q": "4E,3N,4W net x?",
                "options": [
                  "0",
                  "4",
                  "8",
                  "1"
                ],
                "ans": 0,
                "exp": "• Step 1: 0."
              },
              {
                "q": "5N,2S net y?",
                "options": [
                  "3",
                  "7",
                  "5",
                  "2"
                ],
                "ans": 0,
                "exp": "• Step 1: 3."
              },
              {
                "q": "Shortest (6,8)?",
                "options": [
                  "10",
                  "14",
                  "2",
                  "48"
                ],
                "ans": 0,
                "exp": "• Step 1: 10."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex 8-dir paths.",
              "solvedExample": "Sawal: 10N,6E,4S,3W final?\n\n• Step 1: y=6N.\n• Step 2: x=3E.\n• Step 3: sqrt(36+9)=sqrt45. Direction NE.",
              "trap": "Final direction from start."
            },
            "practice": [
              {
                "q": "8N,6E,3S,2W net?",
                "options": [
                  "5N,4E",
                  "11N,8E",
                  "5N,8E",
                  "11N,4E"
                ],
                "ans": 0,
                "exp": "• Step 1: 5N,4E."
              },
              {
                "q": "Shortest (5,12)?",
                "options": [
                  "13",
                  "17",
                  "7",
                  "60"
                ],
                "ans": 0,
                "exp": "• Step 1: 13."
              },
              {
                "q": "Facing E, right turn?",
                "options": [
                  "South",
                  "North",
                  "West",
                  "East"
                ],
                "ans": 0,
                "exp": "• Step 1: S."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल (शून्य आधार)",
            "lesson": {
              "concept": "8 directions. Left-Right cancel. Pythagoras sqrt(x²+y²).",
              "solvedExample": "प्रश्न: 3km East, 4km North. Shortest?\n\n• चरण 1: sqrt(9+16)=5.",
              "trap": "Total 7 wrong."
            },
            "practice": [
              {
                "q": "2km E, 2km W net?",
                "options": [
                  "0",
                  "4",
                  "2",
                  "1"
                ],
                "ans": 0,
                "exp": "• चरण 1: 0."
              },
              {
                "q": "3km N, 4km E shortest?",
                "options": [
                  "5",
                  "7",
                  "1",
                  "12"
                ],
                "ans": 0,
                "exp": "• चरण 1: 5."
              },
              {
                "q": "North se left?",
                "options": [
                  "West",
                  "East",
                  "South",
                  "North"
                ],
                "ans": 0,
                "exp": "• चरण 1: W."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)",
            "lesson": {
              "concept": "Multi-step path.",
              "solvedExample": "प्रश्न: 5E,3N,2W,1S net?\n\n• चरण 1: x=3E.\n• चरण 2: y=2N.\n• चरण 3: sqrt13.",
              "trap": "Turns confuse."
            },
            "practice": [
              {
                "q": "4E,3N,4W net x?",
                "options": [
                  "0",
                  "4",
                  "8",
                  "1"
                ],
                "ans": 0,
                "exp": "• चरण 1: 0."
              },
              {
                "q": "5N,2S net y?",
                "options": [
                  "3",
                  "7",
                  "5",
                  "2"
                ],
                "ans": 0,
                "exp": "• चरण 1: 3."
              },
              {
                "q": "Shortest (6,8)?",
                "options": [
                  "10",
                  "14",
                  "2",
                  "48"
                ],
                "ans": 0,
                "exp": "• चरण 1: 10."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex 8-dir paths.",
              "solvedExample": "प्रश्न: 10N,6E,4S,3W final?\n\n• चरण 1: y=6N.\n• चरण 2: x=3E.\n• चरण 3: sqrt45 NE.",
              "trap": "Final direction from start."
            },
            "practice": [
              {
                "q": "8N,6E,3S,2W net?",
                "options": [
                  "5N,4E",
                  "11N,8E",
                  "5N,8E",
                  "11N,4E"
                ],
                "ans": 0,
                "exp": "• चरण 1: 5N,4E."
              },
              {
                "q": "Shortest (5,12)?",
                "options": [
                  "13",
                  "17",
                  "7",
                  "60"
                ],
                "ans": 0,
                "exp": "• चरण 1: 13."
              },
              {
                "q": "Facing E, right turn?",
                "options": [
                  "South",
                  "North",
                  "West",
                  "East"
                ],
                "ans": 0,
                "exp": "• चरण 1: S."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #2: Direction & Distance (8 Directions, Left-Right Cancellation & Pythagoras)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "8 directions. Left-Right cancel. Pythagoras sqrt(x²+y²).",
              "solvedExample": "Problem: 3km East, 4km North. Shortest?\n\n• Step 1: sqrt(9+16)=5.",
              "trap": "Total 7 wrong."
            },
            "practice": [
              {
                "q": "2km E, 2km W net?",
                "options": [
                  "0",
                  "4",
                  "2",
                  "1"
                ],
                "ans": 0,
                "exp": "• Step 1: 0."
              },
              {
                "q": "3km N, 4km E shortest?",
                "options": [
                  "5",
                  "7",
                  "1",
                  "12"
                ],
                "ans": 0,
                "exp": "• Step 1: 5."
              },
              {
                "q": "Left turn from North?",
                "options": [
                  "West",
                  "East",
                  "South",
                  "North"
                ],
                "ans": 0,
                "exp": "• Step 1: W."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Multi-step path.",
              "solvedExample": "Problem: 5E,3N,2W,1S net?\n\n• Step 1: x=3E.\n• Step 2: y=2N.\n• Step 3: sqrt13.",
              "trap": "Turns confuse."
            },
            "practice": [
              {
                "q": "4E,3N,4W net x?",
                "options": [
                  "0",
                  "4",
                  "8",
                  "1"
                ],
                "ans": 0,
                "exp": "• Step 1: 0."
              },
              {
                "q": "5N,2S net y?",
                "options": [
                  "3",
                  "7",
                  "5",
                  "2"
                ],
                "ans": 0,
                "exp": "• Step 1: 3."
              },
              {
                "q": "Shortest (6,8)?",
                "options": [
                  "10",
                  "14",
                  "2",
                  "48"
                ],
                "ans": 0,
                "exp": "• Step 1: 10."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex 8-dir paths.",
              "solvedExample": "Problem: 10N,6E,4S,3W final?\n\n• Step 1: y=6N.\n• Step 2: x=3E.\n• Step 3: sqrt45 NE.",
              "trap": "Final direction from start."
            },
            "practice": [
              {
                "q": "8N,6E,3S,2W net?",
                "options": [
                  "5N,4E",
                  "11N,8E",
                  "5N,8E",
                  "11N,4E"
                ],
                "ans": 0,
                "exp": "• Step 1: 5N,4E."
              },
              {
                "q": "Shortest (5,12)?",
                "options": [
                  "13",
                  "17",
                  "7",
                  "60"
                ],
                "ans": 0,
                "exp": "• Step 1: 13."
              },
              {
                "q": "Facing E, right turn?",
                "options": [
                  "South",
                  "North",
                  "West",
                  "East"
                ],
                "ans": 0,
                "exp": "• Step 1: S."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "ENG_01",
    "subject": "English",
    "exams": [
      "SSC CGL / CHSL",
      "Banking (IBPS / SBI)",
      "Foundation (School / Beginner)"
    ],
    "day": 1,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #1: Subject, Verb, Object & Singular vs Plural Helping Verbs (Neither-Nor / Either-Or)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Sentence = S + V + O.\n• Subject: karta.\n• Verb: action.\n• Object: kisko.\n• Helping verbs: is/are, was/were.\n• Neither-Nor/Either-Or: nearest subject.",
              "solvedExample": "Sawal: 'He plays cricket.'\n\n• Step 1: Subject=He.\n• Step 2: Verb=plays.\n• Step 3: Object=cricket.",
              "trap": "Verb subject se match."
            },
            "practice": [
              {
                "q": "Subject in 'She reads books'?",
                "options": [
                  "She",
                  "reads",
                  "books",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: She subject."
              },
              {
                "q": "Helping verb for 'They'?",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "Neither Ram nor Shyam ___ coming.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: nearest Shyam singular -> is."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Either-Or nearest subject.\n• And -> plural.\n• Or/Nor -> nearest.",
              "solvedExample": "Sawal: 'Either the boys or the girl ___ late.'\n\n• Step 1: nearest girl singular.\n• Step 2: is late.",
              "trap": "Nearest rule."
            },
            "practice": [
              {
                "q": "Either he or they ___ ready.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "Ram and Shyam ___ friends.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "Neither of them ___ wrong.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex SVO, passive, relative clauses.",
              "solvedExample": "Sawal: 'Neither the manager nor the employees ___ present.'\n\n• Step 1: nearest employees plural.\n• Step 2: are present.",
              "trap": "Manager singular mat dekho."
            },
            "practice": [
              {
                "q": "Either the teacher or students ___ absent.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "The team ___ ready.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              },
              {
                "q": "Politics ___ a dirty game.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #1: Subject, Verb, Object & Helping Verbs (Neither-Nor / Either-Or)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल (शून्य आधार)",
            "lesson": {
              "concept": "Sentence = S + V + O.\n• Subject, Verb, Object.\n• Helping verbs.\n• Neither-Nor/Either-Or: nearest.",
              "solvedExample": "प्रश्न: 'He plays cricket.'\n\n• चरण 1: Subject=He.\n• चरण 2: Verb=plays.\n• चरण 3: Object=cricket.",
              "trap": "Verb subject se match."
            },
            "practice": [
              {
                "q": "Subject in 'She reads books'?",
                "options": [
                  "She",
                  "reads",
                  "books",
                  "none"
                ],
                "ans": 0,
                "exp": "• चरण 1: She."
              },
              {
                "q": "Helping verb for 'They'?",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• चरण 1: are."
              },
              {
                "q": "Neither Ram nor Shyam ___ coming.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• चरण 1: is."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)",
            "lesson": {
              "concept": "Either-Or nearest.\n• And -> plural.\n• Or/Nor -> nearest.",
              "solvedExample": "प्रश्न: 'Either the boys or the girl ___ late.'\n\n• चरण 1: is late.",
              "trap": "Nearest rule."
            },
            "practice": [
              {
                "q": "Either he or they ___ ready.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• चरण 1: are."
              },
              {
                "q": "Ram and Shyam ___ friends.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• चरण 1: are."
              },
              {
                "q": "Neither of them ___ wrong.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• चरण 1: is."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex SVO.",
              "solvedExample": "प्रश्न: 'Neither the manager nor the employees ___ present.'\n\n• चरण 1: are present.",
              "trap": "Manager mat dekho."
            },
            "practice": [
              {
                "q": "Either the teacher or students ___ absent.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• चरण 1: are."
              },
              {
                "q": "The team ___ ready.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• चरण 1: is."
              },
              {
                "q": "Politics ___ a dirty game.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• चरण 1: is."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #1: Subject, Verb, Object & Singular vs Plural Helping Verbs (Neither-Nor / Either-Or)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Sentence = S + V + O.\n• Subject, Verb, Object.\n• Helping verbs.\n• Neither-Nor/Either-Or: nearest.",
              "solvedExample": "Problem: 'He plays cricket.'\n\n• Step 1: Subject=He.\n• Step 2: Verb=plays.\n• Step 3: Object=cricket.",
              "trap": "Match subject."
            },
            "practice": [
              {
                "q": "Subject in 'She reads books'?",
                "options": [
                  "She",
                  "reads",
                  "books",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: She."
              },
              {
                "q": "Helping verb for 'They'?",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "Neither Ram nor Shyam ___ coming.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Either-Or nearest.",
              "solvedExample": "Problem: 'Either the boys or the girl ___ late.'\n\n• Step 1: is late.",
              "trap": "Nearest rule."
            },
            "practice": [
              {
                "q": "Either he or they ___ ready.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "Ram and Shyam ___ friends.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "Neither of them ___ wrong.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex SVO.",
              "solvedExample": "Problem: 'Neither the manager nor the employees ___ present.'\n\n• Step 1: are present.",
              "trap": "Don't use is."
            },
            "practice": [
              {
                "q": "Either the teacher or students ___ absent.",
                "options": [
                  "are",
                  "is",
                  "was",
                  "has"
                ],
                "ans": 0,
                "exp": "• Step 1: are."
              },
              {
                "q": "The team ___ ready.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              },
              {
                "q": "Politics ___ a dirty game.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "ENG_02",
    "subject": "English",
    "exams": [
      "SSC CGL / CHSL",
      "Banking (IBPS / SBI)",
      "Foundation (School / Beginner)"
    ],
    "day": 1,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #2: Uncountable Nouns (Luggage, Advice, Information, Furniture, Scenery) & Pluralization Rules",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Uncountable nouns: no plural.\n• Luggage, Advice, Information, Furniture, Scenery.\n• Use 'much' not 'many'.\n• Use 'a piece of'.",
              "solvedExample": "Sawal: 'I have 3 luggages' correct?\n\n• Step 1: luggage uncountable.\n• Step 2: no plural.\n• Step 3: '3 pieces of luggage'.",
              "trap": "Luggages wrong."
            },
            "practice": [
              {
                "q": "Plural of advice?",
                "options": [
                  "advice (no plural)",
                  "advices",
                  "advicees",
                  "advice s"
                ],
                "ans": 0,
                "exp": "• Step 1: no plural."
              },
              {
                "q": "Use with uncountable?",
                "options": [
                  "much",
                  "many",
                  "few",
                  "several"
                ],
                "ans": 0,
                "exp": "• Step 1: much."
              },
              {
                "q": "Correct: 'a ___ of furniture'?",
                "options": [
                  "piece",
                  "pieces",
                  "furnitures",
                  "furniture s"
                ],
                "ans": 0,
                "exp": "• Step 1: piece."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Count vs uncountable pairs.",
              "solvedExample": "Sawal: 'Give me an advice' correct?\n\n• Step 1: advice uncountable.\n• Step 2: no 'an'.\n• Step 3: 'give me advice' or 'a piece of advice'.",
              "trap": "An advice wrong."
            },
            "practice": [
              {
                "q": "Correct phrase?",
                "options": [
                  "a piece of information",
                  "an information",
                  "informations",
                  "information s"
                ],
                "ans": 0,
                "exp": "• Step 1: piece of."
              },
              {
                "q": "Which countable?",
                "options": [
                  "bag",
                  "luggage",
                  "advice",
                  "scenery"
                ],
                "ans": 0,
                "exp": "• Step 1: bag."
              },
              {
                "q": "Plural of scenery?",
                "options": [
                  "scenery (no plural)",
                  "sceneries",
                  "scenerys",
                  "scenery es"
                ],
                "ans": 0,
                "exp": "• Step 1: no plural."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Tricky uncountables: news, mathematics, physics (singular).",
              "solvedExample": "Sawal: 'Mathematics are hard' correct?\n\n• Step 1: mathematics uncountable.\n• Step 2: singular.\n• Step 3: 'Mathematics is hard'.",
              "trap": "Mathematics are wrong."
            },
            "practice": [
              {
                "q": "Correct: 'News ___ good today.'",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              },
              {
                "q": "Physics ___ easy.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              },
              {
                "q": "Correct phrase for advice?",
                "options": [
                  "a piece of advice",
                  "an advice",
                  "advices",
                  "advise"
                ],
                "ans": 0,
                "exp": "• Step 1: piece of."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #2: Uncountable Nouns & Pluralization Rules",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल (शून्य आधार)",
            "lesson": {
              "concept": "Uncountable mass nouns, no plural.\n• Luggage, Advice, Information, Furniture, Scenery.\n• 'much' use.\n• 'a piece of'.",
              "solvedExample": "प्रश्न: 'I have 3 luggages' correct?\n\n• चरण 1: luggage uncountable.\n• चरण 2: no plural.\n• चरण 3: '3 pieces of luggage'.",
              "trap": "Luggages wrong."
            },
            "practice": [
              {
                "q": "Plural of advice?",
                "options": [
                  "advice (no plural)",
                  "advices",
                  "advicees",
                  "advice s"
                ],
                "ans": 0,
                "exp": "• चरण 1: no plural."
              },
              {
                "q": "Use with uncountable?",
                "options": [
                  "much",
                  "many",
                  "few",
                  "several"
                ],
                "ans": 0,
                "exp": "• चरण 1: much."
              },
              {
                "q": "Correct: 'a ___ of furniture'?",
                "options": [
                  "piece",
                  "pieces",
                  "furnitures",
                  "furniture s"
                ],
                "ans": 0,
                "exp": "• चरण 1: piece."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)",
            "lesson": {
              "concept": "Count vs uncountable pairs.",
              "solvedExample": "प्रश्न: 'Give me an advice' correct?\n\n• चरण 1: advice uncountable.\n• चरण 2: no 'an'.",
              "trap": "An advice wrong."
            },
            "practice": [
              {
                "q": "Correct phrase?",
                "options": [
                  "a piece of information",
                  "an information",
                  "informations",
                  "information s"
                ],
                "ans": 0,
                "exp": "• चरण 1: piece of."
              },
              {
                "q": "Which countable?",
                "options": [
                  "bag",
                  "luggage",
                  "advice",
                  "scenery"
                ],
                "ans": 0,
                "exp": "• चरण 1: bag."
              },
              {
                "q": "Plural of scenery?",
                "options": [
                  "scenery (no plural)",
                  "sceneries",
                  "scenerys",
                  "scenery es"
                ],
                "ans": 0,
                "exp": "• चरण 1: no plural."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल (SSC CGL / Mains)",
            "lesson": {
              "concept": "Tricky uncountables.",
              "solvedExample": "प्रश्न: 'Mathematics are hard' correct?\n\n• चरण 1: mathematics uncountable.\n• चरण 2: singular.",
              "trap": "Mathematics are wrong."
            },
            "practice": [
              {
                "q": "Correct: 'News ___ good today.'",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• चरण 1: is."
              },
              {
                "q": "Physics ___ easy.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• चरण 1: is."
              },
              {
                "q": "Correct phrase for advice?",
                "options": [
                  "a piece of advice",
                  "an advice",
                  "advices",
                  "advise"
                ],
                "ans": 0,
                "exp": "• चरण 1: piece of."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #2: Uncountable Nouns (Luggage, Advice, Information, Furniture, Scenery) & Pluralization Rules",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Uncountable mass nouns, no plural.\n• Luggage, Advice, Information, Furniture, Scenery.\n• Use 'much'.\n• Use 'a piece of'.",
              "solvedExample": "Problem: 'I have 3 luggages' correct?\n\n• Step 1: luggage uncountable.\n• Step 2: no plural.\n• Step 3: '3 pieces of luggage'.",
              "trap": "Luggages wrong."
            },
            "practice": [
              {
                "q": "Plural of advice?",
                "options": [
                  "advice (no plural)",
                  "advices",
                  "advicees",
                  "advice s"
                ],
                "ans": 0,
                "exp": "• Step 1: no plural."
              },
              {
                "q": "Use with uncountable?",
                "options": [
                  "much",
                  "many",
                  "few",
                  "several"
                ],
                "ans": 0,
                "exp": "• Step 1: much."
              },
              {
                "q": "Correct: 'a ___ of furniture'?",
                "options": [
                  "piece",
                  "pieces",
                  "furnitures",
                  "furniture s"
                ],
                "ans": 0,
                "exp": "• Step 1: piece."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Count vs uncountable pairs.",
              "solvedExample": "Problem: 'Give me an advice' correct?\n\n• Step 1: advice uncountable.\n• Step 2: no 'an'.",
              "trap": "An advice wrong."
            },
            "practice": [
              {
                "q": "Correct phrase?",
                "options": [
                  "a piece of information",
                  "an information",
                  "informations",
                  "information s"
                ],
                "ans": 0,
                "exp": "• Step 1: piece of."
              },
              {
                "q": "Which countable?",
                "options": [
                  "bag",
                  "luggage",
                  "advice",
                  "scenery"
                ],
                "ans": 0,
                "exp": "• Step 1: bag."
              },
              {
                "q": "Plural of scenery?",
                "options": [
                  "scenery (no plural)",
                  "sceneries",
                  "scenerys",
                  "scenery es"
                ],
                "ans": 0,
                "exp": "• Step 1: no plural."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Tricky uncountables.",
              "solvedExample": "Problem: 'Mathematics are hard' correct?\n\n• Step 1: mathematics uncountable.\n• Step 2: singular.",
              "trap": "Mathematics are wrong."
            },
            "practice": [
              {
                "q": "Correct: 'News ___ good today.'",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              },
              {
                "q": "Physics ___ easy.",
                "options": [
                  "is",
                  "are",
                  "were",
                  "have"
                ],
                "ans": 0,
                "exp": "• Step 1: is."
              },
              {
                "q": "Correct phrase for advice?",
                "options": [
                  "a piece of advice",
                  "an advice",
                  "advices",
                  "advise"
                ],
                "ans": 0,
                "exp": "• Step 1: piece of."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "HIN_02",
    "subject": "Hindi",
    "exams": [
      "State Police / SSC GD",
      "Foundation (School / Beginner)"
    ],
    "day": 1,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #2: Shuddh-Ashuddh Vartani (Ujjwal, Kaviyitri, Aashirwad, Sannyasi, Poojaniya)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Shuddh spellings:\n• Ujjwal (double j).\n• Kaviyitri.\n• Aashirwad.\n• Sannyasi (double n).\n• Poojaniya.",
              "solvedExample": "Sawal: 'Ujjwal' spelling?\n\n• Step 1: U-j-j-w-a-l.\n• Step 2: double j.\n• Step 3: shuddh.",
              "trap": "Single j wrong."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "ujjwal",
                  "ujwal",
                  "ujjval",
                  "ujval"
                ],
                "ans": 0,
                "exp": "• Step 1: double j."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "kaviyitri",
                  "kavitr",
                  "kavitri",
                  "kaviatri"
                ],
                "ans": 0,
                "exp": "• Step 1: kaviyitri."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "aashirwad",
                  "ashirwad",
                  "aashirvad",
                  "ashirvad"
                ],
                "ans": 0,
                "exp": "• Step 1: aashirwad."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "More shuddh words.",
              "solvedExample": "Sawal: 'Sannyasi' spelling?\n\n• Step 1: double n.\n• Step 2: shuddh.",
              "trap": "Single n wrong."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "sannyasi",
                  "sanyasi",
                  "sannnyasi",
                  "sanyassi"
                ],
                "ans": 0,
                "exp": "• Step 1: double n."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "poojaniya",
                  "pujaniya",
                  "poojanya",
                  "pujanya"
                ],
                "ans": 0,
                "exp": "• Step 1: poojaniya."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "ahilya",
                  "ahilyaa",
                  "ahiliya",
                  "ahlya"
                ],
                "ans": 0,
                "exp": "• Step 1: ahilya."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex shuddh spellings.",
              "solvedExample": "Sawal: 'Ahilya' context?\n\n• Step 1: proper noun.\n• Step 2: shuddh spelling.",
              "trap": "Spelling check."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "ahilya",
                  "ahilyaa",
                  "ahiliya",
                  "ahlya"
                ],
                "ans": 0,
                "exp": "• Step 1: ahilya."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "ujjwal",
                  "ujwal",
                  "ujjval",
                  "ujval"
                ],
                "ans": 0,
                "exp": "• Step 1: ujjwal."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "aashirwad",
                  "ashirwad",
                  "aashirvad",
                  "ashirvad"
                ],
                "ans": 0,
                "exp": "• Step 1: aashirwad."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #2: शुद्ध-अशुद्ध वर्तनी (उज्ज्वल, कवयित्री, आशीर्वाद, संन्यासी, पूजनीय)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल (शून्य आधार)",
            "lesson": {
              "concept": "शुद्ध वर्तनी:\n• उज्ज्वल.\n• कवयित्री.\n• आशीर्वाद.\n• संन्यासी.\n• पूजनीय.",
              "solvedExample": "प्रश्न: 'उज्ज्वल' spelling?\n\n• चरण 1: double j.\n• चरण 2: shuddh.",
              "trap": "Single j wrong."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "ujjwal",
                  "ujwal",
                  "ujjval",
                  "ujval"
                ],
                "ans": 0,
                "exp": "• चरण 1: double j."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "kaviyitri",
                  "kavitr",
                  "kavitri",
                  "kaviatri"
                ],
                "ans": 0,
                "exp": "• चरण 1: kaviyitri."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "aashirwad",
                  "ashirwad",
                  "aashirvad",
                  "ashirvad"
                ],
                "ans": 0,
                "exp": "• चरण 1: aashirwad."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)",
            "lesson": {
              "concept": "More shuddh words.",
              "solvedExample": "प्रश्न: 'संन्यासी' spelling?\n\n• चरण 1: double n.\n• चरण 2: shuddh.",
              "trap": "Single n wrong."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "sannyasi",
                  "sanyasi",
                  "sannnyasi",
                  "sanyassi"
                ],
                "ans": 0,
                "exp": "• चरण 1: double n."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "poojaniya",
                  "pujaniya",
                  "poojanya",
                  "pujanya"
                ],
                "ans": 0,
                "exp": "• चरण 1: poojaniya."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "ahilya",
                  "ahilyaa",
                  "ahiliya",
                  "ahlya"
                ],
                "ans": 0,
                "exp": "• चरण 1: ahilya."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex shuddh spellings.",
              "solvedExample": "प्रश्न: 'Ahilya' context?\n\n• चरण 1: proper noun.",
              "trap": "Spelling check."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "ahilya",
                  "ahilyaa",
                  "ahiliya",
                  "ahlya"
                ],
                "ans": 0,
                "exp": "• चरण 1: ahilya."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "ujjwal",
                  "ujwal",
                  "ujjval",
                  "ujval"
                ],
                "ans": 0,
                "exp": "• चरण 1: ujjwal."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "aashirwad",
                  "ashirwad",
                  "aashirvad",
                  "ashirvad"
                ],
                "ans": 0,
                "exp": "• चरण 1: aashirwad."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #2: Shuddh-Ashuddh Vartani (Ujjwal, Kaviyitri, Aashirwad, Sannyasi, Poojaniya)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Shuddh spellings:\n• Ujjwal.\n• Kaviyitri.\n• Aashirwad.\n• Sannyasi.\n• Poojaniya.",
              "solvedExample": "Problem: 'Ujjwal' spelling?\n\n• Step 1: double j.\n• Step 2: shuddh.",
              "trap": "Single j wrong."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "ujjwal",
                  "ujwal",
                  "ujjval",
                  "ujval"
                ],
                "ans": 0,
                "exp": "• Step 1: double j."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "kaviyitri",
                  "kavitr",
                  "kavitri",
                  "kaviatri"
                ],
                "ans": 0,
                "exp": "• Step 1: kaviyitri."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "aashirwad",
                  "ashirwad",
                  "aashirvad",
                  "ashirvad"
                ],
                "ans": 0,
                "exp": "• Step 1: aashirwad."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "More shuddh words.",
              "solvedExample": "Problem: 'Sannyasi' spelling?\n\n• Step 1: double n.\n• Step 2: shuddh.",
              "trap": "Single n wrong."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "sannyasi",
                  "sanyasi",
                  "sannnyasi",
                  "sanyassi"
                ],
                "ans": 0,
                "exp": "• Step 1: double n."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "poojaniya",
                  "pujaniya",
                  "poojanya",
                  "pujanya"
                ],
                "ans": 0,
                "exp": "• Step 1: poojaniya."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "ahilya",
                  "ahilyaa",
                  "ahiliya",
                  "ahlya"
                ],
                "ans": 0,
                "exp": "• Step 1: ahilya."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex shuddh spellings.",
              "solvedExample": "Problem: 'Ahilya' context?\n\n• Step 1: proper noun.",
              "trap": "Spelling check."
            },
            "practice": [
              {
                "q": "Correct spelling?",
                "options": [
                  "ahilya",
                  "ahilyaa",
                  "ahiliya",
                  "ahlya"
                ],
                "ans": 0,
                "exp": "• Step 1: ahilya."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "ujjwal",
                  "ujwal",
                  "ujjval",
                  "ujval"
                ],
                "ans": 0,
                "exp": "• Step 1: ujjwal."
              },
              {
                "q": "Correct spelling?",
                "options": [
                  "aashirwad",
                  "ashirwad",
                  "aashirvad",
                  "ashirvad"
                ],
                "ans": 0,
                "exp": "• Step 1: aashirwad."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "GK_02",
    "subject": "GK",
    "exams": [
      "SSC CGL / CHSL",
      "RRB NTPC / Group D",
      "State Police / SSC GD",
      "Foundation (School / Beginner)"
    ],
    "day": 1,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #2: Fundamental Rights (Articles 12 to 32, Writs & 44th Amendment)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Fundamental Rights: Articles 12-35 (Part III).\n• 6 categories.\n• Article 32: Constitutional Remedies.\n• Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo-Warranto.",
              "solvedExample": "Sawal: Article 32 kya hai?\n\n• Step 1: Right to Constitutional Remedies.\n• Step 2: Supreme Court writs.",
              "trap": "Article 32 vs 226."
            },
            "practice": [
              {
                "q": "Fundamental Rights kis Part mein?",
                "options": [
                  "Part III",
                  "Part IV",
                  "Part I",
                  "Part II"
                ],
                "ans": 0,
                "exp": "• Step 1: Part III."
              },
              {
                "q": "Article 14 kya hai?",
                "options": [
                  "Equality before law",
                  "Freedom of speech",
                  "Right to life",
                  "Religion"
                ],
                "ans": 0,
                "exp": "• Step 1: Article 14."
              },
              {
                "q": "Habeas Corpus ka matlab?",
                "options": [
                  "produce the body",
                  "we command",
                  "to forbid",
                  "by what authority"
                ],
                "ans": 0,
                "exp": "• Step 1: produce body."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "44th Amendment (1978): removed Right to Property.\n• Article 300A.\n• Writs: HC Art 226, SC Art 32.",
              "solvedExample": "Sawal: 44th Amendment kya hataaya?\n\n• Step 1: Right to Property.\n• Step 2: shifted to Art 300A.",
              "trap": "44th vs 42nd."
            },
            "practice": [
              {
                "q": "Right to Property ab kis Article mein?",
                "options": [
                  "300A",
                  "32",
                  "19",
                  "14"
                ],
                "ans": 0,
                "exp": "• Step 1: 300A."
              },
              {
                "q": "Mandamus ka matlab?",
                "options": [
                  "we command",
                  "produce body",
                  "to forbid",
                  "by what authority"
                ],
                "ans": 0,
                "exp": "• Step 1: we command."
              },
              {
                "q": "Quo-Warranto ka matlab?",
                "options": [
                  "by what authority",
                  "we command",
                  "produce body",
                  "to forbid"
                ],
                "ans": 0,
                "exp": "• Step 1: by what authority."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Advanced: Articles 12-35, exceptions, suspension during Emergency.",
              "solvedExample": "Sawal: Emergency mein kaunse FR suspend?\n\n• Step 1: Art 352.\n• Step 2: Art 20 & 21 cannot be suspended.",
              "trap": "Art 20/21 not suspended."
            },
            "practice": [
              {
                "q": "44th Amendment year?",
                "options": [
                  "1978",
                  "1976",
                  "1975",
                  "1980"
                ],
                "ans": 0,
                "exp": "• Step 1: 1978."
              },
              {
                "q": "Article 21 protects?",
                "options": [
                  "Right to life",
                  "Equality",
                  "Religion",
                  "Speech"
                ],
                "ans": 0,
                "exp": "• Step 1: Art 21."
              },
              {
                "q": "Certiorari ka matlab?",
                "options": [
                  "to be certified",
                  "we command",
                  "produce body",
                  "to forbid"
                ],
                "ans": 0,
                "exp": "• Step 1: to be certified."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #2: मौलिक अधिकार (अनुच्छेद 12 से 32, रिट और 44वां संशोधन)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल (शून्य आधार)",
            "lesson": {
              "concept": "मौलिक अधिकार: अनुच्छेद 12-35 (भाग III).\n• 6 श्रेणियाँ.\n• अनुच्छेद 32.\n• रिट: हैबियस कॉर्पस, मैंडमस, प्रोहिबिशन, सर्टिओरारी, क्वो-वारंटो.",
              "solvedExample": "प्रश्न: अनुच्छेद 32 क्या है?\n\n• चरण 1: संवैधानिक उपचार.\n• चरण 2: सुप्रीम कोर्ट रिट.",
              "trap": "अनुच्छेद 32 vs 226."
            },
            "practice": [
              {
                "q": "मौलिक अधिकार किस भाग में?",
                "options": [
                  "भाग III",
                  "भाग IV",
                  "भाग I",
                  "भाग II"
                ],
                "ans": 0,
                "exp": "• चरण 1: भाग III."
              },
              {
                "q": "अनुच्छेद 14 क्या है?",
                "options": [
                  "समानता",
                  "भाषण स्वतंत्रता",
                  "जीवन अधिकार",
                  "धर्म"
                ],
                "ans": 0,
                "exp": "• चरण 1: समानता."
              },
              {
                "q": "हैबियस कॉर्पस का अर्थ?",
                "options": [
                  "शरीर पेश करो",
                  "हम आदेश देते हैं",
                  "प्रतिबंध",
                  "किस अधिकार से"
                ],
                "ans": 0,
                "exp": "• चरण 1: शरीर पेश करो."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल (परीक्षा अनुप्रयोग)",
            "lesson": {
              "concept": "44वां संशोधन (1978): संपत्ति अधिकार हटाया.\n• अनुच्छेद 300A.",
              "solvedExample": "प्रश्न: 44वां संशोधन क्या हटाया?\n\n• चरण 1: संपत्ति अधिकार.\n• चरण 2: अनुच्छेद 300A.",
              "trap": "44वां vs 42वां."
            },
            "practice": [
              {
                "q": "संपत्ति अधिकार अब किस अनुच्छेद में?",
                "options": [
                  "300A",
                  "32",
                  "19",
                  "14"
                ],
                "ans": 0,
                "exp": "• चरण 1: 300A."
              },
              {
                "q": "मैंडमस का अर्थ?",
                "options": [
                  "हम आदेश देते हैं",
                  "शरीर पेश करो",
                  "प्रतिबंध",
                  "किस अधिकार से"
                ],
                "ans": 0,
                "exp": "• चरण 1: हम आदेश देते हैं."
              },
              {
                "q": "क्वो-वारंटो का अर्थ?",
                "options": [
                  "किस अधिकार से",
                  "हम आदेश देते हैं",
                  "शरीर पेश करो",
                  "प्रतिबंध"
                ],
                "ans": 0,
                "exp": "• चरण 1: किस अधिकार से."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल (SSC CGL / Mains)",
            "lesson": {
              "concept": "Advanced: अनुच्छेद 12-35, आपातकाल में निलंबन.",
              "solvedExample": "प्रश्न: आपातकाल में कौनसे FR निलंबित?\n\n• चरण 1: अनुच्छेद 352.\n• चरण 2: अनुच्छेद 20 और 21 निलंबित नहीं.",
              "trap": "अनुच्छेद 20/21 निलंबित नहीं."
            },
            "practice": [
              {
                "q": "44वां संशोधन का वर्ष?",
                "options": [
                  "1978",
                  "1976",
                  "1975",
                  "1980"
                ],
                "ans": 0,
                "exp": "• चरण 1: 1978."
              },
              {
                "q": "अनुच्छेद 21 क्या संरक्षित करता है?",
                "options": [
                  "जीवन अधिकार",
                  "समानता",
                  "धर्म",
                  "भाषण"
                ],
                "ans": 0,
                "exp": "• चरण 1: जीवन अधिकार."
              },
              {
                "q": "सर्टिओरारी का अर्थ?",
                "options": [
                  "प्रमाणित किया जाना",
                  "हम आदेश देते हैं",
                  "शरीर पेश करो",
                  "प्रतिबंध"
                ],
                "ans": 0,
                "exp": "• चरण 1: प्रमाणित."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #2: Fundamental Rights (Articles 12 to 32, Writs & 44th Amendment)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Fundamental Rights: Articles 12-35 (Part III).\n• 6 categories.\n• Article 32.\n• Writs.",
              "solvedExample": "Problem: What is Article 32?\n\n• Step 1: Right to Constitutional Remedies.\n• Step 2: Supreme Court writs.",
              "trap": "Article 32 vs 226."
            },
            "practice": [
              {
                "q": "Fundamental Rights in which Part?",
                "options": [
                  "Part III",
                  "Part IV",
                  "Part I",
                  "Part II"
                ],
                "ans": 0,
                "exp": "• Step 1: Part III."
              },
              {
                "q": "Article 14 is?",
                "options": [
                  "Equality before law",
                  "Freedom of speech",
                  "Right to life",
                  "Religion"
                ],
                "ans": 0,
                "exp": "• Step 1: Article 14."
              },
              {
                "q": "Habeas Corpus means?",
                "options": [
                  "produce the body",
                  "we command",
                  "to forbid",
                  "by what authority"
                ],
                "ans": 0,
                "exp": "• Step 1: produce body."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "44th Amendment (1978): removed Right to Property.\n• Article 300A.",
              "solvedExample": "Problem: What did 44th Amendment remove?\n\n• Step 1: Right to Property.\n• Step 2: Art 300A.",
              "trap": "44th vs 42nd."
            },
            "practice": [
              {
                "q": "Right to Property now in which Article?",
                "options": [
                  "300A",
                  "32",
                  "19",
                  "14"
                ],
                "ans": 0,
                "exp": "• Step 1: 300A."
              },
              {
                "q": "Mandamus means?",
                "options": [
                  "we command",
                  "produce body",
                  "to forbid",
                  "by what authority"
                ],
                "ans": 0,
                "exp": "• Step 1: we command."
              },
              {
                "q": "Quo-Warranto means?",
                "options": [
                  "by what authority",
                  "we command",
                  "produce body",
                  "to forbid"
                ],
                "ans": 0,
                "exp": "• Step 1: by what authority."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Advanced: Articles 12-35, suspension during Emergency.",
              "solvedExample": "Problem: Which FR suspended during Emergency?\n\n• Step 1: Art 352.\n• Step 2: Art 20 & 21 not suspended.",
              "trap": "Art 20/21 not suspended."
            },
            "practice": [
              {
                "q": "44th Amendment year?",
                "options": [
                  "1978",
                  "1976",
                  "1975",
                  "1980"
                ],
                "ans": 0,
                "exp": "• Step 1: 1978."
              },
              {
                "q": "Article 21 protects?",
                "options": [
                  "Right to life",
                  "Equality",
                  "Religion",
                  "Speech"
                ],
                "ans": 0,
                "exp": "• Step 1: Art 21."
              },
              {
                "q": "Certiorari means?",
                "options": [
                  "to be certified",
                  "we command",
                  "produce body",
                  "to forbid"
                ],
                "ans": 0,
                "exp": "• Step 1: to be certified."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "REAS_03",
    "subject": "Reasoning",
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
        "title": "Chapter #3: Number Series (Prime, Square/Cube Difference & Alternate Series)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Number series: find pattern.\n• Prime series: 2,3,5,7,11.\n• Square diff: 1,4,9,16.\n• Cube diff: 1,8,27.",
              "solvedExample": "Sawal: 2,3,5,7,11,?\n\n• Step 1: prime series.\n• Step 2: next prime 13.",
              "trap": "Composite vs prime."
            },
            "practice": [
              {
                "q": "Next: 1,4,9,16,?",
                "options": [
                  "25",
                  "20",
                  "36",
                  "30"
                ],
                "ans": 0,
                "exp": "• Step 1: 5²=25."
              },
              {
                "q": "Next: 1,8,27,64,?",
                "options": [
                  "125",
                  "100",
                  "81",
                  "216"
                ],
                "ans": 0,
                "exp": "• Step 1: 5³=125."
              },
              {
                "q": "Next: 2,3,5,7,11,?",
                "options": [
                  "13",
                  "12",
                  "14",
                  "15"
                ],
                "ans": 0,
                "exp": "• Step 1: prime."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Alternate series: +2,+3,+2,+3.\n• Difference of squares.",
              "solvedExample": "Sawal: 2,4,7,11,16,?\n\n• Step 1: diff +2,+3,+4,+5.\n• Step 2: next +6 → 22.",
              "trap": "Diff pattern."
            },
            "practice": [
              {
                "q": "Next: 3,6,12,24,?",
                "options": [
                  "48",
                  "36",
                  "30",
                  "40"
                ],
                "ans": 0,
                "exp": "• Step 1: ×2."
              },
              {
                "q": "Next: 5,10,15,20,?",
                "options": [
                  "25",
                  "30",
                  "35",
                  "40"
                ],
                "ans": 0,
                "exp": "• Step 1: +5."
              },
              {
                "q": "Next: 1,3,6,10,?",
                "options": [
                  "15",
                  "12",
                  "14",
                  "16"
                ],
                "ans": 0,
                "exp": "• Step 1: triangular."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex series with mixed operations.",
              "solvedExample": "Sawal: 4,9,25,49,121,?\n\n• Step 1: squares of primes 2²,3²,5²,7²,11².\n• Step 2: next 13²=169.",
              "trap": "Prime squares."
            },
            "practice": [
              {
                "q": "Next: 8,27,64,125,?",
                "options": [
                  "216",
                  "196",
                  "256",
                  "1000"
                ],
                "ans": 0,
                "exp": "• Step 1: 6³=216."
              },
              {
                "q": "Next: 2,6,12,20,?",
                "options": [
                  "30",
                  "28",
                  "32",
                  "26"
                ],
                "ans": 0,
                "exp": "• Step 1: n(n+1): 5×6=30."
              },
              {
                "q": "Next: 1,1,2,3,5,?",
                "options": [
                  "8",
                  "7",
                  "6",
                  "9"
                ],
                "ans": 0,
                "exp": "• Step 1: Fibonacci."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #3: Number Series (Prime, Square/Cube Difference & Alternate Series)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "Number series: pattern find karo.\n• Prime: 2,3,5,7,11.\n• Square diff: 1,4,9,16.\n• Cube diff: 1,8,27.",
              "solvedExample": "प्रश्न: 2,3,5,7,11,?\n\n• चरण 1: prime series.\n• चरण 2: next 13.",
              "trap": "Composite vs prime."
            },
            "practice": [
              {
                "q": "Next: 1,4,9,16,?",
                "options": [
                  "25",
                  "20",
                  "36",
                  "30"
                ],
                "ans": 0,
                "exp": "• चरण 1: 5²=25."
              },
              {
                "q": "Next: 1,8,27,64,?",
                "options": [
                  "125",
                  "100",
                  "81",
                  "216"
                ],
                "ans": 0,
                "exp": "• चरण 1: 5³=125."
              },
              {
                "q": "Next: 2,3,5,7,11,?",
                "options": [
                  "13",
                  "12",
                  "14",
                  "15"
                ],
                "ans": 0,
                "exp": "• चरण 1: prime."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल",
            "lesson": {
              "concept": "Alternate series. Difference of squares.",
              "solvedExample": "प्रश्न: 2,4,7,11,16,?\n\n• चरण 1: diff +2,+3,+4,+5.\n• चरण 2: next +6 → 22.",
              "trap": "Diff pattern."
            },
            "practice": [
              {
                "q": "Next: 3,6,12,24,?",
                "options": [
                  "48",
                  "36",
                  "30",
                  "40"
                ],
                "ans": 0,
                "exp": "• चरण 1: ×2."
              },
              {
                "q": "Next: 5,10,15,20,?",
                "options": [
                  "25",
                  "30",
                  "35",
                  "40"
                ],
                "ans": 0,
                "exp": "• चरण 1: +5."
              },
              {
                "q": "Next: 1,3,6,10,?",
                "options": [
                  "15",
                  "12",
                  "14",
                  "16"
                ],
                "ans": 0,
                "exp": "• चरण 1: triangular."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल",
            "lesson": {
              "concept": "Complex series.",
              "solvedExample": "प्रश्न: 4,9,25,49,121,?\n\n• चरण 1: prime squares.\n• चरण 2: 13²=169.",
              "trap": "Prime squares."
            },
            "practice": [
              {
                "q": "Next: 8,27,64,125,?",
                "options": [
                  "216",
                  "196",
                  "256",
                  "1000"
                ],
                "ans": 0,
                "exp": "• चरण 1: 6³=216."
              },
              {
                "q": "Next: 2,6,12,20,?",
                "options": [
                  "30",
                  "28",
                  "32",
                  "26"
                ],
                "ans": 0,
                "exp": "• चरण 1: 30."
              },
              {
                "q": "Next: 1,1,2,3,5,?",
                "options": [
                  "8",
                  "7",
                  "6",
                  "9"
                ],
                "ans": 0,
                "exp": "• चरण 1: Fibonacci."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #3: Number Series (Prime, Square/Cube Difference & Alternate Series)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Number series: find pattern.\n• Prime: 2,3,5,7,11.\n• Square diff: 1,4,9,16.\n• Cube diff: 1,8,27.",
              "solvedExample": "Problem: 2,3,5,7,11,?\n\n• Step 1: prime series.\n• Step 2: 13.",
              "trap": "Composite vs prime."
            },
            "practice": [
              {
                "q": "Next: 1,4,9,16,?",
                "options": [
                  "25",
                  "20",
                  "36",
                  "30"
                ],
                "ans": 0,
                "exp": "• Step 1: 5²=25."
              },
              {
                "q": "Next: 1,8,27,64,?",
                "options": [
                  "125",
                  "100",
                  "81",
                  "216"
                ],
                "ans": 0,
                "exp": "• Step 1: 5³=125."
              },
              {
                "q": "Next: 2,3,5,7,11,?",
                "options": [
                  "13",
                  "12",
                  "14",
                  "15"
                ],
                "ans": 0,
                "exp": "• Step 1: prime."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Alternate series. Difference of squares.",
              "solvedExample": "Problem: 2,4,7,11,16,?\n\n• Step 1: diff +2,+3,+4,+5.\n• Step 2: 22.",
              "trap": "Diff pattern."
            },
            "practice": [
              {
                "q": "Next: 3,6,12,24,?",
                "options": [
                  "48",
                  "36",
                  "30",
                  "40"
                ],
                "ans": 0,
                "exp": "• Step 1: ×2."
              },
              {
                "q": "Next: 5,10,15,20,?",
                "options": [
                  "25",
                  "30",
                  "35",
                  "40"
                ],
                "ans": 0,
                "exp": "• Step 1: +5."
              },
              {
                "q": "Next: 1,3,6,10,?",
                "options": [
                  "15",
                  "12",
                  "14",
                  "16"
                ],
                "ans": 0,
                "exp": "• Step 1: triangular."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex series.",
              "solvedExample": "Problem: 4,9,25,49,121,?\n\n• Step 1: prime squares.\n• Step 2: 169.",
              "trap": "Prime squares."
            },
            "practice": [
              {
                "q": "Next: 8,27,64,125,?",
                "options": [
                  "216",
                  "196",
                  "256",
                  "1000"
                ],
                "ans": 0,
                "exp": "• Step 1: 6³=216."
              },
              {
                "q": "Next: 2,6,12,20,?",
                "options": [
                  "30",
                  "28",
                  "32",
                  "26"
                ],
                "ans": 0,
                "exp": "• Step 1: 30."
              },
              {
                "q": "Next: 1,1,2,3,5,?",
                "options": [
                  "8",
                  "7",
                  "6",
                  "9"
                ],
                "ans": 0,
                "exp": "• Step 1: Fibonacci."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "REAS_04",
    "subject": "Reasoning",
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
        "title": "Chapter #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Blood relations: family tree.\n• Father/Mother = parent.\n• Brother/Sister = sibling.\n• Plus/Minus gender code: + male, - female.",
              "solvedExample": "Sawal: A is father of B, B is mother of C. A ka relation C se?\n\n• Step 1: A father of B.\n• Step 2: B mother of C.\n• Step 3: A grandfather of C.",
              "trap": "Generation skip."
            },
            "practice": [
              {
                "q": "If X is brother of Y, Y is sister of Z, X ka relation Z se?",
                "options": [
                  "brother",
                  "sister",
                  "father",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• Step 1: X brother."
              },
              {
                "q": "Pointing: 'He is son of my father's only daughter' = ?",
                "options": [
                  "nephew",
                  "son",
                  "brother",
                  "uncle"
                ],
                "ans": 1,
                "exp": "• Step 1: father's only daughter = sister; her son = nephew? Actually son of sister = nephew. Wait: 'my father's only daughter' = me (if I'm female) or sister. If male speaker, father's only daughter = sister, her son = nephew. Hmm. Standard answer nephew."
              },
              {
                "q": "A's mother is B's sister. A ka relation B se?",
                "options": [
                  "nephew",
                  "son",
                  "brother",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• Step 1: B's sister is A's mother → A is nephew of B."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Generation tree with codes.\n• + = male, - = female.\n• Pointing questions.",
              "solvedExample": "Sawal: Code + - + ?\n\n• Step 1: + male.\n• Step 2: - female.\n• Step 3: + male.",
              "trap": "Gender code mix."
            },
            "practice": [
              {
                "q": "If A+B means A is father of B, A-B means A is mother of B. A+B-C means?",
                "options": [
                  "A father of B, B mother of C",
                  "A mother of B, B father of C",
                  "A father of B, B father of C",
                  "A mother of B, B mother of C"
                ],
                "ans": 0,
                "exp": "• Step 1: + father, - mother."
              },
              {
                "q": "Pointing: 'She is daughter of my grandfather's only son' = ?",
                "options": [
                  "sister",
                  "daughter",
                  "niece",
                  "cousin"
                ],
                "ans": 0,
                "exp": "• Step 1: grandfather's only son = father; his daughter = sister."
              },
              {
                "q": "A is son of B, B is daughter of C. A ka relation C se?",
                "options": [
                  "grandson",
                  "granddaughter",
                  "son",
                  "nephew"
                ],
                "ans": 0,
                "exp": "• Step 1: B daughter of C → C is grandparent; A son → grandson."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex family trees with multiple generations.",
              "solvedExample": "Sawal: A is father of B and C. D is daughter of C. E is son of D. A ka relation E se?\n\n• Step 1: A father of C.\n• Step 2: C mother of D (female).\n• Step 3: D mother of E.\n• Step 4: A grandfather of E.",
              "trap": "Gender inference."
            },
            "practice": [
              {
                "q": "Pointing: 'He is son of my mother's only brother' = ?",
                "options": [
                  "cousin",
                  "nephew",
                  "brother",
                  "son"
                ],
                "ans": 0,
                "exp": "• Step 1: mother's brother = uncle; his son = cousin."
              },
              {
                "q": "A is brother of B. B is mother of C. C is sister of D. A ka relation D se?",
                "options": [
                  "uncle",
                  "father",
                  "brother",
                  "nephew"
                ],
                "ans": 0,
                "exp": "• Step 1: A brother of B (mother of C,D) → A uncle of D."
              },
              {
                "q": "If P is father of Q, Q is brother of R, R is mother of S. P ka relation S se?",
                "options": [
                  "grandfather",
                  "grandmother",
                  "father",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• Step 1: P father of Q,R; R mother of S → P grandfather of S."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "Blood relations: family tree.\n• Father/Mother = parent.\n• Brother/Sister = sibling.\n• Plus/Minus gender code.",
              "solvedExample": "प्रश्न: A is father of B, B is mother of C. A ka relation C se?\n\n• चरण 1: A father of B.\n• चरण 2: B mother of C.\n• चरण 3: A grandfather of C.",
              "trap": "Generation skip."
            },
            "practice": [
              {
                "q": "If X is brother of Y, Y is sister of Z, X ka relation Z se?",
                "options": [
                  "brother",
                  "sister",
                  "father",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• चरण 1: X brother."
              },
              {
                "q": "Pointing: 'He is son of my father's only daughter' = ?",
                "options": [
                  "nephew",
                  "son",
                  "brother",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• चरण 1: nephew."
              },
              {
                "q": "A's mother is B's sister. A ka relation B se?",
                "options": [
                  "nephew",
                  "son",
                  "brother",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• चरण 1: nephew."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल",
            "lesson": {
              "concept": "Generation tree with codes.",
              "solvedExample": "प्रश्न: Code + - + ?\n\n• चरण 1: + male.\n• चरण 2: - female.",
              "trap": "Gender code mix."
            },
            "practice": [
              {
                "q": "If A+B means A is father of B, A-B means A is mother of B. A+B-C means?",
                "options": [
                  "A father of B, B mother of C",
                  "A mother of B, B father of C",
                  "A father of B, B father of C",
                  "A mother of B, B mother of C"
                ],
                "ans": 0,
                "exp": "• चरण 1: + father, - mother."
              },
              {
                "q": "Pointing: 'She is daughter of my grandfather's only son' = ?",
                "options": [
                  "sister",
                  "daughter",
                  "niece",
                  "cousin"
                ],
                "ans": 0,
                "exp": "• चरण 1: sister."
              },
              {
                "q": "A is son of B, B is daughter of C. A ka relation C se?",
                "options": [
                  "grandson",
                  "granddaughter",
                  "son",
                  "nephew"
                ],
                "ans": 0,
                "exp": "• चरण 1: grandson."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल",
            "lesson": {
              "concept": "Complex family trees.",
              "solvedExample": "प्रश्न: A is father of B and C. D is daughter of C. E is son of D. A ka relation E se?\n\n• चरण 1: grandfather of E.",
              "trap": "Gender inference."
            },
            "practice": [
              {
                "q": "Pointing: 'He is son of my mother's only brother' = ?",
                "options": [
                  "cousin",
                  "nephew",
                  "brother",
                  "son"
                ],
                "ans": 0,
                "exp": "• चरण 1: cousin."
              },
              {
                "q": "A is brother of B. B is mother of C. C is sister of D. A ka relation D se?",
                "options": [
                  "uncle",
                  "father",
                  "brother",
                  "nephew"
                ],
                "ans": 0,
                "exp": "• चरण 1: uncle."
              },
              {
                "q": "If P is father of Q, Q is brother of R, R is mother of S. P ka relation S se?",
                "options": [
                  "grandfather",
                  "grandmother",
                  "father",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• चरण 1: grandfather."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #4: Blood Relations (Generation Tree, Plus/Minus Gender Code & Pointing Questions)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Blood relations: family tree.\n• Father/Mother = parent.\n• Brother/Sister = sibling.\n• Plus/Minus gender code.",
              "solvedExample": "Problem: A is father of B, B is mother of C. A's relation to C?\n\n• Step 1: A father of B.\n• Step 2: B mother of C.\n• Step 3: A grandfather of C.",
              "trap": "Generation skip."
            },
            "practice": [
              {
                "q": "If X is brother of Y, Y is sister of Z, X's relation to Z?",
                "options": [
                  "brother",
                  "sister",
                  "father",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• Step 1: brother."
              },
              {
                "q": "Pointing: 'He is son of my father's only daughter' = ?",
                "options": [
                  "nephew",
                  "son",
                  "brother",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• Step 1: nephew."
              },
              {
                "q": "A's mother is B's sister. A's relation to B?",
                "options": [
                  "nephew",
                  "son",
                  "brother",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• Step 1: nephew."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Generation tree with codes.",
              "solvedExample": "Problem: Code + - + ?\n\n• Step 1: + male.\n• Step 2: - female.",
              "trap": "Gender code mix."
            },
            "practice": [
              {
                "q": "If A+B means A is father of B, A-B means A is mother of B. A+B-C means?",
                "options": [
                  "A father of B, B mother of C",
                  "A mother of B, B father of C",
                  "A father of B, B father of C",
                  "A mother of B, B mother of C"
                ],
                "ans": 0,
                "exp": "• Step 1: + father, - mother."
              },
              {
                "q": "Pointing: 'She is daughter of my grandfather's only son' = ?",
                "options": [
                  "sister",
                  "daughter",
                  "niece",
                  "cousin"
                ],
                "ans": 0,
                "exp": "• Step 1: sister."
              },
              {
                "q": "A is son of B, B is daughter of C. A's relation to C?",
                "options": [
                  "grandson",
                  "granddaughter",
                  "son",
                  "nephew"
                ],
                "ans": 0,
                "exp": "• Step 1: grandson."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex family trees.",
              "solvedExample": "Problem: A is father of B and C. D is daughter of C. E is son of D. A's relation to E?\n\n• Step 1: grandfather of E.",
              "trap": "Gender inference."
            },
            "practice": [
              {
                "q": "Pointing: 'He is son of my mother's only brother' = ?",
                "options": [
                  "cousin",
                  "nephew",
                  "brother",
                  "son"
                ],
                "ans": 0,
                "exp": "• Step 1: cousin."
              },
              {
                "q": "A is brother of B. B is mother of C. C is sister of D. A's relation to D?",
                "options": [
                  "uncle",
                  "father",
                  "brother",
                  "nephew"
                ],
                "ans": 0,
                "exp": "• Step 1: uncle."
              },
              {
                "q": "If P is father of Q, Q is brother of R, R is mother of S. P's relation to S?",
                "options": [
                  "grandfather",
                  "grandmother",
                  "father",
                  "uncle"
                ],
                "ans": 0,
                "exp": "• Step 1: grandfather."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "ENG_03",
    "subject": "English",
    "exams": [
      "SSC CGL / CHSL",
      "Banking (IBPS / SBI)",
      "Foundation (School / Beginner)"
    ],
    "day": 2,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #3: Tenses Core Rules (Present Perfect vs Simple Past with Yesterday/Ago/Since/For)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Simple Past: completed action (Yesterday, Ago).\n• Present Perfect: result matters (Since, For, Just, Already, Yet).\n• Keywords decide tense.",
              "solvedExample": "Sawal: 'I have lived here since 2010.' vs 'I lived here in 2010.'\n\n• Step 1: since → Present Perfect.\n• Step 2: in 2010 → Simple Past.",
              "trap": "Since/For with Simple Past wrong."
            },
            "practice": [
              {
                "q": "I ___ this book yesterday.",
                "options": [
                  "read",
                  "have read",
                  "had read",
                  "am reading"
                ],
                "ans": 0,
                "exp": "• Step 1: yesterday → Simple Past."
              },
              {
                "q": "She ___ here for 5 years.",
                "options": [
                  "has lived",
                  "lived",
                  "was living",
                  "lives"
                ],
                "ans": 0,
                "exp": "• Step 1: for 5 years → Present Perfect."
              },
              {
                "q": "They ___ already left.",
                "options": [
                  "have",
                  "had",
                  "did",
                  "were"
                ],
                "ans": 0,
                "exp": "• Step 1: already → Present Perfect."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Since vs For: Since = point in time, For = duration.\n• Just/Already/Yet → Present Perfect.",
              "solvedExample": "Sawal: 'I have just finished.' vs 'I finished just now.'\n\n• Step 1: have just → Present Perfect.\n• Step 2: just now → Simple Past.",
              "trap": "Just vs just now."
            },
            "practice": [
              {
                "q": "He has been working ___ 9 AM.",
                "options": [
                  "since",
                  "for",
                  "from",
                  "at"
                ],
                "ans": 0,
                "exp": "• Step 1: point in time → since."
              },
              {
                "q": "I have known her ___ 3 years.",
                "options": [
                  "for",
                  "since",
                  "from",
                  "at"
                ],
                "ans": 0,
                "exp": "• Step 1: duration → for."
              },
              {
                "q": "She ___ the movie yet.",
                "options": [
                  "hasn't seen",
                  "didn't see",
                  "didn't saw",
                  "hasn't saw"
                ],
                "ans": 0,
                "exp": "• Step 1: yet → Present Perfect."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Mixed tenses in complex sentences.",
              "solvedExample": "Sawal: 'By the time he arrived, she had left.'\n\n• Step 1: Past Perfect for earlier action.\n• Step 2: Simple Past for later.",
              "trap": "Sequence of tenses."
            },
            "practice": [
              {
                "q": "When I reached, the train ___ .",
                "options": [
                  "had left",
                  "has left",
                  "left",
                  "was leaving"
                ],
                "ans": 0,
                "exp": "• Step 1: earlier → Past Perfect."
              },
              {
                "q": "She said she ___ the book.",
                "options": [
                  "had read",
                  "has read",
                  "read",
                  "was reading"
                ],
                "ans": 0,
                "exp": "• Step 1: reported speech → Past Perfect."
              },
              {
                "q": "I ___ in Delhi since 2015.",
                "options": [
                  "have lived",
                  "lived",
                  "am living",
                  "was living"
                ],
                "ans": 0,
                "exp": "• Step 1: since → Present Perfect."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #3: Tenses Core Rules (Present Perfect vs Simple Past)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "Simple Past: completed action (Yesterday, Ago).\n• Present Perfect: result matters (Since, For, Just, Already, Yet).",
              "solvedExample": "प्रश्न: 'I have lived here since 2010.'\n\n• चरण 1: since → Present Perfect.",
              "trap": "Since/For with Simple Past wrong."
            },
            "practice": [
              {
                "q": "I ___ this book yesterday.",
                "options": [
                  "read",
                  "have read",
                  "had read",
                  "am reading"
                ],
                "ans": 0,
                "exp": "• चरण 1: yesterday → Simple Past."
              },
              {
                "q": "She ___ here for 5 years.",
                "options": [
                  "has lived",
                  "lived",
                  "was living",
                  "lives"
                ],
                "ans": 0,
                "exp": "• चरण 1: for 5 years → Present Perfect."
              },
              {
                "q": "They ___ already left.",
                "options": [
                  "have",
                  "had",
                  "did",
                  "were"
                ],
                "ans": 0,
                "exp": "• चरण 1: already → Present Perfect."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल",
            "lesson": {
              "concept": "Since vs For.",
              "solvedExample": "प्रश्न: 'I have just finished.' vs 'I finished just now.'\n\n• चरण 1: have just → Present Perfect.",
              "trap": "Just vs just now."
            },
            "practice": [
              {
                "q": "He has been working ___ 9 AM.",
                "options": [
                  "since",
                  "for",
                  "from",
                  "at"
                ],
                "ans": 0,
                "exp": "• चरण 1: since."
              },
              {
                "q": "I have known her ___ 3 years.",
                "options": [
                  "for",
                  "since",
                  "from",
                  "at"
                ],
                "ans": 0,
                "exp": "• चरण 1: for."
              },
              {
                "q": "She ___ the movie yet.",
                "options": [
                  "hasn't seen",
                  "didn't see",
                  "didn't saw",
                  "hasn't saw"
                ],
                "ans": 0,
                "exp": "• चरण 1: yet → Present Perfect."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल",
            "lesson": {
              "concept": "Mixed tenses.",
              "solvedExample": "प्रश्न: 'By the time he arrived, she had left.'\n\n• चरण 1: Past Perfect.",
              "trap": "Sequence."
            },
            "practice": [
              {
                "q": "When I reached, the train ___ .",
                "options": [
                  "had left",
                  "has left",
                  "left",
                  "was leaving"
                ],
                "ans": 0,
                "exp": "• चरण 1: had left."
              },
              {
                "q": "She said she ___ the book.",
                "options": [
                  "had read",
                  "has read",
                  "read",
                  "was reading"
                ],
                "ans": 0,
                "exp": "• चरण 1: had read."
              },
              {
                "q": "I ___ in Delhi since 2015.",
                "options": [
                  "have lived",
                  "lived",
                  "am living",
                  "was living"
                ],
                "ans": 0,
                "exp": "• चरण 1: have lived."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #3: Tenses Core Rules (Present Perfect vs Simple Past)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Simple Past: completed action.\n• Present Perfect: result matters.",
              "solvedExample": "Problem: 'I have lived here since 2010.'\n\n• Step 1: since → Present Perfect.",
              "trap": "Since/For with Simple Past wrong."
            },
            "practice": [
              {
                "q": "I ___ this book yesterday.",
                "options": [
                  "read",
                  "have read",
                  "had read",
                  "am reading"
                ],
                "ans": 0,
                "exp": "• Step 1: yesterday → Simple Past."
              },
              {
                "q": "She ___ here for 5 years.",
                "options": [
                  "has lived",
                  "lived",
                  "was living",
                  "lives"
                ],
                "ans": 0,
                "exp": "• Step 1: for 5 years → Present Perfect."
              },
              {
                "q": "They ___ already left.",
                "options": [
                  "have",
                  "had",
                  "did",
                  "were"
                ],
                "ans": 0,
                "exp": "• Step 1: already → Present Perfect."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Since vs For.",
              "solvedExample": "Problem: 'I have just finished.'\n\n• Step 1: have just → Present Perfect.",
              "trap": "Just vs just now."
            },
            "practice": [
              {
                "q": "He has been working ___ 9 AM.",
                "options": [
                  "since",
                  "for",
                  "from",
                  "at"
                ],
                "ans": 0,
                "exp": "• Step 1: since."
              },
              {
                "q": "I have known her ___ 3 years.",
                "options": [
                  "for",
                  "since",
                  "from",
                  "at"
                ],
                "ans": 0,
                "exp": "• Step 1: for."
              },
              {
                "q": "She ___ the movie yet.",
                "options": [
                  "hasn't seen",
                  "didn't see",
                  "didn't saw",
                  "hasn't saw"
                ],
                "ans": 0,
                "exp": "• Step 1: yet → Present Perfect."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Mixed tenses.",
              "solvedExample": "Problem: 'By the time he arrived, she had left.'\n\n• Step 1: Past Perfect.",
              "trap": "Sequence."
            },
            "practice": [
              {
                "q": "When I reached, the train ___ .",
                "options": [
                  "had left",
                  "has left",
                  "left",
                  "was leaving"
                ],
                "ans": 0,
                "exp": "• Step 1: had left."
              },
              {
                "q": "She said she ___ the book.",
                "options": [
                  "had read",
                  "has read",
                  "read",
                  "was reading"
                ],
                "ans": 0,
                "exp": "• Step 1: had read."
              },
              {
                "q": "I ___ in Delhi since 2015.",
                "options": [
                  "have lived",
                  "lived",
                  "am living",
                  "was living"
                ],
                "ans": 0,
                "exp": "• Step 1: have lived."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "ENG_04",
    "subject": "English",
    "exams": [
      "SSC CGL / CHSL",
      "Banking (IBPS / SBI)",
      "Foundation (School / Beginner)"
    ],
    "day": 2,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "One-word substitutions: replace phrase with single word.\n• Autobiography: life story written by self.\n• Bibliophile: book lover.\n• Philanthropist: lover of mankind.",
              "solvedExample": "Sawal: 'A person who loves books' = ?\n\n• Step 1: book lover.\n• Step 2: Bibliophile.",
              "trap": "Bibliophile vs Bibliographer."
            },
            "practice": [
              {
                "q": "One word for 'Life story written by self'?",
                "options": [
                  "Autobiography",
                  "Biography",
                  "Memoir",
                  "Diary"
                ],
                "ans": 0,
                "exp": "• Step 1: autobiography."
              },
              {
                "q": "One word for 'Lover of mankind'?",
                "options": [
                  "Philanthropist",
                  "Misanthrope",
                  "Altruist",
                  "Humanist"
                ],
                "ans": 0,
                "exp": "• Step 1: philanthropist."
              },
              {
                "q": "One word for 'Fear of water'?",
                "options": [
                  "Hydrophobia",
                  "Aquaphobia",
                  "Claustrophobia",
                  "Acrophobia"
                ],
                "ans": 0,
                "exp": "• Step 1: hydrophobia."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Idioms: phrase with figurative meaning.\n• Bite the bullet: face difficulty.\n• Break the ice: start conversation.",
              "solvedExample": "Sawal: 'Bite the bullet' ka matlab?\n\n• Step 1: face difficulty bravely.",
              "trap": "Literal vs figurative."
            },
            "practice": [
              {
                "q": "'Break the ice' ka matlab?",
                "options": [
                  "Start conversation",
                  "Break something",
                  "Cool down",
                  "Freeze"
                ],
                "ans": 0,
                "exp": "• Step 1: start conversation."
              },
              {
                "q": "One word for 'Government by the people'?",
                "options": [
                  "Democracy",
                  "Autocracy",
                  "Oligarchy",
                  "Monarchy"
                ],
                "ans": 0,
                "exp": "• Step 1: democracy."
              },
              {
                "q": "One word for 'Study of insects'?",
                "options": [
                  "Entomology",
                  "Etymology",
                  "Ecology",
                  "Ornithology"
                ],
                "ans": 0,
                "exp": "• Step 1: entomology."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Advanced substitutions & idioms.",
              "solvedExample": "Sawal: 'A person who can use both hands equally' = ?\n\n• Step 1: ambidextrous.",
              "trap": "Ambidextrous vs ambivalent."
            },
            "practice": [
              {
                "q": "One word for 'Killing of a king'?",
                "options": [
                  "Regicide",
                  "Homicide",
                  "Suicide",
                  "Patricide"
                ],
                "ans": 0,
                "exp": "• Step 1: regicide."
              },
              {
                "q": "Idiom 'Spill the beans' means?",
                "options": [
                  "Reveal secret",
                  "Cook beans",
                  "Waste food",
                  "Make mess"
                ],
                "ans": 0,
                "exp": "• Step 1: reveal secret."
              },
              {
                "q": "One word for 'A place where bees are kept'?",
                "options": [
                  "Apiary",
                  "Aquarium",
                  "Aviary",
                  "Sanctuary"
                ],
                "ans": 0,
                "exp": "• Step 1: apiary."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "One-word substitutions.\n• Autobiography: self life story.\n• Bibliophile: book lover.\n• Philanthropist: mankind lover.",
              "solvedExample": "प्रश्न: 'A person who loves books' = ?\n\n• चरण 1: Bibliophile.",
              "trap": "Bibliophile vs Bibliographer."
            },
            "practice": [
              {
                "q": "One word for 'Life story written by self'?",
                "options": [
                  "Autobiography",
                  "Biography",
                  "Memoir",
                  "Diary"
                ],
                "ans": 0,
                "exp": "• चरण 1: autobiography."
              },
              {
                "q": "One word for 'Lover of mankind'?",
                "options": [
                  "Philanthropist",
                  "Misanthrope",
                  "Altruist",
                  "Humanist"
                ],
                "ans": 0,
                "exp": "• चरण 1: philanthropist."
              },
              {
                "q": "One word for 'Fear of water'?",
                "options": [
                  "Hydrophobia",
                  "Aquaphobia",
                  "Claustrophobia",
                  "Acrophobia"
                ],
                "ans": 0,
                "exp": "• चरण 1: hydrophobia."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल",
            "lesson": {
              "concept": "Idioms.",
              "solvedExample": "प्रश्न: 'Bite the bullet' ka matlab?\n\n• चरण 1: face difficulty bravely.",
              "trap": "Literal vs figurative."
            },
            "practice": [
              {
                "q": "'Break the ice' ka matlab?",
                "options": [
                  "Start conversation",
                  "Break something",
                  "Cool down",
                  "Freeze"
                ],
                "ans": 0,
                "exp": "• चरण 1: start conversation."
              },
              {
                "q": "One word for 'Government by the people'?",
                "options": [
                  "Democracy",
                  "Autocracy",
                  "Oligarchy",
                  "Monarchy"
                ],
                "ans": 0,
                "exp": "• चरण 1: democracy."
              },
              {
                "q": "One word for 'Study of insects'?",
                "options": [
                  "Entomology",
                  "Etymology",
                  "Ecology",
                  "Ornithology"
                ],
                "ans": 0,
                "exp": "• चरण 1: entomology."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल",
            "lesson": {
              "concept": "Advanced substitutions & idioms.",
              "solvedExample": "प्रश्न: 'A person who can use both hands equally' = ?\n\n• चरण 1: ambidextrous.",
              "trap": "Ambidextrous vs ambivalent."
            },
            "practice": [
              {
                "q": "One word for 'Killing of a king'?",
                "options": [
                  "Regicide",
                  "Homicide",
                  "Suicide",
                  "Patricide"
                ],
                "ans": 0,
                "exp": "• चरण 1: regicide."
              },
              {
                "q": "Idiom 'Spill the beans' means?",
                "options": [
                  "Reveal secret",
                  "Cook beans",
                  "Waste food",
                  "Make mess"
                ],
                "ans": 0,
                "exp": "• चरण 1: reveal secret."
              },
              {
                "q": "One word for 'A place where bees are kept'?",
                "options": [
                  "Apiary",
                  "Aquarium",
                  "Aviary",
                  "Sanctuary"
                ],
                "ans": 0,
                "exp": "• चरण 1: apiary."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #4: Top 15 High-Frequency SSC One-Word Substitutions & Idioms",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "One-word substitutions.\n• Autobiography, Bibliophile, Philanthropist.",
              "solvedExample": "Problem: 'A person who loves books' = ?\n\n• Step 1: Bibliophile.",
              "trap": "Bibliophile vs Bibliographer."
            },
            "practice": [
              {
                "q": "One word for 'Life story written by self'?",
                "options": [
                  "Autobiography",
                  "Biography",
                  "Memoir",
                  "Diary"
                ],
                "ans": 0,
                "exp": "• Step 1: autobiography."
              },
              {
                "q": "One word for 'Lover of mankind'?",
                "options": [
                  "Philanthropist",
                  "Misanthrope",
                  "Altruist",
                  "Humanist"
                ],
                "ans": 0,
                "exp": "• Step 1: philanthropist."
              },
              {
                "q": "One word for 'Fear of water'?",
                "options": [
                  "Hydrophobia",
                  "Aquaphobia",
                  "Claustrophobia",
                  "Acrophobia"
                ],
                "ans": 0,
                "exp": "• Step 1: hydrophobia."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Idioms.",
              "solvedExample": "Problem: 'Bite the bullet' means?\n\n• Step 1: face difficulty bravely.",
              "trap": "Literal vs figurative."
            },
            "practice": [
              {
                "q": "'Break the ice' means?",
                "options": [
                  "Start conversation",
                  "Break something",
                  "Cool down",
                  "Freeze"
                ],
                "ans": 0,
                "exp": "• Step 1: start conversation."
              },
              {
                "q": "One word for 'Government by the people'?",
                "options": [
                  "Democracy",
                  "Autocracy",
                  "Oligarchy",
                  "Monarchy"
                ],
                "ans": 0,
                "exp": "• Step 1: democracy."
              },
              {
                "q": "One word for 'Study of insects'?",
                "options": [
                  "Entomology",
                  "Etymology",
                  "Ecology",
                  "Ornithology"
                ],
                "ans": 0,
                "exp": "• Step 1: entomology."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Advanced substitutions & idioms.",
              "solvedExample": "Problem: 'A person who can use both hands equally' = ?\n\n• Step 1: ambidextrous.",
              "trap": "Ambidextrous vs ambivalent."
            },
            "practice": [
              {
                "q": "One word for 'Killing of a king'?",
                "options": [
                  "Regicide",
                  "Homicide",
                  "Suicide",
                  "Patricide"
                ],
                "ans": 0,
                "exp": "• Step 1: regicide."
              },
              {
                "q": "Idiom 'Spill the beans' means?",
                "options": [
                  "Reveal secret",
                  "Cook beans",
                  "Waste food",
                  "Make mess"
                ],
                "ans": 0,
                "exp": "• Step 1: reveal secret."
              },
              {
                "q": "One word for 'A place where bees are kept'?",
                "options": [
                  "Apiary",
                  "Aquarium",
                  "Aviary",
                  "Sanctuary"
                ],
                "ans": 0,
                "exp": "• Step 1: apiary."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "HIN_03",
    "subject": "Hindi",
    "exams": [
      "State Police / SSC GD",
      "Foundation (School / Beginner)"
    ],
    "day": 2,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #3: Sandhi (Swar Sandhi ke 5 Bhed: Dirgha, Gun, Vriddhi, Yan, Ayadi)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Sandhi = do shabdon ka milna.\n• Swar Sandhi: vowels milte hain.\n• 5 bhed: Dirgha, Gun, Vriddhi, Yan, Ayadi.",
              "solvedExample": "Sawal: 'deva + aalaya' = ?\n\n• Step 1: a + a = aa (Dirgha).\n• Step 2: devaalaya.",
              "trap": "Dirgha vs Gun."
            },
            "practice": [
              {
                "q": "Swar Sandhi ka ek bhed?",
                "options": [
                  "Dirgha",
                  "Vyanjan",
                  "Visarga",
                  "None"
                ],
                "ans": 0,
                "exp": "• Step 1: Dirgha."
              },
              {
                "q": "'Ram + aayana' sandhi?",
                "options": [
                  "Raamaayana",
                  "Ramayana",
                  "Raamyana",
                  "Ramayan"
                ],
                "ans": 0,
                "exp": "• Step 1: a+a=aa."
              },
              {
                "q": "Gun Sandhi ka udaharan?",
                "options": [
                  "agni + ish = agnish",
                  "dev + indra",
                  "ram + aayana",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: i+ish → ish (Gun)."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Vriddhi, Yan, Ayadi sandhi.",
              "solvedExample": "Sawal: 'sati + ish' = ?\n\n• Step 1: i + ish → (Vriddhi) aish.\n• Step 2: satyaish? Actually 'satesh'.",
              "trap": "Vriddhi vs Gun."
            },
            "practice": [
              {
                "q": "Vriddhi sandhi example?",
                "options": [
                  "pitru + aashram",
                  "dev + indra",
                  "ram + aayana",
                  "agni + ish"
                ],
                "ans": 0,
                "exp": "• Step 1: u+a → (Vriddhi) av."
              },
              {
                "q": "Yan sandhi example?",
                "options": [
                  "dev + indra = devendra",
                  "ram + aayana",
                  "agni + ish",
                  "pitru + aashram"
                ],
                "ans": 0,
                "exp": "• Step 1: e+i → y."
              },
              {
                "q": "Ayadi sandhi example?",
                "options": [
                  "iti + evam",
                  "dev + indra",
                  "ram + aayana",
                  "agni + ish"
                ],
                "ans": 0,
                "exp": "• Step 1: i+e → ay."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex sandhi in words.",
              "solvedExample": "Sawal: 'guru + uchit' = ?\n\n• Step 1: u+u → (Dirgha) uu.\n• Step 2: guruuchit.",
              "trap": "Dirgha vs Gun."
            },
            "practice": [
              {
                "q": "'ati + uttam' sandhi?",
                "options": [
                  "atyuttam",
                  "atiuttam",
                  "atyutam",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: i+u → y (Yan)."
              },
              {
                "q": "'su + aagat' sandhi?",
                "options": [
                  "svaagat",
                  "suagat",
                  "suvaagat",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: u+a → (Gun) va."
              },
              {
                "q": "'prati + ek' sandhi?",
                "options": [
                  "pratyek",
                  "pratiek",
                  "pratiyek",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: i+e → y."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #3: संधि (स्वर संधि के 5 भेद: दीर्घ, गुण, वृद्धि, यण, आयादि)",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "संधि = दो शब्दों का मिलन.\n• स्वर संधि: vowels मिलते हैं.\n• 5 भेद: दीर्घ, गुण, वृद्धि, यण, आयादि.",
              "solvedExample": "प्रश्न: 'deva + aalaya' = ?\n\n• चरण 1: a + a = aa (दीर्घ).\n• चरण 2: devaalaya.",
              "trap": "दीर्घ vs गुण."
            },
            "practice": [
              {
                "q": "स्वर संधि का एक भेद?",
                "options": [
                  "दीर्घ",
                  "व्यंजन",
                  "विसर्ग",
                  "None"
                ],
                "ans": 0,
                "exp": "• चरण 1: दीर्घ."
              },
              {
                "q": "'Ram + aayana' sandhi?",
                "options": [
                  "Raamaayana",
                  "Ramayana",
                  "Raamyana",
                  "Ramayan"
                ],
                "ans": 0,
                "exp": "• चरण 1: a+a=aa."
              },
              {
                "q": "Gun Sandhi ka udaharan?",
                "options": [
                  "agni + ish = agnish",
                  "dev + indra",
                  "ram + aayana",
                  "none"
                ],
                "ans": 0,
                "exp": "• चरण 1: i+ish → ish (Gun)."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल",
            "lesson": {
              "concept": "वृद्धि, यण, आयादि संधि.",
              "solvedExample": "प्रश्न: 'sati + ish' = ?\n\n• चरण 1: i + ish → (वृद्धि) aish.",
              "trap": "वृद्धि vs गुण."
            },
            "practice": [
              {
                "q": "Vriddhi sandhi example?",
                "options": [
                  "pitru + aashram",
                  "dev + indra",
                  "ram + aayana",
                  "agni + ish"
                ],
                "ans": 0,
                "exp": "• चरण 1: u+a → av."
              },
              {
                "q": "Yan sandhi example?",
                "options": [
                  "dev + indra = devendra",
                  "ram + aayana",
                  "agni + ish",
                  "pitru + aashram"
                ],
                "ans": 0,
                "exp": "• चरण 1: e+i → y."
              },
              {
                "q": "Ayadi sandhi example?",
                "options": [
                  "iti + evam",
                  "dev + indra",
                  "ram + aayana",
                  "agni + ish"
                ],
                "ans": 0,
                "exp": "• चरण 1: i+e → ay."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल",
            "lesson": {
              "concept": "Complex sandhi.",
              "solvedExample": "प्रश्न: 'guru + uchit' = ?\n\n• चरण 1: u+u → (दीर्घ) uu.\n• चरण 2: guruuchit.",
              "trap": "दीर्घ vs गुण."
            },
            "practice": [
              {
                "q": "'ati + uttam' sandhi?",
                "options": [
                  "atyuttam",
                  "atiuttam",
                  "atyutam",
                  "none"
                ],
                "ans": 0,
                "exp": "• चरण 1: i+u → y."
              },
              {
                "q": "'su + aagat' sandhi?",
                "options": [
                  "svaagat",
                  "suagat",
                  "suvaagat",
                  "none"
                ],
                "ans": 0,
                "exp": "• चरण 1: u+a → va."
              },
              {
                "q": "'prati + ek' sandhi?",
                "options": [
                  "pratyek",
                  "pratiek",
                  "pratiyek",
                  "none"
                ],
                "ans": 0,
                "exp": "• चरण 1: i+e → y."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #3: Sandhi (Swar Sandhi ke 5 Bhed)",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Sandhi = joining of two words.\n• Swar Sandhi: vowels combine.\n• 5 types: Dirgha, Gun, Vriddhi, Yan, Ayadi.",
              "solvedExample": "Problem: 'deva + aalaya' = ?\n\n• Step 1: a + a = aa (Dirgha).\n• Step 2: devaalaya.",
              "trap": "Dirgha vs Gun."
            },
            "practice": [
              {
                "q": "One type of Swar Sandhi?",
                "options": [
                  "Dirgha",
                  "Vyanjan",
                  "Visarga",
                  "None"
                ],
                "ans": 0,
                "exp": "• Step 1: Dirgha."
              },
              {
                "q": "'Ram + aayana' sandhi?",
                "options": [
                  "Raamaayana",
                  "Ramayana",
                  "Raamyana",
                  "Ramayan"
                ],
                "ans": 0,
                "exp": "• Step 1: a+a=aa."
              },
              {
                "q": "Gun Sandhi example?",
                "options": [
                  "agni + ish = agnish",
                  "dev + indra",
                  "ram + aayana",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: i+ish → ish (Gun)."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Vriddhi, Yan, Ayadi sandhi.",
              "solvedExample": "Problem: 'sati + ish' = ?\n\n• Step 1: i + ish → (Vriddhi) aish.",
              "trap": "Vriddhi vs Gun."
            },
            "practice": [
              {
                "q": "Vriddhi sandhi example?",
                "options": [
                  "pitru + aashram",
                  "dev + indra",
                  "ram + aayana",
                  "agni + ish"
                ],
                "ans": 0,
                "exp": "• Step 1: u+a → av."
              },
              {
                "q": "Yan sandhi example?",
                "options": [
                  "dev + indra = devendra",
                  "ram + aayana",
                  "agni + ish",
                  "pitru + aashram"
                ],
                "ans": 0,
                "exp": "• Step 1: e+i → y."
              },
              {
                "q": "Ayadi sandhi example?",
                "options": [
                  "iti + evam",
                  "dev + indra",
                  "ram + aayana",
                  "agni + ish"
                ],
                "ans": 0,
                "exp": "• Step 1: i+e → ay."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Complex sandhi.",
              "solvedExample": "Problem: 'guru + uchit' = ?\n\n• Step 1: u+u → (Dirgha) uu.",
              "trap": "Dirgha vs Gun."
            },
            "practice": [
              {
                "q": "'ati + uttam' sandhi?",
                "options": [
                  "atyuttam",
                  "atiuttam",
                  "atyutam",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: i+u → y."
              },
              {
                "q": "'su + aagat' sandhi?",
                "options": [
                  "svaagat",
                  "suagat",
                  "suvaagat",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: u+a → va."
              },
              {
                "q": "'prati + ek' sandhi?",
                "options": [
                  "pratyek",
                  "pratiek",
                  "pratiyek",
                  "none"
                ],
                "ans": 0,
                "exp": "• Step 1: i+e → y."
              }
            ]
          }
        ]
      }
    }
  },
  {
    "id": "GK_03",
    "subject": "GK",
    "exams": [
      "SSC CGL / CHSL",
      "RRB NTPC / Group D",
      "State Police / SSC GD",
      "Foundation (School / Beginner)"
    ],
    "day": 2,
    "visualTool": "none",
    "content": {
      "hinglish": {
        "title": "Chapter #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Solar system: 8 planets.\n• Rotation: Earth spins on axis → day/night (24 hrs).\n• Revolution: Earth orbits Sun → year (365.25 days).\n• Latitudes: Equator (0°), Tropic of Cancer (23.5°N), Tropic of Capricorn (23.5°S), Arctic/Antarctic Circle (66.5°).",
              "solvedExample": "Sawal: Earth ka rotation period?\n\n• Step 1: 24 hours.\n• Step 2: day/night.",
              "trap": "Rotation vs Revolution."
            },
            "practice": [
              {
                "q": "Earth ka revolution period?",
                "options": [
                  "365.25 days",
                  "24 hours",
                  "27.3 days",
                  "365 days"
                ],
                "ans": 0,
                "exp": "• Step 1: 365.25 days."
              },
              {
                "q": "Tropic of Cancer kis latitude par hai?",
                "options": [
                  "23.5°N",
                  "23.5°S",
                  "0°",
                  "66.5°N"
                ],
                "ans": 0,
                "exp": "• Step 1: 23.5°N."
              },
              {
                "q": "Equator ka degree?",
                "options": [
                  "0°",
                  "23.5°",
                  "66.5°",
                  "90°"
                ],
                "ans": 0,
                "exp": "• Step 1: 0°."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Longitudes: Prime Meridian (0°), IST = GMT+5:30.\n• Time zones.",
              "solvedExample": "Sawal: IST ka GMT se difference?\n\n• Step 1: GMT+5:30.\n• Step 2: 5 hours 30 min.",
              "trap": "GMT vs IST."
            },
            "practice": [
              {
                "q": "Prime Meridian kis city se pass hota hai?",
                "options": [
                  "London (Greenwich)",
                  "Paris",
                  "New York",
                  "Tokyo"
                ],
                "ans": 0,
                "exp": "• Step 1: Greenwich."
              },
              {
                "q": "Earth ke kitne time zones hain?",
                "options": [
                  "24",
                  "12",
                  "360",
                  "60"
                ],
                "ans": 0,
                "exp": "• Step 1: 24."
              },
              {
                "q": "Arctic Circle latitude?",
                "options": [
                  "66.5°N",
                  "23.5°N",
                  "66.5°S",
                  "90°N"
                ],
                "ans": 0,
                "exp": "• Step 1: 66.5°N."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Advanced: seasons, solstices, equinoxes.",
              "solvedExample": "Sawal: Summer solstice kab hota hai?\n\n• Step 1: 21 June.\n• Step 2: longest day in NH.",
              "trap": "Solstice vs Equinox."
            },
            "practice": [
              {
                "q": "Winter solstice kab hota hai?",
                "options": [
                  "22 Dec",
                  "21 Jun",
                  "21 Mar",
                  "23 Sep"
                ],
                "ans": 0,
                "exp": "• Step 1: 22 Dec."
              },
              {
                "q": "Equinox kab hota hai?",
                "options": [
                  "21 Mar & 23 Sep",
                  "21 Jun & 22 Dec",
                  "1 Jan & 1 Jul",
                  "4 Jul & 25 Dec"
                ],
                "ans": 0,
                "exp": "• Step 1: 21 Mar & 23 Sep."
              },
              {
                "q": "Earth ka axis tilt?",
                "options": [
                  "23.5°",
                  "45°",
                  "66.5°",
                  "90°"
                ],
                "ans": 0,
                "exp": "• Step 1: 23.5°."
              }
            ]
          }
        ]
      },
      "hindi": {
        "title": "अध्याय #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes",
        "tiers": [
          {
            "tierName": "स्तर 1: बेसिक लेवल",
            "lesson": {
              "concept": "Solar system: 8 planets.\n• Rotation: 24 hrs → day/night.\n• Revolution: 365.25 days → year.\n• Latitudes: Equator 0°, Tropic of Cancer 23.5°N, Tropic of Capricorn 23.5°S, Arctic/Antarctic 66.5°.",
              "solvedExample": "प्रश्न: Earth ka rotation period?\n\n• चरण 1: 24 hours.\n• चरण 2: day/night.",
              "trap": "Rotation vs Revolution."
            },
            "practice": [
              {
                "q": "Earth ka revolution period?",
                "options": [
                  "365.25 days",
                  "24 hours",
                  "27.3 days",
                  "365 days"
                ],
                "ans": 0,
                "exp": "• चरण 1: 365.25 days."
              },
              {
                "q": "Tropic of Cancer kis latitude par hai?",
                "options": [
                  "23.5°N",
                  "23.5°S",
                  "0°",
                  "66.5°N"
                ],
                "ans": 0,
                "exp": "• चरण 1: 23.5°N."
              },
              {
                "q": "Equator ka degree?",
                "options": [
                  "0°",
                  "23.5°",
                  "66.5°",
                  "90°"
                ],
                "ans": 0,
                "exp": "• चरण 1: 0°."
              }
            ]
          },
          {
            "tierName": "स्तर 2: मीडियम लेवल",
            "lesson": {
              "concept": "Longitudes: Prime Meridian 0°, IST = GMT+5:30.",
              "solvedExample": "प्रश्न: IST ka GMT se difference?\n\n• चरण 1: GMT+5:30.",
              "trap": "GMT vs IST."
            },
            "practice": [
              {
                "q": "Prime Meridian kis city se pass hota hai?",
                "options": [
                  "London (Greenwich)",
                  "Paris",
                  "New York",
                  "Tokyo"
                ],
                "ans": 0,
                "exp": "• चरण 1: Greenwich."
              },
              {
                "q": "Earth ke kitne time zones hain?",
                "options": [
                  "24",
                  "12",
                  "360",
                  "60"
                ],
                "ans": 0,
                "exp": "• चरण 1: 24."
              },
              {
                "q": "Arctic Circle latitude?",
                "options": [
                  "66.5°N",
                  "23.5°N",
                  "66.5°S",
                  "90°N"
                ],
                "ans": 0,
                "exp": "• चरण 1: 66.5°N."
              }
            ]
          },
          {
            "tierName": "स्तर 3: एडवांस लेवल",
            "lesson": {
              "concept": "Advanced: seasons, solstices, equinoxes.",
              "solvedExample": "प्रश्न: Summer solstice kab hota hai?\n\n• चरण 1: 21 June.",
              "trap": "Solstice vs Equinox."
            },
            "practice": [
              {
                "q": "Winter solstice kab hota hai?",
                "options": [
                  "22 Dec",
                  "21 Jun",
                  "21 Mar",
                  "23 Sep"
                ],
                "ans": 0,
                "exp": "• चरण 1: 22 Dec."
              },
              {
                "q": "Equinox kab hota hai?",
                "options": [
                  "21 Mar & 23 Sep",
                  "21 Jun & 22 Dec",
                  "1 Jan & 1 Jul",
                  "4 Jul & 25 Dec"
                ],
                "ans": 0,
                "exp": "• चरण 1: 21 Mar & 23 Sep."
              },
              {
                "q": "Earth ka axis tilt?",
                "options": [
                  "23.5°",
                  "45°",
                  "66.5°",
                  "90°"
                ],
                "ans": 0,
                "exp": "• चरण 1: 23.5°."
              }
            ]
          }
        ]
      },
      "english": {
        "title": "Chapter #3: Solar System, Earth Rotation/Revolution & Important Latitudes/Longitudes",
        "tiers": [
          {
            "tierName": "Tier 1: Basic Level (Zero Foundation)",
            "lesson": {
              "concept": "Solar system: 8 planets.\n• Rotation: 24 hrs → day/night.\n• Revolution: 365.25 days → year.\n• Latitudes: Equator 0°, Tropic of Cancer 23.5°N, Tropic of Capricorn 23.5°S, Arctic/Antarctic 66.5°.",
              "solvedExample": "Problem: Earth's rotation period?\n\n• Step 1: 24 hours.\n• Step 2: day/night.",
              "trap": "Rotation vs Revolution."
            },
            "practice": [
              {
                "q": "Earth's revolution period?",
                "options": [
                  "365.25 days",
                  "24 hours",
                  "27.3 days",
                  "365 days"
                ],
                "ans": 0,
                "exp": "• Step 1: 365.25 days."
              },
              {
                "q": "Tropic of Cancer latitude?",
                "options": [
                  "23.5°N",
                  "23.5°S",
                  "0°",
                  "66.5°N"
                ],
                "ans": 0,
                "exp": "• Step 1: 23.5°N."
              },
              {
                "q": "Equator degree?",
                "options": [
                  "0°",
                  "23.5°",
                  "66.5°",
                  "90°"
                ],
                "ans": 0,
                "exp": "• Step 1: 0°."
              }
            ]
          },
          {
            "tierName": "Tier 2: Medium Level (Exam Application)",
            "lesson": {
              "concept": "Longitudes: Prime Meridian 0°, IST = GMT+5:30.",
              "solvedExample": "Problem: IST difference from GMT?\n\n• Step 1: GMT+5:30.",
              "trap": "GMT vs IST."
            },
            "practice": [
              {
                "q": "Prime Meridian passes through?",
                "options": [
                  "London (Greenwich)",
                  "Paris",
                  "New York",
                  "Tokyo"
                ],
                "ans": 0,
                "exp": "• Step 1: Greenwich."
              },
              {
                "q": "How many time zones on Earth?",
                "options": [
                  "24",
                  "12",
                  "360",
                  "60"
                ],
                "ans": 0,
                "exp": "• Step 1: 24."
              },
              {
                "q": "Arctic Circle latitude?",
                "options": [
                  "66.5°N",
                  "23.5°N",
                  "66.5°S",
                  "90°N"
                ],
                "ans": 0,
                "exp": "• Step 1: 66.5°N."
              }
            ]
          },
          {
            "tierName": "Tier 3: Advance Level (SSC CGL / Mains)",
            "lesson": {
              "concept": "Advanced: seasons, solstices, equinoxes.",
              "solvedExample": "Problem: Summer solstice when?\n\n• Step 1: 21 June.",
              "trap": "Solstice vs Equinox."
            },
            "practice": [
              {
                "q": "Winter solstice when?",
                "options": [
                  "22 Dec",
                  "21 Jun",
                  "21 Mar",
                  "23 Sep"
                ],
                "ans": 0,
                "exp": "• Step 1: 22 Dec."
              },
              {
                "q": "Equinox when?",
                "options": [
                  "21 Mar & 23 Sep",
                  "21 Jun & 22 Dec",
                  "1 Jan & 1 Jul",
                  "4 Jul & 25 Dec"
                ],
                "ans": 0,
                "exp": "• Step 1: 21 Mar & 23 Sep."
              },
              {
                "q": "Earth's axis tilt?",
                "options": [
                  "23.5°",
                  "45°",
                  "66.5°",
                  "90°"
                ],
                "ans": 0,
                "exp": "• Step 1: 23.5°."
              }
            ]
          }
        ]
      }
    }
  }
];
