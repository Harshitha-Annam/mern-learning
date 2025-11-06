// defining startCountDown function

function startCountDown()
{
    let num =5;
    let countdown = setInterval(function(){
        console.log(num);
        num--;
        if(num === 0) {
            clearInterval(countdown);
            console.log("Time's up!");
        };
    }, 1000);
    
}
startCountDown();