# 🐍 Snake Bite

A modern browser-based Snake Game built with **HTML**, **CSS**, and **Vanilla JavaScript**. Control the snake, collect food, increase your score, and try to beat your personal high score while avoiding collisions with the game boundaries.

## 🎮 Demo

Add your live demo link here:

```text
https://your-demo-link.com
```

---

## 📸 Preview

Add screenshots or GIFs here:

```markdown
![Game Preview](./assets/preview.png)
```

---

## ✨ Features

* 🐍 Classic Snake gameplay
* 🍎 Randomly generated food
* 📈 Real-time score tracking
* 🏆 Persistent high score using Local Storage
* ⏱️ Built-in game timer
* 📱 Mobile-friendly touch controls
* ⌨️ Keyboard arrow key support
* 🔄 Restart game functionality
* 🎨 Modern dark-themed UI
* 📦 No external libraries or frameworks

---

## 🚀 Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Local Storage API

---

## 📂 Project Structure

```text
snake-bite/
│
├── index.html      # Main game layout
├── style.css       # Game styling
├── script.js       # Game logic
└── README.md
```

---

## 🎯 How to Play

### Desktop Controls

| Key | Action     |
| --- | ---------- |
| ↑   | Move Up    |
| ↓   | Move Down  |
| ←   | Move Left  |
| →   | Move Right |

### Mobile Controls

Use the on-screen directional buttons to control the snake.

---

## 🕹️ Gameplay Rules

1. Click **Start Game**.
2. Control the snake using arrow keys or touch controls.
3. Eat the red food blocks to grow your score.
4. Each food item increases your score by **10 points**.
5. Avoid hitting the game boundaries.
6. The game ends when the snake collides with a wall.
7. Try to beat your highest score.

---

## 🏆 High Score System

The game automatically saves your highest score using the browser's Local Storage.

### Benefits

* High score persists after page refresh.
* No database required.
* Works entirely in the browser.

---

## ⚙️ Installation

### Option 1: Run Locally

Clone the repository:

```bash
git clone https://github.com/your-username/snake-bite.git
```

Navigate to the project folder:

```bash
cd snake-bite
```

Open `index.html` in your browser.

---

### Option 2: Using VS Code Live Server

1. Install the Live Server extension.
2. Open the project folder.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

---

## 🏗️ Game Architecture

### Core Components

#### Game Board

The board is dynamically generated using JavaScript based on the available screen size.

#### Snake

The snake is represented as an array of coordinate objects:

```javascript
[
  { x: 1, y: 3 },
  { x: 1, y: 4 }
]
```

#### Food System

Food is randomly generated inside the game grid.

```javascript
food = {
  x: randomRow,
  y: randomColumn
}
```

#### Rendering Engine

The game updates every 300 milliseconds:

```javascript
setInterval(render, 300);
```

#### Timer System

Tracks total gameplay duration in minutes and seconds.

#### Score Management

* Current score updates in real time.
* High score stored in Local Storage.

---

## 📱 Responsive Design

The game detects touch-enabled devices and automatically:

* Displays mobile controls.
* Adjusts layout spacing.
* Optimizes gameplay for smartphones and tablets.

---

## 🔮 Future Improvements

Potential enhancements include:

* Snake body collision detection
* Multiple difficulty levels
* Pause and resume functionality
* Sound effects
* Background music
* Power-ups and special food
* Leaderboard system
* Progressive speed increase
* Dark/Light themes
* Touch swipe gestures

---

## 🐛 Known Limitations

* Self-collision detection is not currently implemented.
* Timer continues running after restart unless manually reset.
* Food can occasionally spawn on the snake's body.
* Direction reversal is allowed, which may create unexpected behavior.

---

### ⭐ If you like this project, don't forget to star the repository!
