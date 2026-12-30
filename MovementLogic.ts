
import { checkKing } from './mainGameLogic.js';

export let selectedPiece: HTMLElement | null = null;
let selectedTile: HTMLElement | null = null;
let currentTurn: 'white' | 'black' = 'white';
let blackMovesCount: number = 0;
let whiteMovesCount: number = 0;
export let whiteKingHasMoved = false;
export let blackKingHasMoved = false;
export let whiteQueenRookHasMoved = false;
export let whiteKingRookHasMoved = false;
export let blackQueenRookHasMoved = false;
export let blackKingRookHasMoved = false;

export function hasKingMoved(side: 'white' | 'black'): boolean {
    return side === 'white' ? whiteKingHasMoved : blackKingHasMoved;
}


function updateTurnMeter(): void {
    const turnMeter = document.querySelector('.turn-meter') as HTMLElement | null;
    if (!turnMeter) {
        return;
    }

    const whiteKingIsAttacked = checkKing('white');
    const blackKingIsAttacked = checkKing('black');

    if (whiteKingIsAttacked) {
        turnMeter.textContent = 'белый король под шахом';
        return;
    }

    if (blackKingIsAttacked) {
        turnMeter.textContent = 'черный король под шахом';
        return;
    }

    turnMeter.textContent =
        currentTurn === 'white'
            ? 'White turn'
            : 'Black turn';
}
function changeMovesCounter(){
    let movesMeter = document.querySelector('.move-meter') as HTMLElement | null;
    if (!movesMeter) {
            return;
        }
        if (movesMeter) {
            movesMeter.textContent = `white moves: ${whiteMovesCount}, black moves: ${blackMovesCount}`
        }
}
function getTile(event: Event): HTMLElement | null {
    const target = event.target as HTMLElement;
    const tile = target.closest('.tile');
    return tile instanceof HTMLElement ? tile : null;
    
}

export function getPieceSide(piece: HTMLElement): 'white' | 'black' | null {
    if (piece.classList.contains('sideWhite')) {
        return 'white';
    }
    if (piece.classList.contains('sideBlack')) {
        return 'black';
    }
    return null;
}

export function getRowAndCol(tile: HTMLElement): [number, number] {
    return [
        Number(tile.dataset.row),
        Number(tile.dataset.col)
    ];
}

export function hasPieceBetween(fromRow: number, fromCol: number, toRow: number, toCol: number): boolean {
    const rowStep = Math.sign(toRow - fromRow);
    const colStep = Math.sign(toCol - fromCol);

    let row = fromRow + rowStep;
    let col = fromCol + colStep;

    while (row !== toRow || col !== toCol) {
        const tile = document.querySelector(`.tile[data-row="${row}"][data-col="${col}"]`);
        if (tile?.querySelector('.piece')) {
            return true;
        }
        row += rowStep;
        col += colStep;
    }

    return false;
}

function isMoveValid(piece: HTMLElement, fromRow: number, fromCol: number, toRow: number, toCol: number): boolean {
    const rowDifference = toRow - fromRow;
    const colDifference = toCol - fromCol;
    const side = getPieceSide(piece);

    if (rowDifference === 0 && colDifference === 0) {
        return false;
    }

    const targetTile = document.querySelector(
        `.tile[data-row="${toRow}"][data-col="${toCol}"]`
    );

    const targetPiece =
        targetTile?.querySelector('.piece') as HTMLElement | null;

    if (
        targetPiece &&
        getPieceSide(targetPiece) === getPieceSide(piece)
    ) {
        return false;
    }

    if (piece.classList.contains('pawn')) {
        const direction = side === 'white' ? 1 : -1;
        const startRow = side === 'white' ? 1 : 6;
        const targetTile = document.querySelector(`.tile[data-row="${toRow}"][data-col="${toCol}"]`);
        const targetPiece = targetTile?.querySelector('.piece') as HTMLElement | null;

        if (colDifference === 0 && !targetPiece) {
            if (rowDifference === direction) {
                return true;
            }
            if (fromRow === startRow && rowDifference === direction * 2) {
                return !hasPieceBetween(fromRow, fromCol, toRow, toCol);
            }
        }

        if (Math.abs(colDifference) === 1 && rowDifference === direction) {
            return targetPiece !== null && getPieceSide(targetPiece) !== side;
        }

        return false;
    }

    if (piece.classList.contains('rook')) {
        return (rowDifference === 0 || colDifference === 0)
            && !hasPieceBetween(fromRow, fromCol, toRow, toCol);
    }

    if (piece.classList.contains('bishop')) {
        return Math.abs(rowDifference) === Math.abs(colDifference)
            && !hasPieceBetween(fromRow, fromCol, toRow, toCol);
    }

    if (piece.classList.contains('queen')) {
        const straight = rowDifference === 0 || colDifference === 0;
        const diagonal = Math.abs(rowDifference) === Math.abs(colDifference);
        return (straight || diagonal)
            && !hasPieceBetween(fromRow, fromCol, toRow, toCol);
    }

    if (piece.classList.contains('king')) {
        return Math.abs(rowDifference) <= 1 && Math.abs(colDifference) <= 1;
    }

    if (piece.classList.contains('knight')) {
        return (Math.abs(rowDifference) === 2 && Math.abs(colDifference) === 1)
            || (Math.abs(rowDifference) === 1 && Math.abs(colDifference) === 2);
    }

    return false;
}

