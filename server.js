
import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));

let onlineCount = 0;

wss.on('connection', (ws) => {
  onlineCount++;
  broadcast({ type: 'ONLINE_COUNT', count: onlineCount });

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());
      // Broadcast to all clients (including sender if needed, or exclude sender)
      broadcast(message);
    } catch (e) {
      console.error('Error parsing message:', e);
    }
  });

  ws.on('close', () => {
    onlineCount--;
    broadcast({ type: 'ONLINE_COUNT', count: onlineCount });
  });
});

function broadcast(data) {
  const message = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) { // WebSocket.OPEN
      client.send(message);
    }
  });
}

// Handle SPA routing - ensure this is after other routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
