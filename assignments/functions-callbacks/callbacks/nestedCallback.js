// defining drinkTea function

function drinkTea(){
    console.log("Drinking tea ☕");
}

// defining function serveTea 

function serveTea(callback){
    setTimeout(function (){
        console.log("Serving Tea...");
        callback();
    }, 1000);
}

// defining function makeTea

function makeTea(callback)
{
    setTimeout(function() {
        console.log("Tea is ready!");
        callback(drinkTea);
    }, 2000);
}

// invoking makeTea()

makeTea(serveTea);