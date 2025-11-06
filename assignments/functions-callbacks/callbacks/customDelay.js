// defining waitAndSay function

function waitAndSay(message, delay)
{
    setTimeout(function(){
        console.log(message);
    }, delay);
}

// invoking function

waitAndSay("Good Morning!", 1000);
waitAndSay("Good Afternoon", 2000);
waitAndSay("Good night!", 3000);