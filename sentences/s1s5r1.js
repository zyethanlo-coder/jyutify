window.sentenceData = {

    topic: "SENTENCE STRUCTURE REVISION",

    title: "S1–S5 Revision 1",

    part: "Test your understanding of Sentence Structure 1–5",

    vocabulary: [

        {chinese:"我係學生", jyutping:"ngo5 hai6 hok6 saang1", english:"I am a student"},
        {chinese:"你係老師", jyutping:"nei5 hai6 lou5 si1", english:"You are a teacher"},
        {chinese:"佢係我朋友", jyutping:"keoi5 hai6 ngo5 pang4 jau5", english:"He/she is my friend"},
        {chinese:"我叫阿明", jyutping:"ngo5 giu3 aa3 ming4", english:"My name is Ming"},

        {chinese:"我食飯", jyutping:"ngo5 sik6 faan6", english:"I eat a meal"},
        {chinese:"佢飲水", jyutping:"keoi5 jam2 seoi2", english:"He/she drinks water"},
        {chinese:"我睇書", jyutping:"ngo5 tai2 syu1", english:"I read a book"},
        {chinese:"你睇電視", jyutping:"nei5 tai2 din6 si6", english:"You watch television"},

        {chinese:"我唔係學生", jyutping:"ngo5 m4 hai6 hok6 saang1", english:"I am not a student"},
        {chinese:"我唔食肉", jyutping:"ngo5 m4 sik6 juk6", english:"I don't eat meat"},
        {chinese:"佢唔飲咖啡", jyutping:"keoi5 m4 jam2 gaa3 fe1", english:"He/she doesn't drink coffee"},
        {chinese:"我唔去學校", jyutping:"ngo5 m4 heoi3 hok6 haau6", english:"I don't go to school"},

        {chinese:"你係學生嗎", jyutping:"nei5 hai6 hok6 saang1 maa3", english:"Are you a student?"},
        {chinese:"你食乜嘢", jyutping:"nei5 sik6 mat1 je5", english:"What do you eat?"},
        {chinese:"你去邊度", jyutping:"nei5 heoi3 bin1 dou6", english:"Where are you going?"},
        {chinese:"佢係邊個", jyutping:"keoi5 hai6 bin1 go3", english:"Who is he/she?"},

        {chinese:"呢本書好大", jyutping:"ni1 bun2 syu1 hou2 daai6", english:"This book is very big"},
        {chinese:"個蘋果好甜", jyutping:"go3 ping4 gwo2 hou2 tim4", english:"The apple is very sweet"},
        {chinese:"我好開心", jyutping:"ngo5 hou2 hoi1 sam1", english:"I am very happy"},
        {chinese:"呢隻狗好細", jyutping:"ni1 zek3 gau2 hou2 sai3", english:"This dog is very small"}

    ],

    lessons: [],

    questionPlan: [

        {
            type:"meaning",
            question:"What does 我係學生 mean?",
            prompt:"我係學生",
            options:[
                "I am a student.",
                "I am a teacher.",
                "I eat a meal.",
                "I am happy."
            ],
            answer:"I am a student."
        },

        {
            type:"meaning",
            question:"What does 佢係我朋友 mean?",
            prompt:"佢係我朋友",
            options:[
                "He/she is my friend.",
                "He/she is my teacher.",
                "He/she is a student.",
                "I am their friend."
            ],
            answer:"He/she is my friend."
        },

        {
            type:"meaning",
            question:"Which sentence means 'I eat a meal'?",
            options:[
                "我食飯",
                "我飲水",
                "我睇書",
                "我去學校"
            ],
            answer:"我食飯"
        },

        {
            type:"meaning",
            question:"What does 你睇電視 mean?",
            prompt:"你睇電視",
            options:[
                "You watch television.",
                "You read a book.",
                "I watch television.",
                "You drink water."
            ],
            answer:"You watch television."
        },

        {
            type:"meaning",
            question:"What does 唔 do in a sentence?",
            options:[
                "Makes a sentence negative",
                "Makes a sentence a question",
                "Means very",
                "Means together"
            ],
            answer:"Makes a sentence negative"
        },

        {
            type:"meaning",
            question:"What does 我唔食肉 mean?",
            prompt:"我唔食肉",
            options:[
                "I don't eat meat.",
                "I eat meat.",
                "I don't drink water.",
                "I like meat."
            ],
            answer:"I don't eat meat."
        },

        {
            type:"meaning",
            question:"Which sentence means 'Are you a student?'",
            options:[
                "你係學生嗎",
                "我係學生",
                "你唔係學生",
                "佢係學生"
            ],
            answer:"你係學生嗎"
        },

        {
            type:"meaning",
            question:"What does 你食乜嘢 mean?",
            prompt:"你食乜嘢",
            options:[
                "What do you eat?",
                "Where are you going?",
                "Who are you?",
                "Do you drink water?"
            ],
            answer:"What do you eat?"
        },

        {
            type:"meaning",
            question:"What does 你去邊度 mean?",
            prompt:"你去邊度",
            options:[
                "Where are you going?",
                "What are you eating?",
                "Who are you?",
                "Where do you live?"
            ],
            answer:"Where are you going?"
        },

        {
            type:"meaning",
            question:"What does 佢係邊個 mean?",
            prompt:"佢係邊個",
            options:[
                "Who is he/she?",
                "Where is he/she?",
                "What does he/she eat?",
                "Is he/she a student?"
            ],
            answer:"Who is he/she?"
        },

        {
            type:"meaning",
            question:"What does 好 mean in 呢本書好大?",
            prompt:"呢本書好大",
            options:[
                "Very",
                "Not",
                "Where",
                "Who"
            ],
            answer:"Very"
        },

        {
            type:"meaning",
            question:"What does 我好開心 mean?",
            prompt:"我好開心",
            options:[
                "I am very happy.",
                "I am very busy.",
                "I am not happy.",
                "I am a student."
            ],
            answer:"I am very happy."
        },

        {
            type:"ordering",
            question:"Build: I am a student.",
            words:["學生","我","係"],
            answer:["我","係","學生"]
        },

        {
            type:"ordering",
            question:"Build: I eat a meal.",
            words:["飯","我","食"],
            answer:["我","食","飯"]
        },

        {
            type:"ordering",
            question:"Build: I don't eat meat.",
            words:["肉","我","唔","食"],
            answer:["我","唔","食","肉"]
        },

        {
            type:"ordering",
            question:"Build: Where are you going?",
            words:["邊度","你","去"],
            answer:["你","去","邊度"]
        },

        {
            type:"listening",
            question:"Listen and choose the correct meaning.",
            prompt:"Listen carefully.",
            audio:"我唔係學生",
            options:[
                "I am not a student.",
                "I am a student.",
                "You are a student.",
                "I am a teacher."
            ],
            answer:"I am not a student."
        },

        {
            type:"listening",
            question:"What does the speaker say?",
            prompt:"Listen carefully.",
            audio:"我好開心",
            options:[
                "I am very happy.",
                "I am very sad.",
                "I am very busy.",
                "I am a student."
            ],
            answer:"I am very happy."
        },

        {
            type:"speaking",
            question:"Say this sentence in Cantonese:",
            prompt:"I am a student.",
            answer:{
                chinese:"我係學生",
                jyutping:"ngo5 hai6 hok6 saang1",
                english:"I am a student."
            }
        },

        {
            type:"speaking",
            question:"Say this sentence in Cantonese:",
            prompt:"Where are you going?",
            answer:{
                chinese:"你去邊度",
                jyutping:"nei5 heoi3 bin1 dou6",
                english:"Where are you going?"
            }
        }

    ]

};
