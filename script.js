let boxes=document.querySelectorAll(".box");
let reset=document.getElementById("reset");
let turn=true;
let result=document.querySelector("h1");
const win=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,4,6],[3,4,5],[6,7,8]];
const checkwinner=()=>{
   for(let pattern of win){
    let pos1=boxes[pattern[0]].innerHTML;
    let pos2=boxes[pattern[1]].innerHTML;
    let pos3=boxes[pattern[2]].innerHTML;
    if(pos1!="" && pos2!="" && pos3!=""){
        if(pos1===pos2 && pos2==pos3){
            if(!turn) result.innerHTML="X is Winner";
            else result.innerHTML="O is Winner";
            disablebtn();
        }
    }
  
   }
}
const resetGame=()=>{
    boxes.forEach((box)=>{
        box.innerHTML="";
        box.disabled=false;
    })
    document.querySelector("h1").innerHTML="Tic Tac Toe";
}


reset.addEventListener("click",()=>{
    resetGame();
})
boxes.forEach((box)=>{
   box.addEventListener("click",()=>{
    if(box.innerHTML!="") return;
    if(turn){
        box.innerHTML='X';
        turn=false;
        box.disabled=true;
        checkwinner();
    }else{
        box.innerHTML='O';
        turn=true;
        box.disabled=true;
        checkwinner();
    }
   })
})
const disablebtn=()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    })
}