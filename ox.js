let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let message = document.querySelector(".message");
let newGame = document.querySelector(".newGame")
let hide = document.querySelector(".hide");
let msgContainer = document.querySelector(".msg-container");
let turnO = true ;
let isWinner = false;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    message.innerText ="Congratulations! Winner is "+ winner + ".";
    msgContainer.classList.remove("hide");
    disableBoxes();
    
    
}

const resetGame= ()=>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");

}
let count = 0;

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        
        if(turnO){
            box.innerText = "O";
            count++;
            turnO = false;
            
        }
        else{
            box.innerText = "x";
            count++;
            turnO=true;

        }
        box.disabled = true;

        checkWinner();


    })
})

const checkWinner = ()=>{
    for(let pattern of winPatterns){
        

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        

        if(pos1Val != "" && pos2val!="" && pos3Val!=""){
            if(pos1Val === pos2val && pos2val=== pos3Val){
                message.innerText = "Winner";
                showWinner(pos1Val);
                isWinner = true;
            }
            else{
                draw();
            }
            

        }

 
    }


};

resetBtn.addEventListener("click",resetGame);
newGame.addEventListener("click",resetGame);

let draw = ()=> {
    if( count === 9 && isWinner == false){
        message.innerText ="Draw! Play Again!";
        msgContainer.classList.remove("hide");
        
    }
}


