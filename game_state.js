const r = require("raylib");
const { palette } = require("./constant");
const checkGameOver = function (matrix) {
    for (let col = 0; col < matrix[0].length; col++) {
        if (matrix[0][col].active === true) {
            return true;
        }
    }

    return false;
};

const drawGameOver = function (score) {
    r.DrawText(`Game Over \n Score : ${score}`, 100, 100, 44, r.WHITE);
};

const resetBoard = function (board) {
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            board[row][col].active = false;
            board[row][col].color = palette.board;
        }
    }
};

const updateGameState = function (gameState, board) {
    gameState.isGameOver = checkGameOver(board);
    if (gameState.isGameOver && r.IsKeyPressed(r.KEY_SPACE)) {
        resetBoard(board);
        gameState.isGameOver = false;
    }
};

module.exports = {
    updateGameState,
    drawGameOver
};