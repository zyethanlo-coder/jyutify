window.wordUsageDataByTopic = window.wordUsageDataByTopic || {};

const schoolWords = [
    ["中文", "zung1 man4", "Chinese"],
    ["英文", "jing1 man4", "English"],
    ["數學", "sou3 hok6", "Maths"],
    ["科學", "fo1 hok6", "Science"],
    ["生物", "sang1 mat6", "Biology"],
    ["化學", "faa3 hok6", "Chemistry"],
    ["物理", "mat6 lei5", "Physics"],
    ["歷史", "lik6 si2", "History"],
    ["地理", "dei6 lei5", "Geography"],
    ["體育", "tai2 juk6", "Physical Education (PE)"],
    ["音樂", "jam1 ngok6", "Music"],
    ["視藝", "si6 ngai6", "Visual Arts"],
    ["電腦科", "din6 nou5 fo1", "Computer Studies"],
    ["科目", "fo1 muk6", "School subject"],
    ["課堂", "fo3 tong4", "Lesson / class"],
    ["書", "syu1", "Book"],
    ["筆記簿", "bat1 gei3 bou2", "Notebook"],
    ["筆", "bat1", "Pen"],
    ["鉛筆", "jyun4 bat1", "Pencil"],
    ["擦膠", "caat3 gaau1", "Eraser"],
    ["間尺", "gaan1 cek3", "Ruler"],
    ["書包", "syu1 baau1", "School bag"],
    ["筆袋", "bat1 doi2", "Pencil case"],
    ["書枱", "syu1 toi2", "Desk"],
    ["椅", "ji2", "Chair"],
    ["白板", "baak6 baan2", "Whiteboard"],
    ["黑板", "hak1 baan2", "Blackboard"],
    ["白板筆", "baak6 baan2 bat1", "Whiteboard marker"],
    ["電腦", "din6 nou5", "Computer"],
    ["投影機", "tau4 jing2 gei1", "Projector"],
    ["時間表", "si4 gaan3 biu2", "Timetable"],
    ["返學日", "faan1 hok6 jat6", "School day"],
    ["堂", "tong4", "Lesson / period"],
    ["班", "baan1", "Class"],
    ["小息", "siu2 sik1", "School break"],
    ["午飯時間", "ng5 faan6 si4 gaan3", "Lunch break"],
    ["上午", "soeng6 ng5", "Morning"],
    ["下午", "haa6 ng5", "Afternoon"],
    ["開始", "hoi1 ci2", "Start / begin"],
    ["完", "jyun4", "Finish / end"],
    ["第一堂", "dai6 jat1 tong4", "First lesson"],
    ["最後一堂", "zeoi3 hau6 jat1 tong4", "Last lesson"],
    ["連堂", "lin4 tong4", "Double lesson"],
    ["自修堂", "zi6 sau1 tong4", "Study period"],
    ["放學後", "fong3 hok6 hau6", "After school"],
    ["老師", "lou5 si1", "Teacher"],
    ["學生", "hok6 saang1", "Student"],
    ["同學", "tung4 hok6", "Classmate"],
    ["校長", "haau6 zoeng2", "Headteacher / principal"],
    ["班主任", "baan1 zyu2 jam6", "Form teacher"],
    ["校友", "haau6 jau5", "Schoolmate / fellow student"],
    ["課室", "fo3 sat1", "Classroom"],
    ["學校", "hok6 haau6", "School"],
    ["教書", "gaau3 syu1", "Teaching"],
    ["教", "gaau3", "To teach"],
    ["學", "hok6", "To learn"],
    ["幫手", "bong1 sau2", "To help"],
    ["小組", "siu2 zou2", "Group"],
    ["拍檔", "paak3 dong3", "Partner"],
    ["功課", "gung1 fo3", "Homework"],
    ["考試", "haau2 si3", "Exam"],
    ["測驗", "cak1 jim6", "Test"],
    ["溫習", "wan1 zaap6", "Revision / studying"],
    ["問題", "man6 tai4", "Question"],
    ["答案", "daap3 on3", "Answer"],
    ["分數", "fan1 sou3", "Marks / score"],
    ["成績", "sing4 zik1", "Result / grade"],
    ["合格", "hap6 gaak3", "Pass"],
    ["唔合格", "m4 hap6 gaak3", "Fail"],
    ["難", "naan4", "Difficult"],
    ["容易", "jung4 ji6", "Easy"],
    ["讀書", "duk6 syu1", "To study"],
    ["準備", "zeon2 bei6", "To prepare"],
    ["截止日期", "zit3 zaat6 jat6 kei4", "Deadline"],
    ["讀咩科", "duk6 me1 fo1", "What subject do you study?"],
    ["最鍾意嘅科目", "zeoi3 zung1 ji3 ge3 fo1 muk6", "Favourite subject"],
    ["返學", "faan1 hok6", "Go to school"],
    ["放學", "fong3 hok6", "School finishes"],
    ["開始上堂", "hoi1 ci2 soeng5 tong4", "Lessons start"],
    ["有堂", "jau5 tong4", "Have a lesson"],
    ["冇堂", "mou5 tong4", "Have no lesson"],
    ["悶", "mun6", "Boring"],
    ["有趣", "jau5 ceoi3", "Interesting"],
    ["最鍾意", "zeoi3 zung1 ji3", "Like the most / favourite"],
    ["因為", "jan1 wai6", "Because"],
    ["忙", "mong4", "Busy"],
    ["攰", "gui6", "Tired"],
    ["明白", "ming4 baak6", "Understand"],
    ["唔明", "m4 ming4", "Not understand"]
];

