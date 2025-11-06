const form = document.querySelector('.detail-form');


const submit = document.getElementById('submit');
const tableBody = document.querySelector('tbody');
console.log(tableBody);
function handleAddDetails(id, name, sal)
{
    const newRow = document.createElement('tr');
    const newId = document.createElement('td');
    newId.textContent = id;
    const newName = document.createElement('td');
    newName.textContent = name;
    const newSal = document.createElement('td');
    newSal.textContent = sal;
    newRow.appendChild(newId);
    newRow.appendChild(newName);
    newRow.appendChild(newSal);
    console.log(newRow);
    tableBody.appendChild(newRow);
    form.reset();


}


console.log(form, submit);
submit.addEventListener('click', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    // console.log(formData.get('employee-id'), formData.get('employee-name'), formData.get('salary'));
    handleAddDetails(formData.get('employee-id'), formData.get('employee-name'), formData.get('salary'));

})

