```javascript
window.lessonData = {

    id: "badminton/bu5",

    topic: "Custom Topics: Sports",

    title: "Badminton Matches and Scoring",

    part: "🏆 Learn how to talk about badminton matches, scores, opponents and competitions in Hong Kong Cantonese.",

    vocabulary: [

        // 1. MATCHES AND COMPETITIONS

        {
            id: "match",
            chinese: "比賽",
            jyutping: "bei2 coi3",
            english: "Match / competition",
            naturalEnglish: "Match",
            visual: "🏸"
        },

        {
            id: "opponent",
            chinese: "對手",
            jyutping: "deoi3 sau2",
            english: "Opponent",
            naturalEnglish: "Opponent",
            visual: "🥊"
        },

        {
            id: "tournament",
            chinese: "錦標賽",
            jyutping: "gam2 biu1 coi3",
            english: "Tournament",
            naturalEnglish: "Tournament",
            visual: "🏆"
        },

        {
            id: "final",
            chinese: "決賽",
            jyutping: "kyut3 coi3",
            english: "Final",
            naturalEnglish: "Final",
            visual: "🥇"
        },

        {
            id: "semifinal",
            chinese: "準決賽",
            jyutping: "zeon2 kyut3 coi3",
            english: "Semi-final",
            naturalEnglish: "Semi-final",
            visual: "🏅"
        },

        // 2. SCORING

        {
            id: "score",
            chinese: "比分",
            jyutping: "fan1 bei2",
            english: "Score",
            naturalEnglish: "Score",
            visual: "🔢"
        },

        {
            id: "point",
            chinese: "分",
            jyutping: "fan1",
            english: "Point",
            naturalEnglish: "Point",
            visual: "🎯"
        },

        {
            id: "win",
            chinese: "贏",
            jyutping: "jeng4",
            english: "Win",
            naturalEnglish: "To win",
            visual: "🥇"
        },

        {
            id: "lose",
            chinese: "輸",
            jyutping: "syu1",
            english: "Lose",
            naturalEnglish: "To lose",
            visual: "😔"
        },

        {
            id: "draw",
            chinese: "平手",
            jyutping: "ping4 sau2",
            english: "Draw / tie",
            naturalEnglish: "A tie",
            visual: "🤝"
        },

        // 3. MATCH PROGRESS

        {
            id: "game",
            chinese: "局",
            jyutping: "guk6",
            english: "Game",
            naturalEnglish: "Game",
            visual: "🏸"
        },

        {
            id: "firstgame",
            chinese: "第一局",
            jyutping: "dai6 jat1 guk6",
            english: "First game",
            naturalEnglish: "First game",
            visual: "1️⃣"
        },

        {
            id: "secondgame",
            chinese: "第二局",
            jyutping: "dai6 ji6 guk6",
            english: "Second game",
            naturalEnglish: "Second game",
            visual: "2️⃣"
        },

        {
            id: "thirdgame",
            chinese: "第三局",
            jyutping: "dai6 saam1 guk6",
            english: "Third game",
            naturalEnglish: "Third game",
            visual: "3️⃣"
        },

        {
            id: "interval",
            chinese: "休息時間",
            jyutping: "jau1 sik1 si4 gaan3",
            english: "Interval / break",
            naturalEnglish: "Break",
            visual: "⏸️"
        },

        // 4. MATCH RESULTS AND PERFORMANCE

        {
            id: "victory",
            chinese: "勝利",
            jyutping: "sing3 lei6",
            english: "Victory",
            naturalEnglish: "Victory",
            visual: "🏆"
        },

        {
            id: "defeat",
            chinese: "落敗",
            jyutping: "lok6 baai6",
            english: "Defeat",
            naturalEnglish: "Defeat",
            visual: "📉"
        },

        {
            id: "nervous",
            chinese: "緊張",
            jyutping: "gan2 zoeng1",
            english: "Nervous",
            naturalEnglish: "Nervous",
            visual: "😬"
        },

        {
            id: "confident",
            chinese: "有信心",
            jyutping: "jau5 seon3 sam1",
            english: "Confident",
            naturalEnglish: "Confident",
            visual: "💪"
        },

        // 5. USEFUL SENTENCES

        {
            id: "sentence1",
            chinese: "我今日有一場比賽。",
            jyutping: "ngo5 gam1 jat6 jau5 jat1 coeng4 bei2 coi3",
            english: "I have a match today.",
            naturalEnglish: "I've got a match today.",
            visual: "🏸",
            wordOrderParts: [
                "我",
                "今日",
                "有",
                "一場比賽"
            ],
            example: {
                title: "Talking about an upcoming match",
                text: "我今日有一場比賽。 means I've got a match today."
            }
        },

        {
            id: "sentence2",
            chinese: "我嘅對手好強。",
            jyutping: "ngo5 ge3 deoi3 sau2 hou2 koeng4",
            english: "My opponent is very strong.",
            naturalEnglish: "My opponent is really strong.",
            visual: "💪",
            wordOrderParts: [
                "我嘅",
                "對手",
                "好強"
            ]
        },

        {
            id: "sentence3",
            chinese: "而家嘅比分係十八比十六。",
            jyutping: "ji4 gaa1 ge3 fan1 bei2 hai6 sap6 baat3 bei2 sap6 luk6",
            english: "The score is now 18–16.",
            naturalEnglish: "The score is 18–16 now.",
            visual: "🔢",
            wordOrderParts: [
                "而家嘅",
                "比分",
                "係",
                "十八比十六"
            ]
        },

        {
            id: "sentence4",
            chinese: "我贏咗第一局。",
            jyutping: "ngo5 jeng4 zo2 dai6 jat1 guk6",
            english: "I won the first game.",
            naturalEnglish: "I won the first game.",
            visual: "🥇",
            wordOrderParts: [
                "我",
                "贏咗",
                "第一局"
            ]
        },

        {
            id: "sentence5",
            chinese: "我輸咗呢場比賽。",
            jyutping: "ngo5 syu1 zo2 ni1 coeng4 bei2 coi3",
            english: "I lost this match.",
            naturalEnglish: "I lost this match.",
            visual: "😔",
            wordOrderParts: [
                "我",
                "輸咗",
                "呢場比賽"
            ]
        },

        {
            id: "sentence6",
            chinese: "我打決賽嗰陣有啲緊張。",
            jyutping: "ngo5 daa2 kyut3 coi3 go2 zan6 jau5 di1 gan2 zoeng1",
            english: "I was a little nervous when playing the final.",
            naturalEnglish: "I was a bit nervous during the final.",
            visual: "😬",
            wordOrderParts: [
                "我",
                "打決賽嗰陣",
                "有啲",
                "緊張"
            ]
        }

    ],

    questionPlan: [

        // MATCHES AND COMPETITIONS

        ["match", "meaning"],
        ["opponent", "jyutping"],
        ["tournament", "listening"],
        ["final", "meaning"],
        ["semifinal", "jyutping"],

        // SCORING

        ["score", "meaning"],
        ["point", "jyutping"],
        ["win", "listening"],
        ["lose", "meaning"],
        ["draw", "jyutping"],

        // MATCH PROGRESS

        ["game", "meaning"],
        ["firstgame", "jyutping"],
        ["secondgame", "listening"],
        ["thirdgame", "meaning"],
        ["interval", "jyutping"],

        // MATCH RESULTS AND PERFORMANCE

        ["victory", "meaning"],
        ["defeat", "jyutping"],
        ["nervous", "listening"],
        ["confident", "meaning"],

        // SENTENCE WORD ORDER

        ["sentence1", "wordOrder"],
        ["sentence2", "wordOrder"],
        ["sentence3", "wordOrder"],
        ["sentence4", "wordOrder"],
        ["sentence5", "wordOrder"],
        ["sentence6", "wordOrder"],

        // SENTENCE TRANSLATION

        ["sentence1", "meaning"],
        ["sentence2", "meaning"],
        ["sentence3", "meaning"],
        ["sentence4", "meaning"],
        ["sentence5", "meaning"],
        ["sentence6", "meaning"]

    ]

};
```
