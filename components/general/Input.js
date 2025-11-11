import { Container, Sprite, Texture, Text } from '../../js/pixi.mjs';

import Keyboard from '../../logic/keyboard.js';

export const InputData = {
    width: 226,
    height: 76,
    gap: 4,
    padding: 16,
    textureDefault: 'InputDefault',
    textureDown: 'InputDown',
    textureOver: 'InputOver',
    textFontFamily: 'TunnelFront',
    valueColorDefault: 'white',
    valueColorDown: '#636363',
    valueColorOver: '#636363',
    labelColorDefault: 'white',
    labelColorDown: '#636363',
    labelColorOver: '#636363',
}

export default class Input {
    constructor(positionX, positionY, label, placeholder, value, action) {
        // Настраиваем обёртку/контейнер
        this._view = new Container();
        this._view.eventMode = 'passive';
        this._view.y = positionY;
        this._view.x = positionX;

        // Настраиваем заголовок поля
        this._label = new Text(label, {
            fontFamily: InputData.textFontFamily,
            fontSize: 32,
            fill: InputData.labelColorDefault,
            align: 'center',
        });
        this._label.eventMode = 'none';
        this._label.x = 0;
        this._label.y = 0;

        // Настраиваем поле ввода
        this._input = new Sprite(Texture.from(InputData.textureDefault));
        this._input.x = 0;
        this._input.y = 0 + InputData.gap + this._label.height;
        this._input.width = InputData.width;
        this._input.height = InputData.height;
        this._input.cursor = 'pointer';
        this._input.eventMode = 'static';

        // Вешаем на поле ввода события
        this._input
            .on('pointerdown', () => this.onDown())
            .on('pointerup', () => this.onUp(action))
            .on('pointerupoutside', () => this.onUpOutside())
            .on('pointerover', () => this.onOver())
            .on('pointerout', () => this.onOut());
        this._input.isDown = false;
        this._input.isOver = false;

        // Настраиваем значение, вводимое в поле ввода
        this._value = new Text(value, {
            fontFamily: InputData.textFontFamily,
            fontSize: 32,
            fill: InputData.valueColorDefault,
            align: 'center',
        });
        this._value.eventMode = 'none';
        this._value.x = 0 + InputData.padding;
        this._value.y = this._input.y + (InputData.height / 2) - this._value.height / 2;
        this._value.maxLength = 10;

        // Настраиваем состояние
        this._isActive = false;
        // Подключаем обработчик клавиатуры
        this._keyboard = new Keyboard(
            (key) => this.onKeyDown(key, action),
            () => { }
        )

        // Указываем плейсхолдер
        this._placeholder = placeholder;

        // Окончательно строим объект
        this._view.addChild(this._input, this._label, this._value);

        // Добавляем отслеживание кликов по всему экрану (для отключения фокуса)
        this.setupGlobalClickTracking();
    }

    // Получить обёртку
    get view() {
        return this._view;
    }

    // Получить значение
    get value() {
        return this._value.text;
    }

    // Метод для настройки глобального отслеживания кликов
    setupGlobalClickTracking() {
        // Сохраняем ссылку на функцию для последующего удаления
        this._globalClickHandler = (event) => this.handleGlobalClick(event);

        // Добавляем обработчик на весь документ
        document.addEventListener('pointerdown', this._globalClickHandler);
    }

    // Обработчик глобальных кликов
    handleGlobalClick(event) {
        // Получаем canvas элемент (предполагая, что он есть в DOM)
        const canvas = document.querySelector('canvas');
        if (!canvas) return;

        // Получаем координаты клика относительно canvas
        const rect = canvas.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const clickY = event.clientY - rect.top;

        // Проверяем, попадает ли клик в границы нашего элемента
        const isClickInside = this.isPointInsideElement(clickX, clickY);
        if (isClickInside) {
            this.onFocus();
        }

        // Если клик был вне элемента и элемент активен - деактивируем его
        if (!isClickInside && this._isActive) {

            this.onBlur();
        }
    }

