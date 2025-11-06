function leave(){
    setTimeout(function() {
        console.log("Leave for college");
    }, 1000);
}


function eatBreakfast(callback)
{
    setTimeout(function(){
        console.log("Eat Breakfast");
        callback(leave);
    }, 3000);
}


function brushTeeth(callback)
{
    setTimeout(function(){
        console.log("Brush Teeth");
        callback(leave);
    }, 2000);
}

function morningRoutine(callback)
{
    setTimeout(function(){
        console.log("Wake up");
        callback(eatBreakfast)
    }, 1000);

}







morningRoutine(brushTeeth);