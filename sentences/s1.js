
window.sentenceData = {
    id: "s1",
    title: "Basic Sentence Structure",
    topic: "Sentence Practice",
    part: "S1: Basic Sentence Structure",

    lessons: [
        {
            title: "1. Subject + Verb",
            explanation: "A basic Cantonese sentence often follows Subject + Verb. The subject tells us who is doing something, and the verb tells us the action.",
            examples: [
                { chinese: "我去。", jyutping: "ngo5 heoi3.", english: "I go." },
                { chinese: "你食。", jyutping: "nei5 sik6.", english: "You eat." },
                { chinese: "佢返學。", jyutping: "keoi5 faan1 hok6.", english: "He/She goes to school." },
                { chinese: "我飲水。", jyutping: "ngo5 jam2 seoi2.", english: "I drink water." }
            ]
        },
        {
            title: "2. Subject + Adjective",
            explanation: "Cantonese often puts an adjective directly after the subject. 好 (hou2) is commonly used before adjectives to mean 'very' or as a natural adjective marker.",
            examples: [
                { chinese: "我好忙。", jyutping: "ngo5 hou2 mong4.", english: "I am busy." },
                { chinese: "你好高。", jyutping: "nei5 hou2 gou1.", english: "You are tall." },
                { chinese: "佢好開心。", jyutping: "keoi5 hou2 hoi1 sam1.", english: "He/She is happy." },
                { chinese: "今日好熱。", jyutping: "gam1 jat6 hou2 jit6.", english: "It is hot today." }
            ]
        },
        {
            title: "3. Subject + 係 + Noun",
            explanation: "係 (hai6) means 'to be'. Use it to identify someone or something, for example saying what someone's job or identity is.",
            examples: [
                { chinese: "我係學生。", jyutping: "ngo5 hai6 hok6 saang1.", english: "I am a student." },
                { chinese: "佢係老師。", jyutping: "keoi5 hai6 lou5 si1.", english: "He/She is a teacher." },
                { chinese: "你係香港人。", jyutping: "nei5 hai6 hoeng1 gong2 jan4.", english: "You are a Hong Kong person." },
                { chinese: "我係英國人。", jyutping: "ngo5 hai6 jing1 gwok3 jan4.", english: "I am British." }
            ]
        },
        {
            title: "4. Combining Sentence Parts",
            explanation: "You can combine subjects, verbs, objects and extra information to make longer sentences.",
            examples: [
                { chinese: "我今日返學。", jyutping: "ngo5 gam1 jat6 faan1 hok6.", english: "I go to school today." },
                { chinese: "我喺屋企食飯。", jyutping: "ngo5 hai2 uk1 kei2 sik6 faan6.", english: "I eat at home." },
                { chinese: "佢聽日去香港。", jyutping: "keoi5 ting1 jat6 heoi3 hoeng1 gong2.", english: "He/She is going to Hong Kong tomorrow." },
                { chinese: "我同朋友飲茶。", jyutping: "ngo5 tung4 pang4 jau5 jam2 caa4.", english: "I have dim sum with friends." }
            ]
        }
    ],

    vocabulary: [
        { chinese: "我", jyutping: "ngo5", english: "I / me" },
        { chinese: "你", jyutping: "nei5", english: "You" },
        { chinese: "佢", jyutping: "keoi5", english: "He / she / they" },
        { chinese: "去", jyutping: "heoi3", english: "To go" },
        { chinese: "食", jyutping: "sik6", english: "To eat" },
        { chinese: "飲", jyutping: "jam2", english: "To drink" },
        { chinese: "水", jyutping: "seoi2", english: "Water" },
        { chinese: "返學", jyutping: "faan1 hok6", english: "To go to school" },
        { chinese: "好", jyutping: "hou2", english: "Very / good" },
        { chinese: "忙", jyutping: "mong4", english: "Busy" },
        { chinese: "高", jyutping: "gou1", english: "Tall" },
        { chinese: "開心", jyutping: "hoi1 sam1", english: "Happy" },
        { chinese: "熱", jyutping: "jit6", english: "Hot" },
        { chinese: "係", jyutping: "hai6", english: "To be" },
        { chinese: "學生", jyutping: "hok6 saang1", english: "Student" },
        { chinese: "老師", jyutping: "lou5 si1", english: "Teacher" },
        { chinese: "今日", jyutping: "gam1 jat6", english: "Today" },
        { chinese: "聽日", jyutping: "ting1 jat6", english: "Tomorrow" },
        { chinese: "喺", jyutping: "hai2", english: "At / in" },
        { chinese: "屋企", jyutping: "uk1 kei2", english: "Home" },
        { chinese: "飯", jyutping: "faan6", english: "Rice / meal" },
        { chinese: "朋友", jyutping: "pang4 jau5", english: "Friend" },
        { chinese: "同", jyutping: "tung4", english: "With" },
        { chinese: "飲茶", jyutping: "jam2 caa4", english: "To have dim sum" },
        { chinese: "香港", jyutping: "hoeng1 gong2", english: "Hong Kong" },
        { chinese: "英國", jyutping: "jing1 gwok3", english: "United Kingdom" },
        { chinese: "人", jyutping: "jan4", english: "Person" }
    ],

   
questionPlan: [

    // MULTIPLE CHOICE

    {
        question: "What does this sentence mean?",
        prompt: "我去。",
        type: "meaning",
        options: ["I go.", "I eat.", "You go.", "I drink."],
        answer: "I go."
    },
    {
        question: "Choose the correct Cantonese translation.",
        prompt: "You eat.",
        type: "translation",
        options: ["我食。", "你食。", "佢食。", "你去。"],
        answer: "你食。"
    },
    {
        question: "What does 係 mean in a sentence?",
        prompt: "係",
        type: "meaning",
        options: ["To be", "To go", "To eat", "To drink"],
        answer: "To be"
    },
    {
        question: "Which word means 'I'?",
        prompt: "I",
        type: "translation",
        options: ["你", "佢", "我", "係"],
        answer: "我"
    },
    {
        question: "What does this sentence mean?",
        prompt: "我係學生。",
        type: "meaning",
        options: [
            "I am a student.",
            "I am a teacher.",
            "You are a student.",
            "I go to school."
        ],
        answer: "I am a student."
    },

    // LISTENING

    {
        question: "What is the audio saying?",
        prompt: "Listen carefully and choose the correct meaning.",
        type: "listening",
        audio: "我飲水。",
        options: [
            "I drink water.",
            "I eat rice.",
            "You drink water.",
            "He goes to school."
        ],
        answer: "I drink water."
    },

    // MULTIPLE CHOICE

    {
        question: "Complete the sentence: 我好____。",
        prompt: "I am busy.",
        type: "translation",
        options: ["忙", "高", "熱", "學生"],
        answer: "忙"
    },
    {
        question: "Which sentence means 'He/She is happy'?",
        prompt: "He/She is happy.",
        type: "translation",
        options: [
            "佢好開心。",
            "佢好忙。",
            "你好高。",
            "我好熱。"
        ],
        answer: "佢好開心。"
    },
    {
        question: "What does 好 mean in 我好忙?",
        prompt: "好",
        type: "meaning",
        options: ["Very", "Tomorrow", "Home", "Friend"],
        answer: "Very"
    },
    {
        question: "Choose the correct sentence for 'I am a teacher'.",
        prompt: "I am a teacher.",
        type: "translation",
        options: [
            "我係老師。",
            "我係學生。",
            "你係老師。",
            "佢好老師。"
        ],
        answer: "我係老師。"
    },

    // LISTENING

    {
        question: "What is the audio saying?",
        prompt: "Listen carefully and choose the correct meaning.",
        type: "listening",
        audio: "佢返學。",
        options: [
            "He/She goes to school.",
            "He/She goes to Hong Kong.",
            "I go to school.",
            "You eat a meal."
        ],
        answer: "He/She goes to school."
    },

    // MULTIPLE CHOICE

    {
        question: "Which word means 'tomorrow'?",
        prompt: "Tomorrow",
        type: "translation",
        options: ["今日", "聽日", "屋企", "朋友"],
        answer: "聽日"
    },
    {
        question: "Complete the sentence: 我____屋企食飯。",
        prompt: "I eat at home.",
        type: "translation",
        options: ["喺", "係", "好", "去"],
        answer: "喺"
    },
    {
        question: "What does 同 mean in 我同朋友飲茶?",
        prompt: "同",
        type: "meaning",
        options: ["With", "At", "Tomorrow", "Student"],
        answer: "With"
    },

    // LISTENING

    {
        question: "What is the audio saying?",
        prompt: "Listen carefully and choose the correct meaning.",
        type: "listening",
        audio: "我喺屋企食飯。",
        options: [
            "I eat at home.",
            "I eat at school.",
            "I go to Hong Kong.",
            "He/She drinks water."
        ],
        answer: "I eat at home."
    },

    // MULTIPLE CHOICE

    {
        question: "Which sentence means 'You are tall'?",
        prompt: "You are tall.",
        type: "translation",
        options: [
            "你好高。",
            "你好忙。",
            "我好高。",
            "佢好熱。"
        ],
        answer: "你好高。"
    },
    {
        question: "What does this sentence mean?",
        prompt: "我同朋友飲茶。",
        type: "meaning",
        options: [
            "I have dim sum with friends.",
            "I drink water at home.",
            "I go to school.",
            "I am a student."
        ],
        answer: "I have dim sum with friends."
    },

    // WORD ORDER

    {
        question: "Put the words in the correct order.",
        prompt: "I go.",
        type: "ordering",
        words: ["去。", "我"],
        answer: ["我", "去。"]
    },
    {
        question: "Put the words in the correct order.",
        prompt: "I drink water.",
        type: "ordering",
        words: ["水。", "飲", "我"],
        answer: ["我", "飲", "水。"]
    },
    {
        question: "Put the words in the correct order.",
        prompt: "I am a student.",
        type: "ordering",
        words: ["學生。", "我", "係"],
        answer: ["我", "係", "學生。"]
    },
    {
        question: "Put the words in the correct order.",
        prompt: "I am going to school today.",
        type: "ordering",
        words: ["返學。", "今日", "我"],
        answer: ["我", "今日", "返學。"]
    },
    {
        question: "Put the words in the correct order.",
        prompt: "I eat at home.",
        type: "ordering",
        words: ["食飯。", "我", "屋企", "喺"],
        answer: ["我", "喺", "屋企", "食飯。"]
    },

    // SPEAKING

    {
        question: "Say this sentence in Cantonese: 'I am a student.'",
        prompt: "I am a student.",
        type: "speaking",
        options: [],
        answer: {
            chinese: "我係學生。",
            jyutping: "ngo5 hai6 hok6 saang1.",
            english: "I am a student."
        }
    },
    {
        question: "Say this sentence in Cantonese: 'I drink water.'",
        prompt: "I drink water.",
        type: "speaking",
        options: [],
        answer: {
            chinese: "我飲水。",
            jyutping: "ngo5 jam2 seoi2.",
            english: "I drink water."
        }
    }

]

};
