
const pushMatrix = function (startRow, startCol, matrix1, matrix2) {
    const endRow = startRow + matrix2.length;
    const endCol = startCol + matrix2[0].length;

    if (endRow > matrix1.length) return;
    if (endCol > matrix1[0].length) return;

    for (let row = startRow; row < endRow; row++) {
        for (let col = startCol; col < endCol; col++) {
            matrix1[row][col] = matrix2[row - startRow][col - startCol];
        }
    }

};


const popMatrix = function (startRow, startCol, matrix, matrix2) {
    const endRow = startRow + matrix2.length;
    const endCol = startCol + matrix2[0].length;

    if (endRow > matrix.length) return;
    if (endCol > matrix[0].length) return;

    for (let row = startRow; row < endRow; row++) {
        for (let col = startCol; col < endCol; col++) {
            matrix[row][col] = 0;
        }
    }

};


const createZeroMatrix = function (rows, cols) {
    const matrix = [];
    for (let row = 0; row < rows; row++) {
        const colsInRow = [];
        for (let col = 0; col < cols; col++) {
            colsInRow.push(0);
        }
        matrix.push(colsInRow);
    }
    return matrix;
    x;
};

const createColorBoard = function (rows, cols, color) {
    const matrix = [];
    for (let row = 0; row < rows; row++) {
        const colsInaRow = [];
        for (let col = 0; col < cols; col++) {
            colsInaRow.push({ active: false, color });
        }
        matrix.push(colsInaRow);
    }
    return matrix;
};

const colorBoard = function (shape, colorBoard, currPos) {
    const endRow = currPos.row + shape.blocks.length;
    const endCol = currPos.col + shape.blocks[0].length;
    for (let row = currPos.row; row < endRow; row++) {
        for (let col = currPos.col; col < endCol; col++) {
            if (shape.blocks[row - currPos.row][col - currPos.col]) {
                colorBoard[row][col].color = shape.color;
            }
        }
    }
};



const clearShapePreview = function (shape, colorBoard, currPos, defaultColor) {
    // const color = { r: 0, g: 0, b: 0, a: 255 };
    const endRow = currPos.row + shape.blocks.length;
    const endCol = currPos.col + shape.blocks[0].length;

    for (let row = currPos.row; row < endRow; row++) {
        for (let col = currPos.col; col < endCol; col++) {
            if (shape.blocks[row - currPos.row][col - currPos.col]) {
                colorBoard[row][col].color = defaultColor;
            }
        }
    }
};

const getRotated90deg = function (bitmap) {
    const rotated = [];

    for (let i = 0; i < bitmap[0].length; i++) {
        const colsInRow = [];

        for (let j = bitmap.length - 1; j >= 0; j--) {
            colsInRow.push(bitmap[j][i]);
        }

        rotated.push(colsInRow);
    }

    return rotated;
};

const matrix = function (row, col) {
    const matrix = [];
    for (let i = 0; i < row; i++) {
        const cols = [];
        for (let j = 0; j < col; j++) {
            cols.push(0);
        }
        matrix.push(cols);
    }
    return matrix;
};

module.exports = {
    createColorBoard,
    createZeroMatrix,
    colorBoard,
    clearShapePreview,
    getRotated90deg
};