const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3002;
const DATA_FILE = path.join(__dirname, 'students.json');

function readStudents() {
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function writeStudents(students) {
  fs.writeFileSync(DATA_FILE, `${JSON.stringify(students, null, 2)}\n`, 'utf8');
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function collectRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString('utf8');
      if (body.length > 1e6) {
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  console.log(`[${new Date().toISOString()}] ${req.method} ${urlPath}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (urlPath === '/api/students' && req.method === 'GET') {
    sendJson(res, 200, readStudents());
    return;
  }

  const idMatch = urlPath.match(/^\/api\/students\/(\d+)$/);
  if (idMatch && req.method === 'GET') {
    const id = Number(idMatch[1]);
    const student = readStudents().find((item) => item.id === id);
    if (!student) {
      sendJson(res, 404, { error: 'Not Found', message: `Student with id ${id} not found` });
      return;
    }
    sendJson(res, 200, student);
    return;
  }

  if (urlPath === '/api/students' && req.method === 'POST') {
    try {
      const rawBody = await collectRequestBody(req);
      const parsed = JSON.parse(rawBody || '{}');
      const { name, department, email, marks } = parsed;

      if (!name || !department || !email || marks === undefined) {
        sendJson(res, 400, {
          error: 'Bad Request',
          message: 'Fields name, department, email, and marks are required',
        });
        return;
      }

      const students = readStudents();
      const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
      const newStudent = {
        id: nextId,
        name: String(name).trim(),
        department: String(department).trim(),
        email: String(email).trim(),
        marks: Number(marks),
      };
      students.push(newStudent);
      writeStudents(students);
      sendJson(res, 201, newStudent);
    } catch (error) {
      sendJson(res, 400, { error: 'Invalid JSON', message: error.message });
    }
    return;
  }

  if (idMatch && req.method === 'DELETE') {
    const id = Number(idMatch[1]);
    const students = readStudents();
    const index = students.findIndex((item) => item.id === id);
    if (index === -1) {
      sendJson(res, 404, { error: 'Not Found', message: `Student with id ${id} not found` });
      return;
    }
    const [removed] = students.splice(index, 1);
    writeStudents(students);
    sendJson(res, 200, { message: 'Student deleted', deleted: removed });
    return;
  }

  sendJson(res, 404, { error: 'Not Found', message: `Route ${req.method} ${urlPath} not found` });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Node.js JSON API Server listening at http://127.0.0.1:${PORT}/api/students`);
});
