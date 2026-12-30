const BOARD_SIZE = 8;

export function createBoard(): HTMLDivElement {
    //main board creation
    const boardContainer = document.createElement('div');
    boardContainer.classList.add('board-container');

    const board = document.createElement('div');
    board.classList.add('board');

    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const tile = document.createElement('div');
            tile.classList.add('tile');
            const rowFromBottom = BOARD_SIZE - 1 - row;
            const isDarkTile = (rowFromBottom + col) % 2 === 0;
            tile.classList.add(isDarkTile ? 'tile-dark' : 'tile-light');

            tile.dataset.row = String(row);
            tile.dataset.col = String(col);

            board.appendChild(tile);
        }
    }
    //starting positions and figures
    const rook1StartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="0"]');
    const rook2StartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="7"]');
    const rook1StartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="0"]');
    const rook2StartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="7"]');
    const knight1StartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="1"]');
    const knight2StartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="6"]');
    const knight1StartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="1"]');
    const knight2StartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="6"]');
    const bishop1StartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="2"]');
    const bishop2StartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="5"]');
    const bishop1StartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="2"]');
    const bishop2StartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="5"]');
    const queenStartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="3"]');
    const queenStartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="3"]');
    const kingStartingPositionWhite = board.querySelector('.tile[data-row="0"][data-col="4"]');
    const kingStartingPositionBlack = board.querySelector('.tile[data-row="7"][data-col="4"]');
    const pawnStartingPositionsWhite = Array.from({ length: BOARD_SIZE }, (_, col) => board.querySelector(`.tile[data-row="1"][data-col="${col}"]`));
    const pawnStartingPositionsBlack = Array.from({ length: BOARD_SIZE }, (_, col) => board.querySelector(`.tile[data-row="6"][data-col="${col}"]`));
    const whitePawn = document.createElement('div');
    whitePawn.classList.add('piece', 'white-pawn', 'sideWhite', 'pawn');
    whitePawn.innerHTML = '&#9817;'; 
    const blackPawn = document.createElement('div');
    blackPawn.classList.add('piece', 'black-pawn', 'sideBlack', 'pawn');
    blackPawn.innerHTML = '&#9823;';
    const whiteRook = document.createElement('div');
    whiteRook.classList.add('piece', 'white-rook', 'sideWhite', 'rook');
    whiteRook.innerHTML = '&#9814;';
    whiteRook.dataset.castlingRook = 'white-queen';
    const whiteKingSideRook = whiteRook.cloneNode(true) as HTMLElement;
    whiteKingSideRook.dataset.castlingRook = 'white-king';
    const blackRook = document.createElement('div');
    blackRook.classList.add('piece', 'black-rook', 'sideBlack', 'rook');
    blackRook.innerHTML = '&#9820;';
    blackRook.dataset.castlingRook = 'black-queen';
    const blackKingSideRook = blackRook.cloneNode(true) as HTMLElement;
    blackKingSideRook.dataset.castlingRook = 'black-king';
    const whiteKnight = document.createElement('div');
    whiteKnight.classList.add('piece', 'white-knight', 'sideWhite', 'knight');
    whiteKnight.innerHTML = '&#9816;';
    const blackKnight = document.createElement('div');  
    blackKnight.classList.add('piece', 'black-knight', 'sideBlack', 'knight');
    blackKnight.innerHTML = '&#9822;';
    const whiteBishop = document.createElement('div');
    whiteBishop.classList.add('piece', 'white-bishop', 'sideWhite', 'bishop');
    whiteBishop.innerHTML = '&#9815;';
    const blackBishop = document.createElement('div');
    blackBishop.classList.add('piece', 'black-bishop', 'sideBlack', 'bishop');
    blackBishop.innerHTML = '&#9821;';
    const whiteQueen = document.createElement('div');
    whiteQueen.classList.add('piece', 'white-queen', 'sideWhite', 'queen');
    whiteQueen.innerHTML = '&#9813;';
    const blackQueen = document.createElement('div');
    blackQueen.classList.add('piece', 'black-queen', 'sideBlack', 'queen');
    blackQueen.innerHTML = '&#9819;';
    const whiteKing = document.createElement('div');
    whiteKing.classList.add('piece', 'white-king', 'sideWhite', 'king');
    whiteKing.innerHTML = '&#9812;';
    const blackKing = document.createElement('div');
    blackKing.classList.add('piece', 'black-king', 'sideBlack', 'king');
    blackKing.innerHTML = '&#9818;';
    rook1StartingPositionWhite?.appendChild(whiteRook);
    rook2StartingPositionWhite?.appendChild(whiteKingSideRook);
    rook1StartingPositionBlack?.appendChild(blackRook);
    rook2StartingPositionBlack?.appendChild(blackKingSideRook);
    knight1StartingPositionWhite?.appendChild(whiteKnight);
    knight2StartingPositionWhite?.appendChild(whiteKnight.cloneNode(true));
    knight1StartingPositionBlack?.appendChild(blackKnight);
    knight2StartingPositionBlack?.appendChild(blackKnight.cloneNode(true));
    bishop1StartingPositionWhite?.appendChild(whiteBishop);
    bishop2StartingPositionWhite?.appendChild(whiteBishop.cloneNode(true));
    bishop1StartingPositionBlack?.appendChild(blackBishop);
    bishop2StartingPositionBlack?.appendChild(blackBishop.cloneNode(true));
    queenStartingPositionWhite?.appendChild(whiteQueen);
    queenStartingPositionBlack?.appendChild(blackQueen);
    kingStartingPositionWhite?.appendChild(whiteKing);
    kingStartingPositionBlack?.appendChild(blackKing);
    pawnStartingPositionsWhite.forEach((tile) => {
        tile?.appendChild(whitePawn.cloneNode(true));
    });
    pawnStartingPositionsBlack.forEach((tile) => {
        tile?.appendChild(blackPawn.cloneNode(true));
    });
    boardContainer.appendChild(board);
    return boardContainer;
}


