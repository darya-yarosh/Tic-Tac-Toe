import { Sprite, Assets } from "../../js/pixi.mjs";

import { SCREEN_SIZE } from "../../models/Interface.js";

/**
 * Рисует фоновый спрайт (assets/bg.png, имя ассета "BG")
 * на весь экран в режиме "cover":
 *  - масштаб = max(screenW / imgW, screenH / imgH)
 *    (изображение всегда заполняет экран целиком, без полос);
 *  - лишнее обрезается за краями экрана, пропорции не искажаются;
 *  - спрайт центрируется, поэтому на любой ориентации
 *    видна центральная часть картинки.
 * Вызывается на каждой перерисовке страницы (в т.ч. при resize).
 */
export function drawBackground(currentStage) {
    const texture = Assets.get("BG");
    if (!texture) return;

    const background = new Sprite(texture);
    background.anchor.set(0.5);

    const scale = Math.max(
        SCREEN_SIZE.width / background.width,
        SCREEN_SIZE.height / background.height
    );
    background.scale.set(scale);

    background.x = SCREEN_SIZE.width / 2;
    background.y = SCREEN_SIZE.height / 2;

    currentStage.addChild(background);
}
