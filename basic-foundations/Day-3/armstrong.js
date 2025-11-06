let num = parseInt(prompt("Enter num for checking armstrong:"));

function checkArmstrong(num)
{
    let isArmstrong = false;
    let digits = 0;
    let temp = num;
    while(temp != 0)
    {
        let last = temp % 10;
        digits += 1;
        temp = parseInt(temp/10);
    }
    temp = num;
    document.writeln(digits + "<br>");
    let s = 0;
    while(temp != 0)
    {
        let last = temp % 10;
        s += Math.pow(last, digits);
        document.writeln(s + "<br>");
        temp = parseInt(temp/10);
    }
    if(s === num)
    {
        isArmstrong=true;
    }
    alert(isArmstrong);
}
checkArmstrong(num);