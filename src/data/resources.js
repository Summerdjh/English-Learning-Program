// checked 记录实际打开并核对目标页的日期，null 表示尚未在线核对。
export default [
  {
    track: 'cet',
    title: '四六级考试大纲与题型',
    provider: '教育部教育考试院',
    url: 'https://cet.neea.edu.cn/',
    description: '在考试大纲或考试内容中选择四级或六级，记录各部分的题型和时间。按自己的薄弱项安排本周练习。',
    checked: null
  },
  {
    track: 'cet',
    title: '四级基础词汇表',
    provider: 'mahavivo · 社区整理',
    url: 'https://github.com/mahavivo/english-wordlists/blob/master/CET4_edited.txt',
    description: '从本周阅读中挑 5 个生词，查音标和词义。次日遮住中文，用每个词口头造句。',
    checked: '2026-12-17'
  },
  {
    track: 'cet',
    title: '六级词汇与一词多义',
    provider: 'mahavivo · 社区整理',
    url: 'https://github.com/mahavivo/english-wordlists/blob/master/CET6_edited.txt',
    description: '找 3 个有多种释义的动词，先判断它们在阅读材料中的意思，再用另一种意思各写一句话。',
    checked: '2026-12-17'
  },
  {
    track: 'global',
    title: '雅思官方样题',
    provider: 'IELTS',
    url: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions',
    description: '先确认自己报考学术类还是培训类。选一道写作题，圈出题目中的要求，再用英文列出每段的中心句。',
    checked: null
  },
  {
    track: 'global',
    title: '托福 iBT 官方备考练习',
    provider: 'ETS',
    url: 'https://www.ets.org/toefl/test-takers/ibt/prepare.html',
    description: '选择适用于 2026 年 1 月 21 日起考试的免费练习。做一次听后复述，回听录音，标出漏掉的词尾和弱读词。',
    checked: null
  },
  {
    track: 'global',
    title: '雅思分项练习',
    provider: '英国文化教育协会',
    url: 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests',
    description: '选择一段听力，先完整听一遍并作答。核对后重听错题附近的句子，记下题干与录音中的同义表达。',
    checked: null
  },
  {
    track: 'global',
    title: '英文写作中的动词选择',
    provider: 'Microsoft 写作指南',
    url: 'https://github.com/MicrosoftDocs/microsoft-style-guide/blob/main/styleguide/grammar/verbs.md',
    description: '参考动词语气表，给自己的英文回复加上一句事实陈述和一句礼貌请求。再检查时态能否准确体现事情发生的时间。',
    checked: '2026-12-17'
  },
  {
    track: 'life',
    title: 'A1 初级口语情景',
    provider: '英国文化教育协会',
    url: 'https://learnenglish.britishcouncil.org/skills/speaking/a1-speaking',
    description: '选一段初次见面的对话，听一句停一次。第二遍只听对方的问题，换成自己的名字和工作来回答。',
    checked: null
  },
  {
    track: 'life',
    title: 'A1 日常听力',
    provider: '英国文化教育协会',
    url: 'https://learnenglish.britishcouncil.org/skills/listening/a1-listening',
    description: '练习听时间、地点和数字。先不看文字记录关键信息，再对照原文，把没听清的一句慢慢读三遍。',
    checked: null
  },
  {
    track: 'life',
    title: '从问好开始学美式英语',
    provider: 'VOA Learning English',
    url: 'https://learningenglish.voanews.com/p/5644.html',
    description: '从 Let’s Learn English 第一级的第一课开始，每次学两句。下班路上回想对话，回家后分角色说一遍。',
    checked: null
  },
  {
    track: 'life',
    title: '把工作邮件写得简明',
    provider: 'Microsoft 写作指南',
    url: 'https://github.com/MicrosoftDocs/microsoft-style-guide/blob/main/styleguide/word-choice/use-simple-words-concise-sentences.md',
    description: '试着用两句英文约同事开会，第一句说目的，第二句问时间。参考指南删掉重复的词，再读一遍，确保语气礼貌。',
    checked: '2026-12-17'
  }
]
