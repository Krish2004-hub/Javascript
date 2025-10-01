let attempts=0;
const randomNum= Math.floor(Math.random()*100)+1;

const guess=document.getElementById("guess");
const submit=document.getElementById("onclick");
const ok=document.getElementById("ok");
const tries=document.getElementById("tried");
submit.addEventListener("click",function clicked(){
    const userval= Number(guess.value);
    attempts++;
    if(userval===randomNum) {
        ok.textContent="Congrats! You guessed right!";
        tries.textContent="Attempts:"+attempts;
    } else if (userval<randomNum){
        ok.textContent="Too low! Try again.";
        tries.textContent="Attempts:"+attempts;
    }else {
        ok.textContent = "Too high! Try again.";
        tries.textContent = "Attempts: " + attempts;
    }
});