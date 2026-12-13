```javascript
window.wordUsageDataByTopic = window.wordUsageDataByTopic || {};

window.wordUsageDataByTopic[9] = {
    topic: "Weather and Seasons",
    lessons: {
        "天氣": {
            usage: "The general word for weather. Used when asking about or describing weather conditions.",
            grammar: "Commonly appears in 天氣點樣 (what is the weather like?) and 今日嘅天氣 (today's weather).",
            mistakes: "天氣 means weather generally, not a particular condition such as rain or sunshine.",
            examples: [
                { chinese: "今日嘅天氣好好。", jyutping: "gam1 jat6 ge3 tin1 hei3 hou2 hou2", english: "The weather is really nice today." },
                { chinese: "香港嘅天氣點樣？", jyutping: "hoeng1 gong2 ge3 tin1 hei3 dim2 joeng2", english: "What's the weather like in Hong Kong?" }
            ]
        },

        "晴天": {
            usage: "Describes a sunny or clear day.",
            grammar: "Can be used after 係 to describe the weather: 今日係晴天.",
            mistakes: "晴天 describes a clear or sunny day; 陽光 means sunshine.",
            examples: [
                { chinese: "聽日可能係晴天。", jyutping: "ting1 jat6 ho2 nang4 hai6 cing4 tin1", english: "Tomorrow might be sunny." },
                { chinese: "我鍾意晴天多過落雨。", jyutping: "ngo5 zung1 ji3 cing4 tin1 do1 gwo3 lok6 jyu5", english: "I prefer sunny weather to rainy weather." }
            ]
        },

        "雨": {
            usage: "Means rain. Used when talking about rain as a type of weather or a general phenomenon.",
            grammar: "Combines with other words to describe rainfall, such as 大雨 (heavy rain) and 微雨 (light rain).",
            mistakes: "雨 is the noun rain; 落雨 describes the action or condition of raining.",
            examples: [
                { chinese: "今日有雨。", jyutping: "gam1 jat6 jau5 jyu5", english: "There will be rain today." },
                { chinese: "我唔鍾意雨天。", jyutping: "ngo5 m4 zung1 ji3 jyu5 tin1", english: "I don't like rainy weather." }
            ]
        },

        "落雨": {
            usage: "Means that it is raining. A very common everyday Cantonese expression.",
            grammar: "Add 緊 to describe something happening right now: 落緊雨.",
            mistakes: "落雨 describes rain falling, whereas 雨 simply means rain.",
            examples: [
                { chinese: "出面落緊雨。", jyutping: "ceot1 min6 lok6 gan2 jyu5", english: "It's raining outside." },
                { chinese: "琴日落咗成日雨。", jyutping: "kam4 jat6 lok6 zo2 seng4 jat6 jyu5", english: "It rained all day yesterday." }
            ]
        },

        "雲": {
            usage: "Means cloud. Used when describing clouds in the sky.",
            grammar: "Can combine with 多 to form 多雲, meaning cloudy.",
            mistakes: "雲 refers to an individual cloud or clouds generally; 多雲 describes cloudy weather.",
            examples: [
                { chinese: "天上有好多雲。", jyutping: "tin1 soeng6 jau5 hou2 do1 wan4", english: "There are lots of clouds in the sky." },
                { chinese: "啲雲好靚。", jyutping: "di1 wan4 hou2 leng3", english: "The clouds are beautiful." }
            ]
        },

        "多雲": {
            usage: "Describes cloudy weather when there are many clouds.",
            grammar: "Can be used directly after a time expression: 今日多雲.",
            mistakes: "多雲 means cloudy, but it does not necessarily mean that it will rain.",
            examples: [
                { chinese: "今日多雲。", jyutping: "gam1 jat6 do1 wan4", english: "It's cloudy today." },
                { chinese: "聽日會多雲。", jyutping: "ting1 jat6 wui5 do1 wan4", english: "It will be cloudy tomorrow." }
            ]
        },

        "風": {
            usage: "Means wind. Used when talking about moving air or windy conditions.",
            grammar: "Combines with 大 to form 大風, meaning windy.",
            mistakes: "風 is the noun wind; 大風 describes strong wind.",
            examples: [
                { chinese: "今日有風。", jyutping: "gam1 jat6 jau5 fung1", english: "There is wind today." },
                { chinese: "海邊啲風好大。", jyutping: "hoi2 bin1 di1 fung1 hou2 daai6", english: "The wind by the sea is strong." }
            ]
        },

        "大風": {
            usage: "Describes weather with strong winds.",
            grammar: "Often used in expressions such as 今日好大風.",
            mistakes: "大風 means windy or strong winds, not simply a large amount of something.",
            examples: [
                { chinese: "今日好大風。", jyutping: "gam1 jat6 hou2 daai6 fung1", english: "It's very windy today." },
                { chinese: "因為大風，所以我哋留喺屋企。", jyutping: "jan1 wai6 daai6 fung1, so2 ji5 ngo5 dei6 lau4 hai2 uk1 kei2", english: "Because it's very windy, we're staying at home." }
            ]
        },

        "雪": {
            usage: "Means snow. Used when talking about snow generally.",
            grammar: "Combines with 落 to form 落雪, meaning to snow.",
            mistakes: "雪 means snow; 落雪 describes snow falling.",
            examples: [
                { chinese: "我未見過雪。", jyutping: "ngo5 mei6 gin3 gwo3 syut3", english: "I've never seen snow." },
                { chinese: "山上有好多雪。", jyutping: "saan1 soeng6 jau5 hou2 do1 syut3", english: "There is lots of snow on the mountain." }
            ]
        },

        "落雪": {
            usage: "Means that it is snowing.",
            grammar: "Add 緊 to describe snow falling right now: 落緊雪.",
            mistakes: "Use 落雪 for snowing and 落雨 for raining.",
            examples: [
                { chinese: "出面落緊雪。", jyutping: "ceot1 min6 lok6 gan2 syut3", english: "It's snowing outside." },
                { chinese: "尋日落咗雪。", jyutping: "cam4 jat6 lok6 zo2 syut3", english: "It snowed yesterday." }
            ]
        },

        "暴風雨": {
            usage: "A storm involving very strong wind and heavy rain.",
            grammar: "Used as a noun, often with 有 or 一場.",
            mistakes: "暴風雨 describes a storm; 大雨 only describes heavy rain.",
            examples: [
                { chinese: "今晚可能有暴風雨。", jyutping: "gam1 maan5 ho2 nang4 jau5 bou6 fung1 jyu5", english: "There may be a storm tonight." },
                { chinese: "呢場暴風雨好勁。", jyutping: "ni1 coeng4 bou6 fung1 jyu5 hou2 ging6", english: "This storm is really strong." }
            ]
        },

        "雷": {
            usage: "Means thunder, the loud sound heard during a thunderstorm.",
            grammar: "Often appears in 行雷, meaning there is thunder or thunder is rumbling.",
            mistakes: "雷 is thunder, the sound; 閃電 is lightning, the flash of light.",
            examples: [
                { chinese: "頭先行雷。", jyutping: "tau4 sin1 haang4 leoi4", english: "There was thunder just now." },
                { chinese: "我聽到雷聲。", jyutping: "ngo5 teng1 dou2 leoi4 seng1", english: "I can hear thunder." }
            ]
        },

        "閃電": {
            usage: "Means lightning, the flash of light during a thunderstorm.",
            grammar: "Can be used with 有 to say that there is lightning.",
            mistakes: "閃電 is the flash of light; 雷 is the sound.",
            examples: [
                { chinese: "我見到閃電。", jyutping: "ngo5 gin3 dou2 sim2 din6", english: "I saw lightning." },
                { chinese: "閃電好光。", jyutping: "sim2 din6 hou2 gwong1", english: "The lightning is very bright." }
            ]
        },

        "彩虹": {
            usage: "Means rainbow. Used when describing a rainbow in the sky.",
            grammar: "Often appears with 有: 天空有彩虹.",
            mistakes: "彩虹 refers to the rainbow itself, not the colours generally.",
            examples: [
                { chinese: "雨後有彩虹。", jyutping: "jyu5 hau6 jau5 coi2 hung4", english: "There is a rainbow after the rain." },
                { chinese: "呢條彩虹好靚。", jyutping: "ni1 tiu4 coi2 hung4 hou2 leng3", english: "This rainbow is beautiful." }
            ]
        },

        "霧": {
            usage: "Means fog or mist, which can make it difficult to see clearly.",
            grammar: "Can combine with 大 to describe thick fog: 大霧.",
            mistakes: "霧 is fog close to the ground; 雲 refers to clouds in the sky.",
            examples: [
                { chinese: "今朝好多霧。", jyutping: "gam1 ziu1 hou2 do1 mou6", english: "There was lots of fog this morning." },
                { chinese: "因為有霧，所以睇唔清楚。", jyutping: "jan1 wai6 jau5 mou6, so2 ji5 tai2 m4 cing1 co2", english: "Because of the fog, I can't see clearly." }
            ]
        },

        "熱": {
            usage: "Means hot. Can describe weather, objects or how someone feels.",
            grammar: "Often combines with 好 to mean very hot: 好熱.",
            mistakes: "熱 describes something hot; 暖 means warm and is less intense.",
            examples: [
                { chinese: "今日好熱。", jyutping: "gam1 jat6 hou2 jit6", english: "It's very hot today." },
                { chinese: "我覺得好熱。", jyutping: "ngo5 gok3 dak1 hou2 jit6", english: "I feel very hot." }
            ]
        },

        "凍": {
            usage: "Means cold, especially when describing temperature or how someone feels.",
            grammar: "Often combines with 好: 好凍.",
            mistakes: "凍 means cold; 涼 usually describes cooler but less cold conditions.",
            examples: [
                { chinese: "今日好凍。", jyutping: "gam1 jat6 hou2 dung3", english: "It's very cold today." },
                { chinese: "我隻手好凍。", jyutping: "ngo5 zek3 sau2 hou2 dung3", english: "My hand is very cold." }
            ]
        },

        "暖": {
            usage: "Means warm, usually describing a comfortable level of heat.",
            grammar: "Can be used after 好 to describe warm weather: 好暖.",
            mistakes: "暖 means warm, whereas 熱 generally means hot.",
            examples: [
                { chinese: "今日天氣好暖。", jyutping: "gam1 jat6 tin1 hei3 hou2 nyun5", english: "The weather is very warm today." },
                { chinese: "春天天氣開始暖返。", jyutping: "ceon1 tin1 tin1 hei3 hoi1 ci2 nyun5 faan1", english: "The weather starts getting warm again in spring." }
            ]
        },

        "涼": {
            usage: "Means cool, often describing pleasantly cool weather.",
            grammar: "Can combine with 有啲 to mean a little cool: 有啲涼.",
            mistakes: "涼 means cool; 凍 describes colder conditions.",
            examples: [
                { chinese: "今晚有啲涼。", jyutping: "gam1 maan5 jau5 di1 loeng4", english: "It's a little cool tonight." },
                { chinese: "秋天天氣比較涼。", jyutping: "cau1 tin1 tin1 hei3 bei2 gaau3 loeng4", english: "The weather is cooler in autumn." }
            ]
        },

        "溫度": {
            usage: "Means temperature. Used when discussing how hot or cold something is.",
            grammar: "Often followed by 幾多度 when asking how many degrees something is.",
            mistakes: "溫度 means temperature; 度 refers to a degree.",
            examples: [
                { chinese: "今日嘅溫度係幾多？", jyutping: "gam1 jat6 ge3 wan1 dou6 hai6 gei2 do1", english: "What is today's temperature?" },
                { chinese: "室外溫度好低。", jyutping: "sat1 ngoi6 wan1 dou6 hou2 dai1", english: "The outdoor temperature is very low." }
            ]
        },

        "度": {
            usage: "Means degree. Used as a unit when measuring temperature.",
            grammar: "The number comes before 度: 二十度 (20 degrees).",
            mistakes: "When talking about temperature, 度 is the unit, while 溫度 is the temperature itself.",
            examples: [
                { chinese: "今日有二十五度。", jyutping: "gam1 jat6 jau5 ji6 sap6 ng5 dou6", english: "It's 25 degrees today." },
                { chinese: "聽日會跌幾度。", jyutping: "ting1 jat6 wui5 dit3 gei2 dou6", english: "The temperature will drop by a few degrees tomorrow." }
            ]
        },

        "濕度": {
            usage: "Means humidity, referring to the amount of moisture in the air.",
            grammar: "Can be combined with 高 or 低 to describe humidity levels.",
            mistakes: "濕度 is a measurement of humidity; 潮濕 describes something being humid or damp.",
            examples: [
                { chinese: "今日濕度好高。", jyutping: "gam1 jat6 sap1 dou6 hou2 gou1", english: "The humidity is very high today." },
                { chinese: "冬天嘅濕度通常低啲。", jyutping: "dung1 tin1 ge3 sap1 dou6 tung1 soeng4 dai1 di1", english: "Humidity is usually lower in winter." }
            ]
        },

        "潮濕": {
            usage: "Describes humid or damp conditions, especially when the air contains a lot of moisture.",
            grammar: "Can describe the weather or a place: 天氣好潮濕.",
            mistakes: "潮濕 describes a condition; 濕度 is the measurement of humidity.",
            examples: [
                { chinese: "香港夏天好潮濕。", jyutping: "hoeng1 gong2 haa6 tin1 hou2 ciu4 sap1", english: "Hong Kong is very humid in summer." },
                { chinese: "間房又熱又潮濕。", jyutping: "gaan1 fong2 jau6 jit6 jau6 ciu4 sap1", english: "The room is both hot and humid." }
            ]
        },

        "乾燥": {
            usage: "Means dry, describing a lack of moisture in the air or an object.",
            grammar: "Can be used after 好 to describe dry conditions: 好乾燥.",
            mistakes: "乾燥 describes dryness; 潮濕 describes humid or damp conditions.",
            examples: [
                { chinese: "冬天嘅空氣比較乾燥。", jyutping: "dung1 tin1 ge3 hung1 hei3 bei2 gaau3 gon1 cou3", english: "The air is drier in winter." },
                { chinese: "呢個地方又熱又乾燥。", jyutping: "ni1 go3 dei6 fong1 jau6 jit6 jau6 gon1 cou3", english: "This place is hot and dry." }
            ]
        },

        "凍到震": {
            usage: "An informal expression meaning extremely cold, literally suggesting that someone is cold enough to shiver.",
            grammar: "Uses 到 to show the result or extent of the cold: 凍到震.",
            mistakes: "This is an emphatic expression used in conversation, rather than a formal weather-report phrase.",
            examples: [
                { chinese: "今日凍到震！", jyutping: "gam1 jat6 dung3 dou3 zan3", english: "It's freezing cold today!" },
                { chinese: "我喺外面凍到震。", jyutping: "ngo5 hai2 ngoi6 min6 dung3 dou3 zan3", english: "I was freezing outside." }
            ]
        },

        "熱到爆": {
            usage: "An informal expression meaning extremely hot.",
            grammar: "Uses 到 to emphasise the extent of the heat.",
            mistakes: "This is an exaggerated conversational expression, not something normally used in formal weather forecasts.",
            examples: [
                { chinese: "今日熱到爆！", jyutping: "gam1 jat6 jit6 dou3 baau3", english: "It's unbelievably hot today!" },
                { chinese: "間房熱到爆。", jyutping: "gaan1 fong2 jit6 dou3 baau3", english: "The room is boiling hot." }
            ]
        },

        "氣候": {
            usage: "Means climate, referring to the usual weather patterns of a place over a long period.",
            grammar: "Often appears with a place name: 香港嘅氣候 (Hong Kong's climate).",
            mistakes: "氣候 means climate over time; 天氣 means the weather at a particular time.",
            examples: [
                { chinese: "香港嘅氣候比較潮濕。", jyutping: "hoeng1 gong2 ge3 hei3 hau6 bei2 gaau3 ciu4 sap1", english: "Hong Kong's climate is relatively humid." },
                { chinese: "呢度嘅氣候好溫和。", jyutping: "ni1 dou6 ge3 hei3 hau6 hou2 wan1 wo4", english: "The climate here is very mild." }
            ]
        },

        "熱帶": {
            usage: "Means tropical. Used when describing regions or climates near the equator.",
            grammar: "Often appears before 氣候 to form 熱帶氣候 (tropical climate).",
            mistakes: "熱帶 describes a tropical region or climate; 熱 simply means hot.",
            examples: [
                { chinese: "泰國有熱帶氣候。", jyutping: "taai3 gwok3 jau5 jit6 daai3 hei3 hau6", english: "Thailand has a tropical climate." },
                { chinese: "熱帶地方通常比較熱。", jyutping: "jit6 daai3 dei6 fong1 tung1 soeng4 bei2 gaau3 jit6", english: "Tropical places are usually hotter." }
            ]
        },

        "溫和": {
            usage: "Means mild or moderate. Often used to describe a climate that is neither extremely hot nor extremely cold.",
            grammar: "Can follow 氣候 or 天氣: 氣候溫和.",
            mistakes: "溫和 means mild; 暖 specifically describes warmth.",
            examples: [
                { chinese: "呢度嘅氣候好溫和。", jyutping: "ni1 dou6 ge3 hei3 hau6 hou2 wan1 wo4", english: "The climate here is very mild." },
                { chinese: "春天天氣比較溫和。", jyutping: "ceon1 tin1 tin1 hei3 bei2 gaau3 wan1 wo4", english: "The weather is milder in spring." }
            ]
        },

        "變化": {
            usage: "Means change or variation. Used when something becomes different.",
            grammar: "Often follows 有 to describe a change: 天氣有變化.",
            mistakes: "變化 is a noun meaning change or variation; 變 can be used as a verb meaning to change.",
            examples: [
                { chinese: "天氣變化好大。", jyutping: "tin1 hei3 bin3 faa3 hou2 daai6", english: "The weather changes a lot." },
                { chinese: "最近天氣有啲變化。", jyutping: "zeoi3 gan6 tin1 hei3 jau5 di1 bin3 faa3", english: "The weather has changed a little recently." }
            ]
        },

        "季節": {
            usage: "Means season. Used when talking about the different periods of the year.",
            grammar: "Can be followed by a number or description, such as 四個季節 (four seasons).",
            mistakes: "季節 means season; 天氣 means weather.",
            examples: [
                { chinese: "一年有四個季節。", jyutping: "jat1 nin4 jau5 sei3 go3 gwai3 zit3", english: "There are four seasons in a year." },
                { chinese: "你最鍾意邊個季節？", jyutping: "nei5 zeoi3 zung1 ji3 bin1 go3 gwai3 zit3", english: "Which season do you like most?" }
            ]
        },

        "春天": {
            usage: "Means spring, the season between winter and summer.",
            grammar: "Can be used before or after a description: 春天天氣暖.",
            mistakes: "春天 is spring; 春季 is another, slightly more formal way to refer to the spring season.",
            examples: [
                { chinese: "春天啲花會開。", jyutping: "ceon1 tin1 di1 faa1 wui5 hoi1", english: "Flowers bloom in spring." },
                { chinese: "我最鍾意春天。", jyutping: "ngo5 zeoi3 zung1 ji3 ceon1 tin1", english: "I like spring the most." }
            ]
        },

        "夏天": {
            usage: "Means summer, the warmest season in many countries.",
            grammar: "Can be used with 喺 to describe something happening in summer: 喺夏天.",
            mistakes: "夏天 is summer; don't confuse it with 熱, which means hot.",
            examples: [
                { chinese: "夏天通常好熱。", jyutping: "haa6 tin1 tung1 soeng4 hou2 jit6", english: "Summer is usually very hot." },
                { chinese: "我鍾意夏天去游水。", jyutping: "ngo5 zung1 ji3 haa6 tin1 heoi3 jau4 seoi2", english: "I like going swimming in summer." }
            ]
        },

        "秋天": {
            usage: "Means autumn or fall, the season between summer and winter.",
            grammar: "Often used as a time expression at the beginning of a sentence.",
            mistakes: "秋天 means autumn; 涼 means cool.",
            examples: [
                { chinese: "秋天天氣開始涼。", jyutping: "cau1 tin1 tin1 hei3 hoi1 ci2 loeng4", english: "The weather starts getting cooler in autumn." },
                { chinese: "秋天啲樹葉會變色。", jyutping: "cau1 tin1 di1 syu6 jip6 wui5 bin3 sik1", english: "Tree leaves change colour in autumn." }
            ]
        },

        "冬天": {
            usage: "Means winter, the coldest season in many countries.",
            grammar: "Can be used as a time expression: 冬天好凍.",
            mistakes: "冬天 is winter; 凍 means cold.",
            examples: [
                { chinese: "英國冬天好凍。", jyutping: "jing1 gwok3 dung1 tin1 hou2 dung3", english: "Winter in the UK is very cold." },
                { chinese: "冬天我會着外套。", jyutping: "dung1 tin1 ngo5 wui5 zoek3 ngoi6 tou3", english: "I wear a coat in winter." }
            ]
        },

        "年": {
            usage: "Means year. Used when talking about a period of twelve months or a particular year.",
            grammar: "Often combines with numbers or other time expressions: 一年 (one year), 今年 (this year).",
            mistakes: "年 means year; 天 means day.",
            examples: [
                { chinese: "一年有四個季節。", jyutping: "jat1 nin4 jau5 sei3 go3 gwai3 zit3", english: "There are four seasons in a year." },
                { chinese: "今年冬天好凍。", jyutping: "gam1 nin4 dung1 tin1 hou2 dung3", english: "It's very cold this winter." }
            ]
        },

        "花": {
            usage: "Means flower. Used when talking about flowers in general.",
            grammar: "Can combine with colours or types to describe particular flowers.",
            mistakes: "花 is a flower; 開花 means to blossom or bloom.",
            examples: [
                { chinese: "公園有好多花。", jyutping: "gung1 jyun2 jau5 hou2 do1 faa1", english: "There are lots of flowers in the park." },
                { chinese: "我鍾意紅色嘅花。", jyutping: "ngo5 zung1 ji3 hung4 sik1 ge3 faa1", english: "I like red flowers." }
            ]
        },

        "開花": {
            usage: "Means to blossom or bloom, describing flowers opening.",
            grammar: "Often follows a subject such as 花 or 樹: 啲花開花.",
            mistakes: "花 is the flower itself; 開花 describes the action of blooming.",
            examples: [
                { chinese: "春天啲花開始開花。", jyutping: "ceon1 tin1 di1 faa1 hoi1 ci2 hoi1 faa1", english: "Flowers start blooming in spring." },
                { chinese: "呢棵樹開花喇。", jyutping: "ni1 fo2 syu6 hoi1 faa1 laa3", english: "This tree has blossomed." }
            ]
        },

        "葉": {
            usage: "Means leaf or leaves. Used when talking about the leaves of plants and trees.",
            grammar: "Often appears with a classifier such as 塊 or 片 when counting leaves.",
            mistakes: "葉 means leaf; 樹葉 specifically means tree leaves.",
            examples: [
                { chinese: "地下有好多葉。", jyutping: "dei6 haa6 jau5 hou2 do1 jip6", english: "There are lots of leaves on the ground." },
                { chinese: "呢塊葉係黃色嘅。", jyutping: "ni1 faai3 jip6 hai6 wong4 sik1 ge3", english: "This leaf is yellow." }
            ]
        },

        "落葉": {
            usage: "Means falling leaves or fallen leaves, particularly in autumn.",
            grammar: "Can be used as a noun to describe leaves that have fallen from trees.",
            mistakes: "葉 means leaves generally; 落葉 specifically refers to leaves falling or fallen leaves.",
            examples: [
                { chinese: "秋天有好多落葉。", jyutping: "cau1 tin1 jau5 hou2 do1 lok6 jip6", english: "There are lots of fallen leaves in autumn." },
                { chinese: "風吹到啲落葉四圍飛。", jyutping: "fung1 ceoi1 dou3 di1 lok6 jip6 sei3 wai4 fei1", english: "The wind blows the fallen leaves all over the place." }
            ]
        },

        "陽光": {
            usage: "Means sunshine or sunlight.",
            grammar: "Often appears with 有 or 好多 to describe the amount of sunshine.",
            mistakes: "陽光 means sunshine; 晴天 describes sunny weather.",
            examples: [
                { chinese: "今日陽光充足。", jyutping: "gam1 jat6 joeng4 gwong1 cung1 zuk1", english: "There is plenty of sunshine today." },
                { chinese: "我鍾意冬天嘅陽光。", jyutping: "ngo5 zung1 ji3 dung1 tin1 ge3 joeng4 gwong1", english: "I like the winter sunshine." }
            ]
        },

        "日出": {
            usage: "Means sunrise, the time when the sun appears above the horizon.",
            grammar: "Often used with 睇 to describe watching the sunrise.",
            mistakes: "日出 is sunrise; 日落 is sunset.",
            examples: [
                { chinese: "我想睇日出。", jyutping: "ngo5 soeng2 tai2 jat6 ceot1", english: "I want to watch the sunrise." },
                { chinese: "今日日出好早。", jyutping: "gam1 jat6 jat6 ceot1 hou2 zou2", english: "The sun rises early today." }
            ]
        },

        "日落": {
            usage: "Means sunset, the time when the sun disappears below the horizon.",
            grammar: "Often used with 睇 when talking about watching the sunset.",
            mistakes: "日落 is sunset; 日出 is sunrise.",
            examples: [
                { chinese: "我哋一齊睇日落。", jyutping: "ngo5 dei6 jat1 cai4 tai2 jat6 lok6", english: "Let's watch the sunset together." },
                { chinese: "冬天日落得比較早。", jyutping: "dung1 tin1 jat6 lok6 dak1 bei2 gaau3 zou2", english: "The sun sets earlier in winter." }
            ]
        },

        "季節性": {
            usage: "Means seasonal, describing something that happens or changes depending on the season.",
            grammar: "Usually appears before a noun or in descriptions of seasonal patterns.",
            mistakes: "季節 means season; 季節性 means seasonal or related to seasons.",
            examples: [
                { chinese: "呢種花有季節性。", jyutping: "ni1 zung2 faa1 jau5 gwai3 zit3 sing3", english: "This type of flower is seasonal." },
                { chinese: "呢度有季節性嘅天氣變化。", jyutping: "ni1 dou6 jau5 gwai3 zit3 sing3 ge3 tin1 hei3 bin3 faa3", english: "There are seasonal weather changes here." }
            ]
        },

        "全年": {
            usage: "Means throughout the whole year or all year round.",
            grammar: "Often appears before a verb or description to show that something happens throughout the year.",
            mistakes: "全年 means the entire year; 每年 means every year.",
            examples: [
                { chinese: "呢度全年都好暖。", jyutping: "ni1 dou6 cyun4 nin4 dou1 hou2 nyun5", english: "It's warm here all year round." },
                { chinese: "呢間商店全年開放。", jyutping: "ni1 gaan1 soeng1 dim3 cyun4 nin4 hoi1 fong3", english: "This shop is open all year round." }
            ]
        },

        "天氣預報": {
            usage: "Means weather forecast, information predicting future weather conditions.",
            grammar: "Often follows 睇 or 聽: 睇天氣預報 (watch/check the weather forecast).",
            mistakes: "天氣預報 is a forecast about future weather; 天氣報告 is a weather report.",
            examples: [
                { chinese: "我每日都睇天氣預報。", jyutping: "ngo5 mui5 jat6 dou1 tai2 tin1 hei3 jyu6 bou3", english: "I check the weather forecast every day." },
                { chinese: "天氣預報話聽日會落雨。", jyutping: "tin1 hei3 jyu6 bou3 waa6 ting1 jat6 wui5 lok6 jyu5", english: "The forecast says it will rain tomorrow." }
            ]
        },

        "聽日": {
            usage: "Means tomorrow. A very common everyday Cantonese time expression.",
            grammar: "Usually appears at the beginning of a sentence or before a verb.",
            mistakes: "聽日 means tomorrow; 今日 means today and 尋日 means yesterday.",
            examples: [
                { chinese: "聽日會落雨。", jyutping: "ting1 jat6 wui5 lok6 jyu5", english: "It will rain tomorrow." },
                { chinese: "我聽日去睇天氣預報。", jyutping: "ngo5 ting1 jat6 heoi3 tai2 tin1 hei3 jyu6 bou3", english: "I'll check the weather forecast tomorrow." }
            ]
        },

        "預計": {
            usage: "Means to expect, estimate or predict something.",
            grammar: "Often followed by a clause describing what is expected: 預計聽日會落雨.",
            mistakes: "預計 suggests an estimate or prediction, rather than absolute certainty.",
            examples: [
                { chinese: "預計聽日會落雨。", jyutping: "jyu6 gai3 ting1 jat6 wui5 lok6 jyu5", english: "It's expected to rain tomorrow." },
                { chinese: "我預計下星期會凍啲。", jyutping: "ngo5 jyu6 gai3 haa6 sing1 kei4 wui5 dung3 di1", english: "I expect it will be colder next week." }
            ]
        },

        "可能": {
            usage: "Means possibly, perhaps or probably, depending on context.",
            grammar: "Usually comes before the verb or description it modifies: 可能會落雨.",
            mistakes: "可能 expresses possibility, not certainty.",
            examples: [
                { chinese: "聽日可能會落雨。", jyutping: "ting1 jat6 ho2 nang4 wui5 lok6 jyu5", english: "It might rain tomorrow." },
                { chinese: "今日可能會好凍。", jyutping: "gam1 jat6 ho2 nang4 wui5 hou2 dung3", english: "It might be very cold today." }
            ]
        },

        "機會": {
            usage: "Means chance or opportunity. In weather conversations, it can describe the likelihood of something happening.",
            grammar: "Often appears in 有機會, meaning there is a chance that something will happen.",
            mistakes: "機會 means chance or opportunity; 可能 means possibly.",
            examples: [
                { chinese: "聽日有機會落雨。", jyutping: "ting1 jat6 jau5 gei1 wui6 lok6 jyu5", english: "There is a chance it will rain tomorrow." },
                { chinese: "今個星期有機會落雪。", jyutping: "gam1 go3 sing1 kei4 jau5 gei1 wui6 lok6 syut3", english: "There is a chance it will snow this week." }
            ]
        },

        "大雨": {
            usage: "Means heavy rain or a large amount of rainfall.",
            grammar: "Often used with 落 to describe heavy rain falling: 落大雨.",
            mistakes: "大雨 means heavy rain; 暴雨 usually describes particularly intense rainfall or a rainstorm.",
            examples: [
                { chinese: "出面落緊大雨。", jyutping: "ceot1 min6 lok6 gan2 daai6 jyu5", english: "It's raining heavily outside." },
                { chinese: "因為落大雨，所以我冇出街。", jyutping: "jan1 wai6 lok6 daai6 jyu5, so2 ji5 ngo5 mou5 ceot1 gaai1", english: "Because it was raining heavily, I didn't go out." }
            ]
        },

        "微雨": {
            usage: "Means light rain or drizzle.",
            grammar: "Used as a noun or weather description, particularly in forecasts.",
            mistakes: "微雨 is light rain; 大雨 is heavy rain.",
            examples: [
                { chinese: "今日有微雨。", jyutping: "gam1 jat6 jau5 mei4 jyu5", english: "There will be light rain today." },
                { chinese: "微雨唔會影響我哋出街。", jyutping: "mei4 jyu5 m4 wui5 jing2 hoeng2 ngo5 dei6 ceot1 gaai1", english: "Light rain won't affect us going out." }
            ]
        },

        "暴雨": {
            usage: "Means torrential rain or a rainstorm, describing very heavy rainfall.",
            grammar: "Often appears with 有 or 一場 when describing a rainstorm.",
            mistakes: "暴雨 describes extremely heavy rain; 大雨 is a more general expression for heavy rain.",
            examples: [
                { chinese: "今晚可能有暴雨。", jyutping: "gam1 maan5 ho2 nang4 jau5 bou6 jyu5", english: "There may be torrential rain tonight." },
                { chinese: "暴雨令好多道路水浸。", jyutping: "bou6 jyu5 ling6 hou2 do1 dou6 lou6 seoi2 zam3", english: "The rainstorm caused flooding on many roads." }
            ]
        },

        "颱風": {
            usage: "Means typhoon, a powerful tropical storm.",
            grammar: "Often appears with 有 or 嚟 to describe a typhoon approaching.",
            mistakes: "颱風 is a specific type of tropical cyclone; 暴風雨 is a general storm.",
            examples: [
                { chinese: "颱風聽日可能會到。", jyutping: "toi4 fung1 ting1 jat6 ho2 nang4 wui5 dou3", english: "The typhoon might arrive tomorrow." },
                { chinese: "颱風期間我哋留喺屋企。", jyutping: "toi4 fung1 kei4 gaan1 ngo5 dei6 lau4 hai2 uk1 kei2", english: "We stay at home during a typhoon." }
            ]
        },

        "警告": {
            usage: "Means warning. Used when alerting people about possible danger or a problem.",
            grammar: "Often appears with 發出 (issue) or 收到 (receive).",
            mistakes: "警告 is a warning; 提醒 means to remind or alert someone.",
            examples: [
                { chinese: "天文台發出暴雨警告。", jyutping: "tin1 man4 toi4 faat3 ceot1 bou6 jyu5 ging2 gou3", english: "The observatory issued a rainstorm warning." },
                { chinese: "我收到颱風警告。", jyutping: "ngo5 sau1 dou2 toi4 fung1 ging2 gou3", english: "I received a typhoon warning." }
            ]
        },

        "天氣報告": {
            usage: "Means weather report, information describing current or recent weather conditions.",
            grammar: "Often follows 睇 or 聽 when talking about checking a report.",
            mistakes: "天氣報告 is a report; 天氣預報 specifically predicts future weather.",
            examples: [
                { chinese: "我啱啱睇完天氣報告。", jyutping: "ngo5 ngaam1 ngaam1 tai2 jyun4 tin1 hei3 bou3 gou3", english: "I've just finished watching the weather report." },
                { chinese: "天氣報告話今日會好凍。", jyutping: "tin1 hei3 bou3 gou3 waa6 gam1 jat6 wui5 hou2 dung3", english: "The weather report says it will be very cold today." }
            ]
        },

        "放晴": {
            usage: "Means that the weather clears up, usually after rain or cloudy conditions.",
            grammar: "Can follow a time expression: 下午放晴 (clears up in the afternoon).",
            mistakes: "放晴 means the weather becomes clear; 晴天 describes a sunny or clear day.",
            examples: [
                { chinese: "下晝會放晴。", jyutping: "haa6 zau3 wui5 fong3 cing4", english: "It will clear up this afternoon." },
                { chinese: "落完雨之後終於放晴。", jyutping: "lok6 jyun4 jyu5 zi1 hau6 zung1 jyu1 fong3 cing4", english: "After the rain, it finally cleared up." }
            ]
        },

        "停雨": {
            usage: "Means that the rain stops.",
            grammar: "Can follow a time expression or a verb indicating expectation: 希望快啲停雨.",
            mistakes: "停雨 means the rain stops; 放晴 means the weather clears up, which may happen after the rain stops.",
            examples: [
                { chinese: "希望陣雨快啲停。", jyutping: "hei1 mong6 zan6 jyu5 faai3 di1 ting4", english: "I hope this shower stops soon." },
                { chinese: "雨停咗，我哋可以出街。", jyutping: "jyu5 ting4 zo2, ngo5 dei6 ho2 ji5 ceot1 gaai1", english: "The rain has stopped, so we can go out." }
            ]
        },

        "突然": {
            usage: "Means suddenly. Describes something happening unexpectedly or without warning.",
            grammar: "Usually appears before the verb or event being described.",
            mistakes: "突然 describes how unexpectedly something happens; it does not mean immediately in every context.",
            examples: [
                { chinese: "突然落起雨嚟。", jyutping: "dat6 jin4 lok6 hei2 jyu5 lai4", english: "It suddenly started raining." },
                { chinese: "今日突然凍咗好多。", jyutping: "gam1 jat6 dat6 jin4 dung3 zo2 hou2 do1", english: "It suddenly got much colder today." }
            ]
        },

        "會": {
            usage: "Can mean will or likely to, and is used to talk about future events or possibilities.",
            grammar: "Usually comes before a verb or description: 會落雨 (will rain).",
            mistakes: "會 often indicates a future event or likelihood; 唔會 means will not or is unlikely to.",
            examples: [
                { chinese: "聽日會落雨。", jyutping: "ting1 jat6 wui5 lok6 jyu5", english: "It will rain tomorrow." },
                { chinese: "冬天會凍啲。", jyutping: "dung1 tin1 wui5 dung3 di1", english: "It will be colder in winter." }
            ]
        },

        "外套": {
            usage: "Means coat or outerwear, a garment worn over other clothes.",
            grammar: "Often used with 着 or 帶: 着外套 (wear a coat), 帶外套 (bring a coat).",
            mistakes: "外套 is a general outer layer; 褸 is another common Cantonese word for a coat or jacket.",
            examples: [
                { chinese: "今日好凍，要着外套。", jyutping: "gam1 jat6 hou2 dung3, jiu3 zoek3 ngoi6 tou3", english: "It's cold today, so I need to wear a coat." },
                { chinese: "出門口記得帶外套。", jyutping: "ceot1 mun4 hau2 gei3 dak1 daai3 ngoi6 tou3", english: "Remember to bring a coat when you leave." }
            ]
        },

        "褸": {
            usage: "Means coat or jacket. A common everyday Cantonese word for outerwear.",
            grammar: "Often appears with 着 or 脫: 着褸 (wear a coat), 脫褸 (take off a coat).",
            mistakes: "褸 is commonly used for a coat or jacket; 外套 is a broader term for outerwear.",
            examples: [
                { chinese: "我出街之前着咗褸。", jyutping: "ngo5 ceot1 gaai1 zi1 cin4 zoek3 zo2 lau1", english: "I put on my jacket before going out." },
                { chinese: "入到室內可以除褸。", jyutping: "jap6 dou3 sat1 noi6 ho2 ji5 ceoi4 lau1", english: "You can take your coat off when you go indoors." }
            ]
        },

        "冷衫": {
            usage: "Means jumper or sweater, usually a knitted garment worn to keep warm.",
            grammar: "Often used with 着: 着冷衫 (wear a jumper).",
            mistakes: "冷衫 is a jumper or sweater; 外套 is an outer layer worn over clothes.",
            examples: [
                { chinese: "天氣凍，我着冷衫。", jyutping: "tin1 hei3 dung3, ngo5 zoek3 laang1 saam1", english: "It's cold, so I'm wearing a jumper." },
                { chinese: "呢件冷衫好暖。", jyutping: "ni1 gin6 laang1 saam1 hou2 nyun5", english: "This jumper is very warm." }
            ]
        },

        "T恤": {
            usage: "Means T-shirt, a short-sleeved casual top.",
            grammar: "Often used with 着 or 一件: 着T恤, 一件T恤.",
            mistakes: "T恤 is a T-shirt; 冷衫 is a jumper or sweater.",
            examples: [
                { chinese: "夏天我鍾意着T恤。", jyutping: "haa6 tin1 ngo5 zung1 ji3 zoek3 ti1 seot1", english: "I like wearing T-shirts in summer." },
                { chinese: "呢件T恤係白色嘅。", jyutping: "ni1 gin6 ti1 seot1 hai6 baak6 sik1 ge3", english: "This T-shirt is white." }
            ]
        },

        "短褲": {
            usage: "Means shorts, trousers that end above the knee.",
            grammar: "Usually appears with 着 or 一條: 着短褲, 一條短褲.",
            mistakes: "短褲 means shorts; 長褲 means long trousers.",
            examples: [
                { chinese: "今日好熱，我着短褲。", jyutping: "gam1 jat6 hou2 jit6, ngo5 zoek3 dyun2 fu3", english: "It's hot today, so I'm wearing shorts." },
                { chinese: "呢條短褲好舒服。", jyutping: "ni1 tiu4 dyun2 fu3 hou2 syu1 fuk6", english: "These shorts are very comfortable." }
            ]
        },

        "長褲": {
            usage: "Means long trousers or pants.",
            grammar: "Usually appears with 着 or 一條: 着長褲, 一條長褲.",
            mistakes: "長褲 means long trousers; 短褲 means shorts.",
            examples: [
                { chinese: "冬天我通常着長褲。", jyutping: "dung1 tin1 ngo5 tung1 soeng4 zoek3 coeng4 fu3", english: "I usually wear trousers in winter." },
                { chinese: "呢條長褲有啲長。", jyutping: "ni1 tiu4 coeng4 fu3 jau5 di1 coeng4", english: "These trousers are a little long." }
            ]
        },

        "靴": {
            usage: "Means boot or boots. Used for footwear that usually covers the ankle or more.",
            grammar: "Can be used with 着 or 一對: 着靴, 一對靴.",
            mistakes: "靴 means boots; 鞋 is the general word for shoes.",
            examples: [
                { chinese: "落雨嗰陣我會着靴。", jyutping: "lok6 jyu5 go2 zan6 ngo5 wui5 zoek3 hoe1", english: "I wear boots when it rains." },
                { chinese: "呢對靴好適合冬天着。", jyutping: "ni1 deoi3 hoe1 hou2 sik1 hap6 dung1 tin1 zoek3", english: "These boots are ideal for wearing in winter." }
            ]
        },

        "鞋": {
            usage: "Means shoes. The general word for footwear.",
            grammar: "Usually counted with 對: 一對鞋 (a pair of shoes).",
            mistakes: "鞋 is the general word for shoes; 靴 refers specifically to boots.",
            examples: [
                { chinese: "我需要買對新鞋。", jyutping: "ngo5 seoi1 jiu3 maai5 deoi3 san1 haai4", english: "I need to buy a new pair of shoes." },
                { chinese: "出街之前記得着鞋。", jyutping: "ceot1 gaai1 zi1 cin4 gei3 dak1 zoek3 haai4", english: "Remember to put on shoes before going out." }
            ]
        },

        "頸巾": {
            usage: "Means scarf, a piece of clothing worn around the neck for warmth.",
            grammar: "Often used with 戴: 戴頸巾 (wear a scarf).",
            mistakes: "頸巾 is a scarf; 手套 means gloves.",
            examples: [
                { chinese: "冬天出街要戴頸巾。", jyutping: "dung1 tin1 ceot1 gaai1 jiu3 daai3 geng2 gan1", english: "You should wear a scarf when going out in winter." },
                { chinese: "呢條頸巾好暖。", jyutping: "ni1 tiu4 geng2 gan1 hou2 nyun5", english: "This scarf is very warm." }
            ]
        },

        "手套": {
            usage: "Means gloves, which cover the hands and fingers.",
            grammar: "Often used with 戴: 戴手套 (wear gloves).",
            mistakes: "手套 means gloves; 頸巾 means scarf.",
            examples: [
                { chinese: "今日好凍，要戴手套。", jyutping: "gam1 jat6 hou2 dung3, jiu3 daai3 sau2 tou3", english: "It's cold today, so I need to wear gloves." },
                { chinese: "我搵唔到對手套。", jyutping: "ngo5 wan2 m4 dou2 deoi3 sau2 tou3", english: "I can't find my gloves." }
            ]
        },

        "帽": {
            usage: "Means hat or cap. Worn on the head.",
            grammar: "Often used with 戴: 戴帽 (wear a hat).",
            mistakes: "帽 is a hat or cap; 頸巾 is worn around the neck.",
            examples: [
                { chinese: "出太陽要戴帽。", jyutping: "ceot1 taai3 joeng4 jiu3 daai3 mou2", english: "You should wear a hat when it's sunny." },
                { chinese: "我買咗頂新帽。", jyutping: "ngo5 maai5 zo2 ding2 san1 mou2", english: "I bought a new hat." }
            ]
        },

        "遮": {
            usage: "Means umbrella. A very common everyday Cantonese word.",
            grammar: "Usually counted with 把: 一把遮 (an umbrella).",
            mistakes: "遮 means umbrella in everyday Cantonese; 雨傘 is another word for umbrella.",
            examples: [
                { chinese: "落雨記得帶遮。", jyutping: "lok6 jyu5 gei3 dak1 daai3 ze1", english: "Remember to bring an umbrella when it rains." },
                { chinese: "我冇帶遮，所以淋濕咗。", jyutping: "ngo5 mou5 daai3 ze1, so2 ji5 lam4 sap1 zo2", english: "I didn't bring an umbrella, so I got wet." }
            ]
        },

        "太陽眼鏡": {
            usage: "Means sunglasses, glasses designed to protect the eyes from sunlight.",
            grammar: "Usually used with 戴: 戴太陽眼鏡.",
            mistakes: "太陽眼鏡 means sunglasses; ordinary 眼鏡 means glasses.",
            examples: [
                { chinese: "陽光好猛，要戴太陽眼鏡。", jyutping: "joeng4 gwong1 hou2 maang5, jiu3 daai3 taai3 joeng4 ngaan5 geng3", english: "The sunshine is strong, so I need to wear sunglasses." },
                { chinese: "我出街通常會帶太陽眼鏡。", jyutping: "ngo5 ceot1 gaai1 tung1 soeng4 wui5 daai3 taai3 joeng4 ngaan5 geng3", english: "I usually bring sunglasses when I go out." }
            ]
        },

        "雨褸": {
            usage: "Means raincoat, clothing designed to keep you dry in wet weather.",
            grammar: "Often used with 着 or 帶: 着雨褸, 帶雨褸.",
            mistakes: "雨褸 is a raincoat; 遮 is an umbrella.",
            examples: [
                { chinese: "落雨要着雨褸。", jyutping: "lok6 jyu5 jiu3 zoek3 jyu5 lau1", english: "You should wear a raincoat when it rains." },
                { chinese: "我出門口之前帶咗雨褸。", jyutping: "ngo5 ceot1 mun4 hau2 zi1 cin4 daai3 zo2 jyu5 lau1", english: "I brought a raincoat before leaving." }
            ]
        },

        "着": {
            usage: "Means to wear or have something on. Commonly used when describing clothing.",
            grammar: "Usually comes before the clothing item: 着外套, 着短褲.",
            mistakes: "着 describes wearing something; 戴 is commonly used for accessories worn on the head, neck or hands, such as hats and gloves.",
            examples: [
                { chinese: "今日我着T恤。", jyutping: "gam1 jat6 ngo5 zoek3 ti1 seot1", english: "I'm wearing a T-shirt today." },
                { chinese: "天氣凍記得着多件衫。", jyutping: "tin1 hei3 dung3 gei3 dak1 zoek3 do1 gin6 saam1", english: "Remember to wear an extra layer when it's cold." }
            ]
        },

        "天氣點呀": {
            usage: "An informal way to ask how the weather is.",
            grammar: "天氣 is the topic, and 點呀 asks how it is.",
            mistakes: "This is conversational Cantonese. 天氣點樣 is another way of asking about the weather.",
            examples: [
                { chinese: "今日天氣點呀？", jyutping: "gam1 jat6 tin1 hei3 dim2 aa3", english: "How's the weather today?" },
                { chinese: "你嗰邊天氣點呀？", jyutping: "nei5 go2 bin1 tin1 hei3 dim2 aa3", english: "How's the weather where you are?" }
            ]
        },

        "天氣點樣": {
            usage: "Means what is the weather like? Used to ask about weather conditions.",
            grammar: "天氣點樣 can stand alone as a question or follow a place or time expression.",
            mistakes: "天氣點樣 and 天氣點呀 have similar meanings; the latter is more conversational.",
            examples: [
                { chinese: "英國冬天天氣點樣？", jyutping: "jing1 gwok3 dung1 tin1 tin1 hei3 dim2 joeng2", english: "What's the weather like in the UK in winter?" },
                { chinese: "你覺得今日天氣點樣？", jyutping: "nei5 gok3 dak1 gam1 jat6 tin1 hei3 dim2 joeng2", english: "What do you think of today's weather?" }
            ]
        },

        "好熱": {
            usage: "Means very hot. Used to emphasise that the weather or something else is hot.",
            grammar: "好 comes before the adjective 熱 to intensify it.",
            mistakes: "好熱 means very hot; 熱到爆 is a much more exaggerated informal expression.",
            examples: [
                { chinese: "今日真係好熱。", jyutping: "gam1 jat6 zan1 hai6 hou2 jit6", english: "It's really hot today." },
                { chinese: "我覺得間房好熱。", jyutping: "ngo5 gok3 dak1 gaan1 fong2 hou2 jit6", english: "I think the room is very hot." }
            ]
        },

        "好凍": {
            usage: "Means very cold. Used to emphasise cold weather or how someone feels.",
            grammar: "好 comes before 凍 to intensify the adjective.",
            mistakes: "好凍 means very cold; 凍到震 is a stronger, more expressive phrase.",
            examples: [
                { chinese: "出面好凍。", jyutping: "ceot1 min6 hou2 dung3", english: "It's very cold outside." },
                { chinese: "我今日覺得好凍。", jyutping: "ngo5 gam1 jat6 gok3 dak1 hou2 dung3", english: "I feel very cold today." }
            ]
        },

        "唔錯": {
            usage: "Means not bad. Used to describe something positively without saying it is excellent.",
            grammar: "唔 is a negative marker, while 錯 means wrong. Together, the expression means not bad.",
            mistakes: "唔錯 is often a positive response, rather than a criticism.",
            examples: [
                { chinese: "今日天氣唔錯。", jyutping: "gam1 jat6 tin1 hei3 m4 co3", english: "The weather is not bad today." },
                { chinese: "呢個星期嘅天氣都唔錯。", jyutping: "ni1 go3 sing1 kei4 ge3 tin1 hei3 dou1 m4 co3", english: "The weather has been pretty good this week." }
            ]
        },

        "今日嘅天氣": {
            usage: "Means today's weather. Used when discussing the weather on the current day.",
            grammar: "今日 means today, and 嘅 links it to 天氣 to form today's weather.",
            mistakes: "嘅 marks possession or description here; don't confuse it with 嘞 or 喇.",
            examples: [
                { chinese: "今日嘅天氣好舒服。", jyutping: "gam1 jat6 ge3 tin1 hei3 hou2 syu1 fuk6", english: "Today's weather is very pleasant." },
                { chinese: "我鍾意今日嘅天氣。", jyutping: "ngo5 zung1 ji3 gam1 jat6 ge3 tin1 hei3", english: "I like today's weather." }
            ]
        },

        "比較鍾意": {
            usage: "Means to prefer or like something more when comparing choices.",
            grammar: "比較 comes before 鍾意 to express a preference.",
            mistakes: "比較鍾意 means prefer; 最鍾意 means like the most.",
            examples: [
                { chinese: "我比較鍾意春天。", jyutping: "ngo5 bei2 gaau3 zung1 ji3 ceon1 tin1", english: "I prefer spring." },
                { chinese: "我比較鍾意凍天氣。", jyutping: "ngo5 bei2 gaau3 zung1 ji3 dung3 tin1 hei3", english: "I prefer cold weather." }
            ]
        },

        "鍾意夏天": {
            usage: "Means to like summer. Used when expressing a preference for the summer season.",
            grammar: "鍾意 is followed by the thing you like: 鍾意夏天.",
            mistakes: "鍾意夏天 means like summer; 比較鍾意夏天 means prefer summer.",
            examples: [
                { chinese: "我鍾意夏天，因為可以游水。", jyutping: "ngo5 zung1 ji3 haa6 tin1, jan1 wai6 ho2 ji5 jau4 seoi2", english: "I like summer because I can go swimming." },
                { chinese: "你鍾意夏天定冬天？", jyutping: "nei5 zung1 ji3 haa6 tin1 ding6 dung1 tin1", english: "Do you prefer summer or winter?" }
            ]
        },

        "鍾意冬天": {
            usage: "Means to like winter. Used when expressing a preference for the winter season.",
            grammar: "鍾意 is followed by the thing you like: 鍾意冬天.",
            mistakes: "鍾意冬天 means like winter; 比較鍾意冬天 means prefer winter.",
            examples: [
                { chinese: "我鍾意冬天，因為天氣涼爽。", jyutping: "ngo5 zung1 ji3 dung1 tin1, jan1 wai6 tin1 hei3 loeng4 song2", english: "I like winter because the weather is cool and refreshing." },
                { chinese: "佢鍾意冬天多過夏天。", jyutping: "keoi5 zung1 ji3 dung1 tin1 do1 gwo3 haa6 tin1", english: "They like winter more than summer." }
            ]
        },

        "轉天氣": {
            usage: "An informal expression referring to the weather changing.",
            grammar: "轉 means change or turn, and 天氣 identifies what is changing.",
            mistakes: "轉天氣 is conversational; 天氣變化 is a more general expression for weather changes.",
            examples: [
                { chinese: "最近成日轉天氣。", jyutping: "zeoi3 gan6 seng4 jat6 zyun2 tin1 hei3", english: "The weather keeps changing recently." },
                { chinese: "一轉天氣我就容易病。", jyutping: "jat1 zyun2 tin1 hei3 ngo5 zau6 jung4 ji6 beng6", english: "Whenever the weather changes, I get ill easily." }
            ]
        },

        "出面": {
            usage: "Means outside. Used when referring to the area outside a building or another location.",
            grammar: "Often comes before a description: 出面落雨 (it's raining outside).",
            mistakes: "出面 means outside; 入面 means inside.",
            examples: [
                { chinese: "出面好大風。", jyutping: "ceot1 min6 hou2 daai6 fung1", english: "It's very windy outside." },
                { chinese: "出面落緊雨，唔好出去。", jyutping: "ceot1 min6 lok6 gan2 jyu5, m4 hou2 ceot1 heoi3", english: "It's raining outside, so don't go out." }
            ]
        },

        "留喺屋企": {
            usage: "Means to stay at home. Used when deciding not to go out.",
            grammar: "留 means stay, 喺 means at, and 屋企 means home.",
            mistakes: "留喺屋企 means stay at home; 返屋企 means go or return home.",
            examples: [
                { chinese: "落大雨，我哋留喺屋企。", jyutping: "lok6 daai6 jyu5, ngo5 dei6 lau4 hai2 uk1 kei2", english: "It's raining heavily, so we're staying at home." },
                { chinese: "今日好凍，我想留喺屋企。", jyutping: "gam1 jat6 hou2 dung3, ngo5 soeng2 lau4 hai2 uk1 kei2", english: "It's very cold today, so I want to stay at home." }
            ]
        },

        "出街": {
            usage: "Means to go out, usually to leave home for leisure, shopping or other activities.",
            grammar: "Can follow a time expression or a reason: 落雨唔出街.",
            mistakes: "出街 means go out; 返屋企 means go home.",
            examples: [
                { chinese: "今日天氣好，我想出街。", jyutping: "gam1 jat6 tin1 hei3 hou2, ngo5 soeng2 ceot1 gaai1", english: "The weather is nice today, so I want to go out." },
                { chinese: "落雨我唔想出街。", jyutping: "lok6 jyu5 ngo5 m4 soeng2 ceot1 gaai1", english: "I don't want to go out when it's raining." }
            ]
        },

        "影響": {
            usage: "Means to affect or influence something.",
            grammar: "Usually followed by the person or thing being affected: 影響我哋嘅計劃.",
            mistakes: "影響 means affect or influence; 因為 means because and introduces a reason.",
            examples: [
                { chinese: "落雨會影響我哋嘅計劃。", jyutping: "lok6 jyu5 wui5 jing2 hoeng2 ngo5 dei6 ge3 gai3 waak6", english: "Rain will affect our plans." },
                { chinese: "惡劣天氣影響交通。", jyutping: "ok3 lyut6 tin1 hei3 jing2 hoeng2 gaau1 tung1", english: "Bad weather affects transport." }
            ]
        },

        "舒服嘅天氣": {
            usage: "Means comfortable or pleasant weather, describing conditions that feel nice.",
            grammar: "舒服 describes comfort, and 嘅 connects it to 天氣.",
            mistakes: "舒服嘅天氣 describes pleasant weather; 好天 describes nice or fine weather more generally.",
            examples: [
                { chinese: "今日係舒服嘅天氣。", jyutping: "gam1 jat6 hai6 syu1 fuk6 ge3 tin1 hei3", english: "Today's weather is comfortable." },
                { chinese: "我最鍾意春天舒服嘅天氣。", jyutping: "ngo5 zeoi3 zung1 ji3 ceon1 tin1 syu1 fuk6 ge3 tin1 hei3", english: "I like the pleasant weather of spring the most." }
            ]
        }
    }
};
```
