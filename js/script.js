document.getElementById('addButton').addEventListener('click', function() {
    const todoInput = document.getElementById('todoInput').value;
    const dueDateInput = document.getElementById('dueDateInput').value;

    if (todoInput && dueDateInput) {
        const todoTableBody = document.getElementById('todoTableBody');
        const newRow = document.createElement('tr');
        
        newRow.innerHTML = `
            <td>${todoInput}</td>
            <td>${dueDateInput}</td>
            <td class="pending">Pending</td>
            <td>
                <button class="doneButton">Mark as Done</button>
                <button class="deleteButton">Delete</button>
            </td>
        `;

        todoTableBody.appendChild(newRow);
        document.getElementById('todoInput').value = '';
        document.getElementById('dueDateInput').value = '';

        newRow.querySelector('.doneButton').addEventListener('click', function() {
            newRow.querySelector('td:nth-child(3)').textContent = 'Done';
            newRow.querySelector('td:nth-child(3)').classList.remove('pending');
            newRow.querySelector('td:nth-child(3)').classList.add('done');
        });

        newRow.querySelector('.deleteButton').addEventListener('click', function() {
            todoTableBody.removeChild(newRow);
        });
    }
});

document.getElementById('deleteAllButton').addEventListener('click', function() {
    document.getElementById('todoTableBody').innerHTML = '';
});