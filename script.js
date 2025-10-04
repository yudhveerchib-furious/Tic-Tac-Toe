let boxes = document.querySelectorAll('.box');
let reset = document.querySelector('.reset');
let turnCont =  document.querySelector('.turn-det')

const ting = new Audio('glass-ting-89283 (1).mp3')
const end = new Audio('mixkit-wrong-answer-fail-notification-946.wav')
let turn = 'X';//default
let isGameOver = false;
const changeTurn = () => {
    turn = turn === 'X' ? '0' : 'X';
};

const checkWin = ()=>{
    const win = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];
  for(let i = 0;i<win.length;i++){
    let indexes = win[i];
    if(boxes[indexes?.[0]].innerHTML===boxes[indexes?.[1]].innerHTML  && boxes[indexes?.[1]].innerHTML === boxes[indexes?.[2]].innerHTML && boxes[indexes?.[0]].innerHTML !== ''){
     let winner = boxes[indexes?.[0]].innerHTML;    
     turnCont.innerText = ` ${winner} Winner Winner Chicken Dinner`;
     isGameOver = true;
     end.play();
    }
  }
};

for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener('click', (e) => {
    if(e.target.innerHTML === '' && !isGameOver){
    e.target.innerHTML = turn;
    changeTurn();
    turnCont.innerText = `Turn for ${turn}`
    ting.play();
    checkWin();    
    }
  });
 }

reset.addEventListener('click',(e) => {
     for(let i = 0 ; i< boxes.length;i++){
        boxes[i].innerHTML = '';
     }
     turn = 'X';// default
     isGameOver = false;
     turnCont.innerText = 'Turn for X';
});
