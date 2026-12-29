import { Container } from "../js/pixi.mjs";

import { STATE, PAGES } from "../index.js";

import GameGrid from "../components/GameGrid.js";
import AlertForm from "../components/general/AlertForm.js";
import { GameGridCellData } from "../components/GameGridCell.js";
import Button, { ButtonData } from "../components/general/Button.js";
import { drawBackground } from "../components/general/Background.js";

import { SCREEN_SIZE } from "../models/Interface.js";
import Game, { GAME_STATUSES } from "../models/Game.js";

export function swapCurrentPlayer() {
    STATE.currentPlayerNum =
        STATE.currentPlayerNum === 1
            ? 2
            : 1;
}

export default function DrawGame(currentStage) {
    currentStage.removeChildren(0);

    drawBackground(currentStage);

    // Start game
    const game = new Game();

    // A function to complete the game.
    function endGame(currentMap) {
        // End alert
        const winAlertText = game.winner !== null
            ? `${game.winner.name} win!`
            : 'Draw!';
        const alertForm = new AlertForm(winAlertText, 'Reset', () => {
            game.restart();
            currentMap.restartMap();
            currentStage.removeChildren(currentStage.children.length - 1);
        })
        currentStage.addChild(alertForm.view);
    }

    // TODO: The rating line of two players

    // Отступы игрового поля и кнопки возврата от краёв экрана
    const gridMarginTop = 60;
    const gridGapToButton = 40;
    const returnButtonMargin = 20;

    // The playing field
    const gridWidth = GameGridCellData.width * 3;
    const gridHeight = GameGridCellData.height * 3;

    // Кнопка возврата прижата к нижнему краю - она больше не наезжает на поле
    const returnButtonY = SCREEN_SIZE.height - ButtonData.height - returnButtonMargin;

    // Масштаб кнопки: на узких экранах ужимается, чтобы влезть по ширине
    const returnButtonScale = Math.min(
        1,
        (SCREEN_SIZE.width - returnButtonMargin * 2) / ButtonData.width
    );
    const returnButtonWidth = ButtonData.width * returnButtonScale;

    // Поле размещается только над кнопкой; по ширине оно занимает столько же,
    // сколько кнопка возврата (не ужимается сильнее её), по высоте - влезает
    // над кнопкой; если места мало - уменьшается целиком, а не обрезается
    const availableHeight = Math.max(0, returnButtonY - gridMarginTop - gridGapToButton);
    const gridScale = Math.min(
        1,
        availableHeight / gridHeight,
        returnButtonWidth / gridWidth
    );

    const currentMap = new GameGrid(
        0,
        0,
        (cellIndexes) => {
            // Tracking for winning combinations
            game.playerMove(currentMap.map, cellIndexes);
            // If the game is over, start the end game function
            if (game.status === GAME_STATUSES.ended) {
                endGame(currentMap)
            }
        }
    )

    // Adding a grid to the screen (в контейнере, чтобы масштабировать всё поле целиком)
    const gridContainer = new Container();
    gridContainer.scale.set(gridScale);
    gridContainer.x = (SCREEN_SIZE.width - gridWidth * gridScale) / 2;
    gridContainer.y = gridMarginTop
        + Math.max(0, (availableHeight - gridHeight * gridScale) / 2);
    currentMap.view.forEach(child => {
        gridContainer.addChild(child.view);
    })
    currentStage.addChild(gridContainer);

    // The return button to the menu.
    // Координаты передаём нулями: внутри Button спрайт и текст кладутся по
    // абсолютным координатам, а при масштабировании view они уехали бы.
    // Поэтому view масштабируется из точки (0,0) и позиционируется отдельно.
    const returnButton = new Button(
        0,
        0,
        'Return',
        () => {
            STATE.currentPage = PAGES.menu;
            STATE.currentPage.draw();
        });
    returnButton.view.scale.set(returnButtonScale);
    returnButton.view.x = (SCREEN_SIZE.width - ButtonData.width * returnButtonScale) / 2;
    returnButton.view.y = SCREEN_SIZE.height - ButtonData.height * returnButtonScale - returnButtonMargin;
    currentStage.addChild(returnButton.view);
}

