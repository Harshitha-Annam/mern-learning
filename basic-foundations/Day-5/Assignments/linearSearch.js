arr = [10, 30, 40, 20, 50, 80, 90, 60, 70];
target = 90;

function linearSearch(arr, target)
{
    let i = 0;
    let isFound = false;
    for(i = 0; i < arr.length; i++)
    {
        if(arr[i] === target)
        {
            isFound = true;
            break;
        }
    }
    if(isFound)
    {
        document.writeln(`Element ${target} found at ${i+1}th position in the array.`)
    }
    else{
        document.writeln(`Element not found in the array`);
    }
}
linearSearch(arr, target);


function frequencyCount(arr, target){
    let count = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === target){
            count++;
        }   
    }
    document.writeln(`Element ${target} found ${count} times in the array.`);
}



// search in sorted array

function sortedLinearSearch(arr, target){
    let isFound = false;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === target){
            isFound = true;
            document.writeln(`Element ${target} found at ${i+1}th position in the array.`)
            break;
        }
        else if(arr[i] > target){
            break;
        }
}
    if(!isFound){
        document.writeln(`Element not found in the array`);
    }
}


// frequency count in sorted array
function sortedFrequencyCount(arr, target){
    let count = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === target){
            count++;
        }
        else if(arr[i] > target){
            break;
        }
    }   
    document.writeln(`Element ${target} found ${count} times in the array.`);
}

function getPower(x, n)
{
    if(n === 0)
    {
        return 1;
    }
    return x * getPower(x, n-1);
}

let m = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];
document.writeln("<br>");

function print2DReverse(m)
{
    for(let i = m.length - 1; i >= 0; i--)
    {
        for(let j = m[i].length-1; j >= 0; j--)
        {
            document.writeln(m[i][j]);
        }
        document.writeln("<br>");
    }
}
print2DReverse(m);

let maps = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
function printEachDigit(n)
{
    let result = "";
    while(n >0)
    {
        let last = n % 10;
        result = maps[last] + ' ' + result;
        n = Math.floor(n / 10);
    }
    document.writeln(result);
}

printEachDigit(123456);


function binarySearch(arr, target){
    let start = 0;
    let end = arr.length - 1;
    let mid = Math.floor((start + end) / 2);
    while(start <= end){
        if(arr[mid] < target){
            start = mid + 1;
            mid = Math.floor((start + end) / 2);
        }
        else if(arr[mid] > target){
            end = mid - 1;
            mid = Math.floor((start + end) / 2);
        }
        else{
            document.writeln(`Element ${target} found at ${mid+1}th position in the array.`)
            break;      
        }
    }
    if(start > end){
        document.writeln(`Element not found in the array`);
    }
}

binarySearch(arr, target);

function multiplyMatrix(a,b){
    let result = [];
    result[0][0] = a[0][0] * b[0][0] + a[0][1] * b[1][0];
    result[0][1] = a[0][0] * b[0][1] + a[0][1] * b[1][1];
    result[1][0] = a[1][0] * b[0][0] + a[1][1] * b[1][0];
    result[1][1] = a[1][0] * b[0][1] + a[1][1] * b[1][1];
    for(let i = 0; i < result.length; i++){
        for(let j = 0; j < result[i].length; j++){
            document.writeln(result[i][j] + " ");
        }       document.writeln("<br>"); 
    }                  
}