export function isSquareAttacked(row: number, col: number, currentTurn: string): boolean{
    const pieces = document.querySelectorAll<HTMLElement>('.piece');

    for (const piece of pieces) {
        if (getPieceSide(piece) !== currentTurn) {
            continue;
        }
        
        const tile = piece.closest<HTMLElement>('.tile');
        
        if (!tile) {
            continue;
        }

        const [pieceRow, pieceCol] = getRowAndCol(tile);

        if (isMoveValidForAttack(
            piece,
            pieceRow,
            pieceCol,
            row,
            col
        )) {
            return true;
        }
    }

    return false;
}

export function setupMoveListeners(
    onMove?: () => void,
    onCastling?: (side: 'white' | 'black', clickedTile: HTMLElement) => boolean,
    onPromotion?: (tile: HTMLElement, onComplete: () => void) => void
): void {
    
    let promotionPending = false;

    const finishTurn = () => {
    promotionPending = false;
    currentTurn = currentTurn === 'white' ? 'black' : 'white';
    updateTurnMeter();
    changeMovesCounter();
    onMove?.();
    };

    document.addEventListener('click', (event: MouseEvent) => {
        if (promotionPending) return;

        const targetTile = getTile(event);
        if (!targetTile) {
            return;
        }
        
        const pieceOnTile = targetTile.querySelector('.piece') as HTMLElement | null;
        
        if (!selectedPiece) {
            if (!pieceOnTile) {
                return;
            }
            
            if (getPieceSide(pieceOnTile) !== currentTurn) {
    const turnMeter =
        document.querySelector('.turn-meter') as HTMLElement | null;

    if (!turnMeter) {
        return;
    }

    turnMeter.classList.add('red');
    turnMeter.textContent =
        currentTurn === 'white'
            ? 'ИДИ ХЛОПОК СОБИРАЙ'
            : 'Извините, ход черни';

    window.setTimeout(() => {
        turnMeter.classList.remove('red');
        updateTurnMeter();
    }, 500);

    return;
}

        selectedPiece = pieceOnTile;
        selectedTile = targetTile;
        selectedTile.classList.add('selected');
        return;
    }
    
    const [fromRow, fromCol] = getRowAndCol(selectedTile!);
    const [toRow, toCol] = getRowAndCol(targetTile);
    if (
        selectedPiece.classList.contains('king')
        && fromRow === toRow
        && Math.abs(toCol - fromCol) === 2
    ) {
        const castled = onCastling?.(currentTurn, targetTile) ?? false
        if (!castled) {
            return;
        }
    
        selectedTile!.classList.remove('selected');
    
        if (currentTurn === 'white') {
            whiteKingHasMoved = true;
            if (toCol === 6) whiteKingRookHasMoved = true;
            if (toCol === 2) whiteQueenRookHasMoved = true;
            whiteMovesCount++;
        } else {
            blackKingHasMoved = true;
            if (toCol === 6) blackKingRookHasMoved = true;
            if (toCol === 2) blackQueenRookHasMoved = true;
            blackMovesCount++;
        }
    
        selectedPiece = null;
        selectedTile = null;
        currentTurn = currentTurn === 'white' ? 'black' : 'white';
    
        updateTurnMeter();
        changeMovesCounter();
        onMove?.();
        return;
    }
    if (pieceOnTile && getPieceSide(pieceOnTile) === getPieceSide(selectedPiece)) {
        selectedTile!.classList.remove('selected');
        selectedPiece = pieceOnTile;
        selectedTile = targetTile;
        selectedTile.classList.add('selected');
        return;
    }
    if (!isMoveValid(selectedPiece, fromRow, fromCol, toRow, toCol)) {
        return;
    }
    if (
    pieceCantMoveAwayCauseItsPinnedToTheKing(
        selectedPiece,
        fromRow,
        fromCol,
        toRow,
        toCol
    )
) {
    return;
}
        
        if (selectedPiece.classList.contains('king')) {
    const kingSide = getPieceSide(selectedPiece);
    if (
        kingSide
        && kingCantMoveToThatTileBecauseItsAttacked(
            toCol,
            toRow,
            kingSide
        )
    ) {

        return;
    }
}

        pieceOnTile?.remove();
        targetTile.appendChild(selectedPiece);

        if (selectedPiece.classList.contains('king')) {
            const kingSide = getPieceSide(selectedPiece);
            if (kingSide === 'white') {
                whiteKingHasMoved = true;
            } else if (kingSide === 'black') {
                blackKingHasMoved = true;
            }
        }

        if (selectedPiece.classList.contains('rook')) {
            switch (selectedPiece.dataset.castlingRook) {
                case 'white-queen': whiteQueenRookHasMoved = true; break;
                case 'white-king': whiteKingRookHasMoved = true; break;
                case 'black-queen': blackQueenRookHasMoved = true; break;
                case 'black-king': blackKingRookHasMoved = true; break;
            }
        }

        if (currentTurn === 'white') {
            whiteMovesCount++;
        } else {
            blackMovesCount++;
        }

        const needsPromotion =
    selectedPiece.classList.contains('pawn') &&
    (
        (currentTurn === 'white' && toRow === 7) ||
        (currentTurn === 'black' && toRow === 0)
    );  

        selectedTile!.classList.remove('selected');
        selectedPiece = null;
        selectedTile = null;

        if (needsPromotion && onPromotion) {
            promotionPending = true;
            onPromotion(targetTile, finishTurn);
            return;
        }

        finishTurn();
    });
}

