/* v99-entry-top-fix */
(function () {
    if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
    }
    const forceHomeTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;
    };
    forceHomeTop();
    document.addEventListener('DOMContentLoaded', forceHomeTop, { once: true });
    window.addEventListener('load', () => requestAnimationFrame(forceHomeTop), { once: true });
    window.addEventListener('pageshow', () => requestAnimationFrame(forceHomeTop));
})();
const MBTI_TYPES = [
            'INTJ', 'INTP', 'ENTJ', 'ENTP',
            'INFJ', 'INFP', 'ENFJ', 'ENFP',
            'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
            'ISTP', 'ISFP', 'ESTP', 'ESFP'
        ];
        const MBTI_PROFILE_MASTER = {"ESTP":{"character":"彼得","title":"企業家","tags":"果斷、實際、愛冒險","book":"馬可福音","faith":6,"eq":6,"lonely":4,"strengths":"精力旺盛，想到就做；很會抓機會；有魅力；緊急時反應快。","weaknesses":"容易衝動、沒耐心；理論聽不太下去；有時太衝會出錯。","friend":"ENFJ 亞伯拉罕。亞伯拉罕型細心又可靠，你在外面衝的時候，知道有人會幫你顧後面。","rival":"INFJ 但以理。你相信眼見為憑，但以理型會一直想話裡有沒有別的意思，兩個人看同一件事，很容易得出不同結論。","intro":"彼得原本是漁夫，個性很衝，常常先做再想。他認出耶穌是基督，也曾經拔刀砍掉大祭司僕人的耳朵。"},"ISTP":{"character":"參孫","title":"鑑賞家","tags":"實用、冷靜、臨危不亂","book":"箴言","faith":6,"eq":5,"lonely":7,"strengths":"實際、點子多；臨時狀況也能處理；越亂越冷靜。","weaknesses":"有時會衝動；不喜歡被綁住，也不愛長遠規劃；可能沒注意到別人的情緒。","friend":"ESTJ 摩西。你們都是做事的人。摩西型會先把計畫排好，現場出狀況就換你上。","rival":"ENFJ 亞伯拉罕。你喜歡自己專心做事，亞伯拉罕型希望多聊聊、多靠近。他可能覺得被冷落，你則覺得有點吵。","intro":"參孫是士師，神給他很驚人的力氣。他做事很直接，遇到獅子就徒手打，遇到非利士人也是自己衝上去。"},"INTJ":{"character":"保羅","title":"建築師","tags":"策略規劃、遠見、獨立","book":"羅馬書","faith":8,"eq":6,"lonely":7,"strengths":"看得遠、邏輯清楚；意志堅定，很會規劃；能把複雜的信仰觀念講得有條理。","weaknesses":"有時固執、沒耐心；不太會處理別人的情緒；標準高，容易批評。","friend":"ENFP 巴拿巴。巴拿巴型的熱情會讓你多笑一點，也願意聽你講那些很遠的計畫；他天馬行空的點子，剛好需要你幫忙排出步驟。","rival":"ESFP 撒馬利亞婦人。你在想五年後，撒馬利亞婦人型在想今天晚上吃什麼。你可能覺得對方不切實際，對方會覺得你太嚴肅。","intro":"保羅原本是逼迫基督徒的法利賽人，後來整個人生大轉彎，成為初代教會最重要的宣教士之一。他寫了很多書信，也很有計畫地走了好幾趟宣教旅程。"},"ISFP":{"character":"大衛","title":"探險家","tags":"溫和、隨和、藝術感","book":"詩篇","faith":7,"eq":7,"lonely":6,"strengths":"溫和、有藝術感；很清楚自己在乎什麼；懂得享受當下；很有同情心。","weaknesses":"很怕衝突；情緒起伏比較大；不太擅長規劃長遠的事。","friend":"ENFJ 亞伯拉罕。亞伯拉罕型會欣賞你的作品，也會一直鼓勵你拿出來給更多人看。","rival":"ENTJ 底波拉。你跟著感覺走，底波拉型跟著目標走。光是決定一件事的速度，就可能讓你們吵起來。","intro":"大衛當王之前放過羊、彈琴，也寫詩。他的詩篇什麼都寫，高興的、懷疑的、痛苦的都有。"},"ESFP":{"character":"撒馬利亞婦人","title":"表演者","tags":"熱情、外向、樂於助人","book":"腓立比書","faith":6,"eq":7,"lonely":3,"strengths":"熱情；喜歡跟人相處，出手大方；很會享受生活；很容易把大家聚在一起。","weaknesses":"不太喜歡一個人；有時只顧好玩，沒想到後果；太抽象的東西會聽不下去。","friend":"ISTJ 尼希米。尼希米型會幫你記得時間和該做的事，你會讓他記得下班後還有生活。","rival":"INTJ 保羅。你想好好過今天，保羅型一直在想以後，有時候真的很難聊到一起。","intro":"她在井邊遇見耶穌，兩個人直接就聊了起來。後來她跑回城裡，把這件事告訴大家。"},"ENFP":{"character":"巴拿巴","title":"競選者","tags":"樂觀、鼓舞人心、充滿創意","book":"使徒行傳","faith":7,"eq":8,"lonely":4,"strengths":"熱情，很會帶動別人；很會鼓勵人；點子多；喜歡嘗試新的可能。","weaknesses":"容易分心；不喜歡處理細節和行政；想法變得快，有時做不到最後。","friend":"INTJ 保羅。保羅型想得深又可靠，會幫你把天馬行空的想法變成真的能做的計畫。","rival":"ISTJ 尼希米。你喜歡隨興，尼希米型喜歡照規矩。他可能覺得你不可靠，你可能覺得快被悶死了。","intro":"他的名字意思是「勸慰子」。大家還在怕保羅的時候，他先接納了保羅；馬可中途離開過，他也願意再給一次機會。"},"ISTJ":{"character":"尼希米","title":"物流師","tags":"忠誠、重視細節、實事求是","book":"尼希米記","faith":8,"eq":6,"lonely":6,"strengths":"負責、注重細節；做事有條理；誠實可靠；尊重傳統和規則。","weaknesses":"有時固執；不太靈活；不喜歡改變；可能沒注意到別人的感受。","friend":"ESFP 撒馬利亞婦人。你的生活很規律，撒馬利亞婦人型會幫你加一點樂趣；而你說到做到，也讓對方很安心。","rival":"ENFP 巴拿巴。你習慣按部就班，巴拿巴型的口頭禪是「先做做看再說！」光是排行程就可能排不攏。","intro":"尼希米是波斯王的酒政，聽說耶路撒冷的城牆倒了，就回去重建。他規劃、分工、盯進度，有人反對也照樣把它蓋完。"},"INTP":{"character":"多馬","title":"邏輯學家","tags":"分析、好奇、理性","book":"傳道書","faith":7,"eq":5,"lonely":8,"strengths":"好奇、客觀；喜歡追根究柢；思想開放；不盲從。","weaknesses":"想太多，有時會一直懷疑下去；需要憑信心行動時會猶豫。","friend":"ENTJ 底波拉。你負責把事情想透，底波拉型負責把它做出來。","rival":"ESFJ 馬大。你可以整個下午想一個抽象的問題，馬大型會希望你先出來跟大家吃飯。","intro":"很多人叫他「懷疑的多馬」。其他門徒說耶穌復活了，他說要親眼看見、親手摸到才肯相信。"},"INFJ":{"character":"但以理","title":"提倡者","tags":"洞察、理想、同理心","book":"但以理書","faith":9,"eq":8,"lonely":7,"strengths":"有理想、有原則；很會看人；關心別人；有使命感。","weaknesses":"現實跟理想差太多時會很失望；被批評會難過很久；容易把別人的重擔也背在身上。","friend":"ENTP 雅各。雅各型反應快、想法多，很願意聽你說那些比較深的東西；你也可以幫他想清楚，那麼多點子到底要往哪裡去。","rival":"ESTP 彼得。你在想以後和意義，彼得型在想現在和眼前。光是「什麼比較重要」就可能談不攏。","intro":"但以理被擄到巴比倫，在外國宮廷工作，信仰上的事卻一直沒有讓步。他會解夢，也很掛念自己的同胞。"},"ENFJ":{"character":"亞伯拉罕","title":"主人公","tags":"有感染力、善於啟發他人","book":"希伯來書","faith":8,"eq":9,"lonely":5,"strengths":"有魅力，很會號召人；很會溝通；關心人也會鼓勵人；到哪裡都能把大家聚起來。","weaknesses":"有時太理想化；為了和氣常犧牲自己的需要；可能管太多。","friend":"INFP 約翰。你會被約翰型的真誠吸引，也很會鼓勵他；在他面前，你可以不用一直當照顧大家的人。","rival":"ISTP 參孫。你想跟大家多親近，參孫型喜歡自己來。你會覺得受挫，他會覺得被打擾。","intro":"亞伯拉罕被稱為「信心之父」。神叫他離開家鄉，他就帶著一家人出發，當時還不知道要去哪裡。他也很好客，會跑出帳棚迎接客人。"},"ENTJ":{"character":"底波拉","title":"指揮官","tags":"領導、果斷、組織力","book":"士師記","faith":7,"eq":6,"lonely":6,"strengths":"果斷，很有領導力；看得遠，也很會組織；有自信帶著大家往目標走。","weaknesses":"可能太強勢；沒耐心；太在意效率和結果，有時忽略別人的感受。","friend":"INTP 多馬。多馬型會幫你把事情想深一點，你會幫他把想法做出來，兩個人聊正事特別過癮。","rival":"ISFP 大衛。你講求效率和目標，可能不小心踩到大衛型在意的事；他的隨興也會讓你很焦慮。","intro":"底波拉是舊約裡的女士師，也是先知。以色列人受欺壓時，她召來巴拉，跟他一起上戰場，後來打了勝仗。"},"INFP":{"character":"約翰","title":"調停者","tags":"感性、忠於自我、理想主義","book":"約翰福音","faith":9,"eq":8,"lonely":8,"strengths":"很有同理心；忠於自己的價值觀；想像力豐富；希望跟人有深一點的關係。","weaknesses":"非常理想化；遇到衝突可能會躲；容易陷在自己的情緒裡。","friend":"ENFJ 亞伯拉罕。亞伯拉罕型熱情又關心人，會一直給你肯定，陪你把心裡想的事一步步做出來。","rival":"ESTJ 摩西。你在意自己相信的事，摩西型在意規則和效率，談到「應該怎麼做」很容易卡住。","intro":"約翰被稱為「耶穌所愛的那門徒」。他的福音書和書信裡一直講到愛、光和生命，也花很多篇幅寫人跟神的關係。"},"ESFJ":{"character":"馬大","title":"執政官","tags":"關懷、善於協調、樂於服務","book":"路加福音","faith":7,"eq":8,"lonely":4,"strengths":"熱情好客、有責任心；樂於助人；在意大家處得好不好；很會處理實際的事。","weaknesses":"很在意別人怎麼看，容易焦慮；常忘記自己也有需要；有時太顧慮傳統和規矩。","friend":"INTP 多馬。這是很經典的互補組合。你會拉多馬型出門認識人，他會幫你冷靜分析事情。","rival":"ISTP 參孫。你很想幫忙，參孫型比較想自己來。你的關心他可能覺得是管太多，他的冷靜你可能覺得是冷淡。","intro":"耶穌到家裡作客時，馬大忙進忙出，想把最好的拿出來招待。她很在意客人有沒有被照顧到。"},"ENTP":{"character":"雅各","title":"辯論家","tags":"創新、辯論、挑戰傳統","book":"創世記","faith":6,"eq":7,"lonely":5,"strengths":"聰明、反應快；很會發現問題和新的可能；敢挑戰權威和傳統。","weaknesses":"有時只是為了辯而辯；不喜歡照規則走；可能讓人覺得不太可靠。","friend":"INFJ 但以理。但以理型很有想法，也很堅定，你點子滿天飛的時候，他會陪你想清楚；你則能讓他放鬆一點，換個角度看事情。","rival":"ISFJ 路得。你什麼都想質疑，路得型希望大家安安穩穩。你覺得只是聊聊，他可能已經很有壓力了。","intro":"雅各用計拿到長子的名分和祝福，後來跟神摔跤，得到「以色列」這個新名字。他一輩子都在想辦法，也一直不太滿足現況。"},"ISFJ":{"character":"路得","title":"守衛者","tags":"溫柔、樂於助人、持守本分","book":"路得記","faith":9,"eq":8,"lonely":5,"strengths":"忠誠可靠、有愛心；願意付出，注意細節；很有責任感，會保護自己愛的人。","weaknesses":"不喜歡改變；太客氣，會壓著自己的需要；遇到衝突習慣退讓。","friend":"ESTP 彼得。彼得型會帶你去玩一些平常不會做的事，你則讓他累了有地方可以休息。","rival":"ENTP 雅各。雅各型什麼都想質疑、什麼都要辯一下，對喜歡安穩的你來說會很有壓力。","intro":"丈夫過世後，路得沒有回娘家，選擇跟著婆婆拿俄米到伯利恆生活。她每天去田裡撿麥穗，照顧婆婆，後來嫁給波阿斯。"},"ESTJ":{"character":"摩西","title":"總經理","tags":"務實、領導能力、組織力強","book":"出埃及記","faith":7,"eq":6,"lonely":5,"strengths":"很會組織；決策快；重視秩序和規則；責任感很強。","weaknesses":"壓力大時容易發脾氣；有時固執、沒彈性；習慣照自己的方法做。","friend":"ISFP 大衛。大衛型會讓你想起生活裡還有音樂和情緒，你則能幫他把創作需要的資源和時間排好。","rival":"INFP 約翰。你重視規則和大家的共識，約翰型重視自己相信的事，幾乎什麼事都可能有不同意見。","intro":"神揀選摩西帶以色列人出埃及。他頒布律法、安排管理的人，百姓吵架、沒水喝、沒東西吃，也都來找他。"}};
        const PROFILE_SITE_URL = 'https://gbookchurch.github.io/MBTI/';
        const PROFILE_PALETTE = {
            SJ: {accent:'#6F877B', deep:'#455D51', soft:'#EDF2EE'},
            NF: {accent:'#B28A3F', deep:'#70592C', soft:'#F6EFD9'},
            SP: {accent:'#B76745', deep:'#78412E', soft:'#F6E7DF'},
            NT: {accent:'#304C40', deep:'#1F372E', soft:'#E7EEEA'}
        };
        const BASE_TITLE = '教會 MBTI 大調查 | 超過 3 萬位基督徒最像哪種人格？';
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const MBTI_PROFILE_EXTRAS = {
            "ESTP": {
                        "tags": "果斷、實際、愛冒險",
                        "reps": [
                                    {
                                                "name": "馬偕 George Leslie Mackay",
                                                "role": "加拿大來台宣教士",
                                                "desc": "從加拿大來台灣，在淡水落腳。他到處傳福音，也幫人拔牙、辦學校，什麼都從頭做起。"
                                    },
                                    {
                                                "name": "馬丁路德 Martin Luther",
                                                "role": "德國宗教改革家",
                                                "desc": "看不慣贖罪券，就把《九十五條論綱》公開出來，直接挑戰當時的教會體制。"
                                    }
                        ]
            },
            "ISTP": {
                        "tags": "實用、冷靜、臨危不亂",
                        "reps": [
                                    {
                                                "name": "林書豪 Jeremy Lin",
                                                "role": "美籍台裔籃球員",
                                                "desc": "在球場上反應很快，一邊看隊友和對手的動作，一邊決定下一步。"
                                    },
                                    {
                                                "name": "貝瑟尼．漢密爾頓 Bethany Hamilton",
                                                "role": "美國衝浪選手",
                                                "desc": "13 歲衝浪時被鯊魚咬斷左臂，大約一個月後又回到海上衝浪。"
                                    }
                        ]
            },
            "INTJ": {
                        "tags": "策略規劃、遠見、獨立",
                        "reps": [
                                    {
                                                "name": "C.S. 路易斯 C.S. Lewis",
                                                "role": "英國作家、學者",
                                                "desc": "寫《納尼亞傳奇》，也寫《返璞歸真》，讓很多不熟悉信仰的人願意坐下來想一想。"
                                    },
                                    {
                                                "name": "約翰．加爾文 John Calvin",
                                                "role": "法國宗教改革家、神學家",
                                                "desc": "寫了《基督教要義》，把信仰內容整理得很有系統，影響新教神學好幾百年。"
                                    }
                        ]
            },
            "ISFP": {
                        "tags": "溫和、隨和、藝術感",
                        "reps": [
                                    {
                                                "name": "柯麗．鄧．波姆 Corrie ten Boom",
                                                "role": "荷蘭作家、集中營倖存者",
                                                "desc": "本來跟家人開鐘錶店，二戰時把猶太人藏在家裡，後來被關進集中營。戰後她到處分享饒恕。"
                                    },
                                    {
                                                "name": "文森．梵谷 Vincent van Gogh",
                                                "role": "荷蘭畫家",
                                                "desc": "當過傳道人，後來專心畫畫。他把自己對光、顏色和信仰的感受，全都畫進作品裡。"
                                    }
                        ]
            },
            "ESFP": {
                        "tags": "熱情、外向、樂於助人",
                        "reps": [
                                    {
                                                "name": "柯克．富蘭克林 Kirk Franklin",
                                                "role": "美國福音音樂家",
                                                "desc": "把福音音樂混進嘻哈和 R&B，他一上台，整個會場都會跟著動起來。"
                                    },
                                    {
                                                "name": "方濟各 Pope Francis",
                                                "role": "天主教前教宗",
                                                "desc": "當教宗時常常直接走進人群，抱小孩、握手，也會幫人洗腳。"
                                    }
                        ]
            },
            "ENFP": {
                        "tags": "樂觀、鼓舞人心、充滿創意",
                        "reps": [
                                    {
                                                "name": "力克．胡哲 Nick Vujicic",
                                                "role": "澳洲勵志演說家",
                                                "desc": "天生沒有四肢，走遍世界各地演講，把自己的故事講給很多人聽。"
                                    },
                                    {
                                                "name": "凱瑟琳．卜維廉 Catherine Booth",
                                                "role": "救世軍創辦人之一",
                                                "desc": "跟丈夫一起創辦救世軍，幫助倫敦的窮人。在女性很少上台講道的年代，她就開始講道了。"
                                    }
                        ]
            },
            "ISTJ": {
                        "tags": "忠誠、重視細節、實事求是",
                        "reps": [
                                    {
                                                "name": "伊麗莎白．艾略特 Elisabeth Elliot",
                                                "role": "美國作家、演說家",
                                                "desc": "丈夫在厄瓜多宣教時被殺，後來她帶著女兒回到那個部落，跟他們一起生活。"
                                    },
                                    {
                                                "name": "潘霍華 Dietrich Bonhoeffer",
                                                "role": "德國神學家、殉道者",
                                                "desc": "德國教會很多人選擇配合納粹，他公開反對，後來被關進監獄，在二戰結束前被處死。"
                                    }
                        ]
            },
            "INTP": {
                        "tags": "分析、好奇、理性",
                        "reps": [
                                    {
                                                "name": "李．史特博 Lee Strobel",
                                                "role": "美國作家、前記者",
                                                "desc": "原本是不信神的記者，為了查證耶穌的事訪問很多學者，後來寫成《重審基督》。"
                                    },
                                    {
                                                "name": "卡爾．巴特 Karl Barth",
                                                "role": "瑞士神學家",
                                                "desc": "花了三十多年寫《教會教義學》，寫了好幾千頁，到過世時還沒寫完。"
                                    }
                        ]
            },
            "INFJ": {
                        "tags": "洞察、理想、同理心",
                        "reps": [
                                    {
                                                "name": "馬丁．路德．金 Martin Luther King Jr.",
                                                "role": "美國民權領袖",
                                                "desc": "帶領美國民權運動，用非暴力的方式爭取平等。〈我有一個夢〉就是他的演講。"
                                    },
                                    {
                                                "name": "J.R.R. 托爾金 J.R.R. Tolkien",
                                                "role": "英國作家、語言學家",
                                                "desc": "花了很多年打造中土世界，連語言都自己發明，《魔戒》的故事就發生在那裡。"
                                    }
                        ]
            },
            "ENFJ": {
                        "tags": "有感染力、善於啟發他人",
                        "reps": [
                                    {
                                                "name": "佛羅倫絲．南丁格爾 Florence Nightingale",
                                                "role": "英國護理先驅、社會改革家",
                                                "desc": "克里米亞戰爭時照顧傷兵，回國後用統計數字說服政府改善醫院，也推動護理教育。"
                                    },
                                    {
                                                "name": "杏林子（劉俠）",
                                                "role": "台灣作家、伊甸基金會創辦人",
                                                "desc": "12 歲發病，長年受類風濕性關節炎之苦，還是一直寫作，並創辦伊甸基金會，替身心障礙者爭取權益。"
                                    }
                        ]
            },
            "ENTJ": {
                        "tags": "領導、果斷、組織力",
                        "reps": [
                                    {
                                                "name": "提摩太．凱勒 Timothy Keller",
                                                "role": "美國牧師、作家",
                                                "desc": "在紐約曼哈頓建立救贖主長老教會，很會跟都市裡有疑問的人談信仰。"
                                    },
                                    {
                                                "name": "柴契爾夫人 Margaret Thatcher",
                                                "role": "英國前首相",
                                                "desc": "英國第一位女首相，作風強硬，外號「鐵娘子」，推動了很多爭議不小的經濟改革。"
                                    }
                        ]
            },
            "INFP": {
                        "tags": "感性、忠於自我、理想主義",
                        "reps": [
                                    {
                                                "name": "盧雲 Henri Nouwen",
                                                "role": "荷蘭神父、作家",
                                                "desc": "在哈佛、耶魯教過書，後來搬去跟智能障礙者一起生活。他很願意寫自己的軟弱。"
                                    },
                                    {
                                                "name": "尤金．畢德生 Eugene Peterson",
                                                "role": "美國牧師、作家",
                                                "desc": "當了很多年的牧師，用日常講話的方式翻譯聖經，也就是大家看到的《信息本聖經》。"
                                    }
                        ]
            },
            "ESFJ": {
                        "tags": "關懷、善於協調、樂於服務",
                        "reps": [
                                    {
                                                "name": "喬依絲．邁爾 Joyce Meyer",
                                                "role": "美國電視福音佈道家",
                                                "desc": "上廣播和電視談信仰和生活，講得很白話，也常拿自己的經驗當例子。"
                                    },
                                    {
                                                "name": "艾美．卡邁可 Amy Carmichael",
                                                "role": "到印度宣教的愛爾蘭宣教士",
                                                "desc": "在印度待了五十多年，收留很多原本會被送進廟裡的孩子，孩子都叫她「媽媽」。"
                                    }
                        ]
            },
            "ENTP": {
                        "tags": "創新、辯論、挑戰傳統",
                        "reps": [
                                    {
                                                "name": "唐崇榮 Stephen Tong",
                                                "role": "印尼華裔牧師、佈道家",
                                                "desc": "講道很有邏輯，常在佈道會裡直接回應哲學和神學問題。"
                                    },
                                    {
                                                "name": "麥爾坎．蒙格理奇 Malcolm Muggeridge",
                                                "role": "英國記者、諷刺作家",
                                                "desc": "當記者時很會諷刺，寫文章不太留情面。晚年成為基督徒，也讓更多人認識德蕾莎修女。"
                                    }
                        ]
            },
            "ISFJ": {
                        "tags": "溫柔、樂於助人、持守本分",
                        "reps": [
                                    {
                                                "name": "德蕾莎修女 Mother Teresa",
                                                "role": "天主教會修女、慈善家",
                                                "desc": "在加爾各答街頭照顧沒人理的病人和垂死的人，一做就是幾十年。"
                                    },
                                    {
                                                "name": "伊莉莎白二世 Queen Elizabeth II",
                                                "role": "英國女王",
                                                "desc": "25 歲登基，在位 70 年，到過世前幾天都還在工作。"
                                    }
                        ]
            },
            "ESTJ": {
                        "tags": "務實、領導能力、組織力強",
                        "reps": [
                                    {
                                                "name": "約翰．衛斯理 John Wesley",
                                                "role": "英國神學家、循道宗創始人",
                                                "desc": "一輩子騎馬到處講道，據說走了二十幾萬英里，還把信徒分成小組彼此照顧。"
                                    },
                                    {
                                                "name": "彭蒙惠 Doris Brougham",
                                                "role": "空中英語教室創辦人",
                                                "desc": "年輕時就來台灣，創辦《空中英語教室》，很多台灣人的英文都是跟著她學的。"
                                    }
                        ]
            }
};
const MODERN_ART = {"提摩太．凱勒 Timothy Keller":"assets/images/img-709ceb198f94.webp","文森．梵谷 Vincent van Gogh":"assets/images/img-e906828bcee3.webp","柯克．富蘭克林 Kirk Franklin":"assets/images/img-dc4df8222efb.webp","伊莉莎白二世 Queen Elizabeth II":"assets/images/img-2b8bf317e619.webp","杏林子（劉俠）":"assets/images/img-ec2dfaa37188.webp","林書豪 Jeremy Lin":"assets/images/img-1e3dec652640.webp","佛羅倫絲．南丁格爾 Florence Nightingale":"assets/images/img-2d4bba9f29b4.webp","唐崇榮 Stephen Tong":"assets/images/img-024f3c397dbc.webp","馬丁路德 Martin Luther":"assets/images/img-2b2e88c7ea23.webp","馬偕 George Leslie Mackay":"assets/images/img-0bf6c84ceb8e.webp","彭蒙惠 Doris Brougham":"assets/images/img-71cbb47b7028.webp","約翰．衛斯理 John Wesley":"assets/images/img-efb7e96195b0.webp","艾美．卡邁可 Amy Carmichael":"assets/images/img-8f34e4e5ab16.webp","貝瑟尼．漢密爾頓 Bethany Hamilton":"assets/images/img-ebdf65720064.webp","華理克 Rick Warren":"assets/images/img-3cf97f45ecab.webp","C.S. 路易斯 C.S. Lewis":"assets/images/img-e28545ee23ae.webp","約翰．加爾文 John Calvin":"assets/images/img-afa2ffa877e9.webp","柯麗．鄧．波姆 Corrie ten Boom":"assets/images/img-af178a6b384b.webp","潘霍華 Dietrich Bonhoeffer":"assets/images/img-f02085fb4bc2.webp","J.R.R. 托爾金 J.R.R. Tolkien":"assets/images/img-8e2268254461.webp","盧雲 Henri Nouwen":"assets/images/img-911da923d526.webp","尤金．畢德生 Eugene Peterson":"assets/images/img-4ff68b32385d.webp","喬依絲．邁爾 Joyce Meyer":"assets/images/img-bfafbd05d390.webp","Billy Graham":"assets/images/img-72b47716416a.webp","Bob Goff":"assets/images/img-588e1a52f1c4.webp","卡爾．巴特 Karl Barth":"assets/images/img-4b6665c5775b.webp","李．史特博 Lee Strobel":"assets/images/img-d407d5aa0efd.webp","麥爾坎．蒙格理奇 Malcolm Muggeridge":"assets/images/img-8822065d8030.webp","柴契爾夫人 Margaret Thatcher":"assets/images/img-e2bb8facadd3.webp","馬丁．路德．金 Martin Luther King Jr.":"assets/images/img-c8e78cc288ae.webp","德蕾莎修女 Mother Teresa":"assets/images/img-7bb5e0b53b03.webp","Nehemiah":"assets/images/img-257cfa19a751.webp","力克．胡哲 Nick Vujicic":"assets/images/img-29fe5a58ad5a.webp","方濟各 Pope Francis":"assets/images/img-60f239c066de.webp","凱瑟琳．卜維廉 Catherine Booth":"assets/images/img-5948acf03c23.webp","伊麗莎白．艾略特 Elisabeth Elliot":"assets/images/img-1d29dcd593fe.webp"};
        const CHARACTER_ART = {"馬大":"assets/characters/martha.webp","路得":"assets/characters/ruth.webp","亞伯拉罕":"assets/characters/abraham.webp","但以理":"assets/characters/daniel.webp","巴拿巴":"assets/characters/barnabas.webp","大衛":"assets/characters/david.webp","約翰":"assets/characters/john.webp","尼希米":"assets/characters/nehemiah.webp","保羅":"assets/characters/paul.webp","摩西":"assets/characters/moses.webp","多馬":"assets/characters/thomas.webp","參孫":"assets/characters/samson.webp","底波拉":"assets/characters/character-4064374254.webp","雅各":"assets/characters/jacob.webp","約拿":"assets/characters/jonah.webp","彼得":"assets/characters/peter.webp","井旁的撒馬利亞婦人":"assets/characters/samaritan-woman.webp","用香膏的馬利亞":"assets/characters/character-8927816145.webp","以斯帖":"assets/characters/esther.webp","以利沙":"assets/characters/character-1516194894.webp","以利亞":"assets/characters/elijah.webp","所羅門":"assets/characters/solomon.webp"};
        const CHARACTER_ART_ALIASES = {
            '撒馬利亞婦人': '井旁的撒馬利亞婦人',
            '馬利亞': '用香膏的馬利亞'
        };
        const CHARACTER_INTROS = {
            "彼得": "原本是加利利的漁夫，後來成為十二使徒裡很重要的一位。他常常先說、先做，也因此闖過禍。三次不認主之後，他還是回來了。",
            "參孫": "士師時代的拿細耳人，力氣大得驚人。眼前的危機他都能靠自己闖過去，但衝動和感情也讓他付出很大的代價。",
            "保羅": "原本到處抓基督徒，後來成為向外邦人傳福音的使徒。他一路旅行、建立教會，也寫信回答各地教會的問題。",
            "以利亞": "北國的先知，敢當面頂撞亞哈王，也在迦密山上跟巴力的先知正面對決。不過大戰之後，他也累到只想躲進曠野。",
            "大衛": "放過羊、彈過琴、打過仗，最後當上以色列王。他勇敢，也會害怕，犯過很嚴重的錯，也認真悔改過。",
            "以利沙": "接續以利亞的先知。他處理的多半是生活裡的事，像是幫寡婦還債、救活書念婦人的孩子、醫治乃縵的大痲瘋。",
            "井旁的撒馬利亞婦人": "她在井邊跟耶穌聊了一場，聊到自己很難開口的過去。之後她丟下水罐跑回城裡，叫大家都來看。",
            "用香膏的馬利亞": "她拿很貴的香膏抹耶穌的腳，再用自己的頭髮擦。旁邊的人有意見，她好像也沒有很在意。",
            "巴拿巴": "大家叫他「勸慰子」。保羅剛信主、大家還在怕他的時候，是巴拿巴帶他去見使徒；後來也是他願意再給馬可一次機會。",
            "尼希米": "在波斯王宮當酒政，聽到耶路撒冷的城牆倒了，先禱告，再跟王請假回去修。人力和進度他都親自盯，52 天就修完了。",
            "多馬": "其他門徒都說耶穌復活了，他說要親手摸到傷痕才信。等到真的見到耶穌，他說的是：「我的主！我的神！」",
            "所羅門": "以色列出名有智慧的王。除了治理國家，他也花很多時間想人活著是為了什麼，傳統上認為《傳道書》跟他有關。",
            "但以理": "年輕時被擄到巴比倫，在外國政府裡做官，還是照自己的習慣一天禱告三次，就算會被丟進獅子坑也一樣。",
            "亞伯拉罕": "神叫他離開家鄉，他就帶著家人出發了。應許等了很多年才實現，他中間也走錯過幾次。",
            "底波拉": "士師時代的女先知，百姓有糾紛都會來找她。她叫巴拉出征，巴拉說妳不去我就不去，她就一起去了。",
            "約翰": "十二使徒之一，和哥哥雅各被耶穌取名叫「雷子」，可見脾氣不小。後來大家對他的印象，反而都是愛和光。",
            "馬大": "伯大尼三姊弟裡負責招呼客人的那位。她忙不過來會直接跟耶穌抱怨；弟弟拉撒路過世時，也是她先出門去找耶穌。",
            "雅各": "出生時就抓著哥哥的腳跟，後來用一碗紅豆湯換到長子的名分，又騙到了祝福。離家多年後，他在雅博渡口跟神摔跤，得到「以色列」這個名字。",
            "路得": "摩押人，丈夫過世後跟著婆婆拿俄米回伯利恆。她每天去田裡撿麥穗養家，後來成了大衛王的曾祖母。",
            "以斯帖": "被擄的猶太人後代，後來當上波斯王后。族人有危險時，她冒著被處死的風險去見王。",
            "摩西": "神揀選他帶以色列人出埃及。他要頒布律法、調解糾紛，還要處理百姓沒水喝、沒東西吃的問題，每天都很忙。"
};
        function normalizeCharacterName(character) {
            return CHARACTER_ART_ALIASES[character] || character || '';
        }
        function getCharacterArt(character) {
            const normalized = normalizeCharacterName(character);
            return CHARACTER_ART[normalized] || '';
        }
        function getCharacterIntro(character) {
            const normalized = normalizeCharacterName(character);
            return CHARACTER_INTROS[normalized] || '';
        }
        function normalizeText(value) {
            return (value || '').replace(/\s+/g, ' ').trim();
        }
        function parseCountPercent(value) {
            const match = normalizeText(value).match(/([\d,]+)\s*人(?:跟你一樣)?\s*\/\s*([\d.]+)%/);
            if (!match) return null;
            return { count: Number(match[1].replace(/,/g, '')), percent: Number(match[2]) };
        }
        function buildMbtiDataFromRankings() {
            const data = {};
            document.querySelectorAll('.mbti-card').forEach((card) => {
                const cardText = normalizeText(card.textContent);
                const match = cardText.match(/^(\d+)\s+([EI][NS][TF][JP])｜(.+?)\s+([\d,]+)\s*人(?:跟你一樣)?\s*\/\s*([\d.]+)%/);
                if (!match) return;
                const [, rank, type, character, count, percent] = match;
                data[type] = data[type] || {};
                data[type].lay = {
                    rank: Number(rank),
                    percent: Number(percent),
                    count: Number(count.replace(/,/g, '')),
                    character: character.trim()
                };
            });
            document.querySelectorAll('.pastor-rank-card').forEach((card) => {
                const rankNode = card.querySelector('.pastor-rank-number');
                const titleNode = card.querySelector('.pastor-rank-title');
                const statNode = card.querySelector('.pastor-rank-stat');
                const stats = parseCountPercent(statNode ? statNode.textContent : '');
                const titleParts = normalizeText(titleNode ? titleNode.textContent : '').split('｜');
                const type = titleParts[0] || '';
                const character = titleParts[1] || '';
                const label = titleParts.slice(2).join('｜');
                if (!MBTI_TYPES.includes(type) || !rankNode || !stats) return;
                data[type] = data[type] || {};
                data[type].pastor = {
                    rank: Number(normalizeText(rankNode.textContent)),
                    percent: stats.percent,
                    count: stats.count,
                    character: character.trim(),
                    label: label.trim()
                };
            });
            return data;
        }
        const mbtiData = buildMbtiDataFromRankings();
        function getDataset(role) {
            return Object.fromEntries(
                MBTI_TYPES.filter((type) => mbtiData[type] && mbtiData[type][role])
                    .map((type) => [type, mbtiData[type][role]])
            );
        }
        function getTotals() {
            const lay = Object.values(getDataset('lay')).reduce((sum, item) => sum + item.count, 0);
            const pastor = Object.values(getDataset('pastor')).reduce((sum, item) => sum + item.count, 0);
            return { lay, pastor, all: lay + pastor };
        }
        function calculateDimensions(role) {
            const data = getDataset(role);
            const total = Object.values(data).reduce((sum, item) => sum + item.count, 0);
            const pairs = [['E','I',0],['S','N',1],['T','F',2],['J','P',3]];
            const result = {};
            pairs.forEach(([first, second, index]) => {
                const firstCount = Object.entries(data).reduce((sum,[type,item]) => sum + (type[index] === first ? item.count : 0), 0);
                result[first] = total ? firstCount / total * 100 : 0;
                result[second] = total ? 100 - result[first] : 0;
            });
            return result;
        }
        const TEMPERAMENTS = {
            SP: ['ESFP','ISFP','ESTP','ISTP'],
            SJ: ['ESFJ','ISFJ','ESTJ','ISTJ'],
            NT: ['ENTJ','INTJ','ENTP','INTP'],
            NF: ['ENFP','INFP','ENFJ','INFJ']
        };
        const TEMPERAMENT_LABELS = {
            SP: 'SP 行動派',
            SJ: 'SJ 守序派',
            NT: 'NT 思考派',
            NF: 'NF 理想派'
        };
        function getTemperamentGroup(type) {
            return Object.keys(TEMPERAMENTS).find((group) => TEMPERAMENTS[group].includes(type)) || '';
        }
        function renderLookupTemperament(type) {
            const group = getTemperamentGroup(type);
            const badge = document.querySelector('[data-field="temperament-label"]');
            if (!badge) return;
            badge.textContent = TEMPERAMENT_LABELS[group] || '…';
            badge.className = `lookup-temperament-badge${group ? ` temperament-badge-${group.toLowerCase()}` : ''}`;
        }
        function calculateTemperaments(role) {
            const data = getDataset(role);
            const total = Object.values(data).reduce((sum,item) => sum + item.count, 0);
            return Object.fromEntries(Object.entries(TEMPERAMENTS).map(([group,types]) => {
                const count = types.reduce((sum,type) => sum + (data[type] ? data[type].count : 0), 0);
                return [group, total ? count / total * 100 : 0];
            }));
        }
        function formatPercentPoint(value) {
            if (Math.abs(value) < 0.05) return '0.0';
            const sign = value > 0 ? '+' : '−';
            return `${sign}${Math.abs(value).toFixed(1)}`;
        }
        function setField(name, value) {
            document.querySelectorAll(`[data-field="${name}"]`).forEach((node) => { node.textContent = value; });
        }
        function animateNumber(node, target, options = {}) {
            if (!node || !Number.isFinite(target)) return;
            const decimals = options.decimals || 0;
            const duration = options.duration || 450;
            const formatter = options.formatter || ((value) => value.toFixed(decimals));
            if (prefersReducedMotion.matches) {
                node.textContent = formatter(target);
                return;
            }
            const frameInterval = 1000 / 30;
            const start = performance.now();
            let lastPaint = start - frameInterval;
            const animationId = (node.__countAnimationId || 0) + 1;
            node.__countAnimationId = animationId;
            function step(now) {
                if (node.__countAnimationId !== animationId) return;
                const progress = Math.min((now - start) / duration, 1);
                if ((now - lastPaint) >= frameInterval || progress >= 1) {
                    const eased = 1 - Math.pow(1 - progress, 3);
                    node.textContent = formatter(target * eased);
                    lastPaint = now;
                }
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }
        function getRarityStars(percent) {
            const values = MBTI_TYPES
                .map((type) => mbtiData[type]?.lay?.percent)
                .filter(Number.isFinite);
            if (!values.length || !Number.isFinite(percent)) return '☆☆☆☆☆';
            const higherCount = values.filter((value) => value > percent).length;
            const stars = Math.min(5, Math.floor(higherCount * 5 / values.length) + 1);
            return '★'.repeat(stars) + '☆'.repeat(5 - stars);
        }
        function getResultUrl(type) {
            const url = new URL(window.location.href);
            url.searchParams.set('type', type);
            return url.toString();
        }
        function updateUrlType(type) {
            try { window.history.replaceState(null, '', getResultUrl(type)); } catch (error) {}
        }
        function animateResultNumbers(entry) {
            const fields = {
                'lay-rank': [entry.lay.rank, (v) => Math.max(1, Math.round(v)).toString()],
                'pastor-rank': [entry.pastor.rank, (v) => Math.max(1, Math.round(v)).toString()]
            };
            Object.entries(fields).forEach(([field,[target,formatter]]) => {
                animateNumber(document.querySelector(`[data-field="${field}"]`), target, { formatter });
            });
        }
        function renderLookupCharacterArt(role, character) {
            const card = document.getElementById(`lookup-${role}-card`);
            const figure = document.querySelector(`[data-role-art="${role}"]`);
            const img = document.querySelector(`[data-role-art-img="${role}"]`);
            const src = getCharacterArt(character);
            const show = Boolean(src && figure && img && card);
            if (show) {
                img.src = src;
                img.alt = '';
                figure.dataset.character = character;
                img.dataset.character = character;
                figure.hidden = false;
                figure.setAttribute('aria-hidden', 'true');
            } else if (figure) {
                figure.hidden = true;
                figure.removeAttribute('data-character');
                figure.setAttribute('aria-hidden', 'true');
                if (img) { img.removeAttribute('src'); img.removeAttribute('data-character'); img.alt = ''; }
            }
            if (card) card.classList.toggle('has-character-art', show);
        }
        function makeRankCharacterThumb(character) {
            const src = getCharacterArt(character);
            if (!src) return null;
            const figure = document.createElement('figure');
            figure.className = 'rank-character-thumb';
            figure.dataset.character = character;
            figure.setAttribute('aria-hidden', 'true');
            const img = document.createElement('img');
            img.dataset.character = character;
            img.src = src;
            img.alt = '';
            img.loading = 'eager';
            img.decoding = 'async';
            img.fetchPriority = 'auto';
            figure.appendChild(img);
            return figure;
        }
        function decorateRankingCards() {
            const layCards = Array.from(document.querySelectorAll('#lay-ranking .mbti-card'));
            layCards.forEach((card, index) => {
                const text = normalizeText(card.textContent);
                const match = text.match(/^\d+\s+([EI][NS][TF][JP])｜(.+?)\s+[\d,]+\s*人/);
                if (!match) return;
                const character = match[2].trim();
                const thumb = makeRankCharacterThumb(character);
                if (!thumb) return;
                if (index >= 3) thumb.classList.add('is-compact');
                const head = card.firstElementChild;
                const indicator = head?.querySelector('.expand-indicator');
                if (head && !head.querySelector('.rank-character-thumb')) {
                    if (indicator) head.insertBefore(thumb, indicator);
                    else head.appendChild(thumb);
                    card.classList.add('has-rank-art');
                }
            });
            const pastorCards = Array.from(document.querySelectorAll('#pastor-ranking .pastor-rank-card'));
            pastorCards.forEach((card, index) => {
                const title = normalizeText(card.querySelector('.pastor-rank-title')?.textContent || '');
                const character = title.split('｜')[1] || '';
                const thumb = makeRankCharacterThumb(character.trim());
                const head = card.querySelector('.pastor-rank-head');
                if (!thumb || !head) return;
                if (index >= 3) thumb.classList.add('is-compact');
                if (!head.querySelector('.rank-character-thumb')) {
                    head.appendChild(thumb);
                    card.classList.add('has-rank-art');
                }
            });
        }
        function decorateMysteryCharacter() {
            const images = [
                document.getElementById('mystery-abraham-lay'),
                document.getElementById('mystery-abraham-pastor')
            ].filter(Boolean);
            if (!images.length) return;
            const src = getCharacterArt('亞伯拉罕');
            images.forEach(img => {
                const figure = img.closest('.enfj-abraham-art');
                if (!src) {
                    figure?.setAttribute('hidden', '');
                    return;
                }
                img.src = src;
            });
        }
        function renderCharacterIntros(entry) {
            const shell = document.getElementById('lookup-character-intros');
            if (!shell || !entry?.lay || !entry?.pastor) return;
            const layName = normalizeCharacterName(entry.lay.character);
            const pastorName = normalizeCharacterName(entry.pastor.character);
            const sameCharacter = layName === pastorName;
            const items = sameCharacter
                ? [{ label: '', character: layName }]
                : [
                    { label: '平信徒人物小傳', character: layName },
                    { label: '牧者人物小傳', character: pastorName }
                ];
            shell.classList.toggle('is-split', !sameCharacter);
            shell.innerHTML = '';
            items.forEach(({ label, character }) => {
                const card = document.createElement('article');
                card.className = 'lookup-character-story-card';
                const eyebrow = label ? document.createElement('div') : null;
                if (eyebrow) {
                    eyebrow.className = 'lookup-character-story-label';
                    eyebrow.textContent = label;
                }
                const title = document.createElement('h3');
                title.className = 'lookup-character-story-name';
                title.textContent = character || '…';
                const body = document.createElement('p');
                body.className = 'lookup-character-story-text';
                body.textContent = getCharacterIntro(character) || '這位人物的介紹還在整理。';
                if (eyebrow) card.appendChild(eyebrow);
                card.append(title, body);
                shell.appendChild(card);
            });
        }
        function getModernArt(name) {
            return MODERN_ART[name] || '';
        }
        function renderModernRep(index, rep = {}) {
            setField(`modern-${index}-name`, rep.name || '…');
            setField(`modern-${index}-role`, rep.role || '');
            setField(`modern-${index}-desc`, rep.desc || '');
            const card = document.querySelector(`[data-modern-card="${index}"]`);
            const figure = document.querySelector(`[data-modern-art="${index}"]`);
            const img = document.querySelector(`[data-modern-art-img="${index}"]`);
            const src = rep.name ? getModernArt(rep.name) : '';
            const show = Boolean(src && card && figure && img);
            if (show) {
                img.src = src;
                img.alt = '';
                figure.hidden = false;
                figure.setAttribute('aria-hidden', 'true');
            } else if (figure) {
                figure.hidden = true;
                figure.setAttribute('aria-hidden', 'true');
                if (img) {
                    img.removeAttribute('src');
                    img.alt = '';
                }
            }
            if (card) card.classList.toggle('has-art', show);
        }
        const mobileLookupSheetMedia = window.matchMedia('(max-width: 768px)');
        let lastLookupTrigger = null;
        function openMobileLookupSheet(trigger = null) {
            if (!mobileLookupSheetMedia.matches) return;
            const result = document.getElementById('mbti-lookup-result');
            const backdrop = document.getElementById('lookup-sheet-backdrop');
            const closeButton = document.getElementById('lookup-sheet-close');
            if (!result || result.hidden) return;
            lastLookupTrigger = trigger || document.querySelector('#mbti-lookup .mbti-option[aria-pressed="true"]');
            result.setAttribute('aria-modal', 'true');
            result.classList.add('mobile-sheet-open');
            if (backdrop) backdrop.hidden = false;
            document.body.classList.add('lookup-sheet-active');
            window.requestAnimationFrame(() => {
                try { closeButton?.focus({ preventScroll: true }); } catch (error) { closeButton?.focus(); }
            });
        }
        function closeMobileLookupSheet({ restoreFocus = true } = {}) {
            const result = document.getElementById('mbti-lookup-result');
            const backdrop = document.getElementById('lookup-sheet-backdrop');
            if (!result) return;
            result.classList.remove('mobile-sheet-open');
            result.setAttribute('aria-modal', 'false');
            if (backdrop) backdrop.hidden = true;
            document.body.classList.remove('lookup-sheet-active');
            if (restoreFocus && lastLookupTrigger) {
                window.setTimeout(() => {
                    try { lastLookupTrigger.focus({ preventScroll: true }); } catch (error) { lastLookupTrigger.focus(); }
                }, prefersReducedMotion.matches ? 0 : 220);
            }
        }
        function renderProfileList(field, text) {
            const host = document.querySelector(`[data-field="${field}"]`);
            if (!host) return;
            host.innerHTML = '';
            String(text || '').split(/[；。]/).map(s => s.trim()).filter(Boolean).forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                host.appendChild(li);
            });
        }
        function parseProfileRelation(text) {
            const raw = String(text || '').trim();
            const match = raw.match(/^([EI][NS][TF][JP]\s+[^。]+)。(.*)$/);
            return match ? { name: match[1].trim(), desc: match[2].trim() } : { name: raw, desc: '' };
        }
        function renderProfileTags(text) {
            const host = document.querySelector('[data-field="profile-tags-rich"]');
            if (!host) return;
            host.innerHTML = '';
            String(text || '').split('、').map(s => s.trim()).filter(Boolean).forEach(tag => {
                const span = document.createElement('span');
                span.textContent = tag;
                host.appendChild(span);
            });
        }
        function renderProfileMeter(key, value) {
            const meter = document.querySelector(`[data-profile-meter="${key}"]`);
            const bar = meter?.querySelector('em');
            if (bar) bar.style.width = `${Math.max(0, Math.min(10, Number(value) || 0)) * 10}%`;
        }
        function renderProfileCharacterArt(character) {
            const img = document.getElementById('profile-character-img');
            if (!img) return;
            const src = getCharacterArt(character);
            if (src) {
                img.src = src;
                img.hidden = false;
            } else {
                img.removeAttribute('src');
                img.hidden = true;
            }
        }
        function getProfileShareUrl(type) {
            return `${PROFILE_SITE_URL}?type=${encodeURIComponent(type)}#mbti-lookup`;
        }
        function profileRoundRect(ctx, x, y, w, h, r) {
            const rr = Math.min(r, w / 2, h / 2);
            ctx.beginPath();
            ctx.moveTo(x + rr, y);
            ctx.arcTo(x + w, y, x + w, y + h, rr);
            ctx.arcTo(x + w, y + h, x, y + h, rr);
            ctx.arcTo(x, y + h, x, y, rr);
            ctx.arcTo(x, y, x + w, y, rr);
            ctx.closePath();
        }
        function profileWrapText(ctx, text, maxWidth) {
            const lines = [];
            let line = '';
            [...String(text || '')].forEach(ch => {
                const test = line + ch;
                if (line && ctx.measureText(test).width > maxWidth) {
                    lines.push(line);
                    line = ch;
                } else {
                    line = test;
                }
            });
            if (line) lines.push(line);
            return lines;
        }
        function loadProfileImage(src) {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = reject;
                img.src = src;
            });
        }
        function drawArcText(ctx, text, radius, centerAngle = -Math.PI / 2, extraSpacingPx = 4) {
            const chars = String(text || '').split('');
            if (!chars.length) return;
            const widths = chars.map(char => Math.max(ctx.measureText(char).width, 1));
            const totalArc = widths.reduce((sum, width) => sum + width, 0) + extraSpacingPx * Math.max(chars.length - 1, 0);
            let angle = centerAngle + (totalArc / radius) / 2;
            chars.forEach((char, index) => {
                const charAngle = widths[index] / radius;
                angle -= charAngle / 2;
                ctx.save();
                ctx.rotate(angle);
                ctx.translate(0, -radius);
                ctx.rotate(Math.PI / 2);
                ctx.fillText(char, 0, 0);
                ctx.restore();
                angle -= charAngle / 2 + (index < chars.length - 1 ? extraSpacingPx / radius : 0);
            });
        }
        function drawArcTextBottom(ctx, text, radius, centerAngle = Math.PI / 2, extraSpacingPx = 4) {
            const chars = String(text || '').split('').reverse();
            if (!chars.length) return;
            const widths = chars.map(char => Math.max(ctx.measureText(char).width, 1));
            const totalArc = widths.reduce((sum, width) => sum + width, 0) + extraSpacingPx * Math.max(chars.length - 1, 0);
            let angle = centerAngle + (totalArc / radius) / 2;
            chars.forEach((char, index) => {
                const charAngle = widths[index] / radius;
                angle -= charAngle / 2;
                ctx.save();
                ctx.rotate(angle);
                ctx.translate(0, -radius);
                ctx.rotate(-Math.PI / 2);
                ctx.fillText(char, 0, 0);
                ctx.restore();
                angle -= charAngle / 2 + (index < chars.length - 1 ? extraSpacingPx / radius : 0);
            });
        }
        function drawStampNick(ctx, radius, angle, length, lineWidth = 2) {
            ctx.save();
            ctx.rotate(angle);
            ctx.translate(0, -radius);
            ctx.strokeStyle = 'rgba(255,255,255,.42)';
            ctx.lineWidth = lineWidth;
            ctx.beginPath();
            ctx.moveTo(-length / 2, 0);
            ctx.lineTo(length / 2, 0);
            ctx.stroke();
            ctx.restore();
        }
        const PROFILE_STAMP_META = {
            SJ: { titleZh: '服事總務組', titleEn: 'SERVICE ADMIN' },
            NF: { titleZh: '陪伴關懷組', titleEn: 'CARE MINISTRY' },
            SP: { titleZh: '現場機動組', titleEn: 'RESPONSE CREW' },
            NT: { titleZh: '事工策劃組', titleEn: 'MINISTRY DESK' }
        };
        async function makeProfilePassportImage(type) {
            const profile = MBTI_PROFILE_MASTER[type];
            if (!profile) throw new Error('missing profile');
            const group = getTemperamentGroup(type);
            const palette = PROFILE_PALETTE[group] || PROFILE_PALETTE.NT;
            const canvas = document.createElement('canvas');
            canvas.width = 1080;
            canvas.height = 1920;
            const ctx = canvas.getContext('2d');
            const W = canvas.width, H = canvas.height;
            // 紙張與護照內頁
            ctx.fillStyle = '#D9D2C5';
            ctx.fillRect(0, 0, W, H);
            const paper = ctx.createLinearGradient(70, 70, 1010, 1850);
            paper.addColorStop(0, '#F6F1E7');
            paper.addColorStop(1, '#EAE2D4');
            ctx.fillStyle = paper;
            profileRoundRect(ctx, 52, 48, 976, 1824, 42);
            ctx.fill();
            ctx.strokeStyle = 'rgba(66,57,49,.32)';
            ctx.lineWidth = 3;
            profileRoundRect(ctx, 77, 73, 926, 1774, 30);
            ctx.stroke();
            // 護照底紋
            ctx.save();
            ctx.globalAlpha = .08;
            ctx.strokeStyle = palette.accent;
            ctx.lineWidth = 2;
            for (let y = 160; y < 1760; y += 74) {
                ctx.beginPath();
                for (let x = 100; x <= 980; x += 20) {
                    const yy = y + Math.sin((x + y) / 58) * 12;
                    if (x === 100) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
                }
                ctx.stroke();
            }
            ctx.restore();
            // Header
            ctx.fillStyle = '#2D2925';
            ctx.font = '800 28px sans-serif';
            ctx.fillText('教會小本本', 112, 132);
            ctx.textAlign = 'right';
            ctx.fillStyle = palette.deep;
            ctx.font = '800 18px sans-serif';
            ctx.fillText(`DOCUMENT TYPE｜文件類型  MBTI / ${type}`, 968, 132);
            ctx.textAlign = 'left';
            ctx.fillStyle = palette.deep;
            ctx.font = '900 43px sans-serif';
            ctx.fillText('BIBLE CHARACTER PASSPORT', 112, 205);
            ctx.fillStyle = '#6B6258';
            ctx.font = '700 24px sans-serif';
            ctx.fillText('聖經人物人格護照', 114, 244);
            ctx.fillStyle = palette.accent;
            ctx.fillRect(112, 275, 856, 7);
            // 左側人物照片區
            ctx.fillStyle = '#EEE8DC';
            profileRoundRect(ctx, 112, 330, 405, 670, 26);
            ctx.fill();
            ctx.strokeStyle = 'rgba(64,58,52,.18)';
            ctx.lineWidth = 2;
            profileRoundRect(ctx, 112, 330, 405, 670, 26);
            ctx.stroke();
            const art = getCharacterArt(profile.character);
            if (art) {
                try {
                    const im = await loadProfileImage(art);
                    const maxW = 355, maxH = 585;
                    const ratio = Math.min(maxW / im.width, maxH / im.height);
                    const w = im.width * ratio, h = im.height * ratio;
                    ctx.save();
                    ctx.shadowColor = 'rgba(42,34,29,.18)';
                    ctx.shadowBlur = 22;
                    ctx.shadowOffsetY = 12;
                    ctx.drawImage(im, 112 + (405 - w) / 2, 370 + (590 - h), w, h);
                    ctx.restore();
                } catch (e) {}
            }
            // 右側識別欄
            ctx.fillStyle = palette.deep;
            ctx.font = '900 88px sans-serif';
            ctx.fillText(type, 566, 435);
            ctx.fillStyle = '#2A2724';
            ctx.font = '900 58px sans-serif';
            ctx.fillText(profile.character, 566, 508);
            ctx.fillStyle = '#786F66';
            ctx.font = '750 19px sans-serif';
            ctx.fillText('PERSONALITY｜人格稱號', 566, 574);
            ctx.fillStyle = '#2D2925';
            ctx.font = '800 31px sans-serif';
            ctx.fillText(profile.title, 566, 616);
            ctx.fillStyle = '#786F66';
            ctx.font = '750 19px sans-serif';
            ctx.fillText('KEYWORDS｜關鍵特質', 566, 685);
            ctx.fillStyle = '#2D2925';
            ctx.font = '700 27px sans-serif';
            const tags = String(profile.tags || '').split('、');
            tags.slice(0, 3).forEach((tag, i) => ctx.fillText(tag, 566, 728 + i * 48));
            ctx.fillStyle = '#786F66';
            ctx.font = '750 19px sans-serif';
            ctx.fillText('BOOK｜推薦卷書', 566, 892);
            ctx.fillStyle = palette.deep;
            ctx.font = '850 31px sans-serif';
            ctx.fillText(profile.book, 566, 936);
            // Stamp｜簡化的仿真護照入境章＋教會職人章
            const stampMeta = PROFILE_STAMP_META[group] || PROFILE_STAMP_META.NT;
            ctx.save();
            ctx.translate(872, 985);
            ctx.scale(.90, .90);
            ctx.rotate(-0.095);
            ctx.globalAlpha = .82;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            // 外圈：保留輕微偏位與缺墨，模擬實體橡皮章
            ctx.strokeStyle = palette.accent;
            ctx.lineWidth = 6.5;
            ctx.beginPath();
            ctx.arc(0, 0, 113, 0, Math.PI * 2);
            ctx.stroke();
            ctx.save();
            ctx.translate(1.7, -1.3);
            ctx.globalAlpha = .25;
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.arc(0, 0, 108, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
            // 內圈留出中央職人章空間
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(0, 0, 88, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = palette.deep;
            // 第一圈直接排文字：沿最外圈的內徑，不再留空白
            ctx.font = '800 10.2px sans-serif';
            drawArcText(ctx, 'BIBLE CHARACTER PASSPORT', 101, -Math.PI / 2, 4.8);
            // 下半圈只留品牌與 MBTI 型別，簡化入境章資訊，並旋轉 180 度呈現
            ctx.font = '800 9.4px sans-serif';
            drawArcTextBottom(ctx, `教會小本本 · ${type}`, 101, Math.PI / 2, 4.0);
            // 中央只保留教會職人名稱與英文，不再放額外狀態資訊
            ctx.font = '900 28px sans-serif';
            ctx.fillText(stampMeta.titleZh, 0, -8);
            ctx.font = '800 13px sans-serif';
            ctx.fillText(stampMeta.titleEn, 0, 18);
            ctx.font = '850 11.5px monospace';
            ctx.fillText(`${group} · ${type}`, 0, 39);
            // 少量缺墨與雜點，保留真實蓋章感但不搶畫面
            drawStampNick(ctx, 112, -2.66, 15, 3.0);
            drawStampNick(ctx, 112, -1.02, 10, 2.3);
            drawStampNick(ctx, 88, 0.62, 9, 1.8);
            drawStampNick(ctx, 112, 2.34, 13, 2.6);
            ctx.fillStyle = palette.accent;
            ctx.globalAlpha = .30;
            [
                [-78,-37,1.8],[-88,14,1.4],[76,-44,1.6],[86,22,1.35],[56,78,1.2]
            ].forEach(([x,y,r]) => {
                ctx.beginPath();
                ctx.arc(x,y,r,0,Math.PI*2);
                ctx.fill();
            });
            ctx.textBaseline = 'alphabetic';
            ctx.restore();
            ctx.textAlign = 'left';
            // Profile
            // MBTI 人格特質
            ctx.fillStyle = '#786F66';
            ctx.font = '750 22px sans-serif';
            ctx.fillText('MBTI TRAITS｜人格特質', 112, 1090);
            const strengthParts = String(profile.strengths || '')
                .split(/[；。]/)
                .map(s => s.trim())
                .filter(Boolean);
            const traitText = `${type} ${profile.title}給人的印象是${profile.tags}。${strengthParts.slice(0, 2).join('，')}。`;
            ctx.fillStyle = '#2D2925';
            ctx.font = '700 29px sans-serif';
            let py = 1143;
            for (const line of profileWrapText(ctx, traitText, 790).slice(0, 5)) {
                ctx.fillText(line, 112, py);
                py += 43;
            }
            // 聖經人物簡介
            ctx.fillStyle = '#786F66';
            ctx.font = '750 21px sans-serif';
            ctx.fillText('CHARACTER NOTE｜人物簡介', 112, 1338);
            ctx.fillStyle = '#4F4943';
            ctx.font = '650 25px sans-serif';
            let cy = 1380;
            for (const line of profileWrapText(ctx, profile.intro, 790).slice(0, 3)) {
                ctx.fillText(line, 112, cy);
                cy += 37;
            }
            // 資料列
            ctx.fillStyle = 'rgba(255,255,255,.44)';
            profileRoundRect(ctx, 112, 1510, 856, 184, 22);
            ctx.fill();
            const cells = [
                ['FAITH｜信仰狂熱', profile.faith],
                ['EQ｜情緒理解', profile.eq],
                ['SOLITUDE｜孤獨指數', profile.lonely]
            ];
            cells.forEach((cell, i) => {
                const x = 150 + i * 270;
                ctx.fillStyle = '#756C62';
                ctx.font = '750 16px sans-serif';
                ctx.fillText(cell[0], x, 1565);
                ctx.fillStyle = palette.deep;
                ctx.font = '900 48px sans-serif';
                ctx.fillText(`${cell[1]}/10`, x, 1624);
            });
            // Footer
            ctx.fillStyle = palette.accent;
            ctx.fillRect(112, 1730, 856, 5);
            ctx.fillStyle = '#2D2925';
            ctx.font = '800 24px sans-serif';
            ctx.fillText('ISSUED BY｜發行單位  教會小本本', 112, 1788);
            ctx.fillStyle = '#746B62';
            ctx.font = '650 21px sans-serif';
            ctx.fillText('gbookchurch.github.io/MBTI/', 112, 1832);
            ctx.textAlign = 'right';
            ctx.font = '700 18px monospace';
            ctx.fillText(`BIBLE<CHARACTER<${type}<<<<<<<<`, 968, 1832);
            ctx.textAlign = 'left';
            return await new Promise(resolve => canvas.toBlob(resolve, 'image/png', .95));
        }
        async function shareProfilePassport(type) {
            const profile = MBTI_PROFILE_MASTER[type];
            if (!profile) return;
            const status = document.getElementById('profile-share-status');
            const url = getProfileShareUrl(type);
            try {
                const blob = await makeProfilePassportImage(type);
                const file = new File([blob], `教會小本本_${type}_${profile.character}_人物護照.png`, {type:'image/png'});
                const text = `教會小本本｜${type} ${profile.character} 人物護照\n${url}`;
                if (navigator.canShare && navigator.canShare({files:[file]})) {
                    await navigator.share({title:`${type}｜${profile.character} 人物護照`, text, files:[file]});
                    if (status) status.textContent = '分享選單已開啟。';
                    return;
                }
                const a = document.createElement('a');
                const objectUrl = URL.createObjectURL(blob);
                a.href = objectUrl;
                a.download = file.name;
                a.click();
                window.setTimeout(() => URL.revokeObjectURL(objectUrl), 2500);
                if (status) status.textContent = '人物護照做好了。';
            } catch (error) {
                try {
                    if (navigator.share) {
                        await navigator.share({title:`${type}｜${profile.character} 人物護照`, text:`教會小本本｜${type} ${profile.character} 人物護照`, url});
                        if (status) status.textContent = '分享選單已開啟。';
                    } else {
                        throw error;
                    }
                } catch (_) {
                    if (status) status.textContent = '這個瀏覽器沒辦法直接分享，請改用「複製結果連結」。';
                }
            }
        }
        function renderMbtiResult(type, options = {}) {
            const entry = mbtiData[type];
            const master = MBTI_PROFILE_MASTER[type];
            if (!entry?.lay || !entry?.pastor || !master) return false;
            document.querySelectorAll('.mbti-option').forEach((button) => {
                button.setAttribute('aria-pressed', button.dataset.type === type ? 'true' : 'false');
            });
            const profile = MBTI_PROFILE_EXTRAS[type] || { reps: [] };
            const result = document.getElementById('mbti-lookup-result');
            const group = getTemperamentGroup(type);
            setField('type', type);
            setField('profile-title', master.title || '…');
            setField('profile-character', master.character || '…');
            setField('profile-intro', master.intro || '…');
            setField('profile-book', master.book || '…');
            setField('profile-book-inline', master.book || '…');
            setField('profile-faith', `${master.faith}/10`);
            setField('profile-eq', `${master.eq}/10`);
            setField('profile-lonely', `${master.lonely}/10`);
            setField('lay-character', entry.lay.character || '…');
            setField('pastor-character', entry.pastor.character || '…');
            setField('lay-percent', Number(entry.lay.percent).toFixed(1));
            setField('pastor-percent', Number(entry.pastor.percent).toFixed(1));
            setField('rarity-stars', getRarityStars(entry.lay.percent));
            renderLookupTemperament(type);
            renderProfileTags(master.tags);
            renderProfileList('profile-strengths', master.strengths);
            renderProfileList('profile-weaknesses', master.weaknesses);
            renderProfileCharacterArt(master.character);
            const friend = parseProfileRelation(master.friend);
            const rival = parseProfileRelation(master.rival);
            setField('profile-friend-name', friend.name || '…');
            setField('profile-friend-desc', friend.desc || '');
            setField('profile-rival-name', rival.name || '…');
            setField('profile-rival-desc', rival.desc || '');
            renderProfileMeter('faith', master.faith);
            renderProfileMeter('eq', master.eq);
            renderProfileMeter('lonely', master.lonely);
            [0, 1].forEach((index) => {
                const rep = profile.reps?.[index] || {};
                renderModernRep(index + 1, rep);
            });
            if (result) {
                result.dataset.currentType = type;
                result.dataset.profileGroup = group;
                result.hidden = false;
                result.classList.remove('is-entering');
                void result.offsetWidth;
                result.classList.add('is-entering');
            }
            animateResultNumbers(entry);
            const announcer = document.getElementById('mbti-result-announcer');
            if (announcer) {
                announcer.textContent = `${type} 的聖經人物是${master.character}，檔案已經打開。`;
            }
            if (options.updateUrl !== false) updateUrlType(type);
            document.title = `${type}｜教會 MBTI 圖鑑`;
            // 手機不再跳出底部抽屜，直接留在頁面閱讀；點選後只把結果帶到視線附近。
            if (mobileLookupSheetMedia.matches && options.scrollResult !== false) {
                window.requestAnimationFrame(() => {
                    result?.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
                });
            }
            return true;
        }
        function initMbtiLookup() {
            document.querySelectorAll('.mbti-option').forEach((button) => {
                button.addEventListener('click', () => renderMbtiResult(button.dataset.type, { trigger: button }));
            });
            document.getElementById('profile-passport-share')?.addEventListener('click', () => {
                const type = document.getElementById('mbti-lookup-result')?.dataset.currentType;
                if (type) shareProfilePassport(type);
            });
            document.getElementById('profile-copy-link')?.addEventListener('click', async () => {
                const type = document.getElementById('mbti-lookup-result')?.dataset.currentType;
                if (!type) return;
                const status = document.getElementById('profile-share-status');
                const url = getProfileShareUrl(type);
                try {
                    await navigator.clipboard.writeText(url);
                    if (status) status.textContent = '連結複製好了。';
                } catch (error) {
                    if (status) status.textContent = url;
                }
            });
            document.getElementById('profile-see-others')?.addEventListener('click', () => {
                document.querySelector('#mbti-lookup .mbti-picker')?.scrollIntoView({
                    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
                    block: 'center'
                });
            });
            document.getElementById('profile-mobile-switch')?.addEventListener('click', () => {
                document.querySelector('#mbti-lookup .mbti-entry-counter')?.scrollIntoView({
                    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
                    block: 'start'
                });
            });
            document.getElementById('lookup-sheet-close')?.addEventListener('click', () => closeMobileLookupSheet());
            document.getElementById('lookup-sheet-backdrop')?.addEventListener('click', () => closeMobileLookupSheet());
            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && document.getElementById('mbti-lookup-result')?.classList.contains('mobile-sheet-open')) {
                    closeMobileLookupSheet();
                }
            });
            mobileLookupSheetMedia.addEventListener?.('change', (event) => {
                if (!event.matches) closeMobileLookupSheet({ restoreFocus: false });
            });
            const rawType=new URLSearchParams(window.location.search).get('type');
            const initialType=rawType ? rawType.trim().toUpperCase() : '';
            if (MBTI_TYPES.includes(initialType) && renderMbtiResult(initialType,{updateUrl:false})) {
                // V99：保留網址帶入的 MBTI 結果，但進站先停在首頁，不自動往下捲。
            } else {
                document.title=BASE_TITLE;
            }
        }
        function initTemperamentCharacterLookup() {
            document.querySelectorAll('#temperament-section [data-lookup-type]').forEach((button) => {
                button.addEventListener('click', () => {
                    const type = (button.dataset.lookupType || '').toUpperCase();
                    if (!MBTI_TYPES.includes(type)) return;
                    renderMbtiResult(type);
                    const targetButton = document.querySelector(`#mbti-lookup .mbti-option[data-type="${type}"]`);
                    const lookupSection = document.getElementById('mbti-lookup');
                    const behavior = prefersReducedMotion.matches ? 'auto' : 'smooth';
                    if (lookupSection) {
                        lookupSection.scrollIntoView({ behavior, block: 'start' });
                    }
                    window.setTimeout(() => {
                        if (targetButton) {
                            try { targetButton.focus({ preventScroll: true }); } catch (error) { targetButton.focus(); }
                        }
                    }, prefersReducedMotion.matches ? 0 : 320);
                });
            });
        }
        function initInteractiveRankCards() {
            document.querySelectorAll('.mbti-card, .pastor-rank-card').forEach((card) => {
                card.setAttribute('role','button');
                card.setAttribute('tabindex','0');
                card.setAttribute('aria-expanded', card.classList.contains('expanded') ? 'true' : 'false');
                const toggle=() => {
                    card.classList.toggle('expanded');
                    card.setAttribute('aria-expanded',card.classList.contains('expanded')?'true':'false');
                };
                card.addEventListener('click',(event) => { if (!event.target.closest('a')) toggle(); });
                card.addEventListener('keydown',(event) => {
                    if (event.key==='Enter' || event.key===' ') { event.preventDefault(); toggle(); }
                });
            });
        }
        // v314：首頁與資料說明顯示「完成填答」人數；16 型、四軸、四大氣質群由最新有效分型卡片計算。
        const RESPONSE_TOTALS = { lay: 30272, pastor: 1993, all: 32265 };
        function initHero() {
            const totals=RESPONSE_TOTALS;
            const heroTotal=document.getElementById('hero-total');
            const layTotal=document.getElementById('hero-lay-total');
            const pastorTotal=document.getElementById('hero-pastor-total');
            animateNumber(heroTotal,totals.all,{duration:1200,formatter:(v)=>Math.round(v).toLocaleString('zh-TW')});
            if (layTotal) layTotal.textContent=totals.lay.toLocaleString('zh-TW');
            if (pastorTotal) pastorTotal.textContent=totals.pastor.toLocaleString('zh-TW');
            document.querySelectorAll('[data-total]').forEach((node) => {
                const key=node.dataset.total;
                if (totals[key] != null) node.textContent=totals[key].toLocaleString('zh-TW');
            });
            const button=document.getElementById('hero-start-button');
            if (button) button.addEventListener('click',(event) => {
                event.preventDefault();
                document.getElementById('discovery-section')?.scrollIntoView({behavior:prefersReducedMotion.matches?'auto':'smooth',block:'start'});
            });
        }
        function initMethodPanel() {
            const button=document.getElementById('method-toggle');
            const panel=document.getElementById('method-panel');
            if (!button || !panel) return;
            button.addEventListener('click',() => {
                const open=button.getAttribute('aria-expanded')==='true';
                button.setAttribute('aria-expanded',String(!open));
                panel.hidden=open;
            });
        }
        function initLayListToggle() {
            const button=document.getElementById('lay-list-toggle');
            const shell=document.getElementById('lay-extra-shell');
            if (!button || !shell) return;
            let closeTimer=0;
            const openList=() => {
                clearTimeout(closeTimer);
                shell.hidden=false;
                shell.style.maxHeight='0px';
                requestAnimationFrame(() => {
                    shell.classList.add('is-open');
                    shell.style.maxHeight=prefersReducedMotion.matches ? 'none' : `${shell.scrollHeight}px`;
                });
                button.setAttribute('aria-expanded','true');
                button.textContent='收起排行榜';
                if (!prefersReducedMotion.matches) {
                    window.setTimeout(() => { if (button.getAttribute('aria-expanded')==='true') shell.style.maxHeight='none'; },360);
                }
            };
            const closeList=() => {
                clearTimeout(closeTimer);
                button.setAttribute('aria-expanded','false');
                button.textContent='＋ 看完整 16 型平信徒排行榜';
                if (prefersReducedMotion.matches) {
                    shell.hidden=true;
                    shell.classList.remove('is-open');
                    shell.style.maxHeight='0px';
                    return;
                }
                shell.style.maxHeight=`${shell.scrollHeight}px`;
                requestAnimationFrame(() => {
                    shell.classList.remove('is-open');
                    shell.style.maxHeight='0px';
                });
                closeTimer=window.setTimeout(() => {
                    if (button.getAttribute('aria-expanded')==='false') shell.hidden=true;
                },360);
            };
            button.addEventListener('click',() => button.getAttribute('aria-expanded')==='true' ? closeList() : openList());
        }
        function initPastorListToggle() {
            const button=document.getElementById('pastor-list-toggle');
            const shell=document.getElementById('pastor-extra-shell');
            if (!button || !shell) return;
            let closeTimer=0;
            const openList=() => {
                clearTimeout(closeTimer);
                shell.hidden=false;
                shell.style.maxHeight='0px';
                requestAnimationFrame(() => {
                    shell.classList.add('is-open');
                    shell.style.maxHeight=prefersReducedMotion.matches ? 'none' : `${shell.scrollHeight}px`;
                });
                button.setAttribute('aria-expanded','true');
                button.textContent='收起排行榜';
                if (!prefersReducedMotion.matches) {
                    window.setTimeout(() => { if (button.getAttribute('aria-expanded')==='true') shell.style.maxHeight='none'; },360);
                }
            };
            const closeList=() => {
                clearTimeout(closeTimer);
                button.setAttribute('aria-expanded','false');
                button.textContent='＋ 看完整 16 型牧者排行榜';
                if (prefersReducedMotion.matches) { shell.hidden=true; shell.classList.remove('is-open'); shell.style.maxHeight='0px'; return; }
                shell.style.maxHeight=`${shell.scrollHeight}px`;
                requestAnimationFrame(() => { shell.classList.remove('is-open'); shell.style.maxHeight='0px'; });
                closeTimer=window.setTimeout(() => { if (button.getAttribute('aria-expanded')==='false') shell.hidden=true; },360);
            };
            button.addEventListener('click',() => button.getAttribute('aria-expanded')==='true' ? closeList() : openList());
        }
        function renderDimensions() {
            const lay=calculateDimensions('lay');
            const pastor=calculateDimensions('pastor');
            const pairs={EI:['E','I'],SN:['S','N'],TF:['T','F'],JP:['J','P']};
            Object.entries(pairs).forEach(([key,[first,second]]) => {
                const container=document.querySelector(`[data-dimension-bars="${key}"]`);
                if (!container) return;
                container.innerHTML='';
                [['平信徒',lay],['牧者',pastor]].forEach(([label,values]) => {
                    const row=document.createElement('div'); row.className='dimension-row';
                    row.innerHTML=`<div class="dimension-row-label">${label}</div><div class="dimension-bar-wrap"><div class="dimension-bar" role="img" aria-label="${label}：${first} ${values[first].toFixed(1)}%，${second} ${values[second].toFixed(1)}%"><div class="dimension-segment first" style="width:${values[first].toFixed(1)}%"></div><div class="dimension-segment second" style="width:${values[second].toFixed(1)}%"></div></div><div class="dimension-values"><span>${first} ${values[first].toFixed(1)}%</span><span>${second} ${values[second].toFixed(1)}%</span></div></div>`;
                    container.appendChild(row);
                });
            });
            return {lay,pastor};
        }
        function renderMyths(dimensions) {
            const {lay,pastor}=dimensions;
            const values={
                'pastor-i':pastor.I.toFixed(1),
                'lay-s':lay.S.toFixed(1),
                'pastor-s':pastor.S.toFixed(1),
                'pastor-p':pastor.P.toFixed(1),
                'pastor-j':pastor.J.toFixed(1),
                'lay-top':`${Object.entries(getDataset('lay')).sort((a,b)=>a[1].rank-b[1].rank)[0][0]}｜${Object.entries(getDataset('lay')).sort((a,b)=>a[1].rank-b[1].rank)[0][1].character}`,
                'pastor-top':`${Object.entries(getDataset('pastor')).sort((a,b)=>a[1].rank-b[1].rank)[0][0]}｜${Object.entries(getDataset('pastor')).sort((a,b)=>a[1].rank-b[1].rank)[0][1].character}`
            };
            document.querySelectorAll('[data-myth]').forEach((node) => { if (values[node.dataset.myth]!=null) node.textContent=values[node.dataset.myth]; });
        }
        function renderTemperaments() {
            const lay = calculateTemperaments('lay');
            const layData = getDataset('lay');
            const layTotal = Object.values(layData).reduce((sum, item) => sum + item.count, 0);
            document.querySelectorAll('[data-temperament-total]').forEach((node) => {
                node.textContent = layTotal.toLocaleString('zh-TW');
            });
            // v311：100 人縮影用最大餘數法分配，四群合計固定 100 人，且與畫面顯示的一位小數比例一致（依目前一位小數比例以最大餘數法分配）。
            const layPeople = (() => {
                const entries = Object.entries(lay).map(([group, percent]) => [group, Math.round(percent * 10) / 10]);
                const base = Object.fromEntries(entries.map(([group, p]) => [group, Math.floor(p)]));
                let remain = 100 - Object.values(base).reduce((sum, n) => sum + n, 0);
                entries.slice().sort((a, b) => (b[1] - Math.floor(b[1])) - (a[1] - Math.floor(a[1])))
                    .forEach(([group]) => { if (remain > 0) { base[group] += 1; remain -= 1; } });
                return base;
            })();
            Object.entries(lay).forEach(([group, percent]) => {
                document.querySelectorAll(`[data-temperament-summary-people="${group}"]`).forEach((node) => {
                    node.textContent = layPeople[group];
                });
                document.querySelectorAll(`[data-temperament-summary-percent="${group}"]`).forEach((node) => {
                    node.textContent = percent.toFixed(1);
                });
            });
            document.querySelectorAll('[data-temperament]').forEach((box) => {
                const group = box.dataset.temperament;
                const percent = lay[group];
                const layNode = box.querySelector('[data-share="lay"]');
                const layPeopleNode = box.querySelector('[data-share-people="lay"]');
                const ratioNode = box.querySelector('[data-share-ratio="lay"]');
                if (layNode) layNode.textContent = percent.toFixed(1);
                if (layPeopleNode) layPeopleNode.textContent = layPeople[group];
                if (ratioNode && percent > 0) {
                    const denominator = Math.max(2, Math.round(100 / percent));
                    ratioNode.textContent = `大約每 ${denominator} 人就有 1 位`;
                }
            });
        }
        function renderEnfj() {
            const entry=mbtiData.ENFJ;
            if (!entry) return;
            animateNumber(document.getElementById('enfj-stat1'),entry.lay.percent,{formatter:(v)=>v.toFixed(1)});
            animateNumber(document.getElementById('enfj-stat2'),entry.pastor.percent,{formatter:(v)=>v.toFixed(1)});
        }
        decorateRankingCards();
        decorateMysteryCharacter();
        initInteractiveRankCards();
        initHero();
        initMethodPanel();
        initLayListToggle();
        initPastorListToggle();
        const dimensions=renderDimensions();
        renderMyths(dimensions);
        renderTemperaments();
        renderEnfj();
        initMbtiLookup();
        initTemperamentCharacterLookup();

