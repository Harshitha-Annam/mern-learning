let a = [10, 20, 30];
let b = a;

a[0] = 100;
document.writeln(b[0] + "<br>");
a.push(40);
document.writeln(a + "<br>");
document.writeln(b + "<br>");


let c = [...a];

c.push(400);
document.writeln(a + "<br>");
document.writeln(c + "<br>");

let [x, y, z, g] = a;
 [, y, z, g] = a; // first element not assigned
 [x, , z, g] = a; // second element not assigned
document.writeln(`x : ${x} y: ${y} z : ${z} g: ${g}`);

arr = [1, 2];

let [i, ...j] = arr;
document.writeln('<br>' + i + '<br>' + j + '<br>');
document.writeln(typeof i + "<br>");
document.writeln(typeof j + "<br>");

let nums = [10, 20, 30, 40, 50];

const s = sumOfArray(nums);

function sumOfArray(nums)
{
    let sum = 0;
    for(let el of nums)
    {
        sum += el;
    }
    return sum;
}
document.writeln( "Sum " + s);


document.writeln(sum() + '<br>');

document.writeln(sum(10, 20) + '<br>');

document.writeln(sum(10, 20, 30, 40) + '<br>');

document.writeln(sum(10, 20, 30 ,40, 50) + '<br>');

document.writeln(sum(1,2, 3, 4, 5, 6, 7, 8, 9, 10) + '<br>');

function sum(...x) // rest parameter
{
    let s = 0;
    // for(let i of x)
    // {
    //     s += i
    // }
    // can also access using indices

    for(let i = 0; i < x.length; i++)
    {
        s += x[i];
    }
    return s;
}

let str = 'My name is Harshitha';
for(let i = str.length-1; i>=0;i--) {
    document.write(str[i]);
    console.log(str[i])
}
let lower = str.toLowerCase();
let upper = str.toUpperCase();
document.writeln(str.at(8));
document.writeln(str.charAt(8));
document.writeln("<br>" + str.at(-1)); // last element

function searchString(s, n=0){
    // return str.includes(s, i );
    for(let i = n; i < str.length; i++)
    {
        
    }
}