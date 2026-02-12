export default async function handler(req, res) {
  const target = 'https://generativelanguage.googleapis.com' + req.url;
  const resp = await fetch(target, {
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
      ...req.headers
    },
    body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined
  });
  const data = await resp.json();
  res.status(resp.status).json(data);
}