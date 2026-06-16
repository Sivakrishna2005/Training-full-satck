const employees = [];
const employeeTable = document.getElementById('employeeTable');

function addEmployee() {
    const name = document.getElementById('empName').value.trim();
    const age = Number(document.getElementById('empAge').value);
    const department = document.getElementById('empDepartment').value;
    const salary = Number(document.getElementById('empSalary').value);

    if (!name || !age || !department || !salary) {
        alert('Please fill in all fields before adding an employee.');
        return;
    }

    const employee = {
        id: employees.length + 1,
        name,
        age,
        department,
        salary
    };

    employees.push(employee);
    renderEmployeeTable(employees);
    clearForm();
}

function searchEmployee() {
    const query = document.getElementById('search').value.trim().toLowerCase();
    const filtered = employees.filter(emp => {
        return (
            emp.name.toLowerCase().includes(query) ||
            emp.department.toLowerCase().includes(query) ||
            String(emp.age).includes(query) ||
            String(emp.salary).includes(query)
        );
    });

    renderEmployeeTable(filtered);
}

function deleteEmployee(id) {
    const index = employees.findIndex(emp => emp.id === id);
    if (index === -1) return;
    employees.splice(index, 1);
    employees.forEach((emp, idx) => emp.id = idx + 1);
    renderEmployeeTable(employees);
}

function renderEmployeeTable(list) {
    employeeTable.innerHTML = '';

    if (list.length === 0) {
        employeeTable.innerHTML = `
            <tr>
                <td colspan="6" class="empty-row">No employees found.</td>
            </tr>
        `;
        return;
    }

    list.forEach(emp => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.age}</td>
            <td>${emp.department}</td>
            <td>$${emp.salary.toLocaleString()}</td>
            <td>
                <button class="action-button delete" onclick="deleteEmployee(${emp.id})">Delete</button>
            </td>
        `;
        employeeTable.appendChild(row);
    });
}

function clearForm() {
    document.getElementById('empName').value = '';
    document.getElementById('empAge').value = '';
    document.getElementById('empDepartment').value = '';
    document.getElementById('empSalary').value = '';
}

renderEmployeeTable(employees);
