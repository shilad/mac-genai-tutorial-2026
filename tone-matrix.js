// Tone Matrix — starter code
// The grid and playback cursor work. Your job: make it play sound.

const ROWS = 16;
const COLS = 16;

// Pentatonic scale frequencies (Hz), row 0 = highest pitch, row 15 = lowest.
const NOTE_FREQUENCIES = [
    987.77,  // B5
    880.00,  // A5
    739.99,  // F#5
    659.25,  // E5
    587.33,  // D5
    493.88,  // B4
    440.00,  // A4
    369.99,  // F#4
    329.63,  // E4
    293.66,  // D4
    246.94,  // B3
    220.00,  // A3
    185.00,  // F#3
    164.81,  // E3
    146.83,  // D3
    123.47,  // B2
];

// --- Grid state ---

const grid = [];
for (let r = 0; r < ROWS; r++) {
    grid[r] = [];
    for (let c = 0; c < COLS; c++) {
        grid[r][c] = false;
    }
}

// --- Build the DOM grid ---

const gridEl = document.getElementById("grid");
const cells = [];  // cells[r][c] = <div> element

for (let r = 0; r < ROWS; r++) {
    cells[r] = [];
    for (let c = 0; c < COLS; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = r;
        cell.dataset.col = c;
        gridEl.appendChild(cell);
        cells[r][c] = cell;
    }
}

// --- Click and drag ---

let painting = false;
let paintValue = true;

gridEl.addEventListener("mousedown", (e) => {
    const cell = e.target;
    if (!cell.classList.contains("cell")) return;
    const r = parseInt(cell.dataset.row);
    const c = parseInt(cell.dataset.col);
    painting = true;
    paintValue = !grid[r][c];
    setCell(r, c, paintValue);
});

gridEl.addEventListener("mousemove", (e) => {
    if (!painting) return;
    const cell = e.target;
    if (!cell.classList.contains("cell")) return;
    const r = parseInt(cell.dataset.row);
    const c = parseInt(cell.dataset.col);
    setCell(r, c, paintValue);
});

document.addEventListener("mouseup", () => {
    painting = false;
});

function setCell(r, c, value) {
    grid[r][c] = value;
    cells[r][c].classList.toggle("on", value);
}

// --- Playback ---

let playing = false;
let cursorCol = 0;
let tempo = 120;  // BPM
let intervalId = null;

const playBtn = document.getElementById("play-btn");
const clearBtn = document.getElementById("clear-btn");
const tempoSlider = document.getElementById("tempo");

playBtn.addEventListener("click", () => {
    if (playing) {
        stop();
    } else {
        start();
    }
});

clearBtn.addEventListener("click", () => {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            setCell(r, c, false);
        }
    }
});

tempoSlider.addEventListener("input", (e) => {
    tempo = parseInt(e.target.value);
    if (playing) {
        stop();
        start();
    }
});

function start() {
    playing = true;
    playBtn.textContent = "Pause";
    playBtn.classList.add("active");
    step();
    intervalId = setInterval(step, msPerStep());
}

function stop() {
    playing = false;
    playBtn.textContent = "Play";
    playBtn.classList.remove("active");
    clearInterval(intervalId);
    clearCursor();
}

function msPerStep() {
    // At the given BPM, one beat = one column.
    return 60000 / tempo;
}

function step() {
    clearCursor();
    for (let r = 0; r < ROWS; r++) {
        cells[r][cursorCol].classList.add("cursor");
        if (grid[r][cursorCol]) {
            playNote(r, cursorCol);
        }
    }
    cursorCol = (cursorCol + 1) % COLS;
}

function clearCursor() {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            cells[r][c].classList.remove("cursor");
        }
    }
}

// --- Audio stub ---

// TODO: Make this play actual sound!
// Each row maps to a musical note — see NOTE_FREQUENCIES above.
// Row 0 is the highest pitch, row 15 is the lowest.
// Hint: look into the Web Audio API (AudioContext, OscillatorNode).
function playNote(row, column) {
    console.log("♪ row=" + row + " freq=" + NOTE_FREQUENCIES[row] + "Hz");
}
