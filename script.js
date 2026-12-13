const gameBoard = (()=> {
    const board = Array(9).fill("");

    const printBoard = () => {
        let blankSpace = "";

        for (let i=0; i<board.length; i++) {
            if (board[i] === "") {
                blankSpace +=i;
            } else {
                blankSpace +=board[i]; // only plays when we mark X or O
            }
            if (i%3===2) {
                console.log(blankSpace);
                blankSpace=""; // this if conditional is only true when i%3===0(at 2,5,8), hence the 0|1|2| are printed all at once. then the blankSpace is reset. i gets the value 3, this if conditional is at rest till i=5, and then prints 3|4|5 all at once. then the same story for 6,7,8
            } else{
                blankSpace +=" | ";
            }
        }
    };

    const placeMark = (index, marker) => {
        if (board[index] === "") {
            board[index] = marker;
            return true;
        } else {
            return false;
        }
    };

    const resetBoard = () => {
        for (let i=0; i<board.length;i++) {
            board[i] = "";
        }
    };

    return {printBoard, placeMark, resetBoard};
})();

const player = (name, marker) => {
    return {name, marker};  
};

const player1 = player("player1", "X");
const player2 = player("player2", "O");

console.log(gameBoard.placeMark(4,player1.marker));
gameBoard.printBoard();