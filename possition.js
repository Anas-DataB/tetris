const r = require("require");

const getPosition = function (row, col) {
    return { row, col };
};

function calculateNextPosition(shapePos) {
    const nextPos = getPosition(shapePos.row, shapePos.col);
    handleInput(nextPos);
    nextPos.row += 1;
    return nextPos;
}

function handleInput(nextPos) {
    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        nextPos.col += 1;
    }

    if (r.IsKeyPressed(r.KEY_LEFT)) {
        nextPos.col -= 1;
    }
}

module.exports = {
    calculateNextPosition,
};