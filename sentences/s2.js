window.sentenceData = {

    topic: "SENTENCE STRUCTURE 02",

    title: "Subject + Verb + Object",

    part: "Building complete Cantonese sentences",

    vocabulary: [

        { chinese:"我", jyutping:"ngo5", english:"I / me" },
        { chinese:"你", jyutping:"nei5", english:"You" },
        { chinese:"佢", jyutping:"keoi5", english:"He / she / they" },
        { chinese:"阿媽", jyutping:"aa3 maa1", english:"Mum" },

        { chinese:"食", jyutping:"sik6", english:"To eat" },
        { chinese:"飲", jyutping:"jam2", english:"To drink" },
        { chinese:"睇", jyutping:"tai2", english:"To read / watch" },
        { chinese:"聽", jyutping:"teng1", english:"To listen" },
        { chinese:"煮", jyutping:"zyu2", english:"To cook" },

        { chinese:"飯", jyutping:"faan6", english:"Rice / meal" },
        { chinese:"水", jyutping:"seoi2", english:"Water" },
        { chinese:"書", jyutping:"syu1", english:"Book" },
        { chinese:"歌", jyutping:"go1", english:"Song" },
        { chinese:"蘋果", jyutping:"ping4 gwo2", english:"Apple" }
    ],

    lessons: [

        {
            title: "1. The basic sentence structure",

            explanation:
                "Cantonese commonly uses Subject + Verb + Object (SVO). " +
                "The subject tells us WHO is doing something. " +
                "The verb tells us WHAT ACTION is happening. " +
                "The object tells us WHAT the action is happening to. " +
                "The order is usually the same as English.",

            examples: [

                {
                    chinese:"我食飯",
                    jyutping:"ngo5 sik6 faan6",
                    english:"I eat rice."
                },

                {
                    chinese:"你飲水",
                    jyutping:"nei5 jam2 seoi2",
                    english:"You drink water."
                },

                {
                    chinese:"佢睇書",
                    jyutping:"keoi5 tai2 syu1",
                    english:"He/she reads a book."
                }
            ]
        },

        {
            title: "2. Understanding the three parts",

            explanation:
                "Let's break sentences into their three components. " +
                "In 我食飯, 我 is the subject, 食 is the verb, " +
                "and 飯 is the object. Each part has a different job.",

            examples: [

                {
                    chinese:"我",
                    jyutping:"ngo5",
                    english:"SUBJECT — I"
                },

                {
                    chinese:"食",
                    jyutping:"sik6",
                    english:"VERB — eat"
                },

                {
                    chinese:"飯",
                    jyutping:"faan6",
                    english:"OBJECT — rice"
                },

                {
                    chinese:"我食飯",
                    jyutping:"ngo5 sik6 faan6",
                    english:"I eat rice."
                }
            ]
        },

        {
            title: "3. Cantonese verbs don't conjugate",

            explanation:
                "One useful feature of Cantonese is that verbs generally " +
                "stay the same regardless of the subject. " +
                "For example, 食 (sik6) means eat whether the subject is " +
                "我, 你 or 佢. You don't need to change the verb like " +
                "you sometimes do in English.",

            examples: [

                {
                    chinese:"我食飯",
                    jyutping:"ngo5 sik6 faan6",
                    english:"I eat rice."
                },

                {
                    chinese:"你食飯",
                    jyutping:"nei5 sik6 faan6",
                    english:"You eat rice."
                },

                {
                    chinese:"佢食飯",
                    jyutping:"keoi5 sik6 faan6",
                    english:"He/she eats rice."
                }
            ]
        },

        {
            title: "4. Try different verbs and objects",

            explanation:
                "You can create lots of different sentences by changing " +
                "the verb or object. Keep the same Subject + Verb + Object " +
                "structure and experiment with different combinations.",

            examples: [

                {
                    chinese:"我飲水",
                    jyutping:"ngo5 jam2 seoi2",
                    english:"I drink water."
                },

                {
                    chinese:"你聽歌",
                    jyutping:"nei5 teng1 go1",
                    english:"You listen to music."
                },

                {
                    chinese:"佢食蘋果",
                    jyutping:"keoi5 sik6 ping4 gwo2",
                    english:"He/she eats an apple."
                },

                {
                    chinese:"阿媽煮飯",
                    jyutping:"aa3 maa1 zyu2 faan6",
                    english:"Mum cooks rice."
                }
            ]
        }
    ],

    questionPlan: [

        {
            type:"meaning",
            question:"What does 我食飯 mean?",
            prompt:"我食飯",
            options:[
                "I eat rice.",
                "I drink water.",
                "You eat rice.",
                "He reads a book."
            ],
            answer:"I eat rice."
        },

        {
            type:"meaning",
            question:"Which part of an SVO sentence tells us the action?",
            options:[
                "Subject",
                "Verb",
                "Object",
                "None of them"
            ],
            answer:"Verb"
        },

        {
            type:"meaning",
            question:"What is the correct English translation?",
            prompt:"佢飲水",
            options:[
                "He/she drinks water.",
                "He/she eats rice.",
                "I drink water.",
                "You read a book."
            ],
            answer:"He/she drinks water."
        },

        {
            type:"meaning",
            question:"What is the subject in 我睇書?",
            prompt:"我睇書",
            options:[
                "我",
                "睇",
                "書"
            ],
            answer:"我"
        },

        {
            type:"meaning",
            question:"What is the object in 你聽歌?",
            prompt:"你聽歌",
            options:[
                "你",
                "聽",
                "歌"
            ],
            answer:"歌"
        },

        {
            type:"ordering",
            question:"Build the sentence: I eat rice.",
            words:["飯","我","食"],
            answer:["我","食","飯"]
        },

        {
            type:"ordering",
            question:"Build the sentence: You drink water.",
            words:["水","飲","你"],
            answer:["你","飲","水"]
        },

        {
            type:"ordering",
            question:"Build the sentence: He/she reads a book.",
            words:["書","佢","睇"],
            answer:["佢","睇","書"]
        },

        {
            type:"listening",
            question:"Listen and choose the correct meaning.",
            prompt:"Listen to the Cantonese sentence.",
            audio:"我飲水",
            options:[
                "I drink water.",
                "I eat rice.",
                "You drink water.",
                "I listen to music."
            ],
            answer:"I drink water."
        },

        {
            type:"listening",
            question:"Listen carefully. What does the speaker say?",
            prompt:"Listen to the Cantonese sentence.",
            audio:"佢食蘋果",
            options:[
                "He/she eats an apple.",
                "He/she drinks water.",
                "I eat rice.",
                "You listen to music."
            ],
            answer:"He/she eats an apple."
        },

        {
            type:"speaking",
            question:"Say this sentence in Cantonese:",
            prompt:"I drink water.",
            answer:{
                chinese:"我飲水",
                jyutping:"ngo5 jam2 seoi2",
                english:"I drink water."
            }
        },

        {
            type:"speaking",
            question:"Say this sentence in Cantonese:",
            prompt:"You listen to music.",
            answer:{
                chinese:"你聽歌",
                jyutping:"nei5 teng1 go1",
                english:"You listen to music."
            }
        },

        {
            type:"meaning",
            question:"Which sentence means 'Mum cooks rice'?",
            options:[
                "阿媽煮飯",
                "阿媽飲水",
                "我食飯",
                "佢睇書"
            ],
            answer:"阿媽煮飯"
        },

        {
            type:"meaning",
            question:"Do Cantonese verbs normally change depending on the subject?",
            options:[
                "Yes, every time.",
                "No, they generally stay the same.",
                "Only when talking about yourself.",
                "Only when talking about other people."
            ],
            answer:"No, they generally stay the same."
        },

        {
            type:"ordering",
            question:"Build the sentence: He/she eats an apple.",
            words:["蘋果","食","佢"],
            answer:["佢","食","蘋果"]
        },

        {
            type:"meaning",
            question:"In the sentence 你飲水, what is the verb?",
            prompt:"你飲水",
            options:[
                "你",
                "飲",
                "水"
            ],
            answer:"飲"
        }

    ]

};
