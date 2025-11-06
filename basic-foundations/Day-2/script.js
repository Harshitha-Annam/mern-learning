// let flag = true;
let flag = 0; // false value
flag = 1; // true value
// flag = ''; // falsy value
// flag = 'abs' // truthy 
// flag = ' ' // truthy
// flag = undefined; // falsy
// flag = null; //falsy
// flag = NaN; //falsy
// flag = !true;
if (flag) document.writeln("True Part Executed<br>"); // multiple statements with no curly braces leads to error: unexpected token else
else 
    document.writeln("False Part Executed<br>");
    document.writeln("False Part2 Executed<br>");
    // multi statements with no curly braces leads to no error but unexpected behaviour 
    // first statement is taken into else block next statements are executed irrespective of true or false
document.writeln("End Executed anyway<br>");

// let x = parseInt(prompt("Enter x:"));
// let y = parseInt(prompt("Enter y:"));
// let z = parseInt(prompt("Enter z:"));
// 1 to 250000 - no tax
// 250001 to 500000 - 10%
// 500001 to 100000 - 20%
// above 100000 - 30%
// input - monthly salary-75000 rupees
let salary = parseInt(prompt("Enter monthly salary:"));
let total = 12 * salary;
let tax = 0;

if(total <= 250000)
{
    tax = 0;
    
}
else if( total <= 500000 )
{
    tax = (total-250000)*(1/10);
    
}
else if(total <= 1000000 )
{
    tax = 25000 + (total-500000)*(1/5);
}
else{
    tax = 125000 + (total-100000)*(0.3);
}
alert("Tax amount:" + tax);

