
let originalStudents = [];

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const programFilter = document.getElementById("programFilter");
const yearFilter = document.getElementById("yearFilter");
const resetButton = document.getElementById("resetButton");
const tableBody = document.getElementById("studentTableBody");
const recordCount = document.getElementById("recordCount");

// TASK 1: Load the JSON data
async function loadStudents() {
    try {
        const response = await fetch("students_25.json");

        if (!response.ok) {
            throw new Error("Failed to load student data.");
        }

        originalStudents = await response.json();
        updateTable();

    } catch (error) {
        console.error(error);
        tableBody.innerHTML =
            '<tr><td colspan="5">Unable to load records. Use Live Server.</td></tr>';
        recordCount.textContent = "Loading failed";
    }
}

// TASK 2 and TASK 4: Search and filter
function getFilteredRecords() {
    const query = searchInput.value.trim().toLowerCase();
    const program = programFilter.value;
    const year = yearFilter.value;

    return originalStudents.filter(student => {
        const matchesSearch =
            student.first_name.toLowerCase().includes(query) ||
            student.middle_initial.toLowerCase().includes(query) ||
            student.last_name.toLowerCase().includes(query) ||
            student.program.toLowerCase().includes(query);

        const matchesProgram =
            program === "all" || student.program === program;

        const matchesYear =
            year === "all" ||
            Number(student.year_level) === Number(year);

        return matchesSearch && matchesProgram && matchesYear;
    });
}

// TASK 3: Sort a copy of the records
function getSortedRecords(records) {
    const sorted = [...records];

    switch (sortSelect.value) {
        case "first-asc":
            sorted.sort((a, b) =>
                a.first_name.localeCompare(b.first_name));
            break;

        case "first-desc":
            sorted.sort((a, b) =>
                b.first_name.localeCompare(a.first_name));
            break;

        case "last-asc":
            sorted.sort((a, b) =>
                a.last_name.localeCompare(b.last_name));
            break;

        case "last-desc":
            sorted.sort((a, b) =>
                b.last_name.localeCompare(a.last_name));
            break;

        case "year-asc":
            sorted.sort((a, b) =>
                Number(a.year_level) - Number(b.year_level));
            break;

        case "year-desc":
            sorted.sort((a, b) =>
                Number(b.year_level) - Number(a.year_level));
            break;
    }

    return sorted;
}

// TASK 1: Display records in the HTML table
function renderTable(records) {
    tableBody.innerHTML = "";

    if (records.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="5">No matching student records found.</td></tr>';

        recordCount.textContent = "Showing 0 students";
        return;
    }

    records.forEach(student => {
        const row = document.createElement("tr");

        const firstName = document.createElement("td");
        firstName.textContent = student.first_name;

        const middleInitial = document.createElement("td");
        middleInitial.textContent = student.middle_initial;

        const lastName = document.createElement("td");
        lastName.textContent = student.last_name;

        const program = document.createElement("td");
        program.textContent = student.program;

        const yearLevel = document.createElement("td");
        yearLevel.textContent = student.year_level;

        row.append(
            firstName,
            middleInitial,
            lastName,
            program,
            yearLevel
        );

        tableBody.appendChild(row);
    });

    recordCount.textContent =
        `Showing ${records.length} of ${originalStudents.length} students`;
}

// TASK 5: Combine filtering, searching, and sorting
function updateTable() {
    const filteredRecords = getFilteredRecords();
    const sortedRecords = getSortedRecords(filteredRecords);

    renderTable(sortedRecords);
}

// Update the table whenever a control changes
searchInput.addEventListener("input", updateTable);
sortSelect.addEventListener("change", updateTable);
programFilter.addEventListener("change", updateTable);
yearFilter.addEventListener("change", updateTable);

// TASK 6: Reset all controls
resetButton.addEventListener("click", () => {
    searchInput.value = "";
    sortSelect.value = "default";
    programFilter.value = "all";
    yearFilter.value = "all";

    updateTable();
});

// Start the application
loadStudents();
