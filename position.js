const r = require("raylib");
const { canPlaceShape } = require("./collision");

const getPosition = function (row, col) {
    return { row, col };
};

/**
 * if timer crosses .5 sec
 *  move down
 * if right is pressed
 *  move right
 * if left is pressed
 *  move left
 */

function calculateNextPosition(board, shape, shapePos, timer) {
    const nextPos = { ...shapePos };
    handleInput(board, shape, nextPos, timer);
    if (timer.interval >= timer.stop) {
        timer.interval = 0;
        nextPos.row++;
    }

    return nextPos;
}

const canRightShift = function (shape, board, shapePos) {
    const col = shapePos.col + shape.blocks[0].length;
    if (!board[shapePos.row][col]) return false;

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
    if (!board[shapePos.row][col - 1]) return false;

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

const nextPossiblePosition = function (shape, matrix, shapePos) {
    // console.log(shapePos);
    if (canPlaceShape(shape, matrix, shapePos)) {
        shapePos.row += 1;
        nextPossiblePosition(shape, matrix, shapePos);
    }
    return shapePos;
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

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        const nextPossiblePos = nextPossiblePosition(shape, board, {
            ...nextPos,
        });
        nextPos.row = nextPossiblePos.row - 1;
        nextPos.col = nextPossiblePos.col;
        timer.interval += 0.3;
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

const highlightNextPossiblePosition = function (board, shapePos, currentShape) {
    const nextPossiblePos = nextPossiblePosition(currentShape, board, shapePos);
    // console.log(nextPossiblePos);
    for (
        let row = nextPossiblePos.row;
        row < nextPossiblePos.row + currentShape.blocks.length;
        row++
    ) {
        for (
            let col = nextPossiblePos.col;
            col < nextPossiblePos.col + currentShape.blocks[0].length;
            col++
        ) {
            if (
                currentShape.blocks[row - nextPossiblePos.row][
                    col - nextPossiblePos.col
                ]
            ) {
                board[row][col].color = { r: 100, g: 180, b: 190, a: 45 };
            }
        }
    }
    // console.log(nextPossiblePos);
};

const unhighlightNextPossiblePosition = function (
    board,
    shapePos,
    currentShape,
    color,
) {
    const nextPossiblePos = nextPossiblePosition(currentShape, board, shapePos);
    // console.log(nextPossiblePos);
    for (
        let row = nextPossiblePos.row;
        row < nextPossiblePos.row + currentShape.blocks.length;
        row++
    ) {
        for (
            let col = nextPossiblePos.col;
            col < nextPossiblePos.col + currentShape.blocks[0].length;
            col++
        ) {
            if (
                currentShape.blocks[row - nextPossiblePos.row][
                    col - nextPossiblePos.col
                ]
            ) {
                board[row][col].color = color;
            }
        }
    }
};

module.exports = {
    calculateNextPosition,
    updateShapePosition,
    resetPos,
    highlightNextPossiblePosition,
    unhighlightNextPossiblePosition,
};
