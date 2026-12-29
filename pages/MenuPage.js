import { Container } from "../js/pixi.mjs";

import { STATE } from "../index.js";

import { SCREEN_ORIENTATION_TYPES, SCREEN_SIZE } from "../models/Interface.js";
import getPositioningPagesComponents from "../models/PositioningPagesComponents.js";

import PlayerEditor from "../components/PlayerEditorForm.js";
import MenuInterface from "../components/MenuInterface.js";
import { drawBackground } from "../components/general/Background.js";

export default function DrawMenu(currentStage) {
    currentStage.removeChildren(0);

    drawBackground(currentStage);

    const menuContainer = new Container();
    const PositioningPagesComponents = getPositioningPagesComponents();

    const positionsData = SCREEN_SIZE.orientationType === SCREEN_ORIENTATION_TYPES.landscape
        ? PositioningPagesComponents.menu[SCREEN_ORIENTATION_TYPES.landscape]
        : PositioningPagesComponents.menu[SCREEN_ORIENTATION_TYPES.portrait];

    console.log("Menu: current positions:", SCREEN_SIZE.orientationType, positionsData);
    const firstPlayerPosition = positionsData.firstPlayer;
    const menuInterfacePosition = positionsData.menuInterface;
    const secondPlayerPosition = positionsData.secondPlayer;

    // Game menu
    drawMenuInterface(menuContainer, menuInterfacePosition)

    // The form of changing the data of the first player
    drawPlayerEditor(menuContainer, STATE.playerList[0], firstPlayerPosition);

    // The form of changing the data of the second player
    drawPlayerEditor(menuContainer, STATE.playerList[1], secondPlayerPosition);

    menuContainer.x = SCREEN_SIZE.width /2 - menuContainer.width/2; // до 900px в ширину
    currentStage.addChild(menuContainer)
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
