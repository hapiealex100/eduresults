
// Store all registered students
let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {

    let studentsList = document.getElementById("studentsList");

    studentsList.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let row = studentsList.insertRow();

        row.insertCell(0).textContent = students[i].name;
        row.insertCell(1).textContent = students[i].id;
        row.insertCell(2).textContent = students[i].studentClass;
        row.insertCell(3).textContent = students[i].total;
        row.insertCell(4).textContent = students[i].average.toFixed(2);
        row.insertCell(5).textContent = students[i].aggregate;
        row.insertCell(6).textContent = students[i].division;

    }
}

function updateDashboard() {

    // Total registered students
    document.getElementById("totalStudents").textContent = students.length;

    // Calculate class average
    let totalAverage = 0;

    for (let i = 0; i < students.length; i++) {
        totalAverage += students[i].average;
    }

    let classAverage = 0;

    if (students.length > 0) {
        classAverage = totalAverage / students.length;
    }

    document.getElementById("classAverage").textContent =
        classAverage.toFixed(2) + "%";

    // Count Division One students
    let divisionOneCount = 0;

    for (let i = 0; i < students.length; i++) {
        if (students[i].division === "Division 1") {
            divisionOneCount++;
        }
    }

    document.getElementById("divisionOne").textContent = divisionOneCount;

    // Count ungraded students
    let ungradedCount = 0;

    for (let i = 0; i < students.length; i++) {
        if (students[i].division === "U") {
            ungradedCount++;
        }
    }

    document.getElementById("ungraded").textContent = ungradedCount;
}

// Get the registration form
const form = document.getElementById("studentForm");

// When the Save button is clicked
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student information
    let name = document.getElementById("studentName").value.trim();
    let id = document.getElementById("studentID").value.trim();
    let studentClass = document.getElementById("studentClass").value.trim();

    // Get subject marks
    let english = Number(document.getElementById("english").value);
    let maths = Number(document.getElementById("maths").value);
    let science = Number(document.getElementById("science").value);
    let sst = Number(document.getElementById("sst").value);

    let marks = [english, maths, science, sst];

    // Check marks
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] < 0 || marks[i] > 100) {
            alert("Marks must be between 0 and 100.");
            return;
        }
    }

    // Check for duplicate registration numbers
    let existingStudent = students.find(function(student) {
        return student.id.toLowerCase() === id.toLowerCase();
    });

    if (existingStudent) {
        alert("This registration number already exists!");
        return;
    }

    // Calculate total and average
    let total = english + maths + science + sst;
    let average = total / 4;

    // Calculate subject grade points
    function grade(mark) {
        if (mark >= 80) return 1;
        else if (mark >= 70) return 2;
        else if (mark >= 65) return 3;
        else if (mark >= 60) return 4;
        else if (mark >= 55) return 5;
        else if (mark >= 50) return 6;
        else if (mark >= 45) return 7;
        else if (mark >= 40) return 8;
        else return 9;
    }

    let aggregate = 0;

    for (let i = 0; i < marks.length; i++) {
        aggregate += grade(marks[i]);
    }

    // Determine division
    let division;

    if (aggregate <= 12) division = "Division 1";
    else if (aggregate <= 23) division = "Division 2";
    else if (aggregate <= 29) division = "Division 3";
    else if (aggregate <= 34) division = "Division 4";
    else division = "U";

    // Create student record
    let student = {
        name: name,
        id: id,
        studentClass: studentClass,
        total: total,
        average: average,
        aggregate: aggregate,
        division: division
    };

    // Add student to array
    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    // Display student results
    document.getElementById("result").innerHTML = `
        <h2>Student Results</h2>
        <p>Name: ${name}</p>
        <p>Registration Number: ${id}</p>
        <p>Class: ${studentClass}</p>
        <hr>
        <p>Total Marks: ${total}</p>
        <p>Average: ${average.toFixed(2)}%</p>
        <p>Aggregate: ${aggregate}</p>
        <h3>${division}</h3>
    `;

    // Add student to table
    let table = document.getElementById("studentsList");
    let row = table.insertRow();

    row.insertCell(0).textContent = name;
    row.insertCell(1).textContent = id;
    row.insertCell(2).textContent = studentClass;
    row.insertCell(3).textContent = total;
    row.insertCell(4).textContent = average.toFixed(2) + "%";
    row.insertCell(5).textContent = aggregate;
    row.insertCell(6).textContent = division;

    // Update total students
    document.getElementById("totalStudents").textContent = students.length;

    // Calculate class average
    let sum = 0;

    for (let i = 0; i < students.length; i++) {
        sum += students[i].average;
    }

    let classAverage = sum / students.length;

    document.getElementById("classAverage").textContent =
        classAverage.toFixed(2) + "%";

    // Count divisions
    let divisionOneCount = 0;
    let ungradedCount = 0;

    for (let i = 0; i < students.length; i++) {

        if (students[i].division === "Division 1") {
            divisionOneCount++;
        }

        if (students[i].division === "U") {
            ungradedCount++;
        }
    }

    document.getElementById("divisionOne").textContent = divisionOneCount;
    document.getElementById("ungraded").textContent = ungradedCount;

    // Clear the form
    form.reset();

});
// Load saved student records when the website opens
displayStudents();
updateDashboard();