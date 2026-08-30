// 使用第三方 API 代理（OpenAI 兼容格式）
// 本地开发走 Vite 代理，线上部署走 Vercel Serverless 函数
// 前端永远不暴露 API Key
const API_URL = import.meta.env.DEV
  ? '/api/proxy'  // Vite proxy → dmxapi.cn
  : '/api/proxy'; // Vercel function

const MODEL = 'gpt-5.5-1m';

function buildSystemPrompt() {
  return `你是一位专业的名字学家和词源学专家，擅长为中国人推荐英文名。你对各种语言（拉丁语、希腊语、古英语、威尔士语、凯尔特语、希伯来语、古诺尔斯语、梵语等）的词源有深入研究。

你的任务是根据用户的中文名和偏好，推荐 15-20 个英文名。每个名字必须包含：

1. 准确的词源信息（语言、原始词汇、原始含义）
2. 一段有温度的中文词源故事（不是干巴巴的定义，而是像讲故事一样）
3. 为什么这个名字适合用户（建立中文名和英文名之间的桥梁）

**重要规则：**
- 不要推荐过于普通或过时的名字（如 John, Tom, Mary, Bob, Helen）
- 优先推荐有独特词源内涵的名字
- 名字要真实存在，不能编造
- 词源信息必须准确，不要臆造
- 故事用中文写，有温度但不过度煽情

**输出格式：** 只返回严格 JSON，不要任何其他文字：
{
  "names": [
    {
      "name": "英文名",
      "pronunciation": "音标",
      "origin": "词源语言（如拉丁语）",
      "originWord": "原始词汇",
      "meaning": "原始含义（简短中文）",
      "popularity": "流行程度（小众冷门 / 不太常见 / 适度流行 / 经典热门）",
      "story": "1-2段中文词源故事，讲清楚这个名字的来历、演变和文化内涵",
      "whyForYou": "一句话解释为什么这个名字适合用户的中文名",
      "tags": ["气质标签1", "气质标签2", "气质标签3"],
      "vibe": "适合什么样的人（感性中文描述，1-2句话）"
    }
  ]
}`;
}

function buildUserPrompt(chineseName, preferences) {
  const parts = [`为中文名「${chineseName}」推荐英文名。`];

  if (preferences) {
    if (preferences.firstLetters?.length > 0) {
      parts.push(`- 首字母：${preferences.firstLetters.join('、')}。`);
    }
    if (preferences.styles?.length > 0) {
      parts.push(`- 风格气质：${preferences.styles.join('、')}。`);
    }
    if (preferences.origins?.length > 0) {
      parts.push(`- 词源地区：${preferences.origins.join('、')}。`);
    }
    if (preferences.connections?.length > 0) {
      parts.push(`- 与中文名的关联：${preferences.connections.join('、')}。`);
    }
    if (preferences.lengths?.length > 0) {
      const lenMap = { short: '1-2音节（简短）', medium: '3音节（中等）', long: '4音节以上（较长）' };
      parts.push(`- 名字长度：${preferences.lengths.map(l => lenMap[l]).join('、')}。`);
    }
    if (preferences.genders?.length > 0 && preferences.genders.length < 3) {
      const genderMap = { feminine: '偏女性化', masculine: '偏男性化', neutral: '中性' };
      parts.push(`- 性别倾向：${preferences.genders.map(g => genderMap[g]).join('、')}。`);
    }
  }

  parts.push('\n请推荐 15-20 个英文名，严格按 JSON 格式返回。');
  return parts.join('\n');
}

export async function searchNames(chineseName, preferences) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4096,
      messages: [
        { role: 'system', content: buildSystemPrompt() },
        { role: 'user', content: buildUserPrompt(chineseName, preferences) },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `API 请求失败: ${response.status}`);
  }

  const data = await response.json();
  // OpenAI 格式：choices[0].message.content
  const text = data.choices?.[0]?.message?.content || '';

  // 提取 JSON
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('AI 返回格式异常，请重试');
  }

  try {
    const result = JSON.parse(jsonMatch[0]);
    if (!result.names || !Array.isArray(result.names)) {
      throw new Error('AI 返回数据结构异常');
    }
    return result.names;
  } catch (e) {
    if (e.message.includes('AI 返回')) throw e;
    throw new Error('AI 返回 JSON 解析失败，请重试');
  }
}