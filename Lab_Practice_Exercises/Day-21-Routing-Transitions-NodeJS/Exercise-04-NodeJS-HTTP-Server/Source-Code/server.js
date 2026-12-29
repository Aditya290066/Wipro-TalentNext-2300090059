const http = require('http');

const PORT = Number(process.env.PORT) || 3001;

const STUDENTS = [
  { id: 1, name: 'Aarav Sharma', department: 'Computer Science', marks: 91 },
  { id: 2, name: 'Diya Patel', department: 'Information Technology', marks: 95 },
  { id: 3, name: 'Rohan Verma', department: 'Electronics', marks: 83 },
];

function renderPage(title, bodyHtml) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 20px; color: #1f2937; background: #f4f6f9; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 24px; }
    nav a { margin-right: 12px; color: #2563eb; text-decoration: none; font-weight: 600; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { text-align: left; padding: 8px; border-bottom: 1px solid #e5e7eb; }
  </style>
</head>
<body>
  <div class="card">
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/students">Students</a>
    </nav>
    ${bodyHtml}
  </div>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  console.log(`[${new Date().toISOString()}] ${req.method} ${urlPath}`);

  if (urlPath === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      renderPage(
        'Node.js HTTP Server — Home',
        '<h1>Student Portal Node.js HTTP Server</h1><p>Running with the built-in <code>http</code> module with zero external dependencies.</p>'
      )
    );
    return;
  }

  if (urlPath === '/about' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      renderPage(
        'About — Node.js HTTP Server',
        '<h1>About</h1><p>Day 21 Exercise 04 demonstrates creating a Node.js HTTP server, routing URLs, and returning appropriate status codes.</p>'
      )
    );
    return;
  }

  if (urlPath === '/students' && req.method === 'GET') {
    const rows = STUDENTS.map(
      (s) => `<tr><td>${s.id}</td><td>${s.name}</td><td>${s.department}</td><td>${s.marks}%</td></tr>`
    ).join('');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      renderPage(
        'Students — Node.js HTTP Server',
        `<h1>Enrolled Students</h1><table><thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Marks</th></tr></thead><tbody>${rows}</tbody></table>`
      )
    );
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(
    renderPage(
      '404 Not Found',
      `<h1>404 — Page Not Found</h1><p>No route is registered for <code>${urlPath}</code>.</p>`
    )
  );
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Node.js HTTP Server listening at http://127.0.0.1:${PORT}`);
});
