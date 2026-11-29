const { colorBoard } = require("./matrix");

const isWithinBoard = function (shape, matrix, shapePos) {
    const endRow = shapePos.row + shape.blocks.length;
    const endCol = shapePos.col + shape.blocks[0].length;

    if (shapePos.row < 0) return false;
    if (shapePos.col < 0) return false;

    if (endRow > matrix.length) return false;
    if (endCol > matrix[0].length) return false;

    return true;
};


const isOnGround = function (shape, matrix, currPos) {
    return shape.blocks.length + currPos.row === matrix.length;

};
const hasCollision = function (shape, colorBoard, currPos) {
    for (let row = 0; row < shape.blocks.length; row++) {
        for (let col = 0; col < shape.blocks[row].length; col++) {

            if (
                shape.blocks[row][col] &&
                colorBoard[currPos.row + row + 1][currPos.col + col].active
            ) {
                return true;
            }
        }
    }

    return false;
};

const canPlaceShape = function (shape, matrix, shapePos) {
    return !isOnGround(shape, matrix, shapePos) && !hasCollision(shape, matrix, shapePos);
};



module.exports = {
    isWithinBoard,
    canPlaceShape,
};