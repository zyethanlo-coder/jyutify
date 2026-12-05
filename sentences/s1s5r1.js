window.lessonData = {

    id: "s1s5r1",

    topic: "SENTENCE STRUCTURE REVISION",

    title: "S1–S5 Revision 1",

    part: "Revision Checkpoint 1",

    vocabulary: [

        // S1 - BASIC SENTENCE STRUCTURE

        {
            id: "s1_student",
            chinese: "我係學生",
            jyutping: "ngo5 hai6 hok6 saang1",
            english: "I am a student",
            naturalEnglish: "I am a student",
            visual: "🎓"
        },

        {
            id: "s1_teacher",
            chinese: "你係老師",
            jyutping: "nei5 hai6 lou5 si1",
            english: "You are a teacher",
            naturalEnglish: "You are a teacher",
            visual: "👨‍🏫"
        },

        {
            id: "s1_friend",
            chinese: "佢係我朋友",
            jyutping: "keoi5 hai6 ngo5 pang4 jau5",
            english: "He / she is my friend",
            naturalEnglish: "He or she is my friend",
            visual: "🧑‍🤝‍🧑"
        },

        {
            id: "s1_name",
            chinese: "我叫阿明",
            jyutping: "ngo5 giu3 aa3 ming4",
            english: "My name is Ming",
            naturalEnglish: "My name is Ming",
            visual: "🙋"
        },


        // S2 - SUBJECT, VERB AND OBJECT

        {
            id: "s2_eat",
            chinese: "我食飯",
            jyutping: "ngo5 sik6 faan6",
            english: "I eat rice / a meal",
            naturalEnglish: "I eat a meal",
            visual: "🍚"
        },

        {
            id: "s2_drink",
            chinese: "佢飲水",
            jyutping: "keoi5 jam2 seoi2",
            english: "He / she drinks water",
            naturalEnglish: "He or she drinks water",
            visual: "💧"
        },

        {
            id: "s2_read",
            chinese: "我睇書",
            jyutping: "ngo5 tai2 syu1",
            english: "I read a book",
            naturalEnglish: "I read a book",
            visual: "📖"
        },

        {
            id: "s2_watch",
            chinese: "你睇電視",
            jyutping: "nei5 tai2 din6 si6",
            english: "You watch television",
            naturalEnglish: "You watch television",
            visual: "📺"
        },


        // S3 - NEGATIVE SENTENCES

        {
            id: "s3_not_student",
            chinese: "我唔係學生",
            jyutping: "ngo5 m4 hai6 hok6 saang1",
            english: "I am not a student",
            naturalEnglish: "I am not a student",
            visual: "❌"
        },

        {
            id: "s3_not_eat",
            chinese: "我唔食肉",
            jyutping: "ngo5 m4 sik6 juk6",
            english: "I don't eat meat",
            naturalEnglish: "I don't eat meat",
            visual: "🥬"
        },

        {
            id: "s3_not_drink",
            chinese: "佢唔飲咖啡",
            jyutping: "keoi5 m4 jam2 gaa3 fe1",
            english: "He / she doesn't drink coffee",
            naturalEnglish: "He or she doesn't drink coffee",
            visual: "☕"
        },

        {
            id: "s3_not_go",
            chinese: "我唔去學校",
            jyutping: "ngo5 m4 heoi3 hok6 haau6",
            english: "I don't go to school",
            naturalEnglish: "I don't go to school",
            visual: "🏫"
        },


        // S4 - ASKING QUESTIONS

        {
            id: "s4_student",
            chinese: "你係學生嗎",
            jyutping: "nei5 hai6 hok6 saang1 maa3",
            english: "Are you a student?",
            naturalEnglish: "Are you a student?",
            visual: "❓"
        },

        {
            id: "s4_what",
            chinese: "你食乜嘢",
            jyutping: "nei5 sik6 mat1 je5",
            english: "What do you eat?",
            naturalEnglish: "What do you eat?",
            visual: "🍜"
        },

        {
            id: "s4_where",
            chinese: "你去邊度",
            jyutping: "nei5 heoi3 bin1 dou6",
            english: "Where are you going?",
            naturalEnglish: "Where are you going?",
            visual: "📍"
        },

        {
            id: "s4_who",
            chinese: "佢係邊個",
            jyutping: "keoi5 hai6 bin1 go3",
            english: "Who is he / she?",
            naturalEnglish: "Who is that person?",
            visual: "🧐"
        },


        // S5 - DESCRIBING THINGS

        {
            id: "s5_big",
            chinese: "呢本書好大",
            jyutping: "ni1 bun2 syu1 hou2 daai6",
            english: "This book is very big",
            naturalEnglish: "This book is very big",
            visual: "📚"
        },

        {
            id: "s5_sweet",
            chinese: "個蘋果好甜",
            jyutping: "go3 ping4 gwo2 hou2 tim4",
            english: "The apple is very sweet",
            naturalEnglish: "The apple is very sweet",
            visual: "🍎"
        },

        {
            id: "s5_happy",
            chinese: "我好開心",
            jyutping: "ngo5 hou2 hoi1 sam1",
            english: "I am very happy",
            naturalEnglish: "I am very happy",
            visual: "😊"
        },

        {
            id: "s5_small",
            chinese: "呢隻狗好細",
            jyutping: "ni1 zek3 gau2 hou2 sai3",
            english: "This dog is very small",
            naturalEnglish: "This dog is very small",
            visual: "🐶"
        }

    ],


    // 20 QUESTIONS - 4 QUESTIONS PER SECTION

    questionPlan: [

        // S1

        ["s1_student", "meaning"],

        ["s1_teacher", "englishToChinese"],

        ["s1_friend", "jyutping"],

        ["s1_name", "speaking"],


        // S2

        ["s2_eat", "meaning"],

        ["s2_drink", "listening"],

        ["s2_read", "englishToChinese"],

        [
            "s2_watch",
            "scenario",
            "Someone asks what you watch. Choose the correct Cantonese sentence."
        ],


        // S3

        ["s3_not_student", "meaning"],

        ["s3_not_eat", "englishToChinese"],

        ["s3_not_drink", "listening"],

        ["s3_not_go", "speaking"],


        // S4

        ["s4_student", "meaning"],

        ["s4_what", "jyutping"],

        [
            "s4_where",
            "scenario",
            "You want to ask someone where they are going. What do you say?"
        ],

        ["s4_who", "englishToChinese"],


        // S5

        ["s5_big", "meaning"],

        ["s5_sweet", "englishToChinese"],

        ["s5_happy", "jyutping"],

        ["s5_small", "listening"]

    ]

};
