window.wordUsageDataByTopic = window.wordUsageDataByTopic || {};

const homeExamples = {
    "屋企": [
        ["我屋企喺英國。", "ngo5 uk1 kei2 hai2 jing1 gwok3.", "My home is in the UK."],
        ["我想返屋企。", "ngo5 soeng2 faan1 uk1 kei2.", "I want to go home."]
    ],
    "屋": [
        ["呢間屋好大。", "ni1 gaan1 uk1 hou2 daai6.", "This house is very big."],
        ["嗰間屋好靚。", "go2 gaan1 uk1 hou2 leng3.", "That house is beautiful."]
    ],
    "睡房": [
        ["我間睡房好舒服。", "ngo5 gaan1 seoi6 fong2 hou2 syu1 fuk6.", "My bedroom is very comfortable."],
        ["我喺睡房瞓覺。", "ngo5 hai2 seoi6 fong2 fan3 gaau3.", "I sleep in the bedroom."]
    ],
    "客廳": [
        ["我喺客廳睇電視。", "ngo5 hai2 haak3 teng1 tai2 din6 si6.", "I watch television in the living room."],
        ["客廳有張梳化。", "haak3 teng1 jau5 zoeng1 so1 faa3.", "There is a sofa in the living room."]
    ],
    "廚房": [
        ["我媽媽喺廚房煮飯。", "ngo5 maa4 maa1 hai2 cyu4 fong2 zyu2 faan6.", "My mum cooks in the kitchen."],
        ["廚房有個雪櫃。", "cyu4 fong2 jau5 go3 syut3 gwai6.", "There is a fridge in the kitchen."]
    ],
    "浴室": [
        ["浴室喺睡房隔籬。", "juk6 sat1 hai2 seoi6 fong2 gaak3 lei4.", "The bathroom is next to the bedroom."],
        ["我喺浴室沖涼。", "ngo5 hai2 juk6 sat1 cung1 loeng4.", "I shower in the bathroom."]
    ],
    "飯廳": [
        ["我哋喺飯廳食飯。", "ngo5 dei6 hai2 faan6 teng1 sik6 faan6.", "We eat in the dining room."],
        ["飯廳有張大枱。", "faan6 teng1 jau5 zoeng1 daai6 toi2.", "There is a big table in the dining room."]
    ],
    "露台": [
        ["我屋企有個露台。", "ngo5 uk1 kei2 jau5 go3 lou6 toi4.", "My home has a balcony."],
        ["我鍾意喺露台睇風景。", "ngo5 zung1 ji3 hai2 lou6 toi4 tai2 fung1 ging2.", "I like looking at the view on the balcony."]
    ],
    "花園": [
        ["我屋企有個花園。", "ngo5 uk1 kei2 jau5 go3 faa1 jyun2.", "My home has a garden."],
        ["花園入面有好多花。", "faa1 jyun2 jap6 min6 jau5 hou2 do1 faa1.", "There are lots of flowers in the garden."]
    ],
    "車房": [
        ["架車喺車房入面。", "gaa3 ce1 hai2 ce1 fong2 jap6 min6.", "The car is in the garage."],
        ["我屋企有個車房。", "ngo5 uk1 kei2 jau5 go3 ce1 fong2.", "My house has a garage."]
    ],
    "洗手間": [
        ["洗手間喺邊度？", "sai2 sau2 gaan1 hai2 bin1 dou6?", "Where is the toilet?"],
        ["我去洗手間。", "ngo5 heoi3 sai2 sau2 gaan1.", "I'm going to the toilet."]
    ],
    "書房": [
        ["我喺書房做功課。", "ngo5 hai2 syu1 fong2 zou6 gung1 fo3.", "I do homework in the study."],
        ["書房好安靜。", "syu1 fong2 hou2 on1 zing6.", "The study is very quiet."]
    ],
    "走廊": [
        ["走廊好長。", "zau2 long4 hou2 coeng4.", "The corridor is very long."],
        ["唔好喺走廊跑。", "m4 hou2 hai2 zau2 long4 paau2.", "Don't run in the corridor."]
    ],
    "樓梯": [
        ["我行樓梯上樓。", "ngo5 haang4 lau4 tai1 soeng5 lau2.", "I walk up the stairs."],
        ["樓梯喺門口旁邊。", "lau4 tai1 hai2 mun4 hau2 pong4 bin1.", "The stairs are beside the entrance."]
    ],
    "天台": [
        ["我哋上天台睇風景。", "ngo5 dei6 soeng5 tin1 toi4 tai2 fung1 ging2.", "We go up to the rooftop to see the view."],
        ["天台有好多植物。", "tin1 toi4 jau5 hou2 do1 zik6 mat6.", "There are lots of plants on the rooftop."]
    ],
    "床": [
        ["張床好舒服。", "zoeng1 cong4 hou2 syu1 fuk6.", "The bed is very comfortable."],
        ["我每日都要整理張床。", "ngo5 mui5 jat6 dou1 jiu3 zing2 lei5 zoeng1 cong4.", "I tidy my bed every day."]
    ],
    "枕頭": [
        ["我有兩個枕頭。", "ngo5 jau5 loeng5 go3 zam2 tau4.", "I have two pillows."],
        ["呢個枕頭好軟。", "ni1 go3 zam2 tau4 hou2 jyun5.", "This pillow is very soft."]
    ],
    "被": [
        ["天氣凍，我要蓋被。", "tin1 hei3 dung3, ngo5 jiu3 koi3 bei6.", "It's cold, so I need a blanket."],
        ["張被好暖。", "zoeng1 bei6 hou2 nyun5.", "The blanket is very warm."]
    ],
    "衣櫃": [
        ["我啲衫喺衣櫃入面。", "ngo5 di1 saam1 hai2 ji1 gwai6 jap6 min6.", "My clothes are inside the wardrobe."],
        ["衣櫃好大。", "ji1 gwai6 hou2 daai6.", "The wardrobe is very big."]
    ],
    "書枱": [
        ["我喺書枱做功課。", "ngo5 hai2 syu1 toi2 zou6 gung1 fo3.", "I do homework at my desk."],
        ["書枱上面有本書。", "syu1 toi2 soeng6 min6 jau5 bun2 syu1.", "There is a book on the desk."]
    ],
    "椅": [
        ["呢張椅好舒服。", "ni1 zoeng1 ji2 hou2 syu1 fuk6.", "This chair is very comfortable."],
        ["請坐喺張椅度。", "cing2 co5 hai2 zoeng1 ji2 dou6.", "Please sit on the chair."]
    ],
    "枱": [
        ["枱上面有杯水。", "toi2 soeng6 min6 jau5 bui1 seoi2.", "There is a glass of water on the table."],
        ["呢張枱好大。", "ni1 zoeng1 toi2 hou2 daai6.", "This table is very big."]
    ],
    "梳化": [
        ["我鍾意坐喺梳化度。", "ngo5 zung1 ji3 co5 hai2 so1 faa3 dou6.", "I like sitting on the sofa."],
        ["梳化喺客廳。", "so1 faa3 hai2 haak3 teng1.", "The sofa is in the living room."]
    ],
    "電視": [
        ["我每日都睇電視。", "ngo5 mui5 jat6 dou1 tai2 din6 si6.", "I watch television every day."],
        ["電視開住。", "din6 si6 hoi1 zyu6.", "The television is on."]
    ],
    "雪櫃": [
        ["牛奶喺雪櫃入面。", "ngau4 naai5 hai2 syut3 gwai6 jap6 min6.", "The milk is in the fridge."],
        ["雪櫃入面有好多食物。", "syut3 gwai6 jap6 min6 jau5 hou2 do1 sik6 mat6.", "There is lots of food in the fridge."]
    ],
    "洗衣機": [
        ["洗衣機喺廚房隔籬。", "sai2 ji1 gei1 hai2 cyu4 fong2 gaak3 lei4.", "The washing machine is next to the kitchen."],
        ["我用洗衣機洗衫。", "ngo5 jung6 sai2 ji1 gei1 sai2 saam1.", "I use the washing machine to wash clothes."]
    ],
    "冷氣機": [
        ["夏天我會開冷氣機。", "haa6 tin1 ngo5 wui5 hoi1 laang5 hei3 gei1.", "I turn on the air conditioner in summer."],
        ["冷氣機壞咗。", "laang5 hei3 gei1 waai6 zo2.", "The air conditioner is broken."]
    ],
    "風扇": [
        ["天氣熱，我開風扇。", "tin1 hei3 jit6, ngo5 hoi1 fung1 sin3.", "It's hot, so I turn on the fan."],
        ["風扇喺窗旁邊。", "fung1 sin3 hai2 coeng1 pong4 bin1.", "The fan is beside the window."]
    ],
    "燈": [
        ["請開燈。", "cing2 hoi1 dang1.", "Please turn on the light."],
        ["間房有三盞燈。", "gaan1 fong2 jau5 saam1 zaan2 dang1.", "There are three lights in the room."]
    ],
    "微波爐": [
        ["我用微波爐翻熱食物。", "ngo5 jung6 mei4 bo1 lou4 faan1 jit6 sik6 mat6.", "I use the microwave to heat up food."],
        ["微波爐喺廚房。", "mei4 bo1 lou4 hai2 cyu4 fong2.", "The microwave is in the kitchen."]
    ],
    "門": [
        ["請關門。", "cing2 gwaan1 mun4.", "Please close the door."],
        ["門開咗。", "mun4 hoi1 zo2.", "The door is open."]
    ],
    "窗": [
        ["請打開窗。", "cing2 daa2 hoi1 coeng1.", "Please open the window."],
        ["窗外面有棵樹。", "coeng1 ngoi6 min6 jau5 fo3 syu6.", "There is a tree outside the window."]
    ],
    "鎖匙": [
        ["我搵唔到鎖匙。", "ngo5 wan2 m4 dou2 so2 si4.", "I can't find the key."],
        ["鎖匙喺枱上面。", "so2 si4 hai2 toi2 soeng6 min6.", "The key is on the table."]
    ],
    "鐘": [
        ["牆上面有個鐘。", "coeng4 soeng6 min6 jau5 go3 zung1.", "There is a clock on the wall."],
        ["個鐘而家係三點。", "go3 zung1 ji4 gaa1 hai6 saam1 dim2.", "The clock says it's three o'clock."]
    ],
    "鏡": [
        ["浴室有塊鏡。", "juk6 sat1 jau5 faai3 geng3.", "There is a mirror in the bathroom."],
        ["我照鏡。", "ngo5 ziu3 geng3.", "I look in the mirror."]
    ],
    "毛巾": [
        ["毛巾喺洗手間。", "mou4 gan1 hai2 sai2 sau2 gaan1.", "The towel is in the bathroom."],
        ["我用毛巾抹面。", "ngo5 jung6 mou4 gan1 maat3 min6.", "I use a towel to wipe my face."]
    ],
    "番梘": [
        ["我用番梘洗手。", "ngo5 jung6 faan1 gaan2 sai2 sau2.", "I use soap to wash my hands."],
        ["番梘喺洗手盆旁邊。", "faan1 gaan2 hai2 sai2 sau2 pun4 pong4 bin1.", "The soap is beside the sink."]
    ],
    "牙刷": [
        ["我每日用牙刷刷牙。", "ngo5 mui5 jat6 jung6 ngaa4 caat2 caat2 ngaa4.", "I brush my teeth every day."],
        ["我買咗新牙刷。", "ngo5 maai5 zo2 san1 ngaa4 caat2.", "I bought a new toothbrush."]
    ],
    "牙膏": [
        ["牙膏用完喇。", "ngaa4 gou1 jung6 jyun4 laa3.", "The toothpaste has run out."],
        ["我需要買牙膏。", "ngo5 seoi1 jiu3 maai5 ngaa4 gou1.", "I need to buy toothpaste."]
    ],
    "垃圾桶": [
        ["垃圾桶喺廚房。", "laap6 saap3 tung2 hai2 cyu4 fong2.", "The bin is in the kitchen."],
        ["請將垃圾掉入垃圾桶。", "cing2 zoeng1 laap6 saap3 diu6 jap6 laap6 saap3 tung2.", "Please put the rubbish in the bin."]
    ],
    "籃": [
        ["衫放咗喺籃入面。", "saam1 fong3 zo2 hai2 laam4 jap6 min6.", "The clothes have been put in the basket."],
        ["呢個籃好輕。", "ni1 go3 laam4 hou2 heng1.", "This basket is very light."]
    ],
    "窗簾": [
        ["我拉開窗簾。", "ngo5 laai1 hoi1 coeng1 lim4.", "I open the curtains."],
        ["窗簾係藍色嘅。", "coeng1 lim4 hai6 laam4 sik1 ge3.", "The curtains are blue."]
    ],
    "地毯": [
        ["客廳有張地毯。", "haak3 teng1 jau5 zoeng1 dei6 taan2.", "There is a carpet in the living room."],
        ["地毯好柔軟。", "dei6 taan2 hou2 jau4 jyun5.", "The carpet is very soft."]
    ],
    "遙控器": [
        ["遙控器喺梳化上面。", "jiu4 hung3 hei3 hai2 so1 faa3 soeng6 min6.", "The remote control is on the sofa."],
        ["你可唔可以畀遙控器我？", "nei5 ho2 m4 ho2 ji5 bei2 jiu4 hung3 hei3 ngo5?", "Can you give me the remote control?"]
    ],
    "遮": [
        ["落雨要帶遮。", "lok6 jyu5 jiu3 daai3 ze1.", "You need to bring an umbrella when it rains."],
        ["我唔記得帶遮。", "ngo5 m4 gei3 dak1 daai3 ze1.", "I forgot to bring an umbrella."]
    ],
    "起身": [
        ["我七點起身。", "ngo5 cat1 dim2 hei2 san1.", "I get up at seven."],
        ["我唔想咁早起身。", "ngo5 m4 soeng2 gam3 zou2 hei2 san1.", "I don't want to get up so early."]
    ],
    "瞓醒": [
        ["我八點瞓醒。", "ngo5 baat3 dim2 fan3 seng2.", "I wake up at eight."],
        ["瞓醒之後，我會刷牙。", "fan3 seng2 zi1 hau6, ngo5 wui5 caat2 ngaa4.", "After waking up, I brush my teeth."]
    ],
    "刷牙": [
        ["我朝早刷牙。", "ngo5 ziu1 zou2 caat2 ngaa4.", "I brush my teeth in the morning."],
        ["瞓覺之前要刷牙。", "fan3 gaau3 zi1 cin4 jiu3 caat2 ngaa4.", "You should brush your teeth before sleeping."]
    ],
    "洗面": [
        ["我每日朝早洗面。", "ngo5 mui5 jat6 ziu1 zou2 sai2 min6.", "I wash my face every morning."],
        ["洗面之後，我會梳頭。", "sai2 min6 zi1 hau6, ngo5 wui5 so1 tau4.", "After washing my face, I comb my hair."]
    ],
    "沖涼": [
        ["我夜晚沖涼。", "ngo5 je6 maan5 cung1 loeng4.", "I shower in the evening."],
        ["我沖涼沖咗十分鐘。", "ngo5 cung1 loeng4 cung1 zo2 sap6 fan1 zung1.", "I showered for ten minutes."]
    ],
    "着衫": [
        ["我起身之後着衫。", "ngo5 hei2 san1 zi1 hau6 zoek3 saam1.", "I get dressed after getting up."],
        ["我今日着咗新衫。", "ngo5 gam1 jat6 zoek3 zo2 san1 saam1.", "I'm wearing new clothes today."]
    ],
    "食早餐": [
        ["我七點半食早餐。", "ngo5 cat1 dim2 bun3 sik6 zou2 caan1.", "I have breakfast at half past seven."],
        ["我通常喺屋企食早餐。", "ngo5 tung1 soeng4 hai2 uk1 kei2 sik6 zou2 caan1.", "I usually have breakfast at home."]
    ],
    "出門口": [
        ["我八點出門口。", "ngo5 baat3 dim2 ceot1 mun4 hau2.", "I leave home at eight."],
        ["出門口之前，我會鎖門。", "ceot1 mun4 hau2 zi1 cin4, ngo5 wui5 so2 mun4.", "Before leaving, I lock the door."]
    ],
    "返學": [
        ["我每日返學。", "ngo5 mui5 jat6 faan1 hok6.", "I go to school every day."],
        ["我八點半返學。", "ngo5 baat3 dim2 bun3 faan1 hok6.", "I go to school at half past eight."]
    ],
    "返工": [
        ["我爸爸每日返工。", "ngo5 baa4 baa1 mui5 jat6 faan1 gung1.", "My dad goes to work every day."],
        ["佢九點返工。", "keoi5 gau2 dim2 faan1 gung1.", "He starts work at nine."]
    ],
    "返屋企": [
        ["我五點返屋企。", "ngo5 ng5 dim2 faan1 uk1 kei2.", "I come home at five."],
        ["放學之後，我就返屋企。", "fong3 hok6 zi1 hau6, ngo5 zau6 faan1 uk1 kei2.", "After school, I go straight home."]
    ],
    "食晚飯": [
        ["我哋七點食晚飯。", "ngo5 dei6 cat1 dim2 sik6 maan5 faan6.", "We have dinner at seven."],
        ["我同屋企人一齊食晚飯。", "ngo5 tung4 uk1 kei2 jan4 jat1 cai4 sik6 maan5 faan6.", "I have dinner with my family."]
    ],
    "做功課": [
        ["我放學之後做功課。", "ngo5 fong3 hok6 zi1 hau6 zou6 gung1 fo3.", "I do homework after school."],
        ["我今日有好多功課要做。", "ngo5 gam1 jat6 jau5 hou2 do1 gung1 fo3 jiu3 zou6.", "I have lots of homework to do today."]
    ],
    "瞓覺": [
        ["我十一點瞓覺。", "ngo5 sap6 jat1 dim2 fan3 gaau3.", "I go to sleep at eleven."],
        ["我想早啲瞓覺。", "ngo5 soeng2 zou2 di1 fan3 gaau3.", "I want to go to sleep earlier."]
    ],
    "日常生活": [
        ["我嘅日常生活好忙。", "ngo5 ge3 jat6 soeng4 sang1 wut6 hou2 mong4.", "My daily life is busy."],
        ["我想介紹我嘅日常生活。", "ngo5 soeng2 gaai3 siu6 ngo5 ge3 jat6 soeng4 sang1 wut6.", "I want to introduce my daily routine."]
    ],
    "清潔": [
        ["我每個星期清潔屋企。", "ngo5 mui5 go3 sing1 kei4 cing1 git3 uk1 kei2.", "I clean my home every week."],
        ["保持地方清潔好重要。", "bou2 ci4 dei6 fong1 cing1 git3 hou2 zung6 jiu3.", "Keeping places clean is important."]
    ],
    "執屋": [
        ["我星期六執屋。", "ngo5 sing1 kei4 luk6 zap1 uk1.", "I tidy the house on Saturday."],
        ["我需要執屋。", "ngo5 seoi1 jiu3 zap1 uk1.", "I need to tidy the house."]
    ],
    "掃地": [
        ["我每日掃地。", "ngo5 mui5 jat6 sou3 dei6.", "I sweep the floor every day."],
        ["爸爸喺客廳掃地。", "baa4 baa1 hai2 haak3 teng1 sou3 dei6.", "Dad is sweeping the living room."]
    ],
    "拖地": [
        ["我食完飯之後拖地。", "ngo5 sik6 jyun4 faan6 zi1 hau6 to1 dei6.", "I mop the floor after eating."],
        ["媽媽喺廚房拖地。", "maa4 maa1 hai2 cyu4 fong2 to1 dei6.", "Mum is mopping the kitchen floor."]
    ],
    "洗碗": [
        ["我食完飯洗碗。", "ngo5 sik6 jyun4 faan6 sai2 wun2.", "I wash the dishes after eating."],
        ["今日輪到我洗碗。", "gam1 jat6 leon4 dou3 ngo5 sai2 wun2.", "It's my turn to wash the dishes today."]
    ],
    "洗衫": [
        ["我每個星期洗衫。", "ngo5 mui5 go3 sing1 kei4 sai2 saam1.", "I wash clothes every week."],
        ["啲衫要洗。", "di1 saam1 jiu3 sai2.", "The clothes need washing."]
    ],
    "晾衫": [
        ["我洗完衫就晾衫。", "ngo5 sai2 jyun4 saam1 zau6 long6 saam1.", "I hang the clothes out after washing them."],
        ["媽媽喺露台晾衫。", "maa4 maa1 hai2 lou6 toi4 long6 saam1.", "Mum is hanging clothes out on the balcony."]
    ],
    "摺衫": [
        ["我洗完衫會摺衫。", "ngo5 sai2 jyun4 saam1 wui5 zip3 saam1.", "I fold clothes after washing them."],
        ["請幫我摺衫。", "cing2 bong1 ngo5 zip3 saam1.", "Please help me fold the clothes."]
    ],
    "倒垃圾": [
        ["我每日倒垃圾。", "ngo5 mui5 jat6 dou3 laap6 saap3.", "I take out the rubbish every day."],
        ["垃圾滿喇，要倒垃圾。", "laap6 saap3 mun5 laa3, jiu3 dou3 laap6 saap3.", "The rubbish is full; it needs taking out."]
    ],
    "摺被": [
        ["我起身之後摺被。", "ngo5 hei2 san1 zi1 hau6 zip3 bei6.", "I fold the blanket after getting up."],
        ["你可唔可以幫我摺被？", "nei5 ho2 m4 ho2 ji5 bong1 ngo5 zip3 bei6?", "Can you help me fold the blanket?"]
    ],
    "煮飯": [
        ["我爸爸好鍾意煮飯。", "ngo5 baa4 baa1 hou2 zung1 ji3 zyu2 faan6.", "My dad really likes cooking."],
        ["今日由我煮飯。", "gam1 jat6 jau4 ngo5 zyu2 faan6.", "I'm cooking today."]
    ],
    "淋花": [
        ["我每日淋花。", "ngo5 mui5 jat6 lam4 faa1.", "I water the plants every day."],
        ["啲花需要淋水。", "di1 faa1 seoi1 jiu3 lam4 seoi2.", "The flowers need watering."]
    ],
    "吸塵": [
        ["我星期日吸塵。", "ngo5 sing1 kei4 jat6 kap1 can4.", "I vacuum on Sunday."],
        ["客廳需要吸塵。", "haak3 teng1 seoi1 jiu3 kap1 can4.", "The living room needs vacuuming."]
    ],
    "熨衫": [
        ["爸爸喺熨衫。", "baa4 baa1 hai2 tong3 saam1.", "Dad is ironing clothes."],
        ["呢件衫需要熨。", "ni1 gin6 saam1 seoi1 jiu3 tong3.", "This shirt needs ironing."]
    ],
    "家務": [
        ["我每日都做家務。", "ngo5 mui5 jat6 dou1 zou6 gaa1 mou6.", "I do housework every day."],
        ["我同家人分工做家務。", "ngo5 tung4 gaa1 jan4 fan1 gung1 zou6 gaa1 mou6.", "My family and I share the housework."]
    ],
    "大": [
        ["我屋企好大。", "ngo5 uk1 kei2 hou2 daai6.", "My house is very big."],
        ["我有一間大房。", "ngo5 jau5 jat1 gaan1 daai6 fong2.", "I have a big room."]
    ],
    "細": [
        ["我間房好細。", "ngo5 gaan1 fong2 hou2 sai3.", "My room is very small."],
        ["呢張枱太細。", "ni1 zoeng1 toi2 taai3 sai3.", "This table is too small."]
    ],
    "寬敞": [
        ["客廳好寬敞。", "haak3 teng1 hou2 fun1 cong2.", "The living room is spacious."],
        ["我鍾意住喺寬敞嘅屋。", "ngo5 zung1 ji3 zyu6 hai2 fun1 cong2 ge3 uk1.", "I like living in a spacious house."]
    ],
    "整齊": [
        ["我間房好整齊。", "ngo5 gaan1 fong2 hou2 zing2 cai4.", "My room is very tidy."],
        ["請保持地方整齊。", "cing2 bou2 ci4 dei6 fong1 zing2 cai4.", "Please keep the place tidy."]
    ],
    "亂": [
        ["我間房好亂。", "ngo5 gaan1 fong2 hou2 lyun6.", "My room is very messy."],
        ["啲書擺到好亂。", "di1 syu1 baai2 dou3 hou2 lyun6.", "The books are arranged messily."]
    ],
    "舒服": [
        ["張梳化好舒服。", "zoeng1 so1 faa3 hou2 syu1 fuk6.", "The sofa is very comfortable."],
        ["我鍾意住喺舒服嘅屋。", "ngo5 zung1 ji3 zyu6 hai2 syu1 fuk6 ge3 uk1.", "I like living in a comfortable home."]
    ],
    "光猛": [
        ["間房好光猛。", "gaan1 fong2 hou2 gwong1 maang5.", "The room is very bright."],
        ["我鍾意光猛嘅地方。", "ngo5 zung1 ji3 gwong1 maang5 ge3 dei6 fong1.", "I like bright places."]
    ],
    "暗": [
        ["呢間房好暗。", "ni1 gaan1 fong2 hou2 am3.", "This room is very dark."],
        ["請開燈，呢度太暗。", "cing2 hoi1 dang1, ni1 dou6 taai3 am3.", "Please turn on the light; it's too dark here."]
    ],
    "安靜": [
        ["我間房好安靜。", "ngo5 gaan1 fong2 hou2 on1 zing6.", "My room is very quiet."],
        ["我需要一個安靜嘅地方溫習。", "ngo5 seoi1 jiu3 jat1 go3 on1 zing6 ge3 dei6 fong1 wan1 zaap6.", "I need a quiet place to study."]
    ],
    "嘈": [
        ["街上面好嘈。", "gaai1 soeng6 min6 hou2 cou4.", "It's very noisy in the street."],
        ["隔籬屋好嘈。", "gaak3 lei4 uk1 hou2 cou4.", "The house next door is very noisy."]
    ],
    "舊": [
        ["呢間屋好舊。", "ni1 gaan1 uk1 hou2 gau6.", "This house is very old."],
        ["我有一張舊枱。", "ngo5 jau5 jat1 zoeng1 gau6 toi2.", "I have an old table."]
    ],
    "新": [
        ["我有一間新屋。", "ngo5 jau5 jat1 gaan1 san1 uk1.", "I have a new house."],
        ["呢張新椅好舒服。", "ni1 zoeng1 san1 ji2 hou2 syu1 fuk6.", "This new chair is very comfortable."]
    ],
    "近": [
        ["我屋企近學校。", "ngo5 uk1 kei2 gan6 hok6 haau6.", "My home is near the school."],
        ["超級市場好近。", "ciu1 kap1 si5 coeng4 hou2 gan6.", "The supermarket is very near."]
    ],
    "遠": [
        ["我屋企離學校好遠。", "ngo5 uk1 kei2 lei4 hok6 haau6 hou2 jyun5.", "My home is far from school."],
        ["車站唔係好遠。", "ce1 zaam6 m4 hai6 hou2 jyun5.", "The station isn't very far."]
    ],
    "樓層": [
        ["我住喺第五層。", "ngo5 zyu6 hai2 dai6 ng5 cang4.", "I live on the fifth floor."],
        ["呢棟大廈有十層。", "ni1 dung6 daai6 haa6 jau5 sap6 cang4.", "This building has ten floors."]
    ],
    "住喺邊度": [
        ["你住喺邊度？", "nei5 zyu6 hai2 bin1 dou6?", "Where do you live?"],
        ["你朋友住喺邊度？", "nei5 pang4 jau5 zyu6 hai2 bin1 dou6?", "Where does your friend live?"]
    ],
    "住": [
        ["我住喺英國。", "ngo5 zyu6 hai2 jing1 gwok3.", "I live in the UK."],
        ["我同屋企人一齊住。", "ngo5 tung4 uk1 kei2 jan4 jat1 cai4 zyu6.", "I live with my family."]
    ],
    "租": [
        ["佢喺市中心租屋。", "keoi5 hai2 si5 zung1 sam1 zou1 uk1.", "He rents a home in the city centre."],
        ["我哋想租一間大屋。", "ngo5 dei6 soeng2 zou1 jat1 gaan1 daai6 uk1.", "We want to rent a big house."]
    ],
    "擁有": [
        ["佢擁有自己嘅屋。", "keoi5 jung2 jau5 zi6 gei2 ge3 uk1.", "He owns his own home."],
        ["我哋擁有一個花園。", "ngo5 dei6 jung2 jau5 jat1 go3 faa1 jyun2.", "We own a garden."]
    ],
    "一個人": [
        ["我一個人住。", "ngo5 jat1 go3 jan4 zyu6.", "I live alone."],
        ["佢一個人喺屋企。", "keoi5 jat1 go3 jan4 hai2 uk1 kei2.", "He is home alone."]
    ],
    "同屋企人一齊": [
        ["我同屋企人一齊住。", "ngo5 tung4 uk1 kei2 jan4 jat1 cai4 zyu6.", "I live with my family."],
        ["我鍾意同屋企人一齊食飯。", "ngo5 zung1 ji3 tung4 uk1 kei2 jan4 jat1 cai4 sik6 faan6.", "I like eating with my family."]
    ],
    "有幾多間房": [
        ["你屋企有幾多間房？", "nei5 uk1 kei2 jau5 gei2 do1 gaan1 fong2?", "How many rooms does your home have?"],
        ["我屋企有三間房。", "ngo5 uk1 kei2 jau5 saam1 gaan1 fong2.", "My home has three rooms."]
    ],
    "樓上": [
        ["我間睡房喺樓上。", "ngo5 gaan1 seoi6 fong2 hai2 lau4 soeng6.", "My bedroom is upstairs."],
        ["爸爸喺樓上。", "baa4 baa1 hai2 lau4 soeng6.", "Dad is upstairs."]
    ],
    "樓下": [
        ["廚房喺樓下。", "cyu4 fong2 hai2 lau4 haa6.", "The kitchen is downstairs."],
        ["我喺樓下等你。", "ngo5 hai2 lau4 haa6 dang2 nei5.", "I'll wait for you downstairs."]
    ],
    "隔籬": [
        ["我間房喺廚房隔籬。", "ngo5 gaan1 fong2 hai2 cyu4 fong2 gaak3 lei4.", "My room is next to the kitchen."],
        ["便利店喺學校隔籬。", "bin6 lei6 dim3 hai2 hok6 haau6 gaak3 lei4.", "The convenience store is next to the school."]
    ],
    "對面": [
        ["我屋企對面有間超級市場。", "ngo5 uk1 kei2 deoi3 min6 jau5 gaan1 ciu1 kap1 si5 coeng4.", "There is a supermarket opposite my home."],
        ["學校對面有個公園。", "hok6 haau6 deoi3 min6 jau5 go3 gung1 jyun2.", "There is a park opposite the school."]
    ],
    "搬屋": [
        ["我哋下個月搬屋。", "ngo5 dei6 haa6 go3 jyut6 bun1 uk1.", "We're moving house next month."],
        ["搬屋好麻煩。", "bun1 uk1 hou2 maa4 faan4.", "Moving house is troublesome."]
    ],
    "鄰居": [
        ["我嘅鄰居好友善。", "ngo5 ge3 leon4 geoi1 hou2 jau5 sin6.", "My neighbours are very friendly."],
        ["我同鄰居打招呼。", "ngo5 tung4 leon4 geoi1 daa2 ziu1 fu1.", "I greet my neighbour."]
    ],
    "附近": [
        ["我屋企附近有間學校。", "ngo5 uk1 kei2 fu6 gan6 jau5 gaan1 hok6 haau6.", "There is a school near my home."],
        ["附近有冇巴士站？", "fu6 gan6 jau5 mou5 baa1 si2 zaam6?", "Is there a bus stop nearby?"]
    ],
    "有屋企嘅感覺": [
        ["呢度令我有屋企嘅感覺。", "ni1 dou6 ling6 ngo5 jau5 uk1 kei2 ge3 gam2 gok3.", "This place makes me feel at home."],
        ["同屋企人一齊，我就有屋企嘅感覺。", "tung4 uk1 kei2 jan4 jat1 cai4, ngo5 zau6 jau5 uk1 kei2 ge3 gam2 gok3.", "Being with my family makes me feel at home."]
    ]
};

window.wordUsageDataByTopic[7] = {
    topic: "Home and Daily Life",
    lessons: Object.fromEntries(
        Object.entries(homeExamples).map(([chinese, examples]) => [
            chinese,
            {
                usage: `「${chinese}」可以用嚟描述屋企、日常生活或者相關活動。`,
                grammar: "留意呢個詞語喺句子入面嘅位置。可以配合「喺」表示地點，或者配合時間詞語描述日常習慣。",
                mistakes: "唔好只記住英文意思；要留意成個廣東話詞語點樣放入句子，同埋前後嘅語序。",
                examples: examples.map(([chinese, jyutping, english]) => ({
                    chinese,
                    jyutping,
                    english
                }))
            }
        ])
    )
};
