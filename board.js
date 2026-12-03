const r = require("raylib");
const { rows } = require("./constant");

const drawBoard = function (board, blockSize) {
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            r.DrawRectangle(
                col * blockSize,
                row * blockSize,
                blockSize,
                blockSize,
                board[row][col].color,
            );
        }
    }
};

const inactiveCol = () => ({
    color: { r: 0, g: 0, b: 0, a: 255 },
    active: false,
});

const isInactiveCol = (col) => col.active === false;

const clearCompletedRows = function (board) {
    if (board.every((row) => row.some(isInactiveCol))) {
        return board;
    }
    return getUpdatedBored(board);
};

const drawVerticalLines = (grid, blockSize) => {
    for (let row = 0; row < grid.cols; row++) {
        r.DrawLine(
            blockSize * row,
            0,
            blockSize * row,
            blockSize * grid.rows,
            r.BLACK,
        );
    }
};

const drawHorizontalLines = (grid, blockSize) => {
    for (let col = 0; col < grid.rows; col++) {
        r.DrawLine(
            0,
            col * blockSize,
            blockSize * grid.cols,
            col * blockSize,
            r.BLACK,
        );
    }
};

const drawBoardGrid = function (blockSize, grid) {
    drawVerticalLines(grid, blockSize);
    drawHorizontalLines(grid, blockSize);
};

module.exports = {
    drawBoard,
    clearCompletedRows,
    drawBoardGrid,
};
const getUpdatedBored = (board) => {
    const newBoard = board.filter((row) => row.some(isInactiveCol));
    const clearRowCount = board.length - newBoard.length;
    const inactiveRow = () =>
        Array.from({ length: board[0].length }, inactiveCol);
    const inactiveRows = Array.from({ length: clearRowCount }, inactiveRow);
    newBoard.unshift(...inactiveRows);
    return newBoard;
};
