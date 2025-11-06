// defining function makeJuice

function makeJuice(fruit1, fruit2, liquid)
{
    let juice = "Juice made of ";
    juice = juice + fruit1;
    juice = juice + " + " + fruit2;
    juice = juice + " + " + liquid;
    return juice;

}

// invoke makejuice

console.log(makeJuice("Apple", "Banana", "Milk"));