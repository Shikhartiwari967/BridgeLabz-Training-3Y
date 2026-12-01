
// API URL
const API_URL = "http://localhost:3002/employees";

// Get HTML elements
const employeeList = document.getElementById("employee-list");
const loading = document.getElementById("loading");
const message = document.getElementById("message");

// Store employee data
let employees = [];

// Function to fetch all employees
function loadEmployees() {

    const xhr = new XMLHttpRequest();

    xhr.open("GET", API_URL, true);

    xhr.onload = function () {

        loading.style.display = "none";

        if (xhr.status >= 200 && xhr.status < 300) {

            employees = JSON.parse(xhr.responseText);

            displayEmployees();

        } else {

            message.textContent = "Failed to load employees.";
            message.className = "error";

        }
    };

    xhr.onerror = function () {

        loading.style.display = "none";

        message.textContent = "Network error while loading employees.";
        message.className = "error";

    };

    xhr.send();
}


// Function to display employees
function displayEmployees() {

    employeeList.innerHTML = "";

    employees.forEach(function (employee) {

        const row = document.createElement("div");
        row.className = "employee";

        const name = document.createElement("h3");
        name.textContent = employee.name;

        const status = document.createElement("span");
        status.className = "status " + employee.status;
        status.textContent = employee.status.toUpperCase();

        const button = document.createElement("button");

        button.textContent =
            employee.status === "active" ? "Deactivate" : "Activate";

        button.dataset.id = employee.id;

        row.appendChild(name);
        row.appendChild(status);
        row.appendChild(button);

        employeeList.appendChild(row);

    });

}


// Handle toggle button clicks
employeeList.addEventListener("click", function (event) {

    if (event.target.tagName !== "BUTTON") {
        return;
    }

    const id = event.target.dataset.id;

    const employee = employees.find(function (emp) {
        return emp.id == id;
    });

    if (!employee) return;

    // Save previous status
    const oldStatus = employee.status;

    // Calculate new status
    const newStatus =
        oldStatus === "active" ? "inactive" : "active";

    // Optimistically update UI immediately
    employee.status = newStatus;

    displayEmployees();

    // Disable the clicked employee's button during request
    const updatedButton = employeeList.querySelector(
        `button[data-id="${id}"]`
    );

    updatedButton.disabled = true;

    message.textContent = "";
    message.className = "";

    // Send PATCH request
    updateEmployee(id, newStatus, oldStatus);

});


// Function to update employee status using PATCH
function updateEmployee(id, newStatus, oldStatus) {

    const xhr = new XMLHttpRequest();

    xhr.open("PATCH", API_URL + "/" + id, true);

    xhr.setRequestHeader(
        "Content-Type",
        "application/json"
    );

    const data = {
        status: newStatus
    };

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            message.textContent = "Employee status updated successfully!";
            message.className = "success";

            displayEmployees();

        } else {

            // Revert UI if request fails
            revertStatus(id, oldStatus);

        }

    };

    xhr.onerror = function () {

        // Revert UI if network error occurs
        revertStatus(id, oldStatus);

    };

    xhr.send(JSON.stringify(data));

}


// Function to revert status
function revertStatus(id, oldStatus) {

    const employee = employees.find(function (emp) {
        return emp.id == id;
    });

    if (employee) {

        employee.status = oldStatus;

    }

    displayEmployees();

    message.textContent =
        "Error! Status update failed. Previous status restored.";

    message.className = "error";

}


// Load employees when page opens
loadEmployees();
