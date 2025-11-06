const year = parseInt(prompt("Enter a year:"));

if(year % 4 == 0)
{
    if(year % 100 === 0)
    {
        if(year%400 === 0)
        {
            alert("Its a Leap Year");
        }
        else{
            alert("Its not a leap year");
        }
    }
    else{
        alert("Its a Leap Year");
    }
}
else{
    alert("Its not a Leap year");
}

// if((year%4 == 0 && year%100 != 0) || year%400 === 0) -> leap year
// else not leap year