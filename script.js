
const SETTINGS = {
  recipient: "Fatima",
  anniversaryCode: "191026",
  firstMeetAnswer: "cleaning area",
  letter: "Hi to my gorgeous bebe! 🥰\n\nI just wanted to take a moment to tell you how much you mean to me. You are the light of my life, and every day with you is a blessing. I love you more than words can express, and I can't wait to create more beautiful memories together. 💖\n\nForever yours,\n boyfie ❤️",
  prizes: [
    "A warm hug 🤗",
    "A kiss from me 😘",
    "A poem just for you 🫵"
  ]
};

const app = document.getElementById("app");

let entered = "";
let prizeIndex = 0;
let puzzleBoard = [];

function render(html) {
  app.innerHTML = html;
}

function welcome() {
  render(`
    <h1>Welcome ${SETTINGS.recipient}!</h1>
    <h2>I have a surprise for you, my gorgeous bebe!</h2>
    <button onclick="anniversary()">Open your surprise</button>
    <div class="small">A little something made just for you ♡</div>
  `);
}

function anniversary() {
  entered = "";

  render(`
    <div class="question">🔒 When is our anniversary?</div>
    <div class="dots" id="dots">○○○○○○</div>

    <div class="keypad">
      ${[1,2,3,4,5,6,7,8,9,0].map(n =>
        `<button onclick="key('${n}')">${n}</button>`
      ).join("")}
      <button onclick="backspace()">⌫</button>
    </div>

    <div class="feedback" id="feedback"></div>
  `);
}

function key(n) {
  if (entered.length >= SETTINGS.anniversaryCode.length) return;

  entered += n;

  document.getElementById("dots").textContent =
    "●".repeat(entered.length) +
    "○".repeat(SETTINGS.anniversaryCode.length - entered.length);

  if (entered.length === SETTINGS.anniversaryCode.length) {
    if (entered === SETTINGS.anniversaryCode) {
      setTimeout(meet, 350);
    } else {
      document.getElementById("feedback").textContent =
        "Not quite! Try again ♡";

      setTimeout(() => {
        entered = "";

        const dots = document.getElementById("dots");

        if (dots) {
          dots.textContent = "○".repeat(SETTINGS.anniversaryCode.length);
        }

        const feedback = document.getElementById("feedback");
        if (feedback) feedback.textContent = "";
      }, 900);
    }
  }
}

function backspace() {
  entered = entered.slice(0, -1);

  const dots = document.getElementById("dots");

  if (dots) {
    dots.textContent =
      "●".repeat(entered.length) +
      "○".repeat(SETTINGS.anniversaryCode.length - entered.length);
  }
}

function meet() {
  render(`
    <div class="question">🔒 Where did we go on our first meet?</div>

    <div class="actions">
      <input id="meetAnswer" type="text" placeholder="Type your answer">
      <button onclick="checkMeet()">Unlock</button>
      <div class="feedback" id="feedback"></div>
    </div>
  `);
}

function checkMeet() {
  const answer = document.getElementById("meetAnswer").value.trim().toLowerCase();

  if (answer === SETTINGS.firstMeetAnswer.toLowerCase()) {
    puzzle();
  } else {
    document.getElementById("feedback").textContent = "Try again, love ♡";
  }
}

function puzzle() {
  puzzleBoard = [0,1,2,3,4,5,6,7,8];

  for (let i = 0; i < 100; i++) {
    const empty = puzzleBoard.indexOf(8);
    const possible = [];

    if (empty % 3 > 0) possible.push(empty - 1);
    if (empty % 3 < 2) possible.push(empty + 1);
    if (empty >= 3) possible.push(empty - 3);
    if (empty < 6) possible.push(empty + 3);

    const move = possible[Math.floor(Math.random() * possible.length)];

    [puzzleBoard[empty], puzzleBoard[move]] =
      [puzzleBoard[move], puzzleBoard[empty]];
  }

  renderPuzzle();
}

