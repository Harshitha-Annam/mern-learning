const concatString = (firstName, lastName) => firstName + " " + lastName;

console.log(concatString("Harshitha", "Annam"));


// classic functions syntax

function buildFullName(firstName, lastName)
{
    return firstName + " " + lastName;
}

// function invokation

console.log(buildFullName("Harsha", "Annam"));


function grind(coffeeBeans)
{
    return "CoffeePowder";
}

function makeACoffee(milk, sugar, coffeeBeans)
{
    console.log(arguments);
    let coffee; // variable declaration
    coffee = milk; // variable assignment/ initilaization
    coffee = coffee + sugar; // reassigning new value to the same variable
    let coffeePowder =  grind(coffeeBeans); // single responsibility principle
    coffee = coffee + coffeePowder;
    return coffee;
}

let coffee1 = makeACoffee("milk", "sugar", "coffeeBeans");
let coffee2 = makeACoffee("water", "sugar", "coffeeBeans", "milk"); // what happens to the fourth argument?

console.log(coffee1);
console.log(coffee2);


