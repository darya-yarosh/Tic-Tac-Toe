
import { PlayerEditorData } from "../components/PlayerEditorForm.js";
import { MenuInterfaceData } from "../components/MenuInterface.js";

import { SCREEN_ORIENTATION_TYPES, SCREEN_SIZE } from "../models/Interface.js";

const getPositioningPagesComponents = () => {
    const menuGap = {
        [SCREEN_ORIENTATION_TYPES.landscape]: 24,
        [SCREEN_ORIENTATION_TYPES.portrait]: 0,
    };

    const menuFirstPlayer = {
        [SCREEN_ORIENTATION_TYPES.landscape]: {
            x: 0,
            y: SCREEN_SIZE.height/6,
        },
        [SCREEN_ORIENTATION_TYPES.portrait]: {

        }
    }

    const menuMenuInterface = {
        [SCREEN_ORIENTATION_TYPES.landscape]: {
            x: (
                PlayerEditorData.width
                + menuGap[SCREEN_ORIENTATION_TYPES.landscape]
            ),
            y: SCREEN_SIZE.height / 4,
        },
        [SCREEN_ORIENTATION_TYPES.portrait]: {

        }
    }

    const menuSecondPlayer = {
        [SCREEN_ORIENTATION_TYPES.landscape]: {
            x: (
                menuMenuInterface[SCREEN_ORIENTATION_TYPES.landscape].x
                + MenuInterfaceData.width
                + menuGap[SCREEN_ORIENTATION_TYPES.landscape]
            ),
            y: SCREEN_SIZE.height/6,
        },
        [SCREEN_ORIENTATION_TYPES.portrait]: {

        }
    }

    // Positioning of pages components
    const POSITIONING_PAGES_COMPONENTS = {
        menu: {
            [SCREEN_ORIENTATION_TYPES.landscape]: {
                "firstPlayer": menuFirstPlayer[SCREEN_ORIENTATION_TYPES.landscape],
                "menuInterface": menuMenuInterface[SCREEN_ORIENTATION_TYPES.landscape],
                "secondPlayer": menuSecondPlayer[SCREEN_ORIENTATION_TYPES.landscape],
            },
            [SCREEN_ORIENTATION_TYPES.portrait]: {
                "firstPlayer": menuFirstPlayer[SCREEN_ORIENTATION_TYPES.portrait],
                "menuInterface": menuMenuInterface[SCREEN_ORIENTATION_TYPES.portrait],
                "secondPlayer": menuSecondPlayer[SCREEN_ORIENTATION_TYPES.portrait],
            },
        },
        game: {
            [SCREEN_ORIENTATION_TYPES.landscape]: {

            },
            [SCREEN_ORIENTATION_TYPES.portrait]: {

            },
        }
    }

    return POSITIONING_PAGES_COMPONENTS;
}

export default getPositioningPagesComponents;
