export default [
  {
    title: '第一次开口',
    goal: '能打招呼、拼出自己的名字，听不清时请对方再说一次。',
    lessons: [
      {
        title: '你好，我叫林',
        tag: '口语',
        tip: '见面先说 Hi，再用 I’m 加名字。I’m 是 I am 的缩写，结尾双唇轻轻合上。',
        examples: [
          ["Hi, I'm Lin.", '你好，我叫林。'],
          ["Hello, Lin. I'm Sam.", '你好，林。我叫萨姆。'],
          ["Nice to meet you, Sam.", '很高兴认识你，萨姆。'],
          ["Nice to meet you, too.", '我也很高兴认识你。']
        ],
        words: [['hi', '你好'], ["I'm", '我是'], ['meet', '认识、见面'], ['too', '也']],
        question: '别人说 “Hi, I’m Sam.”，你想告诉他你叫林，怎么接？',
        choices: ["Bye, Sam.", "Hi, I'm Lin.", "Thank you, Lin."],
        answer: 1,
        why: 'Hi 回应问候，I’m Lin 报出自己的名字。Bye 用在告别时。',
        task: '用自己的名字打招呼，再换成对方的角色回应。合上屏幕把这段对话说两遍。'
      },
      {
        title: '拼出你的名字',
        tag: '口语',
        tip: '报姓名时先说整个词，再逐个读字母。L 和 N 结尾不同，读 N 时声音从鼻腔出来。',
        examples: [
          ["What's your last name?", '你姓什么？'],
          ["It's Lin.", '我姓林。'],
          ["How do you spell that?", '怎么拼写？'],
          ["L, I, N.", '拼作 L、I、N。']
        ],
        words: [['last name', '姓'], ['first name', '名'], ['spell', '拼写'], ['your', '你的']],
        question: '前台问 “How do you spell that?”，你要做什么？',
        choices: ['说出职业', '报出房号', '逐个念出字母'],
        answer: 2,
        why: 'spell 是拼写。按证件上的拼法逐个读字母，读完再说一次完整的姓。',
        task: '看着姓名的拼音，逐个读字母。请朋友按你读的顺序写下来，核对后再练一次。'
      },
      {
        title: '没听清也能接话',
        tag: '口语',
        tip: '用 Sorry 引起对方注意，再说需要什么。again 请对方重复，more slowly 请对方放慢语速。',
        examples: [
          ["Sorry, could you say that again?", '抱歉，可以再说一遍吗？'],
          ["Of course. My name is Alex.", '当然。我叫亚历克斯。'],
          ["A little more slowly, please.", '请再慢一点。'],
          ["Sure. Alex.", '好的。亚历克斯。']
        ],
        words: [['sorry', '抱歉'], ['again', '再一次'], ['slowly', '慢慢地'], ['please', '请']],
        question: '对方已经重复了，但你还想请他说慢点。哪句更明确？',
        choices: ['A little more slowly, please.', 'How do you spell that?', 'Nice to meet you.'],
        answer: 0,
        why: 'more slowly 直接说明希望对方放慢速度。spell 只用于询问拼法。',
        task: '模拟初次见面。先请对方重复名字，再请他放慢语速，最后叫着他的名字问好。'
      }
    ]
  },
  {
    title: '听懂数字和时间',
    goal: '能报电话号码，区分容易听混的数字，并确认见面时间。',
    lessons: [
      {
        title: '留下联系电话',
        tag: '口语',
        tip: '电话号码通常逐位念。0 可以读 zero，也可以读成字母 O 的音。两三位一组，组间停一下。',
        examples: [
          ["What's your phone number?", '你的电话号码是多少？'],
          ["It's five five five, zero one eight two.", '是 555 0182。'],
          ["Did you say eight two?", '你说的是 82 吗？'],
          ["Yes, that's right.", '对，没错。']
        ],
        words: [['phone number', '电话号码'], ['zero', '零'], ['eight', '八'], ["that's right", '没错']],
        question: '听到 “zero one eight two”，记下哪四位？',
        choices: ['0812', '0182', '1082'],
        answer: 1,
        why: '依次是 zero 零、one 一、eight 八、two 二。即使开头是零也要保留。',
        task: '编一个七位号码，分两组念出来。再扮演接听者，用 Did you say 核对最后两位。'
      },
      {
        title: '分清十五和五十',
        tag: '口语',
        tip: '单独强调数字时，fifteen 常重读后半段，末尾有鼻音 n。fifty 重读前半段。拿不准就拆成两位确认。',
        examples: [
          ["Which bus do I take?", '我要坐几路车？'],
          ["Bus fifteen.", '15 路。'],
          ["Fifteen? One five?", '十五？一、五？'],
          ["Yes, one five.", '对，一、五。']
        ],
        words: [['fifteen', '十五'], ['fifty', '五十'], ['thirteen', '十三'], ['thirty', '三十']],
        question: '对方说的是 fifty。你怎样逐位核对？',
        choices: ['Five zero?', 'One five?', 'Five one?'],
        answer: 0,
        why: 'fifty 是 50，拆开是 five zero。fifteen 才是 one five。',
        task: '交替念 13、30、15、50，每念一个数就逐位再念一次。注意末尾有没有 n。'
      },
      {
        title: '约好几点见',
        tag: '生活',
        tip: '星期前用 on，具体几点前用 at。上午用 a.m.，下午或晚上用 p.m.。确认时把日期和时间一起说。',
        examples: [
          ["Are you free on Friday?", '你周五有空吗？'],
          ["Yes. What time?", '有。几点？'],
          ["How about three thirty in the afternoon?", '下午三点半怎么样？'],
          ["Great. See you on Friday at three thirty.", '好，周五三点半见。']
        ],
        words: [['free', '有空的'], ['Friday', '星期五'], ['afternoon', '下午'], ['three thirty', '三点半']],
        question: '要表达“周五三点半”，空格中填什么？“___ Friday ___ three thirty”',
        choices: ['at / on', 'in / in', 'on / at'],
        answer: 2,
        why: 'on Friday 指周五，at three thirty 补充具体时间。',
        task: '先用英语约周五下午三点半见，再把时间换成上午十点。每次都完整确认一遍。'
      }
    ]
  },
  {
    title: '开口问路和求助',
    goal: '能礼貌问路、听懂两个连续指令，找不到路时请对方指给自己看。',
    lessons: [
      {
        title: '找最近的洗手间',
        tag: '出行',
        tip: '用 Excuse me 礼貌叫住路人，接着问 Where is 加要找的地方。Where’s 是 Where is 的缩写。',
        examples: [
          ["Excuse me, where's the restroom?", '打扰一下，洗手间在哪里？'],
          ["It's next to the elevator.", '就在电梯旁边。'],
          ["Thank you!", '谢谢！'],
          ["You're welcome.", '不客气。']
        ],
        words: [['excuse me', '劳驾、打扰一下'], ['restroom', '洗手间'], ['next to', '紧挨着'], ['elevator', '电梯']],
        question: '“It’s next to the elevator.” 表示洗手间在哪儿？',
        choices: ['电梯里', '电梯旁边', '电梯对面'],
        answer: 1,
        why: 'next to 表示紧挨着。要说在对面，可以用 across from。',
        task: '用同一句型分别问洗手间和电梯的位置，再指着身边的物品练习回答。'
      },
      {
        title: '直走再左转',
        tag: '出行',
        tip: '先抓动作 go 和 turn，再听方向。听到 then，记住后面是下一步。用手势帮助自己复述。',
        examples: [
          ["How do I get to the station?", '去车站怎么走？'],
          ["Go straight, then turn left at the lights.", '直走，然后在红绿灯处左转。'],
          ["Left at the lights?", '在红绿灯处左转？'],
          ["Yes. The station is on your right.", '对。车站在你右手边。']
        ],
        words: [['go straight', '直走'], ['turn left', '左转'], ['on your right', '在你右手边'], ['the lights', '红绿灯']],
        question: '“Go straight, then turn left.” 的第二步是什么？',
        choices: ['左转', '直走', '右转'],
        answer: 0,
        why: 'then 把两步连起来。turn left 是第二步，go straight 是第一步。',
        task: '在纸上画一条先直走再左转的路线，用手指沿线移动并说出指令。换成右转再说一次。'
      },
      {
        title: '请在地图上指一下',
        tag: '出行',
        tip: '听不懂一长串路线时，打开地图，用 Could you show me 请求对方直接指出位置。',
        examples: [
          ["I'm lost. Could you show me on the map?", '我迷路了。能在地图上指给我看吗？'],
          ["Sure. We're here, and the museum is over there.", '可以。我们在这里，博物馆在那边。'],
          ["Can I walk there?", '能走过去吗？'],
          ["Yes, it's about ten minutes on foot.", '能，步行大约十分钟。']
        ],
        words: [["I'm lost", '我迷路了'], ['show me', '指给我看'], ['map', '地图'], ['on foot', '步行']],
        question: '“About ten minutes on foot.” 具体告诉了你什么？',
        choices: ['十点开门', '票价大约十元', '步行大约十分钟'],
        answer: 2,
        why: 'about 是“大约”，minutes 表示分钟，on foot 说明出行方式。',
        task: '打开一张地图，先问博物馆怎么走，再请对方指出位置，最后问能不能步行到达。'
      }
    ]
  },
  {
    title: '从点餐到结账',
    goal: '能点自己想吃的东西，说明饮食限制，并核对账单和付款方式。',
    lessons: [
      {
        title: '来杯小拿铁',
        tag: '生活',
        tip: '点单时用 I’d like 加食物或饮料。听到 for here or to go，回答在店里用餐还是带走。',
        examples: [
          ["What can I get you?", '你想点些什么？'],
          ["I'd like a small latte, please.", '请给我一杯小拿铁。'],
          ["For here or to go?", '在这里喝还是带走？'],
          ["To go, please.", '请打包带走。']
        ],
        words: [["I'd like", '我想要'], ['small', '小份的'], ['for here', '在店内用'], ['to go', '外带']],
        question: '店员问 “For here or to go?”，你准备坐下来喝，怎么答？',
        choices: ['For here, please.', 'To go, please.', 'A large one, please.'],
        answer: 0,
        why: 'for here 表示在店里享用。A large one 是在回答要多大杯。',
        task: '想象你在柜台，点一杯小拿铁并要求外带。第二次换成大杯咖啡，在店内喝。'
      },
      {
        title: '说清食物过敏',
        tag: '生活',
        tip: '过敏时直接说 I’m allergic to 加具体食物。服务员不确定成分时，可以请他向厨房核实。',
        examples: [
          ["I'm allergic to peanuts. Does this contain peanuts?", '我对花生过敏。这里面有花生吗？'],
          ["I'm not sure.", '我不确定。'],
          ["Could you check with the kitchen, please?", '麻烦向厨房确认一下好吗？'],
          ["Of course. I'll ask the chef.", '当然，我去问厨师。']
        ],
        words: [['allergic to', '对……过敏'], ['peanuts', '花生'], ['contain', '含有'], ['check', '核实']],
        question: '哪句能清楚说明对花生过敏？',
        choices: ["I don't like peanuts.", 'I love peanuts.', "I'm allergic to peanuts."],
        answer: 2,
        why: 'allergic to 表明过敏。don’t like 只表示个人口味。',
        task: '模拟替一位对花生过敏的客人点餐。用第一人称说明过敏，询问成分，再请店员向厨房确认。'
      },
      {
        title: '核对账单再付款',
        tag: '生活',
        tip: '在餐厅用 Could we have the bill 请求结账。发现数量有误时，说出账单上的数量和实际数量。',
        examples: [
          ["Could we have the bill, please?", '麻烦给我们账单。'],
          ["Here you are.", '给您。'],
          ["It says two coffees, but we only had one.", '上面写了两杯咖啡，但我们只喝了一杯。'],
          ["Sorry, I'll fix that.", '抱歉，我来改。'],
          ["Can I pay by card?", '我可以刷卡吗？']
        ],
        words: [['bill', '账单'], ['only', '只有'], ['fix', '改正、解决'], ['pay by card', '刷卡付款']],
        question: '想问能不能刷卡，用哪一句？',
        choices: ['Could we have the bill?', 'Can I pay by card?', 'Is that for here?'],
        answer: 1,
        why: 'pay 是付款，by card 说明方式。要账单和询问支付方式是两个步骤。',
        task: '模拟用餐结束。开口要账单，指出饮品数量多算了一杯，再询问能否刷卡。'
      }
    ]
  },
  {
    title: '搭车不坐错站',
    goal: '能问清车次、站台和下车地点，并把目的地告诉司机。',
    lessons: [
      {
        title: '确认公交路线',
        tag: '出行',
        tip: '上车前用 Does this bus go to 加目的地确认方向。听到 get off at，就留意紧随其后的站名。',
        examples: [
          ["Does this bus go to the city center?", '这辆车去市中心吗？'],
          ["Yes. Get off at City Hall.", '去。在市政厅下车。'],
          ["How many stops is that?", '还有几站？'],
          ["Three stops.", '三站。']
        ],
        words: [['city center', '市中心'], ['get off', '下车'], ['stop', '车站、一站路'], ['city hall', '市政厅']],
        question: '司机说 “Get off at City Hall.”，你该怎么做？',
        choices: ['在市政厅上车', '去市政厅买票', '在市政厅下车'],
        answer: 2,
        why: 'get off 指下车，at 后面是下车的地点。上公交车用 get on。',
        task: '把目的地换成机场 the airport。先问司机这辆车去不去，再问还有几站，最后复述站数。'
      },
      {
        title: '买票找站台',
        tag: '出行',
        tip: '买火车票时，one-way 表示单程。问发车地点用 Which platform，听到数字后连同 platform 一起复述。',
        examples: [
          ["A one-way ticket to Oxford, please.", '请给我一张去牛津的单程票。'],
          ["The next train leaves at eleven.", '下一班火车十一点发车。'],
          ["Which platform does it leave from?", '从哪个站台发车？'],
          ["Platform four.", '四号站台。']
        ],
        words: [['one-way ticket', '单程票'], ['next', '下一班的'], ['leave', '出发'], ['platform', '站台']],
        question: '广播说 “The train leaves from platform six at ten.”，该去几号站台？',
        choices: ['十号', '六号', '四号'],
        answer: 1,
        why: 'platform six 指六号站台，at ten 是十点发车。注意数字前面的词。',
        task: '扮演买票人，买去牛津的单程票并询问站台。换成售票员，说出十一点、四号站台。'
      },
      {
        title: '打车到指定地点',
        tag: '出行',
        tip: '地址很长时，把手机上的地址给司机看，搭配 this address。快到时用 drop me off 说明在哪里下车。',
        examples: [
          ["Could you take me to this address?", '能送我到这个地址吗？'],
          ["Sure. It'll take about twenty minutes.", '可以。大概需要二十分钟。'],
          ["Could you drop me off by the main entrance?", '能让我在正门旁边下车吗？'],
          ["No problem.", '没问题。']
        ],
        words: [['address', '地址'], ['take', '花费时间'], ['drop me off', '让我下车'], ['main entrance', '正门']],
        question: '想让司机在这里停车让你下车，怎么说？',
        choices: ['Could you drop me off here?', 'Where is the main entrance?', 'Does this bus go there?'],
        answer: 0,
        why: 'drop me off 后面接 here，就把下车地点说清楚了。',
        task: '用手机展示一个虚构地址，模拟请司机送你过去。先确认车程，再请司机在正门让你下车。'
      }
    ]
  },
  {
    title: '独立走完机场流程',
    goal: '能办理值机、简短回答入境问题，行李没到时能描述并求助。',
    lessons: [
      {
        title: '值机和托运行李',
        tag: '旅行',
        tip: '在机场，check in 表示办理值机，check a bag 表示托运行李。听清工作人员问的是托运还是随身携带。',
        examples: [
          ["I'd like to check in for my flight to Sydney.", '我想办理去悉尼的航班值机。'],
          ["May I see your passport?", '可以看一下您的护照吗？'],
          ["Here you are. I'd like to check this bag.", '给您。我想托运这件行李。'],
          ["Please put it on the scale.", '请把它放在秤上。']
        ],
        words: [['check in', '办理值机'], ['flight', '航班'], ['passport', '护照'], ['scale', '秤']],
        question: '“I’d like to check this bag.” 在值机柜台通常表示什么？',
        choices: ['我要购买这个包', '我要托运这件行李', '我把包弄丢了'],
        answer: 1,
        why: '在值机柜台，check a bag 表示把行李交给航空公司托运。',
        task: '想象站在值机柜台，报出目的地，递上护照，再表示自己有一件行李需要托运。'
      },
      {
        title: '说明来意和停留时间',
        tag: '旅行',
        tip: '听到 purpose 就说来访原因，听到 how long 就说停留时长。练习时替换成自己的真实计划。',
        examples: [
          ["What's the purpose of your visit?", '您此行的目的是什么？'],
          ["I'm here on vacation.", '我是来度假的。'],
          ["How long are you staying?", '您会停留多久？'],
          ["I'm staying for ten days.", '我会停留十天。']
        ],
        words: [['purpose', '目的'], ['visit', '到访'], ['on vacation', '度假'], ['how long', '多久']],
        question: '假设你将停留一周。听到 “How long are you staying?” 应答什么？',
        choices: ["I'm staying for a week.", "I'm on vacation.", "I'm staying at a hotel."],
        answer: 0,
        why: 'for a week 表示持续一周。at a hotel 回答的是住在哪里。',
        task: '分别扮演工作人员和旅客。询问来意和停留多久，再用两句完整的话如实作答。'
      },
      {
        title: '行李没有到',
        tag: '旅行',
        tip: '用 My bag didn’t arrive 报告情况。描述行李时从大小、颜色说起，再补一个容易识别的特征。',
        examples: [
          ["My bag didn't arrive. Can you help me?", '我的行李没到。您能帮我吗？'],
          ["What does it look like?", '它是什么样子的？'],
          ["It's a large black suitcase with a red strap.", '是一个带红色绑带的黑色大行李箱。'],
          ["Do you have your baggage receipt?", '您有行李托运凭证吗？']
        ],
        words: [['arrive', '到达'], ['suitcase', '行李箱'], ['strap', '绑带'], ['baggage receipt', '行李托运凭证']],
        question: '工作人员问 “What does it look like?”，哪句最有用？',
        choices: ["I'm here for a week.", "It didn't arrive.", "It's a small blue suitcase."],
        answer: 2,
        why: 'look like 在这里询问外观。大小、颜色和行李类型可以帮助辨认。',
        task: '用英语报告行李没到。看看自己的包，不看例句说出大小、颜色和一个独特之处。'
      }
    ]
  },
  {
    title: '住酒店也能应对',
    goal: '能凭预订入住、提出房间需求，并确认退房和寄存安排。',
    lessons: [
      {
        title: '用预订姓名入住',
        tag: '旅行',
        tip: '在酒店也可以用 check in。说 I have a reservation under 加预订姓名，把证件上的名字准备好。',
        examples: [
          ["Hello. I'd like to check in.", '你好，我想办理入住。'],
          ["What name is the reservation under?", '预订用的是什么名字？'],
          ["It's under Lin Wei. That's L, I, N.", '是林伟。姓的拼法是 L、I、N。'],
          ["I've found it. You're staying for two nights.", '找到了。您住两晚。']
        ],
        words: [['reservation', '预订'], ['under', '以……的名义'], ['night', '晚'], ['check in', '办理入住']],
        question: '“What name is the reservation under?” 问的是什么？',
        choices: ['入住几晚', '房间号码', '预订使用的姓名'],
        answer: 2,
        why: 'under 在这里指登记在谁的名下。提供预订时用的姓名即可。',
        task: '报出预订姓名，拼一遍姓，再说你准备住几晚。尽量在十五秒内说完整。'
      },
      {
        title: '请前台送毛巾',
        tag: '旅行',
        tip: '打给前台时先报房号。用 Could I have 加数量和物品，extra 表示额外需要的。',
        examples: [
          ["Hi, this is room three oh five.", '你好，这里是 305 房。'],
          ["How can I help?", '有什么可以帮您？'],
          ["Could I have two extra towels, please?", '能再给我两条毛巾吗？'],
          ["Sure. We'll bring them up in ten minutes.", '可以。我们十分钟后送上来。']
        ],
        words: [['room', '房间'], ['extra', '额外的'], ['towel', '毛巾'], ['bring', '带来、送来']],
        question: '前台说 “We’ll bring them up in ten minutes.”，接下来会怎样？',
        choices: ['十分钟后送到房间', '十点去前台取', '要再付十元'],
        answer: 0,
        why: 'bring them up 指送上楼来。in ten minutes 在这里表示十分钟之后。',
        task: '给前台打一个模拟电话。先报 406 房，再要一条毛巾。注意把 two extra towels 换成 an extra towel。'
      },
      {
        title: '退房后寄存行李',
        tag: '旅行',
        tip: '先问几点退房，再用 until 说明要把行李寄存到几点。取行李时说 pick up my bags。',
        examples: [
          ["What time is checkout?", '几点退房？'],
          ["By eleven in the morning.", '最晚上午十一点。'],
          ["Could I leave my bags here until four?", '我能把行李寄存在这里到四点吗？'],
          ["Of course. Keep this ticket.", '当然。请留好这张凭条。']
        ],
        words: [['checkout', '退房'], ['by eleven', '最晚十一点'], ['until', '直到'], ['pick up', '取走']],
        question: '哪句表示“五点来取包”？',
        choices: ["I'll check out at five.", "I'll pick up my bags at five.", "I'll check in at five."],
        answer: 1,
        why: 'pick up my bags 表示取走行李。check out 是办理退房。',
        task: '先询问退房时间，再请求把行李寄存到下午五点。模拟回来取包，说明自己的来意。'
      }
    ]
  },
  {
    title: '自己买东西和退换',
    goal: '能在商店问价格、试穿并提出换货或退款请求。',
    lessons: [
      {
        title: '问清单价和总价',
        tag: '购物',
        tip: '问一件东西用 How much is this，问多件用 How much are these。each 是每件，in total 是合起来。',
        examples: [
          ["How much are these postcards?", '这些明信片多少钱？'],
          ["Two dollars each.", '每张两美元。'],
          ["So that's six dollars for three?", '那三张是六美元，对吗？'],
          ["That's right.", '对。']
        ],
        words: [['how much', '多少钱'], ['postcard', '明信片'], ['each', '每个、每件'], ['in total', '总共']],
        question: '“Three dollars each.” 买两件商品的标价合计是多少？',
        choices: ['六美元', '两美元', '三美元'],
        answer: 0,
        why: 'each 指每件，单价三美元，两件就是六美元。',
        task: '指着一件物品问价，再指着多件物品问价。假设每件四美元，买两件，用英语确认总价。'
      },
      {
        title: '试穿合适的尺码',
        tag: '购物',
        tip: '拿着衣服问 Can I try this on。觉得紧就说 too tight，接着问店员有没有大一码的。',
        examples: [
          ["Can I try this on?", '我能试穿这件吗？'],
          ["Sure. The fitting rooms are over there.", '可以。试衣间在那边。'],
          ["It's a bit too tight. Do you have a larger size?", '有点太紧了。有大一点的尺码吗？'],
          ["Let me check.", '我帮你看看。']
        ],
        words: [['try on', '试穿'], ['fitting room', '试衣间'], ['tight', '紧的'], ['a larger size', '大一点的尺码']],
        question: '试穿后觉得太大，想换小一点的尺码，怎么问？',
        choices: ['Do you have a larger size?', 'Do you have a smaller size?', 'Where is the fitting room?'],
        answer: 1,
        why: 'smaller 是更小的，larger 是更大的。替换这个词就能调整尺码。',
        task: '先提出试穿。第一轮说太紧，问有没有大一点的。第二轮说 too big，再问有没有小一点的。'
      },
      {
        title: '凭小票申请退款',
        tag: '购物',
        tip: '售后先用 I’d like to return this 说明来意，再简单解释原因。refund 指退钱，exchange 指换货。',
        examples: [
          ["I'd like to return this shirt. It doesn't fit.", '我想退这件衬衫。尺码不合适。'],
          ["Do you have the receipt?", '您有小票吗？'],
          ["Yes, here it is. Could I get a refund?", '有，在这里。可以退款吗？'],
          ["Let me check our return policy.", '我查一下我们的退货规定。']
        ],
        words: [['return', '退回'], ['receipt', '购物小票'], ['refund', '退款'], ['exchange', '换货']],
        question: '你希望保留同款衣服，换另一个尺码，应该说哪句？',
        choices: ['Could I get a refund?', 'Could I get a receipt?', 'Could I exchange this for a different size?'],
        answer: 2,
        why: 'exchange this for 表示把手上这件换成另一件。different size 指不同尺码。',
        task: '拿一件衣服扮演顾客，说明尺码不合适，出示小票，再分别练习要求退款和换货。'
      }
    ]
  },
  {
    title: '应对通信和财物问题',
    goal: '能询问流量套餐、报告遗失物品，并向银行说明需要冻结卡片。',
    lessons: [
      {
        title: '选一张上网卡',
        tag: '生活',
        tip: '买上网卡时分别问两个问题。How much data 问流量有多少，How long 问有效期有多长。',
        examples: [
          ["How much data does this SIM card include?", '这张手机卡包含多少流量？'],
          ["Ten gigabytes.", '十个 G。'],
          ["How long is it valid for?", '有效期多久？'],
          ["It's valid for thirty days.", '有效期三十天。']
        ],
        words: [['SIM card', '手机卡'], ['data', '移动数据流量'], ['gigabyte', '吉字节，GB'], ['valid for', '在某段时间内有效']],
        question: '想确认这张卡能用几天，应该问什么？',
        choices: ['How much is it?', 'How much data does it include?', 'How long is it valid for?'],
        answer: 2,
        why: 'how long 询问持续时间，valid for 与一段时间搭配，表示有效期。',
        task: '扮演顾客，依次询问价格、流量和有效期。换成店员，用十美元、十个 G、三十天回答。'
      },
      {
        title: '找回落在车上的钱包',
        tag: '求助',
        tip: '用 I left 加物品和地点，说明东西落在哪儿。再补上时间、颜色和其他特征，方便工作人员寻找。',
        examples: [
          ["I think I left my wallet on the bus.", '我可能把钱包落在公交车上了。'],
          ["Which bus were you on?", '你坐的是几路车？'],
          ["Bus fifteen, around nine this morning.", '今天上午九点左右的 15 路车。'],
          ["Can you describe the wallet?", '你能描述一下钱包吗？'],
          ["It's brown with a small gold star.", '它是棕色的，上面有颗金色小星星。']
        ],
        words: [['left', '落下了，leave 的过去式'], ['wallet', '钱包'], ['around', '大约'], ['describe', '描述']],
        question: '“I left my phone in a taxi.” 表示什么？',
        choices: ['我把手机落在出租车里了', '我在出租车里打了电话', '我用手机叫了车'],
        answer: 0,
        why: 'left 后面接物品和地点，表示把某样东西遗落在某处。in a taxi 是在出租车里。',
        task: '模拟联系失物招领处。说出遗失的物品、乘坐的车次和大概时间，再描述一个明显特征。'
      },
      {
        title: '向银行报告丢卡',
        tag: '求助',
        tip: '联系银行官方客服时，先说发生了什么，再说想采取的措施。freeze my card 表示冻结卡片。',
        examples: [
          ["I've lost my bank card. Could you freeze it?", '我把银行卡弄丢了。能帮我冻结吗？'],
          ["Is it a credit card or a debit card?", '是信用卡还是借记卡？'],
          ["It's a debit card.", '是借记卡。'],
          ["I'll need to verify your identity first.", '我需要先核实您的身份。']
        ],
        words: [['lost', '遗失了'], ['freeze', '冻结'], ['credit card', '信用卡'], ['debit card', '借记卡']],
        question: '想请银行冻结信用卡，哪句说清了动作和卡种？',
        choices: ["I've lost my wallet.", 'Could you freeze my credit card?', 'Could you freeze my debit card?'],
        answer: 1,
        why: 'freeze 指冻结，credit card 是信用卡。debit card 是借记卡。',
        task: '只用虚构信息模拟一通电话。报告丢卡，要求冻结，再说出卡种。练习时不报真实卡号和密码。'
      }
    ]
  },
  {
    title: '身体不适时求助',
    goal: '能预约就诊、描述不适，紧急时能说清位置和需要的帮助。',
    lessons: [
      {
        title: '预约看医生',
        tag: '生活',
        tip: '用 make an appointment 表示预约。看医生可以说 see a doctor，想当天就诊就加 today。',
        examples: [
          ["I'd like to make an appointment to see a doctor.", '我想预约看医生。'],
          ["When would you like to come in?", '您想什么时候过来？'],
          ["Is there anything available today?", '今天还有空的时段吗？'],
          ["We have an opening at two this afternoon.", '今天下午两点有空位。']
        ],
        words: [['appointment', '预约'], ['doctor', '医生'], ['available', '有空的、可用的'], ['opening', '可预约的空档']],
        question: '诊所说 “We have an opening at two this afternoon.”，什么时候能约？',
        choices: ['明天下午两点', '今天下午两点', '今天上午十点'],
        answer: 1,
        why: 'this afternoon 是今天下午，at two 是两点。opening 在这里指空出的时段。',
        task: '模拟致电诊所，先请求预约，再问今天有没有时间。听到下午两点后，复述时间并确认。'
      },
      {
        title: '说清哪里不舒服',
        tag: '求助',
        tip: '用 I have a 加症状。被问到 how long 时，for 后加一段时间，since 后加开始的时间点。',
        examples: [
          ["I have a sore throat and a cough.", '我嗓子疼，还咳嗽。'],
          ["How long have you had these symptoms?", '这些症状持续多久了？'],
          ["For two days. I've also had a headache since this morning.", '两天了。今天早上起还开始头痛。'],
          ["Do you have any allergies?", '您有过敏史吗？']
        ],
        words: [['sore throat', '喉咙痛'], ['cough', '咳嗽'], ['headache', '头痛'], ['since', '自从']],
        question: '“我咳嗽三天了。” 哪个表达准确？',
        choices: ["I've had a cough for three days.", "I've had a headache for three days.", "I've had a cough since this morning."],
        answer: 0,
        why: 'cough 表示咳嗽。for three days 指持续三天，since this morning 指从今天早上开始。',
        task: '模拟就诊，任选两个症状，说清各自持续了多久。再练一句说明自己是否有过敏史的话。'
      },
      {
        title: '紧急时说出位置',
        tag: '求助',
        tip: '紧急求助用短句。说清需要哪种帮助，报出街道、门牌号和附近地标，再说明发生的情况。',
        examples: [
          ["We need an ambulance.", '我们需要一辆救护车。'],
          ["What's your exact location?", '您的确切位置在哪里？'],
          ["We're at twenty Park Street, outside the library.", '我们在公园街 20 号，图书馆外面。'],
          ["What happened?", '发生什么事了？'],
          ["A man fell. He's awake, but he can't stand up.", '一位男士摔倒了。他醒着，但站不起来。']
        ],
        words: [['ambulance', '救护车'], ['location', '位置'], ['outside', '在……外面'], ['awake', '醒着的']],
        question: '接线员问 “What’s your exact location?”，哪句最直接？',
        choices: ["He's awake.", 'We need help.', "We're outside the library at twenty Park Street."],
        answer: 2,
        why: 'exact location 指确切位置。街道门牌和地标能帮助对方找到你。',
        task: '只做口头模拟，使用虚构地址。练习请求救护车、说明具体位置和描述现场情况，句与句之间稍停。'
      }
    ]
  },
  {
    title: '和新朋友聊几句',
    goal: '能从共同兴趣聊起，发出邀请，没空时也能礼貌回应。',
    lessons: [
      {
        title: '聊聊周末爱好',
        tag: '社交',
        tip: '说完自己的爱好，用 What about you 把话题递给对方。听到共同爱好时，先说 Me too 再追问细节。',
        examples: [
          ["What do you do on weekends?", '你周末一般做什么？'],
          ["I like hiking. What about you?", '我喜欢徒步。你呢？'],
          ["Me too! Where do you usually go?", '我也是！你通常去哪里？'],
          ["There's a nice trail near my place.", '我家附近有条不错的步道。']
        ],
        words: [['on weekends', '在周末'], ['hiking', '徒步'], ['usually', '通常'], ['trail', '步道']],
        question: '朋友说喜欢徒步。你也喜欢，想接着问地点，怎么说？',
        choices: ['Me too! Where do you usually go?', 'How often do you go?', 'When did you start?'],
        answer: 0,
        why: 'Me too 表示有同感，where 问地点。how often 问频率，when 问时间。',
        task: '说出一个自己的爱好，用 What about you 反问。假设对方也喜欢，接着问他平时去哪儿。'
      },
      {
        title: '约朋友喝咖啡',
        tag: '社交',
        tip: '用 Would you like to 加动作发出邀请。对方答应后，把时间和碰头地点说具体。',
        examples: [
          ["Would you like to get coffee on Saturday?", '周六想一起喝杯咖啡吗？'],
          ["I'd love to. Where should we meet?", '好啊。我们在哪儿见？'],
          ["Let's meet outside the library at ten.", '我们十点在图书馆外面见吧。'],
          ["Sounds good. See you then!", '好呀。到时见！']
        ],
        words: [['get coffee', '去喝咖啡'], ["I'd love to", '我很乐意'], ['outside', '在……外面'], ['library', '图书馆']],
        question: '朋友说 “Let’s meet outside the library at ten.”，你应该在哪里等？',
        choices: ['图书馆里', '咖啡店里', '图书馆外面'],
        answer: 2,
        why: 'outside the library 明确了碰头地点。喝咖啡是见面后的活动。',
        task: '用英语邀请朋友周六喝咖啡，约在车站外见面。再扮演朋友，用一句话确认时间和地点。'
      },
      {
        title: '这次没空，换一天吧',
        tag: '社交',
        tip: '先感谢对方邀请，再简短说明没空。如果想另约，用 How about 加一个方便的时间。',
        examples: [
          ["Do you want to join us for dinner tonight?", '今晚想和我们一起吃饭吗？'],
          ["Thanks for asking, but I have to work late.", '谢谢你邀请我，不过我得加班。'],
          ["How about tomorrow night?", '明天晚上怎么样？'],
          ["That works for me.", '我可以。']
        ],
        words: [['join us', '加入我们'], ['tonight', '今晚'], ['work late', '工作到很晚'], ['tomorrow night', '明晚']],
        question: '你得加班，但想约明晚一起吃饭，怎么提议？',
        choices: ["See you tonight!", "How about tomorrow night?", "What did you have for dinner?"],
        answer: 1,
        why: 'How about 后面跟时间就能提出新建议。tonight 指今晚，tomorrow night 才是明晚。',
        task: '模拟接到晚餐邀请，先道谢，再说明今晚要加班，最后主动提议周五晚上见。'
      }
    ]
  },
  {
    title: '入职第一周',
    goal: '能向新同事介绍自己的岗位，聊日常工作并询问办公流程。',
    lessons: [
      {
        title: '介绍部门和职责',
        tag: '职场',
        tip: '先用 I work in 加部门或领域，再用 I 加一个动作说明平时做什么，两句就能介绍岗位。',
        examples: [
          ["Hi, I'm Lin. I'm new here.", '你好，我叫林。我刚来。'],
          ["Welcome! Which team are you on?", '欢迎！你在哪个团队？'],
          ["I work in sales. I help customers choose products.", '我在销售部，帮客户选产品。'],
          ["Great! I work in customer service.", '太好了！我在客服部。']
        ],
        words: [['sales', '销售'], ['customers', '客户'], ['choose', '选择'], ['customer service', '客户服务']],
        question: '同事问 “Which team are you on?”，哪句直接回答了问题？',
        choices: ["I'm new here.", 'I start at nine.', 'I work in sales.'],
        answer: 2,
        why: 'which team 询问所属团队。sales 说明部门，start at nine 说的是上班时间。',
        task: '假设你第一天到销售部报到，依次说出姓名、部门和一项职责，再问对方在哪个团队。'
      },
      {
        title: '聊一天的安排',
        tag: '职场',
        tip: '用 usually 说平时的习惯。讲两件事时，可用 first 和 then 把先后顺序说清楚。',
        examples: [
          ["What time do you usually start work?", '你平时几点开始工作？'],
          ["I usually start at nine.", '我通常九点开始。'],
          ["What do you do first?", '你先做什么？'],
          ["First I check my email. Then I call customers.", '我先查看邮件，再给客户打电话。']
        ],
        words: [['start work', '开始工作'], ['first', '首先'], ['check my email', '查看我的邮件'], ['then', '然后']],
        question: '“First I check my email. Then I call customers.” 哪件事先做？',
        choices: ['查看邮件', '给客户打电话', '参加会议'],
        answer: 0,
        why: 'first 引出第一件事，then 后面才是接下来的安排。',
        task: '说出自己通常几点上班。再用 First 和 Then 说出早上做的两件事，交换顺序重说一遍。'
      },
      {
        title: '请同事示范一次',
        tag: '职场',
        tip: '想学会一个操作，用 Could you show me how to 加动作。跟着做一遍，再用 Like this 确认。',
        examples: [
          ["Could you show me how to use the printer?", '能教我怎么用打印机吗？'],
          ["Sure. Tap your card here first.", '可以。先把你的卡在这里碰一下。'],
          ["Like this?", '这样吗？'],
          ["Yes. Now press the green button.", '对。现在按绿色按钮。']
        ],
        words: [['printer', '打印机'], ['tap your card', '把卡贴近感应区'], ['press', '按下'], ['button', '按钮']],
        question: '你想学会操作打印机，哪句最适合请同事示范？',
        choices: ['Where is the printer?', 'Could you show me how to use the printer?', 'Could you print this for me?'],
        answer: 1,
        why: 'show me how to 是请人教方法。print this for me 是请人代为打印。',
        task: '一人分饰两角，先求助，再边做手势边说刷卡和按按钮两个步骤，中间用 Like this 确认动作。'
      }
    ]
  },
  {
    title: '在会议里说清楚',
    goal: '能汇报进度、核对截止时间，并和同事商量分工。',
    lessons: [
      {
        title: '用三句话报进度',
        speakers: 'ABBB',
        tag: '职场',
        tip: '用 I finished 说已完成的事，I’m working on 说手头的事，I’ll 说接下来准备做什么。',
        examples: [
          ["How's the report going?", '报告进展怎么样？'],
          ["I finished the first part yesterday.", '我昨天完成了第一部分。'],
          ["I'm working on the charts now.", '我现在正在做图表。'],
          ["I'll send you a draft this afternoon.", '今天下午我会发你一份初稿。']
        ],
        words: [['report', '报告'], ['finished', '完成了'], ['charts', '图表'], ['draft', '初稿']],
        question: '哪句描述的是正在进行的工作？',
        choices: ["I'm working on the charts now.", 'I finished the first part.', "I'll send you a draft."],
        answer: 0,
        why: 'I’m working on 与 now 一起说明当前进度。finished 指过去，I’ll 表示接下来的行动。',
        task: '假设你昨天做好图表，今天正写报告，明天发初稿。用三个不同的开头口头汇报。'
      },
      {
        title: '确认最晚几点交',
        tag: '职场',
        tip: '听到 by 加时间，意思是最晚到这个时间。时间不够具体时，先追问，再复述完整期限。',
        examples: [
          ["Could you send me the file by Friday?", '最晚周五能把文件发给我吗？'],
          ["What time on Friday?", '周五几点？'],
          ["By noon, please.", '麻烦最晚中午十二点发来。'],
          ["Got it. I'll send it by noon on Friday.", '明白了。我最晚周五中午发给你。']
        ],
        words: [['file', '文件'], ['by noon', '最晚中午十二点'], ['send', '发送'], ['got it', '明白了']],
        question: '同事要求 “by noon on Friday”，哪种安排符合要求？',
        choices: ['周五下午三点发', '周五上午十一点发', '周六上午九点发'],
        answer: 1,
        why: 'by noon on Friday 把截止时间定在周五中午十二点，提前发也可以。',
        task: '模拟同事只说周五要文件。先追问具体时间，再把周五下午三点这一期限完整复述出来。'
      },
      {
        title: '商量谁来做什么',
        tag: '职场',
        tip: '用 Can you 加动作请同事承担一件事，再用 I can 或 I’ll 说自己能做什么。最后复述分工。',
        examples: [
          ["Can you take notes during the meeting?", '开会时你能做记录吗？'],
          ["Sure. Who's going to lead the discussion?", '可以。谁来主持讨论？'],
          ["I'll do that. Can you email everyone the notes afterward?", '我来主持。会后你能把记录发邮件给大家吗？'],
          ["Yes, I'll take notes and send them out.", '可以，我来做记录并发给大家。']
        ],
        words: [['take notes', '做记录'], ['during', '在……期间'], ['lead the discussion', '主持讨论'], ['afterward', '之后']],
        question: '你答应 “I’ll take notes and send them out.”，需要完成哪两件事？',
        choices: ['主持和记录', '主持和发邮件', '做记录和分发记录'],
        answer: 2,
        why: 'take notes 是做记录，them 指前面的 notes，send them out 就是把记录发给大家。',
        task: '假设你负责主持，请同事做记录并在会后发给大家。再交换角色，用一句话确认自己的两项任务。'
      }
    ]
  },
  {
    title: '打电话和改约',
    goal: '能在电话里自报家门、请人回电，并确认更改后的预约。',
    lessons: [
      {
        title: '电话里找人',
        tag: '口语',
        tip: '打电话先说 This is 加名字。想找某个人，用 Could I speak to 加对方的名字。',
        examples: [
          ["Good morning. Park Dental Clinic.", '早上好，这里是公园牙科诊所。'],
          ["Hi, this is Lin Chen. Could I speak to Alex, please?", '你好，我是陈林。请问能让亚历克斯接电话吗？'],
          ["One moment, please. I'll put you through.", '请稍等，我帮您转接。'],
          ["Thank you. I'll hold.", '谢谢，我等着。']
        ],
        words: [['this is', '我是（电话用语）'], ['speak to', '和……通话'], ['put you through', '为你转接'], ['hold', '等候、不挂断']],
        question: '接线员说 “I’ll put you through.”，接下来你应该怎么做？',
        choices: ['立即挂断', '在线等候转接', '重复预约日期'],
        answer: 1,
        why: 'put you through 表示帮你转接。可以说 I’ll hold 表示自己会在线等候。',
        task: '假装拨通诊所电话，先报自己的名字，再找 Alex。听到对方要转接，礼貌回应。'
      },
      {
        title: '请对方回个电话',
        tag: '口语',
        tip: '想让某人回电，用 Could you ask 加人，再接 to call me back。留下号码时逐位慢读。',
        examples: [
          ["Alex is out. Can I take a message?", '亚历克斯出去了。需要我帮您留言吗？'],
          ["Could you ask Alex to call me back after two?", '能请亚历克斯两点后给我回电话吗？'],
          ["Sure. What's the best number to reach you?", '可以。打哪个号码最方便联系您？'],
          ["You can reach me at five five five, zero one six three.", '可以打 555 0163 联系我。']
        ],
        words: [['out', '外出'], ['take a message', '帮忙记口信'], ['call me back', '给我回电'], ['reach me', '联系到我']],
        question: '“Call me back after two.” 希望对方什么时候回电？',
        choices: ['两点前', '两分钟后', '两点后'],
        answer: 2,
        why: '这里的 two 指两点。after two 是两点之后，两分钟后要说 in two minutes。',
        task: '请接线员转告 Alex 下午四点后回电。编一个七位电话号码，分组念两遍。'
      },
      {
        title: '把预约改到周四',
        tag: '生活',
        tip: '用 move 加预约，再接 from 原时间和 to 新时间。挂电话前，把星期和具体时刻一起核对。',
        examples: [
          ["I'd like to move my appointment from Tuesday to Thursday.", '我想把预约从周二改到周四。'],
          ["We have an opening at four on Thursday afternoon.", '周四下午四点有空位。'],
          ["That works. So I'm booked for Thursday at four, right?", '可以。确认一下，我约的是周四四点，对吗？'],
          ["That's right. See you then.", '没错。到时候见。']
        ],
        words: [['appointment', '预约'], ['move', '改期'], ['opening', '空余时段'], ['booked', '已预约的']],
        question: '“Move my appointment from Tuesday to Thursday.” 你想改到哪天？',
        choices: ['周四', '周二', '周三'],
        answer: 0,
        why: 'from 后是原日期 Tuesday，to 后是想改到的新日期 Thursday。',
        task: '模拟给诊所打电话，先报姓名，再把周二的预约改到周五上午十点，最后重复新时间。'
      }
    ]
  },
  {
    title: '租房和报修',
    goal: '能询问房租包含哪些费用，描述故障并约好上门维修的时间。',
    lessons: [
      {
        title: '问清每月房租',
        tag: '生活',
        tip: '先用 How much 问金额，再用 Does that include 加具体费用。听到 extra 就要把这项费用另算。',
        examples: [
          ["How much is the rent per month?", '每月租金是多少？'],
          ["It's nine hundred dollars.", '九百美元。'],
          ["Does that include water and electricity?", '包含水电费吗？'],
          ["Water is included, but electricity is extra.", '包含水费，电费另付。']
        ],
        words: [['rent', '租金'], ['per month', '每月'], ['electricity', '电'], ['extra', '额外收费的']],
        question: '听到 “Water is included, but electricity is extra.”，还需要另付什么？',
        choices: ['水费和电费', '水费', '电费'],
        answer: 2,
        why: 'included 表示已经包含，extra 表示需要另付。but 后面指出了例外。',
        task: '扮演看房人，问月租、水费和电费。再换成房东，回答月租九百美元，水费包含在内，电费另付。'
      },
      {
        title: '厨房水槽漏水了',
        tag: '生活',
        tip: '报修先说房号，再说地点和问题。现在仍在漏水可以说 is leaking，补充开始时间能让对方了解情况。',
        examples: [
          ["Hi, I'm in apartment twelve. The kitchen sink is leaking.", '你好，我住在 12 号公寓。厨房水槽漏水了。'],
          ["When did it start?", '什么时候开始的？'],
          ["This morning. There's water on the floor.", '今天早上。地板上有水。'],
          ["I'll call a plumber now.", '我现在就联系水管工。']
        ],
        words: [['apartment', '公寓'], ['kitchen sink', '厨房水槽'], ['leaking', '正在漏水'], ['plumber', '水管工']],
        question: '房东问 “When did it start?”，哪句回答了他的问题？',
        choices: ['This morning.', 'In the kitchen.', 'Apartment twelve.'],
        answer: 0,
        why: 'when 问开始时间。in the kitchen 和 apartment twelve 说的都是地点。',
        task: '假设你住 15 号公寓。向房东报告厨房水槽从昨晚开始漏水，并说明地板上有水。'
      },
      {
        title: '约好上门时间',
        tag: '生活',
        tip: 'between A and B 表示一段时间。若这段时间不方便，用 Could you come after 加能接待的时刻。',
        examples: [
          ["I can come between two and four today.", '我今天两点到四点之间能来。'],
          ["I'll be at work. Could you come after five?", '我那时在上班。能五点以后来吗？'],
          ["How about five thirty?", '五点半怎么样？'],
          ["Perfect. Please call me when you arrive.", '太好了。到了请打我电话。']
        ],
        words: [['between', '在……之间'], ['at work', '在上班'], ['after five', '五点以后'], ['arrive', '到达']],
        question: '维修人员最初说 “between two and four”，他可能几点到？',
        choices: ['一点半', '三点', '四点半'],
        answer: 1,
        why: 'between two and four 表示两点到四点之间。三点落在这段时间里。',
        task: '先复述维修人员给的时段，再说明自己在上班，改约五点半，并请对方到了打电话。'
      }
    ]
  },
  {
    title: '独立应对计划变化',
    goal: '能在航班取消、赴约迟到和朋友重逢三个场景里独立完成多轮对话。',
    lessons: [
      {
        title: '航班取消后改签',
        tag: '出行',
        tip: '先说明航班取消，再用 Could you rebook me 提出改签需求。听到新安排后，追问到达时间。',
        examples: [
          ["My flight to Boston was canceled. Could you rebook me on the next flight?", '我去波士顿的航班取消了。能帮我改签到下一班吗？'],
          ["We have a seat on the six o'clock flight.", '六点的航班还有一个座位。'],
          ["What time does it arrive in Boston?", '几点到波士顿？'],
          ["It lands at eight fifteen this evening.", '今晚八点十五分落地。']
        ],
        words: [['flight', '航班'], ['canceled', '被取消的'], ['rebook', '重新预订、改签'], ['land', '降落']],
        question: '你要告诉接机的朋友预计几点到。根据对话，应报哪个时间？',
        choices: ['晚上八点十五分', '下午六点', '早上八点十五分'],
        answer: 0,
        why: 'six o’clock 指航班出发时间。lands 指落地，this evening 说明是晚上。',
        task: '遮住例句，模拟去柜台说明航班取消、要求改签、追问落地时间。最后把新到达时间告诉接机的朋友。'
      },
      {
        title: '来不及准时赴约',
        tag: '生活',
        tip: '用 I’m running late 说明要迟到，再说预计几点能到。若对方有时间限制，主动询问是否要改约。',
        examples: [
          ["I'm sorry, I'm running late for my ten o'clock appointment.", '抱歉，我十点的预约要迟到了。'],
          ["What time can you get here?", '你几点能到？'],
          ["About ten twenty. Do I need to reschedule?", '大约十点二十。需要改约吗？'],
          ["We can still see you if you're here by ten thirty.", '如果最晚十点半能到，我们还可以接待你。']
        ],
        words: [['run late', '要迟到'], ['get here', '到这里'], ['reschedule', '重新安排时间'], ['by ten thirty', '最晚十点半']],
        question: '根据 “if you’re here by ten thirty”，预计十点二十到，还能按这次预约办理吗？',
        choices: ['必须当天十点前到', '必须换到另一天', '可以，十点二十仍在允许范围内'],
        answer: 2,
        why: 'if 引出接待条件，by ten thirty 表示最晚十点半。十点二十比这个时间早十分钟。',
        task: '先为迟到致歉并报预计到达时间。假设路况变差，十点四十才能到，再打一次电话，请求改约。'
      },
      {
        title: '和老朋友聊近况',
        tag: '社交',
        tip: '用 How have you been 问一段时间以来的近况。回答时加一件最近发生的事，再顺着话题追问或相约。',
        examples: [
          ["Good to see you again! How have you been?", '很高兴又见到你！最近怎么样？'],
          ["Pretty good. I moved here last month and started a new job.", '挺好的。我上个月搬到这里，换了份工作。'],
          ["How do you like it so far?", '到目前为止，你觉得新工作怎么样？'],
          ["I like it. Let's catch up over lunch on Friday.", '我挺喜欢的。周五一起吃午饭，聊聊近况吧。']
        ],
        words: [['pretty good', '挺好的'], ['last month', '上个月'], ['so far', '到目前为止'], ['catch up', '叙旧、聊近况']],
        question: '朋友问 “How have you been?”，怎么回答能自然分享近况？',
        choices: ['At the station.', 'Pretty good. I started a new job.', 'At ten thirty.'],
        answer: 1,
        why: '先用 Pretty good 说自己的状态，再聊新工作，朋友就能顺着这个细节接话。',
        task: '不看例句，模拟一分钟重逢对话。互相问候，分享一件近事，追问一个细节，再约好下次见面的时间和地点。'
      }
    ]
  }
]