function isMoveValidForAttack(piece: HTMLElement,fromRow: number,fromCol: number,toRow: number,toCol: number): boolean{
    if (piece.classList.contains('pawn')) {
    const direction = getPieceSide(piece) === 'white' ? 1 : -1;

    return toRow - fromRow === direction
        && Math.abs(toCol - fromCol) === 1;
}
if (piece.classList.contains('knight')) {
    const rowDifference = Math.abs(toRow - fromRow);
    const colDifference = Math.abs(toCol - fromCol);

    return rowDifference === 2 && colDifference === 1
        || rowDifference === 1 && colDifference === 2;
}
if (piece.classList.contains('king')) {
    return Math.abs(toRow - fromRow) <= 1
        && Math.abs(toCol - fromCol) <= 1;
}

if (piece.classList.contains('rook')) {
    return (
        toRow === fromRow
        || toCol === fromCol
    ) && !hasPieceBetween(fromRow, fromCol, toRow, toCol);
}

if (piece.classList.contains('bishop')) {
    return Math.abs(toRow - fromRow) === Math.abs(toCol - fromCol)
        && !hasPieceBetween(fromRow, fromCol, toRow, toCol);
}
if (piece.classList.contains('queen')) {
    const straight = toRow === fromRow || toCol === fromCol;
    const diagonal =
        Math.abs(toRow - fromRow) === Math.abs(toCol - fromCol);

    return (straight || diagonal)
        && !hasPieceBetween(fromRow, fromCol, toRow, toCol);
}

return false;
}

export function kingCantMoveToThatTileBecauseItsAttacked(toCol: number, toRow: number, currentTurn: string): boolean{
     const attackingSide = currentTurn === 'white' ? 'black' : 'white';

    const toTile = document.querySelector(
        `.tile[data-row="${toRow}"][data-col="${toCol}"]`
    );

    if (!toTile) {
        return true;
    }

    const king = Array.from(document.querySelectorAll<HTMLElement>('.king'))
        .find(piece => getPieceSide(piece) === currentTurn);

    if (!king) {
        return true;
    }

    const kingTile = king.closest<HTMLElement>('.tile');
    if (!kingTile) {
        return true;
    }

    const capturedPiece = toTile.querySelector('.piece') as HTMLElement | null;

    // Показываем состояние доски после взятия
    capturedPiece?.remove();
    toTile.appendChild(king);

    const kingIsAttacked = isSquareAttacked(
        toRow,
        toCol,
        attackingSide
    );

    // Возвращаем всё для следующей проверки или отмены хода
    kingTile.appendChild(king);

    if (capturedPiece) {
        toTile.appendChild(capturedPiece);
    }

    return kingIsAttacked;
}

