const fs = require('fs');
const path = require('path');
const redirects = require('../redirects');

const BASE_URL = 'https://www.kleanmax.com';

function makeRedirectHtml(targetPath) {
  const targetUrl = `${BASE_URL}${targetPath}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Redirecting | Kleanmax</title>
    <meta name="robots" content="noindex, follow">
    <link rel="canonical" href="${targetUrl}">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">
    <script>window.location.replace("${targetUrl}");</script>
</head>
<body>
    <p>This page has moved. Redirecting to <a href="${targetUrl}">${targetUrl}</a>...</p>
</body>
</html>
`;
}

let count = 0;
for (const [fromPath, toPath] of Object.entries(redirects)) {
  const rel = fromPath.replace(/^\//, '');
  const filePath = rel.endsWith('.html')
    ? path.join(process.cwd(), rel)
    : path.join(process.cwd(), rel, 'index.html');

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, makeRedirectHtml(toPath), 'utf8');
  count++;
}

console.log(`Generated ${count} static redirect pages.`);

