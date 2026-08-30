// Vercel Serverless Function — 代理 API 请求到 dmxapi.cn
// 部署后在 Vercel Dashboard 设置环境变量 API_KEY
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server not configured: missing API key' });
  }

  try {
    const response = await fetch('https://www.dmxapi.cn/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'API error',
      });
    }

    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: 'Failed to reach API' });
  }
}