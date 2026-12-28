const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>Server Sent Events Test</h1>
    <p>Messages from server will appear below:</p>
    <ul id="messages"></ul>
    <script>
      const list = document.getElementById('messages');
      const source = new EventSource('/events');

      source.onmessage = (event) => {
        const li = document.createElement('li');
        li.textContent = event.data;
        list.appendChild(li);
      };

      source.onerror = () => {
        const li = document.createElement('li');
        li.textContent = 'Connection error / closed';
        list.appendChild(li);
      };
    </script>
  `);
});

// SSE endpoint
app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  res.write('data: Hello! You are connected.\n\n');

  const timer = setInterval(() => {
    const time = new Date().toLocaleTimeString();
    res.write(`data: Server time is ${time}\n\n`);
  }, 2000);

  req.on('close', () => {
    clearInterval(timer);
    res.end();
  });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
