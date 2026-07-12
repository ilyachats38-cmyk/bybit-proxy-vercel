export default async function handler(req, res) {
  const target = req.query.url;
  if (!target) {
    res.status(400).json({ error: 'missing url param' });
    return;
  }

  try {
    const response = await fetch(target, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MyProxy)' }
    });
    const body = await response.text();

    res.status(response.status);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.send(body);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
