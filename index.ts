import { createBoard } from './BoardTilesLogic.js';
import { setupMoveListeners, resetGame } from './MovementLogic.js';
import { checkKings, castling, promotion } from './mainGameLogic.js';
// main board section start

let boardContainer = createBoard();
export const textMenu = document.createElement('div');
textMenu.classList.add('text-menu')
const whosTurn = document.createElement('h2');
whosTurn.textContent = `White turn`;
whosTurn.classList.add('turn-meter')
const moveMeter = document.createElement('div');
moveMeter.classList.add('move-meter')
moveMeter.textContent = `white moves: 0, black moves: 0`;
textMenu.appendChild(whosTurn);
textMenu.appendChild(moveMeter);
boardContainer.appendChild(textMenu);
const buttonsContainer = document.createElement('div');
buttonsContainer.classList.add('buttons-container');
const newGameButton = document.createElement('button');
newGameButton.textContent = `new game`;
newGameButton.classList.add('new-game-button')
buttonsContainer.appendChild(newGameButton);
document.body.appendChild(buttonsContainer);
document.body.appendChild(boardContainer);

export function createNewBoard(): void {
    boardContainer.remove();
    boardContainer = createBoard();

    const textMenu = document.createElement('div');
    textMenu.classList.add('text-menu');

    const whosTurn = document.createElement('h2');
    whosTurn.textContent = 'White turn';
    whosTurn.classList.add('turn-meter');

    const moveMeter = document.createElement('div');
    moveMeter.classList.add('move-meter');
    moveMeter.textContent = 'white moves: 0, black moves: 0';

    textMenu.appendChild(whosTurn);
    textMenu.appendChild(moveMeter);

    boardContainer.appendChild(textMenu);
    document.body.appendChild(boardContainer);
}

newGameButton.addEventListener('click', () => {
    resetGame(createNewBoard);
});

// main board section end
setupMoveListeners(checkKings, castling, promotion);
//white figures


