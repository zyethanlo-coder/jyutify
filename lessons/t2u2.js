
window.lessonData = {
    id: "t2u2",
    topic: "Topic 2: Basic Sentences and Phrases",
    title: "Getting to Know Someone",
    part: "Unit 2: Getting to Know Someone",

    vocabulary: [
        {
            id: "whereFrom",
            chinese: "你喺邊度嚟㗎？",
            jyutping: "nei5 hai2 bin1 dou6 lai4 gaa3",
            english: "Where are you from?",
            visual: "🌍",
            note: "A conversational way to ask someone where they come from.",
            segments: [
                { chinese: "你", jyutping: "nei5", meaning: "you" },
                { chinese: "喺", jyutping: "hai2", meaning: "at / in" },
                { chinese: "邊度", jyutping: "bin1 dou6", meaning: "where" },
                { chinese: "嚟", jyutping: "lai4", meaning: "come" },
                { chinese: "㗎", jyutping: "gaa3", meaning: "sentence-ending particle" }
            ],
            example: {
                title: "Meeting someone",
                text: "You meet someone new and want to know where they come from."
            }
        },
        {
            id: "fromEngland",
            chinese: "我係英國人。",
            jyutping: "ngo5 hai6 jing1 gwok3 jan4",
            english: "I'm from England. / I'm English.",
            visual: "🇬🇧",
            note: "A natural way to say that you are English.",
            segments: [
                { chinese: "我", jyutping: "ngo5", meaning: "I / me" },
                { chinese: "係", jyutping: "hai6", meaning: "am / is / are" },
                { chinese: "英國", jyutping: "jing1 gwok3", meaning: "England / United Kingdom" },
                { chinese: "人", jyutping: "jan4", meaning: "person" }
            ],
            example: {
                title: "Talking about yourself",
                text: "Someone asks where you are from. You reply 我係英國人。"
            }
        },
        {
            id: "whereLive",
            chinese: "你住喺邊度呀？",
            jyutping: "nei5 zyu6 hai2 bin1 dou6 aa3",
            english: "Where do you live?",
            visual: "🏠",
            note: "Use this to ask someone where they live.",
            segments: [
                { chinese: "你", jyutping: "nei5", meaning: "you" },
                { chinese: "住", jyutping: "zyu6", meaning: "live / reside" },
                { chinese: "喺", jyutping: "hai2", meaning: "at / in" },
                { chinese: "邊度", jyutping: "bin1 dou6", meaning: "where" },
                { chinese: "呀", jyutping: "aa3", meaning: "sentence-ending particle" }
            ],
            example: {
                title: "Getting to know someone",
                text: "You want to find out where a new friend lives."
            }
        },
        {
            id: "liveEngland",
            chinese: "我住喺英國。",
            jyutping: "ngo5 zyu6 hai2 jing1 gwok3",
            english: "I live in England.",
            visual: "🏡",
            note: "You can replace 英國 with another place.",
            segments: [
                { chinese: "我", jyutping: "ngo5", meaning: "I / me" },
                { chinese: "住", jyutping: "zyu6", meaning: "live / reside" },
                { chinese: "喺", jyutping: "hai2", meaning: "at / in" },
                { chinese: "英國", jyutping: "jing1 gwok3", meaning: "England / United Kingdom" }
            ],
            example: {
                title: "Talking about where you live",
                text: "Someone asks where you live. You reply 我住喺英國。"
            }
        },
        {
            id: "whatSchool",
            chinese: "你讀邊間學校呀？",
            jyutping: "nei5 duk6 bin1 gaan1 hok6 haau6 aa3",
            english: "What school do you go to?",
            visual: "🏫",
            note: "A conversational way to ask someone which school they attend.",
            segments: [
                { chinese: "你", jyutping: "nei5", meaning: "you" },
                { chinese: "讀", jyutping: "duk6", meaning: "study / attend" },
                { chinese: "邊間", jyutping: "bin1 gaan1", meaning: "which one" },
                { chinese: "學校", jyutping: "hok6 haau6", meaning: "school" },
                { chinese: "呀", jyutping: "aa3", meaning: "sentence-ending particle" }
            ],
            example: {
                title: "Talking about school",
                text: "You meet someone around your age and ask which school they attend."
            }
        },
        {
            id: "mySchool",
            chinese: "我讀呢間學校。",
            jyutping: "ngo5 duk6 ni1 gaan1 hok6 haau6",
            english: "I go to this school.",
            visual: "📚",
            note: "You can replace 呢間 with the name of a school when needed.",
            segments: [
                { chinese: "我", jyutping: "ngo5", meaning: "I / me" },
                { chinese: "讀", jyutping: "duk6", meaning: "study / attend" },
                { chinese: "呢間", jyutping: "ni1 gaan1", meaning: "this one" },
                { chinese: "學校", jyutping: "hok6 haau6", meaning: "school" }
            ],
            example: {
                title: "Answering about school",
                text: "Someone asks which school you go to. You can say 我讀呢間學校。"
            }
        },
        {
            id: "seeNextTime",
            chinese: "下次見！",
            jyutping: "haa6 ci3 gin3",
            english: "See you next time!",
            visual: "👋",
            note: "A friendly way to say goodbye when you expect to meet again.",
            segments: [
                { chinese: "下次", jyutping: "haa6 ci3", meaning: "next time" },
                { chinese: "見", jyutping: "gin3", meaning: "see / meet" }
            ],
            example: {
                title: "Leaving a friend",
                text: "You say goodbye to a friend and expect to see them again."
            }
        },
        {
            id: "seeLater",
            chinese: "遲啲見！",
            jyutping: "ci4 di1 gin3",
            english: "See you later!",
            visual: "🕒",
            note: "A casual way to say that you will see someone later.",
            segments: [
                { chinese: "遲啲", jyutping: "ci4 di1", meaning: "later / in a little while" },
                { chinese: "見", jyutping: "gin3", meaning: "see / meet" }
            ],
            example: {
                title: "Saying goodbye for now",
                text: "You expect to see your friend again later, so you say 遲啲見！"
            }
        }
    ],

    questionPlan: [
        ["whereFrom", "meaning"],
        ["whereFrom", "jyutping"],
        ["whereFrom", "listening"],
        ["fromEngland", "englishToChinese"],
        ["fromEngland", "speaking"],
        ["whereLive", "meaning"],
        ["whereLive", "listening"],
        ["liveEngland", "englishToChinese"],
        ["liveEngland", "characterToJyutping"],
        ["whatSchool", "meaning"],
        ["whatSchool", "speaking"],
        ["mySchool", "englishToChinese"],
        ["seeNextTime", "scenario", "You are leaving a friend and expect to see them again next time. What could you say?"],
        ["seeLater", "jyutping"],
        ["seeLater", "listening"]
    ]
};

