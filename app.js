let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let turn0 = "X";
let turn1 = "O";
let currentPlayer = turn0;

const resetGame = () => {
    currentPlayer = turn0;
    enableBoxes();
    msgContainer.classList.add("hide");

}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log('box was clicked');
        if (currentPlayer === turn0){
            box.innerText = "X";
            currentPlayer = turn1;
        } else {
            box.innerText = "O";
            currentPlayer = turn0;
        }
        box.disabled = true;

        checkWin();  
    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWin = (winner) => {
    msg.innerText = `Congratulations🎉, Winner is ${winner}🏅`;
    msgContainer.classList.remove("hide");

    disableBoxes();
};

const checkWin = () => {
    for (pattern of winConditions){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val  !== "" && pos1val === pos2val && pos2val === pos3val){
             if (pos1val === pos2val && pos2val === pos3val && pos1val !== ""){         
                showWin(pos1val);
                break;
            }
            }
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

