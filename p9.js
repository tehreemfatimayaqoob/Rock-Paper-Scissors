// user and com score
let userScore = 0;
let compScore = 0;
// choice ko selector k liya{three choices access} 
const choices = document.querySelectorAll(".choice");
// {msg}
const msg =document.querySelector("#msg");
// {board score ko acces and updates}
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
// {comp k liya playgame}
 const genCompChoice=()=>{
    // {array} used in rock,paper and scissors
    const options=["rock","paper","scissors"];
    // {Math random }
    const randomIdx= Math.floor(Math.random() *3);
    // options ko returns
    return options[randomIdx];
    // compare user and comp
};
 const drawGame=()=>{
     msg.innerText="Grame was Draw.Play again.";
      msg.style.backgroundColor="#081b31";
 };
//  aik or function showWinner
const showWinner=(userWin, userChoice, compChoice)=>{
    if(userWin){
        userScore++;
        // {score update}
        userScorePara.innerText = userScore;
        // {msg and text add}
        msg.innerText=`You win.Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        // {score update}
        compScorePara.innerText = compScore;
         msg.innerText=`You lose. ${compChoice} beats your ${userChoice}`;
          msg.style.backgroundColor="red";
    }
};
const playGame = (userChoice)=>{
    // console.log("userChoice=", userChoice);
    // {Generate computer choice =>Modular
     const compChoice= genCompChoice();
    //  console.log("comp choice =",compChoice)
    //  compare user and comp
    if( userChoice === compChoice){
        // Draw Game
        drawGame(); //drawGame function ko claa k liya
    }else{
        // win the user and computer
        let userWin = true;
        if(userChoice==="rock"){
            // scissor, paper
         userWin = compChoice==="paper"? false:true;
        }else if(userChoice==="paper"){
            // rock, scissors
            userWin= compChoice==="scissors"? false:true;
        } else{
            // rock ,paper
            userWin = compChoice ==="rock"? false:true;
        }
        showWinner(userWin, userChoice,compChoice);
    }
};

choices.forEach((choice)=>{  
    // console.log(choice);
    // eventListener add
 choice.addEventListener("click", ()=>{
    // id three ki access k liya 
    const userChoice = choice.getAttribute("id")
//  console.log("choice was clicked",userChoice);
//  playGame ko call k liy function
playGame(userChoice);
});
});