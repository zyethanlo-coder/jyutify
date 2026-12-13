window.wordUsageDataByTopic = window.wordUsageDataByTopic || {};

const wu12 = (usage, examples, grammar = "This word can be used naturally in everyday conversations about travel and holidays.", mistakes = "Check the word's meaning and position in the sentence.") => ({
    usage,
    grammar,
    mistakes,
    examples: examples.map(([chinese, jyutping, english]) => ({
        chinese, jyutping, english
    }))
});

window.wordUsageDataByTopic[12] = {
    topic: "Countries, Travel and Holidays",
    lessons: {
        "國家": wu12("Used to talk about countries.", [
            ["你去過幾多個國家？", "nei5 heoi3 gwo3 gei2 do1 go3 gwok3 gaa1?", "How many countries have you visited?"],
            ["我想去其他國家旅行。", "ngo5 soeng2 heoi3 kei4 taa1 gwok3 gaa1 leoi5 hang4.", "I want to travel to other countries."]
        ]),
        "中國": wu12("The name of China.", [
            ["我住喺中國。", "ngo5 zyu6 hai2 zung1 gwok3.", "I live in China."],
            ["中國有好多城市。", "zung1 gwok3 jau5 hou2 do1 sing4 si5.", "China has many cities."]
        ]),
        "香港": wu12("The name of Hong Kong.", [
            ["我喺香港出世。", "ngo5 hai2 hoeng1 gong2 ceot1 sai3.", "I was born in Hong Kong."],
            ["香港有好多好嘢食。", "hoeng1 gong2 jau5 hou2 do1 hou2 je5 sik6.", "Hong Kong has lots of delicious food."]
        ]),
        "英國": wu12("The name of the United Kingdom.", [
            ["我而家住喺英國。", "ngo5 ji4 gaa1 zyu6 hai2 jing1 gwok3.", "I live in the UK now."],
            ["英國冬天幾凍。", "jing1 gwok3 dung1 tin1 gei2 dung3.", "The UK is quite cold in winter."]
        ]),
        "美國": wu12("The name of the United States.", [
            ["我想去美國旅行。", "ngo5 soeng2 heoi3 mei5 gwok3 leoi5 hang4.", "I want to travel to the United States."],
            ["佢喺美國讀書。", "keoi5 hai2 mei5 gwok3 duk6 syu1.", "They study in the United States."]
        ]),
        "日本": wu12("The name of Japan.", [
            ["我最鍾意去日本。", "ngo5 zeoi3 zung1 ji3 heoi3 jat6 bun2.", "I like going to Japan the most."],
            ["日本嘅食物好好食。", "jat6 bun2 ge3 sik6 mat6 hou2 hou2 sik6.", "Japanese food is delicious."]
        ]),
        "韓國": wu12("The name of South Korea.", [
            ["我想去韓國睇吓。", "ngo5 soeng2 heoi3 hon4 gwok3 tai2 haa5.", "I want to visit South Korea."],
            ["佢鍾意韓國音樂。", "keoi5 zung1 ji3 hon4 gwok3 jam1 ngok6.", "They like Korean music."]
        ]),
        "法國": wu12("The name of France.", [
            ["法國有好多出名嘅景點。", "faat3 gwok3 jau5 hou2 do1 ceot1 meng2 ge3 ging2 dim2.", "France has many famous attractions."],
            ["我哋下年去法國。", "ngo5 dei6 haa6 nin4 heoi3 faat3 gwok3.", "We are going to France next year."]
        ]),
        "德國": wu12("The name of Germany.", [
            ["我朋友住喺德國。", "ngo5 pang4 jau5 zyu6 hai2 dak1 gwok3.", "My friend lives in Germany."],
            ["德國有好多城市。", "dak1 gwok3 jau5 hou2 do1 sing4 si5.", "Germany has many cities."]
        ]),
        "澳洲": wu12("The name of Australia.", [
            ["我想去澳洲游水。", "ngo5 soeng2 heoi3 ou3 zau1 jau4 seoi2.", "I want to go swimming in Australia."],
            ["澳洲天氣好暖。", "ou3 zau1 tin1 hei3 hou2 nyun5.", "The weather in Australia is warm."]
        ]),
        "加拿大": wu12("The name of Canada.", [
            ["我表哥住喺加拿大。", "ngo5 biu2 go1 zyu6 hai2 gaa1 naa4 daai6.", "My cousin lives in Canada."],
            ["加拿大有好多山。", "gaa1 naa4 daai6 jau5 hou2 do1 saan1.", "Canada has lots of mountains."]
        ]),
        "泰國": wu12("The name of Thailand.", [
            ["我哋去泰國旅行。", "ngo5 dei6 heoi3 taai3 gwok3 leoi5 hang4.", "We are travelling to Thailand."],
            ["泰國嘅天氣好熱。", "taai3 gwok3 ge3 tin1 hei3 hou2 jit6.", "Thailand's weather is very hot."]
        ]),
        "語言": wu12("Used to describe a language.", [
            ["你識講幾多種語言？", "nei5 sik1 gong2 gei2 do1 zung2 jyu5 jin4?", "How many languages can you speak?"],
            ["廣東話係一種語言。", "gwong2 dung1 waa2 hai6 jat1 zung2 jyu5 jin4.", "Cantonese is a language."]
        ]),
        "國籍": wu12("Used to ask or talk about nationality.", [
            ["你嘅國籍係乜嘢？", "nei5 ge3 gwok3 zik6 hai6 mat1 je5?", "What is your nationality?"],
            ["佢有英國國籍。", "keoi5 jau5 jing1 gwok3 gwok3 zik6.", "They have British nationality."]
        ]),
        "外國": wu12("Means a foreign country or abroad.", [
            ["我想去外國讀書。", "ngo5 soeng2 heoi3 ngoi6 gwok3 duk6 syu1.", "I want to study abroad."],
            ["佢有好多外國朋友。", "keoi5 jau5 hou2 do1 ngoi6 gwok3 pang4 jau5.", "They have lots of foreign friends."]
        ]),
        "城市": wu12("Used to describe a city.", [
            ["呢個城市好大。", "ni1 go3 sing4 si5 hou2 daai6.", "This city is very big."],
            ["我鍾意住喺城市。", "ngo5 zung1 ji3 zyu6 hai2 sing4 si5.", "I like living in a city."]
        ]),
        "鄉村": wu12("Used to describe the countryside or a village.", [
            ["鄉村好安靜。", "hoeng1 cyun1 hou2 on1 zing6.", "The countryside is very peaceful."],
            ["我哋去鄉村行吓。", "ngo5 dei6 heoi3 hoeng1 cyun1 haang4 haa5.", "Let's go for a walk in the countryside."]
        ]),
        "沙灘": wu12("A beach; often used with 去 or 喺.", [
            ["我哋去沙灘玩。", "ngo5 dei6 heoi3 saa1 taan1 waan2.", "We are going to play at the beach."],
            ["沙灘上面有好多人。", "saa1 taan1 soeng6 min6 jau5 hou2 do1 jan4.", "There are lots of people on the beach."]
        ]),
        "島": wu12("An island.", [
            ["呢個島好靚。", "ni1 go3 dou2 hou2 leng3.", "This island is beautiful."],
            ["我哋坐船去個島。", "ngo5 dei6 co5 syun4 heoi3 go3 dou2.", "We are taking a boat to the island."]
        ]),
        "山": wu12("A mountain; often used with 行 or 上.", [
            ["我鍾意行山。", "ngo5 zung1 ji3 haang4 saan1.", "I like hiking."],
            ["嗰座山好高。", "go2 zo6 saan1 hou2 gou1.", "That mountain is very tall."]
        ]),
        "酒店": wu12("A hotel; used when talking about accommodation.", [
            ["我哋住呢間酒店。", "ngo5 dei6 zyu6 ni1 gaan1 zau2 dim3.", "We are staying at this hotel."],
            ["呢間酒店好舒服。", "ni1 gaan1 zau2 dim3 hou2 syu1 fuk6.", "This hotel is very comfortable."]
        ]),
        "博物館": wu12("A museum; often used with 參觀.", [
            ["我哋去博物館參觀。", "ngo5 dei6 heoi3 bok3 mat6 gun2 caam1 gun1.", "We are visiting the museum."],
            ["呢個博物館好大。", "ni1 go3 bok3 mat6 gun2 hou2 daai6.", "This museum is very big."]
        ]),
        "寺廟": wu12("A temple.", [
            ["我哋參觀咗一間寺廟。", "ngo5 dei6 caam1 gun1 zo2 jat1 gaan1 zi6 miu6.", "We visited a temple."],
            ["呢間寺廟好出名。", "ni1 gaan1 zi6 miu6 hou2 ceot1 meng2.", "This temple is very famous."]
        ]),
        "城堡": wu12("A castle.", [
            ["我想參觀呢個城堡。", "ngo5 soeng2 caam1 gun1 ni1 go3 sing4 bou2.", "I want to visit this castle."],
            ["呢座城堡好古老。", "ni1 zo6 sing4 bou2 hou2 gu2 lou5.", "This castle is very old."]
        ]),
        "公園": wu12("A park; often used with 去 or 喺.", [
            ["我哋去公園行吓。", "ngo5 dei6 heoi3 gung1 jyun2 haang4 haa5.", "Let's go for a walk in the park."],
            ["公園喺酒店附近。", "gung1 jyun2 hai2 zau2 dim3 fu6 gan6.", "The park is near the hotel."]
        ]),
        "景點": wu12("A tourist attraction or place of interest.", [
            ["呢度有好多景點。", "ni1 dou6 jau5 hou2 do1 ging2 dim2.", "There are lots of attractions here."],
            ["呢個係最出名嘅景點。", "ni1 go3 hai6 zeoi3 ceot1 meng2 ge3 ging2 dim2.", "This is the most famous attraction."]
        ]),
        "風景": wu12("Scenery or views.", [
            ["呢度嘅風景好靚。", "ni1 dou6 ge3 fung1 ging2 hou2 leng3.", "The scenery here is beautiful."],
            ["我鍾意睇山嘅風景。", "ngo5 zung1 ji3 tai2 saan1 ge3 fung1 ging2.", "I like looking at mountain scenery."]
        ]),
        "出名": wu12("Means famous or well-known. Often follows a place or person.", [
            ["呢間餐廳好出名。", "ni1 gaan1 caan1 teng1 hou2 ceot1 meng2.", "This restaurant is very famous."],
            ["日本以美食出名。", "jat6 bun2 ji5 mei5 sik6 ceot1 meng2.", "Japan is famous for its food."]
        ]),
        "參觀": wu12("To visit or look around a place, especially a building or attraction.", [
            ["我哋去參觀博物館。", "ngo5 dei6 heoi3 caam1 gun1 bok3 mat6 gun2.", "We are going to visit the museum."],
            ["你想參觀邊度？", "nei5 soeng2 caam1 gun1 bin1 dou6?", "Where do you want to visit?"]
        ]),
        "附近": wu12("Means nearby or in the surrounding area.", [
            ["酒店附近有餐廳。", "zau2 dim3 fu6 gan6 jau5 caan1 teng1.", "There is a restaurant near the hotel."],
            ["機場附近有酒店。", "gei1 coeng4 fu6 gan6 jau5 zau2 dim3.", "There are hotels near the airport."]
        ]),
        "飛機": wu12("An aeroplane; commonly used with 搭 or 坐.", [
            ["我哋搭飛機去日本。", "ngo5 dei6 daap3 fei1 gei1 heoi3 jat6 bun2.", "We are flying to Japan."],
            ["飛機就快起飛。", "fei1 gei1 zau6 faai3 hei2 fei1.", "The plane is about to take off."]
        ]),
        "火車": wu12("A train; commonly used with 搭 or 坐.", [
            ["我搭火車去倫敦。", "ngo5 daap3 fo2 ce1 heoi3 leon4 deon1.", "I take the train to London."],
            ["火車幾點開？", "fo2 ce1 gei2 dim2 hoi1?", "What time does the train leave?"]
        ]),
        "巴士": wu12("A bus; commonly used with 搭.", [
            ["我每日搭巴士返學。", "ngo5 mui5 jat6 daap3 baa1 si2 faan1 hok6.", "I take the bus to school every day."],
            ["巴士站喺邊度？", "baa1 si2 zaam6 hai2 bin1 dou6?", "Where is the bus stop?"]
        ]),
        "的士": wu12("A taxi; commonly used with 搭 or 坐.", [
            ["我哋搭的士去酒店。", "ngo5 dei6 daap3 dik1 si2 heoi3 zau2 dim3.", "We are taking a taxi to the hotel."],
            ["我想叫的士。", "ngo5 soeng2 giu3 dik1 si2.", "I want to call a taxi."]
        ]),
        "地鐵": wu12("The underground or metro system.", [
            ["我搭地鐵去市中心。", "ngo5 daap3 dei6 tit3 heoi3 si5 zung1 sam1.", "I take the metro to the city centre."],
            ["地鐵站喺附近。", "dei6 tit3 zaam6 hai2 fu6 gan6.", "The metro station is nearby."]
        ]),
        "船": wu12("A boat or ship.", [
            ["我哋坐船去個島。", "ngo5 dei6 co5 syun4 heoi3 go3 dou2.", "We are taking a boat to the island."],
            ["呢隻船好大。", "ni1 zek3 syun4 hou2 daai6.", "This boat is very big."]
        ]),
        "單車": wu12("A bicycle; commonly used with 踩.", [
            ["我鍾意踩單車。", "ngo5 zung1 ji3 caai2 daan1 ce1.", "I like cycling."],
            ["我租咗一架單車。", "ngo5 zou1 zo2 jat1 gaa3 daan1 ce1.", "I rented a bicycle."]
        ]),
        "機場": wu12("An airport.", [
            ["我哋去機場接朋友。", "ngo5 dei6 heoi3 gei1 coeng4 zip3 pang4 jau5.", "We are going to the airport to meet a friend."],
            ["機場好多人。", "gei1 coeng4 hou2 do1 jan4.", "The airport is very busy."]
        ]),
        "車站": wu12("A station, usually for trains or buses.", [
            ["我喺車站等你。", "ngo5 hai2 ce1 zaam6 dang2 nei5.", "I'll wait for you at the station."],
            ["車站喺邊度？", "ce1 zaam6 hai2 bin1 dou6?", "Where is the station?"]
        ]),
        "車票": wu12("A transport ticket.", [
            ["我買咗兩張車票。", "ngo5 maai5 zo2 loeng5 zoeng1 ce1 piu3.", "I bought two tickets."],
            ["車票幾多錢？", "ce1 piu3 gei2 do1 cin2?", "How much is the ticket?"]
        ]),
        "護照": wu12("A passport; needed for many international journeys.", [
            ["出國旅行要帶護照。", "ceot1 gwok3 leoi5 hang4 jiu3 daai3 wu6 ziu3.", "You need to bring your passport when travelling abroad."],
            ["我搵唔到護照。", "ngo5 wan2 m4 dou2 wu6 ziu3.", "I can't find my passport."]
        ]),
        "航班": wu12("A flight; often used with a flight number or time.", [
            ["我嘅航班延誤咗。", "ngo5 ge3 hong4 baan1 jin4 ng6 zo2.", "My flight has been delayed."],
            ["航班幾點出發？", "hong4 baan1 gei2 dim2 ceot1 faat3?", "What time does the flight depart?"]
        ]),
        "出發": wu12("To set off or depart. Often used with a time or destination.", [
            ["我哋聽朝出發。", "ngo5 dei6 ting1 ziu1 ceot1 faat3.", "We are setting off tomorrow morning."],
            ["架飛機九點出發。", "gaa3 fei1 gei1 gau2 dim2 ceot1 faat3.", "The plane departs at nine."]
        ]),
        "到達": wu12("To arrive at a destination.", [
            ["我哋夜晚到達。", "ngo5 dei6 je6 maan5 dou3 daat6.", "We arrive in the evening."],
            ["你幾時到達機場？", "nei5 gei2 si4 dou3 daat6 gei1 coeng4?", "When will you arrive at the airport?"]
        ]),
        "旅程": wu12("A journey or trip.", [
            ["今次旅程好開心。", "gam1 ci3 leoi5 cing4 hou2 hoi1 sam1.", "This trip was really enjoyable."],
            ["我哋嘅旅程好長。", "ngo5 dei6 ge3 leoi5 cing4 hou2 coeng4.", "Our journey is very long."]
        ]),
        "房間": wu12("A room, especially a hotel room.", [
            ["我嘅房間喺三樓。", "ngo5 ge3 fong4 gaan1 hai2 saam1 lau4.", "My room is on the third floor."],
            ["房間好乾淨。", "fong4 gaan1 hou2 gon1 zeng6.", "The room is very clean."]
        ]),
        "單人房": wu12("A hotel room intended for one person.", [
            ["我想訂一間單人房。", "ngo5 soeng2 deng6 jat1 gaan1 daan1 jan4 fong2.", "I want to book a single room."],
            ["單人房一晚幾多錢？", "daan1 jan4 fong2 jat1 maan5 gei2 do1 cin2?", "How much is a single room per night?"]
        ]),
        "雙人房": wu12("A hotel room intended for two people.", [
            ["我哋想要一間雙人房。", "ngo5 dei6 soeng2 jiu3 jat1 gaan1 soeng1 jan4 fong2.", "We would like a double room."],
            ["雙人房有冇浴室？", "soeng1 jan4 fong2 jau5 mou5 juk6 sat1?", "Does the double room have a bathroom?"]
        ]),
        "預訂": wu12("To reserve or book something in advance.", [
            ["我想預訂酒店。", "ngo5 soeng2 jyu6 deng6 zau2 dim3.", "I want to book a hotel."],
            ["你預訂咗機票未？", "nei5 jyu6 deng6 zo2 gei1 piu3 mei6?", "Have you booked the flight ticket yet?"]
        ]),
        "登記入住": wu12("To check in at a hotel.", [
            ["我哋而家去登記入住。", "ngo5 dei6 ji4 gaa1 heoi3 dang1 gei3 jap6 zyu6.", "We're going to check in now."],
            ["幾點可以登記入住？", "gei2 dim2 ho2 ji5 dang1 gei3 jap6 zyu6?", "What time can we check in?"]
        ]),
        "退房": wu12("To check out of a hotel.", [
            ["我哋聽日朝早退房。", "ngo5 dei6 ting1 jat6 ziu1 zou2 teoi3 fong2.", "We check out tomorrow morning."],
            ["幾點要退房？", "gei2 dim2 jiu3 teoi3 fong2?", "What time do we need to check out?"]
        ]),
        "接待處": wu12("The reception desk at a hotel.", [
            ["請問接待處喺邊度？", "cing2 man6 zip3 doi6 cyu3 hai2 bin1 dou6?", "Excuse me, where is reception?"],
            ["我去接待處問吓。", "ngo5 heoi3 zip3 doi6 cyu3 man6 haa5.", "I'll go and ask at reception."]
        ]),
        "鎖匙": wu12("A key; commonly used for a hotel room or door.", [
            ["呢條係房間鎖匙。", "ni1 tiu4 hai6 fong4 gaan1 so2 si4.", "This is the room key."],
            ["我唔記得帶鎖匙。", "ngo5 m4 gei3 dak1 daai3 so2 si4.", "I forgot to bring the key."]
        ]),
        "床": wu12("A bed.", [
            ["張床好舒服。", "zoeng1 cong4 hou2 syu1 fuk6.", "The bed is very comfortable."],
            ["房間有兩張床。", "fong4 gaan1 jau5 loeng5 zoeng1 cong4.", "There are two beds in the room."]
        ]),
        "浴室": wu12("A bathroom.", [
            ["浴室喺房間入面。", "juk6 sat1 hai2 fong4 gaan1 jap6 min6.", "The bathroom is inside the room."],
            ["呢間房有冇浴室？", "ni1 gaan1 fong2 jau5 mou5 juk6 sat1?", "Does this room have a bathroom?"]
        ]),
        "游泳池": wu12("A swimming pool.", [
            ["酒店有游泳池。", "zau2 dim3 jau5 jau4 wing6 ci4.", "The hotel has a swimming pool."],
            ["我哋去游泳池游水。", "ngo5 dei6 heoi3 jau4 wing6 ci4 jau4 seoi2.", "We're going swimming in the pool."]
        ]),
        "早餐": wu12("Breakfast; commonly used with 食 or 食咗.", [
            ["酒店包早餐。", "zau2 dim3 baau1 zou2 caan1.", "Breakfast is included at the hotel."],
            ["我哋八點食早餐。", "ngo5 dei6 baat3 dim2 sik6 zou2 caan1.", "We eat breakfast at eight."]
        ]),
        "有空房": wu12("Means that a hotel has rooms available.", [
            ["請問仲有空房嗎？", "cing2 man6 zung6 jau5 hung1 fong2 maa3?", "Excuse me, are there any rooms available?"],
            ["呢間酒店仲有空房。", "ni1 gaan1 zau2 dim3 zung6 jau5 hung1 fong2.", "This hotel still has rooms available."]
        ]),
        "昂貴": wu12("Means expensive; often used to describe prices or things.", [
            ["呢間酒店好昂貴。", "ni1 gaan1 zau2 dim3 hou2 ngong4 gwai3.", "This hotel is very expensive."],
            ["呢度嘅食物比較昂貴。", "ni1 dou6 ge3 sik6 mat6 bei2 gaau3 ngong4 gwai3.", "The food here is quite expensive."]
        ]),
        "觀光": wu12("Sightseeing; often used with 去 or 進行.", [
            ["我哋去巴黎觀光。", "ngo5 dei6 heoi3 baa1 lai4 gwaan1 gwong1.", "We're going sightseeing in Paris."],
            ["觀光團好受歡迎。", "gun1 gwong1 tyun4 hou2 sau6 fun1 jing4.", "Sightseeing tours are very popular."]
        ]),
        "游水": wu12("To swim; commonly used in Cantonese.", [
            ["我每日都去游水。", "ngo5 mui5 jat6 dou1 heoi3 jau4 seoi2.", "I go swimming every day."],
            ["今日天氣好，去游水啦！", "gam1 jat6 tin1 hei3 hou2, heoi3 jau4 seoi2 laa1!", "The weather is nice today; let's go swimming!"]
        ]),
        "購物": wu12("Shopping; a slightly more formal word than 買嘢.", [
            ["我哋下晝去購物。", "ngo5 dei6 haa6 zau3 heoi3 kau3 mat6.", "We're going shopping this afternoon."],
            ["呢度好適合購物。", "ni1 dou6 hou2 sik1 hap6 kau3 mat6.", "This place is great for shopping."]
        ]),
        "影相": wu12("To take photographs; commonly used with 同 or 喺.", [
            ["我鍾意影相。", "ngo5 zung1 ji3 jing2 soeng2.", "I like taking photos."],
            ["我哋喺沙灘影相。", "ngo5 dei6 hai2 saa1 taan1 jing2 soeng2.", "We took photos at the beach."]
        ]),
        "行山": wu12("To hike or go walking in the mountains.", [
            ["星期日我哋去行山。", "sing1 kei4 jat6 ngo5 dei6 heoi3 haang4 saan1.", "We're going hiking on Sunday."],
            ["行山可以睇風景。", "haang4 saan1 ho2 ji5 tai2 fung1 ging2.", "Hiking lets you enjoy the scenery."]
        ]),
        "露營": wu12("To go camping.", [
            ["我哋下個星期去露營。", "ngo5 dei6 haa6 go3 sing1 kei4 heoi3 lou6 jing4.", "We're going camping next week."],
            ["露營好好玩。", "lou6 jing4 hou2 hou2 waan2.", "Camping is really fun."]
        ]),
        "曬太陽": wu12("To sunbathe or spend time in the sun.", [
            ["我鍾意喺沙灘曬太陽。", "ngo5 zung1 ji3 hai2 saa1 taan1 saai3 taai3 joeng4.", "I like sunbathing at the beach."],
            ["今日好適合曬太陽。", "gam1 jat6 hou2 sik1 hap6 saai3 taai3 joeng4.", "Today is perfect for sunbathing."]
        ]),
        "探索": wu12("To explore or investigate somewhere.", [
            ["我哋想探索呢個島。", "ngo5 dei6 soeng2 taam3 sok3 ni1 go3 dou2.", "We want to explore this island."],
            ["旅行可以探索新地方。", "leoi5 hang4 ho2 ji5 taam3 sok3 san1 dei6 fong1.", "Travelling lets you explore new places."]
        ]),
        "試": wu12("To try something; commonly followed by an activity or object.", [
            ["我想試吓當地美食。", "ngo5 soeng2 si3 haa5 dong1 dei6 mei5 sik6.", "I want to try the local food."],
            ["你可以試吓呢個。", "nei5 ho2 ji5 si3 haa5 ni1 go3.", "You can try this."]
        ]),
        "當地美食": wu12("Local food or specialities from a particular place.", [
            ["我想試吓當地美食。", "ngo5 soeng2 si3 haa5 dong1 dei6 mei5 sik6.", "I want to try the local food."],
            ["當地美食好出名。", "dong1 dei6 mei5 sik6 hou2 ceot1 meng2.", "The local food is very famous."]
        ]),
        "休息": wu12("To rest or take a break.", [
            ["我想休息一陣。", "ngo5 soeng2 jau1 sik1 jat1 zan6.", "I want to rest for a while."],
            ["行咗咁耐，我哋休息吓啦。", "haang4 zo2 gam3 noi6, ngo5 dei6 jau1 sik1 haa5 laa1.", "We've walked for so long; let's have a rest."]
        ]),
        "放鬆": wu12("To relax or unwind.", [
            ["放假可以放鬆吓。", "fong3 gaa3 ho2 ji5 fong3 sung1 haa5.", "You can relax during the holidays."],
            ["我去旅行想放鬆吓。", "ngo5 heoi3 leoi5 hang4 soeng2 fong3 sung1 haa5.", "I want to relax when I travel."]
        ]),
        "冒險": wu12("An adventure or taking a risk.", [
            ["我鍾意冒險。", "ngo5 zung1 ji3 mou6 him2.", "I like adventure."],
            ["今次旅行好似一場冒險。", "gam1 ci3 leoi5 hang4 hou2 ci5 jat1 coeng4 mou6 him2.", "This trip feels like an adventure."]
        ]),
        "體驗": wu12("An experience, or to experience something.", [
            ["呢次係一次特別嘅體驗。", "ni1 ci3 hai6 jat1 ci3 dak6 bit6 ge3 tai2 jim6.", "This is a special experience."],
            ["我想體驗當地生活。", "ngo5 soeng2 tai2 jim6 dong1 dei6 sang1 wut6.", "I want to experience local life."]
        ]),
        "回憶": wu12("A memory or memories.", [
            ["呢次旅行有好多美好回憶。", "ni1 ci3 leoi5 hang4 jau5 hou2 do1 mei5 hou2 wui4 jik1.", "This trip created lots of wonderful memories."],
            ["我會永遠記住呢段回憶。", "ngo5 wui5 wing5 jyun5 gei3 zyu6 ni1 dyun6 wui4 jik1.", "I will remember this memory forever."]
        ]),
        "問題": wu12("A problem or question; meaning depends on context.", [
            ["我遇到一個問題。", "ngo5 jyu6 dou3 jat1 go3 man6 tai4.", "I've encountered a problem."],
            ["有問題可以問我。", "jau5 man6 tai4 ho2 ji5 man6 ngo5.", "You can ask me if you have a question."]
        ]),
        "延誤": wu12("A delay; commonly used for flights and transport.", [
            ["航班延誤咗。", "hong4 baan1 jin4 ng6 zo2.", "The flight has been delayed."],
            ["因為落雨，班車延誤。", "jan1 wai6 lok6 jyu5, baan1 ce1 jin4 ng6.", "The train is delayed because of the rain."]
        ]),
        "取消": wu12("To cancel something; often used for plans or bookings.", [
            ["航班取消咗。", "hong4 baan1 ceoi2 siu1 zo2.", "The flight has been cancelled."],
            ["我哋決定取消行程。", "ngo5 dei6 kyut3 ding6 ceoi2 siu1 hang4 cing4.", "We decided to cancel the itinerary."]
        ]),
        "唔見咗": wu12("Means something has gone missing or been lost.", [
            ["我嘅護照唔見咗。", "ngo5 ge3 wu6 ziu3 m4 gin3 zo2.", "I've lost my passport."],
            ["我唔記得放咗喺邊，張車票唔見咗。", "ngo5 m4 gei3 dak1 fong3 zo2 hai2 bin1, zoeng1 ce1 piu3 m4 gin3 zo2.", "I can't remember where I put it; the ticket is missing."]
        ]),
        "行李": wu12("Luggage or baggage; often used with 帶 or 搬.", [
            ["我有好多行李。", "ngo5 jau5 hou2 do1 haang4 lei5.", "I have lots of luggage."],
            ["請問行李喺邊度攞？", "cing2 man6 haang4 lei5 hai2 bin1 dou6 lo2?", "Where can I collect my luggage?"]
        ]),
        "行李箱": wu12("A suitcase; a type of luggage container.", [
            ["我買咗一個新行李箱。", "ngo5 maai5 zo2 jat1 go3 san1 haang4 lei5 soeng1.", "I bought a new suitcase."],
            ["個行李箱太重。", "go3 haang4 lei5 soeng1 taai3 cung5.", "The suitcase is too heavy."]
        ]),
        "遲到": wu12("To be late for something.", [
            ["我哋差啲遲到。", "ngo5 dei6 caa1 di1 ci4 dou3.", "We were almost late."],
            ["唔好遲到呀！", "m4 hou2 ci4 dou3 aa3!", "Don't be late!"]
        ]),
        "天氣": wu12("The weather; often used with 好, 熱, 凍 or 唔好.", [
            ["今日天氣好好。", "gam1 jat6 tin1 hei3 hou2 hou2.", "The weather is lovely today."],
            ["去旅行之前要睇天氣。", "heoi3 leoi5 hang4 zi1 cin4 jiu3 tai2 tin1 hei3.", "You should check the weather before travelling."]
        ]),
        "落雨": wu12("To rain or be raining.", [
            ["今日落雨。", "gam1 jat6 lok6 jyu5.", "It's raining today."],
            ["如果落雨，我哋就留喺酒店。", "jyu4 gwo2 lok6 jyu5, ngo5 dei6 zau6 lau4 hai2 zau2 dim3.", "If it rains, we'll stay at the hotel."]
        ]),
        "可惜": wu12("Means unfortunately or what a pity; expresses disappointment.", [
            ["可惜今日落雨。", "ho2 sik1 gam1 jat6 lok6 jyu5.", "Unfortunately, it's raining today."],
            ["真係好可惜！", "zan1 hai6 hou2 ho2 sik1!", "What a shame!"]
        ]),
        "好彩": wu12("Means luckily or fortunately; introduces a positive outcome.", [
            ["好彩我帶咗雨傘。", "hou2 coi2 ngo5 daai3 zo2 jyu5 saan3.", "Luckily, I brought an umbrella."],
            ["好彩架飛機冇延誤。", "hou2 coi2 gaa3 fei1 gei1 mou5 jin4 ng6.", "Luckily, the plane wasn't delayed."]
        ]),
        "刺激": wu12("Exciting or thrilling; describes an experience or activity.", [
            ["今次旅行好刺激。", "gam1 ci3 leoi5 hang4 hou2 ci3 gik1.", "This trip is really exciting."],
            ["坐過山車好刺激。", "co5 gwo3 saan1 ce1 hou2 ci3 gik1.", "Riding a roller coaster is thrilling."]
        ]),
        "難忘": wu12("Unforgettable; describes a memorable experience.", [
            ["呢次旅行真係難忘。", "ni1 ci3 leoi5 hang4 zan1 hai6 naan4 mong4.", "This trip is truly unforgettable."],
            ["我有一個難忘嘅假期。", "ngo5 jau5 jat1 go3 naan4 mong4 ge3 gaa3 kei4.", "I had an unforgettable holiday."]
        ]),
        "假期": wu12("A holiday or vacation; often used with 放 or 喺.", [
            ["我哋暑假去旅行。", "ngo5 dei6 syu2 gaa3 heoi3 leoi5 hang4.", "We're travelling during the summer holidays."],
            ["你假期有咩計劃？", "nei5 gaa3 kei4 jau5 me1 gai3 waak6?", "What are your plans for the holidays?"]
        ]),
        "旅行": wu12("To travel or a trip; commonly used with 去.", [
            ["我好鍾意旅行。", "ngo5 hou2 zung1 ji3 leoi5 hang4.", "I really like travelling."],
            ["我哋下年去旅行。", "ngo5 dei6 haa6 nin4 heoi3 leoi5 hang4.", "We're going travelling next year."]
        ]),
        "去外國": wu12("To go abroad; 去 is followed by the destination.", [
            ["我第一次去外國。", "ngo5 dai6 jat1 ci3 heoi3 ngoi6 gwok3.", "It's my first time going abroad."],
            ["你想去邊個外國？", "nei5 soeng2 heoi3 bin1 go3 ngoi6 gwok3?", "Which foreign country do you want to visit?"]
        ]),
        "上年": wu12("Last year; refers to the previous calendar year.", [
            ["我上年去咗日本。", "ngo5 soeng6 nin4 heoi3 zo2 jat6 bun2.", "I went to Japan last year."],
            ["上年我哋一齊旅行。", "soeng6 nin4 ngo5 dei6 jat1 cai4 leoi5 hang4.", "We travelled together last year."]
        ]),
        "出年": wu12("Next year; refers to the following calendar year.", [
            ["我出年想去法國。", "ngo5 ceot1 nin4 soeng2 heoi3 faat3 gwok3.", "I want to go to France next year."],
            ["出年我哋再去旅行。", "ceot1 nin4 ngo5 dei6 zoi3 heoi3 leoi5 hang4.", "We'll travel again next year."]
        ]),
        "之前": wu12("Before or beforehand; usually placed before the action it refers to.", [
            ["出發之前要買車票。", "ceot1 faat3 zi1 cin4 jiu3 maai5 ce1 piu3.", "You need to buy tickets before setting off."],
            ["我之前去過香港。", "ngo5 zi1 cin4 heoi3 gwo3 hoeng1 gong2.", "I've been to Hong Kong before."]
        ]),
        "已經": wu12("Already; usually placed before the verb.", [
            ["我已經預訂咗酒店。", "ngo5 ji5 ging1 jyu6 deng6 zo2 zau2 dim3.", "I've already booked the hotel."],
            ["佢已經到達機場。", "keoi5 ji5 ging1 dou3 daat6 gei1 coeng4.", "They have already arrived at the airport."]
        ]),
        "從來未": wu12("Never before; commonly used before a verb or experience.", [
            ["我從來未去過日本。", "ngo5 cung4 loi4 mei6 heoi3 gwo3 jat6 bun2.", "I've never been to Japan before."],
            ["佢從來未搭過飛機。", "keoi5 cung4 loi4 mei6 daap3 gwo3 fei1 gei1.", "They have never travelled by plane before."]
        ]),
        "最鍾意": wu12("Means like the most or favourite; used before the thing you like.", [
            ["我最鍾意去日本旅行。", "ngo5 zeoi3 zung1 ji3 heoi3 jat6 bun2 leoi5 hang4.", "I like travelling to Japan the most."],
            ["你最鍾意邊個國家？", "nei5 zeoi3 zung1 ji3 bin1 go3 gwok3 gaa1?", "Which country do you like the most?"]
        ]),
        "計劃": wu12("A plan, or to plan something.", [
            ["我有一個旅行計劃。", "ngo5 jau5 jat1 go3 leoi5 hang4 gai3 waak6.", "I have a travel plan."],
            ["我哋計劃出年去澳洲。", "ngo5 dei6 gai3 waak6 ceot1 nin4 heoi3 ou3 zau1.", "We're planning to go to Australia next year."]
        ]),
        "決定": wu12("To decide or make a decision; often followed by an action.", [
            ["我決定去日本旅行。", "ngo5 kyut3 ding6 heoi3 jat6 bun2 leoi5 hang4.", "I've decided to travel to Japan."],
            ["你決定咗未？", "nei5 kyut3 ding6 zo2 mei6?", "Have you decided yet?"]
        ]),
        "一齊": wu12("Together; usually placed before the verb.", [
            ["我哋一齊去旅行。", "ngo5 dei6 jat1 cai4 heoi3 leoi5 hang4.", "Let's travel together."],
            ["你想唔想一齊去？", "nei5 soeng2 m4 soeng2 jat1 cai4 heoi3?", "Do you want to go together?"]
        ]),
        "時間": wu12("Time or a period of time; meaning depends on context.", [
            ["我冇時間去旅行。", "ngo5 mou5 si4 gaan3 heoi3 leoi5 hang4.", "I don't have time to travel."],
            ["你有幾多時間？", "nei5 jau5 gei2 do1 si4 gaan3?", "How much time do you have?"]
        ]),
        "一次": wu12("Once or one time; can describe how many times something happens.", [
            ["我去過日本一次。", "ngo5 heoi3 gwo3 jat6 bun2 jat1 ci3.", "I've been to Japan once."],
            ["我想再去多一次。", "ngo5 soeng2 zoi3 heoi3 do1 jat1 ci3.", "I want to go one more time."]
        ]),
        "期待": wu12("To look forward to something; often followed by an event or experience.", [
            ["我好期待今次旅行。", "ngo5 hou2 kei4 doi6 gam1 ci3 leoi5 hang4.", "I'm really looking forward to this trip."],
            ["我期待見到你。", "ngo5 kei4 doi6 gin3 dou2 nei5.", "I'm looking forward to seeing you."]
        ])
    }
};
