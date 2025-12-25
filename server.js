const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

let buzzed = false;
let scores = { red: 0, blue: 0 };
let strikes = { red: 0, blue: 0 };

app.use(express.static('public'));

io.on('connection', (socket) => {

  socket.on('buzz', ({ name, team }) => {
    if (!buzzed) {
      buzzed = true;
      io.emit('buzzed', { name, team });
    }
  });

  socket.on('addPoint', (team) => {
    scores[team]++;
    io.emit('scoreUpdate', scores);
  });

  socket.on('addStrike', (team) => {
    strikes[team]++;
    io.emit('strikeUpdate', strikes);
  });

  socket.on('resetRound', () => {
    buzzed = false;
    strikes = { red: 0, blue: 0 };
    io.emit('resetRound');
    io.emit('strikeUpdate', strikes);
  });

});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('Family Feud running on port ' + PORT);
});

