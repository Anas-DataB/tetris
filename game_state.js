const r = require("raylib");
const checkGameOver = function (matrix) {
    for (let col = 0; col < matrix[0].length; col++) {
        if (matrix[0][col].active === true) {
            return true;
        }
    }

    return false;
};

const drawGameOver = function (score) {
    r.DrawText(`Game Over \n Score : ${score}`, 100, 100, 44, r.RED);
};

const updateGameState = function (gameState, board) {
    gameState.isGameOver = checkGameOver(board);
};

module.exports = {
    updateGameState,
    drawGameOver
};