export function isKingPathSafe(
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number,
    side: 'white' | 'black'
): boolean {
    const king = Array.from(document.querySelectorAll<HTMLElement>('.king'))
        .find(piece => getPieceSide(piece) === side);
    const kingTile = king?.closest<HTMLElement>('.tile');

    if (!king || !kingTile) {
        return false;
    }

    const [kingRow, kingCol] = getRowAndCol(kingTile);
    if (kingRow !== fromRow || kingCol !== fromCol) {
        return false;
    }

    if (fromRow !== toRow && fromCol !== toCol) {
        return false;
    }

    const rowStep = Math.sign(toRow - fromRow);
    const colStep = Math.sign(toCol - fromCol);
    let row = fromRow;
    let col = fromCol;

    while (true) {
        if (kingCantMoveToThatTileBecauseItsAttacked(col, row, side)) {
            return false;
        }

        if (row === toRow && col === toCol) {
            return true;
        }

        row += rowStep;
        col += colStep;
    }
}

function pieceCantMoveAwayCauseItsPinnedToTheKing (piece: HTMLElement, fromRow: number, fromCol: number, toRow: number, toCol: number): boolean {
    const pieceSide = getPieceSide(piece);
    if (!pieceSide) {
        return false;
    }

    const fromTile = document.querySelector(
        `.tile[data-row="${fromRow}"][data-col="${fromCol}"]`
    )!;
    const toTile = document.querySelector(
        `.tile[data-row="${toRow}"][data-col="${toCol}"]`
    )!;

    const capturedPiece = toTile.querySelector('.piece');

    // Симулируем ход
    capturedPiece?.remove();
    toTile.appendChild(piece);

    // Ищем своего короля
    let kingIsAttacked = false;

    const kings = document.querySelectorAll<HTMLElement>('.king');
    for (const king of kings) {
        if (getPieceSide(king) !== pieceSide) {
            continue;
        }

        const kingTile = king.closest<HTMLElement>('.tile');
        if (!kingTile) {
            continue;
        }

        const [kingRow, kingCol] = getRowAndCol(kingTile);
        const enemySide = pieceSide === 'white' ? 'black' : 'white';

        kingIsAttacked = isSquareAttacked(
            kingRow,
            kingCol,
            enemySide
        );

        break;
    }

    // Возвращаем всё как было
    fromTile.appendChild(piece);

    if (capturedPiece instanceof HTMLElement) {
        toTile.appendChild(capturedPiece);
    }

    return kingIsAttacked;
}

export function isMoveLegal(
    piece: HTMLElement,
    fromRow: number,
    fromCol: number,
    toRow: number,
    toCol: number
): boolean {
    const targetTile = document.querySelector(
    `.tile[data-row="${toRow}"][data-col="${toCol}"]`
);

const targetPiece =
    targetTile?.querySelector('.piece') as HTMLElement | null;

if (targetPiece && getPieceSide(targetPiece) === getPieceSide(piece)) {
    return false;
}
    if (!isMoveValid(piece, fromRow, fromCol, toRow, toCol)) {
    return false;
}

if (piece.classList.contains('king')) {
    return !kingCantMoveToThatTileBecauseItsAttacked(
        toCol,
        toRow,
        getPieceSide(piece)!
    );
}

return !pieceCantMoveAwayCauseItsPinnedToTheKing(
    piece,
    fromRow,
    fromCol,
    toRow,
    toCol
);
}

export function hasAnyLegalMove(side: 'white' | 'black'): boolean {
    const pieces = Array.from(document.querySelectorAll<HTMLElement>('.piece'))
        .filter(piece => getPieceSide(piece) === side);

    for (const piece of pieces) {
        const tile = piece.closest<HTMLElement>('.tile');
        if (!tile) continue;

        const [fromRow, fromCol] = getRowAndCol(tile);

        for (let toRow = 0; toRow < 8; toRow++) {
            for (let toCol = 0; toCol < 8; toCol++) {
                if (isMoveLegal(piece, fromRow, fromCol, toRow, toCol)) {
                    return true;
                }
            }
        }
    }

    return false;
}

export function resetGame(createNewBoard: () => void): void {
    selectedPiece = null;
    selectedTile = null;
    currentTurn = 'white';
    whiteMovesCount = 0;
    blackMovesCount = 0;
    whiteKingHasMoved = false;
    blackKingHasMoved = false;
    whiteQueenRookHasMoved = false;
    whiteKingRookHasMoved = false;
    blackQueenRookHasMoved = false;
    blackKingRookHasMoved = false;

    document.querySelectorAll('.selected')
        .forEach(tile => tile.classList.remove('selected'));

    document.querySelectorAll('.check-king')
        .forEach(king => king.classList.remove('check-king'));

    document.querySelectorAll('.red')
        .forEach(meter => meter.classList.remove('red'));

    createNewBoard();
    updateTurnMeter();
    changeMovesCounter();
}