export default [
  {
    title: '从校园词汇起步',
    goal: '积累九组校园表达，能用词性和上下文判断词义。',
    lessons: [
      {
        title: '申请社团和课程',
        tag: '通用',
        tip: '把动词和它后面的介词一起记。申请某个机会用 apply for，报名参加一项活动用 sign up for。',
        examples: [
          ['I want to apply for a scholarship.', '我想申请奖学金。'],
          ['You can sign up for the writing course online.', '你可以在线报名写作课。'],
          ['We meet at the student center every Friday.', '我们每周五在学生活动中心见面。']
        ],
        words: [['apply for', '申请'], ['scholarship', '奖学金'], ['sign up for', '报名参加']],
        question: '想说“我报名参加了英语社团的活动”，应选哪句？',
        choices: ['I set up an English club.', 'I signed up for an English club event.', 'I missed an English club event.'],
        answer: 1,
        why: 'signed up for 表示报名参加。set up 表示成立，missed 表示错过。',
        task: '把第二句里的 writing course 换成 photography club，再说一次自己想报名的活动。'
      },
      {
        title: '选词先看词性',
        tag: '四级',
        tip: '先看空格两边。冠词和名词之间常填形容词，情态动词 can 后接动词原形。最后用整句意思复核。',
        examples: [
          ['The library offers a quiet space for study.', '图书馆提供安静的学习空间。'],
          ['Students can reserve a seat online.', '学生可以在线预约座位。']
        ],
        words: [['offer', '提供'], ['reserve', '预订，预约'], ['reservation', '预订，预约记录']],
        question: 'You can ___ a study room for two hours.',
        choices: ['reserve', 'reservation', 'available'],
        answer: 0,
        why: 'can 后需要动词原形。reserve a study room 表示预约自习室。reservation 是名词，available 是形容词。',
        task: '用 make a reservation 改写题干，保留“自习室”和“两小时”两个信息。'
      },
      {
        title: '识别同义改写',
        tag: '六级',
        tip: '先圈出谁做了什么，再比较描述变化的动词。主语和幅度也要核对，不能只凭一个近义词判断。',
        examples: [
          ['Attendance at evening lectures declined slightly this term.', '本学期晚间讲座的出席人数略有下降。'],
          ['The number of students attending daytime workshops remained stable.', '参加日间工作坊的学生人数保持稳定。']
        ],
        words: [['attendance', '出席人数，出席率'], ['decline slightly', '略有下降'], ['remain stable', '保持稳定']],
        question: '哪句话准确改写了第一句？',
        choices: ['Evening lectures attracted far fewer students.', 'Daytime workshops lost a few participants.', 'Slightly fewer people attended evening lectures.'],
        answer: 2,
        why: 'slightly fewer 保留了“略少”的幅度。far fewer 夸大了降幅，daytime workshops 换了对象。',
        task: '用 stay about the same 改写第二句，检查主语和时态。'
      }
    ]
  },
  {
    title: '听懂关键信息',
    goal: '能从对话、短讯和讲座中记下最终安排、事件原因和结论。',
    lessons: [
      {
        title: '听出计划变更',
        tag: '通用',
        tip: '听到时间和地点先记下，遇到 but、actually 或 instead 再检查哪些信息变了。可以请同伴朗读例句，自己只看笔记作答。',
        examples: [
          ['Is the study group still meeting in Room 302 at six?', '学习小组还是六点在 302 室见吗？'],
          ['Actually, we moved it to Room 305, but the time is the same.', '其实我们改到 305 室了，不过时间没变。']
        ],
        words: [['study group', '学习小组'], ['actually', '其实，实际上'], ['move a meeting', '调整会议时间或地点']],
        question: '学习小组最后定在何时何地？',
        choices: ['六点，305 室', '六点，302 室', '六点半，305 室'],
        answer: 0,
        why: 'moved it to Room 305 改了地点，the time is the same 保留原来的六点。',
        task: '把对话改为“地点不变，时间改到七点”，分角色朗读两遍，再脱稿复述最终安排。'
      },
      {
        title: '听短讯抓因果',
        tag: '四级',
        tip: '听短讯时，把“发生了什么”“为什么”“下一步”分三栏记。due to 后面常跟事件的直接原因。',
        examples: [
          ['The city closed a riverside road this morning due to heavy rain.', '由于大雨，市里今天上午封闭了一条滨河道路。'],
          ['Bus drivers will use a different route until the road reopens.', '道路重新开放前，公交司机将改走其他路线。']
        ],
        words: [['due to', '由于'], ['route', '路线'], ['reopen', '重新开放']],
        question: 'Why did the city close the road?',
        choices: ['To hold a race.', 'To repair a bus.', 'Because of heavy rain.'],
        answer: 2,
        why: 'due to heavy rain 直接说明封路原因，公交改道是封路后的安排。',
        task: '朗读短讯并录音，隔一分钟只听录音，用三个英文短语记下事件、原因和后续安排。'
      },
      {
        title: '区分观点与证据',
        tag: '六级',
        tip: '讲座中先记常见看法，留意 yet 之后的新证据。把研究对象和比较对象一起记下来。',
        examples: [
          ['Many people assume that reviewing notes is the best way to remember a lecture.', '许多人认为复习笔记是记住讲座内容的最佳方式。'],
          ['Yet in our study, students who took short quizzes recalled more a week later than those who simply reread their notes.', '然而在我们的研究中，一周后，做过小测验的学生比只重读笔记的学生回忆起了更多内容。']
        ],
        words: [['assume', '认为，假定'], ['recall', '回忆起'], ['reread', '重读']],
        question: 'What did the speaker find in the study?',
        choices: ['Rereading was always more effective.', 'The quiz group remembered more after a week.', 'Both groups forgot the entire lecture.'],
        answer: 1,
        why: 'yet 引出研究发现，recalled more 对应 remembered more。证据只涉及本次研究和一周后的表现。',
        task: '录下两句讲稿，合上文本回听。画两列，写下两组的学习方法和一周后的比较结果。'
      }
    ]
  },
  {
    title: '拆解阅读长句',
    goal: '能标出主干、代词指代和让步关系，准确复述长句。',
    lessons: [
      {
        title: '先找主语和谓语',
        tag: '通用',
        tip: '先把介词短语和修饰成分用括号括起，再读剩下的主干。主语中心词往往决定谓语的单复数。',
        examples: [
          ['The cost of textbooks has risen this year.', '今年教材费用上涨了。'],
          ['A list of free courses is available on the website.', '网站上可以查到一份免费课程清单。']
        ],
        words: [['cost', '费用'], ['rise', '上涨'], ['be available', '可获取，可使用']],
        question: '第二句中，哪个词决定了谓语用 is？',
        choices: ['courses', 'website', 'list'],
        answer: 2,
        why: '主语的中心词是单数名词 list。of free courses 说明清单的内容，on the website 说明位置。',
        task: '写出两句各自的主干，再把第二句的 A list 换成 Two lists，调整谓语。'
      },
      {
        title: '沿着代词找对象',
        tag: '四级',
        tip: '看到 it、they、them，先找上文中单复数相符的候选词，再逐个代入，检查动作是否合理。',
        examples: [
          ['The university bought thirty bicycles for students.', '大学为学生购置了三十辆自行车。'],
          ['Students can borrow them for free, but each bicycle must be returned by sunset.', '学生可以免费借用这些车，但每辆车都必须在日落前归还。']
        ],
        words: [['borrow', '借入'], ['for free', '免费'], ['by sunset', '在日落前，最晚到日落时']],
        question: 'What does “them” refer to?',
        choices: ['The students.', 'The bicycles.', 'The university.'],
        answer: 1,
        why: 'them 是复数，borrow 的宾语是可借用的物品。后面的 each bicycle 进一步确认了指代对象。',
        task: '用完整名词替换 them，合并两句信息，口头说明借车费用和还车时间。'
      },
      {
        title: '让步从句与主张',
        tag: '六级',
        tip: 'Although 引出的部分承认一个事实，主句往往承载作者要强调的判断。注意保留 may、still、only 等限定词。',
        examples: [
          ['Although remote work saves commuting time, it may limit informal exchanges among colleagues.', '尽管远程办公节省了通勤时间，却可能减少同事间的非正式交流。'],
          ['The teams that scheduled regular chats reported fewer misunderstandings.', '定期安排闲聊的团队反映，误解有所减少。']
        ],
        words: [['commuting time', '通勤时间'], ['informal exchange', '非正式交流'], ['misunderstanding', '误解']],
        question: 'Which claim is supported by the first sentence?',
        choices: ['Remote work may reduce casual conversations.', 'Remote work always improves communication.', 'Remote work costs more commuting time.'],
        answer: 0,
        why: 'may reduce 保留了“可能”的语气，casual conversations 对应 informal exchanges。always 把结论绝对化了。',
        task: '将第一句改为用 but 连接的并列句，再标出第二句中限定 teams 的从句。'
      }
    ]
  },
  {
    title: '定位与推断',
    goal: '能用关键词找到证据，并区分原文事实、合理推断和过度解读。',
    lessons: [
      {
        title: '按线索匹配段落',
        tag: '通用',
        tip: '先找数字、地名或具体事物，再核对动作与目的。选项里的表达可能换成了同义词。',
        examples: [
          ['A. The cafeteria now sells smaller portions to cut food waste.', 'A 段。食堂现在出售小份餐食，以减少食物浪费。'],
          ['B. The library lends out laptops to students who need them for class.', 'B 段。图书馆向上课需要电脑的学生出借笔记本电脑。'],
          ['C. The sports center offers free swimming lessons on Fridays.', 'C 段。体育中心每周五提供免费游泳课。']
        ],
        words: [['portion', '一份食物'], ['cut food waste', '减少食物浪费'], ['lend out', '出借']],
        question: '哪段提到了 “a change in meal size to reduce waste”？',
        choices: ['A 段', 'B 段', 'C 段'],
        answer: 0,
        why: 'meal size 对应 portions，reduce waste 对应 cut food waste。两个线索都在 A 段。',
        task: '为 B、C 两段各写一句英文匹配题干，避免照抄原句中的动词。'
      },
      {
        title: '读清数字与范围',
        tag: '四级',
        tip: '看到百分比时，先问“占谁的百分之几”。尤其留意 of those、among 和 only 后面的范围。',
        examples: [
          ['Of the 200 students surveyed, half used the campus gym last month.', '受访的 200 名学生中，有一半上个月使用过校园健身房。'],
          ['Of those who used it, 30 percent went at least twice a week.', '在使用过健身房的学生中，有 30% 每周至少去两次。']
        ],
        words: [['survey', '调查'], ['half', '一半'], ['at least', '至少']],
        question: '受访者中有多少人上个月每周至少去两次健身房？',
        choices: ['60 人', '30 人', '100 人'],
        answer: 1,
        why: '先取 200 人的一半，得到 100 名使用者。第二句的 30% 以这 100 人为基数，所以是 30 人。',
        task: '在纸上画出两层范围，再用英文说出“有 100 名受访学生上个月没去校园健身房”。'
      },
      {
        title: '推断不越过证据',
        tag: '六级',
        tip: '两个变化同时出现只能提供关联线索。若还有其他变化，选择能保留多种解释的结论。',
        examples: [
          ['After the town added bike lanes, more residents began cycling to work.', '小镇增设自行车道后，更多居民开始骑车上班。'],
          ['During the same period, several major employers began offering subsidies to cyclists.', '同一时期，几家主要雇主开始向骑车通勤者发放补贴。']
        ],
        words: [['bike lane', '自行车道'], ['resident', '居民'], ['subsidy', '补贴']],
        question: 'What can reasonably be inferred?',
        choices: ['Subsidies had no effect on commuting.', 'Bike lanes alone caused the increase.', 'More than one factor may explain the increase.'],
        answer: 2,
        why: '车道和补贴在同一时期出现。文本没有比较两者的影响程度，因此不能排除其中任何一个因素。',
        task: '写一句带 may 的英文推断，再提出一个能帮助区分车道与补贴影响的调查问题。'
      }
    ]
  },
  {
    title: '写出清晰的段落',
    goal: '写一段有观点、理由、例子和限定条件的英文短文。',
    lessons: [
      {
        title: '观点后面接理由',
        tag: '通用',
        tip: '先明确谁应该做什么，再用 because 回答为什么。把 good、useful 换成读者能看到的具体好处。',
        examples: [
          ['Universities should offer more evening classes.', '大学应该开设更多晚间课程。'],
          ['These classes give students with part-time jobs more flexibility.', '这些课程能让有兼职的学生更灵活地安排时间。']
        ],
        words: [['offer a course', '开设课程'], ['part-time job', '兼职工作'], ['flexibility', '灵活性']],
        question: '哪句最适合作为“学校应该延长图书馆开放时间”的直接理由？',
        choices: ['The library was built in 1998.', 'The campus has three libraries.', 'Students with late classes need a quiet place to study afterward.'],
        answer: 2,
        why: '晚下课的学生需要安静的学习场所，直接解释了延长开放时间的作用。另两项只介绍了背景。',
        task: '用 because 合并上面两条例句，再以“学校应该提供更多实习机会”为主题仿写一句。'
      },
      {
        title: '用细节支撑观点',
        tag: '四级',
        tip: '举例时补齐人物、行动和结果。段尾再说明例子怎样支持主题句，让三句话连成一个小段。',
        examples: [
          ['Volunteering can help students develop practical skills.', '志愿服务能帮助学生培养实用技能。'],
          ['For example, I learned to manage a budget by organizing a charity sale.', '例如，我在组织慈善义卖的过程中学会了管理预算。'],
          ['I now use that skill to plan my monthly spending.', '我现在用这项技能来规划每月开支。']
        ],
        words: [['volunteer', '自愿参加，做志愿者'], ['manage a budget', '管理预算'], ['charity sale', '慈善义卖']],
        question: '第二句在这一段里起什么作用？',
        choices: ['用具体经历支撑观点', '提出相反意见', '引入新的讨论主题'],
        answer: 0,
        why: 'For example 引出组织义卖的经历，manage a budget 具体说明第一句中的 practical skills。',
        task: '把义卖换成一次社团活动，写三句话说明自己学到的一项技能及后来的用途。'
      },
      {
        title: '给论点加上条件',
        tag: '六级',
        tip: '先承认一项真实的好处，再指出局限，最后提出针对该局限的措施。可用 while 引入让步。',
        examples: [
          ['While recorded lectures allow students to learn at their own pace, they offer few chances for immediate feedback.', '虽然录播课让学生可以按自己的节奏学习，却很少提供即时反馈的机会。'],
          ['Instructors could therefore pair recordings with live discussion sessions.', '因此，教师可以将录播课与实时讨论结合起来。']
        ],
        words: [['at one’s own pace', '按自己的节奏'], ['immediate feedback', '即时反馈'], ['pair A with B', '将 A 与 B 搭配']],
        question: 'Which measure directly addresses the drawback mentioned?',
        choices: ['Making each video longer.', 'Adding a live question-and-answer session.', 'Uploading more recordings.'],
        answer: 1,
        why: '局限是难以获得即时反馈。实时问答能直接回应这一问题，增加视频数量或长度未必有帮助。',
        task: '围绕“用手机背单词”写一段 60 至 80 词的短文，写清优势、局限和一项改进措施。'
      }
    ]
  },
  {
    title: '把中文译得自然',
    goal: '能为中文补足主语、拆分长句，并用英语解释文化概念。',
    lessons: [
      {
        title: '为中文补上主语',
        tag: '通用',
        tip: '中文可以省略动作发出者。翻译时先确定是谁在做，主体明确就补出主语，主体不重要时可考虑被动语态。',
        examples: [
          ['During the Spring Festival, many families gather for a reunion dinner.', '春节期间，常常全家人聚在一起吃年夜饭。'],
          ['Red lanterns are hung along the streets.', '街道两旁挂起了红灯笼。']
        ],
        words: [['gather', '聚集，相聚'], ['reunion dinner', '团圆饭'], ['lantern', '灯笼']],
        question: '“每年春天，这里都会种下许多树”哪种译法正确？',
        choices: ['Many trees are planted here every spring.', 'Many trees plant here every spring.', 'Many trees is planted here every spring.'],
        answer: 0,
        why: '树是被种下的，宜用被动语态。many trees 是复数，谓语用 are planted。',
        task: '先用 people 作主语，再用 red lanterns 作主语，分别翻译“节日里，人们挂起了红灯笼”。'
      },
      {
        title: '把流水句拆开',
        tag: '四级',
        tip: '一个中文长句出现多个动作时，先给每个动作配上主语。换了主语的地方可以断句，再用代词衔接。',
        examples: [
          ['The town built a new bridge last year.', '去年，镇上建了一座新桥。'],
          ['It connects the two banks of the river and makes travel easier for local residents.', '这座桥连接了河流两岸，方便了当地居民出行。']
        ],
        words: [['bridge', '桥梁'], ['bank', '河岸'], ['local resident', '当地居民']],
        question: '用 It 指代新桥时，哪句能自然接上第一句？',
        choices: ['It connect the two banks.', 'It connects the two banks.', 'It connecting the two banks.'],
        answer: 1,
        why: '桥现在仍连接两岸，用一般现在时。主语 It 是第三人称单数，谓语用 connects。',
        task: '分两句翻译“去年市里建了一座新公园，为附近居民提供了休息和运动的场所”，再检查第二句主语。'
      },
      {
        title: '向读者解释文化词',
        tag: '六级',
        tip: '读者可能不了解专名。首次提到时可保留拼音，紧接着用同位语解释它属于哪一类、有什么特征。',
        examples: [
          ['Zongzi, sticky rice dumplings wrapped in leaves, are often eaten during the Dragon Boat Festival.', '端午节期间，人们常吃粽子，这是一种用叶子包裹的糯米食品。'],
          ['The fillings vary from region to region and may include dates, beans or meat.', '馅料因地区而异，可以有枣、豆子或肉。']
        ],
        words: [['sticky rice', '糯米'], ['filling', '馅料'], ['vary from region to region', '因地区而异']],
        question: '译给不了解汤圆的读者时，哪种补充最准确？',
        choices: ['Tangyuan, a traditional painting style, …', 'Tangyuan, a kind of tea, …', 'Tangyuan, small balls made from sticky rice flour, …'],
        answer: 2,
        why: 'small balls 说明形状，made from sticky rice flour 说明原料。两个信息能帮助读者理解这个食品名称。',
        task: '选择一种家乡食品，用两句英语介绍其原料、形状和食用场合，第一句加上同位语。'
      }
    ]
  },
  {
    title: '跨题型综合训练',
    goal: '将听读笔记转成准确的英文摘要，保留关键条件和数据。',
    lessons: [
      {
        title: '听通知记限制条件',
        tag: '通用',
        tip: '把通知压缩成对象、截止时间和例外三项。听到 even if、unless 时停下来检查是否有附加条件。',
        examples: [
          ['Applications for the summer program must be submitted by noon on Friday.', '暑期项目申请须最晚于周五中午提交。'],
          ['Even if you have applied online, you must still bring your student ID to the interview.', '即使已经在网上申请，面试时仍须携带学生证。']
        ],
        words: [['submit', '提交'], ['by noon', '最晚于中午'], ['even if', '即使']],
        question: 'What should online applicants do at the interview?',
        choices: ['Submit a second application.', 'Bring their student ID.', 'Pay a program fee.'],
        answer: 1,
        why: 'even if 引出已经网上申请的情况，must still 表明携带学生证这项要求依然适用。',
        task: '请同伴读出通知，或录音后回听。用不超过 15 个英文单词记下截止时间和面试要求。'
      },
      {
        title: '读完通知写提醒',
        tag: '四级',
        tip: '先划出受影响的地点和时间，再写替代方案。地点范围保持精确，避免把局部关闭写成整栋关闭。',
        examples: [
          ['The first floor of the library will be closed for repairs on Monday.', '图书馆一楼将于周一因维修而关闭。'],
          ['Students may use the reading rooms upstairs by entering through the east door.', '学生可从东门进入，使用楼上的阅览室。']
        ],
        words: [['for repairs', '因维修'], ['reading room', '阅览室'], ['enter through', '从……进入']],
        question: '哪条提醒准确概括了通知？',
        choices: ['The whole library is closed on Monday.', 'Please use the west door on Monday.', 'Use the east door to reach the upstairs reading rooms on Monday.'],
        answer: 2,
        why: '只关闭一楼，楼上阅览室仍可使用。通知指定了东门，第三项保留了时间、入口与目的地。',
        task: '给同学写一则 35 至 50 词的英文提醒，交代维修范围、时间、可用空间和入口。'
      },
      {
        title: '准确概括研究数据',
        tag: '六级',
        tip: '描述比例的变化时，from 表示起点，to 表示终点。两个百分数直接相减得到的是百分点。',
        examples: [
          ['The share of commuters taking the bus rose from 20 percent to 25 percent in one year.', '一年中，乘公交车通勤者的占比从 20% 上升至 25%。'],
          ['The survey did not examine why travel habits changed.', '这项调查没有研究出行习惯变化的原因。']
        ],
        words: [['share', '占比'], ['percentage point', '百分点'], ['examine', '研究，考察']],
        question: 'Which statement accurately summarizes the survey?',
        choices: ['The share rose by five percentage points.', 'Bus fares fell by five percent.', 'The share rose to five percent.'],
        answer: 0,
        why: '25% 减去 20% 等于 5 个百分点。若按起点计算，相对增幅是 25%。原文未提及票价。',
        task: '用两句英文概括变化和研究局限，再假设占比从 25% 降到 22%，仿写一句。'
      }
    ]
  },
  {
    title: '限时练习与复盘',
    goal: '完成一次限时读写练习，按错误原因安排下一轮复习。',
    lessons: [
      {
        title: '辨别近义词陷阱',
        tag: '通用',
        tip: '把做错的选项和原句并排写，圈出改变信息的那个词。尤其检查动作、程度和否定。',
        examples: [
          ['The committee postponed the vote until next week.', '委员会将投票推迟到下周。'],
          ['The proposal is still under consideration.', '该提议仍在审议中。']
        ],
        words: [['postpone', '推迟'], ['cancel', '取消'], ['under consideration', '在考虑或审议中']],
        question: 'What happened to the vote?',
        choices: ['It was canceled permanently.', 'It took place yesterday.', 'It was delayed until next week.'],
        answer: 2,
        why: 'delayed 对应 postponed，投票仍有计划。canceled permanently 误把推迟理解成永久取消。',
        task: '用一分钟回忆本路线中三组易混表达，每组写一个正确句和一个容易误选的替换词，次日遮住答案重做。'
      },
      {
        title: '限时读写小练习',
        tag: '四级',
        tip: '给自己两分钟读材料，写下问题和解决办法，再用八分钟写一段建议。最后核对动词时态和拼写。',
        examples: [
          ['Students often leave the lights on when they leave empty classrooms.', '学生离开空教室时常常忘记关灯。'],
          ['A student group has suggested putting reminders beside the switches.', '一个学生团体建议在开关旁贴上提示。']
        ],
        words: [['leave the lights on', '让灯一直亮着'], ['reminder', '提示，提醒物'], ['switch', '开关']],
        question: 'Which action has the group proposed?',
        choices: ['Replacing classroom lights.', 'Posting signs near light switches.', 'Closing classrooms earlier.'],
        answer: 1,
        why: 'posting signs near light switches 是 putting reminders beside the switches 的同义改写。建议还处于提议阶段。',
        task: '按上述时间写 70 至 90 词的校园节电建议，概括问题，解释已有建议，再补充一项自己的办法。'
      },
      {
        title: '限时论证与自查',
        tag: '六级',
        tip: '先分清数据和论断。概括数据后，找出一个限制结论的条件，再说明还需要什么证据。',
        examples: [
          ['In a voluntary survey, most respondents said that flexible hours improved their productivity.', '在一项自愿参与的调查中，大多数受访者表示，弹性工时提高了自己的工作效率。'],
          ['However, only a small fraction of the staff completed the survey.', '不过，只有一小部分员工完成了调查。']
        ],
        words: [['voluntary', '自愿的'], ['respondent', '受访者'], ['a small fraction of', '……中的一小部分']],
        question: 'What is the main limitation of the evidence?',
        choices: ['The respondents may not represent the whole staff.', 'No one reported a change in productivity.', 'All staff members had to take part.'],
        answer: 0,
        why: '参与人数占比低，且员工自愿参加，回答者未必能代表全体员工。most respondents 的范围仅限受访者。',
        task: '限时 12 分钟写 90 至 110 词的英文短评，提出补充证据的办法。复查范围词、衔接和时态，为每处错误写一句改正理由。'
      }
    ]
  }
]