    // Проверка попадания точки в элемент
    isPointInsideElement(x, y) {
        const bounds = this.getElementGlobalBounds();

        if (!bounds) return false;

        return x >= bounds.x &&
               x <= bounds.x + bounds.width &&
               y >= bounds.y &&
               y <= bounds.y + bounds.height;
    }

    // Получение глобальных границ элемента
    getElementGlobalBounds() {
        if (!this._view.parent) {
            console.warn('Input element not added to stage yet');
            return null;
        }

        // Получаем глобальные границы контейнера
        const globalBounds = this._view.getBounds();

        // Для более точного определения учитываем только область input (без label)
        const inputGlobalBounds = {
            x: globalBounds.x,
            y: globalBounds.y + this._label.height + InputData.gap,
            width: InputData.width,
            height: InputData.height
        };

        return inputGlobalBounds;
    }

    // Метод деактивации инпута
    deactivate() {
        this._isActive = false;
        this._input.isDown = false;
        this._input.texture = Texture.from(InputData.textureDefault);
        this._value.style.fill = InputData.valueColorDefault;

        // Если значение пустое, показываем placeholder
        if (this._value.text === '' || this._value.text === this._placeholder) {
            this._value.text = this._placeholder;
            this._value.alpha = 0.5;
        }
    }

    // Обработчик нажатий
    onKeyDown(newText, action) {
        if (!this._isActive) {
            return;
        }
        else if (newText === "Backspace") {
            if (this._value.text === this._placeholder) {
                return;
            }

            this._value.text = this._value.text.slice(0, -1);
            action(this._value.text);
            if (this._value.text.length === 0) {
                this._value.text = this._placeholder;
                this._value.alpha = 0.5;
            }
            return;
        }
        else if (this._value.text === this._placeholder) {
            this._value.text = '';
            this._value.alpha = 1;
        }
        else if (this._value.text.length === this._value.maxLength) {
            return;
        }

        this._value.text = this._value.text + newText;
        action(this._value.text)
    }

    // Логика при нажатии клавиш
    onDown() {
        this._input.texture = Texture.from(InputData.textureDown);
        this._input.isDown = true;

        this._value.style.fill = InputData.valueColorDown;
        this._isActive = true;
    }

    // Логика фокусировки
    onFocus() {
        this._input.isDown = true;
        this._input.texture = Texture.from(InputData.textureDefault);
        this._isActive = true;
    }

    // Логика расфокусировки
    onBlur () {
        this._input.isDown = false;
        this._input.texture = Texture.from(InputData.textureDefault);
        this._isActive = false;
        this.deactivate();
    }

    // Логика поднятия нажатий в пределах элемента
    onUp(action) {
        action();
        this._input.texture = Texture.from(InputData.textureDown);
        this._input.isDown = false;
        this._value.style.fill = InputData.valueColorDefault;
    }

    // Логика поднятия нажатий за пределами элемента
    onUpOutside() {
        this._input.isDown = false;
        this._input.texture = Texture.from(InputData.textureDefault);
        this._value.style.fill = InputData.valueColorDefault;
    }

    // Логика окончания нажатий элемента
    onOver() {
        this._input.isOver = true;
        if (this._input.isDown) {
            return;
        }
        this._input.texture = Texture.from(InputData.textureOver);
        this._value.style.fill = InputData.valueColorOver;
    }

    // Логика выхода нажатий за пределы элемента
    onOut() {
        this._input.isOver = false;
        if (this._input.isDown) {
            return;
        }
        this._input.texture = Texture.from(InputData.textureDefault);
        this._value.style.fill = InputData.valueColorDefault;
    }

    // Метод для очистки (важно вызывать при удалении компонента)
    destroy() {
        if (this._globalClickHandler) {
            document.removeEventListener('pointerdown', this._globalClickHandler);
        }

        // Дополнительная очистка Pixi.js объектов
        this._view.destroy({ children: true });
    }
}
