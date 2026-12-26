// FUNVERSE GAME SYSTEM

let currentGame = "";
let currentQuestion = 0;
let score = 0;
let answered = false;

// GAME WINDOW
document.body.insertAdjacentHTML("beforeend", `
    <div class="game-modal" id="gameModal">
        <div class="game-box">
            <button class="close-game" onclick="closeGame()">×</button>
            <div id="gameContent"></div>
        </div>
    </div>
`);

// MOVIE GAME QUESTIONS
const movieQuestions = [
    { emoji: "💔🩺🍺🏍️", answer: "arjun reddy" },
    { emoji: "🦖⚔️🤝", answer: "salaar" },
    { emoji: "🧔🏻‍♂️⛏️💰👑👩‍👦", answer: "kgf" },
    { emoji: "🪓🪵🚚💸", answer: "pushpa" },
    { emoji: "🚢🧊❤️", answer: "titanic" }
];
// SNAKES AND LADDERS GAME
let lastDice = 1;

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

let snakePlayer1 = 0;
let snakePlayer2 = 0;
let snakeTurn = 1;
let snakeGameOver = false;

const snakes = {
    99: 54,
    70: 55,
    52: 42,
    25: 2,
    95: 72
};

const ladders = {
    4: 25,
    13: 46,
    33: 49,
    50: 69,
    63: 81
};

// START GAME
function showSnakesGame() {
    snakePlayer1 = 0;
    snakePlayer2 = 0;
    snakeTurn = 1;
    lastDice = 1;
    snakeGameOver = false;

    renderSnakeBoard();
}

// DISPLAY BOARD