/* v152-nav-performance-js */
(() => {
  const back = document.getElementById('back-to-top');
  if (back) {
    let ticking = false;
    const update = () => {
      const threshold = Math.max(window.innerHeight, 600);
      back.classList.toggle('is-visible', window.scrollY > threshold);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
    back.addEventListener('click', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }
  // Embedded images are heavy; defer non-critical decoding/loading where supported.
  document.querySelectorAll('img').forEach((img) => {
    if (!img.closest('.hero') && img.getAttribute('src')) {
      img.loading = 'lazy';
      img.decoding = 'async';
    }
  });
})();

/* v222-enfj-core-finding-drawer-script */
(function(){
  function initEnfjMysteryDrawer(){
    const button=document.getElementById('enfj-mystery-toggle');
    const drawer=document.getElementById('enfj-mystery');
    const card=document.getElementById('enfj-core-finding');
    if(!button||!drawer||!card) return;
    const action=button.querySelector('.discovery-mystery-action');
    const setOpen=(open)=>{
      button.setAttribute('aria-expanded',open?'true':'false');
      drawer.hidden=!open;
      card.classList.toggle('is-open',open);
      if(action) action.textContent=open?'收起':'展開看一下';
    };
    setOpen(false);
    button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
    drawer.addEventListener('keydown',(event)=>{
      if(event.key==='Escape'){
        setOpen(false);
        button.focus({preventScroll:true});
      }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initEnfjMysteryDrawer,{once:true});
  else initEnfjMysteryDrawer();
})();

/* v223-chapter-deeplink-share-script */
(function(){
  const chapters=[
    {slug:'overview', target:'top', title:'教會 MBTI 大調查', share:false},
    {slug:'core-findings', target:'discovery-section', title:'核心發現'},
    {slug:'mbti-profile', target:'mbti-lookup', title:'關於我的小檔案'},
    {slug:'ranking', target:'ranking-compare', title:'16 型排行榜'},
    {slug:'lay-ranking', target:'lay-ranking', title:'平信徒 16 型全排行'},
    {slug:'pastor-ranking', target:'pastor-ranking', title:'牧者 16 型全排行'},
    {slug:'faith-stats', target:'question-stats-section', title:'信仰答題統計'},
    {slug:'theater', target:'temperament-section', title:'人物小劇場'},
    {slug:'song', target:'song-dedication-section', title:'為聖經人物點一首歌'},
    {slug:'final', target:'final-cta', title:'再測一次', share:false}
  ];
  const legacyAliases={
    'discovery-section':'core-findings',
    'mbti-lookup':'mbti-profile',
    'ranking-compare':'ranking',
    'question-stats-section':'faith-stats',
    'song-dedication-section':'song',
    'temperament-section':'theater',
    'final-cta':'final'
  };
  function buildUrl(slug){
    const url=new URL(window.location.href);
    url.hash=slug;
    return url.toString();
  }
  let toastTimer=null;
  function showToast(message){
    let toast=document.querySelector('.chapter-share-toast');
    if(!toast){
      toast=document.createElement('div');
      toast.className='chapter-share-toast';
      toast.setAttribute('role','status');
      toast.setAttribute('aria-live','polite');
      document.body.appendChild(toast);
    }
    toast.textContent=message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove('is-visible'),1800);
  }
  async function copyText(text){
    try{
      if(navigator.clipboard && window.isSecureContext){
        await navigator.clipboard.writeText(text);
        return true;
      }
    }catch(e){}
    try{
      const ta=document.createElement('textarea');
      ta.value=text;
      ta.setAttribute('readonly','');
      ta.style.position='fixed';
      ta.style.opacity='0';
      document.body.appendChild(ta);
      ta.select();
      const ok=document.execCommand('copy');
      ta.remove();
      return !!ok;
    }catch(e){ return false; }
  }
  async function shareChapter(slug,title,button){
    const url=buildUrl(slug);
    const shareTitle=`教會 MBTI 大調查｜${title}`;
    try{
      if(navigator.share && location.protocol!=='file:'){
        await navigator.share({title:shareTitle,url});
        return;
      }
    }catch(e){
      if(e && e.name==='AbortError') return;
    }
    const copied=await copyText(url);
    if(copied){
      if(button){
        const old=button.textContent;
        button.classList.add('is-copied');
        button.textContent='網址複製好了 ✓';
        setTimeout(()=>{
          button.classList.remove('is-copied');
          button.textContent=old;
        },1600);
      }
      showToast('網址複製好了');
    }else{
      window.prompt('複製這段網址：',url);
    }
  }
  function addShareButton(chapter){
    const section=document.getElementById(chapter.target);
    if(!section || section.querySelector(':scope > .chapter-share-btn[data-chapter-slug="'+chapter.slug+'"]')) return;
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='chapter-share-btn is-section-share';
    btn.dataset.chapterSlug=chapter.slug;
    btn.setAttribute('aria-label',`分享「${chapter.title}」章節`);
    btn.textContent='分享這一段 ↗';
    btn.addEventListener('click',()=>shareChapter(chapter.slug,chapter.title,btn));
    const heading=section.querySelector(':scope > .section-title, :scope > h2, h2.section-title, .final-hub-heading h2');
    if(heading) heading.insertAdjacentElement('beforebegin',btn);
    else section.prepend(btn);
  }
  function addEnfjShareButton(){
    const head=document.querySelector('#enfj-mystery .drawer-case-head');
    if(!head || head.querySelector('.enfj-case-share-btn')) return;
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='chapter-share-btn enfj-case-share-btn';
    btn.textContent='分享這個懸案 ↗';
    btn.setAttribute('aria-label','分享 ENFJ 教會數據懸案');
    btn.addEventListener('click',()=>shareChapter('enfj-case','ENFJ 教會數據懸案',btn));
    head.appendChild(btn);
  }
  function setEnfjOpen(open){
    const button=document.getElementById('enfj-mystery-toggle');
    const drawer=document.getElementById('enfj-mystery');
    const card=document.getElementById('enfj-core-finding');
    if(!button||!drawer||!card) return;
    button.setAttribute('aria-expanded',open?'true':'false');
    drawer.hidden=!open;
    card.classList.toggle('is-open',open);
    const action=button.querySelector('.discovery-mystery-action');
    if(action) action.textContent=open?'收起':'展開看一下';
  }
  function resolveHash(){
    let hash=decodeURIComponent(location.hash.replace(/^#/,''));
    if(!hash) return;
    if(hash==='enfj-case'){
      setEnfjOpen(true);
      const target=document.getElementById('enfj-core-finding');
      if(target) requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'auto'}));
      return;
    }
    if(legacyAliases[hash]) hash=legacyAliases[hash];
    const chapter=chapters.find(item=>item.slug===hash);
    const target=chapter ? document.getElementById(chapter.target) : document.getElementById(hash);
    if(target) requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'auto'}));
  }
  function init(){
    chapters.filter(chapter=>chapter.share!==false).forEach(addShareButton);
    addEnfjShareButton();
    setTimeout(resolveHash,30);
    window.addEventListener('hashchange',()=>setTimeout(resolveHash,0));
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();

/* v228-profile-contribution-and-conclusion-script */
(function(){
  const contributions={
    ESTP:'大家還在評估時，你多半已經去試了。做過一次，哪些可行、哪些不行，馬上就清楚。',
    ISTP:'現場出狀況時，你會先看問題出在哪，然後動手修。有你在，會議可以少開一點。',
    ESFP:'新人不知道要跟誰講話、氣氛有點僵的時候，你一過去就好多了。',
    ISFP:'大家忙著趕流程時，你會注意到有人不太舒服，也會提醒大家慢一點。',
    ESTJ:'事情卡住、沒人知道該誰做的時候，你會把工作分好，讓點子真的做得出來。',
    ISTJ:'大家忙著想新方向時，你還記得上次答應了什麼。熱情退了之後，事情多半是你做完的。',
    ESFJ:'事情多、人也多的時候，你兩邊都顧得到。活動辦完了，也沒有人餓肚子。',
    ISFJ:'你記得大家的名字，也記得誰上週說家裡有事。比較安靜的人，有你在會自在很多。',
    ENTJ:'方向不清楚、決定一直拖的時候，你會把問題講明白，然後說：「那就這樣做。」',
    INTJ:'大家在處理今天的問題時，你會問：「這個做法半年後還撐得住嗎？」',
    ENTP:'大家太快達成共識時，你會丟一個不同的想法，讓「以前都這樣」重新被討論一次。',
    INTP:'大家很快就接受一個答案時，你會多問一句「為什麼」，讓大家有時間想清楚。',
    ENFJ:'大家各做各的時候，你很會把人找回來，讓原本只是旁觀的人也想一起做。',
    INFJ:'看起來都沒事的時候，你會發現有人怪怪的，也會去想這樣下去以後會怎樣。',
    ENFP:'大家只剩下跑流程時，你會問：「我們還可以怎麼玩？」氣氛就不一樣了。',
    INFP:'大家在比效率時，你會問這件事到底值不值得做。聽起來有點掃興，但真的需要有人問。'
  };
  function renderContribution(){
    const result=document.getElementById('mbti-lookup-result');
    const host=document.querySelector('[data-field="profile-contribution"]');
    if(!result||!host) return;
    const type=result.dataset.currentType;
    if(type&&contributions[type]) host.textContent=contributions[type];
  }
  const result=document.getElementById('mbti-lookup-result');
  if(result){
    new MutationObserver(renderContribution).observe(result,{attributes:true,attributeFilter:['data-current-type']});
    renderContribution();
  }
})();

/* v257-interactive-drawer-script */
(function(){
  const configs={
    'mbti-lookup':{
      open:'收起我的小檔案',
      closed:'展開'
    },
    'ranking-compare':{
      open:'收起排行榜',
      closed:'展開'
    },
    'question-stats-section':{
      open:'收起答題統計',
      closed:'展開'
    },
    'church-team':{
      open:'收起組隊',
      closed:'展開'
    },
    'temperament-section':{
      open:'收起小劇場',
      closed:'展開'
    },
    'song-dedication-section':{
      open:'收起人格點歌',
      closed:'展開'
    }
  };
  function setDrawer(id,open,{scroll=false}={}){
    const section=document.getElementById(id);
    const button=document.querySelector(`[data-drawer-toggle="${id}"]`);
    if(!section || !button) return;
    section.classList.toggle('is-collapsed',!open);
    button.setAttribute('aria-expanded',open?'true':'false');
    const cfg=configs[id];
    button.innerHTML=`${open?cfg.open:cfg.closed} <b aria-hidden="true">${open?'↑':'↓'}</b>`;
    if(open && scroll){
      requestAnimationFrame(()=>{
        section.scrollIntoView({behavior:'smooth',block:'start'});
      });
    }
  }
  document.querySelectorAll('[data-drawer-toggle]').forEach(button=>{
    const id=button.dataset.drawerToggle;
    button.addEventListener('click',()=>{
      const section=document.getElementById(id);
      if(!section) return;
      const open=section.classList.contains('is-collapsed');
      setDrawer(id,open,{scroll:open});
    });
  });
  function openFromHash(){
    const hash=location.hash.replace('#','');
    if(hash==='mbti-profile' || hash==='mbti-lookup'){
      setDrawer('mbti-lookup',true);
    }
    if(hash==='ranking' || hash==='ranking-compare' || hash==='lay-ranking' || hash==='pastor-ranking'){
      setDrawer('ranking-compare',true);
    }
    if(hash==='faith-stats' || hash==='question-stats-section'){
      setDrawer('question-stats-section',true);
    }
    if(hash==='church-team'){
      setDrawer('church-team',true);
    }
    if(hash==='theater' || hash==='temperament-section'){
      setDrawer('temperament-section',true);
    }
    if(hash==='song' || hash==='song-dedication-section'){
      setDrawer('song-dedication-section',true);
    }
  }
  openFromHash();
  window.addEventListener('hashchange',openFromHash);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(!a) return;
    const hash=(a.getAttribute('href')||'').replace('#','');
    if(hash==='mbti-profile' || hash==='mbti-lookup') setDrawer('mbti-lookup',true);
    if(hash==='ranking' || hash==='ranking-compare' || hash==='lay-ranking' || hash==='pastor-ranking') setDrawer('ranking-compare',true);
    if(hash==='faith-stats' || hash==='question-stats-section') setDrawer('question-stats-section',true);
    if(hash==='church-team') setDrawer('church-team',true);
    if(hash==='theater' || hash==='temperament-section') setDrawer('temperament-section',true);
    if(hash==='song' || hash==='song-dedication-section') setDrawer('song-dedication-section',true);
  },true);
})();

