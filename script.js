const result =document.getElementById('result')
square=document.querySelectorAll(".box")
let player ='x'
    function swap(){
        if(player==='x')
        {
            player='o'
        }
        else{
            player='x'
        }
    }
  function checkwin() {
    if (square[0].textContent == square[1].textContent && square[1].textContent == square[2].textContent && square[0].textContent !== "")
        result.textContent=`player ${player} wins`;

    if (square[3].textContent == square[4].textContent && square[4].textContent == square[5].textContent && square[3].textContent !== "")
        result.textContent=`player ${player} wins`;

    if (square[6].textContent == square[7].textContent && square[7].textContent == square[8].textContent && square[6].textContent !== "")
        result.textContent=`player ${player} wins`;

    if (square[0].textContent == square[3].textContent && square[3].textContent == square[6].textContent && square[0].textContent !== "")
       result.textContent=`player ${player} wins`;

    if (square[1].textContent == square[4].textContent && square[4].textContent == square[7].textContent && square[1].textContent !== "")
       result.textContent=`player ${player} wins`;

    if (square[2].textContent == square[5].textContent && square[5].textContent == square[8].textContent && square[2].textContent !== "")
       result.textContent=`player ${player} wins`;

    if (square[0].textContent == square[4].textContent && square[4].textContent == square[8].textContent && square[0].textContent !== "")
        result.textContent=`player ${player} wins`;

    if (square[2].textContent == square[4].textContent && square[4].textContent == square[6].textContent && square[2].textContent !== "")
        result.textContent=`player ${player} wins`;
}


square.forEach(element => {
    element.addEventListener("click", () => {
   element.textContent = player
        checkwin()
        swap()
}
);
});

function restart(){
square.forEach(element => {
    element.textContent="";
});
result.textContent="";
 player ='x'
}