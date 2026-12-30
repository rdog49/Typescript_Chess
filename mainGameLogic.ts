import { isSquareAttacked, getPieceSide, getRowAndCol, hasAnyLegalMove, resetGame, 
    hasPieceBetween, selectedPiece, isKingPathSafe,
    whiteKingHasMoved, blackKingHasMoved,
    whiteQueenRookHasMoved, whiteKingRookHasMoved,
    blackQueenRookHasMoved, blackKingRookHasMoved } from './MovementLogic.js';
import { createNewBoard } from './index.js';
import { pawnPromotion } from './promotion.js';
function getKingPosition(currentTurn: 'white' | 'black'): [number, number] | null {
    const king = Array.from(document.querySelectorAll<HTMLElement>('.king'))
        .find(figure => getPieceSide(figure) === currentTurn);

    if (!king) {
        return null;
    }

    const kingTile = king.closest<HTMLElement>('.tile');
    if (!kingTile) {
        return null;
    }

    const [row, col] = getRowAndCol(kingTile);
    return [row, col];
}

export function checkKing(currentTurn: 'white' | 'black'): boolean  {
    const kingPosition = getKingPosition(currentTurn);
    if (!kingPosition) {
        return false;
    }
    const [row, col] = kingPosition;
    const attackingSide = currentTurn === 'white' ? 'black' : 'white';

    return isSquareAttacked(row, col, attackingSide);
}


export function checkKings(): void {
if (checkKing('white')) {
    if (checkmate('white')) {
        const ismated = confirm ('White king got mated! Create new game?')
        if (ismated){
            resetGame(createNewBoard);
        } else {
            return;
        }
    }
    else {
        const turnMeter = document.querySelector('.turn-meter')
    if (turnMeter){
        turnMeter.textContent = 'white king is checked'
    }
    const whiteKing = document.querySelector ('.white-king')
    if (whiteKing){
        whiteKing.classList.add ('check-king')
        window.setTimeout(() => {
        whiteKing.classList.remove('check-king');
    }, 3000);
    }}
}

if (checkKing('black')) {
     if (checkmate('black')) {
        const ismated = confirm ('Black king got mated! Create new game?')
        if (ismated){
            resetGame(createNewBoard);
        } else {
            return;
        }
    }
    else{
        const turnMeter = document.querySelector('.turn-meter')
    if (turnMeter){
        turnMeter.textContent = 'black king is checked'
    }
    const blackKing = document.querySelector ('.black-king')
    if (blackKing){
        blackKing.classList.add ('check-king')
        window.setTimeout(() => {
        blackKing.classList.remove('check-king');
    }, 3000);
    }}
}
}

function checkmate(side: 'white' | 'black'): boolean {
    if (!checkKing(side)) {
        return false;
    }

    return !hasAnyLegalMove(side);
}

export function castling(side: 'white' | 'black', clickedTile: HTMLElement): boolean {
    const king = selectedPiece;
    const homeRow = side === 'white' ? 0 : 7;
    const expectedSide = side === 'white' ? 'sideWhite' : 'sideBlack';

    if (
        !king?.classList.contains('king')
        || !king.classList.contains(expectedSide)
        || (side === 'white' ? whiteKingHasMoved : blackKingHasMoved)
        || checkKing(side)
        || Number(king.closest<HTMLElement>('.tile')?.dataset.row) !== homeRow
        || Number(king.closest<HTMLElement>('.tile')?.dataset.col) !== 4
    ) {
        return false;
    }

    const row = Number(clickedTile.dataset.row);
    const col = Number(clickedTile.dataset.col);
    if (row !== homeRow || (col !== 2 && col !== 6) || clickedTile.querySelector('.piece')) {
        return false;
    }

    const isKingSide = col === 6;
    const rookStartCol = isKingSide ? 7 : 0;
    const rookEndCol = isKingSide ? 5 : 3;
    const rookHasMoved = side === 'white'
        ? (isKingSide ? whiteKingRookHasMoved : whiteQueenRookHasMoved)
        : (isKingSide ? blackKingRookHasMoved : blackQueenRookHasMoved);

    if (
        rookHasMoved
        || hasPieceBetween(homeRow, 4, homeRow, rookStartCol)
        || !isKingPathSafe(homeRow, 4, homeRow, col, side)
    ) {
        return false;
    }

    const rookStartTile = document.querySelector<HTMLElement>(
        `.tile[data-row="${homeRow}"][data-col="${rookStartCol}"]`
    );
    const rookEndTile = document.querySelector<HTMLElement>(
        `.tile[data-row="${homeRow}"][data-col="${rookEndCol}"]`
    );
    const rook = rookStartTile?.querySelector<HTMLElement>('.rook');

    const expectedRookId = `${side}-${isKingSide ? 'king' : 'queen'}`;
    if (
        !rook
        || getPieceSide(rook) !== side
        || rook.dataset.castlingRook !== expectedRookId
        || !rookEndTile
        || rookEndTile.querySelector('.piece')
    ) {
        return false;
    }

    clickedTile.appendChild(king);
    rookEndTile.appendChild(rook);
    return true;
}

export function promotion(
    clickedTile: HTMLElement,
    onComplete: () => void
): void {
    pawnPromotion(clickedTile, onComplete);
}
    

function enPassant() {

}

function stalemate() {

}

function draw() {

}

function resign() {

}

function timecontrol() {

}

function moveBack() {

}

function moveForward() {

}

