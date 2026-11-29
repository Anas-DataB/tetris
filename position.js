const r = require("raylib");

const getPosition = function (row, col) {
    return { row, col };
};


function calculateNextPosition(board, shape, shapePos, timer) {
    const nextPos = getPosition(shapePos.row, shapePos.col);
    handleInput(board, shape, nextPos, timer);
    if (timer.interval >= timer.stop) {
        timer.interval = 0;
        nextPos.row++;
    }

    return nextPos;
}

const canRightShift = function (shape, board, shapePos) {
    const col = shapePos.col + shape.blocks[0].length;
    if (!(board[shapePos.row][col])) return false;

    for (let row = 0; row < shape.blocks.length; row++) {
        if (
            shape.blocks[row][shape.blocks[row].length - 1] === 1 &&
            board[shapePos.row + row][col].active
        ) {
            return false;
        }
    }

    return true;
};

const canLeftShift = function (shape, board, shapePos) {
    const col = shapePos.col;
    if (!(board[shapePos.row][col - 1])) return false;

    for (let row = 0; row < shape.blocks.length; row++) {
        if (
            shape.blocks[row][0] === 1 &&
            board[shapePos.row + row][col - 1].active
        ) {
            return false;
        }
    }

    return true;
};

function handleInput(board, shape, nextPos, timer) {

    if (r.IsKeyPressed(r.KEY_RIGHT) && canRightShift(shape, board, nextPos)) {
        nextPos.col += 1;
    }

    if (r.IsKeyPressed(r.KEY_LEFT) && canLeftShift(shape, board, nextPos)) {
        nextPos.col -= 1;
    }

    if (r.IsKeyDown(r.KEY_DOWN)) {
        timer.interval += 0.1;
    }

}

function updateShapePosition(shapePos, nextPos) {
    shapePos.row = nextPos.row;
    shapePos.col = nextPos.col;
}

function resetPos(shapePos) {
    shapePos.row = 0;
    shapePos.col = 3;
}


module.exports = {
    calculateNextPosition,
    updateShapePosition,
    resetPos,
};