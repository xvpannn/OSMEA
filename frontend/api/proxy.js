export default async function handler(req, res) {
  // Extract the original path that was requested
  const pathPrefix = '/api/';
  const requestPath = req.url.startsWith(pathPrefix) 
    ? req.url.slice(pathPrefix.length) 
    : req.url;

  // Reconstruct the URL for Raznar server
  const targetUrl = `http://185-128-227-130.raznar-ip.my.id:10061/api/${requestPath}`;

  try {
    const fetchOptions = {
      method: req.method,
      headers: {
        'Content-Type': req.headers['content-type'] || 'application/json',
        'Authorization': req.headers['authorization'] || ''
      }
    };

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      fetchOptions.body = JSON.stringify(req.body);
    }

    const response = await fetch(targetUrl, fetchOptions);
    const textData = await response.text();

    res.status(response.status).send(textData);
  } catch (error) {
    console.error('Proxy Error:', error);
    res.status(500).json({ error: 'Proxy Request Failed', details: error.message });
  }
}