/* v279-mobile-whole-row-drawer-script */
(function(){
  const mq=window.matchMedia('(max-width:760px)');
  document.querySelectorAll('.interactive-drawer').forEach(section=>{
    section.addEventListener('click',function(e){
      if(!mq.matches || !section.classList.contains('is-collapsed')) return;
      if(e.target.closest('.interactive-drawer-toggle')) return;
      if(e.target.closest('a, input, select, textarea, label')) return;
      const btn=section.querySelector('.interactive-drawer-toggle');
      if(btn){
        e.preventDefault();
        btn.click();
      }
    });
  });
})();

/* v280-collapse-controls-at-section-end */
(function(){
  const drawers=[...document.querySelectorAll('.interactive-drawer')];
  drawers.forEach(section=>{
    const entry=section.querySelector(':scope > .interactive-drawer-entry') ||
                section.querySelector('.interactive-drawer-entry');
    if(!entry) return;
    const marker=document.createComment('drawer-entry-home');
    entry.parentNode.insertBefore(marker,entry);
    function sync(){
      const open=!section.classList.contains('is-collapsed');
      if(open){
        if(section.lastElementChild!==entry){
          section.appendChild(entry);
        }
      }else{
        if(marker.parentNode && marker.nextSibling!==entry){
          marker.parentNode.insertBefore(entry,marker.nextSibling);
        }
      }
    }
    sync();
    new MutationObserver(sync).observe(section,{
      attributes:true,
      attributeFilter:['class']
    });
  });
})();

