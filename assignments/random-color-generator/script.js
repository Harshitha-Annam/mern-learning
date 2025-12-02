const persons = [
    {
        name: "Harshitha"
    },
    {
        name: "Apoorva"
    },
    {
        name: "Shravani"
    },
    {
        name: "Jayanth"
    },
    {
        name: "Varun"
    },
    {
        name: "Prudhvi"
    },
    {
        name: "Nitheesh"
    },
    {
        name: "Hari"
    },
    {
        name: "Vedhanth"
    }
]


const colors = [
    'red', 'green', 'pink', 'blue', 'purple', 'blueviolet', 'gray', 'tale'
]

console.log(Math.floor(Math.random()*10));

function getRandomIndex(n)
{
    return Math.floor(Math.random()*n);
}

const colorPicker = document.querySelector('#color');
colorPicker.addEventListener('input', function(){
    document.querySelector('body').style.backgroundColor = colorPicker.value;
})

const personPicker = document.querySelector('.person');
const dialogBox = document.getElementById('details-dialog');
personPicker.addEventListener('click', function(){
    const details = document.querySelector('.details-container');
    details.innerHTML = '';
    const newPerson = document.createElement('h1');
    const randomIdx = getRandomIndex(persons.length);
    newPerson.textContent = persons[randomIdx].name;
    details.appendChild(newPerson);
    dialogBox.show();

})