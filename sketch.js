const r = require("raylib");

function running() {
    return !r.WindowShouldClose();
}

const createMatrix = function (width, height, blockSize) {
    const matrix = [];
    for (let row = 0; row < height; row += blockSize) {
        const cols = [];
        for (let col = 0; col < width; col += blockSize) {
            cols.push({ x: col, y: row, flag: false });
        }
        matrix.push(cols);
    }
    return matrix;
};

function setup() {
    const WIDTH = 600;
    const HEIGHT = 600;
    const title = "Tetris";
    const fps = 60;

    r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, title);
    r.SetTargetFPS(fps);


    const shapes = {
        i: {
            width: 1,
            height: 4,
            points: [
                [{ r: 255, g: 0, b: 0, a: 255 }],
                [{ r: 255, g: 0, b: 0, a: 255 }],
                [{ r: 255, g: 0, b: 0, a: 255 }],
                [{ r: 255, g: 0, b: 0, a: 255 }]
            ]
        },
        j: {
            width: 2,
            height: 4,
            points: [
                [{ r: 255, g: 0, b: 0, a: 255 }, { r: 255, g: 0, b: 0, a: 255 }],
                [{ r: 255, g: 0, b: 0, a: 255 }, r.BLUE],
                [{ r: 255, g: 0, b: 0, a: 255 }, r.BLUE],
                [{ r: 255, g: 0, b: 0, a: 255 }, r.BLUE]
            ]
        },
        o: {
            width: 2,
            height: 2,
            points: [
                [{ r: 255, g: 0, b: 0, a: 255 }, { r: 255, g: 0, b: 0, a: 255 }],
                [{ r: 255, g: 0, b: 0, a: 255 }, { r: 255, g: 0, b: 0, a: 255 }],
            ]
        },
        s: {
            width: 3,
            height: 2,
            points: [
                [r.BLUE, { r: 255, g: 0, b: 0, a: 255 }, { r: 255, g: 0, b: 0, a: 255 }],
                [{ r: 255, g: 0, b: 0, a: 255 }, { r: 255, g: 0, b: 0, a: 255 }, r.BLUE],
            ]
        },
        t: {
            width: 3,
            height: 2,
            points: [
                [{ r: 255, g: 0, b: 0, a: 255 }, { r: 255, g: 0, b: 0, a: 255 }, { r: 255, g: 0, b: 0, a: 255 }],
                [r.BLUE, { r: 255, g: 0, b: 0, a: 255 }, r.BLUE],
            ]
        },
    };


    const currentShape = shapes.s;
    const blockSize = 30;
    const window = { width: WIDTH, height: WIDTH };
    const dropPoint = { x: WIDTH / 2, y: 0 };
    const windowMatrix = createMatrix(WIDTH, HEIGHT, blockSize);
    // console.log(windowMatrix);   

    return { window, shapes, dropPoint, blockSize, currentShape };
}

function getRotated90deg(bitmap) {
    const rotated = [];

    for (let i = 0; i < bitmap.width; i++) {
        const colsInRow = [];

        for (let j = bitmap.height - 1; j >= 0; j--) {
            colsInRow.push(bitmap.points[j][i]);
        }

        rotated.push(colsInRow);
    }

    return {
        width: rotated[0].length,
        height: rotated.length,
        points: rotated
    };
}


function update(world) {
    if (r.IsKeyPressed(r.KEY_UP)) {
        world.currentShape = getRotated90deg(world.currentShape);
    }
    if (r.IsKeyPressed(r.KEY_RIGHT)) {
        world.dropPoint.x += world.blockSize;
    }
    if (r.IsKeyPressed(r.KEY_LEFT)) {
        world.dropPoint.x -= world.blockSize;
    }

    world.dropPoint.y += 2;
    // console.log(world.shapes.i);
}

const drawShape = function (shape, startX, startY, blockSize) {
    for (let row = 0; row < shape.length; row++) {
        for (let col = 0; col < shape[row].length; col++) {
            r.DrawRectangle(startX + (col * blockSize), startY + (row * blockSize), blockSize, blockSize, shape[row][col]);
        }
    }
};

const drawGrid = function (blockSize, window) {
    for (let row = 0; row < window.height; row += blockSize) {
        r.DrawLine(row, 0, row, window.height, r.BLACK);
    }
    for (let col = 0; col < window.width; col += blockSize) {
        r.DrawLine(0, col, window.width, col, r.BLACK);
    }
};

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLUE);
    drawGrid(world.blockSize, world.window);
    drawShape(world.currentShape.points, world.dropPoint.x, world.dropPoint.y, world.blockSize);
    r.EndDrawing();
}


function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};