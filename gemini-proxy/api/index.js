export default async function handler(req, res) {
  try {
    // 从请求中获取路径和查询参数
    const { pathname, search } = new URL(req.url, `http://${req.headers.host}`);
    
    // 目标地址：官方 Gemini API
    const targetUrl = new URL(`https://generativelanguage.googleapis.com${pathname}${search}`);

    // 转发请求
    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
        ...req.headers,
        // 移除可能导致冲突的头
        'host': undefined,
        'connection': undefined,
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
    });

    // 获取响应数据
    const data = await response.json();
    
    // 返回给客户端
    res.status(response.status).json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}