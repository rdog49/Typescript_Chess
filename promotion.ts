export function pawnPromotion(clickedTile: HTMLElement, onComplete: () => void){
    // -----
    const pawnToPromote = clickedTile.querySelector<HTMLElement>('.piece');
    const isPromotionRank =
        (pawnToPromote?.classList.contains('black-pawn') && clickedTile.dataset.row === '0') ||
        (pawnToPromote?.classList.contains('white-pawn') && clickedTile.dataset.row === '7');
    if (!pawnToPromote || !isPromotionRank) return;
    // -----
    const buttonsContainer = document.querySelector<HTMLElement>('.buttons-container');
    if (!buttonsContainer) return;

    const promotionContainer = document.createElement('div')
    promotionContainer.classList.add('promotion-container')
    buttonsContainer.appendChild(promotionContainer);

    const queensButton = document.createElement('button')
    queensButton.classList.add('queens-promotion')
    promotionContainer.appendChild(queensButton);

    const rooksButton = document.createElement('button')
    rooksButton.classList.add('rooks-promotion');
    promotionContainer.appendChild(rooksButton);
    
    const knightsButton = document.createElement('button')
    knightsButton.classList.add('knights-promotion')
    promotionContainer.appendChild(knightsButton);

    const bishopsButton = document.createElement('button')
    bishopsButton.classList.add('bishops-promotion')
    promotionContainer.appendChild(bishopsButton);
    // -----
    if (pawnToPromote?.classList.contains('black-pawn')){
        queensButton.innerHTML = '&#9819;';
        rooksButton.innerHTML = '&#9820;';
        knightsButton.innerHTML = '&#9822;';
        bishopsButton.innerHTML = '&#9821;';
    } 

    else if (pawnToPromote?.classList.contains('white-pawn')){
        queensButton.innerHTML = '&#9813;';
        rooksButton.innerHTML = '&#9814;';
        knightsButton.innerHTML = '&#9816;';
        bishopsButton.innerHTML = '&#9815;';
    }
    // -----
    queensButton.addEventListener('click', () => {
    const isBlack = pawnToPromote.classList.contains('black-pawn');

    pawnToPromote.classList.remove('pawn', 'black-pawn', 'white-pawn');
    pawnToPromote.classList.add(
        'queen',
        isBlack ? 'black-queen' : 'white-queen'
    );

    pawnToPromote.innerHTML = isBlack ? '&#9819;' : '&#9813;';
    promotionContainer.remove();
    onComplete();
    });
    // -----
    rooksButton.addEventListener('click', () => {
    const isBlack = pawnToPromote.classList.contains('black-pawn');

    pawnToPromote.classList.remove('pawn', 'black-pawn', 'white-pawn');
    pawnToPromote.classList.add(
        'rook',
        isBlack ? 'black-rook' : 'white-rook'
    );

    pawnToPromote.innerHTML = isBlack ? '&#9820;' : '&#9814;';
    promotionContainer.remove();
    onComplete();
    });
    // -----
    knightsButton.addEventListener('click', () => {
    const isBlack = pawnToPromote.classList.contains('black-pawn');

    pawnToPromote.classList.remove('pawn', 'black-pawn', 'white-pawn');
    pawnToPromote.classList.add(
        'knight',
        isBlack ? 'black-knight' : 'white-knight'
    );

    pawnToPromote.innerHTML = isBlack ? '&#9822;' : '&#9816;';
    promotionContainer.remove();
    onComplete();
    });
    // -----
    bishopsButton.addEventListener('click', () => {
    const isBlack = pawnToPromote.classList.contains('black-pawn');

    pawnToPromote.classList.remove('pawn', 'black-pawn', 'white-pawn');
    pawnToPromote.classList.add(
        'bishop',
        isBlack ? 'black-bishop' : 'white-bishop'
    );

    pawnToPromote.innerHTML = isBlack ? '&#9821;' : '&#9815;';
    promotionContainer.remove();
    onComplete();
    });
} 
