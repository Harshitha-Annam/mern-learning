let num = parseInt(prompt("Enter num for checking prime:"));

function checkPrime(num)
{
    let isPrime = true;
    if(num == 2 || num == 3)
    {
        return true;
    }
    else if(num % 2 == 0 || num % 3 == 0)
    {
        return false;
    }
    else{
        for(let i = 5; i <= Math.sqrt(num); i+=6)
            
        {
            console.log(num % i);
            
            if(num % i == 0 || num % (i+2) == 0)
            {
                return false;
                
            }
        }
    }

    
    // return num;
    return true
    
}
alert(checkPrime(num));

for(let i = 2; i <= 1000; i++ )
{
    if(checkPrime(i))
    {
        document.writeln(i + "  ");
    }
}