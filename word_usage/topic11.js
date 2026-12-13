window.wordUsageDataByTopic = window.wordUsageDataByTopic || {};

const wu11 = (usage, examples, grammar = "Notice how this word is used in the sentence. It can be combined with other words to form natural expressions.", mistakes = "Pay attention to the context and the difference between spoken and written Cantonese.") => ({
    usage,
    grammar,
    mistakes,
    examples: examples.map(([chinese, jyutping, english]) => ({
        chinese, jyutping, english
    }))
});

window.wordUsageDataByTopic[11] = {
    topic: "Jobs, Careers and the Workplace",
    lessons: {
        "老師": wu11("Means teacher.", [
            ["我媽媽係老師。", "ngo5 maa4 maa1 hai6 lou5 si1", "My mum is a teacher."],
            ["老師今日教我哋廣東話。", "lou5 si1 gam1 jat6 gaau3 ngo5 dei6 gwong2 dung1 waa2", "The teacher is teaching us Cantonese today."]
        ], "係 connects the subject to their occupation.", "老師 means teacher; 學生 means student."),

        "醫生": wu11("Means doctor.", [
            ["我想做醫生。", "ngo5 soeng2 zou6 ji1 sang1", "I want to become a doctor."],
            ["醫生喺醫院工作。", "ji1 sang1 hai2 ji1 jyun2 gung1 zok3", "The doctor works in a hospital."]
        ]),
        "護士": wu11("Means nurse.", [
            ["護士照顧病人。", "wu6 si6 ziu3 gu3 beng6 jan4", "Nurses look after patients."],
            ["我姐姐係護士。", "ngo5 ze4 ze1 hai6 wu6 si6", "My older sister is a nurse."]
        ]),
        "警察": wu11("Means police officer.", [
            ["警察喺街上巡邏。", "ging2 caat3 hai2 gaai1 soeng6 ceon4 lo4", "Police officers patrol the streets."],
            ["佢想做警察。", "keoi5 soeng2 zou6 ging2 caat3", "They want to become a police officer."]
        ]),
        "消防員": wu11("Means firefighter.", [
            ["消防員救人。", "siu1 fong4 jyun4 gau3 jan4", "Firefighters rescue people."],
            ["消防員嘅工作好重要。", "siu1 fong4 jyun4 ge3 gung1 zok3 hou2 zung6 jiu3", "A firefighter's job is very important."]
        ]),
        "廚師": wu11("Means chef or cook.", [
            ["我爸爸係廚師。", "ngo5 baa4 baa1 hai6 cyu4 si1", "My dad is a chef."],
            ["廚師喺餐廳煮嘢食。", "cyu4 si1 hai2 caan1 teng1 zyu2 je5 sik6", "The chef cooks food in a restaurant."]
        ]),
        "侍應": wu11("Means waiter or waiting staff.", [
            ["侍應幫我哋落單。", "si6 jing3 bong1 ngo5 dei6 lok6 daan1", "The waiter takes our order."],
            ["佢喺餐廳做侍應。", "keoi5 hai2 caan1 teng1 zou6 si6 jing3", "They work as a waiter in a restaurant."]
        ]),
        "司機": wu11("Means driver.", [
            ["巴士司機好忙。", "baa1 si2 si1 gei1 hou2 mong4", "The bus driver is very busy."],
            ["我叔叔係的士司機。", "ngo5 suk1 suk1 hai6 dik1 si2 si1 gei1", "My uncle is a taxi driver."]
        ]),
        "工程師": wu11("Means engineer.", [
            ["佢係電腦工程師。", "keoi5 hai6 din6 nou5 gung1 cing4 si1", "They are a computer engineer."],
            ["工程師需要解決問題。", "gung1 cing4 si1 seoi1 jiu3 gaai2 kyut3 man6 tai4", "Engineers need to solve problems."]
        ]),
        "律師": wu11("Means lawyer.", [
            ["律師幫人處理法律問題。", "leot6 si1 bong1 jan4 cyu2 lei5 faat3 leot6 man6 tai4", "Lawyers help people deal with legal problems."],
            ["佢想成為律師。", "keoi5 soeng2 sing4 wai4 leot6 si1", "They want to become a lawyer."]
        ]),
        "牙醫": wu11("Means dentist.", [
            ["我下星期要睇牙醫。", "ngo5 haa6 sing1 kei4 jiu3 tai2 ngaa4 ji1", "I need to see the dentist next week."],
            ["牙醫檢查我啲牙。", "ngaa4 ji1 gim2 caa4 ngo5 di1 ngaa4", "The dentist checks my teeth."]
        ]),
        "藝術家": wu11("Means artist.", [
            ["佢係一位藝術家。", "keoi5 hai6 jat1 wai2 ngai6 seot6 gaa1", "They are an artist."],
            ["藝術家鍾意創作。", "ngai6 seot6 gaa1 zung1 ji3 cong3 zok3", "Artists enjoy creating things."]
        ]),
        "農夫": wu11("Means farmer.", [
            ["農夫喺農場工作。", "nung4 fu1 hai2 nung4 coeng4 gung1 zok3", "Farmers work on farms."],
            ["我爺爺以前係農夫。", "ngo5 je4 je4 ji5 cin4 hai6 nung4 fu1", "My grandfather used to be a farmer."]
        ]),
        "記者": wu11("Means reporter or journalist.", [
            ["記者訪問咗一位運動員。", "gei3 ze2 fong2 man6 zo2 jat1 wai2 wan6 dung6 jyun4", "The reporter interviewed an athlete."],
            ["佢想做新聞記者。", "keoi5 soeng2 zou6 san1 man4 gei3 ze2", "They want to become a news reporter."]
        ]),
        "運動員": wu11("Means athlete or sportsperson.", [
            ["佢係一位出色嘅運動員。", "keoi5 hai6 jat1 wai2 ceot1 sik1 ge3 wan6 dung6 jyun4", "They are an excellent athlete."],
            ["運動員每日都要訓練。", "wan6 dung6 jyun4 mui5 jat6 dou1 jiu3 fan3 lin6", "Athletes need to train every day."]
        ]),

        "辦公室": wu11("Means office.", [
            ["我爸爸喺辦公室工作。", "ngo5 baa4 baa1 hai2 baan6 gung1 sat1 gung1 zok3", "My dad works in an office."],
            ["辦公室入面有好多同事。", "baan6 gung1 sat1 jap6 min6 jau5 hou2 do1 tung4 si6", "There are many colleagues in the office."]
        ]),
        "醫院": wu11("Means hospital.", [
            ["我姑姐喺醫院工作。", "ngo5 gu1 ze1 hai2 ji1 jyun2 gung1 zok3", "My aunt works in a hospital."],
            ["醫院有好多醫生同護士。", "ji1 jyun2 jau5 hou2 do1 ji1 sang1 tung4 wu6 si6", "There are many doctors and nurses in the hospital."]
        ]),
        "學校": wu11("Means school.", [
            ["我每日返學校。", "ngo5 mui5 jat6 faan1 hok6 haau6", "I go to school every day."],
            ["老師喺學校教書。", "lou5 si1 hai2 hok6 haau6 gaau3 syu1", "Teachers teach at school."]
        ]),
        "餐廳": wu11("Means restaurant.", [
            ["佢喺餐廳做廚師。", "keoi5 hai2 caan1 teng1 zou6 cyu4 si1", "They work as a chef in a restaurant."],
            ["呢間餐廳好出名。", "ni1 gaan1 caan1 teng1 hou2 ceot1 meng2", "This restaurant is very famous."]
        ]),
        "商店": wu11("Means shop or store.", [
            ["我喺商店買嘢。", "ngo5 hai2 soeng1 dim3 maai5 je5", "I buy things at the shop."],
            ["呢間商店幾點關門？", "ni1 gaan1 soeng1 dim3 gei2 dim2 gwaan1 mun4", "What time does this shop close?"]
        ]),
        "工廠": wu11("Means factory.", [
            ["佢喺工廠做嘢。", "keoi5 hai2 gung1 cong2 zou6 je5", "They work in a factory."],
            ["工廠生產好多產品。", "gung1 cong2 sang1 caan2 hou2 do1 caan2 ban2", "The factory produces many products."]
        ]),
        "警署": wu11("Means police station.", [
            ["警察喺警署工作。", "ging2 caat3 hai2 ging2 cyu5 gung1 zok3", "Police officers work at the police station."],
            ["警署喺邊度？", "ging2 cyu5 hai2 bin1 dou6", "Where is the police station?"]
        ]),
        "消防局": wu11("Means fire station.", [
            ["消防員喺消防局集合。", "siu1 fong4 jyun4 hai2 siu1 fong4 guk6 zaap6 hap6", "Firefighters gather at the fire station."],
            ["消防局附近有間學校。", "siu1 fong4 guk6 fu6 gan6 jau5 gaan1 hok6 haau6", "There is a school near the fire station."]
        ]),
        "機場": wu11("Means airport.", [
            ["司機送我去機場。", "si1 gei1 sung3 ngo5 heoi3 gei1 coeng4", "The driver takes me to the airport."],
            ["機場有好多工作機會。", "gei1 coeng4 jau5 hou2 do1 gung1 zok3 gei1 wui6", "There are many job opportunities at the airport."]
        ]),
        "酒店": wu11("Means hotel.", [
            ["佢喺酒店做侍應。", "keoi5 hai2 zau2 dim3 zou6 si6 jing3", "They work as a waiter in a hotel."],
            ["呢間酒店好大。", "ni1 gaan1 zau2 dim3 hou2 daai6", "This hotel is very big."]
        ]),
        "圖書館": wu11("Means library.", [
            ["我放學之後去圖書館。", "ngo5 fong3 hok6 zi1 hau6 heoi3 tou4 syu1 gun2", "I go to the library after school."],
            ["圖書館入面好安靜。", "tou4 syu1 gun2 jap6 min6 hou2 on1 zing6", "The library is very quiet inside."]
        ]),
        "地盤": wu11("Means construction site.", [
            ["工人喺地盤工作。", "gung1 jan4 hai2 dei6 pun4 gung1 zok3", "Workers work on construction sites."],
            ["呢個地盤好大。", "ni1 go3 dei6 pun4 hou2 daai6", "This construction site is very large."]
        ]),
        "工作室": wu11("Means studio or workspace.", [
            ["藝術家喺工作室畫畫。", "ngai6 seot6 gaa1 hai2 gung1 zok3 sat1 waa2 waa2", "The artist paints in the studio."],
            ["我想有一間自己嘅工作室。", "ngo5 soeng2 jau5 jat1 gaan1 zi6 gei2 ge3 gung1 zok3 sat1", "I want to have my own studio."]
        ]),
        "屋企": wu11("Means home or someone's house.", [
            ["我放工之後返屋企。", "ngo5 fong3 gung1 zi1 hau6 faan1 uk1 kei2", "I go home after work."],
            ["我屋企附近有間商店。", "ngo5 uk1 kei2 fu6 gan6 jau5 gaan1 soeng1 dim3", "There is a shop near my home."]
        ]),
        "公司": wu11("Means company.", [
            ["我爸爸喺一間大公司工作。", "ngo5 baa4 baa1 hai2 jat1 gaan1 daai6 gung1 si1 gung1 zok3", "My dad works at a big company."],
            ["間公司有好多員工。", "gaan1 gung1 si1 jau5 hou2 do1 jyun4 gung1", "The company has many employees."]
        ]),

        "返工": wu11("Means to go to work or be at work.", [
            ["我爸爸朝早八點返工。", "ngo5 baa4 baa1 ziu1 zou2 baat3 dim2 faan1 gung1", "My dad goes to work at eight in the morning."],
            ["今日唔使返工。", "gam1 jat6 m4 sai2 faan1 gung1", "I don't have to work today."]
        ], "返工 is a common Cantonese expression. 返 is used for going to a regular place or activity.", "返工 means go to work; 工作 means work as a general activity."),
        "工作": wu11("Means work, job or to work.", [
            ["我想搵一份好嘅工作。", "ngo5 soeng2 wan2 jat1 fan6 hou2 ge3 gung1 zok3", "I want to find a good job."],
            ["佢每日工作八個鐘。", "keoi5 mui5 jat6 gung1 zok3 baat3 go3 zung1", "They work eight hours every day."]
        ]),
        "開會": wu11("Means to hold or attend a meeting.", [
            ["老闆而家開緊會。", "lou5 baan2 ji4 gaa1 hoi1 gan2 wui6", "The boss is in a meeting now."],
            ["我哋下晝三點開會。", "ngo5 dei6 haa6 zau3 saam1 dim2 hoi1 wui6", "We have a meeting at three this afternoon."]
        ]),
        "電郵": wu11("Means email.", [
            ["我收到一封電郵。", "ngo5 sau1 dou2 jat1 fung1 din6 jau4", "I received an email."],
            ["請用電郵聯絡我。", "cing2 jung6 din6 jau4 lyun4 lok6 ngo5", "Please contact me by email."]
        ]),
        "打電話": wu11("Means to make a phone call.", [
            ["我想打電話畀老闆。", "ngo5 soeng2 daa2 din6 waa2 bei2 lou5 baan2", "I want to phone the boss."],
            ["佢而家唔方便打電話。", "keoi5 ji4 gaa1 m4 fong1 bin6 daa2 din6 waa2", "They can't make a phone call right now."]
        ]),
        "顧客": wu11("Means customer or client.", [
            ["顧客對服務好滿意。", "gu3 haak3 deoi3 fuk6 mou6 hou2 mun5 ji3", "The customers are very satisfied with the service."],
            ["我哋要幫助顧客。", "ngo5 dei6 jiu3 bong1 zo6 gu3 haak3", "We need to help customers."]
        ]),
        "同事": wu11("Means colleague or coworker.", [
            ["我同事好好人。", "ngo5 tung4 si6 hou2 hou2 jan4", "My colleague is very kind."],
            ["我同同事一齊食午飯。", "ngo5 tung4 tung4 si6 jat1 cai4 sik6 ng5 faan6", "I have lunch with my colleagues."]
        ]),
        "老闆": wu11("Means boss or business owner.", [
            ["我老闆好忙。", "ngo5 lou5 baan2 hou2 mong4", "My boss is very busy."],
            ["老闆今日唔喺公司。", "lou5 baan2 gam1 jat6 m4 hai2 gung1 si1", "The boss isn't at the company today."]
        ]),
        "工作任務": wu11("Means work task or job responsibility.", [
            ["我今日有好多工作任務。", "ngo5 gam1 jat6 jau5 hou2 do1 gung1 zok3 jam6 mou6", "I have many work tasks today."],
            ["呢個工作任務好重要。", "ni1 go3 gung1 zok3 jam6 mou6 hou2 zung6 jiu3", "This work task is very important."]
        ]),
        "項目": wu11("Means project or item, depending on context.", [
            ["我哋要完成呢個項目。", "ngo5 dei6 jiu3 jyun4 sing4 ni1 go3 hong6 muk6", "We need to complete this project."],
            ["呢個項目需要三個月。", "ni1 go3 hong6 muk6 seoi1 jiu3 saam1 go3 jyut6", "This project takes three months."]
        ]),
        "完成": wu11("Means to complete or finish.", [
            ["我完成咗今日嘅工作。", "ngo5 jyun4 sing4 zo2 gam1 jat6 ge3 gung1 zok3", "I've finished today's work."],
            ["你幾時可以完成？", "nei5 gei2 si4 ho2 ji5 jyun4 sing4", "When can you finish?"]
        ], "完成 is usually followed by the task being finished.", "完成 means finish something; 開始 means begin something."),
        "開始": wu11("Means to start or begin.", [
            ["會議三點開始。", "wui6 ji5 saam1 dim2 hoi1 ci2", "The meeting starts at three."],
            ["我哋而家開始工作。", "ngo5 dei6 ji4 gaa1 hoi1 ci2 gung1 zok3", "We're starting work now."]
        ]),
        "忙": wu11("Means busy.", [
            ["我今日好忙。", "ngo5 gam1 jat6 hou2 mong4", "I'm very busy today."],
            ["你而家忙唔忙？", "nei5 ji4 gaa1 mong4 m4 mong4", "Are you busy right now?"]
        ]),
        "責任": wu11("Means responsibility.", [
            ["呢份工作有好多責任。", "ni1 fan6 gung1 zok3 jau5 hou2 do1 zaak3 jam6", "This job comes with a lot of responsibility."],
            ["每個人都有自己嘅責任。", "mui5 go3 jan4 dou1 jau5 zi6 gei2 ge3 zaak3 jam6", "Everyone has their own responsibilities."]
        ]),
        "加班": wu11("Means to work overtime.", [
            ["我今晚要加班。", "ngo5 gam1 maan5 jiu3 gaa1 baan1", "I have to work overtime tonight."],
            ["佢唔鍾意加班。", "keoi5 m4 zung1 ji3 gaa1 baan1", "They don't like working overtime."]
        ]),
        "技能": wu11("Means skill or ability.", [
            ["呢份工作需要電腦技能。", "ni1 fan6 gung1 zok3 seoi1 jiu3 din6 nou5 gei6 nang4", "This job requires computer skills."],
            ["我想學習新技能。", "ngo5 soeng2 hok6 zaap6 san1 gei6 nang4", "I want to learn new skills."]
        ]),
        "經驗": wu11("Means experience.", [
            ["佢有好多工作經驗。", "keoi5 jau5 hou2 do1 gung1 zok3 ging1 jim6", "They have a lot of work experience."],
            ["我冇乜經驗，但係我肯學。", "ngo5 mou5 mat1 ging1 jim6 daan6 hai6 ngo5 hang2 hok6", "I don't have much experience, but I'm willing to learn."]
        ]),
        "資格": wu11("Means qualification or eligibility.", [
            ["呢份工作需要特定資格。", "ni1 fan6 gung1 zok3 seoi1 jiu3 dak6 ding6 zi1 gaak3", "This job requires specific qualifications."],
            ["佢有做呢份工嘅資格。", "keoi5 jau5 zou6 ni1 fan6 gung1 ge3 zi1 gaak3", "They are qualified to do this job."]
        ]),
        "學位": wu11("Means academic degree.", [
            ["佢有大學學位。", "keoi5 jau5 daai6 hok6 hok6 wai2", "They have a university degree."],
            ["我希望將來攞到學位。", "ngo5 hei1 mong6 zoeng1 loi4 lo2 dou2 hok6 wai2", "I hope to get a degree in the future."]
        ]),
        "證書": wu11("Means certificate.", [
            ["完成課程之後會有證書。", "jyun4 sing4 fo3 cing4 zi1 hau6 wui5 jau5 zing3 syu1", "There will be a certificate after completing the course."],
            ["佢有急救證書。", "keoi5 jau5 gap1 gau3 zing3 syu1", "They have a first-aid certificate."]
        ]),
        "教育": wu11("Means education.", [
            ["教育對每個人都好重要。", "gaau3 juk6 deoi3 mui5 go3 jan4 dou1 hou2 zung6 jiu3", "Education is important for everyone."],
            ["佢對教育好有興趣。", "keoi5 deoi3 gaau3 juk6 hou2 jau5 hing3 ceoi3", "They are very interested in education."]
        ]),
        "能力": wu11("Means ability or capability.", [
            ["佢有好強嘅領導能力。", "keoi5 jau5 hou2 koeng4 ge3 ling5 dou6 nang4 lik6", "They have strong leadership abilities."],
            ["我相信自己嘅能力。", "ngo5 soeng1 seon3 zi6 gei2 ge3 nang4 lik6", "I believe in my own abilities."]
        ]),
        "溝通": wu11("Means communication or to communicate.", [
            ["良好溝通好重要。", "loeng4 hou2 kau1 tung1 hou2 zung6 jiu3", "Good communication is important."],
            ["我需要同同事溝通。", "ngo5 seoi1 jiu3 tung4 tung4 si6 kau1 tung1", "I need to communicate with my colleagues."]
        ]),
        "團隊合作": wu11("Means teamwork or working together as a team.", [
            ["呢份工作需要團隊合作。", "ni1 fan6 gung1 zok3 seoi1 jiu3 tyun4 deoi6 hap6 zok3", "This job requires teamwork."],
            ["團隊合作可以提高效率。", "tyun4 deoi6 hap6 zok3 ho2 ji5 tai4 gou1 haau6 leot6", "Teamwork can improve efficiency."]
        ]),
        "領導能力": wu11("Means leadership ability or leadership skills.", [
            ["佢有好好嘅領導能力。", "keoi5 jau5 hou2 hou2 ge3 ling5 dou6 nang4 lik6", "They have very good leadership skills."],
            ["領導能力需要時間培養。", "ling5 dou6 nang4 lik6 seoi1 jiu3 si4 gaan3 pui4 joeng5", "Leadership skills take time to develop."]
        ]),
        "有創意": wu11("Means creative or having creativity.", [
            ["佢係一個有創意嘅人。", "keoi5 hai6 jat1 go3 jau5 cong3 ji3 ge3 jan4", "They are a creative person."],
            ["呢個設計好有創意。", "ni1 go3 cit3 gai3 hou2 jau5 cong3 ji3", "This design is very creative."]
        ]),
        "有自信": wu11("Means confident or having confidence.", [
            ["面試嗰陣要有自信。", "min6 si3 go2 zan6 jiu3 jau5 zi6 seon3", "You should be confident during an interview."],
            ["佢講嘢好有自信。", "keoi5 gong2 je5 hou2 jau5 zi6 seon3", "They speak very confidently."]
        ]),
        "有耐性": wu11("Means patient or having patience.", [
            ["老師需要有耐性。", "lou5 si1 seoi1 jiu3 jau5 noi6 sing3", "Teachers need to be patient."],
            ["佢好有耐性教小朋友。", "keoi5 hou2 jau5 noi6 sing3 gaau3 siu2 pang4 jau5", "They are very patient when teaching children."]
        ]),
        "勤力": wu11("Means hardworking or diligent.", [
            ["佢係一個好勤力嘅學生。", "keoi5 hai6 jat1 go3 hou2 kan4 lik6 ge3 hok6 saang1", "They are a very hardworking student."],
            ["勤力工作可以累積經驗。", "kan4 lik6 gung1 zok3 ho2 ji5 leoi5 zik1 ging1 jim6", "Working hard can build experience."]
        ]),
        "流利": wu11("Means fluent or fluently.", [
            ["佢講廣東話講得好流利。", "keoi5 gong2 gwong2 dung1 waa2 gong2 dak1 hou2 lau4 lei6", "They speak Cantonese fluently."],
            ["我希望英文可以講得更流利。", "ngo5 hei1 mong6 jing1 man4 ho2 ji5 gong2 dak1 gang3 lau4 lei6", "I hope I can speak English more fluently."]
        ]),

        "申請": wu11("Means to apply for something or an application.", [
            ["我想申請呢份工作。", "ngo5 soeng2 san1 cing2 ni1 fan6 gung1 zok3", "I want to apply for this job."],
            ["佢已經申請咗大學。", "keoi5 ji5 ging1 san1 cing2 zo2 daai6 hok6", "They have already applied to university."]
        ]),
        "求職申請": wu11("Means job application.", [
            ["我填好咗求職申請。", "ngo5 tim4 hou2 zo2 kau4 zik1 san1 cing2", "I've completed the job application."],
            ["求職申請需要準確資料。", "kau4 zik1 san1 cing2 seoi1 jiu3 zeon2 kok3 zi1 liu2", "A job application needs accurate information."]
        ]),
        "履歷表": wu11("Means CV or résumé.", [
            ["我需要更新履歷表。", "ngo5 seoi1 jiu3 gang1 san1 leoi5 lik6 biu2", "I need to update my CV."],
            ["請將履歷表寄畀公司。", "cing2 zoeng1 leoi5 lik6 biu2 gei3 bei2 gung1 si1", "Please send your CV to the company."]
        ]),
        "面試": wu11("Means interview, particularly a job interview.", [
            ["我聽日有面試。", "ngo5 ting1 jat6 jau5 min6 si3", "I have an interview tomorrow."],
            ["面試之前要做好準備。", "min6 si3 zi1 cin4 jiu3 zou6 hou2 zeon2 bei6", "You should prepare well before an interview."]
        ]),
        "求職者": wu11("Means job applicant or job seeker.", [
            ["有好多求職者申請呢份工。", "jau5 hou2 do1 kau4 zik1 ze2 san1 cing2 ni1 fan6 gung1", "Many applicants applied for this job."],
            ["求職者需要準備履歷表。", "kau4 zik1 ze2 seoi1 jiu3 zeon2 bei6 leoi5 lik6 biu2", "Job applicants need to prepare a CV."]
        ]),
        "僱主": wu11("Means employer.", [
            ["僱主提供工作機會。", "gu3 zyu2 tai4 gung1 gung1 zok3 gei1 wui6", "Employers provide job opportunities."],
            ["僱主想聘請新員工。", "gu3 zyu2 soeng2 ping3 cing2 san1 jyun4 gung1", "The employer wants to hire new employees."]
        ]),
        "員工": wu11("Means employee or staff member.", [
            ["公司有一百個員工。", "gung1 si1 jau5 jat1 baak3 go3 jyun4 gung1", "The company has one hundred employees."],
            ["員工可以參加培訓。", "jyun4 gung1 ho2 ji5 caam1 gaa1 pui4 fan3", "Employees can take part in training."]
        ]),
        "空缺": wu11("Means vacancy or available position.", [
            ["呢間公司有幾個職位空缺。", "ni1 gaan1 gung1 si1 jau5 gei2 go3 zik1 wai2 hung1 kyut3", "This company has several job vacancies."],
            ["我想知道有冇空缺。", "ngo5 soeng2 zi1 dou6 jau5 mou5 hung1 kyut3", "I want to know whether there are any vacancies."]
        ]),
        "招聘廣告": wu11("Means job advertisement or recruitment advert.", [
            ["我喺網上見到招聘廣告。", "ngo5 hai2 mong5 soeng6 gin3 dou2 ziu1 pin3 gwong2 gou3", "I saw a job advertisement online."],
            ["招聘廣告寫明工作時間。", "ziu1 pin3 gwong2 gou3 se2 ming4 gung1 zok3 si4 gaan3", "The job advert states the working hours."]
        ]),
        "應徵": wu11("Means to apply for a job or position.", [
            ["我想應徵呢份工作。", "ngo5 soeng2 jing3 zing1 ni1 fan6 gung1 zok3", "I want to apply for this job."],
            ["佢應徵咗一個職位。", "keoi5 jing3 zing1 zo2 jat1 go3 zik1 wai2", "They applied for a position."]
        ]),
        "聘請": wu11("Means to hire or employ someone.", [
            ["公司打算聘請新員工。", "gung1 si1 daa2 syun3 ping3 cing2 san1 jyun4 gung1", "The company plans to hire new employees."],
            ["間學校聘請咗一位新老師。", "gaan1 hok6 haau6 ping3 cing2 zo2 jat1 wai2 san1 lou5 si1", "The school hired a new teacher."]
        ]),
        "薪金": wu11("Means salary or regular pay.", [
            ["呢份工作嘅薪金幾好。", "ni1 fan6 gung1 zok3 ge3 san1 gam1 gei2 hou2", "The salary for this job is quite good."],
            ["我想了解薪金同福利。", "ngo5 soeng2 liu5 gaai2 san1 gam1 tung4 fuk1 lei6", "I want to understand the salary and benefits."]
        ]),
        "推薦人": wu11("Means referee or reference who can recommend someone.", [
            ["求職申請需要填推薦人資料。", "kau4 zik1 san1 cing2 seoi1 jiu3 tim4 teoi1 zin3 jan4 zi1 liu2", "The job application requires referee details."],
            ["老師可以做我嘅推薦人。", "lou5 si1 ho2 ji5 zou6 ngo5 ge3 teoi1 zin3 jan4", "My teacher can be my referee."]
        ]),
        "成功": wu11("Means success or successful.", [
            ["佢成功搵到工作。", "keoi5 sing4 gung1 wan2 dou2 gung1 zok3", "They successfully found a job."],
            ["努力之後終於成功。", "nou5 lik6 zi1 hau6 zung1 jyu1 sing4 gung1", "After working hard, they finally succeeded."]
        ]),
        "被拒絕": wu11("Means to be rejected or turned down.", [
            ["佢嘅求職申請被拒絕咗。", "keoi5 ge3 kau4 zik1 san1 cing2 bei6 keoi5 zyut6 zo2", "Their job application was rejected."],
            ["即使被拒絕，都可以再試。", "zik1 si2 bei6 keoi5 zyut6 dou1 ho2 ji5 zoi3 si3", "Even if you're rejected, you can try again."]
        ], "被 introduces a passive construction: the subject receives the action.", "被拒絕 means to be rejected; 拒絕 means to reject."),
        
        "工作時間": wu11("Means working hours.", [
            ["呢份工作嘅工作時間係幾點？", "ni1 fan6 gung1 zok3 ge3 gung1 zok3 si4 gaan3 hai6 gei2 dim2", "What are the working hours for this job?"],
            ["工作時間可以彈性安排。", "gung1 zok3 si4 gaan3 ho2 ji5 taan4 sing3 on1 paai4", "Working hours can be arranged flexibly."]
        ]),
        "全職": wu11("Means full-time employment.", [
            ["佢搵到一份全職工作。", "keoi5 wan2 dou2 jat1 fan6 cyun4 zik1 gung1 zok3", "They found a full-time job."],
            ["呢個職位係全職。", "ni1 go3 zik1 wai2 hai6 cyun4 zik1", "This position is full-time."]
        ]),
        "兼職": wu11("Means part-time employment.", [
            ["我想搵一份兼職。", "ngo5 soeng2 wan2 jat1 fan6 gim1 zik1", "I want to find a part-time job."],
            ["佢週末做兼職。", "keoi5 zau1 mut6 zou6 gim1 zik1", "They work part-time at weekends."]
        ]),
        "工資": wu11("Means wages or pay.", [
            ["呢份工嘅工資幾多？", "ni1 fan6 gung1 ge3 gung1 zi1 gei2 do1", "How much does this job pay?"],
            ["員工每個月收到工資。", "jyun4 gung1 mui5 go3 jyut6 sau1 dou2 gung1 zi1", "Employees receive their wages every month."]
        ]),
        "時薪": wu11("Means hourly pay or hourly wage.", [
            ["呢份兼職嘅時薪幾多？", "ni1 fan6 gim1 zik1 ge3 si4 san1 gei2 do1", "What is the hourly pay for this part-time job?"],
            ["佢嘅時薪係十五蚊。", "keoi5 ge3 si4 san1 hai6 sap6 ng5 man1", "Their hourly pay is fifteen dollars."]
        ]),
        "年假": wu11("Means annual leave.", [
            ["我下個月放年假。", "ngo5 haa6 go3 jyut6 fong3 nin4 gaa3", "I'm taking annual leave next month."],
            ["員工每年有年假。", "jyun4 gung1 mui5 nin4 jau5 nin4 gaa3", "Employees get annual leave every year."]
        ]),
        "休息日": wu11("Means day off or rest day.", [
            ["星期日係我嘅休息日。", "sing1 kei4 jat6 hai6 ngo5 ge3 jau1 sik1 jat6", "Sunday is my day off."],
            ["我哋嘅休息日唔同。", "ngo5 dei6 ge3 jau1 sik1 jat6 m4 tung4", "Our days off are different."]
        ]),
        "週末": wu11("Means weekend.", [
            ["我週末唔使返工。", "ngo5 zau1 mut6 m4 sai2 faan1 gung1", "I don't have to work at the weekend."],
            ["週末我會同朋友見面。", "zau1 mut6 ngo5 wui5 tung4 pang4 jau5 gin3 min6", "I'll meet my friends at the weekend."]
        ]),
        "休息時間": wu11("Means break time or rest period.", [
            ["我哋十二點有休息時間。", "ngo5 dei6 sap6 ji6 dim2 jau5 jau1 sik1 si4 gaan3", "We have a break at twelve."],
            ["休息時間可以飲杯水。", "jau1 sik1 si4 gaan3 ho2 ji5 jam2 bui1 seoi2", "You can have a glass of water during the break."]
        ]),
        "合約": wu11("Means contract or agreement.", [
            ["我簽咗工作合約。", "ngo5 cim1 zo2 gung1 zok3 hap6 joek3", "I signed an employment contract."],
            ["簽合約之前要睇清楚。", "cim1 hap6 joek3 zi1 cin4 jiu3 tai2 cing1 co2", "Read the contract carefully before signing."]
        ]),
        "福利": wu11("Means benefits or employee perks.", [
            ["呢間公司嘅福利幾好。", "ni1 gaan1 gung1 si1 ge3 fuk1 lei6 gei2 hou2", "This company's benefits are quite good."],
            ["員工福利包括醫療保障。", "jyun4 gung1 fuk1 lei6 baau1 kut3 ji1 liu4 bou2 zoeng3", "Employee benefits include medical cover."]
        ]),
        "工作環境": wu11("Means working environment.", [
            ["呢間公司嘅工作環境好好。", "ni1 gaan1 gung1 si1 ge3 gung1 zok3 waan4 ging2 hou2 hou2", "This company's working environment is very good."],
            ["良好嘅工作環境好重要。", "loeng4 hou2 ge3 gung1 zok3 waan4 ging2 hou2 zung6 jiu3", "A good working environment is important."]
        ]),
        "更": wu11("Means a work shift, especially in shift-based jobs.", [
            ["我今晚返夜更。", "ngo5 gam1 maan5 faan1 je6 gang1", "I'm working the night shift tonight."],
            ["佢今日返早更。", "keoi5 gam1 jat6 faan1 zou2 gang1", "They are working the morning shift today."]
        ], "更 is used in expressions such as 早更 and 夜更.", "更 has other meanings and pronunciations; here it refers to a work shift."),
        "夜班": wu11("Means night shift.", [
            ["護士有時要返夜班。", "wu6 si6 jau5 si4 jiu3 faan1 je6 baan1", "Nurses sometimes have to work night shifts."],
            ["我唔鍾意返夜班。", "ngo5 m4 zung1 ji3 faan1 je6 baan1", "I don't like working night shifts."]
        ]),
        "彈性工作時間": wu11("Means flexible working hours.", [
            ["呢間公司提供彈性工作時間。", "ni1 gaan1 gung1 si1 tai4 gung1 taan4 sing3 gung1 zok3 si4 gaan3", "This company offers flexible working hours."],
            ["彈性工作時間方便好多。", "taan4 sing3 gung1 zok3 si4 gaan3 fong1 bin6 hou2 do1", "Flexible working hours are much more convenient."]
        ]),

        "職業": wu11("Means occupation or career.", [
            ["你嘅職業係乜嘢？", "nei5 ge3 zik1 jip6 hai6 mat1 je5", "What is your occupation?"],
            ["我對呢個職業有興趣。", "ngo5 deoi3 ni1 go3 zik1 jip6 jau5 hing3 ceoi3", "I'm interested in this career."]
        ]),
        "將來": wu11("Means future or in the future.", [
            ["我將來想做醫生。", "ngo5 zoeng1 loi4 soeng2 zou6 ji1 sang1", "I want to become a doctor in the future."],
            ["將來有好多可能性。", "zoeng1 loi4 jau5 hou2 do1 ho2 nang4 sing3", "There are many possibilities in the future."]
        ]),
        "理想職業": wu11("Means dream job or ideal occupation.", [
            ["我嘅理想職業係做運動員。", "ngo5 ge3 lei5 soeng2 zik1 jip6 hai6 zou6 wan6 dung6 jyun4", "My dream job is to become an athlete."],
            ["你嘅理想職業係乜嘢？", "nei5 ge3 lei5 soeng2 zik1 jip6 hai6 mat1 je5", "What is your dream job?"]
        ]),
        "想做": wu11("Means want to do or want to become.", [
            ["我想做工程師。", "ngo5 soeng2 zou6 gung1 cing4 si1", "I want to become an engineer."],
            ["你將來想做乜嘢？", "nei5 zoeng1 loi4 soeng2 zou6 mat1 je5", "What do you want to do in the future?"]
        ], "想 is placed before a verb to express wanting to do something.", "想做 means want to become/do; it does not mean already doing it."),
        "點解": wu11("Means why.", [
            ["你點解想做老師？", "nei5 dim2 gaai2 soeng2 zou6 lou5 si1", "Why do you want to become a teacher?"],
            ["點解你鍾意呢份工作？", "dim2 gaai2 nei5 zung1 ji3 ni1 fan6 gung1 zok3", "Why do you like this job?"]
        ], "點解 usually appears at the beginning of a question.", "點解 means why; 因為 means because."),
        "享受": wu11("Means to enjoy or appreciate something.", [
            ["我好享受呢份工作。", "ngo5 hou2 hoeng2 sau6 ni1 fan6 gung1 zok3", "I really enjoy this job."],
            ["佢享受同小朋友相處。", "keoi5 hoeng2 sau6 tung4 siu2 pang4 jau5 soeng1 cyu5", "They enjoy spending time with children."]
        ]),
        "有趣": wu11("Means interesting or enjoyable.", [
            ["呢份工作好有趣。", "ni1 fan6 gung1 zok3 hou2 jau5 ceoi3", "This job is very interesting."],
            ["我覺得呢個項目好有趣。", "ngo5 gok3 dak1 ni1 go3 hong6 muk6 hou2 jau5 ceoi3", "I think this project is very interesting."]
        ]),
        "困難": wu11("Means difficult or difficulty.", [
            ["呢份工作有啲困難。", "ni1 fan6 gung1 zok3 jau5 di1 kwan3 naan4", "This job is a little difficult."],
            ["遇到困難都唔好放棄。", "jyu6 dou2 kwan3 naan4 dou1 m4 hou2 fong3 hei3", "Don't give up when you face difficulties."]
        ]),
        "有壓力": wu11("Means stressful or feeling under pressure.", [
            ["呢份工作有時好有壓力。", "ni1 fan6 gung1 zok3 jau5 si4 hou2 jau5 aat3 lik6", "This job can be stressful sometimes."],
            ["考試期間我覺得好有壓力。", "haau2 si3 kei4 gaan1 ngo5 gok3 dak1 hou2 jau5 aat3 lik6", "I feel very stressed during exam periods."]
        ]),
        "搵錢": wu11("Means to earn or make money.", [
            ["佢努力工作搵錢。", "keoi5 nou5 lik6 gung1 zok3 wan2 cin2", "They work hard to earn money."],
            ["搵錢唔係生活嘅全部。", "wan2 cin2 m4 hai6 sang1 wut6 ge3 cyun4 bou6", "Earning money isn't everything in life."]
        ], "搵 is the common spoken Cantonese verb for find or earn, depending on context.", "搵錢 means earn money; 買嘢 means buy things."),
        "轉工": wu11("Means to change jobs.", [
            ["佢打算今年轉工。", "keoi5 daa2 syun3 gam1 nin4 zyun2 gung1", "They plan to change jobs this year."],
            ["點解你想轉工？", "dim2 gaai2 nei5 soeng2 zyun2 gung1", "Why do you want to change jobs?"]
        ]),
        "升職": wu11("Means to get promoted.", [
            ["佢上個月升職。", "keoi5 soeng6 go3 jyut6 sing1 zik1", "They got promoted last month."],
            ["努力工作有機會升職。", "nou5 lik6 gung1 zok3 jau5 gei1 wui6 sing1 zik1", "Working hard can create opportunities for promotion."]
        ]),
        "退休": wu11("Means to retire or retirement.", [
            ["我爺爺已經退休。", "ngo5 je4 je4 ji5 ging1 teoi3 jau1", "My grandfather has already retired."],
            ["佢希望六十歲退休。", "keoi5 hei1 mong6 luk6 sap6 seoi3 teoi3 jau1", "They hope to retire at sixty."]
        ]),
        "失業": wu11("Means unemployed or unemployment.", [
            ["佢最近失業。", "keoi5 zeoi3 gan6 sat1 jip6", "They recently became unemployed."],
            ["失業之後，佢開始搵新工作。", "sat1 jip6 zi1 hau6 keoi5 hoi1 ci2 wan2 san1 gung1 zok3", "After becoming unemployed, they started looking for a new job."]
        ]),
        "滿意": wu11("Means satisfied or pleased.", [
            ["我對呢份工作好滿意。", "ngo5 deoi3 ni1 fan6 gung1 zok3 hou2 mun5 ji3", "I'm very satisfied with this job."],
            ["顧客對服務好滿意。", "gu3 haak3 deoi3 fuk6 mou6 hou2 mun5 ji3", "The customers are very satisfied with the service."]
        ])
    }
};
