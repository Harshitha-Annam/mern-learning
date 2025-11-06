let num = parseInt(prompt("Enter num for checking perfection:"));

function checkPerfect(num)
{
    let isPerfect = false;
    let s = 0;
    for(let i = 1; i < num; i++)
    {
        if(num % i ==0)
        {
            s += i;
        }
    }
    if(s === num) isPerfect=true;
    
    alert(isPerfect);
    
}
checkPerfect(num);