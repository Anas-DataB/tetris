const r = require("raylib");
const { clearShapePreview, getRotated90deg } = require("./matrix");
const { unhighlightNextPossiblePosition } = require("./position");
const getRandomBlock = function () {
    const blocks = getShapeBlocks();
    const random = Math.floor(Math.random() * blocks.length);
    return blocks[random];
};

const getRandomColor = function () {
    const colors = getShapeColor();
    const random = Math.floor(Math.random() * colors.length);
    return colors[random];
};

const getRandomShape = function () {
    const color = getRandomColor();
    const blocks = getRandomBlock();
    return {
        color,
        blocks,
    };
};

const lockShape = function (shape, colorMatrix, shapePos) {
    for (let row = 0; row < shape.blocks.length; row++) {
        for (let col = 0; col < shape.blocks[row].length; col++) {
            if (shape.blocks[row][col] === 1) {
                const matrixRow = shapePos.row + row;
                const matrixCol = shapePos.col + col;

                colorMatrix[matrixRow][matrixCol].active = true;
                colorMatrix[matrixRow][matrixCol].color = shape.color;
            }
        }
    }
};

const getShapeColor = function () {
    return [
        { r: 0, g: 229, b: 255, a: 255 },
        { r: 68, g: 138, b: 255, a: 255 },
        { r: 255, g: 145, b: 0, a: 255 },
        { r: 255, g: 214, b: 0, a: 255 },
        { r: 57, g: 231, b: 95, a: 255 },
        { r: 255, g: 69, b: 96, a: 255 },
        { r: 179, g: 136, b: 255, a: 255 },
    ];
};
const getShapeBlocks = function () {
    return [
        [[1, 1, 1, 1]],
        [
            [1, 0, 0],
            [1, 1, 1],
        ],

        [
            [0, 0, 1],
            [1, 1, 1],
        ],
        [
            [1, 1],
            [1, 1],
        ],
        [
            [0, 1, 1],
            [1, 1, 0],
        ],
        [
            [1, 1, 0],
            [0, 1, 1],
        ],
        [
            [0, 1, 0],
            [1, 1, 1],
        ],
    ];
};

function getShapes() {
    return {
        I: {
            color: { r: 0, g: 229, b: 255, a: 255 },
            blocks: [[1, 1, 1, 1]],
        },

        J: {
            color: { r: 68, g: 138, b: 255, a: 255 },
            blocks: [
                [1, 0, 0],
                [1, 1, 1],
            ],
        },

        L: {
            color: { r: 255, g: 145, b: 0, a: 255 },
            blocks: [
                [0, 0, 1],
                [1, 1, 1],
            ],
        },

        O: {
            color: { r: 255, g: 214, b: 0, a: 255 },
            blocks: [
                [1, 1],
                [1, 1],
            ],
        },

        S: {
            color: { r: 57, g: 231, b: 95, a: 255 },
            blocks: [
                [0, 1, 1],
                [1, 1, 0],
            ],
        },

        Z: {
            color: { r: 255, g: 69, b: 96, a: 255 },
            blocks: [
                [1, 1, 0],
                [0, 1, 1],
            ],
        },

        T: {
            color: { r: 179, g: 136, b: 255, a: 255 },
            blocks: [
                [0, 1, 0],
                [1, 1, 1],
            ],
        },
    };
}

const drawNextShape = function (blockSize, nextShape) {
    for (let row = 0; row < nextShape.blocks.length; row++) {
        for (let col = 0; col < nextShape.blocks[row].length; col++) {
            if (nextShape.blocks[row][col] === 1) {
                r.DrawRectangle(
                    430 + col * blockSize,
                    250 + row * blockSize,
                    blockSize,
                    blockSize,
                    nextShape.color,
                );
            }
        }
    }
};

function handleShapeRotation(currentShape, board, shapePos, palette) {
    if (r.IsKeyPressed(r.KEY_UP)) {
        clearShapePreview(currentShape, board, shapePos, palette.board);
        unhighlightNextPossiblePosition(
            board,
            { ...shapePos },
            currentShape,
            palette.board,
        );

        const rotated = rotateShape(currentShape, board, shapePos);
        currentShape.blocks = rotated;
    }
}

function rotateShape(currentShape, board, shapePos) {
    const rotated = getRotated90deg(currentShape.blocks);

    if (!board[shapePos.row][shapePos.col + rotated[0].length]) {
        const offset =
            shapePos.col + rotated[0].length - board[shapePos.row].length;
        shapePos.col = shapePos.col - offset;
    }
    return rotated;
}

function spawnNewShape(world) {
    world.currentShape = world.nextShape;
    world.nextShape = getRandomShape();
}

module.exports = {
    // getShapes,
    lockShape,
    getRandomShape,
    spawnNewShape,
    drawNextShape,
    handleShapeRotation,
};
