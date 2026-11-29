
// const bitmap = [
//     [1, 1],
//     [1, 0],
//     [1, 1],
// ];
const curr = [
    [1, 1, 1],
    [0, 1, 0],
];
// const update = [
//     [0, 1, 0],
//     [1, 1, 1],
// ];
// const grid = matrix(5, 4);
// pushMatrix(1, 1, grid, curr);
// console.log(grid);
// popMatrix(1, 1, grid, curr);
// pushMatrix(2, 1, grid, curr);
// console.log(grid);
// popMatrix(2, 1, grid, curr);
// pushMatrix(3, 1, grid, curr);
// console.log(grid);

const shape = {
    color: { r: 255, g: 255 },
    blocks: [
        [0, 1, 1],
        [1, 1, 0],
    ]
};

// colorMatrix(shape, grid, { row: 1, col: 1 });
// console.log(grid);


const isGameOver = function (matrix) {
    for (let col = 0; col < matrix[0].length; col++) {
        let isFilled = true;
        for (let row = 0; row < matrix.length; row++) {
            if (matrix[row][col] === 0) {
                isFilled = false;
                break;
            }
        }
        if (isFilled) {
            return true;
        }
    }
    return false;
};

const matrix = [
    [0, 0, 0, 0, 0, 1],
    [0, 0, 1, 0, 0, 1],
    [0, 0, 1, 0, 0, 1],
    [0, 0, 1, 0, 0, 1],
    [1, 1, 1, 1, 1, 1],
];

console.log(isGameOver(matrix));