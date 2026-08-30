/**
 * 模拟名字数据 — 当没有 API Key 时使用
 * 覆盖了不同首字母、风格、发音关联的场景
 */

const namePool = [
  {
    name: 'Luna',
    pronunciation: '/ˈluːnə/',
    origin: '拉丁语',
    originWord: 'lūna',
    meaning: '月亮',
    story: '在古罗马神话中，Luna 是月亮女神，驾着银色的马车穿越夜空。这个名字从拉丁语一路走进意大利语、西班牙语和英语，始终带着月光般温柔而安静的力量。\n\n中世纪时，Luna 更多出现在诗歌和文学中，而非日常起名。直到 19 世纪浪漫主义兴起，人们重新爱上了自然主题的名字，Luna 才真正走进了千家万户。',
    whyForYou: '你的名字里有「月」的意象，Luna 在发音和含义上都与你完美呼应。',
    tags: ['自然', '古典', '安静'],
    vibe: '适合喜欢夜晚、安静思考、内心有诗意的人。',
  },
  {
    name: 'Seren',
    pronunciation: '/ˈsɛrən/',
    origin: '威尔士语',
    originWord: 'sēren',
    meaning: '星星',
    story: '在威尔士的山谷里，人们用 sēren 指代夜空中安静的星星——不是那种亮得刺眼的，而是小而确定的、恒久的光。威尔士传说中，Seren 也象征着指引和希望，像是黑暗中的灯塔。\n\n这个名字在威尔士本地很受欢迎，但走出不列颠群岛就少有人知。它带着一种克制的优雅——不张扬，但让人过目不忘。',
    whyForYou: '你中文名里的「星」字，在威尔士语中找到了一个同样安静而有力的对应。',
    tags: ['独特', '文艺', '自然'],
    vibe: '适合性格安静但内心坚定、不随大流的人。',
  },
  {
    name: 'Felix',
    pronunciation: '/ˈfiːlɪks/',
    origin: '拉丁语',
    originWord: 'fēlix',
    meaning: '幸运、快乐',
    story: '在古罗马，fēlix 不只是"幸运"，更是一种被神眷顾的状态——丰收、顺遂、心想事成。罗马统帅苏拉自称 Felix，意思是"受神垂青的人"。\n\n这个名字跨越了两千年，从罗马元老院到欧洲王室，再到今天的街头，始终带着一种不费力气的从容。',
    whyForYou: '你的名字里有「福」的寓意，Felix 在拉丁语中正是这个意思。',
    tags: ['经典', '温暖', '幸运'],
    vibe: '适合乐观开朗、自带好运气质的人。',
  },
  {
    name: 'Sylvia',
    pronunciation: '/ˈsɪlviə/',
    origin: '拉丁语',
    originWord: 'silva',
    meaning: '森林',
    story: 'Silva 在拉丁语中是森林——不是人工修剪的花园，而是野生的、深沉的、充满生命力的树林。罗马神话中的雷亚·西尔维亚（Rhea Silvia）是罗马建城者罗慕路斯与雷穆斯的母亲，她的名字就来自这片森林。\n\n从中世纪到莎士比亚时代，Sylvia 一直是文学中最受欢迎的女性名字之一，象征着自然的美与神秘。',
    whyForYou: '你中文名里的「林」字，在拉丁语中找到了 Sylvia 这片森林。',
    tags: ['自然', '古典', '文艺'],
    vibe: '适合热爱自然、性格独立、有自己世界的人。',
  },
  {
    name: 'Nova',
    pronunciation: '/ˈnoʊvə/',
    origin: '拉丁语',
    originWord: 'novus',
    meaning: '新星',
    story: '在天文学中，Nova 指的是突然爆发、亮度急剧增加的新星。这个名字从拉丁语 novus（新的）演变而来，带着一种"崭新的光"的含义。\n\n20 世纪以后，Nova 逐渐从天文术语变成了一个充满现代感的名字——它象征着新的开始、耀眼的光芒，和一种不墨守成规的态度。',
    whyForYou: '你的名字里有「新」的寓意，Nova 的含义正是一颗突然闪耀的新星。',
    tags: ['现代', '独特', '自然'],
    vibe: '适合想要重新开始、敢于发光的人。',
  },
  {
    name: 'Cillian',
    pronunciation: '/ˈkɪliən/',
    origin: '爱尔兰盖尔语',
    originWord: 'cill',
    meaning: '教堂、光明',
    story: 'Cillian 来自爱尔兰盖尔语，最初的意思是"与教堂有关的"——但它的词根 cé 也可以追溯到古老的凯尔特语中表示"光"的词汇。在爱尔兰传说中，圣 Cillian 是一位远赴法兰克尼亚传教的修士，以智慧和勇气闻名。\n\n这个名字在爱尔兰很常见，但在世界其他地方仍然带着一种神秘而古老的质感。演员 Cillian Murphy 让它变得更有辨识度，但它依然保留着凯尔特式的深沉。',
    whyForYou: '你中文名里的「光」字，在爱尔兰语中找到了 Cillian 这片古老的光。',
    tags: ['独特', '古典', '神秘'],
    vibe: '适合深沉、有思想、不随波逐流的人。',
  },
  {
    name: 'Vera',
    pronunciation: '/ˈvɪərə/',
    origin: '拉丁语 / 俄语',
    originWord: 'vērus / вера',
    meaning: '真实 / 信仰',
    story: 'Vera 是一个美丽的巧合——在拉丁语中 vērus 意为"真实"，在俄语中 вера 意为"信仰"。两条不同的语言河流，在同一个名字中交汇。\n\n在俄罗斯文学中，Vera 是一个经常出现的名字，象征着坚定和真诚。纳博科夫的小说《Vera》就是写给妻子的情书。而在西方，Vera 在 20 世纪初达到流行高峰，现在又重新成为文艺青年的心头好。',
    whyForYou: '你的名字里有「真」的寓意，Vera 在拉丁语中正是这个意思。',
    tags: ['简约', '文艺', '优雅'],
    vibe: '适合真诚、有信念、不喜浮夸的人。',
  },
  {
    name: 'Leo',
    pronunciation: '/ˈliːoʊ/',
    origin: '拉丁语',
    originWord: 'leō',
    meaning: '狮子',
    story: 'Leo 来自拉丁语 leō，而 leō 又来自希腊语 léōn。在西方占星学中，狮子座代表着勇气、领导力和创造力。罗马帝国时期，Leo 是十三位教皇的名字，象征力量与威严。\n\n但这个名字并不沉重——它短小、明亮、好记，在全世界几乎每个国家都能被轻松发音。它同时是星座、是动物、也是名字，带着一种不加修饰的力量感。',
    whyForYou: '你中文名里「烈」或「勇」的气质，在 Leo 的狮子意象中找到了共鸣。',
    tags: ['简约', '经典', '力量'],
    vibe: '适合自信、有领导力、不惧表达的人。',
  },
  {
    name: 'Chiara',
    pronunciation: '/kiˈɑːrə/',
    origin: '意大利语 / 拉丁语',
    originWord: 'clārus',
    meaning: '明亮、清澈',
    story: 'Chiara 从拉丁语 clārus 演变而来，意为明亮、清澈、光辉。在意大利，这个名字因为阿西西的圣嘉勒（Santa Chiara）而变得极为流行，她是圣方济各的追随者，以清贫和光明著称。\n\nChiara 读起来像一阵清风——ki-AH-ra，明亮但不刺眼，温柔但有力量。在意大利每年都有成千上万的新生儿被命名为 Chiara，但在中国，它仍然是一个小众而特别的选择。',
    whyForYou: '你中文名里「清」或「明」的意象，在意大利语中找到了 Chiara 这片清澈的光。',
    tags: ['文艺', '优雅', '独特'],
    vibe: '适合温柔而坚定、内心明亮的人。',
  },
  {
    name: 'Rowan',
    pronunciation: '/ˈroʊən/',
    origin: '爱尔兰盖尔语 / 古诺尔斯语',
    originWord: 'ruadhan / reynir',
    meaning: '小红树 / 花楸树',
    story: 'Rowan 有两条词源线索——在爱尔兰盖尔语中，ruadhan 意为"小红树"；在古诺尔斯语中，reynir 指的是花楸树，在北欧神话中是保护之树，据说可以抵御邪恶。\n\n这个名字在中性化趋势中变得越来越受欢迎。它既古老又现代，既有自然的质感又有一种书卷气。J.K. 罗琳笔下的 Rowan 教授让它多了一层魔法的联想。',
    whyForYou: '你中文名里「树」或「木」的意象，在凯尔特传统中找到了 Rowan 这片守护之林。',
    tags: ['自然', '中性', '文艺'],
    vibe: '适合不拘泥于性别标签、热爱自然与自由的人。',
  },
  {
    name: 'Amara',
    pronunciation: '/əˈmɑːrə/',
    origin: '多种语言',
    originWord: 'amārus / àmara',
    meaning: '永恒 / 苦涩而美',
    story: 'Amara 是一个多义词源的名字，在不同的语言中有着不同的含义——在拉丁语中，amārus 意为"苦涩"（但也有一种苦中带甜的美感）；在伊博语（尼日利亚）中，Amara 意为"恩典"；在梵语中，amara 意为"不朽、永恒"。\n\n同一个名字，在三条古老的语言河流中各自流淌，最终汇成同一个音节。这种多义性让 Amara 格外迷人——每个人都可以从自己的角度理解它。',
    whyForYou: '你的名字里有「美」的寓意，Amara 在不同文化中都有自己的美丽注脚。',
    tags: ['独特', '神秘', '优雅'],
    vibe: '适合有多面性格、喜欢探索不同文化的人。',
  },
  {
    name: 'Willow',
    pronunciation: '/ˈwɪloʊ/',
    origin: '古英语',
    originWord: 'welig',
    meaning: '柳树',
    story: 'Willow 来自古英语 welig，就是柳树。在凯尔特传统中，柳树是月亮之树，象征着直觉、柔韧和治愈。柳枝可以在风中弯曲但不折断——这种"柔中带刚"的意象让 Willow 这个名字充满了力量。\n\n1990 年代以后，随着自然主题名字的复兴，Willow 越来越多地出现在新生儿名单中。它不像 Rose 或 Lily 那样常见，但比 Aspen 或 Juniper 更经典。',
    whyForYou: '你中文名里「柳」的意象，在古英语中找到了 Willow 这个柔韧的存在。',
    tags: ['自然', '文艺', '温柔'],
    vibe: '适合外表温和但内心坚韧、适应力强的人。',
  },
];

