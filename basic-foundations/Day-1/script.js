//Date : 23 - 09 - 2025 Tuesday


document.write('<h1>This content is inside script file</h1> <br>');

var x;
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
x = "Hello World";
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
x  = 10;
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
x = 12.45;
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
x = false;
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
x = null;
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
x = {name:"Harsha"};
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
x = [1,2, 4];
document.writeln(`<h1>${x}  : Data type : ${typeof x}</h1>`);
console.log(typeof x);
document.writeln(`<p>${y} Hoisted</p>`);
var y = 10;
document.writeln(`<p>${y} Hoisted</p>`);

// const v; (error const variable must be initialized at the time of declaration)
const v = 123; // holds only one value throughout their lifetime

document.writeln(`<h1>${v}</h1>`);

// v = 345; (error modifying constant variable is not allowed)

const arr = [1, 2, 3, 4, 5];

document.writeln(`<h1>${arr[0]}</h1>`)

arr[0] = 4;

document.writeln(`<h1>${arr[0]}</h1>`)



let i = prompt("Enter x value:");
let j = prompt("Enter y value:");
i = parseInt(i);
j = parseInt(j);
alert(i+j);