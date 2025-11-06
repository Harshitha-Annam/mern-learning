// function to implement simple callback greeting

function greet(name, callback)
{
    console.log(`Hello ${name}`);
    callback();
}

// invoking greet

greet("Harshitha", function () {
    console.log("You can do it!");
});