function renderSnakeBoard() {
    let board = "";

    for (let row = 9; row >= 0; row--) {
        let numbers = [];

        for (let col = 0; col < 10; col++) {
            numbers.push(row * 10 + col + 1);
        }

        if (row % 2 === 1) numbers.reverse();

        numbers.forEach(num => {
            let symbol = "";

            if (snakes[num]) symbol += "🐍";
            if (ladders[num]) symbol += "🪜";
            if (snakePlayer1 === num) symbol += " 🔴";
            if (snakePlayer2 === num) symbol += " 🔵";

            board += `
                <div class="snake-cell">
                    <small>${num}</small>
                    <span>${symbol}</span>
                </div>
            `;
        });
    }

    // Convert board number into SVG position
    function getPoint(num) {
        let row = Math.floor((num - 1) / 10);
        let col = (num - 1) % 10;

        if (row % 2 === 1) col = 9 - col;

        return {
            x: col + 0.5,
            y: 9 - row + 0.5
        };
    }

    
let connections = "";

// REALISTIC SNAKES 🐍
for (let start in snakes) {
    let a = getPoint(Number(start));
    let b = getPoint(snakes[start]);

    let offset = Number(start) % 2 === 0 ? 0.8 : -0.8;

    let cx = (a.x + b.x) / 2 + offset;
    let cy = (a.y + b.y) / 2;

    let path = `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;

    // Snake body outline
    connections += `
        <path d="${path}"
              stroke="#14532d" stroke-width="0.24"
              fill="none" stroke-linecap="round"/>

        <path d="${path}"
              stroke="#22c55e" stroke-width="0.16"
              fill="none" stroke-linecap="round"/>

        <path d="${path}"
              stroke="#86efac" stroke-width="0.035"
              fill="none" stroke-linecap="round"/>

        <!-- Snake head -->
        <circle cx="${a.x}" cy="${a.y}"
                r="0.19" fill="#16a34a"
                stroke="#14532d" stroke-width="0.06"/>

        <!-- Eyes -->
        <circle cx="${a.x - 0.07}" cy="${a.y - 0.06}"
                r="0.035" fill="white"/>
        <circle cx="${a.x + 0.07}" cy="${a.y - 0.06}"
                r="0.035" fill="white"/>

        <circle cx="${a.x - 0.07}" cy="${a.y - 0.06}"
                r="0.015" fill="black"/>
        <circle cx="${a.x + 0.07}" cy="${a.y - 0.06}"
                r="0.015" fill="black"/>

        <!-- Tongue -->
        <path d="M ${a.x} ${a.y + 0.12}
                 l 0.02 0.12 m -0.02 -0.12 l -0.06 0.08"
              stroke="red" stroke-width="0.035"
              fill="none"/>
    `;
}

// REALISTIC LADDERS 🪜
for (let start in ladders) {
    let a = getPoint(Number(start));
    let b = getPoint(ladders[start]);

    let dx = b.x - a.x;
    let dy = b.y - a.y;
    let length = Math.sqrt(dx * dx + dy * dy);

    let ox = (dy / length) * 0.14;
    let oy = (-dx / length) * 0.14;

    // Two ladder rails
    connections += `
        <line x1="${a.x + ox}" y1="${a.y + oy}"
              x2="${b.x + ox}" y2="${b.y + oy}"
              stroke="#78350f" stroke-width="0.13"
              stroke-linecap="round"/>

        <line x1="${a.x - ox}" y1="${a.y - oy}"
              x2="${b.x - ox}" y2="${b.y - oy}"
              stroke="#78350f" stroke-width="0.13"
              stroke-linecap="round"/>

        <line x1="${a.x + ox}" y1="${a.y + oy}"
              x2="${b.x + ox}" y2="${b.y + oy}"
              stroke="#d97706" stroke-width="0.07"/>

        <line x1="${a.x - ox}" y1="${a.y - oy}"
              x2="${b.x - ox}" y2="${b.y - oy}"
              stroke="#d97706" stroke-width="0.07"/>
    `;

    // Ladder rungs
    for (let i = 1; i < 9; i++) {
        let x = a.x + dx * i / 9;
        let y = a.y + dy * i / 9;

        connections += `
            <line x1="${x + ox}" y1="${y + oy}"
                  x2="${x - ox}" y2="${y - oy}"
                  stroke="#92400e" stroke-width="0.09"
                  stroke-linecap="round"/>

            <line x1="${x + ox}" y1="${y + oy}"
                  x2="${x - ox}" y2="${y - oy}"
                  stroke="#fbbf24" stroke-width="0.035"/>
        `;

    }
}

// DISPLAY THE BOARD WITH SNAKES AND LADDERS

document.getElementById("gameContent").innerHTML = `
    <h2>🐍 Snakes and Ladders 🪜</h2>

    <h3>Player ${snakeTurn}'s Turn</h3>

    <div class="snake-board">
        ${board}

        <svg class="snake-lines" viewBox="0 0 10 10"
             preserveAspectRatio="none">
            ${connections}
        </svg>
    </div>

    <h3>🎲 Dice:
        <span id="diceResult">${diceFaces[lastDice - 1]}</span>
    </h3>

    <button onclick="rollSnakeDice()" id="rollButton">
        Roll Dice 🎲
    </button>

    <p>🔴 Player 1 &nbsp; 🔵 Player 2</p>
`;

}

// ROLL DICE
function rollSnakeDice() {
    if (snakeGameOver) return;

    const dice = Math.floor(Math.random() * 6) + 1;
    lastDice = dice;

    let position = snakeTurn === 1
        ? snakePlayer1
        : snakePlayer2;

    if (position + dice <= 100) {
        position += dice;
    }

    const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

    document.getElementById("diceResult").innerText = diceFaces[dice - 1];

    if (snakes[position]) {
        alert("Oh no! A snake! 🐍");
        position = snakes[position];
    }

    if (ladders[position]) {
        alert("Wow! You climbed a ladder! 🪜");
        position = ladders[position];
    }

    if (snakeTurn === 1) {
        snakePlayer1 = position;
    } else {
        snakePlayer2 = position;
    }

    if (position === 100) {
        snakeGameOver = true;

        renderSnakeBoard();

        document.getElementById("gameContent").innerHTML += `
            <h2>🎉 Player ${snakeTurn} Wins!</h2>
            <button onclick="showSnakesGame()">Play Again</button>
        `;

        return;
    }

    snakeTurn = snakeTurn === 1 ? 2 : 1;

    renderSnakeBoard();
}

// ENTERTAINMENT QUIZ QUESTIONS
const quizQuestions = [
    {
        question:'Which actor is popularly known as the "Rowdy Star"?',
        options: ["Vijay devarakonda", "Jr.Ntr", "Bala Krishna", "Pawan Kalyan"],
        answer: "Vijay devarakonda"
    },
    {
        question:'Who composed the music for the film RRR, which won the Oscar for Best Original Song for "Naatu Naatu"?',
        options: ["Devi Sri Prasad (DSP) ", "S.Thaman", "Micker J.Meyer", "M.M.Keeravani"],
        answer: "M.M.Keeravani"
    },
    {
        question: "What was the first Telugu film where Mahesh Babu played a dual role?",
        options: ["Nani", "Dookudu", "Business man", "Athadu"],
        answer: "Nani"
    },
    {
        question:  'What movie features the song "Pilla Puli"?',        
        options: ["Puli", "Ekkadiki pothavu Chinnavada", "Aakasham Nee Haddu Raa", "Chirutha"],
        answer: "Aakasham Nee Haddu Raa"
    },
    {
        question: 'Which song contains the line "Are Edarilaa Unde Naalo Sindhu Nadai Pongaave"?',
        options: ["Chukkala Chunni", "Pilla puli", "Hey Pillagaada", "Gunde jaari Gallanthayyinde"],
        answer: "Chukkala Chunni"
    }
];

// WORD SCRAMBLE QUESTIONS
const wordQuestions = [
    { scrambled: "O H R E G P A C R O H Y ", answer: "CHOREOGRAPHY" },
    { scrambled: "T S A M E R I N G", answer: "STREAMING" },
    { scrambled: "R A D M A ", answer: "DRAMA" },
    { scrambled: "NACDE", answer: "DANCE" },
    { scrambled: "D M O C E Y", answer: "COMEDY" }
];

// START SELECTED GAME
function startGame(game) {
    currentGame = game;
    currentQuestion = 0;
    score = 0;
    answered = false;

    const modal = document.getElementById("gameModal");
    modal.style.display = "flex";

    if (game === "movie") {
        showMovieQuestion();
    } 
    else if (game === "quiz") {
        showQuizQuestion();
    } 
    else if (game === "word") {
        showWordQuestion();
    }
    else if (game === "memory") {
    showMemoryGame();
    }
    else if (game === "snakes") {
    showSnakesGame();
    }
    else if (game === "wheel") {
    showWheelGame();
    }
    else if (game === "brain") {
    showBrainQuestion();
    }
    else if (game === "typing") {
    showTypingGame();
    }
    else if (game === "tictactoe") {
    showTicTacToe();
    }
    else if (game === "difference") {
    showDifferenceGame();
    }
    else if (game === "rps") {
    showRPS();
    }
    else if (game === "tollywood") {
    tollywoodIndex = 0;
    tollywoodScore = 0;
    showTollywoodQuestion();
    }
    
    else {
        document.getElementById("gameContent").innerHTML = `
            <h2>Coming Soon! 🚀</h2>
            <p>This game will be available in the next development step.</p>
            <button class="game-action" onclick="closeGame()">Go Back</button>
        `;
    }
}
// ROCK PAPER SCISSORS GAME

function showRPS() {
    document.getElementById("gameContent").innerHTML = `
        <h2>✊ Rock Paper Scissors ✋</h2>
        <p>Choose your move!</p>

        <div class="game-options">
            <button onclick="playRPS('Rock')">✊ Rock</button>
            <button onclick="playRPS('Paper')">✋ Paper</button>
            <button onclick="playRPS('Scissors')">✌️ Scissors</button>
        </div>

        <div id="rpsResult"></div>
    `;
}

function playRPS(player) {
    const choices = ["Rock", "Paper", "Scissors"];
    const computer = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (player === computer) {
        result = "It's a Draw! 🤝";
    } 
    else if (
        (player === "Rock" && computer === "Scissors") ||
        (player === "Paper" && computer === "Rock") ||
        (player === "Scissors" && computer === "Paper")
    ) {
        result = "You Win! 🎉";
    } 
    else {
        result = "Computer Wins! 🤖";
    }

    document.getElementById("rpsResult").innerHTML = `
        <h3>Your Choice: ${player}</h3>
        <h3>Computer Choice: ${computer}</h3>
        <h2>${result}</h2>
        <button onclick="showRPS()">🔄 Play Again</button>
    `;
}

// MOVIE GAME
function showMovieQuestion() {
    const q = movieQuestions[currentQuestion];

    document.getElementById("gameContent").innerHTML = `
        <h2>🎬 Emoji Movie Challenge</h2>
        <p>Question ${currentQuestion + 1} of ${movieQuestions.length}</p>
        <div class="game-question">${q.emoji}</div>
        <p>Guess the movie name!</p>
        <input class="game-input" id="gameAnswer"
            placeholder="Enter movie name">
        <button class="game-action" onclick="checkMovie()">Submit</button>
        <div class="game-feedback" id="feedback"></div>
        <p class="game-score">Score: ${score}</p>
    `;
}

function checkMovie() {
    if (answered) return;

    const value = document.getElementById("gameAnswer")
        .value.trim().toLowerCase();

    if (!value) {
        document.getElementById("feedback").textContent =
            "Please enter an answer!";
        return;
    }

    answered = true;

    if (value === movieQuestions[currentQuestion].answer) {
        score += 10;
        document.getElementById("feedback").textContent =
            "Correct! 🎉 +10 points";
    } else {
        document.getElementById("feedback").textContent =
            "Incorrect! Answer: " +
            movieQuestions[currentQuestion].answer;
    }

    addNextButton();
}

// QUIZ GAME
function showQuizQuestion() {
    const q = quizQuestions[currentQuestion];

    let optionsHTML = "";

    q.options.forEach(option => {
        optionsHTML += `
            <button onclick="checkQuiz('${option}')">
                ${option}
            </button>
        `;
    });

    document.getElementById("gameContent").innerHTML = `
        <h2>🧠 Entertainment Quiz</h2>
        <p>Question ${currentQuestion + 1} of ${quizQuestions.length}</p>
        <div class="game-question">${q.question}</div>
        <div class="game-options">${optionsHTML}</div>
        <div class="game-feedback" id="feedback"></div>
        <p class="game-score">Score: ${score}</p>
    `;
}

function checkQuiz(answer) {
    if (answered) return;

    answered = true;

    if (answer === quizQuestions[currentQuestion].answer) {
        score += 10;
        document.getElementById("feedback").textContent =
            "Correct answer! 🎉 +10 points";
    } else {
        document.getElementById("feedback").textContent =
            "Wrong answer! Correct: " +
            quizQuestions[currentQuestion].answer;
    }

    addNextButton();
}

// WORD SCRAMBLE GAME
function showWordQuestion() {
    const q = wordQuestions[currentQuestion];

    document.getElementById("gameContent").innerHTML = `
        <h2>🔤 Word Scramble</h2>
        <p>Question ${currentQuestion + 1} of ${wordQuestions.length}</p>
        <div class="game-question">${q.scrambled}</div>
        <p>Arrange the letters to form a word.</p>
        <input class="game-input" id="gameAnswer"
            placeholder="Enter your answer">
        <button class="game-action" onclick="checkWord()">Submit</button>
        <div class="game-feedback" id="feedback"></div>
        <p class="game-score">Score: ${score}</p>
    `;
}

function checkWord() {
    if (answered) return;

    const value = document.getElementById("gameAnswer")
        .value.trim().toUpperCase();

    if (!value) {
        document.getElementById("feedback").textContent =
            "Please enter an answer!";
        return;
    }

    answered = true;

    if (value === wordQuestions[currentQuestion].answer) {
        score += 10;
        document.getElementById("feedback").textContent =
            "Excellent! 🎉 +10 points";
    } else {
        document.getElementById("feedback").textContent =
            "Correct word: " + wordQuestions[currentQuestion].answer;
    }

    addNextButton();
}

// NEXT QUESTION
function addNextButton() {
    const total = currentGame === "movie"
    ? movieQuestions.length
    : currentGame === "quiz"
    ? quizQuestions.length
    : currentGame === "brain"
    ? brainQuestions.length
    : wordQuestions.length;

    const button = document.createElement("button");
    button.className = "game-action";
    button.textContent =
        currentQuestion === total - 1 ? "See Result" : "Next Question";

    button.onclick = nextQuestion;

    document.getElementById("gameContent").appendChild(button);
}

// MOVE TO NEXT QUESTION
function nextQuestion() {
    currentQuestion++;
    answered = false;

    const total = currentGame === "movie"
        ? movieQuestions.length
        : currentGame === "quiz"
        ? quizQuestions.length
        : currentGame === "brain"
        ? brainQuestions.length
        : wordQuestions.length;

    if (currentQuestion < total) {
        if (currentGame === "movie") showMovieQuestion();
        else if (currentGame === "quiz") showQuizQuestion();
        else if (currentGame === "brain") showBrainQuestion();
        else showWordQuestion();
    } else {
        showResult();
    }
}

// FINAL RESULT
function showResult() {
    document.getElementById("gameContent").innerHTML = `
        <h2>🎉 Game Completed!</h2>
        <div class="game-question">🏆</div>
        <h3>Your Score: ${score} / 50</h3>
        <p>Great job! Thanks for playing.</p>
        <button class="game-action" onclick="startGame(currentGame)">
            Play Again
        </button>
        <button class="game-action" onclick="closeGame()">
            Back to Home
        </button>
    `;
}
// MEMORY CHALLENGE GAME

let memoryLevel = 1;
let memorySequence = [];
let playerSequence = [];

const memoryEmojis = ["🎬", "🎵", "🍿", "🎮", "🎤", "🎭", "🎧"];

function showMemoryGame() {
    memoryLevel = 1;
    startMemoryLevel();
}

function startMemoryLevel() {
    memorySequence = [];
    playerSequence = [];

    for (let i = 0; i < memoryLevel + 2; i++) {
        memorySequence.push(
            memoryEmojis[Math.floor(Math.random() * memoryEmojis.length)]
        );
    }

    document.getElementById("gameContent").innerHTML = `
        <h2>🧠 Memory Challenge</h2>
        <p>Level ${memoryLevel}</p>
        <p>Remember this emoji sequence:</p>
        <div class="game-question">${memorySequence.join(" ")}</div>
        <button class="game-action" onclick="showMemoryInput()">
            I Remember!
        </button>
    `;
}

function showMemoryInput() {
    document.getElementById("gameContent").innerHTML = `
        <h2>🧠 Memory Challenge</h2>
        <p>Level ${memoryLevel}</p>
        <p>Repeat the emoji sequence in the correct order!</p>
        <div class="game-question">${playerSequence.join(" ")}</div>
        <div class="game-options">
            ${memoryEmojis.map(emoji =>
                `<button onclick="selectMemoryEmoji('${emoji}')">${emoji}</button>`
            ).join("")}
        </div>
        <div id="memoryFeedback" class="game-feedback"></div>
    `;
}

function selectMemoryEmoji(emoji) {
    playerSequence.push(emoji);

    document.querySelector(".game-question").textContent =
        playerSequence.join(" ");

    if (playerSequence.length === memorySequence.length) {
        if (playerSequence.join("") === memorySequence.join("")) {
            memoryLevel++;

            document.getElementById("memoryFeedback").textContent =
                "Correct! 🎉";

            const button = document.createElement("button");
            button.className = "game-action";
            button.textContent = "Next Level";
            button.onclick = startMemoryLevel;

            document.getElementById("gameContent").appendChild(button);
        } else {
            document.getElementById("memoryFeedback").textContent =
                "Wrong sequence! Game Over.";

            const button = document.createElement("button");
            button.className = "game-action";
            button.textContent = "Play Again";
            button.onclick = showMemoryGame;

            document.getElementById("gameContent").appendChild(button);
        }
    }
}
// SPIN THE WHEEL GAME

const wheelChallenges = [
    "🎬 Name your favourite Telugu movie!",
    "🎵 Sing your favourite song!",
    "😂 Tell a joke!",
    "💃 Show your favourite dance step!",
    "⭐ Name your favourite actor!",
    "🎭 Act like a movie character!",
    "🎤 Guess a song in 5 seconds!",
    "🍿 Name a movie you can watch again and again!"
];

function showWheelGame() {
    document.getElementById("gameContent").innerHTML = `
        <h2>🎡 Spin the Wheel</h2>
        <p>Click the button and get your random challenge!</p>

        <div id="wheel" style="
            font-size: 90px;
            margin: 25px;
            transition: transform 2s;
        ">🎡</div>

        <div id="wheelResult" class="game-question">
            Ready to spin?
        </div>

        <button class="game-action" onclick="spinWheel()">
            SPIN NOW
        </button>
    `;
}

function spinWheel() {
    const wheel = document.getElementById("wheel");
    const result = document.getElementById("wheelResult");

    wheel.style.transform =
        "rotate(" + (Math.floor(Math.random() * 3600) + 720) + "deg)";

    result.textContent = "Spinning... 🎡";

    setTimeout(() => {
        const randomIndex = Math.floor(
            Math.random() * wheelChallenges.length
        );

        result.textContent = wheelChallenges[randomIndex];
    }, 2000);
}
// BRAIN TEASER QUESTIONS

const brainQuestions = [
    {
        question: "What has keys but cannot open locks?",
        options: ["A Door", "A Piano", "A Car", "A Box"],
        answer: "A Piano"
    },
    {
        question: "What has a face and two hands but no arms or legs?",
        options: ["A Clock", "A Robot", "A Doll", "A Mirror"],
        answer: "A Clock"
    },
    {
        question: "What gets wetter the more it dries?",
        options: ["Soap", "A Towel", "Water", "A Sponge"],
        answer: "A Towel"
    },
    {
        question: "What has one eye but cannot see?",
        options: ["A Needle", "A Cat", "A Camera", "A Fish"],
        answer: "A Needle"
    },
    {
        question: "What goes up but never comes down?",
        options: ["A Balloon", "Age", "Smoke", "An Aeroplane"],
        answer: "Age"
    }
];
// TIC TAC TOE GAME

let ticBoard = ["", "", "", "", "", "", "", "", ""];
let ticTurn = "❌";
let ticGameOver = false;

function showTicTacToe() {
    ticBoard = ["", "", "", "", "", "", "", "", ""];
    ticTurn = "❌";
    ticGameOver = false;

    document.getElementById("gameContent").innerHTML = `
        <h2>❌ Tic-Tac-Toe ⭕</h2>
        <h3 id="ticStatus">Player ❌'s Turn</h3>

        <div class="tic-board">
            ${ticBoard.map((cell, i) =>
                `<button class="tic-cell" onclick="playTic(${i})" id="tic${i}"></button>`
            ).join("")}
        </div>

        <button onclick="showTicTacToe()">🔄 Restart</button>
    `;
}

function playTic(index) {
    if (ticBoard[index] !== "" || ticGameOver) return;

    ticBoard[index] = ticTurn;
    document.getElementById("tic" + index).innerText = ticTurn;

    const wins = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    if (wins.some(line => line.every(i => ticBoard[i] === ticTurn))) {
        document.getElementById("ticStatus").innerText =
            ticTurn + " Wins! 🎉";
        ticGameOver = true;
        return;
    }

    if (ticBoard.every(cell => cell !== "")) {
        document.getElementById("ticStatus").innerText = "It's a Draw! 🤝";
        ticGameOver = true;
        return;
    }

    ticTurn = ticTurn === "❌" ? "⭕" : "❌";

    document.getElementById("ticStatus").innerText =
        "Player " + ticTurn + "'s Turn";
}
// TYPING SPEED CHALLENGE

let typingStartTime;
let typingTimer;

const typingText = "Entertainment makes life more enjoyable and exciting.";

function showTypingGame() {
    document.getElementById("gameContent").innerHTML = `
        <h2>⌨️ Typing Speed Challenge</h2>
        <p>Type the following sentence as quickly as possible!</p>

        <h3>${typingText}</h3>

        <textarea id="typingInput"
            class="game-input"
            placeholder="Start typing here..."
            oninput="checkTyping()"></textarea>

        <p id="typingResult">Your timer starts when you type.</p>
    `;

    typingStartTime = null;
    clearInterval(typingTimer);
}

function checkTyping() {
    const input = document.getElementById("typingInput");
    const result = document.getElementById("typingResult");

    if (!typingStartTime && input.value.length > 0) {
        typingStartTime = Date.now();

        typingTimer = setInterval(() => {
            const seconds = (Date.now() - typingStartTime) / 1000;
            result.innerHTML = `⏱️ Time: ${seconds.toFixed(1)} seconds`;
        }, 100);
    }

    if (input.value === typingText) {
        clearInterval(typingTimer);

        const timeTaken = (Date.now() - typingStartTime) / 1000;
        const wordsPerMinute = Math.round(
            (typingText.split(" ").length / timeTaken) * 60
        );

        result.innerHTML = `
            🎉 Completed!<br>
            ⏱️ Time: ${timeTaken.toFixed(2)} seconds<br>
            ⚡ Speed: ${wordsPerMinute} WPM
            <br><button onclick="showTypingGame()">Play Again</button>
        `;

        input.disabled = true;
    }
}

// BRAIN TEASER GAME

function showBrainQuestion() {
    const q = brainQuestions[currentQuestion];

    let optionsHTML = "";

    q.options.forEach(option => {
        optionsHTML += `
            <button onclick="checkBrain('${option}')">
                ${option}
            </button>
        `;
    });

    document.getElementById("gameContent").innerHTML = `
        <h2>🧩 Brain Teaser</h2>
        <p>Question ${currentQuestion + 1} of ${brainQuestions.length}</p>

        <div class="game-question">${q.question}</div>

        <div class="game-options">${optionsHTML}</div>

        <div class="game-feedback" id="feedback"></div>

        <p class="game-score">Score: ${score}</p>
    `;
}

function checkBrain(answer) {
    if (answered) return;

    answered = true;

    if (answer === brainQuestions[currentQuestion].answer) {
        score += 10;

        document.getElementById("feedback").textContent =
            "Correct! 🧠 +10 points";
    } else {
        document.getElementById("feedback").textContent =
            "Wrong! Correct answer: " +
            brainQuestions[currentQuestion].answer;
    }

    addNextButton();
}
// CLOSE GAME
function closeGame() {
    document.getElementById("gameModal").style.display = "none";
}

// TOLLYWOOD PICTURE CHALLENGE

const tollywoodQuestions = [
    {
        type: "movie",
        clue: "images/tollywood1.jpg",
        question: "Identify this Telugu movie.",
        options: ["Magadheera", "Baahubali", "Rudhramadevi", "Arundhati"],
        answer: "Baahubali"
    },
    {
        type: "actor",
        clue: "images/maheshbabu.png",
        question: "Can you identify this Telugu superstar?",
        answer: "Mahesh Babu"

    },
    {
    	type: "actor",
    	clue: "images/bhagyashri.png",
    	question: "Identify this Telugu actress using the clues.",
    	answer: "Bhagyashri Borse"
    }

];

let tollywoodIndex = 0;
let tollywoodScore = 0;


function showTollywoodQuestion() {
    const q = tollywoodQuestions[tollywoodIndex];

    document.getElementById("gameContent").innerHTML = `
        <h2>🎬 Tollywood Picture Challenge</h2>

        <h3>Question ${tollywoodIndex + 1} / ${tollywoodQuestions.length}</h3>

        <h3>${q.type === "movie" ? "🎥 Guess the Movie" : "⭐ Guess the Actor"}</h3>

        <img src="${q.clue}"
             alt="Picture clue"
             onerror="this.style.display='none';"
             style="width:100%; max-width:400px; height:250px; object-fit:contain; border-radius:12px;">

        <p>${q.question}</p>

        <input type="text" id="tollywoodAnswer"
               placeholder="Type your answer here..."
               style="padding:12px; width:80%; border-radius:8px;">

        <br><br>

        <button onclick="checkTollywoodAnswer()">Submit Answer</button>

        <p id="tollywoodFeedback"></p>

        <p>🏆 Score: ${tollywoodScore}</p>
    `;
}

// CHECK TOLLYWOOD ANSWER


function checkTollywoodAnswer() {
    const q = tollywoodQuestions[tollywoodIndex];

    const input = document.getElementById("tollywoodAnswer");
    const feedback = document.getElementById("tollywoodFeedback");

    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = q.answer.trim().toLowerCase();

    if (userAnswer === "") {
        feedback.innerHTML = "⚠️ Please enter your answer!";
        return;
    }

    input.disabled = true;

    if (userAnswer === correctAnswer) {
        tollywoodScore += 10;
        feedback.innerHTML = "🎉 Correct Answer! +10 Points";
        feedback.style.color = "#00ff88";
    } else {
        feedback.innerHTML = `❌ Wrong Answer! Correct answer: ${q.answer}`;
        feedback.style.color = "#ff5555";
    }

    document.getElementById("gameContent").innerHTML += `
        <button onclick="nextTollywoodQuestion()">
            Next Question ➡️
        </button>
    `;
}


// NEXT QUESTION

function nextTollywoodQuestion() {
    tollywoodIndex++;

    if (tollywoodIndex < tollywoodQuestions.length) {
        showTollywoodQuestion();
    } else {
        showTollywoodResult();
    }
}


// FINAL RESULT

function showTollywoodResult() {
    document.getElementById("gameContent").innerHTML = `
        <h2>🏆 Challenge Completed!</h2>
        <h1>${tollywoodScore} / ${tollywoodQuestions.length * 10}</h1>
        <h3>Your Final Score</h3>
        <p>Great job playing Tollywood Picture Challenge!</p>
        <button onclick="startGame('tollywood')">Play Again 🔄</button>
        <button onclick="closeGame()">Exit</button>
    `;
}

