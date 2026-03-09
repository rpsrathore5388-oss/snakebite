const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart');
const controls = document.querySelector('.controls');
const section = document.querySelector('section');

let renderingSpeed = 300;
let highScoreElement = document.querySelector('#high-score');
let scoreElement = document.querySelector('#score');
let timeElement = document.querySelector('#time');

let blockHeight = 50;
let blockWidth = 50;

let supportsTouch = ('ontouchstart' in window) || navigator.msMaxTouchPoints > 0;
if (supportsTouch) {
    controls.style.display = 'flex';
    section.style.height = '75%';
    blockWidth = 20;
    blockHeight = 20;
    board.style.gridTemplateColumns = "repeat(auto-fill, minmax(20px, 1fr))";
    board.style.gridTemplateRows = "repeat(auto-fill, minmax(20px, 1fr))";
}

function up() {
    direction = 'up';
}

function down() {
    direction = 'down';
}

function left() {
    direction = 'left';
}

function right() {
    direction = 'right';
}

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = `00-00`;


highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

const blocks = [];
let snake = [{
        x: 1,
        y: 3
    },
    {
        x: 1,
        y: 4
    }
]
let direction = 'right';

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('food');

    if (direction === 'left') {
        head = {
            x: snake[0].x,
            y: snake[0].y - 1
        };
    } else if (direction === 'right') {
        head = {
            x: snake[0].x,
            y: snake[0].y + 1
        };
    } else if (direction === 'down') {
        head = {
            x: snake[0].x + 1,
            y: snake[0].y
        };
    } else if (direction === 'up') {
        head = {
            x: snake[0].x - 1,
            y: snake[0].y
        };
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);

        modal.style.display = 'flex';
        startGameModal.style.display = 'none';
        gameOverModal.style.display = 'flex';

        return;
    }

    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };
        blocks[`${food.x}-${food.y}`].classList.add('food');

        snake.unshift(head);
        score += 10;

        if (score === 100) {
            renderingSpeed = 250;
        } else if (score === 150) {
            renderingSpeed = 200;
        } else if (score === 200) {
            renderingSpeed = 150;
        }

        scoreElement.innerText = score;
        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore.toString());
        }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    snake.unshift(head);
    snake.pop();
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    });
}

startButton.addEventListener('click', () => {
    modal.style.display = 'none';
    intervalId = setInterval(() => {
        render();
    }, renderingSpeed);
    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split('-').map(Number);

        if (sec === 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}-${sec}`;
        timeElement.innerText = time;
    }, 1000);
});

function restartGame() {

    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    score = 0;
    time = '00-00';

    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display = 'none';
    snake = [{
            x: 1,
            y: 3
        },
        {
            x: 1,
            y: 4
        }
    ];
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };
    intervalId = setInterval(() => {
        render()
    }, 300);
    direction = 'right';
}

restartButton.addEventListener('click', restartGame);

addEventListener('keydown', (event) => {
    if (event.key === "ArrowUp") {
        direction = 'up';
    } else if (event.key === "ArrowDown") {
        direction = 'down';
    } else if (event.key === "ArrowRight") {
        direction = 'right';
    } else if (event.key === "ArrowLeft") {
        direction = 'left';
    }
})