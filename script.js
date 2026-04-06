let turn = 'X';
let state = Array(9).fill(null);
const cells = document.querySelectorAll('.cell');

function makeMove(i) {
    if (state[i] || checkWinner()) return;
    
    state[i] = turn;
    cells[i].innerText = turn;
    
    if (checkWinner()) {
        alert(`${turn} Wins!`);
        location.reload(); // Quick reset
    }
    
    turn = turn === 'X' ? 'O' : 'X';
}

function checkWinner() {
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return wins.find(combo => 
        state[combo[0]] && state[combo[0]] === state[combo[1]] && state[combo[0]] === state[combo[2]]
    );
}