// defining function dryClothes

function dryClothes(){
    console.log("Drying clothes...");
}


// defining washClothes

function washClothes(callback)
{
    console.log("Washing clothes...");
    setTimeout(function (){
        console.log("Done washing!");
        callback();
    }, 3000);
}



// invoking washClothes function 

washClothes(dryClothes);