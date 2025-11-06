// defining repeatMessage function
function repeatMessage(message, times)
{
    let count = 0;
    const notif = setInterval(function(){
        count++;
        console.log(message);
        if(count === times)
        {
            clearInterval(notif);
        }
        
    }, 1000);
}

// invoking repeatMessage

repeatMessage("Practice Makes perfect!", 5);