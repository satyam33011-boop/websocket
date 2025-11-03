// ===== Real-Time Chat using Express + Socket.IO =====

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve a simple chat UI directly
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Socket.IO Chat</title>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Arial; background: #f4f4f4; margin: 0; padding: 0; display: flex; flex-direction: column; height: 100vh; }
    #chat { flex: 1; overflow-y: auto; padding: 10px; background: #fff; border-bottom: 1px solid #ccc; }
    #form { display: flex; background: #eee; padding: 10px; }
    #input { flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 4px; }
    button { padding: 10px; margin-left: 5px; border: none; background: #007bff; color: white; border-radius: 4px; cursor: pointer; }
    button:hover { background: #0056b3; }
    .msg { margin: 8px 0; }
    .sys { color: gray; font-style: italic; }
  </style>
</head>
<body>
  <div id="chat"></div>
  <form id="form" action="">
    <input id="input" autocomplete="off" placeholder="Type your message..." /><button>Send</button>
  </form>

  <script src="/socket.io/socket.io.js"></script>
  <script>
    const socket = io();

    const chat = document.getElementById('chat');
    const form = document.getElementById('form');
    const input = document.getElementById('input');

    const name = prompt("Enter your name:") || "Anonymous";

    socket.emit("join", name);

    socket.on("message", (msg) => {
      const div = document.createElement("div");
      div.className = "msg";
      div.innerHTML = msg.system ? "<span class='sys'>" + msg.text + "</span>" : "<b>" + msg.user + ":</b> " + msg.text;
      chat.appendChild(div);
      chat.scrollTop = chat.scrollHeight;
    });

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      if (input.value) {
        socket.emit('chat_message', input.value);
        input.value = '';
      }
    });
  </script>
</body>
</html>
  `);
});

// Handle Socket.IO events
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (username) => {
    socket.username = username;
    io.emit("message", { system: true, text: ${username} joined the chat. });
  });

  socket.on("chat_message", (msg) => {
    io.emit("message", { user: socket.username, text: msg });
  });

  socket.on("disconnect", () => {
    if (socket.username) {
      io.emit("message", { system: true, text: ${socket.username} left the chat. });
    }
  });
});

const PORT = 3000;
server.listen(PORT, () => console.log(💬 Chat server running on http://localhost:${PORT}));
