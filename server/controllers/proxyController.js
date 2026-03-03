export const proxyImage = async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) return res.status(400).json({ message: 'Missing url' });
    let parsed;
    try { parsed = new URL(url); } catch (e) { return res.status(400).json({ message: 'Invalid url' }); }

    // Restrict proxying to known hosts for safety
    const allowedHosts = ['res.cloudinary.com'];
    if (!allowedHosts.includes(parsed.hostname)) return res.status(403).json({ message: 'Host not allowed' });

    console.debug('proxyImage: fetching', url);
    // Use global fetch (Node 18+) to retrieve the image
    const resp = await fetch(url);
    if (!resp.ok) {
      console.debug('proxyImage: fetch failed', resp.status, resp.statusText);
      return res.status(resp.status).json({ message: 'Failed to fetch image' });
    }

    const contentType = resp.headers.get('content-type') || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    // Allow browser to cache proxied images briefly
    res.setHeader('Cache-Control', 'public, max-age=86400');

    const arrayBuffer = await resp.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
