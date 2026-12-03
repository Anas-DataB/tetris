const { createColorBoard: createBoard } = require("./matrix");
const { getRandomShape } = require("./shape");

const blockSize = 40;
const WIDTH = 600;
const HEIGHT = 720;
const rows = HEIGHT / blockSize;
const cols = (WIDTH - 40 * 5) / blockSize;
const grid = {
    rows,
    cols,
};

const timer = {
    interval: 0,
    stop: 0.5,
};

const shapePos = {
    row: 0,
    col: Math.round(cols / 2),
};

const gameState = {
    isGameOver: false,
    score: 0,
};

const palette = {
    board: { r: 0, g: 0, b: 0, a: 255 },
    bg: {
        r: 38,
        g: 45,
        b: 75,
        a: 235,
    },
};

const currentShape = getRandomShape();
const nextShape = getRandomShape();

const window = { width: WIDTH, height: HEIGHT };
const board = createBoard(rows, cols, palette.board);

module.exports = {
    blockSize,
    rows,
    cols,
    grid,
    timer,
    shapePos,
    gameState,
    palette,
    currentShape,
    nextShape,
    window,
    board,
};
