let num = parseInt(prompt("Enter num for checking single number:"));

let sum = num;
while(sum > 9)
{
    let temp = sum;
    let s = 0;
    while(temp != 0)
    {
        let last = temp % 10;
        s += last;
        temp = parseInt(temp/10);
    }
    sum = s;
}

document.writeln(sum);