/* v283-final-share-cleanup-script */
(function(){
  function cleanFinalShare(){
    document.querySelectorAll('#final-cta .chapter-share-btn.is-section-share').forEach(el=>el.remove());
  }
  cleanFinalShare();
  const target=document.getElementById('final-cta');
  if(target){
    new MutationObserver(cleanFinalShare).observe(target,{childList:true,subtree:true});
  }
})();

/* v304-idle-hint */
document.documentElement.classList.add('js-ready');
if('requestIdleCallback' in window){
  requestIdleCallback(function(){
    document.documentElement.classList.add('idle-ready');
  },{timeout:1200});
}else{
  setTimeout(function(){
    document.documentElement.classList.add('idle-ready');
  },250);
}

/* v308-character-image-loading-fix */
(function(){
  function isCharacterImage(img){
    if(!img || img.tagName !== 'IMG') return false;
    var src = img.getAttribute('src') || '';
    return src.indexOf('assets/characters/') !== -1 ||
      img.id === 'profile-character-img' ||
      img.id === 'temperament-theater-art' ||
      img.id === 'pastor-advisor-img' ||
      img.id === 'song-character-img' ||
      img.id === 'mystery-abraham-lay' ||
      img.id === 'mystery-abraham-pastor' ||
      img.hasAttribute('data-modern-art-img') ||
      img.hasAttribute('data-role-art-img') ||
      img.closest('.mbti-passport-ghost') ||
      img.closest('.rank-character-thumb');
  }

  function activate(img){
    if(!isCharacterImage(img)) return;
    img.loading = 'eager';
    img.decoding = 'async';
    img.fetchPriority = 'auto';
    img.style.contentVisibility = 'visible';
  }

  function scan(root){
    if(root && root.tagName === 'IMG') activate(root);
    if(root && root.querySelectorAll){
      root.querySelectorAll('img').forEach(activate);
    }
  }

  scan(document);

  new MutationObserver(function(records){
    records.forEach(function(record){
      if(record.type === 'attributes' && record.target.tagName === 'IMG'){
        activate(record.target);
      }
      record.addedNodes.forEach(function(node){
        if(node.nodeType === 1) scan(node);
      });
    });
  }).observe(document.documentElement,{
    subtree:true,
    childList:true,
    attributes:true,
    attributeFilter:['src']
  });
})();
