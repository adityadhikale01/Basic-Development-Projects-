let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".reset");
let newbtn=document.querySelector(".new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector(".msg");

let turnO=true;//playerX,playerY

const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

 const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
         box.innerText="";
    }
       
 };
const resetGame=()=>{
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

newbtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was cliked!!");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        cheakwinner();
    });
});

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    };
};
const showwinner=(winner)=>{
    msg.innerText=`Congratulation winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
const cheakwinner=()=>{
    for(let pattern of winpatterns){
        let pos1val=boxes[pattern[0]].innerText;
         let pos2val=boxes[pattern[1]].innerText;
         let pos3val=boxes[pattern[2]].innerText;
         if(pos1val!=""&&pos2val!=""&&pos3val!=""){
            if(pos1val===pos2val&&pos2val===pos3val){
                console.log("winner is:",pos1val);
                showwinner(pos1val);
            }
         }
    }
};