import { Container } from "../js/pixi.mjs";

import { STATE } from "../index.js";

import { SCREEN_ORIENTATION_TYPES, SCREEN_SIZE } from "../models/Interface.js";
import getPositioningPagesComponents from "../models/PositioningPagesComponents.js";

import PlayerEditor from "../components/PlayerEditorForm.js";
import MenuInterface from "../components/MenuInterface.js";
import { drawBackground } from "../components/general/Background.js";

// Отступы портретной раскладки
const PORTRAIT_GAP = 24;
const PORTRAIT_MARGIN = 20;

export default function DrawMenu(currentStage) {
    currentStage.removeChildren(0);

    drawBackground(currentStage);

    const menuContainer = new Container();
    const PositioningPagesComponents = getPositioningPagesComponents();

    const isPortrait = SCREEN_SIZE.orientationType === SCREEN_ORIENTATION_TYPES.portrait;
    const positionsData = isPortrait
        ? PositioningPagesComponents.menu[SCREEN_ORIENTATION_TYPES.portrait]
        : PositioningPagesComponents.menu[SCREEN_ORIENTATION_TYPES.landscape];

    console.log("Menu: current positions:", SCREEN_SIZE.orientationType, positionsData);
    // Пустые позиции для портрета затираются раскладкой ниже (?? на случай отсутствия ключей)
    const firstPlayerPosition = positionsData.firstPlayer ?? {};
    const menuInterfacePosition = positionsData.menuInterface ?? {};
    const secondPlayerPosition = positionsData.secondPlayer ?? {};

    // Game menu
    drawMenuInterface(menuContainer, menuInterfacePosition)

    // The form of changing the data of the first player
    drawPlayerEditor(menuContainer, STATE.playerList[0], firstPlayerPosition);

    // The form of changing the data of the second player
    drawPlayerEditor(menuContainer, STATE.playerList[1], secondPlayerPosition);

    if (isPortrait) {
        // Вертикальная раскладка: блоки в столбик, по центру, с масштабированием под экран
        arrangePortrait(menuContainer);
    } else {
        menuContainer.x = SCREEN_SIZE.width / 2 - menuContainer.width / 2;
    }

    currentStage.addChild(menuContainer)
}

/**
 * Портретная раскладка меню: блоки складываются в столбик по фактическим
 * размерам уже созданных компонентов, центрируются по горизонтали
 * и вписываются в экран масштабированием (на узких/низких экранах
 * без масштабирования контент не влезал и уезжал за границы).
 */
function arrangePortrait(menuContainer) {
    // Порядок создания детей: menuInterface, player1, player2.
    // Нужный порядок на экране: player1 (сверху) -> menu (центр) -> player2 (снизу).
    const menuInterfaceView = menuContainer.children[0];
    const player1View = menuContainer.children[1];
    const player2View = menuContainer.children[2];
    const children = [player1View, menuInterfaceView, player2View];
    if (children.some(child => !child)) return;

    const gap = PORTRAIT_GAP;
    const margin = PORTRAIT_MARGIN;

    const contentWidth = Math.max(...children.map(child => child.width));
    const contentHeight = children.reduce((sum, child) => sum + child.height, 0)
        + gap * (children.length - 1);

    // Не более 100% - на больших экранах не растягиваем, на малых - сжимаем целиком
    const scale = Math.min(
        1,
        (SCREEN_SIZE.width - margin * 2) / contentWidth,
        (SCREEN_SIZE.height - margin * 2) / contentHeight
    );

    // Горизонтальное центрирование блоков внутри контейнера
    children.forEach(child => {
        child.x = (contentWidth - child.width) / 2;
    });

    // Вертикальная укладка в столбик
    let y = 0;
    children.forEach(child => {
        child.y = y;
        y += child.height + gap;
    });

    menuContainer.scale.set(scale);
    menuContainer.x = (SCREEN_SIZE.width - contentWidth * scale) / 2;
    menuContainer.y = Math.max(
        margin,
        (SCREEN_SIZE.height - contentHeight * scale) / 2
    );
}

function drawMenuInterface(currentStage, position) {
    const menuInterface = new MenuInterface(
        position.x,
        position.y
    )
    currentStage.addChild(menuInterface.view)
}

function drawPlayerEditor(currentStage, player, position) {
    const playerEditorForm = new PlayerEditor(
        position.x,
        position.y,
        player,
    )
    currentStage.addChild(playerEditorForm.view)
}
