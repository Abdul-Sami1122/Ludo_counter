// public/script.js
const socket = io();

// Get DOM elements
const teamAName = document.getElementById("teamAName");
const teamAScore = document.getElementById("teamAScore");
const teamBName = document.getElementById("teamBName");
const teamBScore = document.getElementById("teamBScore");

// Listen for state updates from the server
socket.on("updateState", (gameState) => {
  teamAName.value = gameState.teamA.name;
  teamAScore.textContent = gameState.teamA.score;
  teamBName.value = gameState.teamB.name;
  teamBScore.textContent = gameState.teamB.score;
});

// Event listeners for changing team names
teamAName.addEventListener("input", (e) => {
  socket.emit("changeName", { team: "A", name: e.target.value });
});

teamBName.addEventListener("input", (e) => {
  socket.emit("changeName", { team: "B", name: e.target.value });
});

// Event listeners for score buttons
document.querySelectorAll(".increment").forEach((button) => {
  button.addEventListener("click", () => {
    const team = button.getAttribute("data-team");
    socket.emit("changeScore", { team: team, points: 1 });
  });
});

document.querySelectorAll(".decrement").forEach((button) => {
  button.addEventListener("click", () => {
    const team = button.getAttribute("data-team");
    socket.emit("changeScore", { team: team, points: -1 });
  });
});