function simulateMatching(chineseName, preferences) {
  // 根据中文名和偏好对名字池做排序和筛选
  let pool = [...namePool];

  // 首字母筛选
  if (preferences?.firstLetter) {
    const letter = preferences.firstLetter.toUpperCase();
    const filtered = pool.filter(n => n.name[0].toUpperCase() === letter);
    if (filtered.length >= 3) pool = filtered;
  }

  // 风格筛选
  if (preferences?.style) {
    const style = preferences.style;
    // 优先返回匹配风格的名字
    const matched = pool.filter(n => n.tags.includes(style));
    const unmatched = pool.filter(n => !n.tags.includes(style));
    pool = [...matched, ...unmatched];
  }

  // 性别筛选
  const feminineNames = ['Luna', 'Sylvia', 'Vera', 'Chiara', 'Nova', 'Amara', 'Willow'];
  const masculineNames = ['Felix', 'Cillian', 'Leo', 'Rowan'];
  if (preferences?.gender === 'feminine') {
    pool = pool.filter(n => feminineNames.includes(n.name));
  } else if (preferences?.gender === 'masculine') {
    pool = pool.filter(n => masculineNames.includes(n.name));
  }

  // 随机打乱后取 5-8 个
  const shuffled = pool.sort(() => Math.random() - 0.5);
  const count = 5 + Math.floor(Math.random() * 4);
  return shuffled.slice(0, count);
}

export function getMockNames(chineseName, preferences) {
  return simulateMatching(chineseName, preferences);
}