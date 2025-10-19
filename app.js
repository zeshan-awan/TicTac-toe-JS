let boxes= document.querySelectorAll('.box');
let msg= document.querySelector('.msg');
let restart= document.querySelector('#restart');
let replay= document.querySelector('#replay');
let msgContainer= document.querySelector('.msg-container');
let user= true;


boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        if(user){
            box.innerText='O';
            user=false;

        }
        else{
            box.innerText="X";
            user=true;
        }
        box.disabled=true;
        winningFunction()
    })
})
const winningPattern= [[0,1,2],[3,4,5],[6,7,8],[0,4,8],[0,3,6],[1,4,7],[2,5,8],[2,4,6]];
function winningFunction(){
    for (let pattern of winningPattern){
        let pos1= boxes[pattern[0]].innerText;
        let pos2= boxes[pattern[1]].innerText;
        let pos3= boxes[pattern[2]].innerText;
        if(pos1!='' && pos2!="" && pos3!=''){
            if(pos1===pos2 && pos2===pos3){
                msgfunc(pos1)
            }
        }
    }
}





    
function msgfunc (winner){
     msg.innerText=`The winner is ${winner}`;
    disabledBoxes();
    msgContainer.classList.remove('hide');
}
const disabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
        
    }
}
const enabledBoxes=()=>{
    for(let box of boxes){
        box.disabled= false;
        box.innerHTML='';
    }
}
restart.addEventListener('click',()=>{
 enabledBoxes();
 msgContainer.classList.add('hide');
 
})
replay.addEventListener('click',()=>{
    enabledBoxes();
    msgContainer.classList.add('hide');
     
})