function renderPuzzle() {
  render(`
    <div class="puzzle-container">
      <h2>Complete Our Picture ❤️</h2>
      <p>Arrange the nine pieces to reveal our photo!</p>

      <div class="sliding-puzzle">
        ${puzzleBoard.map((tile, position) => `
          <div
            class="puzzle-tile ${tile === 8 ? 'empty' : ''}"
            style="${tile === 8 ? '' : `
              background-image: url('./photos/puzzle-photo.jpg');
              background-position: ${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%;
            `}"
            onclick="moveTile(${position})">
          </div>
        `).join("")}
      </div>

      <p id="puzzle-message">You can do it, Bebe! 🥰</p>

      <button id="continue-puzzle" onclick="mixtape()" style="display:none;">
        Continue ❤️
      </button>
    </div>
  `);
}

function moveTile(position) {
  const empty = puzzleBoard.indexOf(8);

  const adjacent =
    Math.abs(Math.floor(position / 3) - Math.floor(empty / 3)) +
    Math.abs(position % 3 - empty % 3) === 1;

  if (!adjacent) return;

  [puzzleBoard[position], puzzleBoard[empty]] =
    [puzzleBoard[empty], puzzleBoard[position]];

  renderPuzzle();

  if (puzzleBoard.every((tile, index) => tile === index)) {
    document.getElementById("puzzle-message").textContent =
      "You completed our picture! I love you, Bebe! ❤️";

    document.getElementById("continue-puzzle").style.display = "inline-block";
  }
}

function mixtape() {
  render(`
    <div class="mixtape-container">
      <h2>My Short Message for You 🫰</h2>

      <div class="music-icon" id="musicIcon">🎵</div>

      <audio id="cassetteAudio" preload="auto" controls>
        <source src="./audio/message.mp3" type="audio/mpeg">
        Your browser does not support audio playback.
      </audio>

      <button id="playButton" onclick="playAudio()">
        ▶ Play ❤️
      </button>

      <p id="audioStatus">A little message just for you. ❤️</p>

      <p>Every moment with you is special, Bebe. 🥰</p>

      <button onclick="stopAudio(); letter()">Continue ❤️</button>
    </div>
  `);
}

function playAudio() {
  const audio = document.getElementById("cassetteAudio");
  const button = document.getElementById("playButton");
  const icon = document.getElementById("musicIcon");
  const status = document.getElementById("audioStatus");

  if (audio.paused) {
    status.textContent = "Loading your message...";

    audio.play()
      .then(() => {
        button.textContent = "⏸ Pause";
        icon.classList.add("playing");
        status.textContent = "Now playing for you, Bebe! ❤️";
      })
      .catch(error => {
        button.textContent = "▶ Play ❤️";
        status.textContent = "Unable to play. Check your audio file.";
        console.error("Audio playback error:", error);
      });
  } else {
    audio.pause();
    button.textContent = "▶ Play ❤️";
    icon.classList.remove("playing");
    status.textContent = "Music paused.";
  }
}


function stopAudio() {
  const audio = document.getElementById("cassetteAudio");

  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}


function letter() {
  render(`
    <div class="envelope" onclick="openLetter()">
      <p id="letterText">Tap to open ♡</p>
    </div>

    <div class="small">Tap to take out your letter</div>

    <button onclick="spinPage()">Continue ❤️</button>
  `);
}

function openLetter() {
  document.getElementById("letterText").textContent = SETTINGS.letter;
}

function spinPage() {
  render(`
    <div class="question">SPIN TO WIN</div>
    <div class="gift" id="gift" onclick="spin()">🎁</div>
    <button onclick="spin()">SPIN</button>
    <div class="result" id="result"></div>
    <div class="small">One last surprise for you ♡</div>
  `);
}

function spin() {
  const gift = document.getElementById("gift");
  const result = document.getElementById("result");

  gift.classList.remove("spin");
  void gift.offsetWidth;
  gift.classList.add("spin");

  result.textContent = "";

  setTimeout(() => {
    result.textContent = SETTINGS.prizes[prizeIndex % SETTINGS.prizes.length];
    prizeIndex++;
  }, 500);
}

welcome();
