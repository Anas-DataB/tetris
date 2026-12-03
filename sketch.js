const r = require("raylib");
const { colorBoard, clearShapePreview } = require("./matrix");
const { drawBoard, clearCompletedRows, drawBoardGrid } = require("./board");
const { canPlaceShape } = require("./collision");
const {
    calculateNextPosition,
    updateShapePosition,
    resetPos,
    highlightNextPossiblePosition,
    unhighlightNextPossiblePosition,
} = require("./position");
const {
    lockShape,
    spawnNewShape,
    drawNextShape,
    handleShapeRotation,
} = require("./shape");
const { updateGameState, drawGameOver } = require("./game_state");
const {
    board,
    window,
    blockSize,
    currentShape,
    shapePos,
    timer,
    gameState,
    grid,
    palette,
    nextShape,
} = require("./constant");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const title = "Tetris";
    const fps = 60;

    r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(window.width, window.height, title);
    r.SetTargetFPS(fps);

    // colorBoard(currentShape, board, shapePos);
    return {
        board,
        window,
        blockSize,
        currentShape,
        shapePos,
        timer,
        gameState,
        grid,
        palette,
        nextShape,
    };
}

function update(world) {
    const { board, currentShape, shapePos, timer, gameState, palette } = world;
    updateGameState(gameState, board);

    if (gameState.isGameOver) {
        return;
    }

    handleShapeRotation(currentShape, board, shapePos, palette);
    updateTimer(timer);

    if (!canPlaceShape(currentShape, board, shapePos)) {
        lockShape(currentShape, board, shapePos);
        world.board = clearCompletedRows(board);

        resetPos(shapePos);
        spawnNewShape(world);
        gameState.score += 1;
        return;
    }

    clearShapePreview(currentShape, board, shapePos, palette.board);
    unhighlightNextPossiblePosition(
        board,
        { ...shapePos },
        currentShape,
        palette.board,
    );

    const nextPos = calculateNextPosition(board, currentShape, shapePos, timer);
    updateShapePosition(shapePos, nextPos);
    // highlightNextPossiblePosition(board, { ...nextPos }, currentShape);
    colorBoard(currentShape, board, shapePos);
}

function updateTimer(timer) {
    timer.interval += r.GetFrameTime();
}

const drawScore = function (score) {
    r.DrawText(`Score\n   ${score}`, 450, 100, 40, r.WHITE);
};

function draw(world) {
    const { board, blockSize, gameState, grid, palette, nextShape } = world;
    r.BeginDrawing();
    r.ClearBackground(palette.bg);
    drawBoard(board, blockSize);
    drawBoardGrid(blockSize, grid);
    drawNextShape(blockSize, nextShape);
    drawScore(gameState.score);
    if (gameState.isGameOver) {
        drawGameOver(gameState.score);
    }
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
