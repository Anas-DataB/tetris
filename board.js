const r = require("raylib");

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

const getInactiveRow = function (cols, color, active) {
    const row = [];
    for (let col = 0; col < cols; col++) {
        row.push({
            active,
            color,
        });
    }
    return row;
};

const clearCompletedRows = function (matrix) {
    for (let row = 0; row < matrix.length; row++) {
        let isFilled = true;
        for (let col = 0; col < matrix[row].length; col++) {
            if (matrix[row][col].active === false) {
                isFilled = false;
                break;
            }
        }
        if (isFilled) {
            matrix.splice(row, 1);
            row--;
            const inactiveRow = getInactiveRow(
                matrix[row].length,
                { r: 0, g: 0, b: 0, a: 255 },
                false,
            );
            matrix.unshift(inactiveRow);
        }
    }
};

const drawBoardGrid = function (blockSize, grid) {
    for (let row = 0; row < grid.cols; row++) {
        r.DrawLine(
            blockSize * row,
            0,
            blockSize * row,
            blockSize * grid.rows,
            r.BLACK,
        );
    }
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

module.exports = {
    drawBoard,
    clearCompletedRows,
    drawBoardGrid,
};
