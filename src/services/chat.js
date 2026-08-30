/**
 * AI 对话 API — 发送对话消息，返回新的名字列表
 * 携带当前结果作为上下文，让 AI 理解用户想调整什么
 */
const API_URL = import.meta.env.DEV ? '/api/proxy' : '/api/proxy';
const MODEL = 'gpt-5.5-1m';

function buildChatSystemPrompt() {
  return `你是一位专业的名字学家和词源学专家。用户正在浏览你为他们推荐的英文名，现在他们想要调整结果。

**重要规则：**
- 根据用户的反馈，重新生成 15-20 个英文名
- 如果用户让你换一批，优先推荐和之前不重复的名字
- 保持完整的词源信息（语言、原始词汇、原始含义、故事）
- 每个名字都要有 "whyForYou" 解释为什么适合
- 不要推荐过于普通或过时的名字
- 故事用中文写，有温度

**输出格式：** 只返回严格 JSON，不要任何其他文字：
{
  "names": [
    {
      "name": "英文名",
      "pronunciation": "音标",
      "origin": "词源语言",
      "originWord": "原始词汇",
      "meaning": "原始含义",
      "popularity": "流行程度（小众冷门 / 不太常见 / 适度流行 / 经典热门）",
      "story": "1-2段中文词源故事",
      "whyForYou": "为什么适合用户",
      "tags": ["标签1", "标签2", "标签3"],
      "vibe": "适合什么样的人"
    }
  ]
}`;
}

export async function chatWithAI(userMessage, currentNames, chineseName) {
  const messages = [
    { role: 'system', content: buildChatSystemPrompt() },
    {
      role: 'user',
      content: `我之前为中文名「${chineseName}」推荐了以下名字：${currentNames.join('、')}。\n\n现在我想调整：${userMessage}\n\n请重新生成 15-20 个英文名，严格按 JSON 格式返回。`,
    },
  ];

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 4096, messages }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `请求失败: ${response.status}`);
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || '';

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('AI 返回格式异常');

  const result = JSON.parse(jsonMatch[0]);
  if (!result.names?.length) throw new Error('AI 返回数据异常');
  return result.names;
}