let num = parseInt(prompt("Enter a number:"));
let anum = num;
let s = 0;

while(num != 0)
{
    let last = num % 10;
    s += last;
    // num = Math.round(num/10); -- can use parse int instead
    num = parseInt(num / 10);

}
alert(s);
let reverse = 0;
while(anum != 0)
{
    let last = anum % 10;
    console.log(last);
    reverse = reverse*10 + last;
    console.log(reverse);
    anum = parseInt(anum / 10);
}
alert(reverse);

let i =1;
do {
    document.write("<br>welcome" + i);
    i++;
} while(i <=5);
document.writeln("<br>End");

// reversing a number using dowhile
let n = reverse
 reverse = 0;
do
{
    let last = n % 10;
    console.log(last);
    reverse = reverse*10 + last;
    console.log(reverse);
    n = parseInt(n / 10);
}while(n != 0);
alert(reverse);


let x = 10;
for( let j = 1; j <= 10; j++)
{
    document.write("<br>Hello" + i);
}
console.log(j) // not defined 
// if i is declared using var then it prints 11

let k = 1;
while(k <= 5)
{
    let x = 1;
    while(x <= k)
    {
        document.write(x + " ");
        x++;
    }
    document.write("<br>");
    k++;
}