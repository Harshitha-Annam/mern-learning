function test() {
    for (let a of arguments) {
        console.log(a); // arguments is an array maintained internally for every array

        // older way of working with variable number of arguments (no longer used - old way)
    }
}


test(10, 20, 30, 40);


function square(x) {
    return x * x;
}

const squareAnonymous = function (x) {
    return x * x;
};

const squareArrowFunction = (x) => x * x; // { return x*x} - if flower braces are used return statement must exist


console.log(squareArrowFunction(5));

const sumOfTwoNumbers = (a, b) => a + b;

const sumOfThreeIntegers = (x, y, sumOfTwoNumbers) => {
    return x + y + sumOfTwoNumbers(x, y);
}

console.log(sumOfThreeIntegers(3, 4, sumOfTwoNumbers));


function sum3(x, y, z) {
    const sum = (x, y) => x + y;
    const sum3val = sum(x, y) + z;
    return sum3val;
}

console.log(sum3(3, 4, 5));


const threeIntegersSum = function(x,y,z)
{
    const towIntegersSum = function(x,y)
    {
        return x + y;
    }
    return towIntegersSum(x,y) + z;
}

const sqr = (x) => x*x;

const cube = function(x,sqr) {

    return sqr(x)*x;

}
console.log(cube(5,sqr));

// SET
//-----------------

let setObj = new Set(); // just like new Array() , new Date()

console.log(setObj.size);
setObj.add(100);
setObj.add(200);
setObj.add(300);
console.log(setObj.add(200)); // returns setObj in console
console.log(setObj.size);
console.log(setObj); // returns setObj in console
document.writeln(setObj); // [object Set]
document.writeln([...setObj]); // 100, 200, 300 // converted into array using spread operator
console.log( 'Exists? :', setObj.has(150));
console.log(setObj.delete(150)); // returns true if found and  deleted else returns false
console.log(setObj.size);
setObj.clear();

for(let i of setObj)
{
    console.log(i);
}

// disadvantage - cannot access sprecific elements directly

// tip - convert to array using spread operator and then iterate

let map = new Map();

map.set('harshitha@gmail.com', 'harshitha200024wheb');
map.set('harshi@2232gmail', 'haehuefsfnurefbjdf');
map.set('harsha@gmail.com', 'hsuhfeucbunfjaurheurd');

console.log(map.get('harshitha@gmail.com'));
console.log(map.size);
// using has
// returns true if key exists otherwise returns false
console.log(map.has('harshitha@gmail.com'));
console.log(map.has('harshith@gmail.com'));

// map.delete(key) - entire key value pair is deleted if key is found if the key exists

console.log(map.delete('harsha@gmail.com'));

// Adding a key value pair even if the key already exists will update the previous value to new value
map.set('harshi@2232gmail', 'adjcydbckdjf');

console.log(map);
console.log(map.keys()) // returns a mapIterator

console.log([...map.values()]);

// While adding a key value pair, in case the key already exists, 
// the keys counter part will be updated with the passed value

console.log([...map.keys()]);

console.log([...map.entries()]); // returns a nested array
