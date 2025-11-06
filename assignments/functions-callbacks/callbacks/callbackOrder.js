
// defining function eatRice()

function eatRice()
{
    console.log("Eating now 🍚");
}

// defining function cookRice

function cookRice(callback)
{
    console.log("Cooking rice...");
    setTimeout(function(){
        console.log("Rice ready!");
        callback();
    }, 2000);
}

cookRice(eatRice);