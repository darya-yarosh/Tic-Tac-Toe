import { SCREEN_ORIENTATION_TYPES, SCREEN_SIZE } from "../models/Interface.js";

import { STATE } from "../index.js";

const resizerLogic = (app) => {
    console.log("win doc", window.innerHeight, window.innerWidth, SCREEN_SIZE);

    SCREEN_SIZE.width = window.innerWidth;
    SCREEN_SIZE.height = window.innerHeight;
    SCREEN_SIZE.orientationType = window.innerWidth < 900
        ? SCREEN_ORIENTATION_TYPES.portrait
        : SCREEN_ORIENTATION_TYPES.landscape;
    // если ширина менее 900 пикселей - вертикальный режим

    app.screen.width = window.innerWidth;
    app.screen.height = window.innerHeight;

    app.view.width = window.innerWidth;
    app.view.height = window.innerHeight;

    STATE.currentPage.draw();
}

export const activateResizer = (app) => {
    window.addEventListener("resize", (ev) => {
        resizerLogic(app)
    });
}

export const deactivateResizer = (app) => {
    window.removeEventListener("resize", (ev) => {
        resizerLogic(app)
    });
}
