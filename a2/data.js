/* ================= بيانات المستوى التاني A2/B1 =================
   كل درس: حوار + قوالب جمل عن فارس + جُمل كاملة + تمرين
   أنواع الأسئلة: mcq (اختيار) · write (كتابة) · build (رتّب الكلمات)
=================================================================== */
const LESSONS = [
  {
    id: "site",
    title: "في موقع البناء",
    sub: "كلام المشرف والزمايل في الشغل",
    dialogue: [
      {s:"المشرف", en:"Good morning, Ahmed. Are you ready for today?", ar:"صباح الخير يا أحمد. جاهز لليوم؟"},
      {s:"فارس", b:1, en:"Good morning, sir. Yes, I'm ready.", ar:"صباح الخير يا باشمهندس. أيوه، جاهز."},
      {s:"المشرف", en:"Take the tools to the third floor, please.", ar:"خُد العدة للدور التالت لو سمحت."},
      {s:"فارس", b:1, en:"OK. Do we have enough cement?", ar:"تمام. عندنا أسمنت كفاية؟"},
      {s:"المشرف", en:"No, we need more. Ask the store man.", ar:"لأ، محتاجين أكتر. اطلب من أمين المخزن."},
      {s:"فارس", b:1, en:"I'll ask him now. And how many workers are here today?", ar:"هطلب منه دلوقتي. وكام عامل موجود النهاردة؟"},
      {s:"المشرف", en:"Twelve. Two of them are late.", ar:"اتناشر. اتنين منهم اتأخروا."},
      {s:"المشرف", en:"Be careful with the machine. It's dangerous.", ar:"خد بالك من الماكينة. هي خطيرة."},
      {s:"فارس", b:1, en:"Don't worry. I always wear gloves and a helmet.", ar:"متقلقش. أنا دايمًا لابس جوانتي وخوذة."},
      {s:"المشرف", en:"Good. We finish at seven, and we have a break at noon.", ar:"كده تمام. بنخلص الساعة سبعة، وعندنا بريك الضهر."}
    ],
    templates: [
      {pat:"I work at a construction company.", slot:"a construction company", alts:["a factory","an office","a shop"], ar:"بشتغل في شركة مقاولات.", pron:"آي ويرك آت أ كُنستَرَكشِن كَمبَني"},
      {pat:"I work from seven to seven.", slot:"from seven to seven", alts:["from eight to five","from nine to six"], ar:"بشتغل من سبعة لسبعة.", pron:"آي ويرك فرُم سِڤِن تو سِڤِن"},
      {pat:"I do the paperwork and attendance.", slot:"the paperwork and attendance", alts:["the cleaning","the tools"], ar:"بعمل الورق والحضور.", pron:"آي دو ذا بيپَرويرك آند أتيندَنس"},
      {pat:"I'm an assistant steel carpenter.", slot:"an assistant steel carpenter", alts:["a technician","a supervisor"], ar:"أنا مساعد نجار مسلح.", pron:"آيم آن أسِستِنت ستيل كارپِنتَر"}
    ],
    phrases: [
      {en:"Hand me the hammer, please.", ar:"ناولني الشاكوش لو سمحت.", pron:"هاند مي ذا هامَر بليز", note:"«Hand me» = ناولني. تنفع مع أي حاجة: hand me the keys / the paper."},
      {en:"Be careful, the floor is wet.", ar:"خد بالك، الأرض مبلولة.", pron:"بي كيرفُل، ذا فلور إز وِت", note:"أول كلمة في أي تحذير في الورشة."},
      {en:"It's not ready yet.", ar:"لسه مش جاهز.", pron:"إتس نوت ريدي يت", note:"«yet» في الآخر معناها «لسه» في النفي."},
      {en:"I'll finish it in ten minutes.", ar:"هخلصه في عشر دقايق.", pron:"آيل فينِش إت إن تِن مِنِتس", note:"I'll = I will، للخطط القريبة."},
      {en:"We need more cement.", ar:"محتاجين أسمنت أكتر.", pron:"وي نيد مور سِمِنت", note:"مفردات الموقع: cement أسمنت، steel حديد، bricks طوب، sand رمل."},
      {en:"Where is the safety helmet?", ar:"فين خوذة الأمان؟", pron:"وير إز ذا سيفتي هِلمِت", note:"safety = أمان. safety boots جزمة أمان."},
      {en:"Can you help me with this?", ar:"تقدر تساعدني في ده؟", pron:"كان يو هيلپ مي وِذ ذِس", note:"أسهل طريقة تطلب مساعدة من غير لف ودوران."},
      {en:"The machine is not working.", ar:"الماكينة مش شغالة.", pron:"ذا مَشين إز نوت ويركينج", note:"not working = مش شغالة. تنفع للماكينة والنت والموبايل."}
    ],
    vocab: [
      {en:"cement", ar:"أسمنت", pron:"سِمِنت"},
      {en:"steel", ar:"حديد", pron:"ستيل"},
      {en:"bricks", ar:"طوب", pron:"برِكس"},
      {en:"hammer", ar:"شاكوش", pron:"هامَر"},
      {en:"helmet", ar:"خوذة", pron:"هِلمِت"},
      {en:"gloves", ar:"جوانتي", pron:"جلاڤز"},
      {en:"machine", ar:"ماكينة", pron:"مَشين"},
      {en:"floor", ar:"دور / أرضية", pron:"فلور"},
      {en:"dangerous", ar:"خطير", pron:"دينجَرَس"},
      {en:"tools", ar:"عِدّة", pron:"تولز"}
    ],
    quiz: [
      {type:"mcq", q:"يعني إيه «Hand me the hammer, please»؟", sub:"اختار المعنى الصح", options:["ناولني الشاكوش لو سمحت","الشاكوش مش موجود","خُد الشاكوش معاك"], answer:0},
      {type:"mcq", q:"المشرف قال «Be careful, the floor is wet». ترد بإيه؟", sub:"اختار الرد الطبيعي", options:["Thanks, I'll watch my step.","Yes, I'm hungry.","No, thank you."], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"It's … ready yet. (لسه مش جاهز)", prompt:"لسه مش جاهز.", accept:["it's not ready yet","it is not ready yet"]},
      {type:"mcq", q:"«We need more cement» معناها إيه؟", sub:"اختار الترجمة الصح", options:["محتاجين أسمنت أكتر","الأسمنت وحش","الأسمنت في المخزن"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"The machine is not … . (الماكينة مش شغالة)", prompt:"الماكينة مش شغالة.", accept:["the machine is not working","the machine isn't working"]},
      {type:"build", prompt:"بشتغل في شركة مقاولات.", answer:"I work at a construction company."},
      {type:"build", prompt:"الماكينة مش شغالة.", answer:"The machine is not working."}
    ]
  },
  {
    id: "interview",
    title: "مقابلة شغل IT",
    sub: "أول ٦ جُمل بتتقال في أي مقابلة",
    dialogue: [
      {s:"المدير", en:"Good morning. Please, sit down.", ar:"صباح الخير. اتفضل اقعد."},
      {s:"فارس", b:1, en:"Thank you. Nice to meet you.", ar:"شكراً. تشرفنا."},
      {s:"المدير", en:"Tell me about yourself.", ar:"احكيلي عن نفسك."},
      {s:"فارس", b:1, en:"I studied information systems. I'm good with computers and I learn fast.", ar:"أنا درست نظم معلومات. أنا شاطر في الكمبيوتر وبتعلم بسرعة."},
      {s:"المدير", en:"What do you do now?", ar:"بتشتغل إيه دلوقتي؟"},
      {s:"فارس", b:1, en:"I work in a construction company, but I want to work in IT support.", ar:"بشتغل في شركة مقاولات، بس عايز أشتغل في دعم فني IT."},
      {s:"المدير", en:"Why do you want this job?", ar:"ليه عايز الشغلانة دي؟"},
      {s:"فارس", b:1, en:"Because I like computers, and I want a job with a future.", ar:"لأني بحب الكمبيوتر، وعايز شغل فيه مستقبل."},
      {s:"المدير", en:"Can you start next week?", ar:"تقدر تبدأ الأسبوع الجاي؟"},
      {s:"فارس", b:1, en:"Yes, I can start on Sunday.", ar:"أيوه، أقدر أبدأ يوم الحد."},
      {s:"المدير", en:"Do you have any questions for me?", ar:"عندك أي أسئلة ليّا؟"},
      {s:"فارس", b:1, en:"Yes. What are the working hours?", ar:"أيوه. مواعيد الشغل إيه؟"}
    ],
    templates: [
      {pat:"My name is Fares Mohamed.", slot:"Fares Mohamed", alts:["Ahmed Ali"], ar:"اسمي فارس محمد.", pron:"ماي نيم إز فارس مُحَمَّد"},
      {pat:"I studied information systems.", slot:"information systems", alts:["accounting","computers"], ar:"درست نظم معلومات.", pron:"آي ستَدِد إنفَرْمِيشِن سِستِمز"},
      {pat:"I live in Alexandria.", slot:"Alexandria", alts:["El Mansoura","Cairo"], ar:"أنا ساكن في إسكندرية.", pron:"آي لِڤ إن إسكندرية"},
      {pat:"I'm looking for a job in IT support.", slot:"IT support", alts:["a hotel","a bank"], ar:"بدور على شغل في الدعم الفني.", pron:"آيم لوكينج فور أ جوب إن آي تي سَبورت"}
    ],
    phrases: [
      {en:"Tell me about yourself.", ar:"احكيلي عن نفسك.", pron:"تِل مي أَباوت يورسِلف", note:"سؤال مضمون في كل مقابلة. جوابه ٣ جُمل: دراستك، شغلك، وإنت عايز إيه."},
      {en:"I'm good with computers.", ar:"أنا شاطر في الكمبيوتر.", pron:"آيم جود وِذ كَمبيوتَرز", note:"good with + حاجة = شاطر فيها. good at + skill = شاطر في مهارة."},
      {en:"I learn fast.", ar:"بتعلم بسرعة.", pron:"آي ليرن فاست", note:"أقصر جملة تكسب بيها أي مقابلة."},
      {en:"I have two years of experience.", ar:"عندي سنتين خبرة.", pron:"آي هاف تو ييرز أوف إكسپيريِنس", note:"experience مالها جمع. متقولش experiences."},
      {en:"I can start next week.", ar:"أقدر أبدأ الأسبوع الجاي.", pron:"آي كان ستارت نِكست ويك", note:"can = أقدر. من غير to."},
      {en:"What are the working hours?", ar:"مواعيد الشغل إيه؟", pron:"وَت آر ذا ويركينج آوَرس", note:"hours هنا معناها مواعيد مش «ساعات»."},
      {en:"Could you repeat the question, please?", ar:"ممكن تعيد السؤال لو سمحت؟", pron:"كُد يو رِيپيت ذا كوِستشِن بليز", note:"أحسن من إنك تسكت. لو مفهمتش، اسأل."},
      {en:"Thank you for your time.", ar:"شكراً على وقتك.", pron:"ثانك يو فور يور تايم", note:"تقفل بيها المقابلة وإنت واقف."}
    ],
    vocab: [
      {en:"experience", ar:"خبرة", pron:"إكسپيريِنس"},
      {en:"information systems", ar:"نظم معلومات", pron:"إنفَرْمِيشِن سِستِمز"},
      {en:"support", ar:"دعم", pron:"سَبورت"},
      {en:"company", ar:"شركة", pron:"كَمبَني"},
      {en:"manager", ar:"مدير", pron:"مَنِجَر"},
      {en:"meeting", ar:"اجتماع", pron:"ميتينج"},
      {en:"salary", ar:"مرتّب", pron:"سَلَري"},
      {en:"future", ar:"مستقبل", pron:"فيوتشَر"},
      {en:"skill", ar:"مهارة", pron:"سكيل"},
      {en:"interview", ar:"مقابلة", pron:"إنتَرڤيو"}
    ],
    quiz: [
      {type:"mcq", q:"«Tell me about yourself» معناها إيه في المقابلة؟", sub:"اختار المعنى الصح", options:["احكيلي عن نفسك","قولي اسمك وبس","إنت ساكن فين؟"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"I … fast. (بتعلم بسرعة)", prompt:"بتعلم بسرعة.", accept:["i learn fast","i learn quickly"]},
      {type:"mcq", q:"«Can you start next week?» ترد بإيه؟", sub:"اختار الرد الصح", options:["Yes, I can start on Sunday.","Yes, I like next week.","No, I am next week."], answer:0},
      {type:"mcq", q:"عايز تسأل عن مواعيد الشغل، تقول إيه؟", sub:"اختار السؤال الصح", options:["What are the working hours?","How much is the work?","Where is the work?"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"I have two years of … . (عندي سنتين خبرة)", prompt:"عندي سنتين خبرة.", accept:["i have two years of experience","i have 2 years of experience","i have two years' experience"]},
      {type:"build", prompt:"اسمي فارس محمد.", answer:"My name is Fares Mohamed."},
      {type:"build", prompt:"أنا ساكن في إسكندرية.", answer:"I live in Alexandria."}
    ]
  },
  {
    id: "transport",
    title: "مواصلات",
    sub: "أتوبيس ومترو، وتسأل عن الطريق",
    dialogue: [
      {s:"فارس", b:1, en:"Excuse me, which bus goes to the metro station?", ar:"لو سمحت، أنهي أتوبيس بيروح محطة المترو؟"},
      {s:"الراجل", en:"Number twelve, but it's late today.", ar:"رقم اتناشر، بس متأخر النهاردة."},
      {s:"فارس", b:1, en:"How much is the ticket?", ar:"التذكرة بكام؟"},
      {s:"الراجل", en:"Seven pounds.", ar:"سبعة جنيه."},
      {s:"فارس", b:1, en:"And how long does it take to Maamoura?", ar:"وبياخد وقت قد إيه للمعمورة؟"},
      {s:"الراجل", en:"About twenty minutes.", ar:"حوالي عشرين دقيقة."},
      {s:"فارس", b:1, en:"Where do I get off?", ar:"أنزل فين؟"},
      {s:"الراجل", en:"Get off after the bridge. I'll tell you.", ar:"انزل بعد الكوبري. أنا هقولك."},
      {s:"فارس", b:1, en:"Thank you very much.", ar:"شكراً جزيلاً."}
    ],
    templates: [
      {pat:"I go to work by bus.", slot:"by bus", alts:["by metro","by car","on foot"], ar:"بروح الشغل بالأتوبيس.", pron:"آي جو تو ويرك باي بَس"},
      {pat:"It takes about twenty minutes.", slot:"twenty minutes", alts:["half an hour","ten minutes"], ar:"بياخد حوالي عشرين دقيقة.", pron:"إت تيكس أَباوت تْوِنتي مِنِتس"},
      {pat:"My work is far from home.", slot:"far", alts:["near","not far"], ar:"شغلي بعيد عن البيت.", pron:"ماي ويرك إز فار فرُم هوم"},
      {pat:"I get off at the bridge.", slot:"at the bridge", alts:["at the station","after the hospital"], ar:"بنزل عند الكوبري.", pron:"آي جِت أوف آت ذا برِج"}
    ],
    phrases: [
      {en:"How do I get to the station?", ar:"أوصل للمحطة إزاي؟", pron:"هاو دو آي جِت تو ذا ستِيشِن", note:"أهم سؤال في أي مكان جديد. بدّلها: the hospital / the market."},
      {en:"Which bus goes to Maamoura?", ar:"أنهي أتوبيس بيروح المعمورة؟", pron:"وِتش بَس جوز تو معمورة", note:"which = أنهي (لما تختار من كام حاجة)."},
      {en:"How much is the ticket?", ar:"التذكرة بكام؟", pron:"هاو مَتش إز ذا تِكِت", note:"How much للسعر، How many للعدد."},
      {en:"How long does it take?", ar:"بياخد وقت قد إيه؟", pron:"هاو لونج دَز إت تيك", note:"How long = قد إيه في الوقت، مش في الطول."},
      {en:"Where do I get off?", ar:"أنزل فين؟", pron:"وير دو آي جِت أوف", note:"get off للأتوبيس والمترو، get out للعربية."},
      {en:"I'm lost. Can you help me?", ar:"أنا تايه، ممكن تساعدني؟", pron:"آيم لوست، كان يو هيلپ مي", note:"جملة تنقذك في أي مدينة."},
      {en:"Is it far from here?", ar:"بعيد من هنا؟", pron:"إز إت فار فرُم هير", note:"الرد: No, it's five minutes on foot."},
      {en:"Stop here, please.", ar:"قف هنا لو سمحت.", pron:"ستوپ هير بليز", note:"للتاكسي والتوك توك."}
    ],
    vocab: [
      {en:"ticket", ar:"تذكرة", pron:"تِكِت"},
      {en:"station", ar:"محطة", pron:"ستِيشِن"},
      {en:"metro", ar:"مترو", pron:"مِترو"},
      {en:"bus", ar:"أتوبيس", pron:"بَس"},
      {en:"bridge", ar:"كوبري", pron:"برِج"},
      {en:"far", ar:"بعيد", pron:"فار"},
      {en:"near", ar:"قريب", pron:"نير"},
      {en:"minutes", ar:"دقايق", pron:"مِنِتس"},
      {en:"driver", ar:"سواق", pron:"درايڤَر"},
      {en:"traffic", ar:"زحمة", pron:"ترافِك"}
    ],
    quiz: [
      {type:"mcq", q:"«How long does it take?» معناها إيه؟", sub:"اختار المعنى الصح", options:["بياخد وقت قد إيه؟","بكام؟","بيروح فين؟"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"Where do I get … ? (أنزل فين؟)", prompt:"أنزل فين؟", accept:["where do i get off"]},
      {type:"mcq", q:"عايز تعرف سعر التذكرة، تسأل إزاي؟", sub:"اختار السؤال الصح", options:["How much is the ticket?","How many is the ticket?","How long is the ticket?"], answer:0},
      {type:"mcq", q:"«Is it far from here?» معناها إيه؟", sub:"اختار الترجمة الصح", options:["بعيد من هنا؟","قريب من هنا؟","هنا فين؟"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"I'm … , can you help me? (أنا تايه، ممكن تساعدني؟)", prompt:"أنا تايه، ممكن تساعدني؟", accept:["i'm lost can you help me","i am lost can you help me"]},
      {type:"build", prompt:"بروح الشغل بالأتوبيس.", answer:"I go to work by bus."},
      {type:"build", prompt:"أنزل فين؟", answer:"Where do I get off?"}
    ]
  },
  {
    id: "cafe",
    title: "كافيه ومطعم",
    sub: "تطلب أكل وتدفع من غير ما تتلخبط",
    dialogue: [
      {s:"الويتر", en:"Good evening. How many people?", ar:"مساء الخير. كام فرد؟"},
      {s:"فارس", b:1, en:"A table for one, please.", ar:"طرابيزة لفرد واحد لو سمحت."},
      {s:"الويتر", en:"This way, sir. Here is the menu.", ar:"اتفضل من هنا. ده المنيو."},
      {s:"فارس", b:1, en:"Thank you. What do you recommend?", ar:"شكراً. تنصحني بإيه؟"},
      {s:"الويتر", en:"The grilled chicken is very good today.", ar:"الفراخ المشوية حلوة جداً النهاردة."},
      {s:"فارس", b:1, en:"OK. One grilled chicken and a Pepsi, please.", ar:"تمام. فرخة مشوية وبيبسي لو سمحت."},
      {s:"الويتر", en:"For here or takeaway?", ar:"هنا ولا تيك أواي؟"},
      {s:"فارس", b:1, en:"For here, please. And without salad.", ar:"هنا لو سمحت. ومن غير سلطة."},
      {s:"فارس", b:1, en:"The bill, please. Can I pay by card?", ar:"الحساب لو سمحت. أقدر أدفع بالكارت؟"},
      {s:"الويتر", en:"Of course. It was delicious, right?", ar:"طبعاً. كان لذيذ، صح؟"},
      {s:"فارس", b:1, en:"Yes, it was delicious. Thank you.", ar:"أيوه، كان لذيذ. شكراً."}
    ],
    templates: [
      {pat:"I'd like a cup of tea, please.", slot:"a cup of tea", alts:["a chicken sandwich","a bottle of water"], ar:"عايز كوباية شاي لو سمحت.", pron:"آيد لايك أ كَپ أوف تي بليز"},
      {pat:"Can I have the menu, please?", slot:"the menu", alts:["the bill","some water"], ar:"ممكن المنيو لو سمحت.", pron:"كان آي هاف ذا مِنيو بليز"},
      {pat:"I don't eat much sugar.", slot:"much sugar", alts:["meat","bread"], ar:"مش باكل سكر كتير.", pron:"آي دونت إيت مَتش شوجَر"},
      {pat:"I'll pay by card.", slot:"by card", alts:["in cash"], ar:"هدفع بالكارت.", pron:"آيل باي باي كارد"}
    ],
    phrases: [
      {en:"A table for two, please.", ar:"طرابيزة لاتنين لو سمحت.", pron:"أ تيبِل فور تو بليز", note:"for + العدد. for four لأربعة أفراد."},
      {en:"Can I see the menu?", ar:"ممكن أشوف المنيو؟", pron:"كان آي سي ذا مِنيو", note:"أدب الطلب: Can I… / Could I…"},
      {en:"What do you recommend?", ar:"تنصحني بإيه؟", pron:"وَت دو يو رِكُمِند", note:"تخلي الويتر يختار لك، وبتبان محترم."},
      {en:"I'd like a cup of tea, please.", ar:"عايز كوباية شاي لو سمحت.", pron:"آيد لايك أ كَپ أوف تي بليز", note:"I'd like أرقى من I want. استخدمها دايمًا."},
      {en:"Without sugar, please.", ar:"من غير سكر لو سمحت.", pron:"وِذآوت شوجَر بليز", note:"without = من غير. without ice من غير تلج."},
      {en:"For here or takeaway?", ar:"هنا ولا تيك أواي؟", pron:"فور هير أو تيك أواي", note:"ده سؤال الويتر. ردّك: For here / Takeaway."},
      {en:"The bill, please.", ar:"الحساب لو سمحت.", pron:"ذا بِل بليز", note:"في أمريكا بيقولوا the check."},
      {en:"Can I pay by card?", ar:"أقدر أدفع بالكارت؟", pron:"كان آي بي باي كارد", note:"by card / in cash."},
      {en:"It was delicious, thank you.", ar:"كان لذيذ، شكراً.", pron:"إت واز دِليشِس، ثانك يو", note:"delicious للأكل. tasty أخف منها."}
    ],
    vocab: [
      {en:"menu", ar:"منيو", pron:"مِنيو"},
      {en:"bill", ar:"حساب", pron:"بِل"},
      {en:"chicken", ar:"فراخ", pron:"تشِكِن"},
      {en:"grilled", ar:"مشوي", pron:"جريلْد"},
      {en:"salad", ar:"سلطة", pron:"سالَد"},
      {en:"water", ar:"مياه", pron:"ووتَر"},
      {en:"sugar", ar:"سكر", pron:"شوجَر"},
      {en:"delicious", ar:"لذيذ", pron:"دِليشِس"},
      {en:"order", ar:"طلب", pron:"أوردر"},
      {en:"waiter", ar:"ويتر", pron:"ويتر"}
    ],
    quiz: [
      {type:"mcq", q:"عايز الحساب، تقول إيه؟", sub:"اختار الجملة الصح", options:["The bill, please.","The menu, please.","The table, please."], answer:0},
      {type:"mcq", q:"«What do you recommend?» معناها إيه؟", sub:"اختار المعنى الصح", options:["تنصحني بإيه؟","عايز تاكل إيه؟","بتشتغل فين؟"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"I'd like a cup of tea, please. (عايز كوباية شاي لو سمحت)", prompt:"عايز كوباية شاي لو سمحت.", accept:["i'd like a cup of tea please","i would like a cup of tea please","a cup of tea please","i want a cup of tea please"]},
      {type:"mcq", q:"الويتر سأل «For here or takeaway?» وإنت عايز تاكل في المكان. ترد بإيه؟", sub:"اختار الرد الصح", options:["For here, please.","Takeaway, please.","The bill, please."], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"… sugar, please. (من غير سكر لو سمحت)", prompt:"من غير سكر لو سمحت.", accept:["without sugar please","no sugar please"]},
      {type:"build", prompt:"عايز كوباية شاي لو سمحت.", answer:"I'd like a cup of tea, please."},
      {type:"build", prompt:"الحساب لو سمحت.", answer:"The bill, please."}
    ]
  },
  {
    id: "phone",
    title: "مكالمة تليفون",
    sub: "تكلّم وتسمع وتاخد رسالة",
    dialogue: [
      {s:"فارس", b:1, en:"Hello, this is Fares from Orascom. Can I speak to Mr. Khaled?", ar:"ألو، أنا فارس من أوراسكوم. ممكن أكلم أستاذ خالد؟"},
      {s:"السكرتيرة", en:"Hold on a second, please.", ar:"استنى لحظة لو سمحت."},
      {s:"السكرتيرة", en:"Sorry, he's in a meeting. Can I take a message?", ar:"آسفة، هو في اجتماع. أجيبله رسالة؟"},
      {s:"فارس", b:1, en:"Yes, please tell him I called about the report.", ar:"أيوه، قوليله إني اتصلت بخصوص التقرير."},
      {s:"السكرتيرة", en:"Can you repeat that, please? The line is bad.", ar:"ممكن تعيد تاني لو سمحت؟ الخط وحش."},
      {s:"فارس", b:1, en:"Sure. My name is Fares, and I'm calling about the report.", ar:"أكيد. اسمي فارس، وبتصل بخصوص التقرير."},
      {s:"السكرتيرة", en:"OK, I'll tell him. Thanks for calling.", ar:"تمام، هقوله. شكراً على اتصالك."},
      {s:"فارس", b:1, en:"Thank you. Have a good day.", ar:"شكراً. يوم سعيد."}
    ],
    templates: [
      {pat:"Hello, this is Fares speaking.", slot:"Fares", alts:["Ahmed","Mr. Mohamed"], ar:"ألو، أنا فارس.", pron:"هَلّو، ذِس إز فارس سپيكينج"},
      {pat:"I'm calling about the report.", slot:"the report", alts:["the interview","the attendance sheet"], ar:"بتصل بخصوص التقرير.", pron:"آيم كولينج أَباوت ذا رِيپورت"},
      {pat:"Can I speak to Mr. Khaled, please?", slot:"Mr. Khaled", alts:["the manager","the engineer"], ar:"ممكن أكلم أستاذ خالد؟", pron:"كان آي سپيك تو مستر خالد بليز"},
      {pat:"I'll call you back in ten minutes.", slot:"in ten minutes", alts:["after work","tomorrow morning"], ar:"هرجع أكلمك بعد عشر دقايق.", pron:"آيل كول يو باك إن تِن مِنِتس"}
    ],
    phrases: [
      {en:"Hello, this is Fares speaking.", ar:"ألو، أنا فارس.", pron:"هَلّو، ذِس إز فارس سپيكينج", note:"في التليفون بنقول this is، مش I am."},
      {en:"Can I speak to Mr. Khaled, please?", ar:"ممكن أكلم أستاذ خالد؟", pron:"كان آي سپيك تو مستر خالد بليز", note:"Mr. للراجل، Mrs. للمتزوجة، Ms. لأي ست."},
      {en:"Hold on a second, please.", ar:"استنى لحظة لو سمحت.", pron:"هولد أون أ سِكِند بليز", note:"نفس معنى wait a moment."},
      {en:"Can you repeat that, please?", ar:"ممكن تعيد تاني لو سمحت؟", pron:"كان يو رِيپيت ذَت بليز", note:"لو الخط وحش، الجملة دي أهم من أي كلمة."},
      {en:"Sorry, I can't hear you.", ar:"آسف، مش سامعك.", pron:"سوري، آي كانت هير يو", note:"hear = يسمع، listen = يستمع بانتباه."},
      {en:"Can I take a message?", ar:"أجيبله رسالة؟", pron:"كان آي تيك أ مِسِج", note:"take a message = ياخد رسالة لحد."},
      {en:"I'll call you back.", ar:"هرجع أكلمك.", pron:"آيل كول يو باك", note:"call back = يعيد الاتصال."},
      {en:"Sorry, wrong number.", ar:"آسف، الرقم غلط.", pron:"سوري، رونج نَمبَر", note:"لما حد يغلط في الرقم."}
    ],
    vocab: [
      {en:"message", ar:"رسالة", pron:"مِسِج"},
      {en:"meeting", ar:"اجتماع", pron:"ميتينج"},
      {en:"report", ar:"تقرير", pron:"رِيپورت"},
      {en:"line", ar:"خط التليفون", pron:"لاين"},
      {en:"call", ar:"مكالمة / يتصل", pron:"كول"},
      {en:"number", ar:"رقم", pron:"نَمبَر"},
      {en:"secretary", ar:"سكرتيرة", pron:"سِكرِتري"},
      {en:"manager", ar:"مدير", pron:"مَنِجَر"},
      {en:"phone", ar:"تليفون", pron:"فون"},
      {en:"repeat", ar:"يعيد", pron:"رِيپيت"}
    ],
    quiz: [
      {type:"mcq", q:"«Can I speak to Mr. Khaled?» معناها إيه؟", sub:"اختار المعنى الصح", options:["ممكن أكلم أستاذ خالد؟","مين خالد؟","خالد بيتكلم مع مين؟"], answer:0},
      {type:"mcq", q:"مش سامع اللي بيقولوه في التليفون، تقول إيه؟", sub:"اختار الجملة الصح", options:["Sorry, I can't hear you.","Sorry, I can't see you.","Sorry, I'm late."], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"I'll … you back. (هرجع أكلمك)", prompt:"هرجع أكلمك.", accept:["i'll call you back","i will call you back"]},
      {type:"mcq", q:"«Hold on a second, please» معناها إيه؟", sub:"اختار المعنى الصح", options:["استنى لحظة لو سمحت","اقفل السكة لو سمحت","كلمني بعدين"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"Can you … that, please? (ممكن تعيد تاني لو سمحت؟)", prompt:"ممكن تعيد تاني لو سمحت؟", accept:["can you repeat that please","could you repeat that please","can you say that again please"]},
      {type:"build", prompt:"ألو، أنا فارس.", answer:"Hello, this is Fares speaking."},
      {type:"build", prompt:"هرجع أكلمك.", answer:"I'll call you back."}
    ]
  },
  {
    id: "workmsg",
    title: "رسايل شغل وكلام الزمايل",
    sub: "إيميل قصير وchat مع زميل",
    dialogue: [
      {s:"الزميل", en:"Hi Fares, did you finish the attendance sheet?", ar:"أهلاً فارس، خلصت شيت الحضور؟"},
      {s:"فارس", b:1, en:"Not yet. I'll send it before five.", ar:"لسه. هبعته قبل خمسة."},
      {s:"الزميل", en:"Thanks. Could you also check the numbers?", ar:"شكراً. ممكن كمان تراجع الأرقام؟"},
      {s:"فارس", b:1, en:"Sure. Should I send it to your email?", ar:"أكيد. أبعته على إيميلك؟"},
      {s:"الزميل", en:"Yes, please. And tell me if you need help.", ar:"أيوه لو سمحت. وقولي لو محتاج مساعدة."},
      {s:"فارس", b:1, en:"Thanks a lot. I'm working on it now.", ar:"شكراً جزيلاً. بشتغل عليه دلوقتي."},
      {s:"الزميل", en:"Sorry, one more thing. How was your weekend?", ar:"آسف، حاجة كمان. الويك إند كان عامل إيه؟"},
      {s:"فارس", b:1, en:"It was good, thanks. I stayed with my family.", ar:"كان حلو، شكراً. قعدت مع عيلتي."}
    ],
    templates: [
      {pat:"I'll send the attendance sheet today.", slot:"the attendance sheet", alts:["the report","the photos"], ar:"هبعت شيت الحضور النهاردة.", pron:"آيل سِند ذا أتيندَنس شيت تُدي"},
      {pat:"I'm working on it now.", slot:"on it", alts:["on the report","on the sheet"], ar:"بشتغل عليه دلوقتي.", pron:"آيم ويركينج أون إت ناو"},
      {pat:"Could you check the numbers, please?", slot:"the numbers", alts:["this file","the dates"], ar:"ممكن تراجع الأرقام لو سمحت؟", pron:"كُد يو تشيك ذا نَمبَرز بليز"},
      {pat:"Sorry, I'm late with the report.", slot:"the report", alts:["the email","the sheet"], ar:"آسف إني اتأخرت في التقرير.", pron:"سوري، آيم ليت وِذ ذا رِيپورت"}
    ],
    phrases: [
      {en:"I'll send it today.", ar:"هبعته النهاردة.", pron:"آيل سِند إت تُدي", note:"أقصر جملة تقفل بيها أي طلب شغل."},
      {en:"Could you check this, please?", ar:"ممكن تراجع ده لو سمحت؟", pron:"كُد يو تشيك ذِس بليز", note:"Could you أأدب من Can you."},
      {en:"I'm working on it now.", ar:"بشتغل عليه دلوقتي.", pron:"آيم ويركينج أون إت ناو", note:"working on = شغال على حاجة."},
      {en:"Sorry for the delay.", ar:"آسف على التأخير.", pron:"سوري فور ذا دِيلي", note:"في الإيميل: Sorry for the late reply."},
      {en:"Thanks for your help.", ar:"شكراً على مساعدتك.", pron:"ثانكس فور يور هيلپ", note:"أول خطوة في أي علاقة شغل كويسة."},
      {en:"How was your weekend?", ar:"الويك إند كان عامل إيه؟", pron:"هاو واز يور ويك إند", note:"small talk قبل أي شغل. الرد: It was good, thanks."},
      {en:"See you tomorrow.", ar:"أشوفك بكرة.", pron:"سي يو تُمرُو", note:"وداع بسيط بين الزمايل."},
      {en:"Best regards,", ar:"مع أطيب التحيات،", pron:"بيست رِجاردز", note:"بتقفل بيها أي إيميل شغل رسمي."}
    ],
    vocab: [
      {en:"attendance", ar:"حضور", pron:"أتيندَنس"},
      {en:"sheet", ar:"شيت / ورقة", pron:"شيت"},
      {en:"report", ar:"تقرير", pron:"رِيپورت"},
      {en:"email", ar:"إيميل", pron:"إيميل"},
      {en:"delay", ar:"تأخير", pron:"دِيلي"},
      {en:"check", ar:"يراجع", pron:"تشيك"},
      {en:"numbers", ar:"أرقام", pron:"نَمبَرز"},
      {en:"weekend", ar:"الويك إند", pron:"ويك إند"},
      {en:"family", ar:"عيلة", pron:"فاميلي"},
      {en:"send", ar:"يبعت", pron:"سِند"}
    ],
    quiz: [
      {type:"mcq", q:"«I'll send it today» معناها إيه؟", sub:"اختار المعنى الصح", options:["هبعته النهاردة","هبعته بكرة","وصلته النهاردة"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"Sorry for the … . (آسف على التأخير)", prompt:"آسف على التأخير.", accept:["sorry for the delay","sorry for the late reply"]},
      {type:"mcq", q:"عايز تطلب من زميل يراجع حاجة، تقول إيه؟", sub:"اختار الجملة الصح", options:["Could you check this, please?","Could you eat this, please?","Could you buy this, please?"], answer:0},
      {type:"mcq", q:"«I'm working on it now» معناها إيه؟", sub:"اختار الترجمة الصح", options:["بشتغل عليه دلوقتي","خلصته دلوقتي","هبدأه بكرة"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"… for your help. (شكراً على مساعدتك)", prompt:"شكراً على مساعدتك.", accept:["thanks for your help","thank you for your help"]},
      {type:"build", prompt:"هبعته النهاردة.", answer:"I'll send it today."},
      {type:"build", prompt:"شكراً على مساعدتك.", answer:"Thanks for your help."}
    ]
  },
  {
    id: "ai",
    title: "مصطلحات الذكاء الاصطناعي والتطبيقات",
    sub: "prompt · credits · upload · error — الكلام اللي بتقابله كل يوم",
    dialogue: [
      {s:"الزميل", en:"Are you using ChatGPT for the report?", ar:"بتستخدم ChatGPT في التقرير؟"},
      {s:"فارس", b:1, en:"Yes, but I don't know what to write. I need a good prompt.", ar:"أيوه، بس مش عارف أكتب إيه. محتاج prompt كويس."},
      {s:"الزميل", en:"Write what you want in simple words. The model understands Arabic too.", ar:"اكتب اللي عايزه بكلام بسيط. الموديل بيفهم عربي كمان."},
      {s:"فارس", b:1, en:"OK, I'll try. ... It says: Something went wrong. Please retry.", ar:"تمام، هجرب. ... بيقول: حصل خطأ. جرب تاني."},
      {s:"الزميل", en:"That's an error. Wait a minute and click retry. Sometimes the server is busy.", ar:"ده error. استنى دقيقة ودوس retry. ساعات السيرفر بيكون مشغول."},
      {s:"فارس", b:1, en:"It worked. But now it says I have no credits.", ar:"اشتغل. بس دلوقتي بيقول مفيش عندي credits."},
      {s:"الزميل", en:"Credits are your free tries. When they finish, you upgrade or wait.", ar:"الـcredits هي المحاولات المجانية. لما تخلص، ترقّي الباقة أو تستنى."},
      {s:"فارس", b:1, en:"And how can I download the file?", ar:"وأنزّل الملف إزاي؟"},
      {s:"الزميل", en:"Click download, or use export to save it as a PDF.", ar:"دوس download، أو استخدم export تحفظه PDF."},
      {s:"فارس", b:1, en:"Thanks. Can I share the link with my manager?", ar:"شكراً. أقدر أشارك اللينك مع المدير؟"},
      {s:"الزميل", en:"Yes, but check the settings first. Some files are private.", ar:"أيوه، بس راجع الـsettings الأول. بعض الملفات بتبقى خاصة."}
    ],
    templates: [
      {pat:"I use ChatGPT to write emails.", slot:"write emails", alts:["fix my English","make a plan"], ar:"بستخدم ChatGPT في كتابة الإيميلات.", pron:"آي يوز شات جي بي تي تو رايت إيميلز"},
      {pat:"I need more credits to generate videos.", slot:"generate videos", alts:["make images","use the model"], ar:"محتاج كريدت أكتر عشان أولّد فيديوهات.", pron:"آي نيد مور كريدِتس تو جِنِريت ڤيديوز"},
      {pat:"I can't sign in to my account.", slot:"sign in", alts:["upload the file","export the video"], ar:"مش قادر أسجل دخول على حسابي.", pron:"آي كانت ساين إن تو ماي أكونت"},
      {pat:"The free trial is over, so I have to upgrade.", slot:"upgrade", alts:["cancel","wait"], ar:"التجربة المجانية خلصت، فلازم أرقّي الباقة.", pron:"ذا فري ترايَل إز أوڤَر، سو آي هاف تو أپجريد"}
    ],
    phrases: [
      {en:"Can you help me write a prompt?", ar:"تقدر تساعدني أكتب prompt؟", pron:"كان يو هيلپ مي رايت أ پرومبت", note:"prompt = الطلب اللي بتكتبه للتطبيق. كل ما يكون أوضح، الناتج أحسن."},
      {en:"I want to generate a video.", ar:"عايز أولّد فيديو.", pron:"آي وانت تو جِنِريت أ ڤيديو", note:"generate = يولّد. نفس الكلمة في Flow وMuse وChatGPT."},
      {en:"The app says I have no credits.", ar:"التطبيق بيقول مفيش كريدت.", pron:"ذي أپ سيز آي هاف نو كريدِتس", note:"credits = رصيد الاستخدام. بتخلص في التطبيقات المجانية."},
      {en:"Something went wrong. I'll retry.", ar:"حصل خطأ. هجرب تاني.", pron:"سَمثينج وِنت رونج، آيل ريتري", note:"retry = يعيد المحاولة. أسهل من إنك تقفل التطبيق."},
      {en:"How can I download the file?", ar:"أنزّل الملف إزاي؟", pron:"هاو كان آي داونلود ذا فايل", note:"download = ينزّل. upload = يرفع."},
      {en:"I need to sign in first.", ar:"محتاج أسجل دخول الأول.", pron:"آي نيد تو ساين إن فيرست", note:"sign in / log in = دخول. sign out = خروج."},
      {en:"Can I share this link?", ar:"أقدر أشارك اللينك ده؟", pron:"كان آي شير ذِس لينك", note:"share = يشارك. link = اللينك."},
      {en:"I want to cancel my subscription.", ar:"عايز ألغي الاشتراك.", pron:"آي وانت تو كانسِل ماي سَبسكريپشِن", note:"subscription = اشتراك. cancel = يلغي. upgrade = يرقّي الباقة."}
    ],
    vocab: [
      {en:"prompt", ar:"الأمر / الطلب اللي بتكتبه", pron:"پرومبت"},
      {en:"generate", ar:"يولّد", pron:"جِنِريت"},
      {en:"model", ar:"الموديل / النموذج", pron:"مودِل"},
      {en:"credits", ar:"رصيد الاستخدام", pron:"كريدِتس"},
      {en:"output", ar:"الناتج", pron:"آوتپوت"},
      {en:"input", ar:"المُدخل", pron:"إنپوت"},
      {en:"upload", ar:"يرفع ملف", pron:"أپلود"},
      {en:"download", ar:"ينزّل ملف", pron:"داونلود"},
      {en:"sign in", ar:"تسجيل دخول", pron:"ساين إن"},
      {en:"sign out", ar:"تسجيل خروج", pron:"ساين آوت"},
      {en:"account", ar:"حساب", pron:"أكونت"},
      {en:"settings", ar:"الإعدادات", pron:"سِتِنجز"},
      {en:"subscription", ar:"اشتراك", pron:"سَبسكريپشِن"},
      {en:"free trial", ar:"تجربة مجانية", pron:"فري ترايَل"},
      {en:"upgrade", ar:"يرقّي الباقة", pron:"أپجريد"},
      {en:"cancel", ar:"يلغي", pron:"كانسِل"},
      {en:"error", ar:"خطأ", pron:"إيرور"},
      {en:"retry", ar:"يعيد المحاولة", pron:"ريتري"},
      {en:"render", ar:"يعالج / يطلّع الفيديو", pron:"رِندَر"},
      {en:"export", ar:"يصدّر", pron:"إكسپورت"},
      {en:"edit", ar:"يعدّل", pron:"إدِت"},
      {en:"share", ar:"يشارك", pron:"شير"},
      {en:"link", ar:"رابط / لينك", pron:"لينك"}
    ],
    quiz: [
      {type:"mcq", q:"يعني إيه «prompt»؟", sub:"اختار المعنى الصح", options:["الطلب اللي بتكتبه للتطبيق","اسم التطبيق","نوع من الملفات"], answer:0},
      {type:"mcq", q:"التطبيق قال «Something went wrong». تعمل إيه؟", sub:"اختار الرد الصح", options:["أدوس retry وأجرب تاني","أمسح التطبيق","أدفع فلوس"], answer:0},
      {type:"mcq", q:"«You have no credits» معناها إيه؟", sub:"اختار المعنى الصح", options:["رصيد الاستخدام خلص","النت وقع","الحساب اتقفل"], answer:0},
      {type:"write", q:"ترجم الجملة للإنجليزي", sub:"I want to … the file. (أنزّل الملف)", prompt:"أنزّل الملف.", accept:["download the file","i want to download the file"]},
      {type:"mcq", q:"عايز توقف الاشتراك، تقول إيه؟", sub:"اختار الجملة الصح", options:["I want to cancel my subscription.","I want to upgrade my subscription.","I want to download my subscription."], answer:0},
      {type:"mcq", q:"«Can I share this link?» معناها إيه؟", sub:"اختار الترجمة الصح", options:["أقدر أشارك اللينك ده؟","أقدر أمسح اللينك ده؟","أقدر أفتح اللينك ده؟"], answer:0},
      {type:"build", prompt:"عايز أولّد فيديو.", answer:"I want to generate a video."},
      {type:"build", prompt:"التطبيق بيقول مفيش كريدت.", answer:"The app says I have no credits."}
    ]
  }
];
