export default [
  {
    title: '开口说说自己',
    goal: '用三句话介绍一项日常活动，说清做法和原因。',
    lessons: [
      {
        title: '把短回答说完整',
        tag: '通用',
        tip: '先正面回答，再补一个细节。问“多久一次”时，先说频率，再说通常在什么情况下做。',
        examples: [
          ['I cook at home about three times a week.', '我每周大概在家做三次饭。'],
          ['On busy days, I usually make a quick bowl of soup.', '忙的时候，我通常会简单煮一碗汤。']
        ],
        words: [['about', '大约'], ['three times a week', '每周三次'], ['usually', '通常']],
        question: 'How often do you cook at home? 哪句最直接回答了问题？',
        choices: ['I learned to cook at home.', 'Most evenings, especially in winter.', 'I enjoy cooking for my friends.'],
        answer: 1,
        why: 'How often 问频率。Most evenings 表示大多数晚上，另外两项分别说学习地点和喜好。',
        task: '把做饭换成运动或阅读，录下两句话。回听时确认第一句有频率，第二句有具体细节。'
      },
      {
        title: '从喜好说到原因',
        tag: '雅思',
        tip: '谈偏好时，用 prefer A to B 指出选择，再用个人经历解释。理由越具体，越容易接着说。',
        examples: [
          ['I prefer the train to the bus.', '比起公交车，我更喜欢坐火车。'],
          ['I can read on the train without feeling sick.', '我在火车上看书不会晕车。']
        ],
        words: [['prefer A to B', '比起 B 更喜欢 A'], ['without', '没有，未曾'], ['feel sick', '感到恶心']],
        question: '说话者更喜欢火车的具体原因是什么？',
        choices: ['车票更便宜', '能更早到达', '在车上看书不会晕车'],
        answer: 2,
        why: '第二句里的 without feeling sick 补充了阅读时的体验。两句都没有比较票价或车速。',
        task: '回答 Do you prefer mornings or evenings? 先表明偏好，再说一件你喜欢在这个时段做的事。'
      },
      {
        title: '介绍学习习惯',
        tag: '托福',
        tip: '练习访谈式回答。先说一个习惯，再描述一个真实场景，最后说它带来的变化。',
        examples: [
          ['I review my notes right after class.', '我一下课就复习笔记。'],
          ['Last Friday, I spotted a mistake while the lecture was still fresh in my mind.', '上周五，趁着还记得讲课内容，我发现了一处错误。']
        ],
        words: [['review', '复习'], ['spot a mistake', '发现错误'], ['fresh in my mind', '记忆犹新']],
        question: '哪一句最适合接在例句后，说明这个习惯带来的好处？',
        choices: ['That way, I can correct errors early.', 'My classroom has two doors.', 'Our lecture started at nine.'],
        answer: 0,
        why: 'That way 指前面的课后复习，correct errors early 解释了这种做法的实际好处。',
        task: '用英语介绍一个提高效率的习惯，加入一次过去的经历。说完检查经历部分的动词是否用了过去式。'
      }
    ]
  },
  {
    title: '听准时间与地点',
    goal: '听完更正和通知，写下最终的时间、地点及下一步行动。',
    lessons: [
      {
        title: '听出临时更正',
        tag: '通用',
        tip: '听到数字先记下，遇到 sorry、actually 或 I mean 时继续听，确认说话者改了哪一项。',
        examples: [
          ['The tour begins at a quarter to ten.', '参观从九点四十五分开始。'],
          ['Sorry, I mean a quarter past ten. Please arrive five minutes early.', '抱歉，我是说十点十五分。请提前五分钟到。']
        ],
        words: [['a quarter to ten', '九点四十五分'], ['a quarter past ten', '十点十五分'], ['arrive', '到达']],
        question: '按更正后的安排，访客应在几点到达？',
        choices: ['9 点 40 分', '10 点 15 分', '10 点 10 分'],
        answer: 2,
        why: '更正后的开始时间是十点十五分。按要求再提前五分钟，得到十点十分。',
        task: '把两句读进手机录音，遮住原文回听一遍。分别记下原定时间、更正后的开始时间和到达时间。'
      },
      {
        title: '跟着指路找位置',
        tag: '雅思',
        tip: '听路线前先标出起点和朝向。边听边画箭头，把路过的地标和最终目的地区分开。',
        examples: [
          ['From the entrance, walk past the café and turn left at the stairs.', '从入口出发，经过咖啡馆，在楼梯处左转。'],
          ['The ticket office is opposite the gift shop, just before the lift.', '售票处在礼品店对面，就在电梯前面。']
        ],
        words: [['walk past', '走过'], ['opposite', '在……对面'], ['lift', '电梯']],
        question: '走到电梯时还没找到售票处，应该怎么做？',
        choices: ['往回走一点，看礼品店对面', '继续直走，经过电梯', '回到咖啡馆里找'],
        answer: 0,
        why: 'just before the lift 说明电梯是走过头的标志，opposite the gift shop 则给出了更精确的位置。',
        task: '画出入口到售票处的简图，遮住例句，用 past、left 和 opposite 给朋友指一次路。'
      },
      {
        title: '听懂校园改课通知',
        tag: '托福',
        tip: '把通知拆成变更项、原因和要做的事。遇到对比时，单独标记保持原样的内容。',
        examples: [
          ['Because the lab is being repaired, we’ll meet in Room 204 tomorrow.', '实验室正在维修，所以明天我们在 204 室见。'],
          ['We’ll start at the usual time. Bring your laptop.', '我们按平时的时间开始。请带上笔记本电脑。']
        ],
        words: [['is being repaired', '正在维修中'], ['the usual time', '平时的时间'], ['laptop', '笔记本电脑']],
        question: 'What has changed for tomorrow’s class?',
        choices: ['The start time.', 'The meeting place.', 'The instructor.'],
        answer: 1,
        why: '维修使上课地点改到 204 室。at the usual time 表明开课时间不变，通知也没提换老师。',
        task: '给缺课的同学口头转述通知，控制在 20 秒内，必须提到 204 室、时间不变和需带电脑。'
      }
    ]
  },
  {
    title: '认出同义改写',
    goal: '从原文找出证据，辨别同义改写、矛盾和信息不足。',
    lessons: [
      {
        title: '找出换了说法的关键词',
        tag: '通用',
        tip: '先圈出人物、动作和结果，再对照题目。词性可以变化，动作方向和程度必须一致。',
        examples: [
          ['The city cut bus fares in March.', '市政府在三月下调了公交票价。'],
          ['The reduction in ticket prices attracted more riders.', '票价下调吸引了更多乘客。']
        ],
        words: [['cut fares', '下调票价'], ['reduction', '减少，降低'], ['rider', '乘客']],
        question: '哪句保留了两句例文的核心意思？',
        choices: ['Lower fares brought more people onto buses.', 'Fewer people took buses after prices rose.', 'The city reduced the number of buses.'],
        answer: 0,
        why: 'Lower fares 对应 cut bus fares，more people 对应 more riders。减少的是票价，乘客人数反而增加。',
        task: '用 decrease 作名词，把第一句改写成以 There was 开头的句子，同时保留时间和地点。'
      },
      {
        title: '分清矛盾与未提及',
        tag: '雅思',
        tip: '做判断练习时，先找原文能否证明题干。能证明相反才选 False，正反都无法证明时选 Not Given。',
        examples: [
          ['The museum opened a reading room in 2019.', '这家博物馆于 2019 年开设了一间阅览室。'],
          ['Visitors can use the room free of charge on weekdays.', '访客可以在工作日免费使用该阅览室。']
        ],
        words: [['reading room', '阅览室'], ['free of charge', '免费'], ['weekday', '工作日']],
        question: '判断这句话。Visitors pay to use the reading room on Sundays.',
        choices: ['True', 'Not Given', 'False'],
        answer: 1,
        why: '只知道工作日免费。周日可能收费、免费或关闭，原文无法证实其中任何一种。',
        task: '分别写一句能被例文证实和一句能被证伪的话，给两句话各划出一处原文证据。'
      },
      {
        title: '从上下文推词义',
        tag: '托福',
        tip: '遇到生词先看相邻句的结果或解释，猜出词义后再把选项代回原句，检查因果关系。',
        examples: [
          ['After weeks without rain, water became scarce.', '几周没有下雨之后，水变得稀缺起来。'],
          ['The village had only enough left for drinking and cooking.', '村里剩下的水只够饮用和做饭。']
        ],
        words: [['scarce', '稀缺的'], ['enough', '足够的量'], ['have something left', '还剩下某物']],
        question: 'Which phrase is closest in meaning to “scarce” here?',
        choices: ['Difficult to clean.', 'Easy to store.', 'In short supply.'],
        answer: 2,
        why: 'only enough 和长时间无雨都指向供应不足。文中没有讨论净化或储存难度。',
        task: '用 in short supply 复述第一句，再造一句描述其他短缺物品的话，给出一条能推断词义的线索。'
      }
    ]
  },
  {
    title: '跟上讲解的逻辑',
    goal: '用箭头记录因果，用转折词定位说话者真正想强调的信息。',
    lessons: [
      {
        title: '记下因果链',
        tag: '通用',
        tip: '听一段解释时，只记名词、变化方向和箭头。用 because 从结果追溯原因，用 as a result 从原因推向结果。',
        examples: [
          ['The shade kept the soil cool, so less water evaporated.', '树荫使土壤保持凉爽，蒸发的水就少了。'],
          ['As a result, the gardeners watered these plants less often.', '因此，园丁给这些植物浇水的次数减少了。']
        ],
        words: [['shade', '阴凉处，树荫'], ['evaporate', '蒸发'], ['as a result', '因此']],
        question: '为什么园丁减少了浇水次数？',
        choices: ['土壤变热了', '蒸发损失的水分减少了', '植物被搬到了室内'],
        answer: 1,
        why: '树荫让土壤保持凉爽，蒸发减少，浇水需求随之下降。地点没有改变。',
        task: '用四个英文关键词和箭头还原因果链。合上笔记，用 because 从减少浇水讲回树荫的作用。'
      },
      {
        title: '听到转折再做决定',
        tag: '雅思',
        tip: '听讨论时把最初提议和最终选择分两栏。but、instead 和 agreed 常引出变化或决定。',
        examples: [
          ['We considered interviewing local shop owners, but few were available.', '我们考虑过采访当地店主，但有空的人很少。'],
          ['We agreed to send them a short survey instead.', '我们商定改给他们发一份简短的调查问卷。']
        ],
        words: [['consider doing', '考虑做某事'], ['available', '有空的'], ['survey', '调查问卷']],
        question: 'How will the students collect information from shop owners?',
        choices: ['By sending a questionnaire.', 'By arranging interviews.', 'By observing customers.'],
        answer: 0,
        why: 'agreed 和 instead 标出最终方案。questionnaire 在这里是 a short survey 的同义改写。',
        task: '把调查对象改成学生，口头提出一个方案，再用 but 解释困难并用 instead 给出替代方案。'
      },
      {
        title: '听出例子的作用',
        tag: '托福',
        tip: '讲座中出现 for instance 时，回想刚才提出的概念。用“这个例子说明了什么”检验主旨。',
        examples: [
          ['Some animals use tools to reach food that would otherwise be inaccessible.', '有些动物借助工具获取原本够不到的食物。'],
          ['For instance, a crow may use a stick to pull insects out of a narrow hole.', '例如，乌鸦可能用树枝从狭窄的洞里掏出昆虫。']
        ],
        words: [['tool', '工具'], ['inaccessible', '难以接近的，够不到的'], ['for instance', '例如']],
        question: 'Why does the speaker mention a crow?',
        choices: ['To explain why insects live in holes.', 'To compare two kinds of birds.', 'To illustrate how tools help animals obtain food.'],
        answer: 2,
        why: '树枝是工具，取出洞里的昆虫对应获取食物。例子展示的是前一句提出的概念。',
        task: '用一行笔记写概念，下一行写例子。只看笔记，用 illustrate 复述两者之间的联系。'
      }
    ]
  },
  {
    title: '拆解学术长句',
    goal: '从长句中提取主干，保留必要的条件、范围和指代关系。',
    lessons: [
      {
        title: '先找主语和主要动作',
        tag: '通用',
        tip: '把 who 或 which 引出的补充信息暂时括起来，读通主句后再放回修饰语，确认研究对象。',
        examples: [
          ['Students who took short breaks during revision recalled more details.', '复习时短暂休息过的学生记起了更多细节。'],
          ['The test, which lasted ten minutes, measured short-term memory.', '这项持续十分钟的测试衡量的是短时记忆。']
        ],
        words: [['revision', '复习'], ['recall', '回想起'], ['measure', '衡量']],
        question: '第一句去掉修饰主语的从句后，主句是什么？',
        choices: ['Students took short breaks.', 'Breaks recalled more details.', 'Students recalled more details.'],
        answer: 2,
        why: 'who took short breaks during revision 修饰 Students，主句的谓语是 recalled。完整复述时仍需补回学生的限定条件。',
        task: '读出第二句的主干，再把 ten minutes 单独改写成一句完整的话。检查两句的主语是否都指测试。'
      },
      {
        title: '抓住段落中心',
        tag: '雅思',
        tip: '匹配段落标题时，先用短语概括整段，再看选项。只覆盖一个例子的标题通常太窄。',
        examples: [
          ['The library has adapted its services to the needs of night workers.', '图书馆已调整服务来满足夜班工作者的需求。'],
          ['It now opens earlier and offers lockers for collecting books after hours.', '现在它提早开门，还提供闭馆后取书的储物柜。']
        ],
        words: [['adapt', '调整，使适应'], ['locker', '储物柜'], ['after hours', '正常开放时间以外']],
        question: 'Which heading best covers both sentences?',
        choices: ['How book lockers are made', 'Making library services accessible to night workers', 'The changing cost of night work'],
        answer: 1,
        why: '提早开门和设置取书柜都服务于夜班工作者。选项中的 accessible 概括了这两项措施的共同目的。',
        task: '给这段文字另拟一个不超过八个英文单词的标题，再检查是否同时涵盖开放时间和取书方式。'
      },
      {
        title: '找准代词指向',
        tag: '托福',
        tip: '先核对代词的单复数，再把每个候选词代回句子。距离最近的名词可能不符合句意。',
        examples: [
          ['Researchers placed sensors on several trees near the river.', '研究人员在河边的几棵树上安装了传感器。'],
          ['These devices recorded changes in temperature every hour.', '这些设备每小时记录一次温度变化。']
        ],
        words: [['sensor', '传感器'], ['device', '设备'], ['record', '记录']],
        question: 'What does “These devices” refer to?',
        choices: ['The sensors.', 'The trees.', 'The researchers.'],
        answer: 0,
        why: '三个选项都是复数，但只有 sensors 属于记录温度的设备。trees 说明的是安装位置。',
        task: '用 which 把两句连成一句。把补充说明紧挨着 sensors 放置，再检查读者能否一眼看懂谁在记录。'
      }
    ]
  },
  {
    title: '说得连贯又清楚',
    goal: '按意群复述长句，并用起因、行动和结果组织一段经历。',
    lessons: [
      {
        title: '按意思停顿',
        tag: '通用',
        tip: '先按时间、动作和目的分组。每组突出一个重读词，介词与后面的名词尽量连在一起读。',
        examples: [
          ['After lunch, we met at the station to plan our trip.', '午饭后，我们在车站碰面，计划这次旅行。'],
          ['Before we left, I checked the route on my phone.', '出发前，我在手机上查看了路线。']
        ],
        words: [['after lunch', '午饭后'], ['at the station', '在车站'], ['route', '路线']],
        question: '哪种分组最能保留第一句完整的意思单位？',
        choices: ['After lunch / we met at the station / to plan our trip', 'After / lunch we met at / the station to plan our trip', 'After lunch we / met at the / station to plan our trip'],
        answer: 0,
        why: '第一种分法分别保留了时间、见面地点及目的。其他分法切开了介词短语或冠词和名词。',
        task: '给第二句划出两到三个意群，先慢读，再连读。录音回听，检查有没有在 on 和 my phone 之间停顿。'
      },
      {
        title: '讲一次意外经历',
        tag: '雅思',
        tip: '讲故事时先交代意外，再说自己做了什么，最后补充结果和感受。每一步用一个具体动作支撑。',
        examples: [
          ['I missed the last bus home, so I called a colleague who lived nearby.', '我错过了回家的末班车，就给住在附近的一位同事打了电话。'],
          ['She gave me a lift, and I felt relieved when I finally got home.', '她开车送了我一程，终于到家时我松了一口气。']
        ],
        words: [['miss the last bus', '错过末班车'], ['give someone a lift', '开车捎某人一程'], ['relieved', '如释重负的']],
        question: '哪一句最适合作为故事结尾，补充这次经历对以后的影响？',
        choices: ['I used to live near a station.', 'My colleague has two brothers.', 'Since then, I’ve always checked the bus timetable before leaving work.'],
        answer: 2,
        why: 'Since then 把过去的经历与现在的习惯连接起来，查时刻表也直接回应了错过末班车的问题。',
        task: '只看四个词提示 problem、action、result、feeling，讲 45 秒自己一次赶车或迟到的经历。'
      },
      {
        title: '听后准确复述',
        tag: '托福',
        tip: '做逐句复述时，先记句子的节奏，再保留原词序和小词。特别留意否定、复数和表示时间先后的词。',
        examples: [
          ['Please leave your bags by the door.', '请把包放在门边。'],
          ['Do not enter the lab until the instructor arrives.', '指导老师到来之前，请勿进入实验室。']
        ],
        words: [['by the door', '在门边'], ['not ... until', '直到……才'], ['instructor', '指导老师']],
        question: '复述第二句时，漏掉哪个词会使“禁止进入”的否定含义丢失？',
        choices: ['the', 'not', 'lab'],
        answer: 1,
        why: 'not 是否定标记。复述时既要听清动作 enter，也要保留 do not 和 until 对动作的限制。',
        task: '请同伴逐句朗读，或先录下两句。每听完一句就遮住文字复述，再逐词对照，重点检查 bags 和 not。'
      }
    ]
  },
  {
    title: '读懂数字变化',
    goal: '用英文准确报告起点、终点和变化幅度，并核对一条含数字的通知。',
    lessons: [
      {
        title: '分清增加到和增加了',
        tag: '通用',
        tip: 'from 和 to 分别引出起点和终点，by 引出变化量。先算差值，再检查数字的单位。',
        examples: [
          ['Daily attendance rose from 120 in May to 150 in June.', '日均出席人数从五月的 120 人升至六月的 150 人。'],
          ['Attendance increased by 30 people, or 25 percent.', '出席人数增加了 30 人，增幅为 25%。']
        ],
        words: [['attendance', '出席人数'], ['rise to', '上升到'], ['increase by', '增加了']],
        question: '一间教室的座位从 80 个增加到 100 个，哪句正确？',
        choices: ['The number of seats rose by 100.', 'The number of seats rose by 25 percent.', 'The number of seats rose to 20.'],
        answer: 1,
        why: '增加了 20 个座位。以原来的 80 为基数，20 除以 80 得到 25%。100 是终点，应搭配 to。',
        task: '把每周访客从 200 人降至 150 人写成两句话，分别用 fell to 和 fell by，第二句用百分数。'
      },
      {
        title: '概括两条趋势',
        tag: '雅思',
        tip: '描述学术类图表时，先说最明显的整体变化，再挑关键数字作比较。没有证据时别推测变化原因。',
        examples: [
          ['Between 2015 and 2020, the share of commuters cycling to work doubled from 10 to 20 percent.', '2015 至 2020 年间，骑车上班的通勤者占比从 10% 翻倍至 20%。'],
          ['Over the same period, the proportion travelling by bus remained at 30 percent.', '同一时期，乘公交车的比例保持在 30%。']
        ],
        words: [['commuter', '通勤者'], ['double', '翻倍'], ['remain at', '保持在']],
        question: '哪句适合作为两组数据的概述？',
        choices: ['Cycling overtook bus travel.', 'Bus use was stable because fares were low.', 'Cycling gained ground, while the bus share stayed constant.'],
        answer: 2,
        why: '骑车比例上升，公交比例稳定。20% 仍低于 30%，原文也没有提及票价。',
        task: '写一句比较 2020 年两组比例的话，用 percentage points 表达相差的 10 个百分点。'
      },
      {
        title: '核对预约时间',
        tag: '托福',
        tip: '读预约邮件时，把开放时段、单次时长和最后开始时间写在同一条时间轴上。回信时明确自己需要的时段。',
        examples: [
          ['On Friday, the writing center offers half-hour appointments from two to five in the afternoon.', '写作中心周五下午两点到五点提供每次半小时的预约。'],
          ['All sessions must finish by five, and students may book one session each.', '所有辅导须在五点前或五点整结束，每位学生可以预约一次。']
        ],
        words: [['appointment', '预约'], ['session', '一次辅导或活动'], ['by five', '最迟五点']],
        question: 'What is the latest possible start time for a full session?',
        choices: ['Half past four.', 'A quarter to five.', 'Five o’clock.'],
        answer: 0,
        why: '最迟五点结束，倒推半小时得到四点半。四点四十五分开始只能留下十五分钟。',
        task: '写两句简短邮件，先申请周五最后一个完整时段，再询问需要提前准备哪些材料。'
      }
    ]
  },
  {
    title: '让观点有依据',
    goal: '写出包含立场、解释和具体例子的短段落，并回应一个不同意见。',
    lessons: [
      {
        title: '用例子支撑理由',
        tag: '通用',
        tip: '把抽象形容词换成看得见的变化。说某件事更方便时，说明谁节省了什么，或哪一步变得更容易。',
        examples: [
          ['Recorded lectures make revision more flexible.', '录播课使复习安排更灵活。'],
          ['A student on an evening shift can replay a difficult explanation the next morning.', '上晚班的学生可以在第二天早上回放难懂的讲解。']
        ],
        words: [['recorded lecture', '录播课'], ['flexible', '灵活的'], ['evening shift', '晚班']],
        question: '哪一项最能进一步支持“复习时间灵活”这个观点？',
        choices: ['The lecturer speaks clearly.', 'The course covers difficult concepts.', 'Students can review each section whenever they have time.'],
        answer: 2,
        why: 'whenever they have time 说明学生可以自行安排复习时间。语言清晰度和课程难度都没有解释时间灵活性。',
        task: '用三句话论证公共图书馆延长开放时间的好处。至少写出一种具体人群和他们可以完成的一件事。'
      },
      {
        title: '承认限制再表态',
        tag: '雅思',
        tip: '讨论两种观点时，先公平说明各自的依据，再给出自己的判断标准。although 引导让步从句，主句直接表达观点。',
        examples: [
          ['Although online courses save travel time, some students struggle to stay focused at home.', '尽管网课节省通勤时间，一些学生在家却很难保持专注。'],
          ['For courses that require close supervision, I would favor classroom teaching.', '对于需要密切指导的课程，我更倾向于课堂教学。']
        ],
        words: [['although', '尽管'], ['stay focused', '保持专注'], ['supervision', '监督，指导']],
        question: '哪种改写最准确地保留了作者的立场？',
        choices: ['The writer prefers in-person classes when students need close guidance.', 'The writer thinks all online courses waste time.', 'The writer sees no benefit in classroom teaching.'],
        answer: 0,
        why: 'when 引出的条件对应需要密切指导的课程。作者承认网课有节省通勤时间的好处，也没有一概排斥网课。',
        task: '以是否应该免费开放博物馆为题，先写一个让步句，再说明你在什么条件下支持免费开放。'
      },
      {
        title: '回应同学并补充观点',
        tag: '托福',
        tip: '参加学术讨论时，先准确承接他人的一点理由，再带入新例子、限制条件或解决办法，避免只重复赞同。',
        examples: [
          ['Maya suggests extending library hours to give students more study time.', '玛雅建议延长图书馆开放时间，让学生有更多学习时间。'],
          ['I agree, and I would also reserve a quiet room for students who need to concentrate.', '我同意，还建议为需要集中注意力的学生预留一间安静的房间。']
        ],
        words: [['suggest doing', '建议做某事'], ['extend', '延长'], ['reserve', '预留，预订']],
        question: 'What does the second speaker add to Maya’s proposal?',
        choices: ['Keeping the library open longer.', 'Setting aside a quiet study space.', 'Reducing students’ study time.'],
        answer: 1,
        why: '延长开放时间是玛雅的原始建议。第二位发言者用 also 引出了安静自习室这一补充措施。',
        task: '写一段约 60 词的讨论回复。承接玛雅的意见，提出一个不同于安静自习室的办法，并解释它能帮助谁。'
      }
    ]
  },
  {
    title: '听懂语气和暗示',
    goal: '利用措辞和情境推断态度、说话目的和合理的下一步。',
    lessons: [
      {
        title: '识别委婉请求',
        tag: '通用',
        tip: '遇到 Would you mind doing ...? 时，先确认对方希望谁做什么。若愿意帮忙，可以说 Not at all，再补充行动。',
        examples: [
          ['Would you mind moving your bag so I can sit down?', '能麻烦你挪一下包，让我坐下吗？'],
          ['Not at all. I’ll put it on the floor.', '当然不介意。我把它放到地上。']
        ],
        words: [['would you mind', '你介意……吗'], ['move', '挪动'], ['not at all', '一点也不介意']],
        question: 'Would you mind closing the window? 哪个回答明确表示愿意帮忙？',
        choices: ['Not at all. I’ll close it now.', 'I’d rather leave it open.', 'Sorry, I can’t reach it.'],
        answer: 0,
        why: 'Not at all 表示不介意，后面又确认马上关窗。其他回答分别表达想开着窗和够不到窗户。',
        task: '把“请把音乐调小一点”改成礼貌的英语请求，再分别练习接受和礼貌拒绝两种回答。'
      },
      {
        title: '判断观点的强弱',
        tag: '雅思',
        tip: '听讨论或读评论时，把 may、some、unlikely 等限定词记下来。推断时保留原话的确定程度。',
        examples: [
          ['The new timetable may help some commuters avoid delays.', '新时刻表可能帮助部分通勤者避开延误。'],
          ['It is too early to tell whether the change will benefit everyone.', '现在判断这一变化是否对所有人有利还为时过早。']
        ],
        words: [['may', '可能'], ['delay', '延误'], ['too early to tell', '尚难判断']],
        question: 'Which description best captures the speaker’s view?',
        choices: ['Certain that everyone will benefit.', 'Open to possible benefits but still cautious.', 'Convinced the change will fail.'],
        answer: 1,
        why: 'may 和 some 表明存在受益的可能，too early to tell 保留了不确定性。肯定成功或失败都过于绝对。',
        task: '把 Online learning improves every student’s grades. 改为谨慎的说法，分别调整确定程度和人群范围。'
      },
      {
        title: '推断谈话目的',
        tag: '托福',
        tip: '在校园对话里，先找阻碍，再看对方给出的解决办法。选择有上下文支持的意图，别额外假设事情已经办妥。',
        examples: [
          ['I tried to register for the workshop, but the website says it’s full.', '我想报名参加工作坊，但网站显示名额已满。'],
          ['I can put you on the waiting list in case someone cancels.', '我可以先把你列入候补名单，万一有人取消，你就有机会补上。']
        ],
        words: [['register for', '报名参加'], ['waiting list', '候补名单'], ['in case', '以防，以备']],
        question: 'What can be inferred from the reply?',
        choices: ['The workshop will be canceled.', 'The student already has a place.', 'A place may become available later.'],
        answer: 2,
        why: '候补意味着将来可能空出名额。in case someone cancels 说的是有人取消报名，并未说活动取消或学生已报上名。',
        task: '扮演学生，先接受候补，再追问有空位后怎样收到通知。接着换角色，口头给出回复。'
      }
    ]
  },
  {
    title: '比较方案并做选择',
    goal: '从同一标准比较两种方案，并在追问中解释哪些条件会改变选择。',
    lessons: [
      {
        title: '保持比较对象一致',
        tag: '通用',
        tip: '比较成本时，两边都要指成本。可用 that 代替前面提到的单数名词，避免把费用与地点比较。',
        examples: [
          ['The rent in the city center is higher than that in the suburbs.', '市中心的租金比郊区高。'],
          ['However, people living downtown often spend less time commuting.', '不过，住在市中心的人通常花在通勤上的时间更少。']
        ],
        words: [['rent', '租金'], ['suburb', '郊区'], ['commute', '通勤']],
        question: '第一句中的 that 代替什么？',
        choices: ['The city center.', 'The rent.', 'The suburbs.'],
        answer: 1,
        why: '比较的是两地的租金。把 that 换回 the rent 后，句子两端正好都是租金。',
        task: '用英文比较住校和校外租房。写一句谈成本，一句谈时间，两句都标明比较对象。'
      },
      {
        title: '从个人选择谈到群体',
        tag: '雅思',
        tip: '谈社会话题时，先说一种人群的需求，再换一个群体说明差异，最后概括选择背后的条件。',
        examples: [
          ['Students on a tight budget may prefer shared housing because it costs less.', '预算紧张的学生可能更喜欢合租，因为费用更低。'],
          ['By contrast, people who work from home may value privacy more than lower rent.', '相比之下，居家工作的人可能比起低租金更看重私密空间。']
        ],
        words: [['on a tight budget', '预算紧张'], ['shared housing', '合租住房'], ['privacy', '隐私，私密空间']],
        question: '哪句最适合总结这两种住房选择？',
        choices: ['Housing preferences can depend on both finances and working conditions.', 'Everyone working from home lives alone.', 'Students always choose the cheapest room.'],
        answer: 0,
        why: '第一组考虑经济条件，第二组考虑工作环境。原句两次使用 may，不能推出所有人的固定选择。',
        task: '回答 Why do people choose different ways to travel? 用两类人、两个理由和一句总结，连续说 45 秒。'
      },
      {
        title: '应对假设性追问',
        tag: '托福',
        tip: '面试中遇到 What if ...? 时，先确认新条件，再说明是否改变选择。可以用 If 加过去式，主句用 would 描述假想情况。',
        examples: [
          ['I usually study in the library because it’s quiet.', '我平时在图书馆学习，因为那里安静。'],
          ['If the library closed earlier, I would use an empty classroom instead.', '如果图书馆提早关门，我会改去空教室。']
        ],
        words: [['what if', '如果……会怎样'], ['empty', '空着的'], ['instead', '作为替代']],
        question: 'What would the speaker do if the library closed earlier?',
        choices: ['Go home immediately.', 'Ask for longer opening hours.', 'Find an unused classroom.'],
        answer: 2,
        why: 'an unused classroom 改写了 an empty classroom。这里讨论的是假想条件下的备选方案。',
        task: '回答 Where do you usually study? 再回答 What if that place became noisy? 第二次回答要明确改变或维持选择的原因。'
      }
    ]
  },
  {
    title: '让写作更准确',
    goal: '检查语序、主谓一致和语气，独立修订一段短文与一封邮件。',
    lessons: [
      {
        title: '核对真正的主语',
        tag: '通用',
        tip: '介词短语里的复数名词容易干扰判断。先找到主语的核心名词，再决定动词用单数还是复数。',
        examples: [
          ['The number of applicants has increased this year.', '今年申请人数增加了。'],
          ['A number of applicants have asked for more information.', '许多申请者询问了更多信息。']
        ],
        words: [['the number of', '……的数量'], ['a number of', '许多'], ['applicant', '申请者']],
        question: '选择合适的动词。The number of evening classes ___ doubled.',
        choices: ['have', 'are', 'has'],
        answer: 2,
        why: 'the number of 强调整体数量，作主语时按单数处理。a number of 才表示许多，后接可数名词复数和复数谓语。',
        task: '分别以 The number of visitors 和 A number of visitors 为主语各写一句话，圈出和主语一致的动词。'
      },
      {
        title: '修正绝对化表达',
        tag: '雅思',
        tip: '检查议论文里的 always、never 和 everyone。若例子只适用于一种情况，就写清条件和适用人群。',
        examples: [
          ['Remote work can save time for employees with long commutes.', '远程工作可以为通勤时间长的员工节省时间。'],
          ['The benefit may be smaller for those who live near the office.', '对于住在办公室附近的人，这项好处可能较小。']
        ],
        words: [['remote work', '远程工作'], ['employee', '员工'], ['benefit', '好处，益处']],
        question: '根据例句，哪种结论最有依据？',
        choices: ['Remote work always improves productivity.', 'Time savings may depend on commuting distance.', 'Employees living near work never benefit.'],
        answer: 1,
        why: '两句比较的是通勤情况对节省时间的影响。生产力没有被讨论，smaller 也不等于完全没有好处。',
        task: '修改 Public transport is always faster than driving. 加一个可能成立的情境，再用一句话说明例外。'
      },
      {
        title: '写清邮件中的请求',
        tag: '托福',
        tip: '正式邮件用一句交代原因，再明确请求和日期。Could you let me know 后接间接问句，保留陈述句语序。',
        examples: [
          ['I have a medical appointment during our scheduled meeting on Tuesday.', '周二我们原定的见面时间与我的就诊预约冲突。'],
          ['Could you let me know whether you are available on Wednesday afternoon?', '能否告知您周三下午是否有空？']
        ],
        words: [['scheduled', '预定的'], ['whether', '是否'], ['be available', '有空']],
        question: '补全间接问句。Could you tell me ___?',
        choices: ['when the meeting starts', 'when does the meeting start', 'when starts the meeting'],
        answer: 0,
        why: '主句 Could you tell me 已经是问句，从句按 when 加主语加谓语排列，所以用 when the meeting starts。',
        task: '给老师写一封 50 词左右的改约邮件。加入称呼、冲突原因、两个可选时间和致谢，检查间接问句语序。'
      }
    ]
  },
  {
    title: '综合练习与复盘',
    goal: '完成一次限时读说写练习，根据错误清单重做最薄弱的一项。',
    lessons: [
      {
        title: '区分发现和推测',
        tag: '通用',
        tip: '限时阅读先提取观察结果，再找研究限制。若没有排除其他因素，就不要把相关性写成确定的因果关系。',
        examples: [
          ['In a survey of 200 students, regular readers reported sleeping better than occasional readers.', '在一项涉及 200 名学生的调查中，经常阅读的人自述睡眠好于偶尔阅读的人。'],
          ['The researchers did not record exercise habits, which might also affect sleep.', '研究者没有记录运动习惯，而运动习惯也可能影响睡眠。']
        ],
        words: [['regular reader', '经常阅读的人'], ['occasional', '偶尔的'], ['affect', '影响']],
        question: 'Which conclusion is best supported by the survey?',
        choices: ['Frequent readers reported better sleep, but the reason is uncertain.', 'Reading guarantees better sleep for every student.', 'Exercise had no effect on sleep.'],
        answer: 0,
        why: '调查记录的是自报的睡眠情况，而且没有记录运动习惯。能描述观察到的差异，但还无法确认原因。',
        task: '限时 40 秒读完两句，遮住原文后用英语说出样本人数、调查发现和一个局限。在遗漏的信息旁做标记。'
      },
      {
        title: '限时组织口头论证',
        tag: '雅思',
        tip: '练习时先用 15 秒写三个关键词，再连续说一分钟。回听时逐项检查立场、证据和限制条件。',
        examples: [
          ['I think cities should invest in bike lanes, especially near schools.', '我认为城市应该投资建设自行车道，尤其是在学校附近。'],
          ['A protected route could help children cycle safely, provided that crossings are well designed.', '只要过街设施设计合理，有隔离保护的路线就有助于孩子们安全骑车。']
        ],
        words: [['invest in', '投资于'], ['bike lane', '自行车道'], ['provided that', '只要，前提是']],
        question: 'What condition does the speaker attach to the safety benefit?',
        choices: ['Schools must buy bicycles.', 'All traffic must be banned.', 'Road crossings need to be well designed.'],
        answer: 2,
        why: 'provided that 后面是实现安全收益的条件。尤其在学校附近是建设地点的建议，并非限制条件。',
        task: '回答 Should cities spend more on public parks? 按提示计时录音，找出一处空泛的理由，换成具体例子后再说一次。'
      },
      {
        title: '限时写作与二次修改',
        tag: '托福',
        tip: '先读完两种意见，选择一个明确立场。用具体例子回应另一方的顾虑，最后留出时间检查动词和拼写。',
        examples: [
          ['One student argues that group projects teach cooperation and shared responsibility.', '一名学生认为小组项目能培养合作能力和共同承担责任的意识。'],
          ['Another worries that a single group grade may hide differences in effort.', '另一名学生担心统一的小组分数可能掩盖成员投入程度的差异。']
        ],
        words: [['cooperation', '合作'], ['shared responsibility', '共同责任'], ['effort', '投入，努力']],
        question: '哪项建议既保留团队合作，又回应了对评分公平性的担忧？',
        choices: ['Give every member the same grade without checking contributions.', 'Combine a team score with an individual reflection on each member’s work.', 'Replace every group project with an individual test.'],
        answer: 1,
        why: '团队成绩保留了共同目标，个人反思让各自的工作可见。其余选项各忽略了一方的核心顾虑。',
        task: '用 8 分钟写一段英文讨论回复，解释你会如何评分并举例。再用 2 分钟修改，记下最想重练的一项技能并回到对应周。'
      }
    ]
  }
]
