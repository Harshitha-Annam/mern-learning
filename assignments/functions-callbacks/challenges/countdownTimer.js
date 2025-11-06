// defining countdownTimer

function countdownTimer(startNumber)
{
    const countdown = setInterval(function() {
        console.log(startNumber);
        startNumber--;
        if(startNumber === 0)
        {
            clearInterval(countdown);
            console.log("Happy New Year! 🎉");
        }
    }, 1000);
}

// invoking countdownTimer

countdownTimer(5);