const schoolExamples = {
    "中文": [
        ["我鍾意學中文。", "ngo5 zung1 ji3 hok6 zung1 man4.", "I like learning Chinese."],
        ["今日我有中文堂。", "gam1 jat6 ngo5 jau5 zung1 man4 tong4.", "I have Chinese class today."]
    ],
    "英文": [
        ["我每日都學英文。", "ngo5 mui5 jat6 dou1 hok6 jing1 man4.", "I study English every day."],
        ["英文係我嘅科目之一。", "jing1 man4 hai6 ngo5 ge3 fo1 muk6 zi1 jat1.", "English is one of my subjects."]
    ],
    "數學": [
        ["我覺得數學幾有趣。", "ngo5 gok3 dak1 sou3 hok6 gei2 jau5 ceoi3.", "I think maths is quite interesting."],
        ["今日數學堂有測驗。", "gam1 jat6 sou3 hok6 tong4 jau5 cak1 jim6.", "There is a test in maths class today."]
    ],
    "科學": [
        ["我鍾意科學。", "ngo5 zung1 ji3 fo1 hok6.", "I like science."],
        ["科學堂好有趣。", "fo1 hok6 tong4 hou2 jau5 ceoi3.", "Science lessons are very interesting."]
    ],
    "生物": [
        ["我下星期要考生物。", "ngo5 haa6 sing1 kei4 jiu3 haau2 sang1 mat6.", "I have a biology exam next week."],
        ["生物係我最鍾意嘅科目之一。", "sang1 mat6 hai6 ngo5 zeoi3 zung1 ji3 ge3 fo1 muk6 zi1 jat1.", "Biology is one of my favourite subjects."]
    ],
    "化學": [
        ["我今日有化學堂。", "ngo5 gam1 jat6 jau5 faa3 hok6 tong4.", "I have chemistry today."],
        ["化學有時幾難。", "faa3 hok6 jau5 si4 gei2 naan4.", "Chemistry is sometimes quite difficult."]
    ],
    "物理": [
        ["我覺得物理好有趣。", "ngo5 gok3 dak1 mat6 lei5 hou2 jau5 ceoi3.", "I think physics is very interesting."],
        ["我需要溫習物理。", "ngo5 seoi1 jiu3 wan1 zaap6 mat6 lei5.", "I need to revise physics."]
    ],
    "歷史": [
        ["我鍾意聽歷史故事。", "ngo5 zung1 ji3 teng1 lik6 si2 gu3 si6.", "I like listening to historical stories."],
        ["歷史堂喺下午。", "lik6 si2 tong4 hai2 haa6 ng5.", "History class is in the afternoon."]
    ],
    "地理": [
        ["我今日有地理堂。", "ngo5 gam1 jat6 jau5 dei6 lei5 tong4.", "I have geography today."],
        ["地理教我認識唔同地方。", "dei6 lei5 gaau3 ngo5 jing6 sik1 m4 tung4 dei6 fong1.", "Geography teaches me about different places."]
    ],
    "體育": [
        ["我最鍾意體育。", "ngo5 zeoi3 zung1 ji3 tai2 juk6.", "PE is my favourite."],
        ["今日體育堂要打波。", "gam1 jat6 tai2 juk6 tong4 jiu3 daa2 bo1.", "We are playing ball games in PE today."]
    ],
    "音樂": [
        ["我鍾意聽音樂。", "ngo5 zung1 ji3 teng1 jam1 ngok6.", "I like listening to music."],
        ["音樂堂好有趣。", "jam1 ngok6 tong4 hou2 jau5 ceoi3.", "Music lessons are very interesting."]
    ],
    "視藝": [
        ["我今日有視藝堂。", "ngo5 gam1 jat6 jau5 si6 ngai6 tong4.", "I have art class today."],
        ["視藝堂可以畫畫。", "si6 ngai6 tong4 ho2 ji5 waa2 waa2.", "You can draw in art class."]
    ],
    "電腦科": [
        ["我鍾意電腦科。", "ngo5 zung1 ji3 din6 nou5 fo1.", "I like computer studies."],
        ["電腦科堂要用電腦。", "din6 nou5 fo1 tong4 jiu3 jung6 din6 nou5.", "We use computers in computer studies."]
    ],
    "科目": [
        ["你最鍾意嘅科目係咩？", "nei5 zeoi3 zung1 ji3 ge3 fo1 muk6 hai6 me1?", "What's your favourite subject?"],
        ["我有好多唔同嘅科目。", "ngo5 jau5 hou2 do1 m4 tung4 ge3 fo1 muk6.", "I have lots of different subjects."]
    ],
    "課堂": [
        ["我下一堂係英文課堂。", "ngo5 haa6 jat1 tong4 hai6 jing1 man4 fo3 tong4.", "My next lesson is English."],
        ["呢堂課堂好有趣。", "ni1 tong4 fo3 tong4 hou2 jau5 ceoi3.", "This lesson is very interesting."]
    ],
    "書": [
        ["我帶咗本書返學。", "ngo5 daai3 zo2 bun2 syu1 faan1 hok6.", "I brought a book to school."],
        ["呢本書好有用。", "ni1 bun2 syu1 hou2 jau5 jung6.", "This book is very useful."]
    ],
    "筆記簿": [
        ["我用筆記簿記低重點。", "ngo5 jung6 bat1 gei3 bou2 gei3 dai1 zung6 dim2.", "I use a notebook to write down key points."],
        ["我嘅筆記簿喺書包入面。", "ngo5 ge3 bat1 gei3 bou2 hai2 syu1 baau1 jap6 min6.", "My notebook is in my school bag."]
    ],
    "筆": [
        ["我用筆寫字。", "ngo5 jung6 bat1 se2 zi6.", "I use a pen to write."],
        ["你有冇多一支筆？", "nei5 jau5 mou5 do1 jat1 zi1 bat1?", "Do you have another pen?"]
    ],
    "鉛筆": [
        ["我用鉛筆畫畫。", "ngo5 jung6 jyun4 bat1 waa2 waa2.", "I use a pencil to draw."],
        ["呢支鉛筆好短。", "ni1 zi1 jyun4 bat1 hou2 dyun2.", "This pencil is very short."]
    ],
    "擦膠": [
        ["我用擦膠擦走錯字。", "ngo5 jung6 caat3 gaau1 caat3 zau2 co3 zi6.", "I use an eraser to erase mistakes."],
        ["我唔記得帶擦膠。", "ngo5 m4 gei3 dak1 daai3 caat3 gaau1.", "I forgot to bring an eraser."]
    ],
    "間尺": [
        ["我用間尺畫直線。", "ngo5 jung6 gaan1 cek3 waa2 zik6 sin3.", "I use a ruler to draw straight lines."],
        ["間尺喺筆袋入面。", "gaan1 cek3 hai2 bat1 doi2 jap6 min6.", "The ruler is in the pencil case."]
    ],
    "書包": [
        ["我每日帶書包返學。", "ngo5 mui5 jat6 daai3 syu1 baau1 faan1 hok6.", "I take my school bag to school every day."],
        ["我個書包好重。", "ngo5 go3 syu1 baau1 hou2 cung5.", "My school bag is very heavy."]
    ],
    "筆袋": [
        ["我嘅筆袋有好多筆。", "ngo5 ge3 bat1 doi2 jau5 hou2 do1 bat1.", "There are lots of pens in my pencil case."],
        ["我將擦膠放入筆袋。", "ngo5 zoeng1 caat3 gaau1 fong3 jap6 bat1 doi2.", "I put the eraser in my pencil case."]
    ],
    "書枱": [
        ["我喺書枱做功課。", "ngo5 hai2 syu1 toi2 zou6 gung1 fo3.", "I do homework at my desk."],
        ["書枱上面有本書。", "syu1 toi2 soeng6 min6 jau5 bun2 syu1.", "There is a book on the desk."]
    ],
    "椅": [
        ["我坐喺椅上面。", "ngo5 co5 hai2 ji2 soeng6 min6.", "I sit on the chair."],
        ["呢張椅好舒服。", "ni1 zoeng1 ji2 hou2 syu1 fuk6.", "This chair is very comfortable."]
    ],
    "白板": [
        ["老師喺白板寫字。", "lou5 si1 hai2 baak6 baan2 se2 zi6.", "The teacher writes on the whiteboard."],
        ["白板上面有好多筆記。", "baak6 baan2 soeng6 min6 jau5 hou2 do1 bat1 gei3.", "There are lots of notes on the whiteboard."]
    ],
    "黑板": [
        ["老師喺黑板寫答案。", "lou5 si1 hai2 hak1 baan2 se2 daap3 on3.", "The teacher writes the answers on the blackboard."],
        ["黑板好大。", "hak1 baan2 hou2 daai6.", "The blackboard is very big."]
    ],
    "白板筆": [
        ["我用白板筆寫字。", "ngo5 jung6 baak6 baan2 bat1 se2 zi6.", "I use a whiteboard marker to write."],
        ["白板筆冇墨喇。", "baak6 baan2 bat1 mou5 mak6 laa3.", "The whiteboard marker has run out of ink."]
    ],
    "電腦": [
        ["我用電腦做功課。", "ngo5 jung6 din6 nou5 zou6 gung1 fo3.", "I use a computer to do homework."],
        ["呢部電腦好快。", "ni1 bou6 din6 nou5 hou2 faai3.", "This computer is very fast."]
    ],
    "投影機": [
        ["老師用投影機播影片。", "lou5 si1 jung6 tau4 jing2 gei1 bo3 jing2 pin2.", "The teacher uses the projector to show a video."],
        ["投影機喺課室前面。", "tau4 jing2 gei1 hai2 fo3 sat1 cin4 min6.", "The projector is at the front of the classroom."]
    ],
    "時間表": [
        ["我每日都睇時間表。", "ngo5 mui5 jat6 dou1 tai2 si4 gaan3 biu2.", "I look at my timetable every day."],
        ["我嘅時間表好忙。", "ngo5 ge3 si4 gaan3 biu2 hou2 mong4.", "My timetable is very busy."]
    ],
    "返學日": [
        ["星期一係返學日。", "sing1 kei4 jat1 hai6 faan1 hok6 jat6.", "Monday is a school day."],
        ["返學日我要早啲起身。", "faan1 hok6 jat6 ngo5 jiu3 zou2 di1 hei2 san1.", "I need to get up earlier on school days."]
    ],
    "堂": [
        ["我下一堂有數學。", "ngo5 haa6 jat1 tong4 jau5 sou3 hok6.", "I have maths next lesson."],
        ["今日我有六堂。", "gam1 jat6 ngo5 jau5 luk6 tong4.", "I have six lessons today."]
    ],
    "班": [
        ["我喺三班。", "ngo5 hai2 saam1 baan1.", "I'm in class three."],
        ["我哋班有三十個學生。", "ngo5 dei6 baan1 jau5 saam1 sap6 go3 hok6 saang1.", "There are thirty students in our class."]
    ],
    "小息": [
        ["小息我同朋友傾偈。", "siu2 sik1 ngo5 tung4 pang4 jau5 king1 gai2.", "I chat with my friends during break."],
        ["小息有十五分鐘。", "siu2 sik1 jau5 sap6 ng5 fan1 zung1.", "Break lasts fifteen minutes."]
    ],
    "午飯時間": [
        ["午飯時間我同同學食飯。", "ng5 faan6 si4 gaan3 ngo5 tung4 tung4 hok6 sik6 faan6.", "I eat with my classmates at lunchtime."],
        ["午飯時間係十二點半。", "ng5 faan6 si4 gaan3 hai6 sap6 ji6 dim2 bun3.", "Lunch break is at half past twelve."]
    ],
    "上午": [
        ["我上午有三堂。", "ngo5 soeng6 ng5 jau5 saam1 tong4.", "I have three lessons in the morning."],
        ["上午我通常好忙。", "soeng6 ng5 ngo5 tung1 soeng4 hou2 mong4.", "I'm usually very busy in the morning."]
    ],
    "下午": [
        ["我下午有體育堂。", "ngo5 haa6 ng5 jau5 tai2 juk6 tong4.", "I have PE in the afternoon."],
        ["我下午三點放學。", "ngo5 haa6 ng5 saam1 dim2 fong3 hok6.", "School finishes at three in the afternoon."]
    ],
    "開始": [
        ["堂而家開始。", "tong4 ji4 gaa1 hoi1 ci2.", "The lesson starts now."],
        ["考試九點開始。", "haau2 si3 gau2 dim2 hoi1 ci2.", "The exam starts at nine."]
    ],
    "完": [
        ["堂幾時完？", "tong4 gei2 si4 jyun4?", "When does the lesson finish?"],
        ["我做完功課喇。", "ngo5 zou6 jyun4 gung1 fo3 laa3.", "I've finished my homework."]
    ],
    "第一堂": [
        ["第一堂係中文。", "dai6 jat1 tong4 hai6 zung1 man4.", "The first lesson is Chinese."],
        ["我第一堂有測驗。", "ngo5 dai6 jat1 tong4 jau5 cak1 jim6.", "I have a test in my first lesson."]
    ],
    "最後一堂": [
        ["最後一堂係體育。", "zeoi3 hau6 jat1 tong4 hai6 tai2 juk6.", "The last lesson is PE."],
        ["最後一堂完咗就放學。", "zeoi3 hau6 jat1 tong4 jyun4 zo2 zau6 fong3 hok6.", "When the last lesson finishes, school is over."]
    ],
    "連堂": [
        ["今日我有兩堂數學連堂。", "gam1 jat6 ngo5 jau5 loeng5 tong4 sou3 hok6 lin4 tong4.", "I have a double maths lesson today."],
        ["連堂有時好攰。", "lin4 tong4 jau5 si4 hou2 gui6.", "Double lessons are sometimes tiring."]
    ],
    "自修堂": [
        ["我喺自修堂溫習。", "ngo5 hai2 zi6 sau1 tong4 wan1 zaap6.", "I revise during study period."],
        ["今日最後一堂係自修堂。", "gam1 jat6 zeoi3 hau6 jat1 tong4 hai6 zi6 sau1 tong4.", "The last lesson today is a study period."]
    ],
    "放學後": [
        ["放學後我去打羽毛球。", "fong3 hok6 hau6 ngo5 heoi3 daa2 jyu5 mou4 kau4.", "I play badminton after school."],
        ["放學後我要做功課。", "fong3 hok6 hau6 ngo5 jiu3 zou6 gung1 fo3.", "I need to do homework after school."]
    ],
    "老師": [
        ["我嘅老師好好。", "ngo5 ge3 lou5 si1 hou2 hou2.", "My teacher is very nice."],
        ["老師教我哋英文。", "lou5 si1 gaau3 ngo5 dei6 jing1 man4.", "The teacher teaches us English."]
    ],
    "學生": [
        ["我係一個學生。", "ngo5 hai6 jat1 go3 hok6 saang1.", "I am a student."],
        ["呢間學校有好多學生。", "ni1 gaan1 hok6 haau6 jau5 hou2 do1 hok6 saang1.", "There are lots of students at this school."]
    ],
    "同學": [
        ["我同同學一齊溫習。", "ngo5 tung4 tung4 hok6 jat1 cai4 wan1 zaap6.", "I revise with my classmates."],
        ["我嘅同學好有趣。", "ngo5 ge3 tung4 hok6 hou2 jau5 ceoi3.", "My classmates are interesting."]
    ],
    "校長": [
        ["校長喺禮堂講嘢。", "haau6 zoeng2 hai2 lai5 tong4 gong2 je5.", "The headteacher is speaking in the hall."],
        ["我今日見到校長。", "ngo5 gam1 jat6 gin3 dou2 haau6 zoeng2.", "I saw the headteacher today."]
    ],
    "班主任": [
        ["我嘅班主任教英文。", "ngo5 ge3 baan1 zyu2 jam6 gaau3 jing1 man4.", "My form teacher teaches English."],
        ["班主任叫我哋安靜。", "baan1 zyu2 jam6 giu3 ngo5 dei6 on1 zing6.", "The form teacher told us to be quiet."]
    ],
    "校友": [
        ["我爸爸係呢間學校嘅校友。", "ngo5 baa4 baa1 hai6 ni1 gaan1 hok6 haau6 ge3 haau6 jau5.", "My dad is an alumnus of this school."],
        ["我喺活動入面見到幾個校友。", "ngo5 hai2 wut6 dung6 jap6 min6 gin3 dou2 gei2 go3 haau6 jau5.", "I saw some former students at the event."]
    ],
    "課室": [
        ["我哋喺課室上堂。", "ngo5 dei6 hai2 fo3 sat1 soeng5 tong4.", "We have lessons in the classroom."],
        ["課室入面有好多枱櫈。", "fo3 sat1 jap6 min6 jau5 hou2 do1 toi2 dang3.", "There are lots of desks and chairs in the classroom."]
    ],
    "學校": [
        ["我每日返學校。", "ngo5 mui5 jat6 faan1 hok6 haau6.", "I go to school every day."],
        ["我間學校好大。", "ngo5 gaan1 hok6 haau6 hou2 daai6.", "My school is very big."]
    ],
    "教書": [
        ["我媽媽喺學校教書。", "ngo5 maa4 maa1 hai2 hok6 haau6 gaau3 syu1.", "My mum teaches at a school."],
        ["佢想做老師教書。", "keoi5 soeng2 zou6 lou5 si1 gaau3 syu1.", "They want to become a teacher."]
    ],
    "教": [
        ["老師教我哋中文。", "lou5 si1 gaau3 ngo5 dei6 zung1 man4.", "The teacher teaches us Chinese."],
        ["你可唔可以教我？", "nei5 ho2 m4 ho2 ji5 gaau3 ngo5?", "Could you teach me?"]
    ],
    "學": [
        ["我想學廣東話。", "ngo5 soeng2 hok6 gwong2 dung1 waa2.", "I want to learn Cantonese."],
        ["我每日都學新嘢。", "ngo5 mui5 jat6 dou1 hok6 san1 je5.", "I learn something new every day."]
    ],
    "幫手": [
        ["你可唔可以幫手？", "nei5 ho2 m4 ho2 ji5 bong1 sau2?", "Could you help?"],
        ["我幫老師派功課。", "ngo5 bong1 lou5 si1 paai3 gung1 fo3.", "I help the teacher hand out homework."]
    ],
    "小組": [
        ["我哋分成四個小組。", "ngo5 dei6 fan1 sing4 sei3 go3 siu2 zou2.", "We split into four groups."],
        ["我同小組一齊做功課。", "ngo5 tung4 siu2 zou2 jat1 cai4 zou6 gung1 fo3.", "I do the homework with my group."]
    ],
    "拍檔": [
        ["佢係我嘅拍檔。", "keoi5 hai6 ngo5 ge3 paak3 dong3.", "They are my partner."],
        ["我同拍檔一齊完成任務。", "ngo5 tung4 paak3 dong3 jat1 cai4 jyun4 sing4 jam6 mou6.", "I complete the task with my partner."]
    ],
    "功課": [
        ["我今日有好多功課。", "ngo5 gam1 jat6 jau5 hou2 do1 gung1 fo3.", "I have lots of homework today."],
        ["我放學後做功課。", "ngo5 fong3 hok6 hau6 zou6 gung1 fo3.", "I do homework after school."]
    ],
    "考試": [
        ["我下星期有考試。", "ngo5 haa6 sing1 kei4 jau5 haau2 si3.", "I have an exam next week."],
        ["我需要準備考試。", "ngo5 seoi1 jiu3 zeon2 bei6 haau2 si3.", "I need to prepare for the exam."]
    ],
    "測驗": [
        ["今日數學堂有測驗。", "gam1 jat6 sou3 hok6 tong4 jau5 cak1 jim6.", "There is a maths test today."],
        ["我要溫習準備測驗。", "ngo5 jiu3 wan1 zaap6 zeon2 bei6 cak1 jim6.", "I need to revise for the test."]
    ],
    "溫習": [
        ["我今晚要溫習。", "ngo5 gam1 maan5 jiu3 wan1 zaap6.", "I need to revise tonight."],
        ["我同朋友一齊溫習。", "ngo5 tung4 pang4 jau5 jat1 cai4 wan1 zaap6.", "I revise with my friend."]
    ],
    "問題": [
        ["我有一條問題。", "ngo5 jau5 jat1 tiu4 man6 tai4.", "I have a question."],
        ["呢條問題好難。", "ni1 tiu4 man6 tai4 hou2 naan4.", "This question is difficult."]
    ],
    "答案": [
        ["你知唔知答案？", "nei5 zi1 m4 zi1 daap3 on3?", "Do you know the answer?"],
        ["我寫低答案。", "ngo5 se2 dai1 daap3 on3.", "I write down the answer."]
    ],
    "分數": [
        ["我今次考試攞到好高分數。", "ngo5 gam1 ci3 haau2 si3 lo2 dou2 hou2 gou1 fan1 sou3.", "I got a high mark in this exam."],
        ["老師派返分數。", "lou5 si1 paai3 faan1 fan1 sou3.", "The teacher gives the marks back."]
    ],
    "成績": [
        ["我嘅成績幾好。", "ngo5 ge3 sing4 zik1 gei2 hou2.", "My results are quite good."],
        ["我等緊考試成績。", "ngo5 dang2 gan2 haau2 si3 sing4 zik1.", "I'm waiting for my exam results."]
    ],
    "合格": [
        ["我希望今次考試合格。", "ngo5 hei1 mong6 gam1 ci3 haau2 si3 hap6 gaak3.", "I hope I pass this exam."],
        ["佢終於合格喇。", "keoi5 zung1 jyu1 hap6 gaak3 laa3.", "They finally passed."]
    ],
    "唔合格": [
        ["如果唔溫習，可能會唔合格。", "jyu4 gwo2 m4 wan1 zaap6, ho2 nang4 wui5 m4 hap6 gaak3.", "If you don't revise, you might fail."],
        ["佢今次考試唔合格。", "keoi5 gam1 ci3 haau2 si3 m4 hap6 gaak3.", "They failed this exam."]
    ],
    "難": [
        ["呢條數學題好難。", "ni1 tiu4 sou3 hok6 tai4 hou2 naan4.", "This maths question is difficult."],
        ["我覺得化學幾難。", "ngo5 gok3 dak1 faa3 hok6 gei2 naan4.", "I think chemistry is quite difficult."]
    ],
    "容易": [
        ["呢條問題好容易。", "ni1 tiu4 man6 tai4 hou2 jung4 ji6.", "This question is very easy."],
        ["對我嚟講，英文比較容易。", "deoi3 ngo5 lai4 gong2, jing1 man4 bei2 gaau3 jung4 ji6.", "For me, English is relatively easy."]
    ],
    "讀書": [
        ["我每日都讀書。", "ngo5 mui5 jat6 dou1 duk6 syu1.", "I study every day."],
        ["我鍾意喺圖書館讀書。", "ngo5 zung1 ji3 hai2 tou4 syu1 gun2 duk6 syu1.", "I like studying in the library."]
    ],
    "準備": [
        ["我準備緊考試。", "ngo5 zeon2 bei6 gan2 haau2 si3.", "I'm preparing for an exam."],
        ["你準備好未？", "nei5 zeon2 bei6 hou2 mei6?", "Are you ready?"]
    ],
    "截止日期": [
        ["功課嘅截止日期係星期五。", "gung1 fo3 ge3 zit3 zaat6 jat6 kei4 hai6 sing1 kei4 ng5.", "The homework deadline is Friday."],
        ["我唔可以錯過截止日期。", "ngo5 m4 ho2 ji5 co3 gwo3 zit3 zaat6 jat6 kei4.", "I can't miss the deadline."]
    ],
    "讀咩科": [
        ["你讀咩科？", "nei5 duk6 me1 fo1?", "What subject do you study?"],
        ["你而家讀緊咩科？", "nei5 ji4 gaa1 duk6 gan2 me1 fo1?", "What subject are you studying at the moment?"]
    ],
    "最鍾意嘅科目": [
        ["你最鍾意嘅科目係咩？", "nei5 zeoi3 zung1 ji3 ge3 fo1 muk6 hai6 me1?", "What's your favourite subject?"],
        ["我最鍾意嘅科目係體育。", "ngo5 zeoi3 zung1 ji3 ge3 fo1 muk6 hai6 tai2 juk6.", "My favourite subject is PE."]
    ],
    "返學": [
        ["我每日八點返學。", "ngo5 mui5 jat6 baat3 dim2 faan1 hok6.", "I go to school at eight every day."],
        ["我搭巴士返學。", "ngo5 daap3 baa1 si2 faan1 hok6.", "I take the bus to school."]
    ],
    "放學": [
        ["我三點半放學。", "ngo5 saam1 dim2 bun3 fong3 hok6.", "School finishes at half past three."],
        ["放學之後我去運動。", "fong3 hok6 zi1 hau6 ngo5 heoi3 wan6 dung6.", "I exercise after school."]
    ],
    "開始上堂": [
        ["我哋九點開始上堂。", "ngo5 dei6 gau2 dim2 hoi1 ci2 soeng5 tong4.", "Our lessons start at nine."],
        ["老師叫我哋準備開始上堂。", "lou5 si1 giu3 ngo5 dei6 zeon2 bei6 hoi1 ci2 soeng5 tong4.", "The teacher tells us to get ready for the lesson."]
    ],
    "有堂": [
        ["我今日下午有堂。", "ngo5 gam1 jat6 haa6 ng5 jau5 tong4.", "I have a lesson this afternoon."],
        ["星期三我有四堂。", "sing1 kei4 saam1 ngo5 jau5 sei3 tong4.", "I have four lessons on Wednesday."]
    ],
    "冇堂": [
        ["我今日最後一節冇堂。", "ngo5 gam1 jat6 zeoi3 hau6 jat1 zit3 mou5 tong4.", "I don't have a lesson in the last period today."],
        ["聽日朝早冇堂。", "ting1 jat6 ziu1 zou2 mou5 tong4.", "I don't have lessons tomorrow morning."]
    ],
    "悶": [
        ["呢堂課好悶。", "ni1 tong4 fo3 hou2 mun6.", "This lesson is boring."],
        ["我覺得呢本書好悶。", "ngo5 gok3 dak1 ni1 bun2 syu1 hou2 mun6.", "I think this book is boring."]
    ],
    "有趣": [
        ["呢個故事好有趣。", "ni1 go3 gu3 si6 hou2 jau5 ceoi3.", "This story is very interesting."],
        ["我覺得科學好有趣。", "ngo5 gok3 dak1 fo1 hok6 hou2 jau5 ceoi3.", "I think science is very interesting."]
    ],
    "最鍾意": [
        ["我最鍾意打羽毛球。", "ngo5 zeoi3 zung1 ji3 daa2 jyu5 mou4 kau4.", "I like playing badminton the most."],
        ["你最鍾意邊個科目？", "nei5 zeoi3 zung1 ji3 bin1 go3 fo1 muk6?", "Which subject do you like the most?"]
    ],
    "因為": [
        ["我鍾意體育，因為可以做運動。", "ngo5 zung1 ji3 tai2 juk6, jan1 wai6 ho2 ji5 zou6 wan6 dung6.", "I like PE because I can exercise."],
        ["我今日好攰，因為有好多堂。", "ngo5 gam1 jat6 hou2 gui6, jan1 wai6 jau5 hou2 do1 tong4.", "I'm tired today because I have lots of lessons."]
    ],
    "忙": [
        ["我今日好忙。", "ngo5 gam1 jat6 hou2 mong4.", "I'm very busy today."],
        ["考試之前我會好忙。", "haau2 si3 zi1 cin4 ngo5 wui5 hou2 mong4.", "I'm usually very busy before exams."]
    ],
    "攰": [
        ["我上完六堂之後好攰。", "ngo5 soeng5 jyun4 luk6 tong4 zi1 hau6 hou2 gui6.", "I'm tired after six lessons."],
        ["今日返學好攰。", "gam1 jat6 faan1 hok6 hou2 gui6.", "I'm tired from school today."]
    ],
    "明白": [
        ["我明白老師嘅解釋。", "ngo5 ming4 baak6 lou5 si1 ge3 gaai2 sik1.", "I understand the teacher's explanation."],
        ["而家我明白喇。", "ji4 gaa1 ngo5 ming4 baak6 laa3.", "I understand now."]
    ],
    "唔明": [
        ["呢條問題我唔明。", "ni1 tiu4 man6 tai4 ngo5 m4 ming4.", "I don't understand this question."],
        ["唔明嘅話，可以問老師。", "m4 ming4 ge3 waa6, ho2 ji5 man6 lou5 si1.", "If you don't understand, you can ask the teacher."]
    ]
};

window.wordUsageDataByTopic[8] = {
    topic: "School and Education",
    lessons: Object.fromEntries(
        schoolWords.map(([chinese, jyutping, english]) => {
            const examples = schoolExamples[chinese] || [
                [`我今日學咗「${chinese}」。`, `ngo5 gam1 jat6 hok6 zo2 "${jyutping}".`, `I learned "${english}" today.`],
                [`老師教我哋「${chinese}」。`, `lou5 si1 gaau3 ngo5 dei6 "${jyutping}".`, `The teacher taught us "${english}".`]
            ];

            return [
                chinese,
                {
                    usage: `「${chinese}」嘅意思係${english}。喺學校生活、課堂或者討論學習時會用到。`,
                    grammar: "留意呢個詞語嘅詞性同句子位置。名詞可以配合「有」、「係」或者「喺」使用；動詞通常放喺主語之後。",
                    mistakes: "唔好將英文語序直接搬入廣東話。亦要分清楚相近嘅詞語，例如「考試」同「測驗」，以及「返學」同「放學」。",
                    examples: examples.map(([chinese, jyutping, english]) => ({
                        chinese,
                        jyutping,
                        english
                    }))
                }
            ];
        })
    )
};
