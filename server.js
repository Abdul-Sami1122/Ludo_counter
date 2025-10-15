// server.js
const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve static files from the 'public' directory
app.use(express.static("public"));

// In-memory "database" to store the game state
let gameState = {
  teamA: { name: "Team A", score: 0 },
  teamB: { name: "Team B", score: 0 },
};

// Handle client connections
io.on("connection", (socket) => {
  console.log("A user connected ✅");

  // Send the current game state to the newly connected client
  socket.emit("updateState", gameState);

  // Listen for name changes
  socket.on("changeName", (data) => {
    if (data.team === "A") {
      gameState.teamA.name = data.name;
    } else if (data.team === "B") {
      gameState.teamB.name = data.name;
    }
    // Broadcast the updated state to all clients
    io.emit("updateState", gameState);
  });

  // Listen for score changes
  socket.on("changeScore", (data) => {
    if (data.team === "A") {
      gameState.teamA.score += data.points;
    } else if (data.team === "B") {
      gameState.teamB.score += data.points;
    }
    // Ensure score doesn't go below zero
    gameState.teamA.score = Math.max(0, gameState.teamA.score);
    gameState.teamB.score = Math.max(0, gameState.teamB.score);

    // Broadcast the updated state to all clients
    io.emit("updateState", gameState);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected ❌");
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
