// function calculate handles add subtract mulitply operations

function calculate(num1, num2, operation)
{
    if(operation === 'add') return num1 + num2;

    else if(operation === 'subtract') return num1 - num2;

    else if(operation === 'multiply') return num1 * num2;
    
    else return "Invalid Operation"
}

console.log(calculate(10, 20, "add")); // invoking for case 'add' 

console.log(calculate(20, 10, 'subtract')); // invoking for case 'subtract'

console.log(calculate(100, 2, 'multiply'));  // invoking for case 'multiply'

console.log(calculate(300, 20, 'divide')); // invoking for invalid case